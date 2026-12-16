#!/usr/bin/env python3
"""Rebuild single-file decks: deck/*.html + vendor/ -> ../dist/*.html

Usage:
  python3 deck/build.py                 # rebuilds all configured decks
  python3 deck/build.py lecture-01      # rebuilds lecture-01 only
"""
import base64, pathlib, re, sys

DECKS = {
    'diagnostic': ('diagnostic.html', 'First Class Diagnostic.html'),
    'trig': ('trig.html', 'Trigonometry Practice - Unit 3.html'),
    'trig-correll': ('trig-correll.html', 'Trigonometry Practice - Correll.html'),
    'exp-log-correll': ('exp-log-correll.html', 'Exponential and Logarithmic Practice - Correll.html'),
    'lecture-01': ('lecture-01.html', 'Lecture 1 - Four Curve Behaviours.html'),
    'lecture-02': ('lecture-02.html', 'Lecture 2 - Polynomials - Extrema, Rates and End Behaviour.html'),
    'lecture-03': ('lecture-03.html', 'Lecture 3 - Zeros, Multiplicity and Sign.html'),
    'lecture-15': ('lecture-15.html', 'Lecture 15 - Inverse Functions.html'),
    'lecture-16-19': ('lecture-16-19.html', 'Lecture 16-19 - Logarithms.html'),
    'exp-log': ('exp-log.html', 'Exponential and Logarithmic Practice - Unit 2.html'),
    'final-review': ('final-review.html', 'AP Precalculus - Final Exam Review Practice.html'),
}

root = pathlib.Path(__file__).resolve().parent
css = (root / 'vendor/katex/katex.min.css').read_text()
js = (root / 'vendor/katex/katex.min.js').read_text()

# keep only the woff2 sources, then embed each font once as a data URI
css = re.sub(r',url\(fonts/[^)]+\.(?:woff|ttf)\)\s*format\("(?:woff|truetype)"\)', '', css)
css = re.sub(r'url\(fonts/([^)]+\.woff2)\)',
             lambda m: 'url(data:font/woff2;base64,' +
             base64.b64encode((root / 'vendor/katex/fonts' / m.group(1)).read_bytes()).decode() + ')',
             css)


def build_one(src_name: str, out_name: str) -> None:
    src = (root / src_name).read_text()
    # KaTeX_Main already ships Computer Modern text glyphs: use it for prose, drop the local @font-face
    src = re.sub(r"@font-face\{font-family:'CM';[^}]*\}\n?", '', src)
    src = src.replace("font-family:'CM',", "font-family:'KaTeX_Main',")

    src = src.replace('<link rel="stylesheet" href="vendor/katex/katex.min.css">', '<style>\n' + css + '\n</style>')
    src = src.replace('<script src="vendor/katex/katex.min.js"></script>',
                      '<script>\n' + js.replace('</script', '<\\/script') + '\n</script>')
    assert 'vendor/' not in src, f'a vendor path survived inlining in {src_name}'

    out = root.parent / 'dist' / out_name
    out.parent.mkdir(exist_ok=True)
    out.write_text(src)
    print('wrote', out.name, round(len(src) / 1e6, 2), 'MB')


targets = sys.argv[1:] or list(DECKS.keys())
for key in targets:
    if key not in DECKS:
        raise SystemExit(f'Unknown deck: {key}. Choose from: {", ".join(DECKS)}')
    build_one(*DECKS[key])

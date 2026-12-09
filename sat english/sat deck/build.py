#!/usr/bin/env python3
"""Rebuild the SAT first-session diagnostics as single-file decks.

    python3 "sat deck/build.py"            # both subjects
    python3 "sat deck/build.py" math       # one subject

Each output inlines KaTeX (fonts as data URIs) and the shared engine, so the
dist HTML opens from disk with no network and no vendor folder.
"""
import base64, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent
REPO = ROOT.parents[1]      # sat deck/ → sat english/ → repo root
VENDOR = REPO / 'ap precalc' / 'deck' / 'vendor' / 'katex'

DECKS = {
    'math': ('math.deck.js', 'sat math/dist/First Class Diagnostic.html'),
    'english': ('english.deck.js', 'sat english/dist/First Class Diagnostic.html'),
    'craft': ('craft.deck.js', 'sat english/dist/Craft and Structure.html'),
}

SHELL = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>__TITLE__</title>
<style>
__KATEX_CSS__
</style>
<style>
__ENGINE_CSS__
</style>
</head>
<body>
<div id="stage"></div>
<script>
__KATEX_JS__
</script>
<script>
__DATA_JS__
</script>
<script>
__ENGINE_JS__
</script>
</body>
</html>
"""


def katex_css() -> str:
    css = (VENDOR / 'katex.min.css').read_text()
    css = re.sub(r',url\(fonts/[^)]+\.(?:woff|ttf)\)\s*format\("(?:woff|truetype)"\)', '', css)
    css = re.sub(r'url\(fonts/([^)]+\.woff2)\)',
                 lambda m: 'url(data:font/woff2;base64,' +
                 base64.b64encode((VENDOR / 'fonts' / m.group(1)).read_bytes()).decode() + ')',
                 css)
    return css


def engine_css() -> str:
    # KaTeX_Main already ships the Computer Modern glyphs: drop the local CM faces
    css = (ROOT / 'engine.css').read_text()
    css = re.sub(r"@font-face\{font-family:'CM';[^}]*\}\n?", '', css)
    return css.replace("font-family:'CM',", "font-family:'KaTeX_Main',")


def build_one(key: str) -> None:
    data_name, out_name = DECKS[key]
    data = (ROOT / data_name).read_text()
    m = re.search(r"title:\s*['\"]([^'\"]+)['\"]", data)
    if not m:
        raise SystemExit(f'{data_name}: no title: entry')

    html = (SHELL
            .replace('__TITLE__', m.group(1))
            .replace('__KATEX_CSS__', katex_css())
            .replace('__ENGINE_CSS__', engine_css())
            .replace('__KATEX_JS__', (VENDOR / 'katex.min.js').read_text().replace('</script', '<\\/script'))
            .replace('__DATA_JS__', data.replace('</script', '<\\/script'))
            .replace('__ENGINE_JS__', (ROOT / 'engine.js').read_text().replace('</script', '<\\/script')))

    assert 'vendor/' not in html, f'a vendor path survived inlining in {data_name}'
    out = REPO / out_name
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html)
    print('wrote', out.relative_to(REPO), round(len(html) / 1e6, 2), 'MB')


targets = sys.argv[1:] or list(DECKS)
for key in targets:
    if key not in DECKS:
        raise SystemExit(f'Unknown deck: {key}. Choose from: {", ".join(DECKS)}')
    build_one(key)

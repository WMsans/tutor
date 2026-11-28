#!/usr/bin/env python3
"""Rebuild the single-file deck: diagnostic.html + vendor/ -> ../dist/First Class Diagnostic.html

Edit questions in the QS array inside diagnostic.html, then run:  python3 deck/build.py
"""
import base64, pathlib, re

root = pathlib.Path(__file__).resolve().parent
css = (root / 'vendor/katex/katex.min.css').read_text()
js = (root / 'vendor/katex/katex.min.js').read_text()
src = (root / 'diagnostic.html').read_text()

# keep only the woff2 sources, then embed each font once as a data URI
css = re.sub(r',url\(fonts/[^)]+\.(?:woff|ttf)\)\s*format\("(?:woff|truetype)"\)', '', css)
css = re.sub(r'url\(fonts/([^)]+\.woff2)\)',
             lambda m: 'url(data:font/woff2;base64,' +
             base64.b64encode((root / 'vendor/katex/fonts' / m.group(1)).read_bytes()).decode() + ')',
             css)

# KaTeX_Main already ships Computer Modern text glyphs: use it for prose, drop the local @font-face
src = re.sub(r"@font-face\{font-family:'CM';[^}]*\}\n?", '', src)
src = src.replace("font-family:'CM',", "font-family:'KaTeX_Main',")

src = src.replace('<link rel="stylesheet" href="vendor/katex/katex.min.css">', '<style>\n' + css + '\n</style>')
src = src.replace('<script src="vendor/katex/katex.min.js"></script>',
                  '<script>\n' + js.replace('</script', '<\\/script') + '\n</script>')
assert 'vendor/' not in src, 'a vendor path survived inlining'

out = root.parent / 'dist' / 'First Class Diagnostic.html'
out.parent.mkdir(exist_ok=True)
out.write_text(src)
print('wrote', out.name, round(len(src) / 1e6, 2), 'MB')

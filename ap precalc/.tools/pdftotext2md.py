#!/usr/bin/env python3
"""Fast PDF -> Markdown via poppler pdftotext. Keeps page markers so readers can
jump back to the PDF for figures/equations. Drops repeated running headers/footers."""
import re, subprocess, sys, pathlib
from collections import Counter

def pages(pdf):
    n = int(re.search(r"Pages:\s+(\d+)", subprocess.run(
        ["pdfinfo", str(pdf)], capture_output=True, text=True).stdout).group(1))
    for p in range(1, n + 1):
        yield p, subprocess.run(["pdftotext", "-layout", "-f", str(p), "-l", str(p),
                                 str(pdf), "-"], capture_output=True, text=True).stdout

def main(pdf, out):
    pdf, out = pathlib.Path(pdf), pathlib.Path(out)
    body, edge = [], Counter()
    for p, text in pages(pdf):
        lines = [l.rstrip() for l in text.splitlines()]
        while lines and not lines[0].strip():
            lines.pop(0)
        while lines and not lines[-1].strip():
            lines.pop()
        for l in lines[:2] + lines[-2:]:
            edge[l.strip()] += 1
        body.append((p, lines))
    limit = max(5, len(body) // 3)
    noise = {l for l, c in edge.items() if c > limit and l}
    numline = re.compile(r"^[\s\d]+$")

    parts = []
    for p, lines in body:
        keep = [l for l in lines if l.strip() not in noise and not numline.match(l)]
        text = re.sub(r"\n{3,}", "\n\n", "\n".join(keep)).strip()
        if text:
            parts.append(f"<!-- pdf page {p} -->\n\n{text}")
    out.write_text("\n\n".join(parts) + "\n")
    print(f"{pdf.name}: {len(body)} pages -> {out} ({out.stat().st_size//1024} KB)")

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])

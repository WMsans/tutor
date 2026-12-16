#!/usr/bin/env python3
"""Prepend a provenance header to the poppler-converted docs: read the file in
source/markdown-text-layer/ and write the copy used as primary into source/markdown/.
Run from the repo root."""
import pathlib
import subprocess

DOCS = [
    ("ap-precalculus-CED-Fall2026.pdf", "ap-precalculus-ced-fall2026.md",
     "AP Precalculus Course and Exam Description, Effective Fall 2026",
     "Born-digital PDF with a full text layer. Two-column topic pages "
     "(LEARNING OBJECTIVE | ESSENTIAL KNOWLEDGE) keep their side-by-side layout. "
     "Inline math is mostly in the text layer; a few equations drawn as vector "
     "art show up as empty parentheses."),
    ("ap-precalculus-CED-clarifications-2026-27.pdf",
     "ap-precalculus-ced-clarifications-2026-27.md",
     "AP Precalculus CED Clarifications and Corrections (implemented Fall 2026)",
     "Short corrections list; read with the CED above. Quoted EK text keeps "
     "the wording, but inline math drawn as vector art shows up as empty "
     "parentheses - check the PDF if a formula matters."),
    ("AP Precalculus Premium, 2026 (Barrons Educational Series).pdf",
     "barrons-ap-precalculus-premium-2026.md",
     "Barron's AP Precalculus Premium, 2026",
     "EPUB->PDF conversion, so every displayed equation is also present as "
     "spoken alt-text ('left parenthesis x squared ...'). No LaTeX, but no "
     "math is missing either. Running headers/footers were stripped."),
]


def pages(pdf):
    out = subprocess.run(["pdfinfo", pdf], capture_output=True, text=True).stdout
    return next(l.split(":")[1].strip() for l in out.splitlines() if l.startswith("Pages:"))


for pdf, md, title, caveats in DOCS:
    src = pathlib.Path("source/markdown-text-layer") / md
    dst = pathlib.Path("source/markdown") / md
    body = src.read_text()
    if body.startswith("<!-- text-layer only"):
        body = body.split("-->\n\n", 1)[1]  # drop the note that belongs to the text-layer copy
    dst.write_text(
        f"<!-- source: {pdf} ({pages(pdf)} pages)\n"
        f"     converted with: pdftotext -layout (poppler) via .tools/pdftotext2md.py\n"
        f'     page markers: "<!-- pdf page N -->" = page N of the PDF\n'
        f"     caveats: {caveats} -->\n\n"
        f"# {title}\n\n" + body)
    print(f"{dst} ({dst.stat().st_size // 1024} KB)")

#!/usr/bin/env python3
"""Prepend provenance headers to the SAT sources, mirroring
ap precalc/.tools/add_headers.py.

Reads the poppler copy in source/markdown-text-layer/ and writes the primary file in
source/markdown/. Files converted with marker have no usable text-layer copy, so their
body is read from source/markdown/ itself: strip the old header, keep everything else.

Run from the repo root: python3 "sat math/source/add_headers.py"
"""
import pathlib
import re
import subprocess

POPPLER = "pdftotext -layout (poppler) via ap precalc/.tools/pdftotext2md.py"
MARKER = "marker-pdf (balanced mode, GPU) via ap precalc/.tools/marker_chunk.py"

CLEAN = ("born-digital PDF with a full text layer, single column. Prose is verbatim and "
         "ordered; tables may lose column alignment - check the PDF for anything that matters.")
TWICOL = ("two-column question layout, so poppler interleaves the columns and this copy is "
          "from marker (vision). Columns read in order, but underlined or struck-through "
          "grammar options lose their marking and figures become caption text - open the PDF.")

SPECS = {}


def add(stem, title, how, caveat):
    SPECS[stem] = (title, how, caveat)


add("assessment-framework-for-digital-sat-suite",
    "Assessment Framework for the Digital SAT Suite (v4, September 2026)", POPPLER, CLEAN)
add("digital-sat-test-spec-overview",
    "The Digital SAT Suite of Assessments Specifications Overview (Summer 2022)", POPPLER, CLEAN)
add("redesigned-sat-k12-teacher-implementation-guide",
    "SAT Suite Teacher Implementation Guide", POPPLER,
    CLEAN + " A few sample-question pages are two-column and interleave.")
add("openstax-algebra-and-trigonometry-2e",
    "OpenStax Algebra and Trigonometry 2e", MARKER,
    "every equation is vector art with no text layer, so formulas were read by a vision model: "
    "mostly right, occasionally wrong. Treat any formula that matters as suspect and confirm it "
    "in the PDF or the text-layer copy. Infinity mis-reads were repaired by "
    "ap precalc/.tools/fix_openstax_ocr.py.")
add("openstax-writing-guide-with-handbook",
    "OpenStax Writing Guide with Handbook", POPPLER,
    "prose is verbatim. Screenshots and annotated figures are vector art and are lost.")
add("barrons-digital-sat-premium-2026",
    "Barron's Digital SAT Study Guide Premium, 2026", POPPLER,
    "EPUB->PDF conversion, so displayed equations appear as spoken alt-text ('left parenthesis "
    "x squared ...'). No LaTeX, but no math is missing either. Running headers/footers were "
    "stripped.")
for n in range(4, 12):
    add(f"sat-practice-test-{n}-digital", f"The SAT Practice Test #{n}, paper format", MARKER, TWICOL)
    add(f"sat-practice-test-{n}-answers-digital", f"The SAT Practice Test #{n} - Answer Explanations",
        POPPLER, "single-column prose, verbatim. Question numbers laid out in the margin can land "
                 "above the paragraph they label.")
    add(f"scoring-sat-practice-test-{n}-digital", f"The SAT Practice Test #{n} - Scoring Guide",
        MARKER, "worksheet pages are columned, so this copy is from marker; the raw-to-scaled "
                "conversion tables stay readable.")

TEXT_NOTE = ("<!-- text-layer only: pdftotext -layout of {pdf}; prose is verbatim but any math "
             "drawn as vector art is missing. Compare with ../markdown/. -->\n\n")
HEADER = re.compile(r"<!-- source:.*?-->\n\n|\A<!-- text-layer only.*?-->\n\n", re.S)


def pages(pdf):
    out = subprocess.run(["pdfinfo", str(pdf)], capture_output=True, text=True).stdout
    return next((l.split(":")[1].strip() for l in out.splitlines() if l.startswith("Pages:")), "?")


for root in (pathlib.Path("sat math/source"), pathlib.Path("sat english/source")):
    layer = root / "markdown-text-layer"
    for md in sorted((root / "markdown").glob("*.md")):
        if md.stem not in SPECS:
            print(f"skip (no spec): {md}")
            continue
        title, how, caveat = SPECS[md.stem]
        pdf = next(p for p in (root / "pdfs").glob("*.pdf") if p.stem == md.stem)
        src = layer / md.name
        if src.exists():
            body = HEADER.sub("", src.read_text(), count=1)
            if not src.read_text().startswith("<!-- text-layer only"):
                src.write_text(TEXT_NOTE.format(pdf=pdf.name) + src.read_text())
        else:
            body = HEADER.sub("", md.read_text(), count=1)
        body = re.sub(r"\A# .*\n\n", "", body)
        markers = ("<!-- pdf pages A-B --> = PDF pages A through B" if how == MARKER
                   else "<!-- pdf page N --> = page N of the PDF")
        md.write_text(
            f"<!-- source: {pdf.name} ({pages(pdf)} pages)\n"
            f"     converted with: {how}\n"
            f"     page markers: {markers}\n"
            f"     caveats: {caveat} -->\n\n"
            f"# {title}\n\n" + body.lstrip())
        print(f"{md} ({md.stat().st_size // 1024} KB)")

# AP Precalculus source material

Markdown conversions of the four PDFs in this folder, so agents (and humans) can
read the source material without opening a PDF. Text lives in `markdown/`; the
original PDFs stay the source of truth for figures and for any formula that
looks garbled.

| PDF | Pages | What it is | Markdown |
|---|---|---|---|
| `openstax-precalculus-2e.pdf` | 1411 | OpenStax *Precalculus 2e* textbook — explanations, worked examples, exercises. CC BY-NC-SA. | `markdown/openstax-precalculus-2e.md` |
| `AP Precalculus Premium, 2026 (Barrons Educational Series).pdf` | 645 | Barron's test-prep book: review chapters, practice questions, answer explanations. | `markdown/barrons-ap-precalculus-premium-2026.md` |
| `ap-precalculus-CED-Fall2026.pdf` | 178 | College Board course and exam description: units, topics, learning objectives, essential knowledge, sample exam. The syllabus authority. | `markdown/ap-precalculus-ced-fall2026.md` |
| `ap-precalculus-CED-clarifications-2026-27.pdf` | 5 | College Board corrections to the CED, effective Fall 2026. Read alongside it. | `markdown/ap-precalculus-ced-clarifications-2026-27.md` |

`markdown-text-layer/` holds a second conversion of each PDF made straight from
the PDF text layer (poppler `pdftotext`). Prose there is verbatim and reliably
ordered; it is the cross-check when a formula in `markdown/` looks wrong.

## Reading the page markers

Every file is split by markers pointing back into the PDF:

- `<!-- pdf page 42 -->` — the text after it starts on PDF page 42.
- `<!-- pdf pages 41-48 -->` — same idea, chunk granularity (OpenStax file only).

To see a figure the markdown only captions, render the page:

```sh
pdftoppm -f 42 -l 42 -r 150 -png openstax-precalculus-2e.pdf /tmp/page
```

## Known limits

- **OpenStax math is OCR.** In that PDF every equation is vector art with no text
  layer, so the formulas in `markdown/openstax-precalculus-2e.md` were read by a
  vision model: mostly right, occasionally wrong (`1 + 1` style damage, dropped
  function bodies, graph axes turned into junk tables). Treat any formula that
  matters as suspect and confirm it in the PDF. Infinity mis-reads (`œ`, `\omega`
  in interval notation) were repaired after the fact; a rare `\omega` in prose is
  still an infinity.
- **Barron's math is spoken text.** That PDF came from an EPUB, so each display
  equation appears as readable alt-text, e.g. "left parenthesis x squared minus 4
  right parenthesis". Nothing is lost, nothing is LaTeX. Its page watermarks were
  stripped.
- **The CED keeps its two-column topic pages** (learning objective beside essential
  knowledge) in both versions; a few equations drawn as vector art show up as
  empty parentheses. Sample exam scripts and scoring guidelines are included.
- Page numbers printed in the books (e.g. "1.2 • Domain and Range 51") do not match
  PDF page numbers. Use the markers.

## Regenerating

`.tools/` holds the converters; `.tools/.venv` (621 MB) holds marker-pdf and only
exists for regeneration — safe to delete.

```sh
cd ".tools"
uv venv --python 3.12 .venv && uv pip install --python .venv/bin/python marker-pdf
```

```sh
# text layer, all four PDFs (~1 min/page total, keep the PDF page markers)
python3 .tools/pdftotext2md.py openstax-precalculus-2e.pdf /tmp/out.md
# vision OCR, ~1.7 s/page on a GPU, resumable in chunks of 8 pages
.tools/.venv/bin/python .tools/marker_chunk.py openstax-precalculus-2e.pdf markdown/openstax-precalculus-2e.md 8
python3 .tools/fix_openstax_ocr.py markdown/openstax-precalculus-2e.md
python3 .tools/add_headers.py    # re-applies provenance headers to the text-layer copies
```

Why the split: measured on samples, marker wins only where the text layer has no
math (OpenStax). On the CED it loses column structure and read `≠` as `=`, and on
Barron's it invents headings mid-sentence, so those two use poppler's output.

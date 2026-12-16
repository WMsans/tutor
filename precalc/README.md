# AP Precalculus

Two things live here: the source books (converted to markdown so agents and humans
can read them without opening a PDF) and the diagnostic deck built from them.

## Layout

```
source/pdfs/                  the four original PDFs — source of truth for figures and garbled formulas
source/markdown/              the markdown conversions, with PDF page markers
source/markdown-text-layer/   second conversion straight from the text layer, for cross-checking

deck/diagnostic.html          the first-class diagnostic: CSS, slide builders, and the QS question array
deck/trig.html                Unit 3 trig practice, same shell, 50 harder questions with worked steps
deck/trig-correll.html        Correll-based trig practice (Ch. 6–10, no exact-value drills or polar), 50 questions
deck/exp-log-correll.html     Correll-based log/exp practice (Ch. 5), 50 questions
deck/final-review.html        Final exam review: 17 topics, animated explainer + example + 3 practice each
deck/lecture-15.html          Lecture 15 (CED 2.8): inverse functions, animated explainer + example + 3 practice
deck/lecture-16-19.html       Lectures 16–19 mega-deck (CED 2.9–2.14): logs, graphs/laws, equations, models
deck/build.py                 inlines deck/vendor + diagnostic.html -> dist/
deck/vendor/katex/            KaTeX css/js/fonts (the deck's only dependency)
dist/                         built single-file decks — open these, don't edit them
docs/polish-log.md            what was changed in the deck and why
.tools/                       PDF converters for regenerating source/markdown (hidden, self-contained venv)
```

To add a slide, edit the `QS` array in `deck/diagnostic.html` (or `deck/trig.html`, `deck/trig-correll.html`, or `deck/exp-log-correll.html`), then run
`python3 deck/build.py` (or `python3 deck/build.py trig` / `trig-correll` / `exp-log-correll` / `lecture-15` / `lecture-16-19`), then open the built file in `dist/`.

Each question in `deck/trig.html` carries `ans`, a `work` array of worked steps revealed with `A`,
a `note` about the trap, and a `src` citation back to Barron's or the CED. The PDFs stay the
source of truth for figures and for any formula that looks garbled.

| PDF | Pages | What it is | Markdown |
|---|---|---|---|
| `source/pdfs/openstax-precalculus-2e.pdf` | 1411 | OpenStax *Precalculus 2e* textbook — explanations, worked examples, exercises. CC BY-NC-SA. | `source/markdown/openstax-precalculus-2e.md` |
| `source/pdfs/AP Precalculus Premium, 2026 (Barrons Educational Series).pdf` | 645 | Barron's test-prep book: review chapters, practice questions, answer explanations. | `source/markdown/barrons-ap-precalculus-premium-2026.md` |
| `source/pdfs/ap-precalculus-CED-Fall2026.pdf` | 178 | College Board course and exam description: units, topics, learning objectives, essential knowledge, sample exam. The syllabus authority. | `source/markdown/ap-precalculus-ced-fall2026.md` |
| `source/pdfs/ap-precalculus-CED-clarifications-2026-27.pdf` | 5 | College Board corrections to the CED, effective Fall 2026. Read alongside it. | `source/markdown/ap-precalculus-ced-clarifications-2026-27.md` |
| `source/pdfs/Correll AP Precalc Book.pdf` | 1186 | Cohen/Lee/Sklar, *Precalculus* 7e (the teacher's "Correll" textbook). Readable with `pdftotext`; printed page numbers match the final review sheet. | no markdown conversion yet |
| `source/pdfs/AP PreCalc ~ Final Exam Review 2025.pdf` | 2 | The teacher's 2025 final review sheet: textbook page/exercise list for Ch. 3, 4A, 4B, 5. | no markdown conversion yet |

`source/markdown-text-layer/` holds a second conversion of each PDF made straight from
the PDF text layer (poppler `pdftotext`). Prose there is verbatim and reliably
ordered; it is the cross-check when a formula in `source/markdown/` looks wrong.

## Reading the page markers

Every file is split by markers pointing back into the PDF:

- `<!-- pdf page 42 -->` — the text after it starts on PDF page 42.
- `<!-- pdf pages 41-48 -->` — same idea, chunk granularity (OpenStax file only).

To see a figure the markdown only captions, render the page:

```sh
pdftoppm -f 42 -l 42 -r 150 -png source/pdfs/openstax-precalculus-2e.pdf /tmp/page
```

## Known limits

- **OpenStax math is OCR.** In that PDF every equation is vector art with no text
  layer, so the formulas in `source/markdown/openstax-precalculus-2e.md` were read by a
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
python3 .tools/pdftotext2md.py source/pdfs/openstax-precalculus-2e.pdf /tmp/out.md
# vision OCR, ~1.7 s/page on a GPU, resumable in chunks of 8 pages
.tools/.venv/bin/python .tools/marker_chunk.py source/pdfs/openstax-precalculus-2e.pdf source/markdown/openstax-precalculus-2e.md 8
python3 .tools/fix_openstax_ocr.py source/markdown/openstax-precalculus-2e.md
python3 .tools/add_headers.py    # re-applies provenance headers to the text-layer copies (run from repo root)
```

Why the split: measured on samples, marker wins only where the text layer has no
math (OpenStax). On the CED it loses column structure and read `≠` as `=`, and on
Barron's it invents headings mid-sentence, so those two use poppler's output.

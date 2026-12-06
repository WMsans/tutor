# SAT Math

Sources converted to markdown so agents and tutors can read them without opening a PDF.
Same layout as `ap precalc/`.

## Layout

```
source/pdfs/                  the original PDFs — source of truth for figures and any formula that looks garbled
source/markdown/              the primary markdown, with PDF page markers
source/markdown-text-layer/   second conversion straight from the PDF text layer, for cross-checking
source/add_headers.py         re-applies the provenance headers to source/markdown/ (writes both subjects)
```

Converters live in `ap precalc/.tools/` and are shared (the marker venv is 620 MB, so there is
only one). Run them from the repo root.

| PDF | Pages | What it is | Markdown |
|---|---|---|---|
| `assessment-framework-for-digital-sat-suite.pdf` | 245 | College Board framework, v4 Sept 2026: content domains, skills, adaptive design, scoring. The syllabus authority. | `assessment-framework-for-digital-sat-suite.md` |
| `digital-sat-test-spec-overview.pdf` | 20 | Short public summary of the same: module counts, timing, question formats. | `digital-sat-test-spec-overview.md` |
| `redesigned-sat-k12-teacher-implementation-guide.pdf` | 138 | Item types per skill with sample questions, plus what score bands mean. | `redesigned-sat-k12-teacher-implementation-guide.md` |
| `sat-practice-test-N-digital.pdf` (N = 4–11) | 52–56 | Official paper-format practice tests. Real questions, both sections. Tests 1–3 are retired. | `sat-practice-test-N-digital.md` |
| `sat-practice-test-N-answers-digital.pdf` | 46–53 | College Board answer explanations for every question. | `sat-practice-test-N-answers-digital.md` |
| `scoring-sat-practice-test-N-digital.pdf` | 5 | Raw-to-scaled score conversion tables. | `scoring-sat-practice-test-N-digital.md` |
| `openstax-openstax-algebra-and-trigonometry-2e.pdf` | 1467 | OpenStax *Algebra and Trigonometry 2e*, CC BY 4.0. Depth and exercise volume; SAT math stops inside this book. | `openstax-algebra-and-trigonometry-2e.md` |

Barron's *Digital SAT Study Guide Premium, 2026* covers both sections and lives once, in
`sat english/source/`. Its PDF and markdown are hardlinked into `pdfs/` and `markdown/` here,
so either path works and only one copy exists on disk.

## First session diagnostic

`dist/First Class Diagnostic.html` — 40 questions from practice tests 4, 7, 8 and 11, grouped by
the skill each one tests and ordered easy to hard inside each skill. The section and the
difficulty label both come from the College Board Question Bank (`source/question-bank/`); the
College Board answer is on each slide. Source and rebuild instructions live in
`../sat english/sat deck/`.

## Which source does which job

See `source-plan.md`. Short version: framework decides what is required, practice tests carry
the language and the explanations, OpenStax carries depth, Barron's carries tactics.

## Reading the page markers

- `<!-- pdf page 42 -->` — the text after it starts on PDF page 42 (poppler conversions).
- `<!-- pdf pages 41-48 -->` — chunk granularity (marker conversions).

To see a figure a markdown file only captions:

```sh
pdftoppm -f 42 -l 42 -r 150 -png "source/pdfs/sat-practice-test-11-digital.pdf" /tmp/page
```

## Known limits

- **The practice tests are from marker, not poppler.** The question pages are two-column, and
  `pdftotext` interleaves the two columns line by line, splicing one passage into another. Marker
  reads the layout properly. Cost: underlined and struck-through grammar options lose their
  marking, and graphs become a caption plus a figure reference. Open the PDF for those.
- **The answer explanations are poppler and clean** — single column prose. A question number laid
  out in the margin can land above the paragraph it labels.
- **OpenStax math is OCR.** Same problem as `ap precalc`: every equation is vector art, so formulas
  were read by a vision model. Mostly right, occasionally wrong. Cross-check in
  `source/markdown-text-layer/` or in the PDF.
- Figures are not extracted. `source/markdown/` has no `images/` — a graph question needs the PDF
  page rendered.
- Score tables in the scoring guides were converted with marker so the columns survive; if a row
  looks shifted, check the PDF.

## Regenerating

```sh
# poppler path — single-column PDFs (framework, spec, answers, TIG, Writing Guide, Barron's)
python3 "ap precalc/.tools/pdftotext2md.py" source/pdfs/assessment-framework-for-digital-sat-suite.pdf source/markdown-text-layer/assessment-framework-for-digital-sat-suite.md

# marker path — two-column or vector-math PDFs (tests, scoring guides, OpenStax)
"ap precalc/.tools/.venv/bin/python" "ap precalc/.tools/marker_chunk.py" \
  source/pdfs/sat-practice-test-11-digital.pdf source/markdown/sat-practice-test-11-digital.md 8
python3 "ap precalc/.tools/fix_openstax_ocr.py" source/markdown/openstax-algebra-and-trigonometry-2e.md

# re-apply provenance headers to both subjects (run from repo root)
python3 "sat math/source/add_headers.py"
```

Marker is resumable: each 8-page chunk is cached in `source/markdown/.cache/` and the cache can be
deleted once the run finishes.

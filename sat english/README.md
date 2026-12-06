# SAT Reading & Writing

Sources converted to markdown. Same layout and pipeline as `sat math/`; the College Board files
and Barron's are hardlinked between the two, so there is one copy on disk and two readable paths.

## Layout

```
source/pdfs/                  the original PDFs — source of truth for figures and any formula that looks garbled
source/markdown/              the primary markdown, with PDF page markers
source/markdown-text-layer/   second conversion straight from the PDF text layer, for cross-checking
```

Headers for both subjects are re-applied by `sat math/source/add_headers.py`.

| PDF | Pages | What it is | Markdown |
|---|---|---|---|
| `assessment-framework-for-digital-sat-suite.pdf` | 245 | College Board framework, v4 Sept 2026. The four R&W domains and their skills: Information and Ideas, Craft and Structure, Expression of Ideas, Standard English Conventions. | `assessment-framework-for-digital-sat-suite.md` |
| `digital-sat-test-spec-overview.pdf` | 20 | Module structure (27 questions, ~32 min), adaptive rules, question formats. | `digital-sat-test-spec-overview.md` |
| `redesigned-sat-k12-teacher-implementation-guide.pdf` | 138 | Sample items per skill with explanations. | `redesigned-sat-k12-teacher-implementation-guide.md` |
| `sat-practice-test-N-digital.pdf` (N = 4–11) | 52–56 | Official practice tests, ~54 R&W questions each, both sections in the same file. | `sat-practice-test-N-digital.md` |
| `sat-practice-test-N-answers-digital.pdf` | 46–53 | Answer explanations for every question. | `sat-practice-test-N-answers-digital.md` |
| `scoring-sat-practice-test-N-digital.pdf` | 5 | Raw-to-scaled conversion tables. | `scoring-sat-practice-test-N-digital.md` |
| `barrons-digital-sat-premium-2026.pdf` | 1153 | Barron's *Digital SAT Study Guide Premium, 2026*. Review chapters, tactics, question sets. EPUB-derived, so equations are spoken alt-text. | `barrons-digital-sat-premium-2026.md` |
| `openstax-writing-guide-with-handbook.pdf` | 773 | OpenStax *Writing Guide with Handbook*, CC BY 4.0. Rhetoric, argument, evidence, style. Not SAT-aligned; use it to teach the skill behind Expression of Ideas. | `openstax-writing-guide-with-handbook.md` |

Meltzer's three books (grammar, reading, R&W test book) are not here yet. See `source-plan.md`.

## First session diagnostic

`dist/First Class Diagnostic.html` — 38 questions from practice tests 5 and 11, grouped by
question type and ordered easy to hard inside each type. The section and the difficulty label
both come from the College Board Question Bank (`source/question-bank/`); the College Board
answer is on each slide. Source and rebuild instructions live in `sat deck/`.

## Which source does which job

`source-plan.md`. Short version: the framework is the skill list, the practice tests are the only
source written in the test's own words with real explanations, and Meltzer carries the rule set
for grammar and the reasoning for each reading question type.

## Reading the page markers

- `<!-- pdf page 42 -->` — text after it starts on PDF page 42 (poppler conversions).
- `<!-- pdf pages 41-48 -->` — chunk granularity (marker conversions).

```sh
pdftoppm -f 42 -l 42 -r 150 -png source/pdfs/sat-practice-test-11-digital.pdf /tmp/page
```

## Known limits

- **Practice tests are from marker.** Two-column question pages interleave under `pdftotext`, which
  splices passages into each other. Marker keeps the columns. Underlined and struck-through
  grammar options lose their marking, and tables/graphs become caption text — open the PDF.
- **Barron's prose is spoken.** Its equations are alt-text ("left parenthesis x squared ..."), no
  LaTeX. Fine for grammar, annoying for math notation.
- **Cross-text and table questions** in the practice tests may have their two texts split by a
  heading. Marker keeps each text intact but not always adjacent.
- Figures are not extracted; `source/markdown/` holds no `images/`.

## Regenerating

```sh
python3 "ap precalc/.tools/pdftotext2md.py" source/pdfs/barrons-digital-sat-premium-2026.pdf source/markdown-text-layer/barrons-digital-sat-premium-2026.md
"ap precalc/.tools/.venv/bin/python" "ap precalc/.tools/marker_chunk.py" source/pdfs/sat-practice-test-11-digital.pdf source/markdown/sat-practice-test-11-digital.md 8
python3 "sat math/source/add_headers.py"   # run from repo root
```

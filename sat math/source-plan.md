# Source map — which book does which job

Three jobs, three kinds of book. Using one for another's job is how a lesson ends up teaching
the right mathematics in the wrong language.

| Job | Source | Why |
|---|---|---|
| Decide what is required | `assessment-framework-for-digital-sat-suite.md` | The four math domains and their skills are enumerated here. Anything outside them is enrichment. |
| Carry the exam voice and the explanations | `sat-practice-test-4..11-digital.md` + `-answers-digital.md` | Real questions plus College Board's own typed explanations: the only place the test's phrasing is on record. |
| Carry tactics and shortcuts | `barrons-digital-sat-premium-2026.md` (in `sat english/source/`) | Concept review in exam vocabulary, plus the Backsolve/Plug-In style shortcuts a test-prep book exists to supply. |
| Carry depth and exercise volume | `openstax-algebra-and-trigonometry-2e.md` | SAT math stops inside Algebra 2 + a little trig and stats. Long explanations, hundreds of exercises with answers in-book. |
| Say how hard an item is | `question-bank/` (College Board Educator Question Bank) | The only source that publishes a difficulty per item — Easy/Medium/Hard plus a 1–7 band — and the skill it tests. 927 live Math items with official explanations. |

Precedence when they disagree: framework, then practice tests, then Barron's, then OpenStax. The
Question Bank never overrides anyone on content — it only supplies the difficulty label.

## What the framework actually says

Domains and their weight in the Math section (from the framework, chapter 3):

| Domain | Weight |
|---|---|
| Problem-Solving and Data Analysis | ~15% |
| Advanced Math | ~35% |
| Algebra | ~35% |
| Geometry and Trigonometry | ~15% |

Two modules of 22 questions (20 scored, 2 pretest), 35 minutes each; the second module is
chosen from performance on the first. ~75% multiple choice, ~25% student-produced response (no
options, answer typed in a box). A reference sheet of formulas is available during the test, so
memorising formulas is not the skill under test; recognising which formula a question wants is.

Scored question counts per domain are tighter than the percentages suggest: Algebra 13–15,
Advanced Math 13–15, Problem-Solving and Data Analysis 5–7, Geometry and Trigonometry 5–7, out
of 40 scored questions.

## How the sources handle the same topic

**Quadratics / Advanced Math.** The framework asks for equivalent expressions, nonlinear equations
in one variable, and systems. Barron's gives the procedural route (factor, complete the square,
discriminant, vertex form) with the shortcut of sketching to kill answers. OpenStax spends several
chapters on polynomials, quadratics, and rational expressions, with the derivations and hundreds
of exercises that Barron's skips. Take: procedure and shortcuts from Barron's, drill volume from
OpenStax, and the exact skill boundary from the framework so time is not spent on, say,
complex-number arithmetic the test never asks for.

**Problem-Solving and Data Analysis.** Percentages, rates, ratios, unit conversion, one- and
two-variable data, probability and inference, statistics including standard deviation and margin
of error. This is where students lose the most points to reading rather than mathematics. Barron's
is the better teacher here; OpenStax scatters the same content across chapters and books. The
framework's skill statements are unusually explicit for this domain and are worth reading before
designing drills.

**Geometry and Trigonometry.** Area and volume, lines and angles, right triangles, trigonometry of
right triangles, radians and the unit circle. Barron's covers it as a formula-recall chapter;
OpenStax gives the derivations. The framework caps trig at right-triangle ratios plus radian
conversion, so the unit-circle chapters in OpenStax are beyond scope except for the values at
30/45/60.

## Known conversion limits

- Practice tests are marker output because poppler interleaves the two columns. Grammar-style
  underlines are lost; every figure needs the PDF page.
- OpenStax formulas are OCR and occasionally wrong. Cross-check in `source/markdown-text-layer/`
  or render the page.
- The scoring guides give raw → scaled conversions. Useful for turning a practice test into a
  target score, not for teaching.

## Not downloaded

- Meltzer's books (see `sat english/source-plan.md`): grammar and reading, not math.

## The Question Bank

`question-bank/` is the one source that answers "how hard is this question". It is an API, not a PDF:
`fetch.py` downloads it (see its README for the endpoints). Two things to keep in mind:

- It carries no item provenance. Nothing in the bank says "Practice Test 8, Module 1, Question 1", so
  tying a question in this repo to its bank item is a text match, not a lookup. The decks carry the
  matched id (`qb:`) on every slide so the label can be checked.
- Its figures are images and its math is spoken alt-text, so it is a poor place to read a graph
  question and a good place to find out that a question is Hard. The practice-test markdown is still
  the better copy of the item itself.

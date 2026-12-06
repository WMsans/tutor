# SAT first-session diagnostics

Two single-file decks, built from the same engine:

| Subject | Output |
|---|---|
| SAT Math | `sat math/dist/First Class Diagnostic.html` |
| SAT Reading & Writing | `sat english/dist/First Class Diagnostic.html` |

Each output is self-contained: KaTeX, its fonts, the styles and the engine are inlined, so the
file opens from disk with no network and no `vendor/` folder next to it.

## Layout

```
engine.css        shared styles (stage, motion, question layout)
engine.js         shared renderer; reads window.DECK
math.deck.js      40 questions, 5 bands, Math
english.deck.js   38 questions, 5 bands, Reading & Writing
build.py          inlines both decks into ../<subject>/dist/
```

`build.py` borrows KaTeX from `ap precalc/deck/vendor/katex`, the same copy the AP Precalculus
decks use, so there is still only one font set on disk.

## Rebuilding

```sh
python3 "sat deck/build.py"            # both
python3 "sat deck/build.py" math       # one
```

## Where the questions come from

Every stem, passage, table and answer choice is from the College Board practice tests 4–11 in
`sat math/source/markdown/` and `sat english/source/markdown/`. Nothing is invented. The answer
shown on each slide is the one in the matching `sat-practice-test-N-answers-digital.md`, and the
`src` line under each question names the test, section, module and question number so any item can
be checked against the PDF.

Questions that depend on a figure the markdown does not carry (graphs and scatterplots) were left
out rather than redrawn from memory. Tables and notes are reproduced as data, not images.

## Difficulty bands

College Board does not publish a difficulty for each item. The five bands follow the order the
tests themselves use — questions ascend within each module — and each band is described by what it
asks for rather than by a score range. Treat the band boundaries as an estimate, and trust the
first band that made the student work over the exact question where the deck happened to switch.

| Band | Math | Reading & Writing |
|---|---|---|
| 1 | one operation: substitution, percent, unit rate | word meaning with an obvious clue, main purpose, single-rule grammar |
| 2 | two steps: linear models, similar figures, margin of error | precise word choice, first punctuation rules |
| 3 | interpretation: slope, intercept, rearranging for a variable | structure, function, evidence from a table or quotation |
| 4 | multi-step: scaling laws, statistics with a change, inequalities | transitions, dangling modifiers, dense argument |
| 5 | top of module 2: vertex form, discriminants, modelling | synthesis with a stated goal, logical completion, cross-text |

## Editing

Questions are plain objects: `t` (band), `tag`, `src`, `stem`, optional `pre`, `math`, `table`,
`notes`, `choices`, `ans`, `note`. In text, `$…$` is inline math, `\$` is a literal dollar sign,
`[[…]]` underlines, `**…**` emphasises, four or more underscores become a blank, and a blank line
starts a new paragraph. `ans` is a choice letter when `choices` exist, otherwise the value of a
student-produced response.

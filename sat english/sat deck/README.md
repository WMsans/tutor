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
math.deck.js      40 questions, 16 sections, Math
english.deck.js   38 questions, 10 sections, Reading & Writing
build.py          inlines both decks into ../<subject>/dist/
```

`build.py` borrows KaTeX from `ap precalc/deck/vendor/katex`, the same copy the AP Precalculus
decks use, so there is still only one font set on disk.

## Rebuilding

```sh
python3 "sat english/sat deck/build.py"            # both
python3 "sat english/sat deck/build.py" math       # one
```

## Where the questions come from

Every stem, passage, table and answer choice is from the College Board practice tests 4–11 in
`sat math/source/markdown/` and `sat english/source/markdown/`. Nothing is invented. The answer
shown on each slide is the one in the matching `sat-practice-test-N-answers-digital.md`, and the
`src` line under each question names the test, section, module and question number so any item can
be checked against the PDF.

Questions that depend on a figure the markdown does not carry (graphs and scatterplots) were left
out rather than redrawn from memory. Tables and notes are reproduced as data, not images.

## Order and difficulty

The deck is ordered by **question type**, not by difficulty. One section per skill the test names,
in the framework's domain order (Algebra → Advanced Math → Problem-Solving and Data Analysis →
Geometry and Trigonometry; Information and Ideas → Craft and Structure → Expression of Ideas →
Standard English Conventions). Inside a section the questions run **easy → medium → hard**.

Both the section and the difficulty come from the College Board
[SAT Suite Educator Question Bank](../source/question-bank/), which publishes an Easy / Medium /
Hard label for every item plus a finer 1–7 band. `fetch.py` in that folder downloads it; each slide
shows the label on its chip and carries the bank's item id (`qb:`), so any label can be traced back
to the item's file under `math/` or `reading-writing/` (or `index/`, if it is not live) in one step.

How a deck question was tied to a bank item: the bank does not publish which practice-test question an
item is, so the two were matched by text — the whole item (passage, stem, choices) plus, separately,
the ask. 40/40 Math and 37/38 Reading & Writing matched clearly; the lowest accepted score was 0.62
and the next-best candidate was usually far behind. Three Reading & Writing questions carry no label,
and they sit at the end of their section: Practice Test 5 M1 Q5 and M2 Q4 are live but absent from
the bank's own listing, and Practice Test 5 M1 Q9 has no copy among the bank's live items at all (the
nearest candidate scored 0.34 — the same subject, a different passage). Their chips read *difficulty
not published by the bank*.

The old five hand-made bands are gone. They were assigned from where a question sat inside a module,
which disagreed with the official labels often enough to be misleading — several questions the deck
called tier 1 are labelled Hard, and several it called tier 4 are labelled Easy.

## Editing

Questions are plain objects: `t` (section number, 1-based into `sections`), `d` (the official
difficulty), `band` (the bank's 1–7 scale), `skill` (the official skill name), `qb` (the bank's item
id), `tag`, `src`, `stem`, optional `pre`, `math`, `table`,
`notes`, `choices`, `ans`, `note`. `d` is `Easy`, `Medium`, `Hard`, or `not published` — the last
with either no `qb` (no bank copy at all) or a `qb` the bank does not list, and `band` 0.

In text, `$…$` is inline math, `\$` is a literal dollar sign,
`[[…]]` underlines, `**…**` emphasises, four or more underscores become a blank, and a blank line
starts a new paragraph. `ans` is a choice letter when `choices` exist, otherwise the value of a
student-produced response.

After editing a question, re-derive its bank item and label:

```sh
python3 "sat english/source/question-bank/match.py"     # prints a match and id per question
python3 "sat english/sat deck/check-labels.py"          # verifies every label against the source
python3 "sat english/sat deck/build.py"                 # rebuilds both dist files
```

`check-labels.py` compares each `d`/`band` against the item its `qb` cites. It catches a label that
drifted from its id; it cannot tell you the id itself is wrong — that is what `match.py`'s score and
gap columns are for.

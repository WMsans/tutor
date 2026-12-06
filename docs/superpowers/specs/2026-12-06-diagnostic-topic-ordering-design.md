# Ordering the SAT first-session diagnostics by question type and official difficulty

2026-12-06

## Intent

`sat math/dist/First Class Diagnostic.html` and `sat english/dist/First Class Diagnostic.html` claim to be
"easiest to hardest". They are not: each question carries a hand-written tier (`t: 1..5`) assigned from its
position inside a practice-test module, and the order inside a tier is the order the questions appear in the
source files. Two problems follow. The band boundaries are a guess, and 40 questions pooled from four tests
land in an order no one can defend.

The College Board SAT Suite Educator Question Bank publishes a difficulty for every item (Easy / Medium /
Hard) plus a finer `score_band_range_cd` 1–7, and names the skill each item tests. That is a real total
order over the deck's own questions, and it also gives the deck a spine a tutor can use: group by question
type, then run easy → hard inside each type.

## Goals

- Download the Question Bank as a source in this repo, in the same shape as the other sources.
- Replace the five hand-made tiers with **sections = the official skill** (question type). Inside a section,
  questions ascend by the official difficulty.
- Every question shows its official label; the deck never invents one.
- Reorder both decks; keep the question text, answers and tutor notes exactly as they are.

## Non-goals

- No new questions. The pool stays the practice-test items already in the deck.
- No change to the meaning of a slide: same layout, same reveal-on-`A`, same keyboard navigation.
- Not a rewrite of the engine's rendering; only the section scaffolding and colour change.

## Anti-goals

- Guessing a label for an item College Board has not published one for.
- Silently dropping a question because it did not match.
- A "difficulty" scale that mixes official labels with my own estimate without saying which is which.

## Constraints

- **The bank does not publish item provenance.** There is no "Practice Test 8 M1 Q1" field, so each deck
  question has to be matched to a bank item by text. Done: 77 of 78 matched at ≥ 0.62 on a combined
  whole-item + ask similarity (median 0.95, next-best candidate usually far behind); the 78th scored
  0.34 and is left unlabelled rather than labelled wrongly.
- **The API bans bursts.** ~230 concurrent requests got the whole IP 403'd for ~35 minutes. The fetcher must
  pace at ~3 concurrent with a delay and back out on 403.
- Item text is one request per item (2,037 live items); the index (id, difficulty, domain, skill) is two
  requests.
- `git` here ignores `*.pdf`; markdown sources are committed. The download must therefore land as markdown
  (plus a small index), not a PDF.

## Approaches

1. **Match the deck to the bank (chosen).** Fetch the bank, match each existing deck question to its bank
   item, reorder by the item's official label and skill. Keeps every already-written tutor note and
   explanation. Cost: the matches are inferred, so a wrong match silently mislabels a question. Mitigated by
   requiring a high similarity margin and by recording the bank item id on every slide so any label can be
   checked against the source in one step.
2. **Rebuild the deck from the bank's own items.** Pick items by label directly; no matching needed. But the
   bank's item text is MathML alt-text and its figures are images, and the deck's 40 hand-written
   explanations would be lost or rewritten. Rejected: throws away good material to fix an ordering problem.
3. **Sort by `score_band_range_cd` only, keep the five tiers.** Smallest diff. Rejected: still a guess at
   where the five boundaries fall, and it does not deliver question-type sections.

## The parts that are decided

- **Sections = official skill**, domain-ordered as the framework orders domains (Algebra, Advanced Math,
  Problem-Solving and Data Analysis, Geometry and Trigonometry; Information and Ideas, Craft and Structure,
  Expression of Ideas, Standard English Conventions), and skills in the bank's own order inside a domain.
  A section with one question stays a section.
- **Order inside a section:** Easy → Medium → Hard, then `score_band_range_cd` ascending, then the existing
  deck order as a stable tiebreak.
- **Difficulty is shown per question**, as a chip: `Section name · Medium`. Colour is the difficulty
  (green / amber / red), so the rail of 40 dots shows the climb inside each section. Section cards take a
  domain colour.
- **Unmatched items** keep their place in the section their text belongs to and show `difficulty not
  published` instead of a label. Three R&W questions end up there: Practice Test 5 M1 Q5 and M2 Q4
  (live, but absent from the bank's listing) and Practice Test 5 M1 Q9 (no bank copy among the live
  items; best candidate scored 0.34). A match below 0.55 is treated as no match at all.
- **The five-tier ladder art is replaced** by a section strip: one cell per section, grouped by domain,
  filled up to the current section. The "harder / later" axes no longer describe anything true.
- **Copy that describes tiers** — title sub, "five bands, easiest first", the stop-at-the-first-band rule,
  the closing scorecard — is rewritten to describe sections and difficulty labels.

## What is left to the builder

- Wording of the ~26 section descriptions (`what` / `topics`) from the bank's skill names and the framework's
  skill statements.
- Whether the exported bank files carry the official rationale. Included by default: it is the same request,
  and it makes the download a drill source rather than an index.

## Deliverables

```
sat english/source/question-bank/        new source, one copy on disk
  README.md                              what it is, endpoints, how to refetch, limits
  fetch.py                               paced fetcher, index + item text
  index.md                               id · difficulty · band · domain · skill (2,037 rows)
  math.md                                one entry per item: stem, choices, answer, explanation
  reading-writing.md
sat math/source/question-bank            symlink → ../../sat english/source/question-bank
sat english/sat deck/{math,english}.deck.js   reordered; each question gains d/skill/qb
sat english/sat deck/engine.{js,css}     sections instead of tiers; difficulty chip; section strip
sat english/sat deck/build.py            unchanged
sat */README.md, sat */source-plan.md     "easiest to hardest" → "by question type, easy to hard inside"
```

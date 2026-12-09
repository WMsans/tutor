# SAT Suite Educator Question Bank

The College Board's own item bank, downloaded. Every item carries the difficulty the bank publishes
(Easy / Medium / Hard), the domain, the skill, and — on the bank's side — a 1–7 `score_band_range_cd`
that refines those three labels exactly: 1–3 are Easy, 4–5 Medium, 6–7 Hard.

This is the only source in the repo that says how hard an item is. The practice tests order questions
within a module; the bank names the level.

| Path | What it holds |
|---|---|
| `math/<domain>/<skill>/<difficulty>.md` | the 927 Math items that are *live* (already on a full-length practice test), with stem, choices, answer and the bank's explanation. One file per skill and difficulty. |
| `reading-writing/<domain>/<skill>/<difficulty>.md` | the same for the 1,110 Reading & Writing live items. |
| `index/<section>/<domain>/<skill>.md` | every item the bank lists — id, difficulty, band, domain, skill — across SAT, PSAT/NMSQT & PSAT 10, PSAT 8/9 (3,663 items). No text. |
| `fetch.py` | the downloader. Writes the tree above. |
| `.raw/` | raw JSON per item, cached by `fetch.py`. Gitignored; delete freely. |

```
math/algebra/linear-functions/easy.md        # 55 live items
math/algebra/linear-functions/medium.md
reading-writing/information-and-ideas/command-of-evidence/hard.md
index/reading-writing/information-and-ideas/command-of-evidence.md
```

Folder names are the bank's own labels, lowercased with hyphens (`Problem-Solving and Data
Analysis` → `problem-solving-and-data-analysis`). The leaf is the difficulty: `easy`, `medium`,
`hard`, or `not-published` for the live items the bank does not list. Each item repeats its full
label as a `### Easy · band 2 · Algebra · Linear functions` heading, so a file also reads correctly
when grepped on its own. All items live in whichever folder they belong to; `index/` is the only
place a non-live item appears.

## Refetching

```sh
python3 "sat english/source/question-bank/fetch.py"                 # from scratch, ~10 min
QB_CACHE=/tmp/qb-cache python3 "sat english/source/question-bank/fetch.py"   # reuse a cache
```

Two things make this download awkward, and `fetch.py` handles both:

- **No bulk text endpoint.** The index is two requests; the *text* of a question is one request per
  question. So 2,037 requests, paced at three at a time. A burst of ~230 concurrent requests gets the
  whole IP 403'd for around half an hour — that is measured, not guessed.
- **No item provenance.** The bank never says "Practice Test 8, Module 1, Question 1". Matching a
  question in this repo to its bank item means comparing text. The deck files carry the bank item id on
  every slide (`qb:`), so any label can be traced back here.

## What the API is

Public, keyless, JSON. The site at `satsuiteeducatorquestionbank.collegeboard.org` is a React app over
four endpoints, all `POST`/`GET` under
`https://qbank-api.collegeboard.org/msreportingquestionbank-prod/questionbank`:

| Endpoint | Body | Returns |
|---|---|---|
| `digital/get-questions` | `{asmtEventId, test, domain}` — 99 SAT / 100 PSAT 10 & NMSQT / 102 PSAT 8/9; test 1 R&W, 2 Math; domain `INI,CAS,EOI,SEC` or `H,P,Q,S` | every listed item: `questionId`, `external_id`, `uId`, `difficulty`, `score_band_range_cd`, `primary_class_cd_desc`, `skill_desc` |
| `digital/get-question` | `{external_id}` | one item: `stem`, `stimulus` (the passage, R&W), `answerOptions`, `correct_answer`, `rationale` |
| `lookup` | — | `mathLiveItems` / `readingLiveItems`: the `external_id`s of items already on a full-length practice test, plus the assessment/domain/skill menu |
| `pdf-download-v2` | `{asmtId, test, configKey, questions:[{questionId}]}` | a job; poll for `{status, downloadUrl}` — the site's "Export" button |

## Known limits

- **Math is spoken, not LaTeX.** Every expression arrives as MathML with an `alttext` that spells it out:
  `StartFraction 12 x plus 28 Over 4 EndFraction`. `fetch.py` keeps the alttext. Good for grepping,
  poor for reading a fraction. The practice-test markdown in `../markdown/` has the same content laid
  out as the exam printed it.
- **Figures are images.** A graph or scatterplot question arrives as text plus a missing figure.
- **`stimulus` vs `prompt` vs `stem`.** R&W puts the passage in `stimulus` and the question in `stem`.
  Math puts everything in `stem`. Some items use `prompt` instead; `fetch.py` prints whichever exist.
- **18 live items are absent from every index the bank serves.** They are on current forms, so they have
  no published difficulty. They are still fetched (they are live), so they sit in
  `<section>/<domain>/<skill>/not-published.md`.
- **Item ids.** `external_id` is the UUID every endpoint takes. `questionId` is the 8-hex id the results
  table shows. `uId` appears in the listing but is not used by any endpoint.

# Polish log — AP Precalculus diagnostic deck

Style was specified by the user ("3b1b animated style"), so this ran as one direction
rather than the usual three: Manim palette on near-black, Computer Modern everywhere
(KaTeX's own fonts, so prose and maths share one voice), transitions as fade + small
rise + clip-path wipe (the "writing on a board" gesture), a drawn staircase as the
deck's one recurring figure.

## Round 1 — first render, three worst things

1. **Everything was on one slide.** `.hiw{display:grid}` outranked `.slide{display:none}`,
   so the "how it works" panel printed on top of every question. Scoped it to `.slide.on.hiw`.
2. **Display maths floated centred under left-aligned prompts.** KaTeX centres in display
   mode; needed `.math .katex-display>.katex{text-align:left}`.
3. **Answers never appeared.** `.answer{opacity:0}` was only undone by the reduced-motion
   branch, so a reveal showed the rule and the note but no answer. Replaced with an
   `ansIn` keyframe that animates opacity and clip-path together.

Also: literal `<em>`/`<b>` in titles, invisible rail (stray `q.tierColor` assignment lost
in an earlier refactor), and `--faint:#4a5158` at 3:1 contrast.

## Round 2 — after fixes

1. **Tier cards were a title and a lot of air.** Added the staircase, dimmed except the
   current step, plus one small graph per tier (parabola, cubic, 2^x, sine, tangent) —
   each drawn on entry and each previewing a question in that tier.
2. **The sketch overflowed the slide.** Domain mapping ran to x = −69; rescaled to
   x ∈ [−2.2, 2.2] and fixed the tangent segment to touch the curve once.
3. **Question slides had a dead band under the maths.** Moved the "press A" affordance
   into the footer next to the counter and gave the answer slot a short board-rule that
   lights on reveal, so the reserved space reads as intentional.

Also: answer set notation (`x ∈ {π/6, 5π/6}` instead of a bare comma list), middot
separators replaced with commas / em dashes, note text 18 → 21px.

## Known limits

- Not checked on a projector or on Safari/Firefox; verified in Chromium only.
- `x ≠ 3` renders because some KaTeX font supplies the glyph; if a future KaTeX build
  changes that, the domain answer would show a fallback glyph.

## Round 3 — expanded from 19 to 52 questions

Tiers now run 12 / 10 / 10 / 10 / 10, climbing within each tier as well as across
them: `2(3x-4)=10` before `|x-3|=7`, `cos(π/3)` before `arccos(-√3/2)`, factoring a
limit before implicit differentiation.

1. **Rail became a barcode at 52 ticks.** Ticks narrowed to 9px and the rail now
   breaks into one cluster per tier, so five blocks of progress are legible instead
   of 52 identical dashes.
2. **Stacked fractions fought the ANSWER label** — short numeric answers switched to
   `\tfrac` so `1/6` and `3/4` sit on the label’s baseline instead of towering over it.
3. **A bad bulk edit blanked every answer field.** Splitting each line on the last
   quote instead of the first folded the note into the answer string. Rebuilt the
   whole question array from source rather than patching it, then re-verified:
   52 questions, 52 answers, 52 notes, every slide screenshotted.

---

# Polish log — Lecture 1 (`Lecture 1 - Four Curve Behaviours.html`)

Inherited the approved Manim near-black / Computer Modern (`KaTeX_Main`) / `1280×720`
system from `First Class Diagnostic.html` (recorded in `direction-approved.md`).
Added two real time-driven `requestAnimationFrame` 3b1b scenes (Play/Pause, interactive
scrubber, live tangent slope & regime readout), 1 interactive Worked Example, 6 ramped
Practice slides with keypress `A` reveal, and 1 Closing Summary & Homework slide.

## Round 1 — first render, critical fixes

1. **Stray IIFE `()` after `PRACTICES.forEach(...)`** threw a `TypeError` before Slide 12
   and the navigation setup ran, leaving `#stage` blank on initial load. Caught via
   Node DOM-stub check and fixed.
2. **Slide 8 (`Practice 3`) & Slide 4 (`Explain 3`) vertical collision**: `.q .body`
   centered tall MC + answer stacks onto the top `.chrome` chip and bottom `.rail`, and
   Slide 4's limit box overlapped the footer hint. Tightened `.explain` / `.q.has-choices`
   padding, prompt/choice sizes, and `.wstep` spacing.
3. **Black-filled SVG curves & invisible ticks on Slides 1 & 9**: `.fig .cv` and
   `.fig text` only matched inside `.fig`, leaving SVGs in `.title-fig` and `.mc-figs`
   with default black fill. Unified under `.gsvg`.

Also fixed `.why` flex-child splitting around inline `$math$` by wrapping `rich(q.why)` in
a single `<span>`, and added `minmax(0, ...)` on `.qgrid` so wide KaTeX answers never squash
the right-hand graph.

## Round 2 — after fixes (all 12 slides inspected in headless Chromium)

1. **Slide 6 (`Practice 1`) answer clipped on right**: 2-column `\begin{aligned}` pushed
   past the left column divider. Stacked the 4 intervals vertically at compact `23px`.
2. **Slide 4 (`Explain 3`) limit wrap & Slide 3 orphan `).`**: Wrapped each limit in its own
   `white-space: nowrap` container inside `.limit-box`, and tightened Slide 3 card copy to
   eliminate the orphan `).`.
3. **Slide 2 (`Explain 1`) live `m = +0.72` label touched tangent line**: Added `#0a0b0d`
   halo (`paint-order: stroke`) and slope-sign horizontal offset on `slopeTag`.

Also shortened Slide 12 footer line to eliminate the trailing `1.1.` orphan line.

## Round 3 — final inspection

Rebuilt `dist/Lecture 1 - Four Curve Behaviours.html` (0.7 MB, single self-contained
offline file with inlined KaTeX CSS/JS/woff2) and verified all updated slides (`2`, `3`,
`4`, `6`, `12` plus regime 4 at `t=0.82`) in headless Chromium at `1280×720`. Zero
overlaps, zero clipping, and clean legibility across all 12 slides. Note: `design_lint.py`
automated DOM check skipped because Python `playwright` is not installed in this
environment; verification performed via Node JS checks + headless Chromium screenshots.

## Round 4 — expanded to 26 slides for a full 60-minute class + Rate of Change bridge

Added diagnostic debrief + 2 algebra warm-ups (inequality sign flip, cancelled hole domain),
2 new interactive 3b1b rate-of-change scenes (Secant → Tangent `h → 0`, and Equal-Step
Secants Prove Concavity with live slope bar chart), 2 new Worked Examples, and 4 new
Rate of Change practice slides (total: 26 slides across 3 structured blocks + opener/close).

Inspected all new/updated slides in headless Chromium and fixed:
1. **Slide 7 (`Explain 2`) bar-label collision & equal adjacent steps**: switched from
   8 symmetric cosine steps to 6 steps of `Δx = 1` on `0.2x³ - 0.9x² + 3.5` (inflection
   at `x = 1.5`), giving strictly decreasing slopes (`+1.1 → -0.7 → -1.3`) then strictly
   increasing slopes (`-1.3 → -0.7 → +1.1 → +4.1`), and moved the bar-chart caption into
   its own clear band above the `+4.1` bar.
2. **Slide 6 (`Explain 1`) & Slide 7 headings**: tightened to single lines.
3. **Slides 8, 9, 23 (`Example 1`, `Practice 1`, `Example 3`)**: aligned multi-part
   answers with `\begin{aligned}` so `[3, 6]: 1/3` and `concave down` never split across
   lines, and nudged `(0, 1)` label into clear space on Slide 23.

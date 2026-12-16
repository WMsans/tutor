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

---

# Polish log — Lecture 2 (polynomials: extrema, rates, end behaviour)

Assembled from the Lecture 1 shell (CSS + helpers verbatim) with new slide code. Verified in
Chromium at 1280×720 by loading each slide through `#<n>` / `#<n>r` and reading the rendered screen.

## Round 1 — three worst things

1. **The CSS never applied.** The first assembly dropped the opening `<style>` line, so the
   stylesheet printed as body text. Fixed the slice; a cached copy made it look unfixed for one
   extra render, so the check is now `location.reload()` plus a `document.styleSheets` count.
2. **Example 1's answer was a row of buttons.** Interval spotlight pills were appended where the
   answer value belongs, so `ANSWER` pointed at three chips. In the final version the answer is text
   and the pills are gone.
3. **Multiple-choice options split mid-sentence.** `.choice` is a flex row, so bare text and each
   inline-math span became separate flex items: option (B) rendered as
   `p has at least one relative maximum or` … `(-2, 3) .` with `minimum on` on a third line. The
   builder now wraps the option body in one span.

Also: `\text{…}` written with a single backslash in the JS source became a tab, printing
`extrel.max(3, 28)`; caught on screen, re-escaped.

## Round 2 — the source rewrite

The first build used invented polynomials. Re-sourced every example and exercise to Barron's Ch. 2
(§2.1, §2.3, §2.4, Ch. 2 MC) plus OpenStax §3.3 and the CED's own sample item; the explain scenes
now animate the book's own curves. Three things that only showed up on screen:

1. **Practice 2's figure was unreadable.** `g(x) = −3(x−1)²(x+1)(x−5)` has a local maximum of `136`
   at `x ≈ 3.89` before its right arm falls to `−∞`, so a linear-scale plot squashed every intercept
   onto the axis. Barron's Figure 2.19 is a sketch with only the x-axis scaled. Dropped the figure
   and said why in the note.
2. **Explain 2's endpoint label fought the relative-minimum dot.** At `x = 1` the coordinate text and
   `rel. min` sat in the same 14-pixel band; only the left endpoint is labelled now.
3. **Explain 4's share was inverted** (leading term over p, not p over the leading term) and reported
   `100.5%`. It now reports the lower-order terms as a share of the leading term, `175%` at `x = 3`
   falling to `0.45%` at `x = 949`.

Every coordinate on a slide is computed, not estimated: `x⁴ − x³ − 5x² + 1` turns at exactly
`−1.25, 0, 2` because `f′(x) = x(4x + 5)(x − 2)`.

## Round 2 — doubled to 50, ten per set

24 more questions appended to the array; because slides are built per set with
`QS.filter(q => q.t === tier.n)`, they land at the end of their own set without touching order.

1. **The footer grew to 40px on every slide.** 50 rail ticks plus a two-line source citation plus a
   wrapping reveal hint stacked up, so the footer's top edge rose 18px and three question slides ran
   into it. Shortened the source strings to a footnote ("Barron's §8.10 extended"), set the hint to one
   line, put `.foot-right` on `flex:none`, and tightened the rail to 8px ticks with a 3px gap. The check
   now measures rail-right against footer-right-left as well as content-bottom against footer-top.
2. **Apostrophes inside LaTeX broke a generator line.** `$D'>0$` closed the string early; written as
   `$D^{\prime}>0$` instead. Same lesson as round 1 — the question array is generated, not hand-typed.
3. Every new answer was checked numerically in Python before it went in: equation roots on a 400,000
   point grid, the S4d inequality's two intervals against sampled points, and the ranges of the secant
   and cosecant questions against their stated intervals.

## Known limits

- Chromium only, 1280×720 only; projector and Safari/Firefox untested.
- The three explain scenes animate from `t = 0` on entry; review them with `#6t=0.7`, `#7t=0.95`,
  `#15t=1`.
- Practice 2 has no graph on purpose (see Round 2); Practice 4 and 8 are text-only.

---

# Polish log — Trigonometry Practice (Unit 3)

Same approved shell as the diagnostic (Manim palette, Computer Modern, 1280×720, `A` to reveal).
New deck, 50 questions in five topic sets (ten each), sourced from Barron's Ch. 8/9 and four CED sample-exam
items. Every question adds a `work` array — numbered steps under the answer — and a `src` citation
in the footer, because "the answer" was the part students could already get and "why" was not.

1. **All LaTeX was eaten on the first build.** The question array was hand-written into the deck and
   the backslashes were escaped twice on some fields and not at all on others, so `\tfrac` printed as
   `tfrac` and `\\le` printed as a line break. Rebuilt the array from a generator that JSON-encodes
   each string exactly once; the check is now `new Function('return ' + arraySource)` plus a scan for
   `.katex-error` on every slide.
2. **Answers did not fit under figures.** The diagnostic reserves 126px for answer + note; four steps
   need more. Reduced prompt/math/answer type by 2–6px, dropped `.answer-block`'s min-height, and
   tightened `.answer-block` gaps. Verified by measuring every slide's lowest element against the
   footer top in headless Chromium; all 50 now clear it.
3. **Tier cards overflowed.** "Graph to equation, data to model" wrapped to two lines at 62px and
   pushed the preview sketch off the bottom of the slide. Shortened the five names to fit one line
   and deleted the per-card sketch — it was decorative, clipped, and its parabola/cubic/exp shapes
   belonged to the other deck.

Also: added `polar` and `vline` support to the graph helper (the limaçon and the tide line),
a compact `dtable.sm` variant for the 13-column temperature table, and set two errors in the source
rather than copying them — Barron's §8.10 example drops the endpoint solutions `x = 0` and `x = 2π`,
and its Ch. 8 multiple-choice Q4 has a sine value that contradicts its own answer key.

## Round 2 — doubled to 50, ten per set

24 more questions appended to the array; because slides are built per set with
`QS.filter(q => q.t === tier.n)`, they land at the end of their own set without touching order.

1. **The footer grew to 40px on every slide.** 50 rail ticks plus a two-line source citation plus a
   wrapping reveal hint stacked up, so the footer's top edge rose 18px and three question slides ran
   into it. Shortened the source strings to a footnote ("Barron's §8.10 extended"), set the hint to one
   line, put `.foot-right` on `flex:none`, and tightened the rail to 8px ticks with a 3px gap. The check
   now measures rail-right against footer-right-left as well as content-bottom against footer-top.
2. **Apostrophes inside LaTeX broke a generator line.** `$D'>0$` closed the string early; written as
   `$D^{\prime}>0$` instead. Same lesson as round 1 — the question array is generated, not hand-typed.
3. Every new answer was checked numerically in Python before it went in: equation roots on a 400,000
   point grid, the S4d inequality's two intervals against sampled points, and the ranges of the secant
   and cosecant questions against their stated intervals.

## Known limits

- Chromium only, 1280×720 only; projector and Safari/Firefox untested.
- Barron's Chapter 8 answer explanations are truncated in the source PDF (only Q1 survives), so every
  Barron's answer here was recomputed and checked numerically in Python before it went in.
- `docs/source-map.md` still maps the diagnostic only.

---

# Polish log — Lecture 3 (`Lecture 3 - Zeros, Multiplicity and Sign.html`)

Same approved shell as Lectures 1–2 (Manim near-black, Computer Modern via `KaTeX_Main`, 1280×720,
`A` to reveal, `Space` for scenes). New deck, 24 slides, Class 4 / CED 1.5: Part I zeros and
multiplicity (1.5.A.1–A.5), Part II successive differences and even/odd (1.5.A.6, 1.5.B), Part III
polynomial inequalities (1.5.A.3). Three time-driven scenes (multiplicity climbing 1→2→3, the complex
plane holding four zeros, a sign chart walking the intervals), two click-through boards, three
question slides that carry a signed number line instead of a curve.

Two helpers were added to the shell rather than copy-pasted per slide: `mountScene` (play / pause /
reset / scrubber wiring, one slide at a time) and `numberLine` (zeros, interval signs, solution span).
`buildQuestionSlide` gained a `figSvg` branch so a number line can sit where `makeGraph` sits.

## Round 1 — first render, three worst things

1. **Two answer lines ran past the right edge and were cut mid-word.** `P1` and `P2` answered in one
   long inline TeX line ("…so the graph crosses at all three"), which `.answer .val` cannot wrap.
   Both rewritten as `\begin{array}{l}` blocks. Same first-time mistake the trigonometry deck logged:
   the row separator needs four backslashes in the JS source, and two produce a LaTeX space instead,
   which silently renders every row on one line.
2. **Two explain boards overflowed into the footer.** Slide 6's margin panel (four telemetry rows,
   three steps, a three-line box) and slide 20's (telemetry, four steps, solution set) both pushed
   the last card past y = 658 and under the rail. Descriptions cut to one line each and slide 20's
   four Barron's steps merged into three; both now clear the rail.
3. **Every mini-graph in the even/odd matrix spilled outside its card.** `.mcard svg` is
   `overflow:visible`, so `x³ + x²` drew to y = 15.5 in a window topped at 6 and printed over the
   card border. Each of the four windows re-fitted to contain its own curve.

Also: the `2i` and "conjugates" labels collided in the complex plane (moved the caption below the
mirror line); the "crosses" label at x = 3 was clipped by the SVG edge (moved below-left); the
divider graphs carried labels that sat on top of their own curves (dropped on Part III, re-anchored
on Part I); and the three inequality slides had a dead lower half, so each got a signed number line —
`[-1,2] ∪ {4}` reads as a span plus an isolated dot, which is the point of the exercise.

## Round 2 — after fixes

1. **The number-line zeros were drawn open on a non-strict inequality.** `≤` includes its endpoints,
   so all nine dots were filled and the `open` flag left in the helper for a future strict item.
2. **Explain 4's heading pushed its lede onto a second baseline row.** Split it: h2 "Take differences
   until a row goes constant", lede "that row number is the degree".
3. **Part II's divider labelled one curve `x²` with the raw string, so `$x^2$` printed literally** —
   `makeGraph` point labels are `textContent`, not `rich()`. Label dropped; the two curves read as a
   pair without it.

Verified all 24 slides at 1280×720 in headless Chromium (`#N`, `#Nr` to reveal, `#Nt=0.95` to park a
scene), probing the sign-chart band colours at the pixel level to confirm all four intervals fill.
Reviewed with `design_lint.py check` and `polish.py shot` both unavailable (no Python playwright in
this environment); the screenshot sweep above is the substitute.

## Known limits

- Chromium only, 1280×720 only; projector and Safari/Firefox untested.
- Scenes animate from `t = 0` on entry; review them with `#6t=0.8`, `#7t=0.8`, `#20t=0.95`.
- Barron's Chapter 2 answer explanations stop at item 7 in the source PDF, so MC #8's key was
  derived (parity of the three intercepts) rather than copied.
- Practice 4 and 8 have no figure by design; Example 2 and Practices 7–8 use the number line instead.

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

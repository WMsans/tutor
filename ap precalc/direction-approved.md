# Direction Approved — Lecture 1 Slides

- **Exemption reason (`huashu-design` Narrow Bridge 3):** Iteration within an existing project where the visual direction is already established (`同一项目内已选定方向后的迭代`).
- **Established direction:** `dist/First Class Diagnostic.html` (source `deck/diagnostic.html`), documented in `docs/polish-log.md` and `docs/source-map.md` ("in the Manim idiom the first deck already established").
- **User's explicit instruction:** `"Please create the lecture 1 slides in @[dist] and create markdown homework in @[homework] as described in @[docs/learning-plan.md]. I would like the slides in format of 'explain, example question, practice questions*n', with 3b1b style math animation for explain. Use similar style as @[dist/First Class Diagnostic.html]."`
- **Inherited visual system:**
  - Palette: near-black `#0a0b0d` with subtle 64px graph-paper grid and radial vignette; Manim accents `--t1:#5cd0b3`, `--t2:#58c4dd`, `--t3:#f4d345`, `--t4:#b07fd0`, `--t5:#fc6255`, `--ok:#83c167`.
  - Typography: Computer Modern (`KaTeX_Main`) across prose and math.
  - Stage & mechanics: `1280×720` scaled canvas (`--k`), `←`/`→` navigation, `A` reveal with clip-path wipe + rule glow, bottom progress rail + counter, `localStorage` slide memory.
  - New elements for Lecture 1: real time-driven parameter-$t$ 3b1b explainer scenes (play/pause, scrubber, live tangent slope & regime readout in margin), worked example slide, 6 ramped practice slides, closing grammar slide.

## Lecture 2 — Polynomials: relative extrema, rates of change, end behaviour

- **Exemption reason (`huashu-design` Narrow Bridge 3):** same as above — iteration inside the
  established project direction, no new visual system.
- **User's instructions, in order:** `"Please create slides for Polynomials: relative extrema, rates of
  change, and end behaviour in @docs/learning-plan.md following existing format in @"dist/Lecture 1 - Four Curve Behaviours.html"`,
  then `"note that @deck/lecture-01.html already covered lecture 2 content. Also, please use
  questions/examples from @source/, especially borron's"`.
- **Numbering:** the plan's Class 3 material ships as **Lecture 2**, because Lecture 1 already carries
  Classes 1–2 (secants, AROC, tables). No separate Class 2 deck is planned.
- **Inherited system:** Lecture 1's CSS block and builders (`tex`, `rich`, `makeGraph`, `addChrome`,
  `makeDivider`, `buildQuestionSlide`), the 1280×720 stage, `←`/`→`, `A` reveal, `Space` play/pause,
  progress rail, `localStorage` slide memory (`ap_precalc_lecture_02_slide`).
- **Source spine — every stem and number is the book's:**
  - Barron's §2.1, Figure 2.4: `f(x) = x⁴ − x³ − 5x² + 1` with turns at `x = −1.25, 0, 2`
    (Explain 1 walk, Example 1, Part I divider, title figure).
  - Barron's Table 2.1 (zeros at −2, 0, 2 with forced extrema; no absolute extreme on an open
    interval) — Explain 2's three phases.
  - Barron's §2.1 Local Extrema / Point of Inflection theorems — the degree budget slide.
  - Barron's §2.4 Example 1 (`2x³ + 2x² − 8x − 8`) and Example 2 (`−3(x−1)²(x+1)(x−5)`) —
    Practice 1 and 2, steps 1–3 and the zeros/y-intercept.
  - Barron's §2.3 example `h(x) = −4x³ − 17x² − 14x + 6` — Explain 4's zoom-out and Example 2.
  - Barron's Table 2.7 — the 2×2 end-behaviour table.
  - Barron's Ch. 2 MC #4 and #5 — Practice 6 and 4.
  - Barron's Ch. 1 MC #3 and #6 — the two spaced warm-ups.
  - OpenStax §3.3 Try It 7 and exercises 23, 65 — Practice 3, 5, 7.
  - CED sample exam MC 1 — Practice 8.
- **Deliberate addition to the shared builder:** `.choice` bodies are wrapped in one span (bare text +
  inline-math spans are separate flex items and split an MCQ option mid-sentence), and
  `.answer .val .katex-display` is left-aligned so multi-line answers do not centre themselves.

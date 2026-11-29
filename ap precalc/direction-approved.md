# Direction Approved — Lecture 1 Slides

- **Exemption reason (`huashu-design` Narrow Bridge 3):** Iteration within an existing project where the visual direction is already established (`同一项目内已选定方向后的迭代`).
- **Established direction:** `dist/First Class Diagnostic.html` (source `deck/diagnostic.html`), documented in `docs/polish-log.md` and `docs/source-map.md` ("in the Manim idiom the first deck already established").
- **User's explicit instruction:** `"Please create the lecture 1 slides in @[dist] and create markdown homework in @[homework] as described in @[docs/learning-plan.md]. I would like the slides in format of 'explain, example question, practice questions*n', with 3b1b style math animation for explain. Use similar style as @[dist/First Class Diagnostic.html]."`
- **Inherited visual system:**
  - Palette: near-black `#0a0b0d` with subtle 64px graph-paper grid and radial vignette; Manim accents `--t1:#5cd0b3`, `--t2:#58c4dd`, `--t3:#f4d345`, `--t4:#b07fd0`, `--t5:#fc6255`, `--ok:#83c167`.
  - Typography: Computer Modern (`KaTeX_Main`) across prose and math.
  - Stage & mechanics: `1280×720` scaled canvas (`--k`), `←`/`→` navigation, `A` reveal with clip-path wipe + rule glow, bottom progress rail + counter, `localStorage` slide memory.
  - New elements for Lecture 1: real time-driven parameter-$t$ 3b1b explainer scenes (play/pause, scrubber, live tangent slope & regime readout in margin), worked example slide, 6 ramped practice slides, closing grammar slide.

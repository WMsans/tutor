# polish-log — Craft and Structure deck

Design direction is not new: the deck is the `dist/First Class Diagnostic.html` format, applied to a
different body of questions. What was checked is every slide in the new build, rendered at 1280×720.

Round 1 — first build, whole deck walked slide by slide.
1. Nothing rendered as a question. `t` (section number) was not in the field list the generator emits,
   so every section had zero questions and the deck was 9 slides. Fixed in `craft.deck.py`.
2. Stem, passage and copyright came out in the wrong order, and `<p>` tags survived into the choices.
   Fixed in the converter's `text_of` / paragraph handling.
3. The chip read "PURPOSE EASY — EASY": section labels carried the difficulty as well as the chip.
   Section labels now stop at the skill.

Round 2 — walkthrough slides read at size.
4. Half the "why" columns opened with "It most accurately describes …" — boilerplate that restates the
   question. The opener is now dropped (29 of 111 had one), and each column starts on the evidence.
5. Clipping cut the verdict off the end ("Thus, the purpose …" was the 97th word). `clip()` now keeps
   the first sentence and as much of the close as fits under the cap.
6. Wrong-choice lines began with a stray lowercase "because …" after the scaffold was removed.
7. The footer collided on the last slides: 111 rail ticks plus the hint wrapped the counter onto two
   lines. Dense rail, shorter hint, `nowrap` on `.foot-right`.

Round 3 — the awkward items.
8. Play dialogue and poems lost their lines (`\u0003` markers never reached the browser). Switched to a
   plain `\n` inside a paragraph, rendered as `<br>`.
9. `[[[Uncle Katsuhisa] was …]]` — an underlined sentence containing the test's own editorial bracket —
   defeated the underline regex and printed its markup. The close is now the first `]]`.
10. Four walkthrough slides overflowed their slot by 3–13px at the 0.6 floor. Tightened the column
    spacing rather than the type, then swept all 231 slides: none overflow.

Not changed: the dark stage, the grid, KaTeX-as-body-font, the difficulty colours, the rail. They are
the format the deck was asked to match.

# Source map — which book does which job

Three jobs, three books. They are not interchangeable and using one for another's job is
how a lesson ends up teaching the right mathematics in the wrong language.

| Job | Book | Why |
|---|---|---|
| Decide what is required | `ap-precalculus-ced-fall2026.md` + `ced-clarifications-2026-27.md` | The exam is written from the EK statements. Anything not in an EK is enrichment, and enrichment is what he has no time for. |
| Carry the AP voice, the rubric, and multiple-choice | `barrons-ap-precalculus-premium-2026.md` | Its prose is written in the exam's own vocabulary, and each chapter ends with MC questions and typed explanations. |
| Carry depth, worked examples, and volume of exercises | `openstax-precalculus-2e.md` | Long explanations, many figures, hundreds of exercises with answers in-book. |

Precedence when they disagree: CED, then the clarifications file, then Barron's, then
OpenStax. The clarifications matter — several Unit 1 and 2 EKs were rewritten for Fall
2026, and Barron's is already slightly out of date on the ones that moved.

## The four Class 2 topics, as the sources actually handle them

### 1.1 Change in tandem — the four curve behaviours

CED (pdf p.36–37, printed 29–30) gives the vocabulary and nothing else: `1.1.A.3` increasing,
`1.1.A.4` decreasing, `1.1.B.3` "concave up on intervals in which the rate of change is
increasing", `1.1.B.4` concave down. Then an exclusion statement worth reading twice:

> Discriminating between open intervals and closed intervals as it relates to intervals
> on which a function is increasing or intervals on which a function is decreasing is
> outside the scope of the AP Precalculus course and exam.

So the interval notation is graded loosely — the vocabulary is not. That is a gift: no
class time on notation hairsplitting, all of it on the four behaviours.

Barron's §1.3–1.4 (pdf p.78 onward) teaches it in the exam's words, including the phrase this student is
missing:

> Because the average rate of change is increasing as x increases, we say that the
> function is increasing at an increasing rate. In other words, not only is the
> population increasing over time, but it is also growing more rapidly as time passes.
> … the graph will be concave up.

and generalises it into a rule to memorise: *the rate of change of the average rates of
change of a quadratic function is constant.* That sentence is the whole of CED topic 1.3 (Barron's §1.4).

OpenStax §1.3 ("Rates of Change and Behavior of Graphs") is a different book wearing the
same title. It computes average rates of change from tables and graphs competently, and
finds increasing/decreasing intervals, local extrema — and stops. Concavity appears
three times in all 49,000 lines, all three in §4.7 on model selection. Taught from
OpenStax alone, a student learns the mathematics and never learns the words the rubric
is looking for. **This is exactly this student's failure mode, so OpenStax is used here
only for exercises, never for the wording.**

Take: wording from CED/Barron's, graphical exercises from OpenStax §1.3 (18–25 are
name-the-intervals and local extrema on graphs; 16–17 are estimate-the-AROC for Class 2).

### 1.2–1.3 Average rate of change, and reading a function type off a table

CED 1.3.A.3, as clarified: the average rate of change on $[a,b]$ *is* the slope of the
secant from $(a,f(a))$ to $(b,f(b))$. Barron's builds the entire section around that
identity, and adds the two extensions the exam likes: secants converging to a tangent as
the endpoints close in (§1.2, pdf p.65–69, with tables and figures), and constant second
differences meaning quadratic (§1.4).

OpenStax §1.3 gives the same definition with better scaffolding for a student who has
never seen $\Delta$ notation, plus a strong set of algebraic exercises: AROC on
$x$-to-$x+h$ intervals (5–15). Those are harder than the exam and build the fluency that
the exam's graph-reading questions quietly assume.

Take: definition and the "increasing at an increasing rate" reading from Barron's; the
drill volume from OpenStax 5–15; the type-of-function-from-a-table question form from
CED/Barron's (§1.4 works the $-30, -14, -4, 0, -2, -10$ table and concludes "quadratic,
concave down" — a near-exact twin of the diagnostic's last tier-2 question).

### 1.4–1.6 Shape is factor structure

CED 1.6.A.3 (pdf p.44) is one sentence with a lot in it: degree and sign of the leading term decide
the ends *because the leading term dominates*. Topics 1.4 (relative extrema, the
degree-minus-one ceiling on turning points) and 1.5 (complex zeros, conjugate pairs) sit
on either side.

Barron's turns this into a seven-step graphing procedure (§2.4) whose Step 5 is
multiplicity → behaviour at the intercept. It is procedural where the CED is conceptual,
which is an advantage for a student who is good at algebra: give him the procedure, then
show him the graph obeying it. Its end-behaviour notation matches the CED exactly.

OpenStax §3.4 is the better *teaching* sequence: factor to find zeros, then
multiplicities, then end behaviour, then degree-vs-turning-points, then the Intermediate
Value Theorem, each with worked examples (Example 2 factors $x^6-3x^4+2x^2$; Example 3
factors by grouping; Example 4 handles factored form). Its figures carry captions only —
render the page with `pdftoppm` when a graph matters.

Caveat: Barron's still presents polynomials in expanded form first. The diagnostic's
"write a possible expression from a graph" question is the reverse direction and is easy
to underserve — the CED asks for it, none of the books drills it hard, so it gets built
rather than borrowed.

Take: the seven-step procedure and rubric language from Barron's; the worked factoring
examples and the exercise bank from OpenStax §3.4; the reverse-direction question built
by hand.

### 1.12 Transformations

CED 1.12.A.1–A.6 (pdf p.52) is a complete, compact specification — vertical $f(x)+k$, horizontal
$f(x+h)$ shifts by $-h$, dilations by $a$ and by $b$ with the reciprocal trap spelled out,
and EK A.5 as updated for Fall 2026: preimage and image language when transformations
combine.

Barron's §4.2 quotes the EK verbatim as boxed rules and works one example per rule. It
is the cleanest source for this topic and needs almost no translation.

OpenStax §1.5 is longer and more visual, and covers the same ground plus even/odd and
piecewise; its exercise set is where the volume comes from.

Take: the rule boxes from Barron's, the point-by-point animation drawn from the EK
(literally: animate $x \mapsto 3x$ on the points for $f(x/3)$), exercises from both.

## What no book gives you

- **The animation.** All three are static. The explain part of each topic has to be
  authored — a curve with a point on it, a value that changes as the point moves, in the
  Manim idiom the first deck already established.
- **The reverse direction.** Graph → expression, table → rule, "what in the table tells
  you so" — these appear in the CED sample exam and in Barron's MC, never as worked
  examples. They are the questions that carry the rubric text, so they get built.
- **Correct LaTeX.** Barron's display math is spoken alt-text ("left parenthesis x
  squared minus 4 right parenthesis"); OpenStax math is OCR and occasionally wrong. Any
  formula that survives into a deck is re-typed by hand and, where it matters,
  checked against the rendered PDF page.
- **The practice bank, in AP shape.** The CED sample exam (pdf p.140–152) is the best
  source of genuine item shapes — its pdf p.141 questions are the same two questions this
  student lost in the diagnostic (depth of water increasing at a decreasing rate; the
  rational function with a zero at 3, asymptote at 2, hole at 1). Barron's MC is the
  second best. OpenStax supplies volume and answer key, not shape.
- **Answer keys you can trust.** Barron's explanations are complete. OpenStax answers are
  embedded in the conversion and partly garbled by OCR — verify any exercise before
  assigning it.

## Mapping for the rest of the course

| Unit | CED printed pages | Barron's chapters | OpenStax chapters |
|---|---|---|---|
| 1 Polynomial & rational (30–40%) | 23–48 | 1 Rates of Change, 2 Polynomial, 3 Rational, 4 Parent Functions | 1 (functions, transformations), 3.2–3.7, 11.6 (Binomial Theorem) |
| 2 Exponential & logarithmic (25–40%) | 49–74 | 5 Exponential, 6 Sequences, 7 Logarithmic | 4.1–4.8, 11.2–11.3 (11.4 is series — outside the framework) |
| 3 Trig & polar (30–35%) | 75–105 | 8 Trigonometric, 9 Polar | 5.1–5.4, 6.1–6.3, 7.1–7.3 (double-angle only in 7.3), 7.5–7.6, 8.3–8.4 (8.5 is polar form of complex numbers) |
| 4 Params, vectors, matrices (not assessed) | 106 on | 10–12 | 9, 10, 11 |

Units 2 and 3 inherit the same division of labour: CED for the EK wording, Barron's for
the AP voice and MC, OpenStax for depth and exercise volume. One gap: OpenStax has no
treatment of semi-log plots (2.15) at all — Barron's §7.7 is the only source — and no
treatment of rates of change in polar (3.15), where Barron's §9.3 carries it alone.

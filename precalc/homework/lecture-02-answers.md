# Lecture 2 Homework — Answers

Mark your own work before Class 4. The class opens with an eight-minute check on the packet.

### Drill: factoring

1. $x^2(x - 1)$
2. $x(x + 5)(x - 4)$. Two numbers that multiply to $-20$ and add to $1$.
3. $(x + 1)(x - 2)(x + 2)$. Group: $x^2(x + 1) - 4(x + 1) = (x + 1)(x^2 - 4)$.
4. $(2x - 1)(x - 2)(x + 2)$. Group: $x^2(2x - 1) - 4(2x - 1) = (2x - 1)(x^2 - 4)$.
5. $(x - 3)(x - 1)(x + 1)$. Group: $x^2(x - 3) - 1(x - 3) = (x - 3)(x^2 - 1)$.

### Degree, leading coefficient, and the two ceilings

1. Degree $4$, leading coefficient $-3$. At most $4 - 1 = 3$ relative extrema and $4 - 2 = 2$ points of inflection. Even degree with a negative leading coefficient: both ends fall.
2. Degree $2$, leading coefficient $-2$. At most $1$ relative extremum and $0$ points of inflection. Both ends fall.
3. Degree $5$, leading coefficient $-3$. At most $4$ relative extrema and $3$ points of inflection. Odd degree with a negative leading coefficient: the left end rises and the right end falls.
4. The leading term is $x \cdot (-x^2) \cdot (2x) = -2x^4$, so the degree is $4$ and the leading coefficient is $-2$. At most $3$ relative extrema and $2$ points of inflection. Both ends fall.
5. The leading term is $x^2 \cdot (2x)^2 = 4x^4$, so the degree is $4$ and the leading coefficient is $4$. At most $3$ relative extrema and $2$ points of inflection. Both ends rise.

### Relative extrema

1. Since $f$ rises into $b$ and then falls away from $b$, the output at $b$ is at least as large as the outputs nearby. So $f$ has a local maximum at $x = b$. The same argument with the inequalities reversed gives a local minimum when a function falls and then rises.
2. The degree is $4$, so the ceiling is $4 - 1 = 3$ relative extrema. The graph shows exactly three, two minima and one maximum, which is allowed; the theorem gives a ceiling, not a required count.

### End behaviour

1. $h(x) = -4x^3 - 17x^2 - 14x + 6$. Leading term $-4x^3$: negative coefficient, odd degree.
   $$\lim_{x \to -\infty} h(x) = \infty \qquad \text{and} \qquad \lim_{x \to \infty} h(x) = -\infty.$$
2. $f(x) = x^4$: $$\lim_{x \to -\infty} f(x) = \infty \qquad \text{and} \qquad \lim_{x \to \infty} f(x) = \infty.$$
3. $f(x) = x^3$: $$\lim_{x \to -\infty} f(x) = -\infty \qquad \text{and} \qquad \lim_{x \to \infty} f(x) = \infty.$$
4. $f(x) = -x^4$: $$\lim_{x \to -\infty} f(x) = -\infty \qquad \text{and} \qquad \lim_{x \to \infty} f(x) = -\infty.$$
5. $f(x) = -x^9$: $$\lim_{x \to -\infty} f(x) = \infty \qquad \text{and} \qquad \lim_{x \to \infty} f(x) = -\infty.$$
6. $f(x) = -2x^4 - 3x^2 + x - 1$: $$\lim_{x \to -\infty} f(x) = -\infty \qquad \text{and} \qquad \lim_{x \to \infty} f(x) = -\infty.$$
7. $f(x) = 3x^2 + x - 2$: $$\lim_{x \to -\infty} f(x) = \infty \qquad \text{and} \qquad \lim_{x \to \infty} f(x) = \infty.$$
8. $f(x) = (2 - x)^7$. The leading term is $(-x)^7 = -x^7$:
   $$\lim_{x \to -\infty} f(x) = \infty \qquad \text{and} \qquad \lim_{x \to \infty} f(x) = -\infty.$$

### Reading graphs: least possible degree

Count the turning points, then add one. The parity of the ends tells you whether the degree is even or odd, which is a check on the count.

- **Graph 31.** 3. Two turning points; the ends go opposite ways.
- **Graph 32.** 2. One turning point; both ends fall.
- **Graph 33.** 5. Four turning points; the ends go opposite ways.
- **Graph 34.** 1. A line has no turning points.
- **Graph 35.** 3. Two turning points; the ends go opposite ways.
- **Graph 36.** 4. Three turning points; both ends rise.
- **Graph 37.** 5. Four turning points; the ends go opposite ways.
- **Graph 38.** 2. One turning point; both ends rise.

### Reading graphs: polynomial, turning points, least degree

1. **Graph 39:** Yes, a polynomial. Two turning points. Least possible degree $3$.
2. **Graph 41:** Yes, a polynomial. One turning point. Least possible degree $2$.
3. **Graph 42:** No. The graph has vertical asymptotes, so it is not continuous everywhere.
4. **Graph 44:** No. The graph has a sharp corner, so it is not smooth.
5. **Graph 45:** Yes, a polynomial. No turning points. Least possible degree $1$.

### Multiple choice

**1. (B).** Between every two distinct real zeros of a nonconstant polynomial there is at least one relative extremum. With zeros at $b$, $c$ and $d$, that forces one extremum between $b$ and $c$ and another between $c$ and $d$. Nothing constrains $f(a)$, $f(e)$ or the ends, so (C) and (D) fail.

**2. (C).** Because $p$ is odd, $p(-3) = -p(3) = 4$. The graph of an odd function is symmetric about the origin, so the relative maximum at $(3, -4)$ reflects to a relative minimum at $(-3, 4)$.

**3. (B).** The leading term is $-4x^3$: the coefficient is negative and the degree is odd. Odd degree puts the ends on opposite sides; the negative sign puts the rise on the left and the fall on the right.

### Write-out

1. The degree is $4$ and the leading coefficient is $3$. A degree-$4$ polynomial has at most $4 - 1 = 3$ relative extrema and at most $4 - 2 = 2$ points of inflection. Because the degree is even and the leading coefficient is positive, both ends rise:
   $$\lim_{x \to -\infty} p(x) = \infty \qquad \text{and} \qquad \lim_{x \to \infty} p(x) = \infty.$$
   The ceiling of two points of inflection is exactly what a quartic allows; a graph cannot change concavity a third time without a higher degree.

2. The leading term is the only term that controls the graph when $|x|$ is large. If the degree is even, then $x^n$ has the same sign whether $x$ is positive or negative, so both ends go the same way: up when the leading coefficient is positive and down when it is negative. If the degree is odd, then $x^n$ changes sign when $x$ changes sign, so the two ends go opposite ways.

### Spaced items

1. The function is decreasing on $(-\infty, -1] \cup (0, 2)$ and increasing on $(-1, 0) \cup (2, \infty)$. The rate of change splits those intervals at the points of inflection, near $x = -0.5$ and $x = 1.1$:

   - $(-\infty, -1)$: decreasing at a decreasing rate (concave up)
   - $(-1, -0.5)$: increasing at an increasing rate (concave up)
   - $(-0.5, 0)$: increasing at a decreasing rate (concave down)
   - $(0, 1.1)$: decreasing at an increasing rate (concave down)
   - $(1.1, 2)$: decreasing at a decreasing rate (concave up)
   - $(2, \infty)$: increasing at an increasing rate (concave up)

2. $h(-2) = 5 - 2(4) = -3$ and $h(4) = 5 - 2(16) = -27$. So
   $$\text{AROC} = \frac{h(4) - h(-2)}{4 - (-2)} = \frac{-27 - (-3)}{6} = \frac{-24}{6} = -4.$$
3. $3|x + 1| - 4 = 5$, so $3|x + 1| = 9$ and $|x + 1| = 3$. Then $x + 1 = 3$ or $x + 1 = -3$, giving $x = 2$ or $x = -4$. The solution set is $\{-4, 2\}$.

# Lecture 3 Homework — Answers

Mark your own work before the next class. Every graph answer is read off the intercepts and the $y$-intercept; the $y$-intercept is what fixes the leading coefficient.

### Zeros of polynomial functions

1. Factor by grouping: $x^3 - 3x^2 - 4x + 12 = x^2(x - 3) - 4(x - 3) = (x^2 - 4)(x - 3) = (x - 2)(x + 2)(x - 3)$. The zeros are $x = 2$, $-2$, $3$, and the graph crosses at $(-2, 0)$, $(2, 0)$, $(3, 0)$.

   For $g$, treat it as a quadratic in $x^2$: $x^4 - 5x^2 - 36 = (x^2 - 9)(x^2 + 4) = (x - 3)(x + 3)(x^2 + 4)$. The zeros are $3$, $-3$, $2i$, $-2i$. Only the two real ones are intercepts, $(-3, 0)$ and $(3, 0)$.

2. $p(x) = (x^2 - 5)(x^2 + 5) = (x - \sqrt{5})(x + \sqrt{5})(x - i\sqrt{5})(x + i\sqrt{5})$, so the zeros are $\pm\sqrt{5}$ and $\pm i\sqrt{5}$; the irrational and imaginary zeros each arrive in a conjugate pair.

   $q(x) = x(x^2 - 2x + 5)$. The quadratic gives $x = \dfrac{2 \pm \sqrt{4 - 20}}{2} = 1 \pm 2i$, so the zeros are $0$, $1 + 2i$, $1 - 2i$.

3. Real coefficients force the conjugate $-1 - i$. Then
   $$f(x) = (x + 2)(x - 3)(x + 1 - i)(x + 1 + i) = (x^2 - x - 6)(x^2 + 2x + 2) = x^4 + x^3 - 6x^2 - 14x - 12.$$

4. The multiplicity 2 gives $(x - 2)^2$. The zero $\sqrt{5}$ brings $-\sqrt{5}$, and the pair multiplies to $x^2 - 5$. So
   $$f(x) = (x - 2)^2(x^2 - 5) = x^4 - 4x^3 - x^2 + 20x - 20.$$

### Zeros and multiplicity

The degree is the sum of the multiplicities; an odd power crosses, an even power is tangent.

1. $(x + 2)^3(x - 3)^2$: $-2$ with multiplicity 3, $3$ with multiplicity 2. Degree 5.
2. $x^2(2x + 3)^5(x - 4)^2$: $0$ with multiplicity 2, $-\frac{3}{2}$ with multiplicity 5, $4$ with multiplicity 2. Degree 9.
3. $x^3(x - 1)^3(x + 2)$: $0$ with multiplicity 3, $1$ with multiplicity 3, $-2$ with multiplicity 1. Degree 7.
4. $x^2(x^2 + 4x + 4) = x^2(x + 2)^2$: $0$ with multiplicity 2, $-2$ with multiplicity 2. Degree 4.
5. $(2x + 1)^3(9x^2 - 6x + 1) = (2x + 1)^3(3x - 1)^2$: $-\frac{1}{2}$ with multiplicity 3, $\frac{1}{3}$ with multiplicity 2. Degree 5.
6. $(3x + 2)^5(x^2 - 10x + 25) = (3x + 2)^5(x - 5)^2$: $-\frac{2}{3}$ with multiplicity 5, $5$ with multiplicity 2. Degree 7.
7. $x(4x^2 - 12x + 9)(x^2 + 8x + 16) = x(2x - 3)^2(x + 4)^2$: $0$ with multiplicity 1, $\frac{3}{2}$ with multiplicity 2, $-4$ with multiplicity 2. Degree 5.
8. $x^6 - x^5 - 2x^4 = x^4(x^2 - x - 2) = x^4(x - 2)(x + 1)$: $0$ with multiplicity 4, $2$ with multiplicity 1, $-1$ with multiplicity 1. Degree 6.
9. $3x^4 + 6x^3 + 3x^2 = 3x^2(x + 1)^2$: $0$ with multiplicity 2, $-1$ with multiplicity 2. Degree 4.
10. $4x^5 - 12x^4 + 9x^3 = x^3(4x^2 - 12x + 9) = x^3(2x - 3)^2$: $0$ with multiplicity 3, $\frac{3}{2}$ with multiplicity 2. Degree 5.
11. $2x^4(x^3 - 4x^2 + 4x) = 2x^5(x - 2)^2$: $0$ with multiplicity 5, $2$ with multiplicity 2. Degree 7.
12. $4x^4(9x^4 - 12x^3 + 4x^2) = 4x^6(3x - 2)^2$: $0$ with multiplicity 6, $\frac{2}{3}$ with multiplicity 2. Degree 8.

<!-- pagebreak -->

### Complex zeros

1. $x^3 + x^2 + x + 1 = (x + 1)(x^2 + 1)$: $x = -1$, $i$, $-i$.
2. $x = 2$ is a zero ($8 - 32 + 50 - 26 = 0$), so $x^3 - 8x^2 + 25x - 26 = (x - 2)(x^2 - 6x + 13)$: $x = 2$, $3 \pm 2i$.
3. $x = -5$ is a zero ($-125 + 325 - 285 + 85 = 0$), so the quotient is $x^2 + 8x + 17$: $x = -5$, $-4 \pm i$.
4. $x = -\frac{2}{3}$ works with the factor $(3x + 2)$; the quotient is $x^2 - 2x + 5$: $x = -\frac{2}{3}$, $1 \pm 2i$.
5. $x = 1$ is a zero, leaving $x^3 + 3x^2 + 25x + 75 = (x + 3)(x^2 + 25)$: $x = 1$, $-3$, $5i$, $-5i$.
6. $x = -\frac{1}{2}$ works with the factor $(2x + 1)$; the quotient is $x^2 - 2x + 17$: $x = -\frac{1}{2}$, $1 \pm 4i$.

### From graph to expression

Find the intercepts and the behaviour at each, add the multiplicities to get the degree, then use the $y$-intercept to fix $a$.

1. **Graph 48.** Crosses at $-2$, $1$ and $3$, so every multiplicity is 1 and the degree is 3; both ends go up, so $a > 0$. The $y$-intercept is $(0, 3)$: $a(2)(-1)(-3) = 6a = 3$, so $a = \frac{1}{2}$ and $f(x) = \frac{1}{2}(x + 2)(x - 1)(x - 3)$.
2. **Graph 49.** Crosses at $-3$, $-1$ and $3$; falls on the right, so $a < 0$. The $y$-intercept is $(0, 2)$: $a(3)(1)(-3) = -9a = 2$, so $a = -\frac{2}{9}$ and $f(x) = -\frac{2}{9}(x - 3)(x + 1)(x + 3)$.
3. **Graph 50.** Tangent at $-1$ (multiplicity 2) and crossing at $2$: degree 3, and since the left end rises and the right end falls, $a < 0$. The $y$-intercept is $(0, 2)$: $a(1)^2(-2) = -2a = 2$, so $a = -1$ and $f(x) = -(x + 1)^2(x - 2)$.
4. **Graph 51.** Tangent at $-2$ and crossing at $3$, so the degree is 3; the left end falls and the right end rises. The $y$-intercept is $(0, -3)$: $a(2)^2(-3) = -12a = -3$, so $a = \frac{1}{4}$ and $f(x) = \frac{1}{4}(x + 2)^2(x - 3)$.

5. **Graph 52.** Crosses at $-3$, $-2$, $3$ and $4$; both ends fall, so the degree is 4 with $a < 0$. The $y$-intercept is $(0, -3)$: $a(3)(2)(-3)(-4) = 72a = -3$, so $a = -\frac{1}{24}$ and $f(x) = -\frac{1}{24}(x + 3)(x + 2)(x - 3)(x - 4)$.
6. **Graph 53.** Zeros at $-4$, $-2$, $1$ and $3$, each with multiplicity 1.
7. **Graph 54.** Crosses at $-4$ and $-2$, tangent at $3$, both ends up. The $y$-intercept is $(0, 3)$: $a(4)(2)(9) = 72a = 3$, so $a = \frac{1}{24}$ and $f(x) = \frac{1}{24}(x + 4)(x + 2)(x - 3)^2$.

### Write the equation

1. $f(x) = a(x + 2)(x - 1)(x - 3)$ with $f(0) = 6a = -4$, so $f(x) = -\frac{2}{3}(x + 2)(x - 1)(x - 3)$.
2. $f(x) = a(x + 5)(x + 2)(x - 1)$ with $f(0) = -10a = 6$, so $f(x) = -\frac{3}{5}(x + 5)(x + 2)(x - 1)$.
3. $f(x) = a(x - 3)^2(x - 1)^2(x + 3)$ with $f(0) = 27a = 9$, so $f(x) = \frac{1}{3}(x - 3)^2(x - 1)^2(x + 3)$.
4. $f(x) = a(x - 4)^2(x - 1)(x + 2)$ with $f(0) = -32a = -3$, so $f(x) = \frac{3}{32}(x - 4)^2(x - 1)(x + 2)$.
5. $f(x) = a(x - 1)^2(x - 3)^3$ with $f(2) = -a = 15$, so $f(x) = -15(x - 1)^2(x - 3)^3$.
6. $f(x) = a(x - 4)(x - 3)(x - 2)$ with $f(0) = -24a = -24$, so $f(x) = (x - 4)(x - 3)(x - 2)$.
7. $f(x) = a(x + 3)(x + 2)(x - 1)$ with $f(0) = -6a = 12$, so $f(x) = -2(x + 3)(x + 2)(x - 1)$.
8. $f(x) = a(x + 3)^2(x - 2)^2(x + 2)$ with $f(0) = 72a = 4$, so $f(x) = \frac{1}{18}(x + 3)^2(x - 2)^2(x + 2)$.
9. $f(x) = a\left(x - \frac{1}{2}\right)^2(x - 6)(x + 2)$ with $f(0) = -3a = 18$, so $f(x) = -6\left(x - \frac{1}{2}\right)^2(x - 6)(x + 2)$.
10. $f(x) = a(x + 3)^2x^3$ with $f(1) = 16a = 32$, so $f(x) = 2x^3(x + 3)^2$.

### Sketching

1. $f(x) = 2x^3 + 2x^2 - 8x - 8 = 2(x - 2)(x + 2)(x + 1)$. Degree 3, leading coefficient 2, so $\lim_{x \to -\infty} f(x) = -\infty$ and $\lim_{x \to \infty} f(x) = \infty$. At most $2$ relative extrema and $1$ point of inflection. The zeros $-2$, $-1$, $2$ all have multiplicity 1, so the graph crosses at each. The $y$-intercept is $(0, -8)$. One bend up, one bend down.
2. $g(x) = -3(x - 1)^2(x + 1)(x - 5)$. Degree $2 + 1 + 1 = 4$, leading coefficient $-3$, so both ends fall: $\lim_{x \to \pm\infty} g(x) = -\infty$. At most $3$ relative extrema and $2$ points of inflection. Crosses at $-1$ and $5$; tangent at $1$. The $y$-intercept is $g(0) = -3(1)(1)(-5) = 15$.

### Even and odd

1. Even means $f(-x) = f(x)$, so the table is symmetric about $x = 0$: $f(-4) = f(4) = -3$, $f(-1) = f(1) = 2$, $f(-10) = f(10) = 18$.

| $x$ | $-10$ | $-4$ | $-1$ | $0$ | $1$ | $4$ | $10$ |
|---|---|---|---|---|---|---|---|
| $f(x)$ | $18$ | $-3$ | $2$ | $0$ | $2$ | $-3$ | $18$ |

### Polynomial inequalities

1. $2x^3 - x^2 - 15x < 0$, so $x(2x + 5)(x - 3) < 0$. The zeros are $-\frac{5}{2}$, $0$, $3$, all of multiplicity 1, so the sign alternates from the right: positive, negative, positive, negative. The solution is
   $$\left(-\infty, -\frac{5}{2}\right) \cup (0, 3).$$
   The book's test values $-3, -1, 1, 4$ give $-18, 12, -14, 52$, agreeing.

2. The degree is $8$ with leading coefficient $1$, so the graph rises on both ends: the polynomial is positive for $x < -15$ and $x > 10$, negative in between. The zero at $2$ has even multiplicity $6$, so the sign does not change there. The solution is $[-15, 10]$, which the book writes as $[-15, 2] \cup [2, 10]$ — the same set.

### Multiple choice

1. **(C).** The conjugate pairs are $-2i$ and $-4 - 5\sqrt{6}$, so the five roots are $-3$, $2i$, $-2i$, $-4 + 5\sqrt{6}$, $-4 - 5\sqrt{6}$, and the lowest possible degree is $5$.
2. **(C).** A cube has at most three zeros, and $f$ changes sign on $[3, 4]$, so it crosses there at least once — one or three times, never two.
3. **(B).** A quartic has even end behaviour, so any crossings must occur an even number of times: none, two, or four.
4. **(D).** The graph falls on the left and rises on the right, so the degree is odd with a positive leading coefficient; crossing at $-2$ means an odd power, tangent at $4$ means an even power. Either way $(x + 2)$ and $(x - 4)$ are factors.
5. **(B).** Between each pair of consecutive zeros the graph must turn, so there is one extremum in $(b, c)$ and one in $(c, d)$: two in all.
6. **(C).** $g(-1) = 1 - 6 + k + 26 - 24 = k - 3 = 0$, so $k = 3$.
7. **(C).** Tangent at $-5$ and at $1$ means even powers there; crossing at $3$ means an odd power. Only $g(x) = (x + 5)^2(x - 1)^4(x - 3)$ has that pattern.
8. **(C).** The graph falls on the left and rises on the right with a single intercept at the origin, so it has origin symmetry: $f(-x) = -f(x)$.
9. **(B).** The rate of change turns from increasing to decreasing at $c$ (a maximum), from decreasing to increasing at $d$ (a minimum), and from increasing to decreasing at $e$ (a maximum): three relative extrema.

### Spaced items

1. $f(2) = 16 - 36 + 14 = -6$. The remainder is $-6$.
2. $f(-3) = 3(-27) - 2(9) + (-3) - 4 = -81 - 18 - 3 - 4 = -106$. The remainder is $-106$.
3. $f(-1) = 1 - 5 + 4 - 17 = -17$. The remainder is $-17$.
4. $f(4) = -3(16) + 24 + 24 = 0$. The remainder is $0$, so $x - 4$ is a factor.

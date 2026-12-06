window.DECK = {
  title: 'SAT Math — First Session Diagnostic',
  eyebrow: 'SAT Math — first session',
  headline: 'What do you <em>already</em> know?',
  sub: 'Forty questions drawn from the official practice tests, easiest to hardest. Every answer is the College Board\'s, not mine. We stop at the first band that fights back — that is the useful part.',
  howTitle: 'This is not a test.',
  countFine: [
    'Five bands, easiest first. The opening questions are arithmetic; the last four are the ones most students never reach inside the time limit.',
    'We stop at the first band that fights back. Everything above it is next month\'s problem.'
  ],
  rules: [
    ['var(--t2)', 'No calculator on the first pass.', 'Every question here can be done by hand. Reaching for one tells me something worth knowing too.'],
    ['var(--t3)', 'Skip anything.', 'A blank question is data. Guessing to be polite is not.'],
    ['var(--t4)', 'Say what you are doing.', 'I am marking the reasoning, not the final number. The sentence you say before you write is the interesting part.']
  ],
  tiers: [
    { n:1, color:'var(--t1)', short:'Warm-up', name:'Opening questions',
      what:'The first four or five questions of any module. One operation each: a substitution, a percent, a unit rate, an angle that is simply equal to another. These should cost seconds, not thought.',
      topics:'Algebra · Problem-solving and data analysis · Geometry and trigonometry' },
    { n:2, color:'var(--t2)', short:'Core', name:'The middle of module 1',
      what:'Two steps, and a wrong answer waiting at each skipped one. A linear model, similar figures, a margin of error, a line parallel to another line.',
      topics:'Where most of the work between 500 and 600 lives.' },
    { n:3, color:'var(--t3)', short:'Middle', name:'Where module 1 turns',
      what:'Interpretation more than computation: which number in the equation is the rate, which coordinate is the intercept, which quantity the question actually asks for.',
      topics:'Function notation, slope as a rate, circle equations, rearranging for a named variable.' },
    { n:4, color:'var(--t4)', short:'Hard', name:'Multi-step, and easy to misread',
      what:'Numbers that need a plan. A perimeter difference before you square, an area after a radical, a data set that changes by one value, an inequality you have to test rather than sketch.',
      topics:'Scaling laws, statistics with a change, systems of inequalities, right-triangle area.' },
    { n:5, color:'var(--t5)', short:'Top end', name:'The last four of a module',
      what:'Where the test stops being arithmetic. Equivalent forms, tangency, roots you count rather than solve, a model built from two given facts. This band exists to find where you stop.',
      topics:'Vertex form, discriminants, polynomial roots, quadratic modelling.' }
  ],

  questions: [
    /* ================= tier 1 (7) ================= */
    { t:1, tag:'Algebra', src:'Practice Test 8 · Math M1 · Q1',
      stem:'A bus is traveling at a constant speed along a straight portion of road. The equation $d=30t$ gives the distance $d$, in feet from a road marker, that the bus will be $t$ seconds after passing the marker. How many feet from the marker will the bus be 2 seconds after passing the marker?',
      choices:['30','32','60','90'], ans:'C',
      note:'Put $t=2$ in and multiply: $d=60$. The wrong answers are the one-second and three-second distances — a substitution slip rather than an algebra one.' },

    { t:1, tag:'Algebra', src:'Practice Test 8 · Math M1 · Q6',
      math:'2.6+x=2.8',
      stem:'What value of $x$ is the solution to the given equation?',
      ans:'0.2',
      note:'One subtraction. This one is a student-produced response on the real test, so there are no choices to lean on.' },

    { t:1, tag:'Data analysis', src:'Practice Test 8 · Math M1 · Q7',
      stem:'Out of 300 seeds that were planted, 80\\% sprouted. How many of these seeds sprouted?',
      ans:'240',
      note:'$0.8\\times300$. A percent of a number is a multiplication, not a proportion you have to build from scratch.' },

    { t:1, tag:'Data analysis', src:'Practice Test 4 · Math M1 · Q2',
      stem:'What percentage of 300 is 75?',
      choices:['$25\\%$','$50\\%$','$75\\%$','$225\\%$'], ans:'A',
      note:'$\\frac{75}{300}=0.25$, and the question asks for a percentage, so the answer is 25 — not 0.25.' },

    { t:1, tag:'Algebra', src:'Practice Test 8 · Math M2 · Q4',
      stem:'Sean rents a tent at a cost of \\$11 per day plus a one-time insurance fee of \\$10. Which equation represents the total cost $c$, in dollars, to rent the tent with insurance for $d$ days?',
      choices:['$c=11(d+10)$','$c=10(d+11)$','$c=11d+10$','$c=10d+11$'], ans:'C',
      note:'Rate times days, plus the fee charged once. The bracketed versions charge insurance every day.' },

    { t:1, tag:'Geometry', src:'Practice Test 8 · Math M1 · Q9',
      stem:'Right triangles $LMN$ and $PQR$ are similar, where $L$ and $M$ correspond to $P$ and $Q$, respectively. Angle $M$ has a measure of $53^\\circ$. What is the measure of angle $Q$?',
      choices:['$37^\\circ$','$53^\\circ$','$127^\\circ$','$143^\\circ$'], ans:'B',
      note:'Corresponding angles of similar triangles are equal, full stop. $37^\\circ$ is the complement and $127^\\circ$ the supplement — both are answers the test expects.' },

    { t:1, tag:'Algebra', src:'Practice Test 4 · Math M1 · Q4',
      stem:'3 more than 8 times a number $x$ is equal to 83. Which equation represents this situation?',
      choices:['$(3)(8)x=83$','$8x=83+3$','$3x+8=83$','$8x+3=83$'], ans:'D',
      note:'Translate in order: 8 times $x$ is $8x$; 3 more than that is $8x+3$; is equal to 83. Option B moves the 3 to the wrong side of the equals sign.' },

    /* ================= tier 2 (8) ================= */
    { t:2, tag:'Advanced math', src:'Practice Test 4 · Math M1 · Q3',
      math:'\\frac{x^{2}}{25}=36',
      stem:'What is a solution to the given equation?',
      choices:['6','30','450','900'], ans:'B',
      note:'Multiply by 25 to get $x^2=900$, then take the root: $x=30$. Choice A is the solution to $x^2=36$ — the arithmetic of the step that was skipped.' },

    { t:2, tag:'Algebra', src:'Practice Test 8 · Math M1 · Q8',
      math:'f(x)=4x+b',
      stem:'For the linear function $f$, $b$ is a constant and $f(7)=28$. What is the value of $b$?',
      choices:['0','1','4','7'], ans:'A',
      note:'$28=4(7)+b$, so $b=0$. A function that looks as if it must have a non-zero intercept is exactly the trap.' },

    { t:2, tag:'Algebra', src:'Practice Test 8 · Math M2 · Q6',
      math:'g(x)=6x',
      stem:'For what value of $x$ is $g(x)=54$?',
      ans:'9',
      note:'$6x=54$. Reading $g(x)$ as a label rather than a value is the only way to get this wrong.' },

    { t:2, tag:'Data analysis', src:'Practice Test 4 · Math M1 · Q6',
      stem:'A customer spent \\$27 to purchase oranges at \\$3 per pound. How many pounds of oranges did the customer purchase?',
      ans:'9',
      note:'Dollars divided by dollars per pound: $27/3$. Units cancel; that is the whole check.' },

    { t:2, tag:'Algebra', src:'Practice Test 8 · Math M1 · Q10',
      stem:'What is the equation of the line that passes through the point $(0,5)$ and is parallel to the graph of $y=7x+4$ in the $xy$-plane?',
      choices:['$y=5x$','$y=7x+5$','$y=7x$','$y=5x+7$'], ans:'B',
      note:'Parallel means the same slope, 7. The point is on the $y$-axis, so it is the intercept: $b=5$. No point-slope work needed.' },

    { t:2, tag:'Algebra', src:'Practice Test 8 · Math M2 · Q9',
      stem:'A producer is creating a video with a length of 70 minutes. The video will consist of segments that are 1 minute long and segments that are 3 minutes long. Which equation represents this situation, where $x$ represents the number of 1-minute segments and $y$ represents the number of 3-minute segments?',
      choices:['$4xy=70$','$4(x+y)=70$','$3x+y=70$','$x+3y=70$'], ans:'D',
      note:'Count minutes, not segments: $1x+3y$. The two 4s add a minute to every 3-minute segment.' },

    { t:2, tag:'Data analysis', src:'Practice Test 8 · Math M1 · Q5',
      stem:'An analyst collected data on the price of a carton of grape tomatoes at 30 locations selected at random in Utah. The mean price was estimated to be \\$4.23, with an associated margin of error of \\$0.08. Which of the following is a plausible statement about the mean price of a carton of grape tomatoes for all locations that sell this product in Utah?',
      choices:['It is between \\$4.15 and \\$4.31.','It is either less than \\$4.15 or greater than \\$4.31.','It is less than \\$4.15.','It is greater than \\$4.31.'], ans:'A',
      note:'Margin of error is a radius: $4.23\\pm0.08$. Choice B reverses it and describes what the interval rules out.' },

    { t:2, tag:'Algebra', src:'Practice Test 4 · Math M1 · Q8',
      table:{ head:['$x$','0','1','2'], rows:[['$f(x)$','29','32','35']] },
      stem:'For the linear function $f$, the table shows three values of $x$ and their corresponding values of $f(x)$. Which equation defines $f(x)$?',
      choices:['$f(x)=3x+29$','$f(x)=29x+32$','$f(x)=35x+29$','$f(x)=32x+35$'], ans:'A',
      note:'The value at $x=0$ is the intercept: 29. The step from row to row is the slope: $32-29=3$. Reading the two numbers the wrong way round is the whole error.' },

    /* ================= tier 3 (8) ================= */
    { t:3, tag:'Advanced math', src:'Practice Test 8 · Math M1 · Q16',
      stem:'The area $A$, in square centimeters, of a rectangular cutting board can be represented by the expression $w(w+9)$, where $w$ is the width, in centimeters. Which expression represents the length, in centimeters, of the cutting board?',
      choices:['w(w+9)','w','9','w+9'], ans:'D',
      note:'Area is width times length, and $w$ is already the width. Whatever multiplies it is the length.' },

    { t:3, tag:'Algebra', src:'Practice Test 8 · Math M2 · Q8',
      math:'f(x)=\\frac{1}{10}x-2',
      stem:'What is the $y$-intercept of the graph of $y=f(x)$ in the $xy$-plane?',
      choices:['(-2,0)','(0,-2)','$\\left(0,\\frac{1}{10}\\right)$','$\\left(\\frac{1}{10},0\\right)$'], ans:'B',
      note:'$x=0$ gives $y=-2$, and an intercept is a point. Choice A has the zero in the wrong coordinate — the most common mismatch on this question.' },

    { t:3, tag:'Data analysis', src:'Practice Test 4 · Math M1 · Q17',
      stem:'For a certain rectangular region, the ratio of its length to its width is 35 to 10. If the width of the rectangular region increases by 7 units, how must the length change to maintain this ratio?',
      choices:['It must decrease by 24.5 units.','It must increase by 24.5 units.','It must decrease by 7 units.','It must increase by 7 units.'], ans:'B',
      note:'The ratio is $3.5$, so length $=3.5w$. A 7-unit width increase adds $3.5\\times7=24.5$. Option D assumes the length grows by the same amount, which changes the ratio.' },

    { t:3, tag:'Advanced math', src:'Practice Test 8 · Math M1 · Q12',
      stem:'A model predicts that the population of Bergen was 15,000 in 2005. The model also predicts that each year for the next 5 years, the population $p$ increased by 4\\% of the previous year\'s population. Which equation best represents this model, where $x$ is the number of years after 2005, for $x\\le5$?',
      choices:['$p=0.96(15{,}000)^{x}$','$p=1.04(15{,}000)^{x}$','$p=15{,}000(0.96)^{x}$','$p=15{,}000(1.04)^{x}$'], ans:'D',
      note:'A 4\\% increase means multiply by 1.04 each year, and the starting value sits outside the power. $0.96$ would be a 4\\% decline; $1.04(15{,}000)^x$ grows from 1.04 instead of 15,000.' },

    { t:3, tag:'Geometry', src:'Practice Test 7 · Math M1 · Q15',
      math:'(x-13)^{2}+(y-k)^{2}=64',
      stem:'A circle in the $xy$-plane has the given equation. Which of the following gives the center of the circle and its radius?',
      choices:['The center is at $(13,k)$ and the radius is 8.','The center is at $(k,13)$ and the radius is 8.','The center is at $(k,13)$ and the radius is 64.','The center is at $(13,k)$ and the radius is 64.'], ans:'A',
      note:'The center is $(13,k)$ because the equation is written as $(x-h)^2$, and the radius is $\\sqrt{64}=8$, not 64. Both details are tested separately.' },

    { t:3, tag:'Advanced math', src:'Practice Test 8 · Math M1 · Q17',
      math:'p=\\frac{k}{4j+9}',
      stem:'The given equation relates the distinct positive numbers $p$, $k$, and $j$. Which equation correctly expresses $4j+9$ in terms of $p$ and $k$?',
      choices:['$4j+9=\\frac{k}{p}$','$4j+9=kp$','$4j+9=k-p$','$4j+9=\\frac{p}{k}$'], ans:'A',
      note:'Multiply both sides by $4j+9$, then divide by $p$. Rearranging is the whole question; the letters are decoration.' },

    { t:3, tag:'Algebra', src:'Practice Test 8 · Math M1 · Q13',
      math:'2a+8b=198\\qquad 2a+4b=98',
      stem:'The solution to the given system of equations is $(a,b)$. What is the value of $b$?',
      ans:'25',
      note:'Subtract: $4b=100$, so $b=25$. Substitution works but is slower and gives two more places to slip.' },

    { t:3, tag:'Algebra', src:'Practice Test 4 · Math M1 · Q14',
      math:'24x+y=48\\qquad 6x+y=72',
      stem:'The solution to the given system of equations is $(x,y)$. What is the value of $y$?',
      ans:'80',
      note:'Subtracting the second equation from the first kills $y$: $18x=-24$, so $x=-\\frac{4}{3}$ and $y=80$. Asking for $y$ does not mean isolate $y$ first.' },

    /* ================= tier 4 (8) ================= */
    { t:4, tag:'Advanced math', src:'Practice Test 8 · Math M1 · Q14',
      stem:'The expression $90y^{5}-54y^{4}$ is equivalent to $ry^{4}(15y-9)$, where $r$ is a constant. What is the value of $r$?',
      ans:'6',
      note:'Factor out $6y^{4}$: $6y^{4}(15y-9)$. Matching the coefficients is faster than polynomial division, and it shows why $r$ has to be a constant.' },

    { t:4, tag:'Geometry', src:'Practice Test 4 · Math M1 · Q22',
      stem:'A right triangle has sides of length $2\\sqrt{2}$, $6\\sqrt{2}$, and $\\sqrt{80}$ units. What is the area of the triangle, in square units?',
      choices:['$8\\sqrt{2}+\\sqrt{80}$','12','$24\\sqrt{80}$','24'], ans:'B',
      note:'$\\sqrt{80}$ is the hypotenuse, since $(2\\sqrt2)^2+(6\\sqrt2)^2=8+72=80$. The legs are the two radicals, so the area is $\\frac12(2\\sqrt2)(6\\sqrt2)=12$. Choice A is the perimeter.' },

    { t:4, tag:'Geometry', src:'Practice Test 8 · Math M1 · Q18',
      stem:'Circle $A$ has a radius of $3n$ and circle $B$ has a radius of $129n$, where $n$ is a positive constant. The area of circle $B$ is how many times the area of circle $A$?',
      choices:['43','86','129','1,849'], ans:'D',
      note:'Area scales with the square of the radius: $\\left(\\frac{129}{3}\\right)^2=43^2=1{,}849$. Choice A is the answer to the linear version of the question.' },

    { t:4, tag:'Advanced math', src:'Practice Test 4 · Math M1 · Q18',
      stem:'Square $P$ has a side length of $x$ inches. Square $Q$ has a perimeter that is 176 inches greater than the perimeter of square $P$. The function $f$ gives the area of square $Q$, in square inches. Which of the following defines $f$?',
      choices:['$f(x)=(x+44)^{2}$','$f(x)=(x+176)^{2}$','$f(x)=(176x+44)^{2}$','$f(x)=(176x+176)^{2}$'], ans:'A',
      note:'A perimeter difference of 176 is a side difference of $176/4=44$. Convert to the unit the answer is in before squaring — that conversion is the question.' },

    { t:4, tag:'Algebra', src:'Practice Test 8 · Math M1 · Q22',
      math:'y\\le x+7\\qquad y\\ge -2x-1',
      stem:'Which point $(x,y)$ is a solution to the given system of inequalities in the $xy$-plane?',
      choices:['(-14,0)','(0,-14)','(0,14)','(14,0)'], ans:'D',
      note:'Substitute each point into both inequalities. $(14,0)$ gives $0\\le21$ and $0\\ge-29$. Sketching is slower and introduces its own errors.' },

    { t:4, tag:'Algebra', src:'Practice Test 11 · Math M2 · Q17',
      table:{ head:['$x$','1','2','3','4'], rows:[['$g(x)$','32','28','24','20']] },
      stem:'For the linear function $g$, the table shows four values of $x$ and their corresponding values of $g(x)$. The function can be written as $g(x)=mx+b$, where $m$ and $b$ are constants. What is the value of $b$?',
      choices:['4','16','32','36'], ans:'D',
      note:'The slope is $-4$ per step. Work backwards one step from $g(1)=32$ to reach $x=0$: $32+4=36$. Choice C is $g(1)$, not $b$.' },

    { t:4, tag:'Data analysis', src:'Practice Test 8 · Math M1 · Q23',
      table:{ head:['Weight (lb)','Frequency'], rows:[['13','12'],['14','8'],['15','5'],['16','7'],['17','9'],['18','10'],['19','13'],['20','7']] },
      stem:'The frequency table summarizes a data set of the weights, rounded to the nearest pound, of 71 tortoises. A weight of 39 pounds is added to the original data set, creating a new data set of the weights of 72 tortoises. Which statement best compares the mean and median of the new data set to the mean and median of the original data set?',
      choices:['The mean of the new data set is greater, and the median is greater.','The mean of the new data set is greater, and the medians are equal.','The mean of the new data set is less, and the median is less.','The mean of the new data set is less, and the medians are equal.'], ans:'B',
      note:'39 is above every value, so the mean rises. With 71 values the median is the 36th, which is 17; the new value lands at the top, so the middle pair stays 17 and 17. Both medians are 17.' },

    { t:4, tag:'Geometry', src:'Practice Test 4 · Math M1 · Q25',
      stem:'An isosceles right triangle has a hypotenuse of length 58 inches. What is the perimeter, in inches, of this triangle?',
      choices:['$29\\sqrt{2}$','$58\\sqrt{2}$','$58+58\\sqrt{2}$','$58+116\\sqrt{2}$'], ans:'C',
      note:'$x^2+x^2=58^2$ gives $x=29\\sqrt2$, so the perimeter is $58+2(29\\sqrt2)$. Choice A is one leg, B is the two legs together.' },

    /* ================= tier 5 (9) ================= */
    { t:5, tag:'Advanced math', src:'Practice Test 11 · Math M2 · Q18',
      table:{ head:['$x$','24','30','32'], rows:[['$f(x)$','$-8$','$-8$','8']] },
      stem:'For the quadratic function $f$, the table shows three values of $x$ and their corresponding values of $f(x)$. Which equation defines $f$?',
      choices:['$f(x)=(x-24)(x-30)+4$','$f(x)=(x-24)(x-30)-8$','$f(x)=(x-8)(x-32)+32$','$f(x)=(x-8)(x-32)-32$'], ans:'B',
      note:'Equal outputs at 24 and 30 put the axis of symmetry at 27. The factored form with those two inputs and a $-8$ constant matches both rows, and $x=32$ gives $(8)(2)-8=8$ — the row that rules out the other options.' },

    { t:5, tag:'Advanced math', src:'Practice Test 11 · Math M2 · Q22',
      math:'f(x)=-6x^{2}+60x-126',
      stem:'The function $f$ is defined by the given equation. Which of the following equivalent forms displays the maximum value of $f$ as a constant or coefficient?',
      choices:['$f(x)=-6x^{2}+42x+18x-126$','$f(x)=-6x(x-7)+18(x-7)$','$f(x)=-6(x-5)^{2}+24$','$f(x)=-6(x-7)(x-3)$'], ans:'C',
      note:'Vertex form shows the maximum as the constant. Complete the square: $-6(x^2-10x)-126=-6(x-5)^2+24$. Option D shows the zeros instead, which is a different question.' },

    { t:5, tag:'Advanced math', src:'Practice Test 8 · Math M1 · Q24',
      math:'x-29=(x-a)(x-29)',
      stem:'Which of the following are solutions to the given equation, where $a$ is a constant and $a>30$?\n\nI. $a$ · II. $a+1$ · III. $29$',
      choices:['I and II only','I and III only','II and III only','I, II, and III'], ans:'C',
      note:'Move everything to one side and factor: $(x-29)\\bigl(1-(x-a)\\bigr)=0$, so $(x-29)\\bigl(x-a-1\\bigr)=0$. The roots are 29 and $a+1$; $a$ itself is not one, which is the tempting third.' },

    { t:5, tag:'Advanced math', src:'Practice Test 8 · Math M1 · Q25',
      math:'y=-x^{2}+9x-100',
      stem:'In the $xy$-plane, the graph of the given equation intersects the line $y=c$ at exactly one point. What is the value of $c$?',
      choices:['$-\\frac{481}{4}$','-100','$-\\frac{319}{4}$','$-\\frac{9}{2}$'], ans:'C',
      note:'One intersection with a horizontal line means the line sits at the vertex. Complete the square: $y=-\\left(x-\\frac92\\right)^2-\\frac{319}{4}$. Choice D is the $x$-coordinate of the vertex, not the value of $c$.' },

    { t:5, tag:'Advanced math', src:'Practice Test 4 · Math M1 · Q24',
      math:'y=2x^{2}-21x+64\\qquad y=3x+a',
      stem:'In the given system of equations, $a$ is a constant. The graphs of the equations intersect at exactly one point, $(x,y)$, in the $xy$-plane. What is the value of $x$?',
      choices:['-8','-6','6','8'], ans:'C',
      note:'Setting the expressions equal gives $2x^2-24x+64-a=0$. Exactly one solution means the discriminant is zero, which puts $x$ at the vertex: $x=6$. The question asks for $x$, not $a$ — choice A is $a$, and it is there for the student who misreads.' },

    { t:5, tag:'Advanced math', src:'Practice Test 11 · Math M2 · Q24',
      math:'52(x^{3}+64)(x^{4}-81)=0',
      stem:'How many distinct real solutions does the given equation have?',
      choices:['Exactly two','Exactly three','Exactly five','Exactly seven'], ans:'B',
      note:'$x^3=-64$ gives one real root, $-4$. $x^4=81$ gives two, $\\pm3$. The quadratic factors left over when you factor a sum of cubes or a difference of squares have negative discriminants, so they add nothing. Counting complex roots gives the five.' },

    { t:5, tag:'Geometry', src:'Practice Test 8 · Math M2 · Q22',
      stem:'A cube has an edge length of 68 inches. A solid sphere with a radius of 34 inches is inside the cube, such that the sphere touches the center of each face of the cube. To the nearest cubic inch, what is the volume of the space in the cube not taken up by the sphere?',
      choices:['149,796','164,500','190,955','310,800'], ans:'A',
      note:'$68^3-\\frac43\\pi(34)^3=314{,}432-164{,}636$. Keep the cube volume exact until the last line; rounding early is what produces the neighbouring options. Choice B is the sphere alone.' },

    { t:5, tag:'Data analysis', src:'Practice Test 8 · Math M1 · Q21',
      stem:'A small business owner budgets \\$2,200 to purchase candles. The owner must purchase a minimum of 200 candles to maintain the discounted pricing. If the owner pays \\$4.90 per candle to purchase small candles and \\$11.60 per candle to purchase large candles, what is the maximum number of large candles the owner can purchase to stay within the budget and maintain the discounted pricing?',
      ans:'182',
      note:'At the 200-candle minimum: $200(4.90)+6.70L\\le2{,}200$, so $L\\le182.09$. Round down — 183 candles costs \\$2,206.10. Rounding up is the standard slip on a "maximum" question.' },

    { t:5, tag:'Advanced math', src:'Practice Test 8 · Math M2 · Q27',
      stem:'The quadratic function $g$ models the depth, in meters, below the surface of the water of a seal $t$ minutes after the seal entered the water during a dive. The function estimates that the seal reached its maximum depth of 302.4 meters 6 minutes after it entered the water and then reached the surface of the water 12 minutes after it entered the water. Based on the function, what was the estimated depth, to the nearest meter, of the seal 10 minutes after it entered the water?',
      ans:'168',
      note:'Zeros at $t=0$ and $t=12$, vertex at 6: $g(t)=a\\,t(t-12)$ with $a(6)(-6)=302.4$, so $a=-8.4$. Then $g(10)=-8.4(10)(-2)=168$. Writing the function from the two facts is the whole question; the vertex alone is not enough.' }
  ],

  closing: {
    h2: 'Where we start next time',
    lede: 'Read the first band that made you work — not the last one you cleared.',
    plan: [
      ['var(--t1)', 'Tier 1 stops you', 'Two weeks of arithmetic before any content: percent, unit rate, substitution. Nothing above this band holds if this one is slow.'],
      ['var(--t2)', 'Tier 2 stops you', 'Start with linear equations and functions. Drill translating a word problem into an equation, then similar figures and margin of error.'],
      ['var(--t3)', 'Tier 3 stops you', 'The content is there; the reading is not. Drill interpretation: what the slope means, what the intercept means, solve for the named variable.'],
      ['var(--t4)', 'Tier 4 stops you', 'Multi-step work with a written plan per question. Statistics with a changed data set, and quadratics in context, are the two that pay fastest.'],
      ['var(--t5)', 'Nothing stopped you', 'Take the last six questions of every module 2 under time. The remaining work is speed, equivalent forms, and not misreading what is asked.']
    ],
    close: 'Next session we build the plan around that one band, and keep the earlier bands warm with ten minutes of mixed questions.'
  }
};

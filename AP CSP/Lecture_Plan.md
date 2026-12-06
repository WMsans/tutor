# AP Computer Science Principles -- Lecture Plan

> **Course:** AP Computer Science Principles (AP CSP)
> **Duration:** 18 lectures × 60 minutes each
> **Language:** Python 3
> **Reference Text:** Barron's AP Computer Science Principles Premium
> **Exam Reference:** [AP CSP Exam Reference Sheet](https://apcentral.collegeboard.org/pdf/ap-computer-science-principles-exam-reference-sheet.pdf)

---

## Course Overview Map

```
UNIT 1: INTRODUCTION TO PYTHON PROGRAMMING (Lectures 1–8)
  ├── Lect 1: Basic Datatypes & I/O
  ├── Lect 2: Operations & Variables
  ├── Lect 3: Conditionals & Control Flow
  ├── Lect 4: Functions & Scope
  ├── Lect 5: For Loops & Definite Iteration
  ├── Lect 6: Lists & String Methods
  ├── Lect 7: While Loops, Nested Loops & Tuples
  └── Lect 8: Object-Oriented Programming

UNIT 2: CREATIVE COMPUTING (Lecture 9)
  └── Lect 9: Introduction to Processing (Python Mode)

UNIT 3: DATA AND INFORMATION (Lectures 10–12)
  ├── Lect 10: Representing Data Digitally (Binary, Hex, Encoding)
  ├── Lect 11: Images, Compression & NumPy/Matplotlib
  └── Lect 12: Extracting Information from Data (pandas, Data Science)

UNIT 4: ALGORITHMS (Lecture 13)
  └── Lect 13: Algorithmic Efficiency, Decidability & Simulation

UNIT 5: THE INTERNET (Lecture 14)
  └── Lect 14: Introduction to Networking & The Internet

UNIT 6: IMPACT OF COMPUTING (Lecture 15)
  └── Lect 15: Computing Innovations, Ethics & Society

UNIT 7: CRYPTOGRAPHY & SECURITY (Lecture 16)
  └── Lect 16: Securing Data -- Cryptography & HTTPS

UNIT 8: CREATE TASK (Lecture 17)
  └── Lect 17: College Board Create Performance Task

UNIT 9: AP EXAM REVIEW (Lecture 18)
  └── Lect 18: AP Exam Review -- All 5 Big Ideas
```

---

## UNIT 1: INTRODUCTION TO PYTHON PROGRAMMING

---

### Lecture 1: Basic Datatypes and Input/Output
**File:** `intro to python/lect1.pptx`
**Big Idea:** 3 (Programming & Algorithms)

| # | Topic | Duration | Description |
|---|-------|----------|-------------|
| 1 | Welcome & Course Intro | 5 min | Course overview, Python as the language, expectations |
| 2 | Software, Programs & Scripts | 5 min | What is a program? .py scripts, IDEs (JuiceMind/Replit) |
| 3 | `print()` Function | 10 min | Basic output, newline characters (`\n`), empty print, multiple arguments, auto-space between args |
| 4 | Variables & Dynamic Typing | 10 min | Assignment (`=`), no declaration needed, type-changing, meaningful names, `=` is not equality |
| 5 | Basic Built-In Types | 15 min | Integer (arbitrary precision), Float (fractional), Boolean (True/False, comparison operators), String (literals, concatenation with `+`) |
| 6 | Casting | 5 min | `int()`, `float()`, `str()` -- converting between types, truncation behavior |
| 7 | Program Input: `input()` | 7 min | Keyboard input, always returns string, cast to int/float, prompt parameter |
| 8 | AP Exam Connection | 3 min | Language-agnostic syntax, arrow notation vs `=`, `DISPLAY()` vs `print()` |

**Labs / Exercises:**
- Try It 1.1: Use `print()` with variables to produce formatted output
- Try It 1.2: Update a variable and print referenced output
- Lab 1: Using Variables -- greet user by name, double a number, print next number

**Key Concepts Covered:**
- Dynamic typing -- variables can change type at runtime
- Multi-argument `print()` auto-inserts spaces
- `input()` always returns a string -- must cast for numeric use
- Comparison operators (`<`, `>`, `<=`, `>=`, `==`, `!=`) return `bool`
- Python integers have no fixed bit-width (no overflow)

---

### Lecture 2: Operations and Variables
**File:** `intro to python/lect2.pptx`
**Big Idea:** 3 (Programming & Algorithms)

| # | Topic | Duration | Description |
|---|-------|----------|-------------|
| 1 | Arithmetic Operations | 8 min | `+`, `-`, `*`, `/`, `//`, `%`, `**`, negation (`-`) |
| 2 | Mixing Types (Int + Float) | 5 min | Auto-conversion of int to float in mixed expressions |
| 3 | True Division vs Floor Division | 8 min | `/` always returns float; `//` rounds down (floor), negative behavior |
| 4 | Modulo Operator `%` | 12 min | Remainder after floor division; applications: last digit, even/odd, extracting digits |
| 5 | Operator Precedence | 7 min | PEMDAS hierarchy: `**` → `-` (negation) → `* / // %` → `+ -` → comparisons |
| 6 | String Operations | 5 min | `+` concatenation, `*` repetition, escape sequences |
| 7 | Augmented Assignment | 8 min | `+=`, `-=`, `*=`, `/=`, `//=`, `%=`, `**=` |
| 8 | Applications | 7 min | Coin change problem (quarters/dimes/nickels/pennies), extracting digits from integers |

**Labs / Exercises:**
- Extract ones, tens, hundreds digits from a 3-digit integer using `%` and `//`
- Days-of-week calculation using modulo
- Calculate exact change (fewest coins) for a given cent amount

**Key Concepts Covered:**
- `/` always yields a float (e.g., `6/3 = 2.0`, not `2`)
- `//` floors toward negative infinity: `-4 // 3 = -2`
- `x % 10` extracts the last digit; `x // 10` discards the last digit
- Operator precedence mirrors mathematical convention
- Augmented assignment is shorthand: `x += 5` ≡ `x = x + 5`

---

### Lecture 3: Conditionals and Control Flow
**File:** `intro to python/lect3.pptx`
**Big Idea:** 3 (Programming & Algorithms)

| # | Topic | Duration | Description |
|---|-------|----------|-------------|
| 1 | Boolean Logic Review | 5 min | `True`/`False`, relational operators recap |
| 2 | `if` Statements | 10 min | Syntax, colon, indentation as block delimiter, simple decisions |
| 3 | `if`-`else` Statements | 8 min | Two-way branching, mutually exclusive paths |
| 4 | `if`-`elif`-`else` Chaining | 10 min | Multi-way branching, exclusive conditions, order matters |
| 5 | Nested Conditionals | 7 min | Conditionals inside conditionals, indentation levels |
| 6 | Logical Operators | 10 min | `and`, `or`, `not`, truth tables, short-circuit evaluation |
| 7 | Common Pitfalls | 5 min | `=` vs `==`, indentation errors, unreachable code |
| 8 | AP Exam: Selection | 5 min | AP syntax for conditionals, block vs text format |

**Labs / Exercises:**
- Grade calculator: input score, output letter grade (A/B/C/D/F) with `if-elif-else`
- Even/odd, positive/negative/zero classification
- Leap year determination (divisible by 4, not 100 unless also 400)
- Max-of-three exercise with nested conditionals

**Key Concepts Covered:**
- Python uses indentation (not braces) to define blocks
- `elif` chains are evaluated top-to-bottom; first `True` branch wins
- `and`/`or` use short-circuit evaluation
- Selection is one of the required components for the Create Task student-developed procedure

---

### Lecture 4: Functions and Scope
**File:** `intro to python/lect4.pptx`
**Big Idea:** 3 (Programming & Algorithms)

| # | Topic | Duration | Description |
|---|-------|----------|-------------|
| 1 | Why Functions? | 5 min | Code reuse, abstraction, readability, testability |
| 2 | Defining Functions | 8 min | `def` keyword, function name, parameters, colon, body, `return` |
| 3 | Parameters & Arguments | 10 min | Formal parameters vs actual arguments, positional arguments, multiple parameters |
| 4 | Return Values | 8 min | `return` statement, functions without `return` (→ `None`), early return |
| 5 | Local Variables & Scope | 8 min | Variables created inside functions are local, global vs local scope, `global` keyword caution |
| 6 | Built-in Functions | 6 min | `len()`, `max()`, `min()`, `sum()`, `abs()`, `type()`, `range()` |
| 7 | Function Composition | 5 min | `int(float("3.2"))` -- nested function calls evaluate inside-out |
| 8 | AP Exam: Procedures | 10 min | AP syntax (`PROCEDURE` keyword), procedural abstraction, `RETURN` vs `DISPLAY` |

**Labs / Exercises:**
- Write `is_even(n)` -- returns `True` if n is even
- Write `max_of_three(a, b, c)` -- returns the largest value
- Write `is_prime(n)` -- returns `True` if n is prime
- Function composition exercises: `float(str(int(3.7)))`

**Key Concepts Covered:**
- Functions encapsulate algorithms; reduces complexity through procedural abstraction
- Parameters make functions general and reusable
- Variables defined inside a function are local to that function
- AP Exam uses `PROCEDURE name(params) { ... RETURN value }` syntax
- The student-developed procedure for the Create Task MUST have at least **two** parameters

---

### Lecture 5: For Loops and Definite Iteration
**File:** `intro to python/lect5.pptx`
**Big Idea:** 3 (Programming & Algorithms)

| # | Topic | Duration | Description |
|---|-------|----------|-------------|
| 1 | Definite vs Indefinite Loops | 5 min | Known iterations (for) vs unknown iterations (while) |
| 2 | `range()` Function | 8 min | `range(stop)`, `range(start, stop)`, `range(start, stop, step)` |
| 3 | Basic `for` Loop Syntax | 8 min | `for var in iterable:`, loop body indentation |
| 4 | Common `for` Loop Patterns | 15 min | Counting, summing, accumulating, finding max/min, collecting results |
| 5 | Loop Accumulator Pattern | 8 min | Initialize accumulator → loop → update → return/print |
| 6 | Nested Loops (Intro) | 8 min | Loop inside a loop, multiplication tables, printing patterns |
| 7 | AP Exam: `REPEAT n TIMES` | 5 min | AP notation for definite loops, `FOR EACH item IN list` |
| 8 | Lab Preview | 3 min | Overview of lab tasks |

**Labs / Exercises:**
- Print numbers from 1 to 100, odds only, evens only
- Compute sum of numbers from 1 to n
- Print multiplication table (nested loops)
- Count how many numbers in a range are divisible by 3 or 5
- Compute factorial of n using a loop

**Key Concepts Covered:**
- `range(n)` yields 0, 1, 2, ..., n-1 (n values, starting at 0)
- The accumulator pattern: initialize → iterate and update → final result
- Nested loops: outer loop runs fully before inner loop advances
- AP Exam: `REPEAT n TIMES { ... }` replaces Python's `for i in range(n):`
- AP Exam: `FOR EACH item IN list { ... }` iterates over elements

---

### Lecture 6: Lists and String Methods
**File:** `intro to python/lect6.pptx`
**Big Idea:** 2 (Data), 3 (Programming & Algorithms)

| # | Topic | Duration | Description |
|---|-------|----------|-------------|
| 1 | Introduction to Lists | 8 min | Creating lists (`[...]`), indexing (0-based), mixed types, `len()` |
| 2 | List Indexing & Slicing | 10 min | Positive/negative indices, `list[start:stop:step]`, slicing returns new list |
| 3 | String Indexing & Methods | 8 min | Strings are like lists of characters, `len()`, indexing, `upper()`, `lower()`, `strip()` |
| 4 | `substring()` and String Slicing | 7 min | AP Exam `substring` function vs Python slicing, AP exam variations |
| 5 | List Methods | 12 min | `append()`, `insert(index, value)`, `pop(index)` (default last), `split()` (string method) |
| 6 | Iterating Over Lists | 7 min | `for item in list:`, `for i in range(len(list)):` |
| 7 | AP Exam: Lists API | 5 min | AP list operations: `INSERT`, `APPEND`, `REMOVE`, `LENGTH` |
| 8 | Lab Preview | 3 min | Lab tasks |

**Labs / Exercises:**
- Create a list `[3, 41, 62, 87, 101, 88]` and use a for loop to compute the sum
- Compute sum of only odd numbers from the list
- Compute sum of values at even indices
- Practice `append()`, `insert()`, `pop()` with trace exercises

**Key Concepts Covered:**
- List indices start at 0 in Python (1 in AP exam pseudocode)
- `pop()` removes and returns; `pop(index)` removes at position; `pop()` defaults to last
- `split()` is a **string** method -- splits on whitespace by default
- Slicing `list[start:stop]` includes start, excludes stop
- A list is the required data abstraction for the Create Task

---

### Lecture 7: While Loops, Nested Loops, and Tuples
**File:** `intro to python/lect7.pptx`
**Big Idea:** 3 (Programming & Algorithms)

| # | Topic | Duration | Description |
|---|-------|----------|-------------|
| 1 | Indefinite Loops | 5 min | When iteration count is unknown, sentinel values |
| 2 | `while` Loop Syntax | 10 min | `while condition:`, infinite loops, loop control variables, sentinel loops |
| 3 | Definite vs Indefinite: When to Use Each | 8 min | Examples: print "hello" 10 times (for) vs largest prime ≤ n (while) |
| 4 | Random Numbers (`randrange`) | 8 min | `import random`, `random.randrange(start, stop, step)`, simulating randomness |
| 5 | Nested Loops (Deep Dive) | 10 min | Loop-in-a-loop, printing triangle patterns, dependent inner ranges |
| 6 | Tuples as Records | 8 min | Immutable sequences, `(name, gpa)`, tuple unpacking, list of tuples |
| 7 | AP Exam: `REPEAT UNTIL` | 6 min | Translates to `while not condition:` in Python; runs UNTIL condition is True |
| 8 | Lab: Guessing Game | 5 min | Binary search strategy, template walkthrough |

**Labs / Exercises:**
- **Guessing Game Lab:** Computer picks random number; user guesses; program says "too high"/"too low"; counts attempts
- Print patterns using nested loops (right triangle, number triangle)
- Write `largest_prime(n)` using while loop
- Create a list of (student, gpa) tuples and iterate with tuple unpacking

**Key Concepts Covered:**
- `while` repeats as long as condition is **True**; terminates when condition becomes **False**
- AP `REPEAT UNTIL(condition)` repeats until condition is **True** (opposite of while)
- Translation: `while x < 5:` ≡ `REPEAT UNTIL(x >= 5)`
- At least one statement in the while body must update the condition variable
- List of tuples is a strong pattern for the Create Task data requirement

---

### Lecture 8: Object-Oriented Programming
**File:** `intro to python/lect8.pptx`
**Big Idea:** 3 (Programming & Algorithms)

| # | Topic | Duration | Description |
|---|-------|----------|-------------|
| 1 | Why OOP? | 8 min | Bundle data + functionality, real-world modeling, beyond tuples |
| 2 | Classes vs Objects | 8 min | Class = blueprint, Object = instance; `class Student:` |
| 3 | `__init__` Constructor | 8 min | Initialize instance variables, `self` parameter |
| 4 | Methods vs Functions | 8 min | Methods defined inside class, first param is `self`, dot notation |
| 5 | The `self` Parameter | 7 min | References the calling object, `self.name` = instance variable |
| 6 | Creating & Using Objects | 8 min | `s1 = Student("Mike Smith", 34323)`, `s1.name`, `s1.print_info()` |
| 7 | Importing Modules | 8 min | `import module`, `from module import name`, organizing code |
| 8 | Lab & Wrap-up | 5 min | Create Student class, list of Student objects, compute average GPA |

**Labs / Exercises:**
- Write `Student` class with `name` (str) and `gpa` (float) instance variables
- Write `average_gpa(students)` function accepting list of Student objects
- Create Student objects, print their info, compute average GPA
- Move Student class to separate module and import

**Key Concepts Covered:**
- Class bundles data (instance variables/attributes) and functionality (methods)
- `__init__` runs once when object is created; `self` is the object being initialized
- `self.` prefix makes a variable an instance variable (persists with the object)
- Methods defined in a class automatically receive `self` as first argument
- Objects can be stored in lists -- useful for Create Task data management

---

## UNIT 2: CREATIVE COMPUTING

---

### Lecture 9: Introduction to Processing (Python Mode)
**File:** `processing1.pptx`
**Big Idea:** 1 (Creative Development), 3 (Programming & Algorithms)

| # | Topic | Duration | Description |
|---|-------|----------|-------------|
| 1 | What is Processing? | 5 min | History (MIT Media Lab, 2001), visual art programming, Python mode |
| 2 | Project Structure | 8 min | `processing_py.pyde`, `game.py`, data folder; do NOT modify pyde file |
| 3 | The `Window` Class | 10 min | `__init__` (initialize vars once), `on_draw` (runs 60 times/second) |
| 4 | Self-Variables for Animation | 8 min | Must use `self.` for persistent variables across frames |
| 5 | Drawing Shapes | 10 min | `fill(r, g, b)`, `line`, `ellipse`, `rect`, coordinate system (top-left origin) |
| 6 | Color (RGB + Grayscale) | 5 min | 0-255 per channel, additive color mixing |
| 7 | The Sprite Class | 8 min | Constructor: filename + scale, properties (center_x/y, change_x/y, angle), `draw()`, `move()` |
| 8 | Text and Console | 6 min | `text(str, x, y)`, `textSize()`, `print()` for debugging |

**Labs / Exercises:**
- Create an animated red circle that moves across the screen
- Create a tank sprite that moves to the right 5 pixels per frame
- Draw text ("Hello, World!") in red at a specific position
- Modify sprite scale, position, and velocity

**Key Concepts Covered:**
- `__init__` runs once for setup; `on_draw` runs every frame (60 fps)
- Variables without `self.` prefix exist only locally in `__init__`
- Processing coordinate system: (0,0) = top-left; x→right, y→down
- Sprites bundle image, position, velocity, scale into one object
- Animation = draw + update position every frame

---

## UNIT 3: DATA AND INFORMATION

---

### Lecture 10: Representing Data Digitally
**File:** `lect14a.pptx`
**Big Idea:** 2 (Data)

| # | Topic | Duration | Description |
|---|-------|----------|-------------|
| 1 | Digital Data & Bits | 5 min | All data → bits (0/1); binary digits represent everything |
| 2 | Number Bases | 8 min | Base 10 (decimal), Base 2 (binary), Base 8 (octal), Base 16 (hexadecimal) |
| 3 | Binary (Base 2) | 10 min | Place values are powers of 2; binary → decimal conversion |
| 4 | Decimal → Binary (Method 1) | 8 min | Largest-power-of-two table method; pictorial subtraction |
| 5 | Decimal → Binary (Method 2) | 5 min | Repeated modulo-2 and divide-by-2 algorithm |
| 6 | Bits and Bytes | 5 min | 1 byte = 8 bits, 256 values (0-255) per byte |
| 7 | Hexadecimal | 7 min | 16 digits (0-9, A-F), 4 bits = 1 hex digit, compact representation |
| 8 | Overflow & Round-off Errors | 7 min | Fixed bit-width limits, `2^n - 1` max value, floating-point approximation |
| 9 | Abstraction | 3 min | Bits grouped to represent numbers, characters, colors |
| 10 | ASCII, Unicode & UTF | 5 min | ASCII (7-8 bits, 128 chars), Unicode (code points table), UTF-8/16/32 encodings |
| 11 | Digital vs Analog | 3 min | Continuous (analog) vs discrete (digital), sampling, sampling rate |

**Labs / Exercises:**
- Convert binary ↔ decimal by hand (Method 1 and Method 2)
- Convert binary ↔ hexadecimal
- Determine max value for n-bit integers
- Identify overflow conditions in fixed-bit operations

**Key Concepts Covered:**
- Binary is Base 2; each position is a power of 2
- Overflow: result exceeds the fixed bit-width (e.g., 4-bit max = 15)
- Round-off: floating-point values are approximations (e.g., 1/3 = 0.333...)
- ASCII: 7-bit encoding for English characters; Unicode: superset supporting all languages
- UTF-8 is variable-length; widely used for web and email
- Sampling bridges analog (continuous) to digital (discrete) data

---

### Lecture 11: Images, Compression, and NumPy/Matplotlib
**File:** `lect14b.pptx`
**Big Idea:** 2 (Data)

| # | Topic | Duration | Description |
|---|-------|----------|-------------|
| 1 | Bitmap Images (Raster Graphics) | 8 min | 2D grid of pixels, each pixel = one color, 24-bit RGB (8 bits × 3 channels) |
| 2 | RGB Color Model | 5 min | Additive color mixing: R+G = yellow, R+G+B = white, components 0-255 |
| 3 | Resolution | 5 min | More pixels = higher resolution = more detail = larger file size |
| 4 | Metadata | 3 min | Data about data: width, height, location, timestamp |
| 5 | Lossless Compression | 8 min | GIF, PNG, ZIP -- reconstruct original perfectly; exploits redundancy |
| 6 | Lossy Compression | 8 min | JPEG -- discards some data; smaller files, approximate reconstruction |
| 7 | Vector Graphics (SVG) | 5 min | Mathematical descriptions; infinitely scalable without quality loss |
| 8 | Introduction to NumPy | 7 min | `np.array()`, `.shape`, `.dtype`, slicing with commas (2D: `a[:, 1:3]`) |
| 9 | Matplotlib & `imshow()` | 6 min | `plt.imread()`, reading images as 3D arrays (rows×cols×3), `ax.imshow()` |
| 10 | RGB Decomposition + Grayscale | 5 min | Split channels, average method vs luminosity method for grayscale |

**Labs / Exercises:**
- Read a flower image with `plt.imread()`, inspect shape and pixel values
- Decompose image into R, G, B channels and display side-by-side
- Convert RGB image to grayscale using average and luminosity methods
- Tint an image: blend pixels with white by a given percentage

**Key Concepts Covered:**
- Raster image = 3D NumPy array: `(height, width, 3)` where 3 = R, G, B
- Lossless compression (GIF, PNG, ZIP) preserves all data
- Lossy compression (JPEG) sacrifices quality for smaller size
- Vector graphics (SVG) use math equations → scale infinitely
- Luminosity grayscale weights: 0.21R + 0.72G + 0.07B (humans more sensitive to green)

---

### Lecture 12: Extracting Information from Data (pandas & Data Science)
**File:** `lect14c.pptx`
**Big Idea:** 2 (Data)

| # | Topic | Duration | Description |
|---|-------|----------|-------------|
| 1 | Information vs Data | 5 min | Information = patterns extracted from data; data science |
| 2 | Sequential vs Parallel vs Distributed Computing | 8 min | Sequential (one-at-a-time), Parallel (single machine, multiple processors), Distributed (multiple devices) |
| 3 | Scalability & Speedup | 5 min | Adding resources to handle load; Speedup = sequential_time / parallel_time |
| 4 | Software Libraries & APIs | 5 min | Libraries encapsulate complexity; APIs define how to use them |
| 5 | Introduction to pandas | 10 min | `DataFrame` (2D, like Excel), `Series` (column), `read_csv()` |
| 6 | Accessing Data | 8 min | Column access: `df["column"]`; row access: `.iloc[]` (positional), `.loc[]` (label-based) |
| 7 | Filtering & Searching Data | 8 min | Boolean conditions with `.loc[]`, `str.contains()`, `value_counts()` |
| 8 | Data Cleaning | 6 min | Incomplete data, invalid data, non-uniform data; dropping/creating features |
| 9 | Correlation vs Causation | 3 min | Correlation in data does NOT imply causation |
| 10 | Bias in Data | 2 min | Data reflects human bias; more data doesn't eliminate bias |

**Labs / Exercises:**
- Load IMDB Top 1000 dataset as a DataFrame
- Use `value_counts()` on genre column to find most common genre
- Plot genre distribution using pandas' `plot()` with `kind="bar"`
- Filter movies with rating ≥ 9.0; search for movies starring a specific actor
- Explore Titanic dataset: identify incomplete columns, clean data, groupby survival by class

**Key Concepts Covered:**
- Parallel computing divides work across processors; "speedup" measures improvement
- `pandas DataFrame` = enhanced 2D data structure (columns + index)
- `.iloc[]` uses integer positions; `.loc[]` uses labels (includes endpoint in slices!)
- Data cleaning: handle missing values, standardize formats, drop irrelevant features
- Correlation found in data does NOT prove causation -- additional research needed

---

## UNIT 4: ALGORITHMS

---

### Lecture 13: Algorithmic Efficiency, Decidability, and Simulation
**File:** `intro to python/lect22.pptx`
**Big Idea:** 3 (Programming & Algorithms)

| # | Topic | Duration | Description |
|---|-------|----------|-------------|
| 1 | What is an Algorithm? | 3 min | Step-by-step procedure for solving a problem |
| 2 | Linear (Sequential) Search | 8 min | Check every element; O(n); best case 1, worst case n, average n/2 |
| 3 | Binary Search | 10 min | Requires sorted data; repeatedly halve search space; O(log₂ n); ~log₂ n comparisons |
| 4 | Complexity Classes | 10 min | Constant O(1), Linear O(n), Quadratic O(n²), Logarithmic O(log n), Exponential O(2ⁿ), Factorial O(n!) |
| 5 | Reasonable vs Unreasonable Time | 8 min | Polynomial time = reasonable; Exponential/Factorial = unreasonable |
| 6 | Heuristics | 5 min | Approximate solutions when optimal is impractical (e.g., file type detection by first bytes) |
| 7 | Decidable vs Undecidable Problems | 8 min | Decidable = algorithm exists for all inputs; Undecidable = no algorithm can solve all instances |
| 8 | The Halting Problem (Optional) | 3 min | Turing proved no program can determine if any arbitrary program halts |
| 9 | Simulation | 5 min | Mathematical modeling on computers; virtual experiments; bias in simulations; random number generators |

**Key Algorithms to Know (for AP Exam):**
- Finding an item in a list (sequential search): return True/False or return index
- Compute sum or average of a list of numbers
- Find minimum or maximum value in a list

**Key Concepts Covered:**
- Binary search requires sorted data; divides problem in half each step
- Polynomial time (n, n², n³, log n) = "reasonable" / "efficient"
- Exponential time (2ⁿ) = "unreasonable" -- becomes infeasible for large n
- A heuristic provides an approximate (not guaranteed optimal) solution
- Undecidable problems: no algorithm exists that works for ALL inputs
- The Halting Problem is the classic example of an undecidable problem
- Simulations model real-world systems; include bias from design choices

---

## UNIT 5: THE INTERNET

---

### Lecture 14: Introduction to Networking and the Internet
**File:** `lect18.pptx`
**Big Idea:** 4 (Computer Systems & Networks)

| # | Topic | Duration | Description |
|---|-------|----------|-------------|
| 1 | What is the Internet? | 5 min | Network of interconnected networks; computers communicating over radio/cables |
| 2 | LAN, WAN, Hosts | 6 min | LAN (small area), WAN (network of LANs), host = computer on network |
| 3 | Client-Server Model | 5 min | Client requests, server provides (web, print, email, file servers) |
| 4 | Switches | 5 min | Forwards data within LAN using MAC addresses; hop-to-hop (frames) |
| 5 | MAC Addresses | 5 min | 48-bit (6 byte) hardware address in hex; NIC identification; no location info |
| 6 | IP Addresses (IPv4 & IPv6) | 8 min | IPv4: 32-bit, 4 octets (A.B.C.D); IPv6: 128-bit, 8 groups of 4 hex digits |
| 7 | Routers | 5 min | Forwards data between networks using IP addresses; end-to-end (packets) |
| 8 | Private IP & Public IP | 5 min | Private: 10.x, 172.16-31.x, 192.168.x; Public: ISP-assigned; NAT |
| 9 | Protocols | 6 min | Agreed-upon rules; TCP/IP (reliable, connection-oriented, 3-way handshake); UDP (connectionless, faster) |
| 10 | HTTP & The World Wide Web | 5 min | HTTP for webpages; World Wide Web != Internet (web is software, internet is hardware) |
| 11 | Packets & Routing | 5 min | Data broken into packets; dynamic routing; redundancy → fault tolerance |
| 12 | Bandwidth & Latency | 3 min | Bandwidth = data/time; Latency = delay from send to receive |
| 13 | DNS (Optional) | 2 min | Domain Name Service maps names → IP addresses |

**Key Concepts Covered:**
- Switch = LAN communication (MAC addresses); Router = inter-network communication (IP addresses)
- IPv4: 32 bits (~4.3 billion addresses); IPv6: 128 bits (3.4×10³⁸ addresses)
- TCP: reliable, connection-oriented (3-way handshake), retransmits lost packets
- UDP: connectionless, faster, no delivery guarantee (used by Skype, streaming)
- Packet-switching: data broken into packets, dynamically routed
- Redundancy = multiple paths → fault tolerance (internet keeps working if paths fail)
- HTTP is a higher-level protocol running on top of TCP/IP

---

## UNIT 6: IMPACT OF COMPUTING

---

### Lecture 15: Computing Innovations, Ethics, and Society
**File:** `lect19.pptx` / `lect19 (1).pptx`
**Big Idea:** 5 (Impact of Computing)

| # | Topic | Duration | Description |
|---|-------|----------|-------------|
| 1 | Computing Innovations | 5 min | Physical (self-driving car), software (photo editor), concept (e-commerce) |
| 2 | Beneficial and Harmful Effects | 8 min | Unintended consequences; same effect can be viewed differently by different people |
| 3 | The Digital Divide | 5 min | Gap in access to technology; socioeconomic, geographic, demographic factors |
| 4 | Computing Bias | 8 min | Bias in algorithms and training data; facial recognition, translation, hiring |
| 5 | Crowdsourcing | 5 min | Distributed problem-solving (Netflix Prize, Lego Ideas, Amazon Mechanical Turk) |
| 6 | Citizen Science | 3 min | Public contributes to research (folding@home, Galaxy Zoo, ImageNet labeling) |
| 7 | CAPTCHA vs reCAPTCHA | 3 min | reCAPTCHA digitizes books while verifying humans |
| 8 | Intellectual Property | 5 min | Copyright, Creative Commons, Open Source, Open Access, plagiarism |
| 9 | Privacy & PII | 6 min | Personally Identifiable Information; data aggregation; cookies; geolocation |
| 10 | Safe Computing | 2 min | Search history, social media data aggregation |
| 11 | Security & Authentication | 5 min | Who are you? What can you access?; passwords, multifactor auth, biometrics |
| 12 | Hacking & Malware | 5 min | Social engineering, phishing, keylogging, rogue access points, trojan horses, ransomware, spyware |

**Key Concepts Covered:**
- Computing innovations have both intended and unintended effects
- Digital divide = inequality in technology access (infrastructure, education, cost, indifference)
- Bias can be embedded in algorithms and training data; programmers must actively reduce it
- Creative Commons enables free distribution while protecting creator rights
- PII (Personally Identifiable Information) has monetary value; privacy vs security
- Multifactor authentication: knowledge (password) + possession (token) + inherence (biometrics)
- Phishing = impersonation to steal credentials; keylogging = recording keystrokes
- Deterministic (password) vs Probabilistic (biometric) authentication

---

## UNIT 7: CRYPTOGRAPHY AND SECURITY

---

### Lecture 16: Securing Data -- Cryptography and HTTPS
**File:** `lect20.pptx`
**Big Idea:** 5 (Impact of Computing)

| # | Topic | Duration | Description |
|---|-------|----------|-------------|
| 1 | What is Cryptography? | 5 min | Secret writing; encryption/decryption; ciphers, keys, plaintext → ciphertext |
| 2 | Caesar Cipher | 5 min | Shift letters by key (e.g., +3); 26 possible keys; easily broken |
| 3 | Substitution Cipher | 3 min | Each letter maps to another; letter frequency analysis breaks it |
| 4 | Symmetric Encryption | 8 min | Same key for encryption and decryption; key must be shared securely |
| 5 | Key Exchange (Paint Analogy) | 8 min | Diffie-Hellman concept: mix colors publicly, add secret, get shared secret |
| 6 | Diffie-Hellman (Optional) | 5 min | Modular exponentiation as one-way function; discrete logarithm problem |
| 7 | Asymmetric Encryption (Public-Key) | 10 min | Public key encrypts, private key decrypts; RSA; lockbox analogy |
| 8 | Digital Signatures | 6 min | Encrypt hash with private key; verify with public key; proves authenticity |
| 9 | Hash Functions (Optional) | 5 min | SHA-256; deterministic, fixed-length output, one-way, avalanche effect |
| 10 | How HTTPS Works | 5 min | Digital certificates, Certificate Authorities, green padlock, TLS/SSL |

**Key Concepts Covered:**
- Symmetric encryption: one shared key for both encrypt and decrypt (Caesar, DES, AES)
- Asymmetric encryption: public key (encrypt) + private key (decrypt) -- RSA
- Key exchange solves the problem of sharing keys securely over public channels
- One-way function: easy to compute, hard to invert (modular exponentiation)
- Digital signatures verify sender identity: encrypt hash with private key
- Hash functions: deterministic, fixed output size, infeasible to reverse
- HTTPS = HTTP over TLS/SSL; digital certificates from CAs authenticate websites

---

## UNIT 8: CREATE TASK

---

### Lecture 17: College Board Create Performance Task
**File:** `create_task.pptx`
**Big Idea:** 1 (Creative Development), 3 (Programming & Algorithms)

| # | Topic | Duration | Description |
|---|-------|----------|-------------|
| 1 | Overview of the Create Task | 5 min | 30% of AP score; program + video + Personalized Project Reference |
| 2 | Submission Requirements | 10 min | Program code, video (individual), Personalized Project Reference (individual) |
| 3 | Program Code Requirements | 15 min | **Must include:** input/output, a list that manages complexity, student-developed procedure with algorithm using parameters + iteration + selection |
| 4 | The Student-Developed Procedure | 10 min | **Must have:** at least 2 parameters, at least 2 conditionals (if-elif/if-else), must use iteration (loops) and selection (conditionals) |
| 5 | How a List Manages Complexity | 5 min | Argument: without the list, the program would be significantly harder to write (many variables, hard to traverse, hard to filter/compute) |
| 6 | Example: GPA Filter Program | 7 min | Simple 20-line program reading student data from file, filtering by GPA threshold |
| 7 | More Procedure Examples | 5 min | Analyze sample procedures that satisfy the requirements |
| 8 | Timeline & Planning | 3 min | Design (2 hrs) → Coding (5 hrs) → Video (1 hr) → Upload (1 hr); ~9 hours minimum |

**Key Concepts Covered:**
- Create Task = design + code + video (individual) + Personalized Project Reference (individual)
- The list MUST be essential to the program (managing complexity)
- The student-developed procedure MUST have: 2+ parameters, 2+ conditionals, iteration + selection
- Keep the program as minimal as possible -- tailored to answer the free response questions
- Simple programs (20 lines) can earn full points if they satisfy all requirements
- Data sources: Kaggle datasets (CSV), or write a game/app using Processing

---

## UNIT 9: AP EXAM REVIEW

---

### Lecture 18: AP Exam Review -- All 5 Big Ideas
**File:** `lect23.pptx`
**Big Idea:** 1–5 (Comprehensive Review)

#### Big Idea 1: Creative Development (~10 min)

| # | Topic | Description |
|---|-------|-------------|
| 1 | Computing Innovations | Program as integral part; physical/software/concept |
| 2 | Function vs Purpose | Function = behavior during execution; Purpose = goal/motivation |
| 3 | Collaboration | Diverse perspectives reduce bias; interpersonal skills; online tools |
| 4 | Development Process | Incremental (small pieces) vs Iterative (refine based on feedback) |
| 5 | Program Errors | Logic errors (wrong algorithm), Syntax errors (rules violated), Runtime errors (execution failures) |

#### Big Idea 2: Data (~12 min)

| # | Topic | Description |
|---|-------|-------------|
| 1 | Bits, Bytes, Binary | All digital data → sequences of 0s and 1s; 1 byte = 8 bits |
| 2 | Binary ↔ Decimal Conversion | Method 1 (power-of-2 table), Method 2 (mod-2 divide-by-2) |
| 3 | Overflow & Round-off | Fixed bit limits cause overflow; floating approximations cause round-off |
| 4 | Digital vs Analog & Sampling | Sampling bridges continuous (analog) to discrete (digital) |
| 5 | Information from Data | Correlation ≠ Causation; data cleaning; bias; metadata; visualization |

#### Big Idea 3: Programming & Algorithms (~18 min)

| # | Topic | Description |
|---|-------|-------------|
| 1 | AP Exam Syntax | Arrow notation (`←`), `DISPLAY()`, `RANDOM(a,b)`, `PROCEDURE`, `RETURN` |
| 2 | Lists (Data Abstraction) | 1-based indexing on AP exam; `INSERT`, `APPEND`, `REMOVE`, `LENGTH` |
| 3 | Conditionals | `IF`, `ELSE`; Boolean expressions |
| 4 | Loops (4 Types) | `REPEAT n TIMES`, `REPEAT UNTIL(condition)`, `FOR EACH item IN list`, index-based loop |
| 5 | Essential Algorithms | Sum, Average, Max/Min, Find word in list -- KNOW these cold |
| 6 | Common Errors | Wrong initialization, extra `ELSE` branches, off-by-one errors |
| 7 | Algorithmic Efficiency | Polynomial = reasonable; Exponential = unreasonable; Heuristics for hard problems |
| 8 | Robot Grid Problems | Tracing movement, detecting infinite loops |

#### Big Idea 4: Computer Systems & Networks (~10 min)

| # | Topic | Description |
|---|-------|-------------|
| 1 | Devices & Systems | Computing device vs computing system; bandwidth |
| 2 | Network Communication | Path, routing, fault tolerance, redundancy |
| 3 | Protocols | IP (addressing/routing), TCP (reliable), UDP (fast, best-effort) |
| 4 | Packets | Data chunks with metadata; dynamic routing |
| 5 | Internet vs World Wide Web | Internet = hardware; WWW = software (HTTP) |
| 6 | Parallel & Distributed Computing | Sequential vs parallel vs distributed; speedup |

#### Big Idea 5: Impact of Computing (~10 min)

| # | Topic | Description |
|---|-------|-------------|
| 1 | Digital Divide | Access inequality; infrastructure, education, cost, indifference |
| 2 | Bias & Crowdsourcing | Algorithm/data bias; crowdsourcing and citizen science |
| 3 | Intellectual Property | Creative Commons, Open Source, Open Access |
| 4 | Privacy & Security | PII, metadata risks, multifactor authentication |
| 5 | Encryption | Symmetric (shared key) vs Asymmetric (public/private key); digital certificates |
| 6 | Cyber Threats | Malware, phishing, keylogging, rogue access points, viruses |

---

## Summary: Lecture-to-Big Idea Mapping

| Lecture | Title | Big Idea(s) | Slide Deck |
|---------|-------|-------------|------------|
| 1 | Basic Datatypes & I/O | 3 | `lect1.pptx` |
| 2 | Operations & Variables | 3 | `lect2.pptx` |
| 3 | Conditionals & Control Flow | 3 | `lect3.pptx` |
| 4 | Functions & Scope | 3 | `lect4.pptx` |
| 5 | For Loops & Definite Iteration | 3 | `lect5.pptx` |
| 6 | Lists & String Methods | 2, 3 | `lect6.pptx` |
| 7 | While Loops, Nested Loops & Tuples | 3 | `lect7.pptx` |
| 8 | Object-Oriented Programming | 3 | `lect8.pptx` |
| 9 | Introduction to Processing | 1, 3 | `processing1.pptx` |
| 10 | Representing Data Digitally | 2 | `lect14a.pptx` |
| 11 | Images, Compression & NumPy/Matplotlib | 2 | `lect14b.pptx` |
| 12 | Extracting Information from Data | 2 | `lect14c.pptx` |
| 13 | Algorithmic Efficiency & Simulation | 3 | `lect22.pptx` |
| 14 | The Internet & Networking | 4 | `lect18.pptx` |
| 15 | Impact of Computing | 5 | `lect19.pptx` |
| 16 | Cryptography & Security | 5 | `lect20.pptx` |
| 17 | Create Performance Task | 1, 3 | `create_task.pptx` |
| 18 | AP Exam Review | 1–5 | `lect23.pptx` |

---

## AP Exam Quick Reference

### The 5 Big Ideas (Weighted on MCQ)

1. **Creative Development** (10–13%) -- Collaboration, program design, documentation, errors
2. **Data** (17–22%) -- Binary, compression, data extraction, cleaning, bias
3. **Algorithms & Programming** (30–35%) -- Procedures, lists, loops, conditionals, efficiency
4. **Computer Systems & Networks** (11–15%) -- Internet, protocols, parallel/distributed computing
5. **Impact of Computing** (21–26%) -- Digital divide, bias, crowdsourcing, privacy, security, cryptography

### AP Exam Syntax Quick Translation

| Python | AP Exam |
|--------|---------|
| `x = 5` | `x ← 5` |
| `print(x)` | `DISPLAY(x)` |
| `for i in range(n):` | `REPEAT n TIMES` |
| `while condition:` | `REPEAT UNTIL(NOT condition)` |
| `for item in list:` | `FOR EACH item IN list` |
| `def name(params):` | `PROCEDURE name(params)` |
| `return value` | `RETURN value` |
| List index 0 | List index 1 |
| `==` | `=` |
| `!=` | `≠` |
| `<=` | `≤` |
| `>=` | `≥` |

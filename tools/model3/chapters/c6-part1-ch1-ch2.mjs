// tools/model3/chapters/c6-part1-ch1-ch2.mjs
// Audited & upgraded 100% NCERT Ganita Prakash Class 6 — Chapters 1 & 2 (Zero boilerplate, exact beat sync)

export const sp = (s) => String(s)
  .replace(/[✓★🧪📘🎯⚠️]/g, "")
  .replace(/\|\|\|\|\//g, "a tally bundle of 5")
  .replace(/°\s*C\b/g, " degrees Celsius")
  .replace(/°/g, " degrees")
  .replace(/\bsq\.?\s*cm\b/gi, "square centimetres")
  .replace(/\bsq\.?\s*m\b/gi, "square metres")
  .replace(/\b(\d+)\s*cm\b/gi, "$1 centimetres")
  .replace(/\b(\d+)\s*m\b/gi, "$1 metres")
  .replace(/₹\s*(\d[\d,]*)/g, "$1 rupees")
  .replace(/π/g, "pi")
  .replace(/∞/g, "infinity")
  .replace(/²/g, " squared")
  .replace(/³/g, " cubed")
  .replace(/(\d+)¾/g, "$1 and three quarters")
  .replace(/(\d+)½/g, "$1 and a half")
  .replace(/½/g, "one half")
  .replace(/¼/g, "one fourth")
  .replace(/¾/g, "three fourths")
  .replace(/\b(\d+)\/(\d+)\b/g, "$1 over $2")
  .replace(/∠/g, "angle ")
  .replace(/⊥/g, " is perpendicular to ")
  .replace(/≠/g, " is not equal to ")
  .replace(/≥/g, " is greater than or equal to ")
  .replace(/≤/g, " is less than or equal to ")
  .replace(/>/g, " is greater than ")
  .replace(/</g, " is less than ")
  .replace(/÷/g, " divided by ")
  .replace(/×/g, " times ")
  .replace(/−/g, " minus ")
  .replace(/=/g, " equals ")
  .replace(/→|->/g, " gives ")
  .replace(/\s+/g, " ")
  .trim();

export const beat = (en, speakEn) => ({ en, speakEn: speakEn || sp(en) });

export const PART1_CHAPTERS = [
  // =========================================================================
  // CHAPTER 1: PATTERNS IN MATHEMATICS (NCERT Ganita Prakash pp. 1–12)
  // Covers: 1.1 What is Math, 1.2 Table 1 (incl. Cubes & Powers of 3),
  // 1.3 Visualising Sequences, 1.4 Relations (Odd->Square, Triangular->Square,
  // Up-Down Sums, Hexagonal), 1.5-1.6 Shape Patterns (Polygons, Complete Graphs,
  // Stacked Squares & Triangles)
  // =========================================================================
  {
    id: "cbse-6-maths-patterns-in-mathematics",
    chapter: "patterns-in-mathematics",
    title: "Patterns in Mathematics",
    textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 1 Patterns in Mathematics (pp. 1–12)",
    levels: {
      "1": [
        {
          id: "l1-what-is-math",
          pill: "1. What Is Mathematics?",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Mathematics = Finding Patterns & Explaining Why They Work",
            marks: [
              { shape: "circle", x: 110, y: 82, r: 44, beat: 0, color: "cyan" },
              { shape: "circle", x: 110, y: 82, r: 16, beat: 0, color: "yellow" },
              { shape: "label", x: 46, y: 150, text: "Planet Orbits", beat: 0, color: "cyan" },
              { shape: "rect", x: 265, y: 44, width: 170, height: 78, beat: 1, color: "green" },
              { shape: "label", x: 282, y: 78, text: "1, 1, 2, 3, 5, 8", beat: 1, color: "green" },
              { shape: "label", x: 282, y: 105, text: "Petals & Spirals", beat: 1, color: "yellow" },
              { shape: "label", x: 285, y: 150, text: "Nature & DNA", beat: 1, color: "green" },
              { shape: "polygon", points: [[575, 38], [635, 122], [515, 122]], beat: 2, color: "pink" },
              { shape: "label", x: 515, y: 150, text: "Bridges & Tech", beat: 2, color: "pink" },
              { shape: "label", x: 120, y: 192, text: "Two jobs of Maths: 1) Spot the pattern  2) Explain WHY!", beat: 3, color: "yellow" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 1 · Section 1.1 (pp. 1–2)",
            concept: "Mathematics is both a science and a creative art: it searches for patterns in numbers, shapes, and nature — and explains why those patterns always hold.",
            example: "Patterns in planet motion led to gravity and rockets; patterns in genomes help cure diseases.",
          },
          tip: "Never just guess the next number — always ask WHY the rule works!",
          beats: [
            beat("Hello everyone, and welcome to Chapter 1 of Ganita Prakash: Patterns in Mathematics! Look around the sky — planets trace repeating orbits, and understanding that pattern helped humans launch satellites and rockets."),
            beat("Patterns also appear inside sunflower spirals, tree branches, and even human DNA, where doctors use mathematical patterns to understand and cure diseases."),
            beat("Every bridge, mobile phone, train timetable, and shopping bill works smoothly because engineers rely on reliable mathematical patterns."),
            beat("So remember the two jobs of a mathematician: first, spot the hidden pattern, and second, explain clearly WHY that pattern always works!"),
          ],
          cues: [
            { b: 0, at: 0.2, type: ["c1s1-1", "Maths = Search for patterns + Explanations", 1100], color: "yellow" },
            { b: 3, at: 0.2, type: ["c1s1-2", "Step 1: Spot the rule  ·  Step 2: Prove WHY", 1200], color: "green" },
          ],
        },
        {
          id: "l1-table1-sequences",
          pill: "2. Famous Number Sequences",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT Table 1: Building-Block Sequences",
            marks: [
              { shape: "label", x: 28, y: 36, text: "Counting:  1,  2,  3,  4,  5,  6 ... (+1)", beat: 0, color: "white" },
              { shape: "label", x: 28, y: 74, text: "Odd:       1,  3,  5,  7,  9, 11 ... (+2)", beat: 0, color: "yellow" },
              { shape: "label", x: 28, y: 112, text: "Even:      2,  4,  6,  8, 10, 12 ... (+2)", beat: 1, color: "cyan" },
              { shape: "label", x: 28, y: 150, text: "Squares:   1,  4,  9, 16, 25, 36 ... (n × n)", beat: 2, color: "green" },
              { shape: "label", x: 28, y: 188, text: "Cubes:     1,  8, 27, 64, 125 ... (n × n × n)", beat: 3, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 1 · Section 1.2 Table 1 (p. 3)",
            concept: "Number theory studies whole-number sequences: All 1s, Counting, Odd, Even, Triangular, Squares (n²), Cubes (n³), Virahanka, Powers of 2, and Powers of 3.",
            example: "Cubes: 1³ = 1, 2³ = 8, 3³ = 27, 4³ = 64, 5³ = 125.",
          },
          tip: "Check whether a sequence grows by ADDING (odd/even) or MULTIPLYING (squares, cubes, powers)!",
          beats: [
            beat("Let us explore NCERT Table 1 on page 3. Counting numbers start at 1 and jump by plus 1 each step. Odd numbers — 1, 3, 5, 7, 9 — start at 1 and jump by plus 2."),
            beat("Even numbers — 2, 4, 6, 8, 10 — start at 2 and also jump by plus 2. Notice how every even number is a multiple of 2."),
            beat("Square numbers grow much faster: 1 times 1 is 1, 2 times 2 is 4, 3 times 3 is 9, 4 times 4 is 16, and 5 times 5 is 25."),
            beat("And Cube numbers multiply a number by itself three times: 1 cubed is 1, 2 cubed is 8, 3 cubed is 27, and 4 cubed is 64 — like stacking small unit cubes into a bigger 3D cube!"),
          ],
          cues: [
            { b: 0, at: 0.2, type: ["c1s2-1", "Odd: 1, 3, 5, 7, 9 (+2)  |  Even: 2, 4, 6, 8 (+2)", 1200], color: "yellow" },
            { b: 2, at: 0.2, type: ["c1s2-2", "Squares: 1²=1, 2²=4, 3²=9, 4²=16, 5²=25", 1200], color: "green" },
            { b: 3, at: 0.2, type: ["c1s2-3", "Cubes: 1³=1, 2³=8, 3³=27, 4³=64, 5³=125", 1200], color: "pink" },
          ],
        },
        {
          id: "l1-odd-to-squares",
          pill: "3. Odd Numbers → Squares",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Visual Proof: Why Odd Sums Always Make Perfect Squares!",
            marks: [
              { shape: "rect", x: 55, y: 78, width: 36, height: 36, beat: 0, color: "yellow" },
              { shape: "label", x: 50, y: 142, text: "1 = 1²", beat: 0, color: "yellow" },
              { shape: "rect", x: 175, y: 42, width: 72, height: 72, beat: 1, color: "green" },
              { shape: "rect", x: 175, y: 78, width: 36, height: 36, beat: 1, color: "yellow" },
              { shape: "label", x: 162, y: 142, text: "1 + 3 = 4 = 2²", beat: 1, color: "green" },
              { shape: "rect", x: 345, y: 24, width: 108, height: 108, beat: 2, color: "cyan" },
              { shape: "rect", x: 345, y: 60, width: 72, height: 72, beat: 2, color: "green" },
              { shape: "rect", x: 345, y: 96, width: 36, height: 36, beat: 2, color: "yellow" },
              { shape: "label", x: 325, y: 158, text: "1 + 3 + 5 = 9 = 3²", beat: 2, color: "cyan" },
              { shape: "label", x: 495, y: 82, text: "First n odds = n²", beat: 3, color: "pink" },
              { shape: "label", x: 495, y: 118, text: "1+3+5+7 = 16 = 4²", beat: 3, color: "yellow" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 1 · Sections 1.3–1.4 (pp. 4–7)",
            concept: "Adding consecutive odd numbers starting from 1 always forms a square grid because each new odd number wraps neatly as an L-shaped layer around the previous square.",
            example: "1 + 3 + 5 + 7 = 16 = 4².",
          },
          tip: "Count how many odd numbers are added (starting from 1), then simply square that count!",
          beats: [
            beat("Why does adding odd numbers always produce a square number? Let us see it with pictures! Start with 1 yellow square tile — that is a 1 by 1 square."),
            beat("Now wrap 3 green tiles around its top and right edges like an L-shape. Immediately you build a neat 2 by 2 square containing 4 tiles: 1 plus 3 equals 4!"),
            beat("Wrap the next odd number, 5 cyan tiles, around the outside of that 2 by 2 square. It fits without a single gap to create a 3 by 3 square of 9 tiles!"),
            beat("Because every next L-shaped layer adds 2 more tiles than the previous layer, the sum of the first n odd numbers is ALWAYS n squared!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c1s3-1", "1 + 3 = 4 = 2²", 900], color: "green" },
            { b: 2, at: 0.2, type: ["c1s3-2", "1 + 3 + 5 = 9 = 3²", 900], color: "cyan" },
            { b: 3, at: 0.2, type: ["c1s3-3", "Rule: Sum of first n odd numbers = n²", 1200], color: "yellow" },
          ],
        },
        {
          id: "l1-triangular-virahanka",
          pill: "4. Triangular & Virahanka",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Triangular Dots (1, 3, 6, 10) & Virahanka Sums",
            marks: [
              { shape: "circle", x: 75, y: 115, r: 9, beat: 0, color: "yellow" },
              { shape: "label", x: 69, y: 148, text: "T1=1", beat: 0, color: "yellow" },
              { shape: "circle", x: 185, y: 85, r: 9, beat: 0, color: "green" },
              { shape: "circle", x: 167, y: 115, r: 9, beat: 0, color: "green" },
              { shape: "circle", x: 203, y: 115, r: 9, beat: 0, color: "green" },
              { shape: "label", x: 168, y: 148, text: "T2=3", beat: 0, color: "green" },
              { shape: "circle", x: 325, y: 55, r: 9, beat: 1, color: "cyan" },
              { shape: "circle", x: 307, y: 85, r: 9, beat: 1, color: "cyan" },
              { shape: "circle", x: 343, y: 85, r: 9, beat: 1, color: "cyan" },
              { shape: "circle", x: 289, y: 115, r: 9, beat: 1, color: "cyan" },
              { shape: "circle", x: 325, y: 115, r: 9, beat: 1, color: "cyan" },
              { shape: "circle", x: 361, y: 115, r: 9, beat: 1, color: "cyan" },
              { shape: "label", x: 308, y: 148, text: "T3=6", beat: 1, color: "cyan" },
              { shape: "label", x: 430, y: 68, text: "T4 = 6 + 4 = 10", beat: 2, color: "pink" },
              { shape: "label", x: 430, y: 108, text: "T5 = 10 + 5 = 15", beat: 2, color: "pink" },
              { shape: "label", x: 42, y: 188, text: "Virahanka: 1, 2, 3, 5, 8, 13, 21 (each = sum of previous 2)", beat: 3, color: "yellow" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 1 · Triangular & Virahanka Numbers (pp. 3–6)",
            concept: "Triangular numbers (1, 3, 6, 10, 15, 21 …) add 1, then +2, +3, +4, +5 dots per row. Virahanka numbers (1, 2, 3, 5, 8, 13, 21 …) add the previous two terms.",
            example: "After 13 and 21 in Virahanka comes 13 + 21 = 34.",
          },
          tip: "Virahanka discovered this sequence in India around 700 CE while studying rhythm in Sanskrit poetry!",
          beats: [
            beat("Now let us stack dots into neat triangles! One dot makes our first triangular number, 1. Put a row of 2 dots underneath to get 1 plus 2 equals 3 dots."),
            beat("Add a third row of 3 dots at the bottom: 3 plus 3 equals 6 dots — our third triangular number!"),
            beat("Keep going by adding 4 dots for the fourth row to get 10, and 5 dots for the fifth row to get 15. Every triangular number is just the sum of consecutive counting numbers!"),
            beat("Finally, meet the famous Indian Virahanka sequence: 1, 2, 3, 5, 8, 13, 21. Each term is the sum of the two terms before it — 8 plus 13 is 21, and 13 plus 21 is 34!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c1s4-1", "T1=1,  T2=3,  T3=6,  T4=10,  T5=15", 1100], color: "cyan" },
            { b: 3, at: 0.2, type: ["c1s4-2", "Virahanka: 1, 2, 3, 5, 8, 13, 21, 34", 1200], color: "yellow" },
          ],
        },
        {
          id: "l1-ex1-odd-sum",
          pill: "5. Textbook Ex 1 (Odd Sum)",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT Example: Sum of First 8 Odd Numbers",
            marks: [
              { shape: "label", x: 38, y: 42, text: "Find: 1 + 3 + 5 + 7 + 9 + 11 + 13 + 15", beat: 0, color: "yellow" },
              { shape: "label", x: 38, y: 88, text: "Step 1: Starts from 1? YES!  Count terms → n = 8", beat: 1, color: "cyan" },
              { shape: "label", x: 38, y: 134, text: "Step 2: Apply Square Rule → Sum = n² = 8 × 8 = 64", beat: 2, color: "green" },
              { shape: "label", x: 38, y: 180, text: "Quick Check: (1+15)+(3+13)+(5+11)+(7+9) = 4 × 16 = 64 ✓", beat: 3, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 1 · Figure it Out (p. 8)",
            concept: "To sum consecutive odd numbers starting from 1, count the terms (n) and compute n².",
            example: "First 8 odd numbers → 8² = 64.",
          },
          beats: [
            beat("Let us solve NCERT Worked Example 1 calmly together: Find the sum of 1 plus 3 plus 5 plus 7 plus 9 plus 11 plus 13 plus 15 without slow column addition."),
            beat("Step 1: Check two conditions. Do the odd numbers start at 1 with no gaps? Yes! Now count how many odd numbers are written: there are exactly 8 terms, so n equals 8."),
            beat("Step 2: Apply our visual square rule! The sum of the first 8 odd numbers equals 8 squared, which is 8 times 8, giving 64 immediately!"),
            beat("Let us verify by pairing ends: 1 plus 15 is 16, 3 plus 13 is 16, 5 plus 11 is 16, and 7 plus 9 is 16. Four pairs of 16 equal 64 — exact match!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c1e1-1", "n = 8 consecutive odd numbers from 1", 1000], color: "cyan" },
            { b: 2, at: 0.2, type: ["c1e1-2", "Sum = 8² = 8 × 8 = 64 ✓", 1000], color: "green" },
          ],
        },
        {
          id: "l1-ex2-tri-to-sq",
          pill: "6. Textbook Ex 2 (T + T = Square)",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Adding Two Consecutive Triangular Numbers Makes a Square!",
            marks: [
              { shape: "polygon", points: [[80, 150], [200, 150], [80, 45]], beat: 0, color: "cyan" },
              { shape: "label", x: 100, y: 132, text: "T3 = 6", beat: 0, color: "white" },
              { shape: "polygon", points: [[212, 150], [212, 35], [92, 35]], beat: 1, color: "pink" },
              { shape: "label", x: 145, y: 66, text: "T4 = 10", beat: 1, color: "white" },
              { shape: "label", x: 285, y: 72, text: "T3 + T4 = 6 + 10 = 16 = 4²", beat: 2, color: "green" },
              { shape: "label", x: 285, y: 118, text: "T4 + T5 = 10 + 15 = 25 = 5²", beat: 2, color: "yellow" },
              { shape: "label", x: 285, y: 164, text: "T5 + T6 = 15 + 21 = 36 = 6²", beat: 3, color: "cyan" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 1 · Section 1.4 Relations (p. 7)",
            concept: "Putting two consecutive triangular dot-triangles together flips one upside down to form a perfect square grid!",
            example: "6 + 10 = 16 = 4² · 10 + 15 = 25 = 5² · 15 + 21 = 36 = 6².",
          },
          beats: [
            beat("Here is another beautiful NCERT relation on page 7! Take the third triangular number, 6 dots, arranged as a lower triangle."),
            beat("Now flip the fourth triangular number, 10 dots, upside down and slide it neatly onto the top diagonal. Look what shape the two triangles lock into: a 4 by 4 square!"),
            beat("Check the arithmetic: 6 plus 10 equals 16, which is 4 squared! And the next pair, 10 plus 15, equals 25, which is 5 squared!"),
            beat("Try one more in your head: the fifth and sixth triangular numbers are 15 and 21. Add them: 15 plus 21 equals 36, which is 6 squared!"),
          ],
          cues: [
            { b: 2, at: 0.2, type: ["c1e2-1", "6 + 10 = 16 = 4²   |   10 + 15 = 25 = 5²", 1100], color: "green" },
            { b: 3, at: 0.2, type: ["c1e2-2", "15 + 21 = 36 = 6²", 1000], color: "yellow" },
          ],
        },
        {
          id: "l1-shape-patterns",
          pill: "7. Patterns in Shapes",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT 1.5–1.6: Regular Polygons & Complete Graphs",
            marks: [
              { shape: "polygon", points: [[90, 46], [135, 120], [45, 120]], beat: 0, color: "yellow" },
              { shape: "label", x: 54, y: 146, text: "3 sides", beat: 0, color: "yellow" },
              { shape: "rect", x: 185, y: 50, width: 70, height: 70, beat: 0, color: "green" },
              { shape: "label", x: 192, y: 146, text: "4 sides", beat: 0, color: "green" },
              { shape: "polygon", points: [[350, 46], [392, 76], [376, 120], [324, 120], [308, 76]], beat: 1, color: "cyan" },
              { shape: "label", x: 320, y: 146, text: "5 sides", beat: 1, color: "cyan" },
              { shape: "circle", x: 505, y: 55, r: 5, beat: 2, color: "pink" },
              { shape: "circle", x: 585, y: 55, r: 5, beat: 2, color: "pink" },
              { shape: "circle", x: 585, y: 120, r: 5, beat: 2, color: "pink" },
              { shape: "circle", x: 505, y: 120, r: 5, beat: 2, color: "pink" },
              { shape: "line", x: 505, y: 55, x2: 585, y2: 55, beat: 2, color: "pink" },
              { shape: "line", x: 585, y: 55, x2: 585, y2: 120, beat: 2, color: "pink" },
              { shape: "line", x: 585, y: 120, x2: 505, y2: 120, beat: 2, color: "pink" },
              { shape: "line", x: 505, y: 120, x2: 505, y2: 55, beat: 2, color: "pink" },
              { shape: "line", x: 505, y: 55, x2: 585, y2: 120, beat: 2, color: "yellow" },
              { shape: "line", x: 585, y: 55, x2: 505, y2: 120, beat: 2, color: "yellow" },
              { shape: "label", x: 470, y: 146, text: "K4 = 6 lines (T3!)", beat: 2, color: "pink" },
              { shape: "label", x: 70, y: 190, text: "Complete Graph lines: K2=1, K3=3, K4=6, K5=10 (Triangular!)", beat: 3, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 1 · Sections 1.5–1.6 (pp. 9–12)",
            concept: "Shape sequences link directly back to number sequences! Regular polygons count 3, 4, 5, 6 sides; Complete Graphs (connecting every pair of dots) have 1, 3, 6, 10, 15 lines — Triangular numbers!",
            example: "K4 (4 dots) has 4 sides + 2 diagonals = 6 lines; K5 (5 dots) has 10 lines.",
          },
          beats: [
            beat("Sections 1.5 and 1.6 of your NCERT book show how shape patterns connect right back to number sequences! Start with regular polygons: triangle has 3 equal sides, square has 4 equal sides."),
            beat("Next comes the regular pentagon with 5 sides, then hexagon with 6 sides, heptagon with 7, and octagon with 8 — the counting sequence starting at 3!"),
            beat("Now look at the Complete Graph K4 on the right: draw 4 dots and connect EVERY pair of dots. You get 4 outer edges plus 2 diagonals, making 6 lines!"),
            beat("Count lines as you add dots: K2 has 1 line, K3 has 3 lines, K4 has 6 lines, and K5 has 10 lines — the exact Triangular number sequence reappearing in geometry!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c1s7-1", "Regular Polygons: 3, 4, 5, 6, 7, 8 sides", 1100], color: "cyan" },
            { b: 3, at: 0.2, type: ["c1s7-2", "Complete Graphs K2..K5 → 1, 3, 6, 10 lines (Triangular!)", 1200], color: "green" },
          ],
        },
        {
          id: "l1-lab",
          pill: "8. Interactive Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done exploring Level 1 Pattern Rules?",
          labType: "concept-explorer",
          labTitle: "Patterns in Mathematics · Square & Sequence Lab",
          labParams: { defaultA: 5, defaultB: 5 },
          beats: [
            beat("Time to experiment! Set both sliders to the same number to build square numbers like 5 times 5 equals 25, or 7 times 7 equals 49."),
            beat("Notice how changing both sliders by plus 1 jumps from 25 to 36 — an increase of 11, which is the next odd number! Click Done whenever you are ready to continue."),
          ],
          cues: [{ b: 0, at: 0.1, type: ["c1l1-h", "Interactive Lab: Build Squares & Spot Odd Jumps", 900], color: "pink" }],
        },
      ],
      "2": [
        {
          id: "l2-updown",
          pill: "1. Mountain Sums",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Up-and-Down Sums Always Equal Peak²",
            marks: [
              { shape: "label", x: 55, y: 45, text: "1 + 2 + 1  =  4  =  2²", beat: 0, color: "green" },
              { shape: "label", x: 55, y: 88, text: "1 + 2 + 3 + 2 + 1  =  9  =  3²", beat: 1, color: "yellow" },
              { shape: "label", x: 55, y: 132, text: "1 + 2 + 3 + 4 + 5 + 4 + 3 + 2 + 1  =  25  =  5²", beat: 2, color: "cyan" },
              { shape: "label", x: 55, y: 178, text: "Why? Left (T4 = 10) + Right (T5 = 15) = 25 = 5²!", beat: 3, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 1 · Adding Up and Down (p. 7)",
            concept: "Adding up from 1 to a peak n and back down to 1 always equals n² because it is the sum of two consecutive triangular numbers.",
            example: "Peak = 10 → 1+2+…+10+…+1 = 10² = 100.",
          },
          beats: [
            beat("Welcome to Level 2! Look at mountain sums that climb from 1 up to a peak and walk back down: 1 plus 2 plus 1 equals 4, which is 2 squared."),
            beat("Climb to peak 3: 1 plus 2 plus 3 plus 2 plus 1 equals 9, which is 3 squared!"),
            beat("Climb to peak 5: the sum immediately equals 5 squared, which is 25 — and if you climbed all the way to peak 100 and back down, the answer would be 10,000!"),
            beat("Why does this always work? Split the mountain into two halves: 1+2+3+4 is T4 (10), and 5+4+3+2+1 is T5 (15). Together 10 plus 15 equals 25!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c1l2-1", "Peak = 3 → 3² = 9   |   Peak = 5 → 5² = 25", 1100], color: "yellow" },
            { b: 3, at: 0.2, type: ["c1l2-2", "Peak = 10 → 10² = 100  (T9 + T10)", 1100], color: "green" },
          ],
        },
        {
          id: "l2-hexagonal-powers",
          pill: "2. Hexagonal & Powers of 2, 3",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Hexagonal Numbers (1, 7, 19, 37) & Powers of 2 and 3",
            marks: [
              { shape: "label", x: 34, y: 40, text: "Hexagonal:   1,  7 (+6),  19 (+12),  37 (+18) ...", beat: 0, color: "yellow" },
              { shape: "label", x: 34, y: 84, text: "Magic Sum:   1=1³,  1+7=8=2³,  1+7+19=27=3³!", beat: 1, color: "green" },
              { shape: "label", x: 34, y: 130, text: "Powers of 2: 1, 2, 4, 8, 16, 32, 64 (×2 each)", beat: 2, color: "cyan" },
              { shape: "label", x: 34, y: 174, text: "Powers of 3: 1, 3, 9, 27, 81, 243 (×3 each)", beat: 3, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 1 · Hexagonal Numbers & Powers (pp. 3, 8–9)",
            concept: "Adding consecutive hexagonal numbers (1, 7, 19, 37 …) produces CUBE numbers (1, 8, 27, 64 …)! Powers of 2 double each step; Powers of 3 triple each step.",
            example: "1 + 7 + 19 + 37 = 64 = 4³ · 1 + 2 + 4 + 8 + 16 = 31 = 32 − 1.",
          },
          beats: [
            beat("Look at one of the coolest discoveries in NCERT Chapter 1: Hexagonal numbers — 1, 7, 19, 37 — grow by adding 6, then 12, then 18 dots around a centre dot like a honeycomb!"),
            beat("Watch what happens when you add hexagonal numbers together: 1 is 1 cubed, 1 plus 7 is 8 (2 cubed), and 1 plus 7 plus 19 is 27 (3 cubed)!"),
            beat("Now compare multiplicative sequences: Powers of 2 double each step — 1, 2, 4, 8, 16, 32, 64 — and adding 1+2+4+8+16 gives 31, always 1 less than the next power of 2!"),
            beat("Similarly, Powers of 3 triple every step: 1, 3, 9, 27, 81, 243, and 729. Always check ratios when numbers grow fast!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c1l2-h1", "Hexagonal Sums → Cubes: 1+7+19+37 = 64 = 4³", 1200], color: "green" },
            { b: 2, at: 0.2, type: ["c1l2-h2", "Powers of 2: 1+2+4+8+16 = 32 − 1 = 31", 1100], color: "cyan" },
          ],
        },
        {
          id: "l2-traps",
          pill: "3. Common Exam Traps",
          kind: "chalkboard",
          visual: {
            kind: "compare-table",
            title: "Pattern Mistakes vs Smart Checks",
            pairs: [
              ["Guessing rule from only 2 numbers (1, 2...)", "Always test at least 3–4 terms!"],
              ["Using n² on odd sum not starting at 1 (3+5+7)", "Subtract missing terms: (1+3+5+7) − 1 = 15"],
              ["Confusing Squares (n²) with Cubes (n³)", "3² = 3×3 = 9  vs  3³ = 3×3×3 = 27"],
            ],
          },
          textbookBox: {
            ref: "Exam Trap Check · Ch. 1",
            concept: "Verify rules across 3+ terms, and remember that n² for odd sums only starts from 1.",
          },
          beats: [
            beat("Watch out for three classic exam traps! First, never guess a sequence from only 1 and 2 — it could be counting (1, 2, 3), powers of 2 (1, 2, 4), or Virahanka (1, 2, 3, 5)!"),
            beat("Second, if an odd sum starts at 3 — like 3 plus 5 plus 7 — do NOT write 3 squared! Pretend 1 is included (4 squared equals 16), then subtract the missing 1 to get 15."),
            beat("Third, never confuse squares with cubes: 3 squared is 9, while 3 cubed is 3 times 3 times 3, which is 27!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c1l2-t1", "3 + 5 + 7 = (1 + 3 + 5 + 7) − 1 = 16 − 1 = 15", 1200], color: "yellow" },
            { b: 2, at: 0.2, type: ["c1l2-t2", "3² = 9   ≠   3³ = 27", 1000], color: "red" },
          ],
        },
        {
          id: "l2-lab",
          pill: "4. Level 2 Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done with Level 2 Patterns? Move to Summary!",
          labType: "concept-explorer",
          labTitle: "Level 2 · Squares, Cubes & Multipliers Lab",
          labParams: { defaultA: 8, defaultB: 8 },
          beats: [
            beat("Test larger square patterns in this Level 2 Lab — try 8×8, 9×9, and 10×10 and check the odd jump between each consecutive square."),
            beat("Click Done whenever you are ready for the Chapter 1 Summary and Practice!"),
          ],
          cues: [{ b: 0, at: 0.1, type: ["c1l2-l", "Level 2 Lab: Explore Consecutive Squares", 900], color: "cyan" }],
        },
        {
          id: "l2-summary",
          pill: "5. Chapter Summary",
          kind: "chalkboard",
          visual: {
            kind: "concept-map",
            title: "Chapter 1 Complete Recap",
            items: ["Table 1 Sequences", "Odd Sums = n²", "T(n)+T(n+1) = Square", "Shapes ↔ Numbers"],
          },
          textbookBox: {
            ref: "NCERT Ch. 1 · Final Recap",
            concept: "Number patterns and shape patterns are two sides of the same mathematical coin!",
          },
          beats: [
            beat("Wonderful work! Let us wrap up Chapter 1 calmly: we mastered counting, odd, even, square, cube, triangular, hexagonal, Virahanka, and power sequences."),
            beat("Remember the visual proofs: odd numbers wrap into squares, two neighbouring triangles lock into a square, and hexagonal sums build cubes!"),
            beat("You are now ready to ace the Practice sheet, Worksheet, and Chapter 1 Test!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["c1sum-1", "Completed: Ch. 1 Patterns in Mathematics", 1000], color: "green" },
            { b: 2, at: 0.2, type: ["c1sum-2", "Ready for Practice, Worksheet & Test!", 1000], color: "yellow" },
          ],
        },
      ],
    },
  },

  // =========================================================================
  // CHAPTER 2: LINES AND ANGLES (NCERT Ganita Prakash pp. 13–54)
  // Covers: Point/Segment/Ray/Line, Angles & 3-Letter Naming (Vertex in Middle),
  // Comparing Angles, Paper-Folding 90°/45°/135° & Perpendiculars,
  // Types (Zero, Acute, Right, Obtuse, Straight, Reflex, Complete),
  // Clock Angles, Measuring & Drawing with Protractor, Straight-Line Reasoning
  // =========================================================================
  {
    id: "cbse-6-maths-lines-and-angles",
    chapter: "lines-and-angles",
    title: "Lines and Angles",
    textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 2 Lines and Angles (pp. 13–54)",
    levels: {
      "1": [
        {
          id: "l1-point-line-ray",
          pill: "1. Point, Segment, Ray, Line",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "The 4 Building Blocks of Geometry",
            marks: [
              { shape: "circle", x: 85, y: 58, r: 6, beat: 0, color: "yellow" },
              { shape: "label", x: 58, y: 94, text: "Point P", beat: 0, color: "yellow" },
              { shape: "line", x: 185, y: 58, x2: 335, y2: 58, beat: 1, color: "green" },
              { shape: "circle", x: 185, y: 58, r: 5, beat: 1, color: "green" },
              { shape: "circle", x: 335, y: 58, r: 5, beat: 1, color: "green" },
              { shape: "label", x: 195, y: 94, text: "Segment AB (2 ends)", beat: 1, color: "green" },
              { shape: "line", x: 435, y: 58, x2: 615, y2: 58, beat: 2, color: "cyan" },
              { shape: "circle", x: 435, y: 58, r: 5, beat: 2, color: "cyan" },
              { shape: "label", x: 445, y: 94, text: "Ray AB → (1 end)", beat: 2, color: "cyan" },
              { shape: "line", x: 155, y: 155, x2: 565, y2: 155, beat: 3, color: "pink" },
              { shape: "label", x: 225, y: 188, text: "← Line AB (endless both ways) →", beat: 3, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 2 · Sections 2.1–2.4 (pp. 13–17)",
            concept: "Point = exact location (no length). Line segment = shortest path between 2 fixed endpoints. Ray = starts at 1 point, extends endlessly one way. Line = extends endlessly both ways.",
            example: "Torchlight beam = Ray · Edge of a ruler = Line segment.",
          },
          beats: [
            beat("Welcome to Chapter 2: Lines and Angles! Geometry begins with a Point — like a sharp pencil tip dot P marking an exact location with zero size."),
            beat("Connect two points A and B by the shortest straight path and you get Line Segment AB. It has 2 fixed endpoints and a measurable length."),
            beat("Now imagine a sunbeam or torch beam starting at A and passing through B forever in one direction: that is Ray AB, with 1 starting point! Note that Ray AB and Ray BA are DIFFERENT rays."),
            beat("Finally, extend both ends forever in opposite directions and you get Line AB — it has no endpoints and infinite length!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c2s1-1", "Segment AB: 2 endpoints (fixed length)", 1000], color: "green" },
            { b: 2, at: 0.2, type: ["c2s1-2", "Ray AB ≠ Ray BA (order shows start point!)", 1100], color: "cyan" },
            { b: 3, at: 0.2, type: ["c2s1-3", "Line AB: 0 endpoints (infinite both ways)", 1000], color: "pink" },
          ],
        },
        {
          id: "l1-naming-angles",
          pill: "2. Angles & Naming ∠ABC",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Golden Naming Rule: Vertex Letter ALWAYS in the Middle!",
            marks: [
              { shape: "line", x: 140, y: 148, x2: 340, y2: 148, beat: 0, color: "cyan" },
              { shape: "line", x: 140, y: 148, x2: 270, y2: 46, beat: 0, color: "yellow" },
              { shape: "circle", x: 140, y: 148, r: 7, beat: 1, color: "pink" },
              { shape: "label", x: 112, y: 162, text: "B (Vertex)", beat: 1, color: "pink" },
              { shape: "label", x: 275, y: 44, text: "A (Arm BA)", beat: 1, color: "yellow" },
              { shape: "label", x: 348, y: 154, text: "C (Arm BC)", beat: 1, color: "cyan" },
              { shape: "label", x: 430, y: 78, text: "Correct: ∠ABC or ∠CBA", beat: 2, color: "green" },
              { shape: "label", x: 430, y: 122, text: "Wrong:   ∠BAC or ∠ACB", beat: 3, color: "pink" },
              { shape: "label", x: 430, y: 164, text: "Vertex B stays in MIDDLE!", beat: 3, color: "yellow" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 2 · Section 2.5 Angles (pp. 19–22)",
            concept: "An angle is formed when two rays (arms) start from a common point called the vertex. When naming an angle with 3 letters, the vertex letter MUST be in the middle.",
            example: "Arms BA and BC meeting at B form ∠ABC or ∠CBA.",
          },
          tip: "Circle the corner (vertex) letter first — it ALWAYS sits in the middle of the 3-letter name!",
          beats: [
            beat("When two rays meet at a shared starting point, they form an angle — like the open jaws of scissors or the corner of a door!"),
            beat("Here, ray BA and ray BC meet at corner B. We call B the vertex, and rays BA and BC the two arms of the angle."),
            beat("To name this angle with three letters, place the vertex B right in the middle: angle ABC, or backwards as angle CBA. Both refer to the exact same angle!"),
            beat("Never write angle BAC or angle ACB for this corner — putting the wrong letter in the middle points to a completely different vertex!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c2s2-1", "Vertex = B  ·  Arms = Ray BA and Ray BC", 1100], color: "pink" },
            { b: 2, at: 0.2, type: ["c2s2-2", "Valid names: ∠ABC or ∠CBA (Vertex B in middle!)", 1200], color: "green" },
          ],
        },
        {
          id: "l1-angle-types",
          pill: "3. Classifying All Angles",
          kind: "chalkboard",
          visual: { kind: "geometry-angles", title: "Zero (0°), Acute, Right (90°), Obtuse, Straight (180°), Reflex" },
          textbookBox: {
            ref: "NCERT Ch. 2 · Sections 2.8–2.10 (pp. 27–38)",
            concept: "Zero = 0° · Acute: 0° to 90° · Right = 90° · Obtuse: 90° to 180° · Straight = 180° · Reflex: 180° to 360° · Complete = 360°.",
            example: "45° (Acute), 90° (Right), 135° (Obtuse), 180° (Straight), 240° (Reflex).",
          },
          beats: [
            beat("Angles are measured in degrees, where one full spin all the way around a circle equals 360 degrees. Half a turn is a Straight Angle of 180 degrees."),
            beat("Half of a straight angle is a perfect square corner — a Right Angle of 90 degrees, like the corner of your maths textbook!"),
            beat("Any angle smaller than 90 degrees (like 35° or 60°) is called Acute — sharp and narrow. Any angle between 90° and 180° (like 120° or 150°) is called Obtuse — wide and open."),
            beat("And what if an angle opens even wider than a straight line, between 180° and 360°? That is called a Reflex Angle!"),
          ],
          cues: [
            { b: 0, at: 0.2, type: ["c2s3-1", "Full Turn = 360°  ·  Straight = 180°  ·  Right = 90°", 1200], color: "yellow" },
            { b: 2, at: 0.2, type: ["c2s3-2", "Acute < 90°  ·  90° < Obtuse < 180°", 1100], color: "green" },
            { b: 3, at: 0.2, type: ["c2s3-3", "180° < Reflex < 360°", 1000], color: "pink" },
          ],
        },
        {
          id: "l1-paper-folding",
          pill: "4. Paper Folding & ⊥ Lines",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Fold Paper to Make 90°, 45°, 135° & Perpendicular Lines (⊥)",
            marks: [
              { shape: "rect", x: 55, y: 40, width: 140, height: 110, beat: 0, color: "cyan" },
              { shape: "line", x: 125, y: 40, x2: 125, y2: 150, beat: 0, color: "yellow" },
              { shape: "line", x: 55, y: 95, x2: 195, y2: 95, beat: 1, color: "green" },
              { shape: "rect", x: 125, y: 80, width: 15, height: 15, beat: 1, color: "pink" },
              { shape: "label", x: 58, y: 176, text: "2 folds → 90° (⊥)", beat: 1, color: "green" },
              { shape: "line", x: 315, y: 145, x2: 475, y2: 145, beat: 2, color: "cyan" },
              { shape: "line", x: 315, y: 145, x2: 315, y2: 42, beat: 2, color: "yellow" },
              { shape: "line", x: 315, y: 145, x2: 415, y2: 45, beat: 2, color: "pink" },
              { shape: "label", x: 365, y: 132, text: "45°", beat: 2, color: "pink" },
              { shape: "label", x: 325, y: 78, text: "45°", beat: 2, color: "yellow" },
              { shape: "label", x: 515, y: 78, text: "Half of 90° = 45°", beat: 2, color: "pink" },
              { shape: "label", x: 515, y: 124, text: "90° + 45° = 135°", beat: 3, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 2 · Paper Folding & Perpendicular Lines (pp. 27–31)",
            concept: "Two lines meeting at an exact 90° right angle are Perpendicular (AB ⊥ CD). Folding a 90° corner in half creates 45°; combining 90° + 45° makes 135°!",
            example: "Fold paper once (180° crease) → fold again → exact 90° right angle!",
          },
          beats: [
            beat("Here is NCERT's brilliant paper-folding activity! Take any sheet of paper and fold it cleanly once to make a straight 180 degree crease."),
            beat("Now fold that crease right onto itself! Unfold the paper: the two creases meet at an exact 90 degree right angle, making Perpendicular Lines (written AB ⊥ CD)!"),
            beat("Fold that 90 degree corner neatly in half once more, and you split 90 degrees into two equal 45 degree acute angles!"),
            beat("Even better: combine one 90 degree quarter with one 45 degree fold to get 90 plus 45 equals 135 degrees — an obtuse angle built without a protractor!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c2s4-1", "Perpendicular Lines (⊥) meet at exact 90°", 1100], color: "green" },
            { b: 2, at: 0.2, type: ["c2s4-2", "90° ÷ 2 = 45°   |   90° + 45° = 135°", 1100], color: "yellow" },
          ],
        },
        {
          id: "l1-ex1-clock",
          pill: "5. Textbook Ex 1 (Clocks)",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT Clock Angles: 30° Per Hour Step",
            marks: [
              { shape: "circle", x: 130, y: 102, r: 62, beat: 0, color: "cyan" },
              { shape: "line", x: 130, y: 102, x2: 130, y2: 50, beat: 0, color: "yellow" },
              { shape: "line", x: 130, y: 102, x2: 182, y2: 102, beat: 1, color: "green" },
              { shape: "label", x: 82, y: 188, text: "3:00 = 90°", beat: 1, color: "green" },
              { shape: "label", x: 248, y: 46, text: "1 hour gap = 360° ÷ 12 = 30°", beat: 0, color: "yellow" },
              { shape: "label", x: 248, y: 92, text: "At 3:00 → 3 × 30° = 90° (Right)", beat: 1, color: "green" },
              { shape: "label", x: 248, y: 136, text: "At 4:00 → 4 × 30° = 120° (Obtuse)", beat: 2, color: "pink" },
              { shape: "label", x: 248, y: 180, text: "At 6:00 → 6 × 30° = 180° (Straight)", beat: 3, color: "cyan" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 2 · Clock Angles Exercise (pp. 37–39)",
            concept: "A 12-hour clock divides 360° into 12 equal spaces, so every 1-hour gap equals 30°.",
            example: "2:00 = 60° (Acute) · 3:00 = 90° (Right) · 4:00 = 120° (Obtuse) · 6:00 = 180° (Straight).",
          },
          beats: [
            beat("Let us solve Textbook Example 1 using a wall clock! A full turn around the clock is 360 degrees split into 12 equal hours, so 1 hour gap equals 360 divided by 12, which is 30 degrees."),
            beat("At 3 o'clock, the minute hand is on 12 and the hour hand is on 3 — that is 3 gaps: 3 times 30 equals 90 degrees, a Right Angle!"),
            beat("At 4 o'clock, the hands are 4 gaps apart: 4 times 30 equals 120 degrees — an Obtuse Angle!"),
            beat("And at 6 o'clock, the hands point straight opposite across 6 gaps: 6 times 30 equals 180 degrees — a Straight Angle!"),
          ],
          cues: [
            { b: 0, at: 0.2, type: ["c2e1-1", "1 hour gap = 360° ÷ 12 = 30°", 1000], color: "yellow" },
            { b: 2, at: 0.2, type: ["c2e1-2", "3:00=90° · 4:00=120° · 6:00=180°", 1200], color: "green" },
          ],
        },
        {
          id: "l1-ex2-protractor",
          pill: "6. Textbook Ex 2 (Protractor)",
          kind: "chalkboard",
          visual: {
            kind: "flow-diagram",
            title: "Measuring & Drawing a 65° Angle With a Protractor",
            items: ["1. Centre on B & 0° on BC", "2. Mark 65° on 0° Scale", "3. Join B→A (∠ABC=65°)"],
          },
          textbookBox: {
            ref: "NCERT Ch. 2 · Measuring & Drawing Angles (pp. 40–48)",
            concept: "Place the protractor's centre mark exactly on the vertex, align its 0° baseline along one arm, and ALWAYS read from the 0° scale touching that arm.",
            example: "To draw ∠ABC = 65° opening right, use the inner scale starting from 0° on the right!",
          },
          tip: "Quick Sanity Check: Does 65° look narrower than a 90° book corner? Yes! If it looks wider, you used the wrong scale (115°)!",
          beats: [
            beat("Now let us practise using a protractor accurately! Suppose we want to draw angle ABC equal to 65 degrees opening to the right."),
            beat("Step 1: Draw a neat base ray BC with a ruler, then place the protractor's centre crosshair directly on vertex B."),
            beat("Step 2: Line up the 0 degree mark on the right side right on top of ray BC. Always start counting from ZERO on the scale touching your ray — 0, 10, 20, up to 65!"),
            beat("Step 3: Put a tiny pencil dot at 65 degrees, lift the protractor, and join vertex B to that dot with your ruler. Double-check visually: it looks sharper than 90 degrees, so it is truly 65 degrees!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c2e2-1", "Step 1: Centre on Vertex B + Align 0° on Ray BC", 1100], color: "cyan" },
            { b: 3, at: 0.2, type: ["c2e2-2", "Step 2: Mark 65° (Acute < 90°) & Join Ray BA ✓", 1200], color: "green" },
          ],
        },
        {
          id: "l1-lab",
          pill: "7. Interactive Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done exploring Level 1 Lines & Angles?",
          labType: "concept-explorer",
          labTitle: "Lines & Angles · Clock Angle Calculator (Hours × 30°)",
          labParams: { defaultA: 4, defaultB: 30 },
          beats: [
            beat("Now try the interactive lab! Keep the second slider at 30 degrees per hour and move the first slider from 1 to 6 hours to calculate clock angles."),
            beat("Check 2 hours (60° acute), 3 hours (90° right), 5 hours (150° obtuse), and 6 hours (180° straight), then click Done!"),
          ],
          cues: [{ b: 0, at: 0.1, type: ["c2l1-h", "Interactive Lab: Hours × 30° = Clock Angle", 900], color: "pink" }],
        },
      ],
      "2": [
        {
          id: "l2-straight-line",
          pill: "1. Angles on a Straight Line",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Finding Missing Angles on a Straight Line (Sum = 180°)",
            marks: [
              { shape: "line", x: 80, y: 142, x2: 630, y2: 142, beat: 0, color: "cyan" },
              { shape: "line", x: 355, y: 142, x2: 475, y2: 46, beat: 0, color: "yellow" },
              { shape: "label", x: 205, y: 112, text: "115°", beat: 1, color: "pink" },
              { shape: "label", x: 430, y: 112, text: "x = ?", beat: 1, color: "green" },
              { shape: "label", x: 165, y: 184, text: "115° + x = 180°  →  x = 180° − 115° = 65° ✓", beat: 2, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 2 · Level 2 Angle Reasoning (pp. 49–53)",
            concept: "Adjacent angles standing on a straight line always add up to 180°.",
            example: "If one angle is 115°, the neighbour is 180° − 115° = 65°.",
          },
          beats: [
            beat("Welcome to Level 2! You can find missing angles by pure reasoning — without even touching a protractor! Look at two angles standing together on a straight line."),
            beat("The left angle measures 115 degrees, and the right angle x completes the straight line."),
            beat("Because a straight line always totals 180 degrees, subtract: 180 minus 115 equals 65 degrees! Quick check: 115 plus 65 equals 180!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c2l2-1", "115° + x = 180° (Straight line)", 1000], color: "yellow" },
            { b: 2, at: 0.2, type: ["c2l2-2", "x = 180° − 115° = 65° ✓", 1000], color: "green" },
          ],
        },
        {
          id: "l2-reflex-full",
          pill: "2. Reflex & Full-Turn Puzzles",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Inner Angle + Reflex Angle = 360° (Full Circle!)",
            marks: [
              { shape: "circle", x: 205, y: 105, r: 66, beat: 0, color: "pink" },
              { shape: "line", x: 205, y: 105, x2: 271, y2: 105, beat: 0, color: "cyan" },
              { shape: "line", x: 205, y: 105, x2: 245, y2: 52, beat: 0, color: "yellow" },
              { shape: "label", x: 222, y: 92, text: "55°", beat: 1, color: "yellow" },
              { shape: "label", x: 325, y: 74, text: "Inner Acute Angle = 55°", beat: 1, color: "yellow" },
              { shape: "label", x: 325, y: 118, text: "Outer Reflex Angle = 360° − 55°", beat: 2, color: "pink" },
              { shape: "label", x: 325, y: 162, text: "Reflex Angle = 305° ✓", beat: 2, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 2 · Reflex Angles & Full Turns (pp. 44–51)",
            concept: "An angle and its outer reflex angle always complete a full 360° turn: Reflex = 360° − Inner Angle.",
            example: "Inner = 55° → Reflex = 360° − 55° = 305°.",
          },
          beats: [
            beat("How do we measure a Reflex Angle when a standard protractor only goes up to 180 degrees? Use the full-circle trick!"),
            beat("First measure the smaller inner angle between the two rays — here it is 55 degrees."),
            beat("Since the inner angle and outer reflex angle together complete one full 360 degree circle, subtract 55 from 360 to get 305 degrees!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c2l2-r1", "Reflex Angle = 360° − Inner Angle", 1000], color: "yellow" },
            { b: 2, at: 0.2, type: ["c2l2-r2", "360° − 55° = 305° (Reflex!)", 1000], color: "green" },
          ],
        },
        {
          id: "l2-traps",
          pill: "3. Common Exam Traps",
          kind: "chalkboard",
          visual: {
            kind: "compare-table",
            title: "Lines & Angles Traps vs Right Rule",
            pairs: [
              ["Longer arms mean a bigger angle", "Only the opening (turn) matters!"],
              ["Writing vertex letter first (∠BAC)", "Vertex letter MUST sit in the middle (∠ABC)"],
              ["Saying Ray AB = Ray BA", "Rays have a fixed start point: AB ≠ BA"],
            ],
          },
          textbookBox: {
            ref: "Exam Trap Check · Ch. 2",
            concept: "Extending angle arms never changes degrees; vertex always sits in the middle; rays are directional.",
          },
          beats: [
            beat("Let us bust the three biggest exam traps in Lines and Angles! First, making the arms of an angle longer NEVER increases its degrees — only widening the turn does."),
            beat("Second, always put the vertex letter in the middle when writing a 3-letter angle name."),
            beat("Third, while Line Segment AB equals BA, Ray AB is NOT equal to Ray BA because they start at different points and shoot in opposite directions!"),
          ],
          cues: [
            { b: 0, at: 0.2, type: ["c2l2-t1", "Longer rays ≠ bigger angle!", 1000], color: "red" },
            { b: 2, at: 0.2, type: ["c2l2-t2", "Segment AB = BA  |  Ray AB ≠ Ray BA", 1100], color: "green" },
          ],
        },
        {
          id: "l2-lab",
          pill: "4. Level 2 Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done with Level 2 Angles? Move to Summary!",
          labType: "concept-explorer",
          labTitle: "Level 2 · Clock & Reflex Angle Sandbox",
          labParams: { defaultA: 7, defaultB: 30 },
          beats: [
            beat("In this Level 2 lab, multiply 7 hours by 30 degrees to get 210 degrees — a reflex angle! Subtract from 360 to find the smaller angle (150 degrees)."),
            beat("Explore 8, 9, and 10 hours as well, then click Done to move to your Chapter 2 Summary!"),
          ],
          cues: [{ b: 0, at: 0.1, type: ["c2l2-l", "Level 2 Lab: Reflex Clock Angles (> 180°)", 900], color: "cyan" }],
        },
        {
          id: "l2-summary",
          pill: "5. Chapter Summary",
          kind: "chalkboard",
          visual: {
            kind: "concept-map",
            title: "Chapter 2 Complete Recap",
            items: ["Point·Seg·Ray·Line", "∠ABC (Vertex Mid)", "0°·90°·180°·360°", "Protractor & ⊥"],
          },
          textbookBox: {
            ref: "NCERT Ch. 2 · Final Recap",
            concept: "Every polygon and construction in geometry is built from points, rays, lines, and angles!",
          },
          beats: [
            beat("Fantastic effort! You now know all four geometry building blocks — point, line segment, ray, and line — and why Ray AB differs from Ray BA."),
            beat("You can name angles with the vertex in the middle, fold exact 90°, 45°, and 135° angles, classify acute/right/obtuse/straight/reflex angles, and read a protractor accurately."),
            beat("You are ready to crush Practice, Worksheet, and the Chapter 2 Test!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["c2sum-1", "Completed: Ch. 2 Lines and Angles", 1000], color: "green" },
            { b: 2, at: 0.2, type: ["c2sum-2", "Ready for Practice, Worksheet & Test!", 1000], color: "yellow" },
          ],
        },
      ],
    },
  },
];

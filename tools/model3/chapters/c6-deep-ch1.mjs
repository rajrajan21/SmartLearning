// tools/model3/chapters/c6-deep-ch1.mjs
// Full Textbook-Depth Sub-Chapter Module — NCERT Class 6 Ganita Prakash
// Chapter 1: Patterns in Mathematics (ALL Sections 1.1 through 1.5, pp. 1–12)
// Strictly validated against ChalkVisual.tsx (720x210, green|yellow|cyan|pink|white, polygon [[x,y]], flow<=3, compare<=34ch)

import { beat } from "./c6-part1-ch1-ch2.mjs";

export const CH1_DEEP = {
  id: "cbse-6-maths-patterns-in-mathematics",
  chapter: "patterns-in-mathematics",
  title: "Patterns in Mathematics",
  textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 1 Patterns in Mathematics (Sections 1.1–1.5)",
  levels: {
    "1": [
      // -------------------------------------------------------------------
      // 1.1 WHAT IS MATHEMATICS?
      // -------------------------------------------------------------------
      {
        id: "l1-sec-1-1-what-is-math",
        section: "1.1",
        sectionTitle: "1.1 What is Mathematics?",
        pill: "1. 1.1 What Is Maths?",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 1.1: Mathematics = Discovering Patterns & Explaining WHY!",
          marks: [
            { shape: "circle", x: 105, y: 80, r: 44, beat: 0, color: "cyan" },
            { shape: "circle", x: 105, y: 80, r: 16, beat: 0, color: "yellow" },
            { shape: "label", x: 42, y: 148, text: "Planet Orbits", beat: 0, color: "cyan" },
            { shape: "rect", x: 255, y: 42, width: 175, height: 78, beat: 1, color: "green" },
            { shape: "label", x: 272, y: 74, text: "1, 2, 3, 5, 8, 13", beat: 1, color: "green" },
            { shape: "label", x: 274, y: 102, text: "Petals & DNA", beat: 1, color: "yellow" },
            { shape: "label", x: 272, y: 148, text: "Nature & Health", beat: 1, color: "green" },
            { shape: "polygon", points: [[575, 38], [635, 120], [515, 120]], beat: 2, color: "pink" },
            { shape: "label", x: 510, y: 148, text: "Bridges & Tech", beat: 2, color: "pink" },
            { shape: "label", x: 96, y: 192, text: "Two Jobs of Maths: 1) Spot the pattern  2) Prove WHY it works!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 1 · Section 1.1 What is Mathematics? (pp. 1–2)",
          concept: "Mathematics is both a science and a creative art: it searches for patterns in numbers, shapes, and nature — and uncovers the logical reasons WHY those patterns always hold.",
          example: "Patterns in planetary motion led to satellites and ISRO rockets; genome patterns help cure diseases.",
        },
        tip: "Never stop at spotting a pattern — always ask the deeper question: WHY does it happen?",
        beats: [
          beat("Hello everyone, and welcome to Chapter 1 of Ganita Prakash: Patterns in Mathematics! Look up at the night sky — planets follow smooth, repeating orbits, and understanding those mathematical patterns made satellites and space rockets possible."),
          beat("Patterns appear all through living nature too: in sunflower seed spirals, flower petals, and even human DNA, where doctors study genome patterns to understand and cure diseases."),
          beat("In our daily lives, bridges stand firm, trains run on schedules, and phones transmit voices because engineers rely on dependable mathematical patterns."),
          beat("So remember the two jobs of every mathematician: first, spot the hidden pattern, and second, explain clearly WHY that pattern always works!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["c1-11-1", "Mathematics = Searching for patterns + Explaining WHY", 1100], color: "yellow" },
          { b: 3, at: 0.2, type: ["c1-11-2", "Step 1: Observe the rule  ·  Step 2: Prove why it holds", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 1.2 PATTERNS IN NUMBERS (TABLE 1 · ADDITIVE & TRIANGULAR)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-1-2-table1-a",
        section: "1.2",
        sectionTitle: "1.2 Patterns in Numbers (Additive)",
        pill: "2. 1.2 Table 1 (Part A)",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 1.2 Table 1: Counting, Odd, Even & Triangular Sequences",
          marks: [
            { shape: "label", x: 30, y: 36, text: "All 1s:      1,  1,  1,  1,  1,  1 ... (jump +0)", beat: 0, color: "white" },
            { shape: "label", x: 30, y: 74, text: "Counting:    1,  2,  3,  4,  5,  6 ... (jump +1)", beat: 0, color: "cyan" },
            { shape: "label", x: 30, y: 112, text: "Odd:         1,  3,  5,  7,  9, 11 ... (jump +2)", beat: 1, color: "yellow" },
            { shape: "label", x: 30, y: 150, text: "Even:        2,  4,  6,  8, 10, 12 ... (jump +2)", beat: 2, color: "green" },
            { shape: "label", x: 30, y: 188, text: "Triangular:  1,  3,  6, 10, 15, 21 ... (+2,+3,+4,+5,+6)", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 1 · Section 1.2 Table 1 (p. 3)",
          concept: "Number theory studies whole-number sequences! Some sequences grow by a CONSTANT jump (Counting +1, Odd +2, Even +2), while Triangular numbers grow by INCREASING jumps (+2, +3, +4, +5 …).",
          example: "Next Triangular after 21: 21 + 7 = 28, then 28 + 8 = 36.",
        },
        tip: "Write the jump (difference) between neighbouring numbers first — it reveals the hidden rule fast!",
        beats: [
          beat("Let us unpack NCERT Table 1 on page 3 carefully! The simplest sequence is All 1s (1, 1, 1…), where nothing changes. Counting numbers (1, 2, 3, 4, 5…) jump forward by plus 1 every step."),
          beat("Odd numbers — 1, 3, 5, 7, 9, 11 — start at 1 and jump steadily by plus 2. Every odd number leaves a remainder of 1 when divided by 2."),
          beat("Even numbers — 2, 4, 6, 8, 10, 12 — start at 2 and also jump by plus 2! Every even number divides cleanly by 2."),
          beat("Now check Triangular numbers: 1, 3, 6, 10, 15, 21! Look at the jumps: +2, +3, +4, +5, +6! So the next term after 21 is 21 plus 7 equals 28!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c1-12a-1", "Constant jump: Counting (+1), Odd (+2), Even (+2)", 1100], color: "yellow" },
          { b: 3, at: 0.2, type: ["c1-12a-2", "Triangular jumps (+2,+3,+4,+5,+6) → Next: 21 + 7 = 28", 1200], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 1.2 PATTERNS IN NUMBERS (TABLE 1 · SQUARES, CUBES, VIRAHANKA, POWERS)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-1-2-table1-b",
        section: "1.2",
        sectionTitle: "1.2 Squares, Cubes, Virahanka & Powers",
        pill: "3. 1.2 Table 1 (Part B)",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 1.2 Table 1: Fast-Growing & Recursive Sequences",
          marks: [
            { shape: "label", x: 28, y: 36, text: "Squares (n²):  1,  4,  9, 16, 25, 36, 49 ...", beat: 0, color: "green" },
            { shape: "label", x: 28, y: 74, text: "Cubes (n³):    1,  8, 27, 64, 125, 216 ...", beat: 1, color: "pink" },
            { shape: "label", x: 28, y: 112, text: "Virahanka:     1,  2,  3,  5,  8, 13, 21, 34 ...", beat: 2, color: "yellow" },
            { shape: "label", x: 28, y: 150, text: "Powers of 2:   1,  2,  4,  8, 16, 32, 64 (×2)", beat: 3, color: "cyan" },
            { shape: "label", x: 28, y: 188, text: "Powers of 3:   1,  3,  9, 27, 81, 243 (×3)", beat: 3, color: "white" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 1 · Section 1.2 Table 1 (p. 3)",
          concept: "Squares multiply n×n; Cubes multiply n×n×n; Virahanka adds the previous TWO terms (discovered in India ~700 CE in Sanskrit poetry rhythms!); Powers of 2 double (×2) and Powers of 3 triple (×3).",
          example: "Next Virahanka after 21, 34 is 21 + 34 = 55 · Next Power of 2 after 64 is 128.",
        },
        beats: [
          beat("Now explore the second half of Table 1! Square numbers multiply each counting number by itself: 1² = 1, 2² = 4, 3² = 9, 4² = 16, 5² = 25, 6² = 36, 7² = 49."),
          beat("Cube numbers multiply a number by itself THREE times: 1³ = 1, 2³ = 8, 3³ = 27, 4³ = 64, 5³ = 125, and 6³ = 216!"),
          beat("Meet India's own Virahanka sequence (studied around 700 CE for rhythmic beats in Sanskrit poetry): 1, 2, 3, 5, 8, 13, 21, 34 — every term is the sum of the two terms right before it!"),
          beat("Finally, Powers of 2 double every step (1, 2, 4, 8, 16, 32, 64, 128…), while Powers of 3 triple every step (1, 3, 9, 27, 81, 243…)!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c1-12b-1", "Squares = n × n  |  Cubes = n × n × n (5³ = 125)", 1100], color: "pink" },
          { b: 2, at: 0.2, type: ["c1-12b-2", "Virahanka: 13 + 21 = 34 → 21 + 34 = 55", 1100], color: "yellow" },
          { b: 3, at: 0.2, type: ["c1-12b-3", "Powers of 2 (×2): ...64, 128 | Powers of 3 (×3): ...81, 243", 1200], color: "cyan" },
        ],
      },

      // -------------------------------------------------------------------
      // 1.3 VISUALISING NUMBER SEQUENCES
      // -------------------------------------------------------------------
      {
        id: "l1-sec-1-3-visualising",
        section: "1.3",
        sectionTitle: "1.3 Visualising Number Sequences",
        pill: "4. 1.3 Visualising Dots",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 1.3: Why Triangular, Square & Cube Numbers Have Shape Names!",
          marks: [
            { shape: "circle", x: 92, y: 54, r: 8, beat: 0, color: "cyan" },
            { shape: "circle", x: 76, y: 82, r: 8, beat: 0, color: "cyan" },
            { shape: "circle", x: 108, y: 82, r: 8, beat: 0, color: "cyan" },
            { shape: "circle", x: 60, y: 110, r: 8, beat: 0, color: "cyan" },
            { shape: "circle", x: 92, y: 110, r: 8, beat: 0, color: "cyan" },
            { shape: "circle", x: 124, y: 110, r: 8, beat: 0, color: "cyan" },
            { shape: "label", x: 52, y: 150, text: "T3 = 6 dots", beat: 0, color: "cyan" },
            { shape: "rect", x: 245, y: 42, width: 96, height: 96, beat: 1, color: "green" },
            { shape: "line", x: 277, y: 42, x2: 277, y2: 138, beat: 1, color: "green" },
            { shape: "line", x: 309, y: 42, x2: 309, y2: 138, beat: 1, color: "green" },
            { shape: "line", x: 245, y: 74, x2: 341, y2: 74, beat: 1, color: "green" },
            { shape: "line", x: 245, y: 106, x2: 341, y2: 106, beat: 1, color: "green" },
            { shape: "label", x: 242, y: 162, text: "3×3 = 9 (Square)", beat: 1, color: "green" },
            { shape: "rect", x: 465, y: 58, width: 76, height: 76, beat: 2, color: "pink" },
            { shape: "polygon", points: [[465, 58], [495, 34], [571, 34], [541, 58]], beat: 2, color: "pink" },
            { shape: "polygon", points: [[541, 58], [571, 34], [571, 110], [541, 134]], beat: 2, color: "pink" },
            { shape: "label", x: 455, y: 162, text: "2×2×2 = 8 (Cube)", beat: 2, color: "pink" },
            { shape: "label", x: 115, y: 196, text: "Pictures turn abstract numbers into instant understanding!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 1 · Section 1.3 Visualising Number Sequences (pp. 4–5)",
          concept: "Drawing dot triangles, 2D square grids, and 3D unit-cube blocks makes hidden number properties immediately visible!",
          example: "T3 = 1+2+3 = 6 dots · 3² = 3×3 grid = 9 tiles · 2³ = 2×2×2 block = 8 mini-cubes.",
        },
        beats: [
          beat("In Section 1.3, NCERT shows why pictures are a mathematician's superpower! Stack 1 dot, then 2 dots, then 3 dots in rows: you physically SEE why 6 is called a Triangular number!"),
          beat("Arrange 9 square tiles into 3 equal rows of 3: it forms a crisp 2D square grid, showing why 1, 4, 9, 16, and 25 are called Square numbers!"),
          beat("Now step into 3D! Stack two layers of 2-by-2 unit blocks (4 on bottom + 4 on top): you build a solid 2×2×2 cube of 8 blocks — showing why 1, 8, 27, 64 are called Cube numbers!"),
          beat("Try NCERT's Figure it Out sketch in your notebook: the next triangular picture adds a row of 4 dots (6+4=10), and the next square picture is a 4×4 grid of 16 tiles!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["c1-13-1", "Triangular: 1 + 2 + 3 = 6  →  Next: 6 + 4 = 10", 1100], color: "cyan" },
          { b: 2, at: 0.2, type: ["c1-13-2", "2D Square: 3×3 = 9  |  3D Cube: 2×2×2 = 8, 3×3×3 = 27", 1200], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 1.4 RELATIONS AMONG NUMBER SEQUENCES: ODD NUMBERS -> SQUARES
      // -------------------------------------------------------------------
      {
        id: "l1-sec-1-4-odd-to-squares",
        section: "1.4",
        sectionTitle: "1.4 Odd Numbers Build Squares",
        pill: "5. 1.4 Odd → Squares",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 1.4 Visual Proof: L-Shaped Odd Layers Always Build n²!",
          marks: [
            { shape: "rect", x: 52, y: 80, width: 36, height: 36, beat: 0, color: "yellow" },
            { shape: "label", x: 46, y: 144, text: "1 = 1²", beat: 0, color: "yellow" },
            { shape: "rect", x: 170, y: 44, width: 72, height: 72, beat: 1, color: "green" },
            { shape: "rect", x: 170, y: 80, width: 36, height: 36, beat: 1, color: "yellow" },
            { shape: "label", x: 155, y: 144, text: "1 + 3 = 4 = 2²", beat: 1, color: "green" },
            { shape: "rect", x: 340, y: 24, width: 108, height: 108, beat: 2, color: "cyan" },
            { shape: "rect", x: 340, y: 60, width: 72, height: 72, beat: 2, color: "green" },
            { shape: "rect", x: 340, y: 96, width: 36, height: 36, beat: 2, color: "yellow" },
            { shape: "label", x: 320, y: 158, text: "1 + 3 + 5 = 9 = 3²", beat: 2, color: "cyan" },
            { shape: "label", x: 492, y: 78, text: "First n odd nums = n²", beat: 3, color: "pink" },
            { shape: "label", x: 492, y: 116, text: "1+3+5+7 = 16 = 4²", beat: 3, color: "yellow" },
            { shape: "label", x: 492, y: 154, text: "First 100 odds = 10,000!", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 1 · Section 1.4 Relations Among Sequences (pp. 6–7)",
          concept: "Adding consecutive odd numbers starting from 1 ALWAYS produces a perfect square: 1 + 3 + 5 + … (n terms) = n², because each new odd number wraps neatly as an L-shaped border!",
          example: "NCERT p. 6: Sum of the first 100 odd numbers = 100 × 100 = 10,000!",
        },
        beats: [
          beat("Why does adding consecutive odd numbers always produce a square number? Let us prove it visually! Start with 1 yellow tile: a 1 by 1 square."),
          beat("Wrap 3 green tiles around its top and right sides like a neat L-border: instantly you build a 2 by 2 square of 4 tiles (1 + 3 = 4)!"),
          beat("Wrap the next odd number, 5 cyan tiles, around the outside of the 2×2 square: zero gaps, zero leftovers — an exact 3 by 3 square of 9 tiles!"),
          beat("Now answer NCERT page 6's big challenge in 2 seconds: what is the sum of the first 100 odd numbers? Simply 100 squared = 10,000!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c1-14a-1", "1+3 = 2²=4  ·  1+3+5 = 3²=9  ·  1+3+5+7 = 4²=16", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["c1-14a-2", "First 100 odd numbers = 100² = 10,000 ✓", 1100], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 1.4 WORKED FIGURE IT OUT (ODD SUMS + CONSECUTIVE TRIANGULARS)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-1-4-worked-ex",
        section: "1.4",
        sectionTitle: "1.4 Figure it Out Worked Examples",
        pill: "6. 1.4 Figure it Out",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "NCERT Figure it Out (p. 7–8): Odd Sums & Triangular Pairs",
          items: ["8 odd nums → 8² = 64", "T3 + T4: 6+10 = 16=4²", "T5 + T6: 15+21=36=6²"],
        },
        textbookBox: {
          ref: "NCERT Ch. 1 · Figure it Out (pp. 7–8)",
          concept: "Two square-making shortcuts: (1) Sum of first n odd numbers = n². (2) Sum of two consecutive triangular numbers T(n−1) + T(n) = n²!",
          example: "1+3+5+7+9+11+13+15 = 8² = 64 · 6 + 10 = 16 = 4² · 15 + 21 = 36 = 6².",
        },
        beats: [
          beat("Let us solve three official NCERT Figure it Out questions step by step using our square-building shortcuts!"),
          beat("Step 1: Find 1 + 3 + 5 + 7 + 9 + 11 + 13 + 15. Since these are 8 consecutive odd numbers starting at 1, their sum equals 8 squared = 64!"),
          beat("Step 2: Flip triangle T4 (10 dots) upside down onto T3 (6 dots) — together they lock into a 4 by 4 square: 6 plus 10 equals 16 equals 4 squared!"),
          beat("Step 3: Test the next bigger pair: T5 is 15 and T6 is 21. Add them cleanly: 15 plus 21 equals 36, which is 6 squared! Every consecutive pair of triangular numbers builds a perfect square!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c1-14ex-1", "1+3+5+7+9+11+13+15 → 8 terms → 8² = 64 ✓", 1100], color: "green" },
          { b: 3, at: 0.2, type: ["c1-14ex-2", "T(n−1) + T(n) = n² → 15 + 21 = 36 = 6² ✓", 1100], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 1.4 ADDING UP AND DOWN (MOUNTAIN SUMS)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-1-4-mountain-sums",
        section: "1.4",
        sectionTitle: "1.4 Adding Up and Down (Mountain Sums)",
        pill: "7. 1.4 Mountain Sums",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 1.4 (p. 7): Climb Up to Peak n & Back Down → Always n²!",
          marks: [
            { shape: "label", x: 46, y: 40, text: "1 + 2 + 1  =  4  =  2²", beat: 0, color: "green" },
            { shape: "label", x: 46, y: 82, text: "1 + 2 + 3 + 2 + 1  =  9  =  3²", beat: 1, color: "yellow" },
            { shape: "label", x: 46, y: 124, text: "1 + 2 + 3 + 4 + 5 + 4 + 3 + 2 + 1  =  25  =  5²", beat: 2, color: "cyan" },
            { shape: "label", x: 46, y: 168, text: "Proof: (1+2+3+4) + (5+4+3+2+1) = T4 + T5 = 10 + 15 = 25!", beat: 3, color: "pink" },
            { shape: "label", x: 46, y: 198, text: "NCERT Challenge: Peak 100 → 1+2+...+100+...+1 = 10,000 ✓", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 1 · Adding Up and Down (p. 7)",
          concept: "A 'mountain sum' climbing from 1 up to a peak n and walking back down to 1 ALWAYS equals n² — because the climbing side and descending side are two consecutive triangular numbers!",
          example: "1 + 2 + … + 99 + 100 + 99 + … + 2 + 1 = 100² = 10,000!",
        },
        beats: [
          beat("Look at NCERT's Adding Up and Down pattern on page 7! Start simple: 1 plus 2 plus 1 climbs to peak 2 and totals 4 — which is 2 squared!"),
          beat("Climb to peak 3 and walk back down: 1 plus 2 plus 3 plus 2 plus 1 equals 9 — which is 3 squared!"),
          beat("Climb to peak 5 and walk back down: without adding nine numbers, we immediately know the answer is 5 squared, which is 25!"),
          beat("Why does this always work? Split it into two halves: 1+2+3+4 is T4 (10), and 5+4+3+2+1 is T5 (15), giving 10 + 15 = 25! So peak 100 immediately totals 100² = 10,000!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c1-14m-1", "Mountain Sum with Peak n = n² (Peak 5 → 25)", 1100], color: "cyan" },
          { b: 3, at: 0.2, type: ["c1-14m-2", "Peak 100 → 100² = 10,000 (T99 + T100) ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 1 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l1-lab-patterns",
        section: "1.4",
        sectionTitle: "1.4 Level 1 Interactive Pattern Lab",
        pill: "8. Level 1 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done exploring Level 1 Number Patterns? Move to Level 2 (Hexagonal, Powers & Shapes)!",
        labType: "concept-explorer",
        labTitle: "Patterns in Mathematics · Square & Odd-Jump Lab",
        labParams: { defaultA: 5, defaultB: 5 },
        beats: [
          beat("Explore square numbers in this Level 1 Lab! Set both sliders equal (4×4 = 16, 5×5 = 25, 6×6 = 36) and check the jump between neighbouring squares (9, 11, 13 — consecutive odd numbers!)."),
          beat("Click Done whenever you are ready to unlock Level 2: Hexagonal Cubes, Polygons, Complete Graphs & the Koch Snowflake!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["c1-l1-lab", "Interactive Lab: Build Squares & Verify Odd Jumps!", 900], color: "pink" }],
      },
    ],

    "2": [
      // -------------------------------------------------------------------
      // 1.4 HEXAGONAL NUMBERS -> CUBES & POWERS OF 2 SUMS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-1-4-hex-powers",
        section: "1.4",
        sectionTitle: "1.4 Hexagonal Numbers → Cubes & Powers of 2",
        pill: "1. 1.4 Hexagonal & Powers",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 1.4 (pp. 8–9): Hexagonal Sums → Cubes & Powers of 2 Trick!",
          marks: [
            { shape: "label", x: 30, y: 36, text: "Hexagonal:   1,   7 (+6),   19 (+12),   37 (+18) ...", beat: 0, color: "yellow" },
            { shape: "label", x: 30, y: 78, text: "Sum → Cubes: 1=1³,  1+7=8=2³,  1+7+19=27=3³,  +37=64=4³!", beat: 1, color: "green" },
            { shape: "label", x: 30, y: 124, text: "6 × Triangular + 1 = Hexagonal:  6(1)+1=7,  6(3)+1=19!", beat: 2, color: "pink" },
            { shape: "label", x: 30, y: 170, text: "Powers of 2 Sum: 1+2+4+8+16 = 31 (= 32 − 1 always!)", beat: 3, color: "cyan" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 1 · Hexagonal Numbers & Powers of 2 (pp. 8–9)",
          concept: "Hexagonal numbers (1, 7, 19, 37 …) add up to CUBES (1, 8, 27, 64 …)! Also: (6 × Triangular) + 1 = Hexagonal, and adding Powers of 2 from 1 always equals (Next Power of 2) − 1!",
          example: "1 + 7 + 19 + 37 = 64 = 4³ · 1 + 2 + 4 + 8 + 16 + 32 = 64 − 1 = 63.",
        },
        beats: [
          beat("Welcome to Level 2! Look at Hexagonal numbers from NCERT page 8: wrap 6 dots around 1 centre dot to get 7, then 12 more around that to get 19, then 18 more to get 37!"),
          beat("Now watch this astonishing discovery when you ADD hexagonal numbers: 1 is 1 cubed, 1+7 is 8 (2 cubed), 1+7+19 is 27 (3 cubed), and +37 gives 64 (4 cubed)!"),
          beat("Notice another hidden NCERT link: multiply any Triangular number by 6 and add 1 — 6×1+1 = 7, 6×3+1 = 19, 6×6+1 = 37 — you land right on the Hexagonal numbers!"),
          beat("And check Powers of 2: add 1 + 2 + 4 + 8 + 16 to get 31 — ALWAYS 1 less than the next power of 2 (32)! Add 1 more and you get 32!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c1-14h-1", "Hexagonal Sums → Cubes: 1 + 7 + 19 + 37 = 64 = 4³ ✓", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["c1-14h-2", "1 + 2 + 4 + 8 + 16 + 32 = 64 − 1 = 63 ✓", 1100], color: "cyan" },
        ],
      },

      // -------------------------------------------------------------------
      // 1.5 PATTERNS IN SHAPES: REGULAR POLYGONS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-1-5-polygons",
        section: "1.5",
        sectionTitle: "1.5 Patterns in Shapes (Regular Polygons)",
        pill: "2. 1.5 Regular Polygons",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 1.5 (p. 9): Regular Polygons → Counting Sequence 3, 4, 5, 6, 7, 8!",
          marks: [
            { shape: "polygon", points: [[95, 42], [145, 130], [45, 130]], beat: 0, color: "yellow" },
            { shape: "label", x: 54, y: 158, text: "Triangle (3)", beat: 0, color: "yellow" },
            { shape: "rect", x: 195, y: 48, width: 82, height: 82, beat: 0, color: "green" },
            { shape: "label", x: 196, y: 158, text: "Square (4)", beat: 0, color: "green" },
            { shape: "polygon", points: [[375, 42], [422, 76], [404, 130], [346, 130], [328, 76]], beat: 1, color: "cyan" },
            { shape: "label", x: 325, y: 158, text: "Pentagon (5)", beat: 1, color: "cyan" },
            { shape: "polygon", points: [[540, 44], [592, 44], [618, 88], [592, 132], [540, 132], [514, 88]], beat: 2, color: "pink" },
            { shape: "label", x: 518, y: 158, text: "Hexagon (6)", beat: 2, color: "pink" },
            { shape: "label", x: 105, y: 196, text: "Next: Heptagon (7), Octagon (8), Nonagon (9), Decagon (10)!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 1 · Section 1.5 Patterns in Shapes (p. 9)",
          concept: "A Regular Polygon has ALL sides equal and ALL angles equal. Its side-count sequence (3, 4, 5, 6, 7, 8, 9, 10 …) is the counting sequence starting at 3!",
          example: "Triangle (3), Square (4), Pentagon (5), Hexagon (6), Heptagon (7), Octagon (8).",
        },
        beats: [
          beat("In Section 1.5, NCERT reveals how shape sequences mirror number sequences! Start with Regular Polygons — closed shapes whose sides are all equal and angles are all equal: Triangle (3 sides) and Square (4 sides)."),
          beat("Add one more equal side to build a Regular Pentagon with 5 equal sides and 5 equal corners!"),
          beat("Add another side for a Regular Hexagon (6 sides — the exact shape of a bee's honeycomb cell!)."),
          beat("Continue the counting pattern: Heptagon (7), Octagon (8 — like a stop sign!), Nonagon (9), and Decagon (10). As sides grow huge, a regular polygon looks closer and closer to a smooth circle!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c1-15p-1", "Regular Polygon = All sides EQUAL + All angles EQUAL", 1100], color: "cyan" },
          { b: 3, at: 0.2, type: ["c1-15p-2", "Sides: 3, 4, 5, 6, 7 (Hept), 8 (Oct), 9 (Non), 10 (Dec)", 1200], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 1.5 COMPLETE GRAPHS (K2 TO K6) & HANDSHAKES
      // -------------------------------------------------------------------
      {
        id: "l2-sec-1-5-complete-graphs",
        section: "1.5",
        sectionTitle: "1.5 Complete Graphs (K2–K6)",
        pill: "3. 1.5 Complete Graphs",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 1.5 (pp. 10–11): Connect EVERY Pair of Dots → Triangular Numbers!",
          marks: [
            { shape: "circle", x: 75, y: 92, r: 6, beat: 0, color: "yellow" },
            { shape: "circle", x: 155, y: 92, r: 6, beat: 0, color: "yellow" },
            { shape: "line", x: 75, y: 92, x2: 155, y2: 92, beat: 0, color: "yellow" },
            { shape: "label", x: 74, y: 144, text: "K2 = 1 line", beat: 0, color: "yellow" },
            { shape: "polygon", points: [[260, 44], [312, 126], [208, 126]], beat: 1, color: "green" },
            { shape: "label", x: 214, y: 152, text: "K3 = 3 lines", beat: 1, color: "green" },
            { shape: "rect", x: 375, y: 48, width: 84, height: 78, beat: 2, color: "cyan" },
            { shape: "line", x: 375, y: 48, x2: 459, y2: 126, beat: 2, color: "pink" },
            { shape: "line", x: 459, y: 48, x2: 375, y2: 126, beat: 2, color: "pink" },
            { shape: "label", x: 368, y: 152, text: "K4 = 6 lines", beat: 2, color: "cyan" },
            { shape: "label", x: 505, y: 74, text: "K5 = 10 lines", beat: 3, color: "pink" },
            { shape: "label", x: 505, y: 112, text: "K6 = 15 lines!", beat: 3, color: "green" },
            { shape: "label", x: 74, y: 192, text: "1, 3, 6, 10, 15 = Triangular Numbers (same as Handshakes!)", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 1 · Complete Graphs K2–K6 (pp. 10–11)",
          concept: "A Complete Graph (Kn) connects EVERY pair of n vertices with a line segment. Its line counts (1, 3, 6, 10, 15 …) are the Triangular numbers! Adding the nth dot adds (n − 1) new lines.",
          example: "K4 = 4 sides + 2 diagonals = 6 lines · K5 = 6 + 4 = 10 · K6 = 10 + 5 = 15!",
        },
        beats: [
          beat("Look at NCERT's Complete Graphs on page 10! Place 2 dots (K2) and connect every pair: you draw 1 line."),
          beat("Place 3 dots (K3) and connect every pair: you draw a triangle with 3 lines!"),
          beat("Place 4 dots (K4): connect all 4 outer sides PLUS 2 crossing diagonals — that gives 4 plus 2 equals 6 lines!"),
          beat("Add a 5th dot (K5) and connect it to the 4 existing dots: 6 + 4 = 10 lines! Add a 6th dot (K6): 10 + 5 = 15 lines — the EXACT Triangular numbers, and the exact number of handshakes among 6 friends!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c1-15k-1", "K2=1 · K3=3 · K4=6 · K5=10 · K6=15", 1100], color: "cyan" },
          { b: 3, at: 0.2, type: ["c1-15k-2", "Each new dot connects to all previous dots → Triangular!", 1200], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 1.5 STACKED SQUARES, STACKED TRIANGLES & KOCH SNOWFLAKE
      // -------------------------------------------------------------------
      {
        id: "l2-sec-1-5-stacked-snowflake",
        section: "1.5",
        sectionTitle: "1.5 Stacked Shapes & Koch Snowflake",
        pill: "4. 1.5 Stacked & Snowflake",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT pp. 10–12: Stacked Triangles (n²) & Koch Snowflake (3 × 4ⁿ)!",
          marks: [
            { shape: "polygon", points: [[135, 36], [215, 152], [55, 152]], beat: 0, color: "green" },
            { shape: "line", x: 108, y: 75, x2: 162, y2: 75, beat: 0, color: "yellow" },
            { shape: "line", x: 82, y: 114, x2: 188, y2: 114, beat: 0, color: "yellow" },
            { shape: "line", x: 108, y: 75, x2: 135, y2: 114, beat: 1, color: "cyan" },
            { shape: "line", x: 162, y: 75, x2: 135, y2: 114, beat: 1, color: "cyan" },
            { shape: "label", x: 48, y: 182, text: "Rows: 1+3+5 = 9 = 3²!", beat: 1, color: "green" },
            { shape: "label", x: 270, y: 50, text: "Stacked Squares:   1,  4,  9, 16  (n²)", beat: 0, color: "cyan" },
            { shape: "label", x: 270, y: 92, text: "Stacked Triangles: 1,  4,  9, 16  (ALSO n²!)", beat: 1, color: "green" },
            { shape: "label", x: 270, y: 138, text: "Koch Snowflake (each side splits into 4!):", beat: 2, color: "pink" },
            { shape: "label", x: 270, y: 178, text: "3  →  12  →  48  →  192  (×4 each step!)", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 1 · Stacked Shapes & Koch Snowflake (pp. 10–12)",
          concept: "Stacked Squares AND Stacked Triangles BOTH give Square numbers (1, 4, 9, 16 …)! In the Koch Snowflake, every straight line segment gets replaced by a 4-segment bump, multiplying total sides by 4 each step: 3, 12, 48, 192 …!",
          example: "Koch Snowflake Step 4 = 48 × 4 = 192 segments.",
        },
        beats: [
          beat("Look at NCERT's Stacked Squares and Stacked Triangles on page 10! Obviously 1×1, 2×2, 3×3 stacked squares count 1, 4, 9, 16."),
          beat("Surprise: Stacked Triangles ALSO give 1, 4, 9, 16! Look at the green triangle on the left: Row 1 has 1 triangle, Row 2 has 3 triangles, and Row 3 has 5 triangles — 1 + 3 + 5 = 9 = 3 squared!"),
          beat("Now meet NCERT's star fractal on pages 11–12: the Koch Snowflake! Start with a 3-sided triangle, then replace the middle third of EVERY side with a pointy triangular bump — turning 1 line into 4 shorter segments!"),
          beat("Count the sides as you repeat: Step 1 has 3 sides; Step 2 has 3×4 = 12 sides; Step 3 has 12×4 = 48 sides; Step 4 has 48×4 = 192 sides — multiplying by 4 every single step!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c1-15s-1", "Stacked Triangles: 1, 1+3=4, 1+3+5=9, 1+3+5+7=16 (n²!)", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["c1-15s-2", "Koch Snowflake sides: 3 → 12 → 48 → 192 (×4 each!)", 1200], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 1.5 WORKED FIGURE IT OUT (HANDSHAKES, KOCH & SKIPPED ODD SUM)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-1-5-figure-it-out",
        section: "1.5",
        sectionTitle: "1.5 Worked Figure it Out Challenges",
        pill: "5. 1.5 Figure it Out",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "NCERT Ch. 1 Challenge Problems Solved Step by Step",
          items: ["6 Friends → K6 = 15", "Koch Step 4: 48×4=192", "3+5+7+9 = 5²−1 = 24"],
        },
        textbookBox: {
          ref: "NCERT Ch. 1 · Figure it Out Review (pp. 8, 11–12)",
          concept: "Connect word problems back to their underlying sequence: handshakes → Complete Graph (Triangular); Koch bumps → ×4; odd sums missing 1 → subtract 1 from n²!",
          example: "3 + 5 + 7 + 9 = (1 + 3 + 5 + 7 + 9) − 1 = 25 − 1 = 24.",
        },
        beats: [
          beat("Let us solve three high-value NCERT Chapter 1 challenge questions together calmly!"),
          beat("Problem 1: Six students meet and EVERY pair shakes hands once. That is Complete Graph K6: 1 + 2 + 3 + 4 + 5 = 15 handshakes in total!"),
          beat("Problem 2: How many line segments form the 4th stage of the Koch Snowflake? Multiply by 4 three times from 3: 3 → 12 → 48 → 192 segments!"),
          beat("Problem 3: Find 3 + 5 + 7 + 9 using our square rule! Since 1 is missing at the start, include 1 to get 5 odd numbers (5² = 25), then subtract the missing 1: 25 minus 1 equals 24!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c1-15ex-1", "6 friends handshakes = K6 = 1+2+3+4+5 = 15 ✓", 1100], color: "cyan" },
          { b: 3, at: 0.2, type: ["c1-15ex-2", "3+5+7+9 = 5² − 1 = 25 − 1 = 24 ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 1.5 COMMON EXAM TRAPS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-1-5-traps",
        section: "1.5",
        sectionTitle: "1.5 Common Exam Traps",
        pill: "6. 1.5 Exam Traps",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Chapter 1 Exam Traps vs Smart Rule",
          pairs: [
            ["Guessing rule from only 2 terms", "Always verify across 3–4 terms!"],
            ["Using n² when odd sum skips 1", "Add 1, square, then subtract 1!"],
            ["Confusing Squares n² & Cubes n³", "3² = 9   vs   3³ = 3×3×3 = 27!"],
          ],
        },
        textbookBox: {
          ref: "Exam Trap Check · Ch. 1 (Sections 1.1–1.5)",
          concept: "Always verify a pattern on 3+ terms, check whether an odd sum starts at 1, and distinguish n² from n³!",
        },
        beats: [
          beat("Watch out for three classic Chapter 1 exam traps! First, NEVER guess a pattern from just 1 and 2 — check at least 3 or 4 terms to separate Counting, Powers of 2, and Virahanka!"),
          beat("Second, the n squared shortcut for odd sums ONLY works starting at 1 — if 1 is missing, include it, square, and subtract 1 at the end."),
          beat("Third, never mix up squares and cubes: 4 squared is 16, whereas 4 cubed is 4×4×4 = 64!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["c1-trap-1", "Check ≥ 3 terms: (1,2,3) vs (1,2,4) vs (1,2,3,5)", 1200], color: "yellow" },
          { b: 2, at: 0.2, type: ["c1-trap-2", "4² = 16  ≠  4³ = 64  ·  5² = 25  ≠  5³ = 125 ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 2 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l2-lab-patterns",
        section: "1.5",
        sectionTitle: "1.5 Level 2 Interactive Pattern Lab",
        pill: "7. Level 2 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done with Chapter 1 (Sections 1.1–1.5)? Ready for Practice & Chapter Test!",
        labType: "concept-explorer",
        labTitle: "Level 2 · Powers, Squares & Shape Growth Lab",
        labParams: { defaultA: 8, defaultB: 8 },
        beats: [
          beat("Test bigger squares and multiplicative patterns in this Level 2 sandbox — check 8×8 = 64 (= 4³ as well — both a square AND a cube!) and 12×4 = 48 (Koch Snowflake stage 3!)."),
          beat("Click Done whenever you are ready to tackle the full Chapter 1 Practice, Worksheet, and Chapter Test!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["c1-l2-lab", "Level 2 Lab: 64 = 8² = 4³ (Both Square & Cube!)", 900], color: "cyan" }],
      },
    ],
  },
};
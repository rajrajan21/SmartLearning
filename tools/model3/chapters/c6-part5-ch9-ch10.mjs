// tools/model3/chapters/c6-part5-ch9-ch10.mjs
// Audited & upgraded 100% NCERT Ganita Prakash Class 6 — Chapters 9 & 10
// Strictly matches ChalkVisual.tsx (720x210, marks colors: green|yellow|cyan|pink|white, polygon [[x,y]], flow<=3, compare<=34ch)

import { beat } from "./c6-part1-ch1-ch2.mjs";

export const PART5_CHAPTERS = [
  // =========================================================================
  // CHAPTER 9: SYMMETRY (NCERT Ganita Prakash pp. 217–240)
  // Covers: Line (Reflection) Symmetry, Inkblot & Paper-Punch Puzzles,
  // Grid Reflection (Equal Distance from Mirror), Rotational Symmetry (Order &
  // Angle = 360°/Order), Both vs Only-Line vs Only-Rotational, Rectangle
  // Diagonal vs Rhombus Trap, Radial Rangoli & Divisor-of-360° Test
  // =========================================================================
  {
    id: "cbse-6-maths-symmetry",
    chapter: "symmetry",
    title: "Symmetry",
    textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 9 Symmetry (pp. 217–240)",
    levels: {
      "1": [
        {
          id: "l1-line-symmetry",
          pill: "1. Line Symmetry",
          kind: "chalkboard",
          visual: { kind: "shapes-gallery", title: "Lines of Symmetry (Exact Mirror Folds)" },
          textbookBox: {
            ref: "NCERT Ch. 9 · Section 9.1 Line of Symmetry (pp. 217–220)",
            concept: "A line of symmetry folds a shape into two EXACT matching mirror halves. Rectangle = 2, Equilateral Triangle = 3, Square = 4, Regular Hexagon = 6, Circle = infinitely many!",
            example: "Letters A, M, T, U, V, W have 1 vertical line; H, I, O, X have 2 lines!",
          },
          tip: "Imagine folding along the line — if every single corner overlaps cleanly, it is a true line of symmetry!",
          beats: [
            beat("Hello everyone, and welcome to Chapter 9: Symmetry! A figure has Line Symmetry when a fold line splits it into two exact mirror halves that overlap edge for edge."),
            beat("Count carefully across classic shapes: an equilateral triangle has 3 lines of symmetry, a non-square rectangle has 2 (vertical and horizontal), and a square has 4!"),
            beat("What about a circle? ANY diameter passing straight through the centre folds the circle into two matching halves — so a circle has infinitely many lines of symmetry!"),
            beat("Look at capital English letters too: A, M, T, U, and V have 1 vertical mirror line, while H, I, O, and X have BOTH vertical and horizontal lines!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c9s1-1", "Rectangle=2 · Eq. Triangle=3 · Square=4 · Circle=∞", 1200], color: "green" },
            { b: 3, at: 0.2, type: ["c9s1-2", "1 line: A, M, T, U, V  |  2 lines: H, I, O, X", 1100], color: "yellow" },
          ],
        },
        {
          id: "l1-inkblot-punch",
          pill: "2. Inkblot & Punch Puzzles",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT pp. 221–224: Paper Folding & Punch-Hole Mirror Patterns",
            marks: [
              { shape: "rect", x: 55, y: 36, width: 170, height: 120, beat: 0, color: "cyan" },
              { shape: "line", x: 140, y: 26, x2: 140, y2: 166, beat: 0, color: "yellow" },
              { shape: "circle", x: 105, y: 80, r: 9, beat: 1, color: "pink" },
              { shape: "circle", x: 175, y: 80, r: 9, beat: 1, color: "pink" },
              { shape: "label", x: 64, y: 184, text: "1 fold → 2 mirror holes", beat: 1, color: "yellow" },
              { shape: "rect", x: 355, y: 36, width: 170, height: 120, beat: 2, color: "green" },
              { shape: "line", x: 440, y: 26, x2: 440, y2: 166, beat: 2, color: "yellow" },
              { shape: "line", x: 345, y: 96, x2: 535, y2: 96, beat: 2, color: "yellow" },
              { shape: "circle", x: 405, y: 68, r: 8, beat: 3, color: "cyan" },
              { shape: "circle", x: 475, y: 68, r: 8, beat: 3, color: "cyan" },
              { shape: "circle", x: 405, y: 124, r: 8, beat: 3, color: "cyan" },
              { shape: "circle", x: 475, y: 124, r: 8, beat: 3, color: "cyan" },
              { shape: "label", x: 342, y: 184, text: "2 folds → 4 symmetric holes!", beat: 3, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 9 · Inkblot & Paper-Cut Punch Puzzles (pp. 221–224)",
            concept: "Every fold acts as a mirror! Punching 1 hole through 1 fold creates 2 symmetric holes; punching through 2 perpendicular folds creates 4 symmetric holes!",
            example: "Every reflected hole sits at the EXACT same distance from the crease on the opposite side!",
          },
          beats: [
            beat("NCERT's Inkblot and Paper-Punch activities show symmetry in action! Fold a sheet cleanly once along the yellow centre crease."),
            beat("Punch ONE pink hole to the left of the crease. When you unfold the paper, an identical second hole appears at the exact same distance on the right side!"),
            beat("Now fold the paper TWICE — once vertically and once horizontally — creating four stacked layers meeting at the centre!"),
            beat("Punch ONE hole in the folded corner and unfold: 4 matching holes appear symmetrically across all four quadrants!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c9s2-1", "1 fold + 1 punch → 2 mirrored holes", 1000], color: "pink" },
            { b: 3, at: 0.2, type: ["c9s2-2", "2 perpendicular folds + 1 punch → 4 symmetric holes ✓", 1100], color: "green" },
          ],
        },
        {
          id: "l1-grid-reflection",
          pill: "3. Completing Grid Shapes",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT p. 225: Reflecting Corner-by-Corner Across a Mirror Line",
            marks: [
              { shape: "line", x: 350, y: 24, x2: 350, y2: 186, beat: 0, color: "yellow" },
              { shape: "label", x: 312, y: 202, text: "Mirror Line", beat: 0, color: "yellow" },
              { shape: "polygon", points: [[350, 44], [210, 86], [260, 152], [350, 152]], beat: 1, color: "cyan" },
              { shape: "circle", x: 210, y: 86, r: 6, beat: 1, color: "pink" },
              { shape: "label", x: 140, y: 82, text: "3 steps L", beat: 1, color: "pink" },
              { shape: "circle", x: 490, y: 86, r: 6, beat: 2, color: "pink" },
              { shape: "label", x: 502, y: 82, text: "3 steps R!", beat: 2, color: "pink" },
              { shape: "polygon", points: [[350, 44], [490, 86], [440, 152], [350, 152]], beat: 3, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 9 · Completing Symmetric Figures (pp. 225–227)",
            concept: "To reflect any figure across a mirror line on a grid: measure each corner's perpendicular distance to the mirror, step the EXACT same distance across to the other side, and connect the dots!",
            example: "Point 3 units LEFT of the mirror reflects to 3 units RIGHT at the same height.",
          },
          beats: [
            beat("How do you accurately complete a half-drawn symmetric figure on squared paper? Treat the yellow crease as a flat mirror!"),
            beat("Pick one corner at a time on the left cyan half: notice the pink tip sits exactly 3 grid units to the LEFT of the mirror line."),
            beat("Count straight across at the same height: 3 grid units to the RIGHT of the mirror, and mark its twin pink dot!"),
            beat("Repeat for every corner and join the dots in order — your reflected green half matches the left half with 100% precision!"),
          ],
          cues: [
            { b: 2, at: 0.2, type: ["c9s3-1", "Rule: Same perpendicular distance on opposite side of mirror!", 1200], color: "pink" },
            { b: 3, at: 0.2, type: ["c9s3-2", "Mark mirror corners first, then connect with ruler ✓", 1100], color: "green" },
          ],
        },
        {
          id: "l1-rotational",
          pill: "4. Rotational Symmetry",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT 9.2: Spinning Around Centre → Angle = 360° ÷ Order",
            marks: [
              { shape: "rect", x: 85, y: 46, width: 100, height: 100, beat: 0, color: "green" },
              { shape: "circle", x: 135, y: 96, r: 5, beat: 0, color: "yellow" },
              { shape: "label", x: 64, y: 176, text: "Square: Order 4", beat: 0, color: "green" },
              { shape: "polygon", points: [[305, 42], [362, 146], [248, 146]], beat: 1, color: "cyan" },
              { shape: "circle", x: 305, y: 110, r: 5, beat: 1, color: "yellow" },
              { shape: "label", x: 240, y: 176, text: "Eq. △: Order 3", beat: 1, color: "cyan" },
              { shape: "label", x: 420, y: 66, text: "Angle = 360° ÷ Order", beat: 2, color: "yellow" },
              { shape: "label", x: 420, y: 112, text: "Square: 360° ÷ 4 = 90°", beat: 2, color: "green" },
              { shape: "label", x: 420, y: 156, text: "Eq. △: 360° ÷ 3 = 120°", beat: 3, color: "cyan" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 9 · Section 9.2 Rotational Symmetry (pp. 228–235)",
            concept: "A figure has rotational symmetry if spinning it around its centre by LESS than 360° makes it look identical! Order = number of matches in one full 360° turn. Smallest Angle = 360° ÷ Order.",
            example: "Square: Order 4 (90°) · Eq. Triangle: Order 3 (120°) · Regular Hexagon: Order 6 (60°).",
          },
          beats: [
            beat("Not all symmetry uses folding! Spin a ceiling fan, pinwheel, or square around its centre dot. A square matches itself 4 times during one full 360 degree turn — Order 4!"),
            beat("Spin an equilateral triangle around its centre: all three corners match cleanly 3 times per full spin — Order 3!"),
            beat("Use the clean formula on the board: Smallest Angle of Rotation equals 360 degrees divided by the Order. For a square, 360 divided by 4 equals 90 degrees!"),
            beat("For an equilateral triangle, 360 divided by 3 equals 120 degrees — and for a 6-sided regular hexagon, 360 divided by 6 equals 60 degrees!"),
          ],
          cues: [
            { b: 2, at: 0.2, type: ["c9s4-1", "Smallest Angle of Rotation = 360° ÷ Order", 1100], color: "yellow" },
            { b: 3, at: 0.2, type: ["c9s4-2", "Square 90° (4) · Triangle 120° (3) · Hexagon 60° (6)", 1200], color: "green" },
          ],
        },
        {
          id: "l1-ex1-compare-sym",
          pill: "5. Worked Ex: Line vs Rotation",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Sorting Shapes: Both · Only Line · Only Rotational!",
            marks: [
              { shape: "rect", x: 35, y: 36, width: 205, height: 148, beat: 0, color: "green" },
              { shape: "label", x: 52, y: 66, text: "BOTH Symmetries:", beat: 0, color: "green" },
              { shape: "label", x: 52, y: 104, text: "Square (4L, 4R)", beat: 0, color: "white" },
              { shape: "label", x: 52, y: 136, text: "Rectangle (2L, 2R)", beat: 0, color: "white" },
              { shape: "label", x: 52, y: 168, text: "Letter H, I, O, X", beat: 0, color: "white" },
              { shape: "rect", x: 258, y: 36, width: 205, height: 148, beat: 1, color: "yellow" },
              { shape: "label", x: 274, y: 66, text: "ONLY Line Sym:", beat: 1, color: "yellow" },
              { shape: "label", x: 274, y: 104, text: "Isosceles △ (1L)", beat: 1, color: "white" },
              { shape: "label", x: 274, y: 136, text: "Kite (1L, 0 rot)", beat: 1, color: "white" },
              { shape: "label", x: 274, y: 168, text: "Letters A, M, T, U", beat: 1, color: "white" },
              { shape: "rect", x: 481, y: 36, width: 208, height: 148, beat: 2, color: "pink" },
              { shape: "label", x: 496, y: 66, text: "ONLY Rotation:", beat: 2, color: "pink" },
              { shape: "label", x: 496, y: 104, text: "Parallelogram (2R)", beat: 2, color: "white" },
              { shape: "label", x: 496, y: 136, text: "Pinwheel (4R)", beat: 2, color: "white" },
              { shape: "label", x: 496, y: 168, text: "Letters S, N, Z (2R)", beat: 2, color: "white" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 9 · Comparing Line & Rotational Symmetry (pp. 236–238)",
            concept: "Shapes can have BOTH line & rotational symmetry, ONLY line symmetry, ONLY rotational symmetry, or NEITHER!",
            example: "Parallelogram and letters S, N, Z have 0 mirror lines yet Order 2 rotational symmetry (180°)!",
          },
          beats: [
            beat("Let us sort famous textbook shapes into three crystal-clear buckets! Bucket 1 has BOTH symmetries: Square, Rectangle, Circle, and letters H, I, O, and X."),
            beat("Bucket 2 has ONLY Line Symmetry (Order 1 — no rotational match under 360°): Isosceles triangle, a Kite, and letters A, M, T, and U!"),
            beat("Bucket 3 has ONLY Rotational Symmetry (zero mirror lines!): a Parallelogram, a spinning Pinwheel, and letters S, N, and Z all match when turned 180° upside down!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c9e1-1", "Only Line: Isosceles △, Kite, A, M, T", 1000], color: "yellow" },
            { b: 2, at: 0.2, type: ["c9e1-2", "Only Rotational: Parallelogram, Pinwheel, S, N, Z ✓", 1100], color: "pink" },
          ],
        },
        {
          id: "l1-lab",
          pill: "6. Interactive Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done exploring Level 1 Symmetry Angles?",
          labType: "concept-explorer",
          labTitle: "Symmetry · Order × Angle = 360° Explorer",
          labParams: { defaultA: 4, defaultB: 90 },
          beats: [
            beat("Verify the rotation equation in the lab! Check 4×90 = 360 (square), 3×120 = 360 (equilateral triangle), and 6×60 = 360 (hexagon)."),
            beat("Click Done whenever you are ready for Level 2's Rectangle Diagonal Trap and Radial Rangoli angles!"),
          ],
          cues: [{ b: 0, at: 0.1, type: ["c9l1-h", "Interactive Lab: Order × Smallest Angle = 360°", 900], color: "pink" }],
        },
      ],
      "2": [
        {
          id: "l2-rect-rhombus",
          pill: "1. Rectangle vs Rhombus Trap",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Why Rectangle Diagonals Miss — While Rhombus Diagonals Match!",
            marks: [
              { shape: "rect", x: 65, y: 42, width: 200, height: 112, beat: 0, color: "cyan" },
              { shape: "line", x: 65, y: 154, x2: 265, y2: 42, beat: 1, color: "pink" },
              { shape: "label", x: 52, y: 184, text: "Rectangle: Diagonal FAILS!", beat: 1, color: "pink" },
              { shape: "polygon", points: [[515, 34], [615, 98], [515, 162], [415, 98]], beat: 2, color: "green" },
              { shape: "line", x: 515, y: 34, x2: 515, y2: 162, beat: 2, color: "yellow" },
              { shape: "line", x: 415, y: 98, x2: 615, y2: 98, beat: 2, color: "yellow" },
              { shape: "label", x: 395, y: 184, text: "Rhombus: BOTH Diagonals Work ✓", beat: 3, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 9 · Level 2 Classic Geometry Trap (pp. 220, 237)",
            concept: "A non-square Rectangle has ONLY 2 lines of symmetry (horizontal & vertical — NOT diagonals!). A Rhombus has 2 lines of symmetry, and they ARE its two diagonals!",
            example: "Square combines BOTH → 2 mid-lines + 2 diagonals = 4 lines of symmetry!",
          },
          beats: [
            beat("Welcome to Level 2! Let us solve the #1 exam question that fools half of Class 6: Is a rectangle's diagonal a line of symmetry?"),
            beat("Try folding a rectangular notebook sheet along its diagonal: the corners stick out and MISS each other! Because the sides are unequal, a non-square rectangle has ONLY 2 lines of symmetry!"),
            beat("Now compare a Rhombus on the right (all 4 sides equal, slanted): fold it along EITHER diagonal and the corners land right on top of each other!"),
            beat("That is why a Square — which is BOTH a rectangle AND a rhombus — inherits all 4 lines: 2 middle lines plus 2 diagonals!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c9l2-1", "Rectangle (l ≠ b): 2 mid-lines ONLY (diagonals miss!)", 1200], color: "pink" },
            { b: 3, at: 0.2, type: ["c9l2-2", "Rhombus: 2 diagonals  |  Square: 2 mid + 2 diag = 4 ✓", 1200], color: "green" },
          ],
        },
        {
          id: "l2-radial-360",
          pill: "2. Rangoli & 360° Divisor Test",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Can a Shape Have 45° or 100° Rotational Symmetry? Check 360°!",
            marks: [
              { shape: "label", x: 38, y: 40, text: "Test: Does the angle divide 360° evenly with ZERO remainder?", beat: 0, color: "yellow" },
              { shape: "label", x: 38, y: 86, text: "5-petal Starfish / Rangoli:  360° ÷ 5 = 72°  ✓ (Valid!)", beat: 1, color: "green" },
              { shape: "label", x: 38, y: 132, text: "8-petal Lotus / Kolam:       360° ÷ 8 = 45°  ✓ (Valid!)", beat: 2, color: "cyan" },
              { shape: "label", x: 38, y: 178, text: "Can smallest angle be 100°?  360° ÷ 100° = 3.6  ✗ IMPOSSIBLE!", beat: 3, color: "pink" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 9 · Radial Symmetry & Factors of 360° (pp. 233–236)",
            concept: "Every valid smallest angle of rotational symmetry MUST be an exact factor (divisor) of 360°! So 45°, 60°, 72°, 90°, 120°, 180° work — while 50° or 100° are impossible!",
            example: "360° ÷ 72° = 5 (valid, Order 5) · 360° ÷ 100° = 3.6 (impossible!).",
          },
          beats: [
            beat("Here is a brilliant NCERT reasoning test connecting Chapter 5 (Factors) to Chapter 9 (Symmetry): which angles can be the smallest angle of rotational symmetry?"),
            beat("In nature and Kolam/Rangoli designs, a 5-petal flower or starfish matches every 360 divided by 5 equals 72 degrees — valid because 5 divides 360 evenly!"),
            beat("An 8-petal lotus matches every 360 divided by 8 equals 45 degrees — valid!"),
            beat("What if an exam asks: 'Can a shape have 100 degrees as its smallest angle of rotation?' Test 360 ÷ 100 = 3.6 — NOT a whole number! So 100 degrees is mathematically IMPOSSIBLE!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c9l2-r1", "Valid Angles = Factors of 360° (45°, 60°, 72°, 90°, 120°, 180°)", 1200], color: "green" },
            { b: 3, at: 0.2, type: ["c9l2-r2", "100° does NOT divide 360° evenly → IMPOSSIBLE!", 1100], color: "pink" },
          ],
        },
        {
          id: "l2-traps",
          pill: "3. Common Exam Traps",
          kind: "chalkboard",
          visual: {
            kind: "compare-table",
            title: "Symmetry Traps vs Right Rule",
            pairs: [
              ["Rectangle diagonal is a mirror", "Fold a sheet — corners miss! (2L)"],
              ["Saying 100° is a rotation angle", "Must divide 360° evenly (360÷100✗)"],
              ["Saying Order 1 means symmetric", "Rotational symmetry needs Order ≥ 2"],
            ],
          },
          textbookBox: {
            ref: "Exam Trap Check · Ch. 9",
            concept: "Every shape matches at 360° (Order 1), so real rotational symmetry requires Order ≥ 2 and an exact divisor of 360°!",
          },
          beats: [
            beat("Review three classic traps before your test! First, a rectangle's diagonal is NOT a symmetry line — only a square's and rhombus's diagonals are."),
            beat("Second, always check if a proposed rotation angle divides 360 evenly."),
            beat("Third, turning any random scribble a full 360 degrees brings it back to itself — so real rotational symmetry always requires matching at least TWICE (Order ≥ 2)!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c9l2-t1", "Check: 360° ÷ angle must be a whole number ≥ 2!", 1100], color: "yellow" },
            { b: 2, at: 0.2, type: ["c9l2-t2", "Order 1 (360° only) = NO rotational symmetry ✓", 1100], color: "green" },
          ],
        },
        {
          id: "l2-lab",
          pill: "4. Level 2 Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done with Level 2 Symmetry? Move to Summary!",
          labType: "concept-explorer",
          labTitle: "Level 2 · Regular Polygon Rotation Sandbox",
          labParams: { defaultA: 5, defaultB: 72 },
          beats: [
            beat("Test 5×72 = 360 (5-petal Rangoli) and 8×45 = 360 (8-petal lotus) in the sandbox!"),
            beat("Click Done whenever you are ready for the Chapter 9 Summary!"),
          ],
          cues: [{ b: 0, at: 0.1, type: ["c9l2-l", "Level 2 Lab: Factors of 360° Build Radial Symmetry!", 900], color: "cyan" }],
        },
        {
          id: "l2-summary",
          pill: "5. Chapter Summary",
          kind: "chalkboard",
          visual: {
            kind: "concept-map",
            title: "Chapter 9 Complete Recap",
            items: ["Line Mirror Folds", "Inkblot & Grid Copy", "Order & 360°÷Order", "Rect vs Rhombus"],
          },
          textbookBox: {
            ref: "NCERT Ch. 9 · Final Recap",
            concept: "Symmetry blends geometry, art, nature, and factor rules of 360°!",
          },
          beats: [
            beat("Awesome job finishing Chapter 9! You mastered line symmetry, paper-punch puzzles, exact vertex-by-vertex grid reflections, and rotational symmetry."),
            beat("You know why rectangle diagonals fail, why letters S and Z have only rotational symmetry, and how factors of 360° decide every possible radial design!"),
            beat("Try Practice, Printable Worksheet, and the Chapter 9 Test now!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["c9sum-1", "Completed: Ch. 9 Symmetry (100% NCERT)", 1000], color: "green" },
            { b: 2, at: 0.2, type: ["c9sum-2", "Ready for Practice, Worksheet & Test!", 1000], color: "yellow" },
          ],
        },
      ],
    },
  },

  // =========================================================================
  // CHAPTER 10: THE OTHER SIDE OF ZERO (NCERT Ganita Prakash pp. 241–272)
  // Covers: Bela's Building of Fun (Start + Movement = Target), Sea Level /
  // Bank Credits-Debits / Thermometers, Token Zero Pairs & Additive Inverse,
  // Number Line Ordering (−10 < −2 < 0), Same & Opposite Sign Addition,
  // Brahmagupta's Laws (628 CE), Subtracting Negatives (a − (−b) = a + b),
  // NCERT Integer Grid Puzzles
  // =========================================================================
  {
    id: "cbse-6-maths-the-other-side-of-zero",
    chapter: "the-other-side-of-zero",
    title: "The Other Side of Zero",
    textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 10 The Other Side of Zero (pp. 241–272)",
    levels: {
      "1": [
        {
          id: "l1-belas-building",
          pill: "1. Bela's Building & Negatives",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT 10.1: Bela's Building of Fun (Start + Movement = Target)",
            marks: [
              { shape: "rect", x: 115, y: 20, width: 135, height: 174, beat: 0, color: "cyan" },
              { shape: "label", x: 162, y: 46, text: "+2 (Toy)", beat: 0, color: "green" },
              { shape: "label", x: 162, y: 78, text: "+1 (Book)", beat: 0, color: "green" },
              { shape: "label", x: 136, y: 110, text: "0 (Ground)", beat: 0, color: "yellow" },
              { shape: "label", x: 162, y: 142, text: "−1 (Art)", beat: 1, color: "pink" },
              { shape: "label", x: 162, y: 174, text: "−2 (Ice)", beat: 1, color: "pink" },
              { shape: "label", x: 300, y: 66, text: "Start at +2, press −4 (down 4):", beat: 2, color: "yellow" },
              { shape: "label", x: 300, y: 112, text: "(+2) + (−4) = −2  (Basement 2!)", beat: 2, color: "pink" },
              { shape: "label", x: 300, y: 158, text: "Integers: ...−3, −2, −1, 0, +1, +2...", beat: 3, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 10 · Section 10.1 Bela's Building of Fun (pp. 242–249)",
            concept: "Numbers above zero are Positive (+1, +2 …); numbers below zero are Negative (−1, −2 …). Together with 0 they form Integers! Rule: Starting Floor + Movement = Target Floor.",
            example: "Start at +2, move −4 → (+2) + (−4) = −2.",
          },
          beats: [
            beat("Hello everyone, and welcome to Chapter 10: The Other Side of Zero! Step into Bela's Building of Fun: Ground Floor is 0, while floors above ground are +1 and +2."),
            beat("Below the ground lie basement floors: −1 for the Art studio and −2 for the Ice-cream shop! Pressing + moves UP, and pressing − moves DOWN."),
            beat("Suppose you start at Floor +2 and press −4 to ride 4 floors down: you pass +1, 0, −1, and stop at Floor −2! That gives (+2) + (−4) = −2!"),
            beat("All positive whole numbers, zero, and all negative whole numbers together form the family of Integers!"),
          ],
          cues: [
            { b: 2, at: 0.2, type: ["c10s1-1", "Start (+2) + Move (−4) = Target (−2)", 1100], color: "pink" },
            { b: 3, at: 0.2, type: ["c10s1-2", "Integers = ... −3, −2, −1, 0, +1, +2, +3 ...", 1100], color: "green" },
          ],
        },
        {
          id: "l1-real-life-negatives",
          pill: "2. Banks, Sea Level & Cold",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT 10.2: Negative Numbers Everywhere in Real Life!",
            marks: [
              { shape: "rect", x: 34, y: 34, width: 205, height: 146, beat: 0, color: "green" },
              { shape: "label", x: 54, y: 66, text: "Bank Account:", beat: 0, color: "green" },
              { shape: "label", x: 54, y: 106, text: "Credit = +₹500", beat: 0, color: "white" },
              { shape: "label", x: 54, y: 144, text: "Debit  = −₹300", beat: 0, color: "pink" },
              { shape: "rect", x: 258, y: 34, width: 205, height: 146, beat: 1, color: "cyan" },
              { shape: "label", x: 278, y: 66, text: "Sea Level (0 m):", beat: 1, color: "cyan" },
              { shape: "label", x: 278, y: 106, text: "Hill: +500 m", beat: 1, color: "white" },
              { shape: "label", x: 278, y: 144, text: "Sub:  −200 m", beat: 1, color: "pink" },
              { shape: "rect", x: 482, y: 34, width: 205, height: 146, beat: 2, color: "yellow" },
              { shape: "label", x: 500, y: 66, text: "Temperature:", beat: 2, color: "yellow" },
              { shape: "label", x: 500, y: 106, text: "Shimla: −2°C", beat: 2, color: "pink" },
              { shape: "label", x: 500, y: 144, text: "Warm +6 → +4°C", beat: 3, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 10 · Banks, Elevation & Temperature (pp. 253–258)",
            concept: "Every pair of opposite directions uses + and − around a zero reference: Bank Credits (+)/Debits (−), Above (+)/Below (−) Sea Level, and Above (+)/Below (−) 0°C freezing!",
            example: "Shimla at −2°C warms up by +6°C → (−2) + (+6) = +4°C.",
          },
          beats: [
            beat("Where do negative numbers show up outside lifts? First, in Bank Accounts! Depositing money is a Credit (+₹500), while spending money is a Debit (−₹300)."),
            beat("Second, Geographical Elevation uses Sea Level as 0 metres: a hill rises to +500 metres, while a submarine dives to −200 metres!"),
            beat("Third, Winter Thermometers use water's freezing point as 0°C! On a snowy morning in Shimla or Leh, temperature drops below zero to −2°C."),
            beat("If the afternoon sun warms Shimla up by +6°C: 2 degrees climb back to 0°C, and 4 more degrees reach +4°C!"),
          ],
          cues: [
            { b: 0, at: 0.2, type: ["c10s2-1", "Credit (+₹500) + Debit (−₹300) = +₹200 Balance", 1100], color: "green" },
            { b: 3, at: 0.2, type: ["c10s2-2", "Temperature: (−2°C) + (+6°C) = +4°C ✓", 1100], color: "yellow" },
          ],
        },
        {
          id: "l1-zero-pairs",
          pill: "3. Zero Pairs & Inverses",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT Token Model: (+1) + (−1) = 0  (Zero Pair Cancels!)",
            marks: [
              { shape: "circle", x: 115, y: 74, r: 22, beat: 0, color: "green" },
              { shape: "label", x: 106, y: 81, text: "+", beat: 0, color: "green" },
              { shape: "circle", x: 180, y: 74, r: 22, beat: 0, color: "pink" },
              { shape: "label", x: 173, y: 81, text: "−", beat: 0, color: "pink" },
              { shape: "label", x: 228, y: 81, text: "= 0   (Zero Pair!)", beat: 0, color: "yellow" },
              { shape: "label", x: 95, y: 132, text: "Additive Inverse: (+5) + (−5) = 0   (Exact opposites!)", beat: 1, color: "cyan" },
              { shape: "label", x: 95, y: 176, text: "Solve (+4) + (−7):  4 zero pairs cancel  →  −3 left! ✓", beat: 2, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 10 · Section 10.3 Token Model & Inverse (pp. 259–263)",
            concept: "One positive token (+) and one negative token (−) cancel to 0 (a Zero Pair). Every integer +a has an Additive Inverse −a so that (+a) + (−a) = 0!",
            example: "(+4) + (−7) → 4 zero pairs cancel → 3 negative tokens left → −3.",
          },
          beats: [
            beat("NCERT's Token Model makes adding integers completely visual! Place one green +1 token next to one pink −1 token — they cancel each other out to make 0, called a Zero Pair!"),
            beat("In the same way, +5 and −5 are exact opposites called Additive Inverses: (+5) + (−5) always equals 0!"),
            beat("Now solve (+4) + (−7) using tokens: pair up 4 green tokens with 4 pink tokens — all four zero pairs vanish!"),
            beat("What remains on the table? Exactly 3 pink negative tokens — so (+4) + (−7) equals −3!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c10s3-1", "Additive Inverse: (+a) + (−a) = 0", 1000], color: "cyan" },
            { b: 2, at: 0.2, type: ["c10s3-2", "(+4) + (−7) = −3  (4 zero pairs cancel!)", 1100], color: "green" },
          ],
        },
        {
          id: "l1-comparing-integers",
          pill: "4. Comparing on Number Line",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Number Line Rule: Numbers ALWAYS Increase Going RIGHT →",
            marks: [
              { shape: "line", x: 55, y: 108, x2: 665, y2: 108, beat: 0, color: "cyan" },
              { shape: "circle", x: 115, y: 108, r: 6, beat: 0, color: "pink" },
              { shape: "label", x: 98, y: 142, text: "−10", beat: 0, color: "pink" },
              { shape: "circle", x: 265, y: 108, r: 6, beat: 1, color: "pink" },
              { shape: "label", x: 252, y: 142, text: "−2", beat: 1, color: "pink" },
              { shape: "circle", x: 375, y: 108, r: 7, beat: 1, color: "yellow" },
              { shape: "label", x: 369, y: 142, text: "0", beat: 1, color: "yellow" },
              { shape: "circle", x: 485, y: 108, r: 6, beat: 2, color: "green" },
              { shape: "label", x: 472, y: 142, text: "+2", beat: 2, color: "green" },
              { shape: "circle", x: 615, y: 108, r: 6, beat: 2, color: "green" },
              { shape: "label", x: 598, y: 142, text: "+10", beat: 2, color: "green" },
              { shape: "label", x: 165, y: 54, text: "Smaller ←   (−10 < −2 < 0 < +2 < +10)   → Greater", beat: 3, color: "yellow" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 10 · Ordering Integers (pp. 250–252)",
            concept: "On a horizontal number line, any number further to the RIGHT is ALWAYS greater: −10 < −2 < 0 < +2!",
            example: "−2°C is warmer (greater) than −10°C · 0 is greater than EVERY negative number!",
          },
          beats: [
            beat("Let us place integers cleanly on one number line with 0 in the middle, negatives stretching left, and positives stretching right!"),
            beat("Compare −10 and −2: notice −2 sits far to the RIGHT of −10, closer to zero! Just like −2°C is much warmer than freezing −10°C, −2 is GREATER than −10!"),
            beat("And look at 0: zero sits to the right of EVERY negative number, so 0 > −1 > −2 > −10!"),
            beat("Remember the one unbreakable rule: moving RIGHT always makes numbers GREATER; moving LEFT always makes numbers SMALLER!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c10s4-1", "−2 > −10  (−2 is further right & warmer!)", 1100], color: "yellow" },
            { b: 3, at: 0.2, type: ["c10s4-2", "Order: −10 < −2 < 0 < +2 < +10 ✓", 1100], color: "green" },
          ],
        },
        {
          id: "l1-ex1-addition",
          pill: "5. Worked Ex 1: Adding Integers",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "Two Simple Rules: Same Signs Combine · Opposite Signs Cancel!",
            marks: [
              { shape: "label", x: 38, y: 40, text: "Case A (Same Signs):   (−3) + (−5) = −8", beat: 0, color: "pink" },
              { shape: "label", x: 38, y: 80, text: "3 negative tokens + 5 negative tokens = 8 negative tokens!", beat: 1, color: "cyan" },
              { shape: "label", x: 38, y: 132, text: "Case B (Opposite Signs):  (+6) + (−10) = −4", beat: 2, color: "yellow" },
              { shape: "label", x: 38, y: 174, text: "6 zero pairs cancel → 10 − 6 = 4 negatives left → −4 ✓", beat: 3, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 10 · Adding Integers (pp. 260–262)",
            concept: "Same signs: add the sizes and keep their shared sign. Opposite signs: subtract the smaller size from the larger size and keep the sign of the stronger group!",
            example: "(−3) + (−5) = −8 · (+6) + (−10) = −4.",
          },
          beats: [
            beat("Let us solve Worked Example 1 covering BOTH cases of integer addition! Case A: Add −3 plus −5."),
            beat("Both numbers have the SAME negative sign — 3 pink tokens joined by 5 more pink tokens give 8 pink tokens in total: −8!"),
            beat("Case B: Add +6 plus −10. Here the signs are OPPOSITE — 6 green positives meet 10 pink negatives."),
            beat("Six zero pairs cancel out, leaving 10 minus 6 equals 4 pink tokens — so (+6) + (−10) equals −4!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c10e1-1", "Same Signs: (−3) + (−5) = −8 (combine & keep sign)", 1100], color: "pink" },
            { b: 3, at: 0.2, type: ["c10e1-2", "Opposite Signs: (+6) + (−10) = −4 (cancel & keep stronger)", 1200], color: "green" },
          ],
        },
        {
          id: "l1-ex2-brahmagupta",
          pill: "6. Worked Ex 2: Brahmagupta",
          kind: "chalkboard",
          visual: {
            kind: "flow-diagram",
            title: "Brahmagupta's Rules (628 CE · Fortunes & Debts)",
            items: ["Fortune(+80)+Debt(−50)", "Cancel 50 Zero Pairs", "Net = +₹30 Fortune!"],
          },
          textbookBox: {
            ref: "NCERT Ch. 10 · Brahmagupta's Laws (p. 267)",
            concept: "In 628 CE, Indian mathematician Brahmagupta gave the world's first complete rules for zero and negative numbers, calling positives 'Fortunes' and negatives 'Debts'!",
            example: "Debt (−40) + Debt (−25) = Debt (−65) · Fortune (+80) + Debt (−50) = Fortune (+30).",
          },
          beats: [
            beat("On page 267, NCERT celebrates Brahmagupta's Brahmasphutasiddhanta from 628 CE — the very first book in world history to give complete rules for zero and negative numbers!"),
            beat("Brahmagupta called positive numbers Fortunes and negative numbers Debts! If you have a ₹80 Fortune (+80) and pay off a ₹50 Debt (−50), you are left with a +₹30 Fortune!"),
            beat("What if two Debts are combined — say −₹40 plus −₹25? Two debts always add up to a bigger debt: −₹65!"),
            beat("And what if a Fortune and an equal Debt meet — like +₹50 plus −₹50? Brahmagupta wrote: 'The sum of an equal fortune and debt is ZERO!'"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c10e2-1", "Fortune (+80) + Debt (−50) = +30 Fortune", 1100], color: "green" },
            { b: 2, at: 0.2, type: ["c10e2-2", "Debt (−40) + Debt (−25) = −65 Debt ✓", 1100], color: "yellow" },
          ],
        },
        {
          id: "l1-lab",
          pill: "7. Interactive Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done exploring Level 1 Integers?",
          labType: "concept-explorer",
          labTitle: "The Other Side of Zero · Integer Steps Lab",
          labParams: { defaultA: 4, defaultB: 2 },
          beats: [
            beat("Explore integer multiples and floor steps in the lab — imagine each jump moving up (+) or down (−) Bela's building!"),
            beat("Click Done whenever you are ready for Level 2 Subtracting Negatives and Integer Grid Puzzles!"),
          ],
          cues: [{ b: 0, at: 0.1, type: ["c10l1-h", "Interactive Lab: Integer Steps Explorer", 900], color: "pink" }],
        },
      ],
      "2": [
        {
          id: "l2-subtracting-negatives",
          pill: "1. Subtracting Negatives",
          kind: "chalkboard",
          visual: {
            kind: "flow-diagram",
            title: "Subtracting a Negative = Adding Its Opposite!",
            items: ["(+3) − (−5)", "Flip −(−5) to +5", "3 + 5 = +8 Floors!"],
          },
          textbookBox: {
            ref: "NCERT Ch. 10 · Level 2 Integer Subtraction (pp. 247–250, 262)",
            concept: "In Bela's lift, Target − Start = Movement! Climbing from −5 up to +3 takes 5 floors to 0 plus 3 more = +8 floors! Rule: a − (−b) = a + b.",
            example: "(+3) − (−5) = 3 + 5 = +8 · (−2) − (−6) = −2 + 6 = +4.",
          },
          beats: [
            beat("Welcome to Level 2! How do we compute (+3) minus (−5) cleanly without getting confused? Picture Bela's lift!"),
            beat("Remember: Target minus Start equals the Movement needed! To travel from Start Floor −5 UP to Target Floor +3, you climb 5 floors to reach 0, then 3 more floors to reach +3 — climbing +8 floors!"),
            beat("That proves the golden subtraction rule: subtracting ANY integer is the EXACT same as adding its additive inverse — so −(−5) flips cleanly to +5!"),
            beat("Test one more: (−2) minus (−6) becomes −2 plus 6, which equals +4!"),
          ],
          cues: [
            { b: 2, at: 0.2, type: ["c10l2-1", "Golden Rule: a − (−b) = a + b", 1000], color: "yellow" },
            { b: 3, at: 0.2, type: ["c10l2-2", "(+3) − (−5) = +8   |   (−2) − (−6) = +4 ✓", 1100], color: "green" },
          ],
        },
        {
          id: "l2-grid-puzzles",
          pill: "2. NCERT Integer Grid Puzzles",
          kind: "chalkboard",
          visual: {
            kind: "board-scene",
            title: "NCERT pp. 268–270: Fill the Missing Box So Every Row Sums to −4!",
            marks: [
              { shape: "rect", x: 75, y: 42, width: 105, height: 68, beat: 0, color: "green" },
              { shape: "label", x: 112, y: 84, text: "+3", beat: 0, color: "green" },
              { shape: "rect", x: 192, y: 42, width: 105, height: 68, beat: 0, color: "pink" },
              { shape: "label", x: 228, y: 84, text: "−5", beat: 0, color: "pink" },
              { shape: "rect", x: 309, y: 42, width: 105, height: 68, beat: 0, color: "yellow" },
              { shape: "label", x: 350, y: 84, text: "?", beat: 0, color: "yellow" },
              { shape: "label", x: 448, y: 84, text: "Row Sum = −4", beat: 0, color: "cyan" },
              { shape: "label", x: 75, y: 146, text: "Step 1: Add known cells → (+3) + (−5) = −2", beat: 1, color: "cyan" },
              { shape: "label", x: 75, y: 186, text: "Step 2: From −2 to −4, add −2 → Missing box = −2 ✓", beat: 2, color: "green" },
            ],
          },
          textbookBox: {
            ref: "NCERT Ch. 10 · Hollow Integer Grid Puzzles (pp. 268–270)",
            concept: "To find a missing integer in a target-sum row, first sum the known cells, then ask: 'What movement reaches the target sum?'",
            example: "Target −4, known (+3) + (−5) = −2 → Missing = (−4) − (−2) = −2!",
          },
          beats: [
            beat("Look at NCERT's fun Hollow Grid Puzzle from page 268! Three cells in a row must add up to −4. Two cells already hold +3 and −5 — find the missing third cell!"),
            beat("Step 1: Combine the two known cells first: (+3) plus (−5) cancels 3 zero pairs to give −2."),
            beat("Step 2: Ask yourself: standing at −2 on the number line, what must you add to reach −4? Move 2 steps left — so the missing cell is −2! Check: +3 + (−5) + (−2) = −4!"),
          ],
          cues: [
            { b: 1, at: 0.2, type: ["c10l2-g1", "Known sum: (+3) + (−5) = −2", 1000], color: "cyan" },
            { b: 2, at: 0.2, type: ["c10l2-g2", "Missing = (−4) − (−2) = −2  →  Check: 3 − 5 − 2 = −4 ✓", 1200], color: "green" },
          ],
        },
        {
          id: "l2-traps",
          pill: "3. Common Integer Traps",
          kind: "chalkboard",
          visual: {
            kind: "compare-table",
            title: "Integer Traps vs Number Line Truth",
            pairs: [
              ["Thinking −10 is bigger than −2", "−2 is to the RIGHT → −2 > −10!"],
              ["Thinking 0 is smaller than −1", "0 is GREATER than all negatives!"],
              ["Computing (+3) − (−5) = −2", "Flip −(−5) to +5 → 3 + 5 = +8!"],
            ],
          },
          textbookBox: {
            ref: "Exam Trap Check · Ch. 10",
            concept: "Check right-is-greater on the number line, and ALWAYS rewrite a − (−b) as a + b!",
          },
          beats: [
            beat("Bust these three famous integer traps! First, −2 is ALWAYS greater than −10 because −2 lies further right on the number line."),
            beat("Second, 0 is greater than EVERY negative number."),
            beat("Third, never forget that subtracting a negative flips to addition: (+3) − (−5) equals +8, NOT −2!"),
          ],
          cues: [
            { b: 0, at: 0.2, type: ["c10l2-t1", "Right is Greater: 0 > −1 > −2 > −10", 1100], color: "red" },
            { b: 2, at: 0.2, type: ["c10l2-t2", "Always flip: a − (−b) = a + b ✓", 1000], color: "green" },
          ],
        },
        {
          id: "l2-lab",
          pill: "4. Level 2 Lab",
          kind: "interactive-lab",
          autoStop: true,
          confirmPrompt: "Done with Level 2 Integers? Move to Summary!",
          labType: "concept-explorer",
          labTitle: "Level 2 · Integer Mastery Sandbox",
          labParams: { defaultA: 5, defaultB: 3 },
          beats: [
            beat("Explore Level 2 integer combinations in the sandbox — imagine subtracting negatives as climbing higher up Bela's building!"),
            beat("Click Done whenever you are ready for your Chapter 10 Summary!"),
          ],
          cues: [{ b: 0, at: 0.1, type: ["c10l2-l", "Level 2 Lab: Integer Mastery Sandbox", 900], color: "cyan" }],
        },
        {
          id: "l2-summary",
          pill: "5. Chapter Summary",
          kind: "chalkboard",
          visual: {
            kind: "concept-map",
            title: "Chapter 10 Complete Recap",
            items: ["Bela's Lift & Sea", "Zero Pairs (+a−a=0)", "Brahmagupta Rules", "a − (−b) = a + b"],
          },
          textbookBox: {
            ref: "NCERT Ch. 10 · Final Recap",
            concept: "Congratulations — you have completed all 10 chapters of NCERT Class 6 Ganita Prakash!",
          },
          beats: [
            beat("Wonderful work completing Chapter 10 — The Other Side of Zero! You mastered Bela's lift, bank credits and debits, elevations, and winter thermometers."),
            beat("You can add any integers using Zero Pairs and Brahmagupta's rules, compare negatives on the number line, subtract negatives cleanly, and solve hollow grid puzzles!"),
            beat("Jump into Practice, Printable Worksheet, and the Chapter 10 Test to celebrate full Class 6 Maths mastery!"),
          ],
          cues: [
            { b: 0, at: 0.15, type: ["c10sum-1", "Completed: Ch. 10 The Other Side of Zero", 1000], color: "green" },
            { b: 2, at: 0.2, type: ["c10sum-2", "All 10 Class 6 Maths Chapters Mastered! ✓", 1100], color: "yellow" },
          ],
        },
      ],
    },
  },
];

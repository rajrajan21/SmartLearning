// tools/model3/chapters/c6-deep-ch9.mjs
// Full Textbook-Depth Sub-Chapter Module — NCERT Class 6 Ganita Prakash
// Chapter 9: Symmetry (ALL Sections 9.1 through 9.2, pp. 217–240)
// Strictly validated against ChalkVisual.tsx (720x210, green|yellow|cyan|pink|white, polygon [[x,y]], flow<=3, compare<=34ch)

import { beat } from "./c6-part1-ch1-ch2.mjs";

export const CH9_DEEP = {
  id: "cbse-6-maths-symmetry",
  chapter: "symmetry",
  title: "Symmetry",
  textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 9 Symmetry (Sections 9.1–9.2)",
  levels: {
    "1": [
      // -------------------------------------------------------------------
      // 9.1 LINE OF SYMMETRY (SHAPES-GALLERY WITH DASHED MIRROR LINES!)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-9-1-line-symmetry",
        section: "9.1",
        sectionTitle: "9.1 Line of Symmetry",
        pill: "1. 9.1 Line of Symmetry",
        kind: "chalkboard",
        visual: { kind: "shapes-gallery", title: "Section 9.1: Lines of Symmetry (Mirror Fold Lines)" },
        textbookBox: {
          ref: "NCERT Ch. 9 · Section 9.1 Line of Symmetry (pp. 217–219)",
          concept: "A figure has Line (Reflection) Symmetry if you can fold it along a straight Mirror Line so the two halves overlap edge-for-edge identically! Mirror lines can be vertical, horizontal, or diagonal.",
          example: "Butterfly wings, the Taj Mahal facade, and Rangoli patterns all showcase crisp line symmetry!",
        },
        tip: "Picture folding the shape along the dashed line — every corner on one side must land right on a matching corner!",
        beats: [
          beat("Hello everyone, and welcome to Chapter 9: Symmetry! Look around at butterfly wings, lotus flowers, and the Taj Mahal — one half is an exact mirror image of the other!"),
          beat("In mathematics, if you can fold a flat shape along a straight line so both halves overlap completely with zero overhang, that crease is called a Line of Symmetry (or Axis of Symmetry)."),
          beat("Watch the dashed mirror lines appear across the four classic shapes on our chalkboard: lines of symmetry can stand vertically, lie horizontally, or run diagonally!"),
          beat("A single shape can have zero lines of symmetry, one line, multiple lines — or even infinitely many lines like a circle!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c9-91a-1", "Line of Symmetry = Mirror fold matching both halves identically", 1200], color: "yellow" },
          { b: 3, at: 0.2, type: ["c9-91a-2", "Lines can be Vertical, Horizontal, or Diagonal ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 9.1 COUNTING LINES OF SYMMETRY (TRIANGLES, QUADRILATERALS, LETTERS)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-9-1-counting-lines",
        section: "9.1",
        sectionTitle: "9.1 Counting Lines of Symmetry",
        pill: "2. 9.1 Counting Lines",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 9.1 Reference Table: Exact Symmetry Counts!",
          marks: [
            { shape: "label", x: 32, y: 36, text: "Triangles:  Equilateral = 3  ·  Isosceles = 1  ·  Scalene = 0", beat: 0, color: "green" },
            { shape: "label", x: 32, y: 78, text: "Quadrilaterals:  Rectangle = 2  ·  Rhombus = 2  ·  Square = 4", beat: 1, color: "yellow" },
            { shape: "label", x: 32, y: 120, text: "Regular n-gon = n lines (Pentagon 5, Hexagon 6) · Circle = ∞!", beat: 2, color: "cyan" },
            { shape: "label", x: 32, y: 162, text: "Letters (1 line): A, M, T, U, V, W (vert) · B, C, D, E (horiz)", beat: 3, color: "pink" },
            { shape: "label", x: 32, y: 194, text: "Letters (2 lines): H, I, O, X   |   (0 lines): F, G, J, N, S, Z", beat: 3, color: "white" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Counting Lines in Polygons & Alphabets (pp. 219–221)",
          concept: "Equilateral △ = 3, Isosceles △ = 1, Scalene △ = 0 · Rectangle = 2, Square = 4, Regular n-gon = n, Circle = infinite (∞) — every diameter is a mirror line!",
          example: "Capital letters H, I, O, X have 2 lines of symmetry; S and Z have 0 lines!",
        },
        beats: [
          beat("Let us count the exact lines of symmetry in NCERT's core shapes! Start with triangles: an Equilateral triangle (3 equal sides) has 3 mirror lines; an Isosceles triangle (2 equal sides) has 1; a Scalene triangle (all sides different) has 0!"),
          beat("Now check quadrilaterals: a non-square Rectangle has ONLY 2 lines (horizontal and vertical), a Rhombus has 2 (its diagonals), and a Square has all 4!"),
          beat("Notice the regular-polygon pattern: Regular Pentagon has 5 lines, Regular Hexagon has 6, any Regular n-gon has n lines — and a Circle has INFINITELY many lines because every diameter folds it evenly!"),
          beat("Check NCERT's alphabet puzzle too: A, M, T, U, V, W have 1 vertical line; B, C, D, E have 1 horizontal line; H, I, O, X have 2 lines; while F, G, J, N, S, and Z have ZERO lines of symmetry!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c9-91b-1", "Eq.△=3 · Iso.△=1 · Scal.△=0 · Rect=2 · Sq=4 · Circle=∞", 1200], color: "yellow" },
          { b: 3, at: 0.2, type: ["c9-91b-2", "2 lines: H, I, O, X  |  0 lines: F, G, J, N, S, Z ✓", 1100], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 9.1 PAPER FOLDING & HOLE-PUNCHING PUZZLES
      // -------------------------------------------------------------------
      {
        id: "l1-sec-9-1-punch-holes",
        section: "9.1",
        sectionTitle: "9.1 Paper Folding & Hole-Punching",
        pill: "3. 9.1 Punch-Hole Puzzles",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT pp. 221–224: Inkblot & Paper-Punch Mirror Patterns!",
          marks: [
            { shape: "rect", x: 52, y: 34, width: 170, height: 120, beat: 0, color: "cyan" },
            { shape: "line", x: 137, y: 24, x2: 137, y2: 164, beat: 0, color: "yellow" },
            { shape: "circle", x: 102, y: 78, r: 9, beat: 1, color: "pink" },
            { shape: "circle", x: 172, y: 78, r: 9, beat: 1, color: "pink" },
            { shape: "label", x: 60, y: 184, text: "1 fold → 2 mirror holes", beat: 1, color: "yellow" },
            { shape: "rect", x: 325, y: 34, width: 170, height: 120, beat: 2, color: "green" },
            { shape: "line", x: 410, y: 24, x2: 410, y2: 164, beat: 2, color: "yellow" },
            { shape: "line", x: 315, y: 94, x2: 505, y2: 94, beat: 2, color: "yellow" },
            { shape: "circle", x: 375, y: 66, r: 8, beat: 3, color: "cyan" },
            { shape: "circle", x: 445, y: 66, r: 8, beat: 3, color: "cyan" },
            { shape: "circle", x: 375, y: 122, r: 8, beat: 3, color: "cyan" },
            { shape: "circle", x: 445, y: 122, r: 8, beat: 3, color: "cyan" },
            { shape: "label", x: 312, y: 184, text: "2 folds → 4 symmetric holes!", beat: 3, color: "green" },
            { shape: "label", x: 522, y: 80, text: "Hole ON crease:", beat: 3, color: "pink" },
            { shape: "label", x: 522, y: 116, text: "1 symmetric hole!", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Inkblot & Paper-Punch Figure it Out (pp. 221–224)",
          concept: "Every fold acts like a mirror! Punching 1 hole off the crease in 1 fold creates 2 mirrored holes; punching through 2 perpendicular folds creates 4 symmetric holes! Punching RIGHT ON the crease opens into 1 symmetric hole!",
          example: "Every reflected hole sits at the exact same perpendicular distance across the crease!",
        },
        beats: [
          beat("Let us solve NCERT's famous Inkblot and Paper-Punching puzzles! Take a rectangular paper sheet and fold it cleanly once down the yellow centre crease."),
          beat("Punch ONE pink hole 2 cm to the left of the crease. Unfold the sheet: an identical twin hole appears 2 cm to the RIGHT of the crease — 2 mirrored holes!"),
          beat("Now fold a square sheet TWICE — once vertically and once horizontally — making 4 stacked layers meeting at the centre!"),
          beat("Punch ONE hole through the folded packet and unfold: 4 identical cyan holes appear symmetrically across all four quadrants! Bonus check: if you cut a half-circle RIGHT ON the crease, unfolding creates 1 full circle straddling the fold!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c9-91c-1", "1 fold + 1 hole → 2 mirrored holes (equal distance!)", 1100], color: "pink" },
          { b: 3, at: 0.2, type: ["c9-91c-2", "2 perpendicular folds + 1 hole → 4 symmetric holes ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 9.1 REFLECTION ON A GRID (COMPLETING SYMMETRIC FIGURES)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-9-1-grid-reflection",
        section: "9.1",
        sectionTitle: "9.1 Reflection on a Grid",
        pill: "4. 9.1 Grid Reflection",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT pp. 225–227: Completing Half-Drawn Figures Across a Mirror Line",
          marks: [
            { shape: "line", x: 350, y: 22, x2: 350, y2: 184, beat: 0, color: "yellow" },
            { shape: "label", x: 312, y: 200, text: "Mirror Line", beat: 0, color: "yellow" },
            { shape: "polygon", points: [[350, 42], [210, 84], [260, 152], [350, 152]], beat: 1, color: "cyan" },
            { shape: "circle", x: 210, y: 84, r: 6, beat: 1, color: "pink" },
            { shape: "label", x: 136, y: 80, text: "3 units L", beat: 1, color: "pink" },
            { shape: "circle", x: 490, y: 84, r: 6, beat: 2, color: "pink" },
            { shape: "label", x: 502, y: 80, text: "3 units R!", beat: 2, color: "pink" },
            { shape: "polygon", points: [[350, 42], [490, 84], [440, 152], [350, 152]], beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Completing Figures on a Grid (pp. 225–227)",
          concept: "To draw the exact mirror reflection on squared paper: pick each corner, measure its perpendicular distance to the mirror line, step the EXACT same distance onto the opposite side, and join the dots!",
          example: "Corner 3 squares LEFT of the mirror reflects to 3 squares RIGHT at the exact same row!",
        },
        beats: [
          beat("How do you accurately complete a half-drawn symmetric figure on a grid? Treat the yellow crease as a flat mirror — points sitting ON the mirror stay right where they are!"),
          beat("Pick each corner on the left cyan half one by one: notice the pink tip sits exactly 3 grid squares to the LEFT of the yellow mirror line."),
          beat("Move straight across along the exact same horizontal row: count 3 grid squares to the RIGHT of the mirror and plot its reflected pink twin!"),
          beat("Reflect the lower corner too (2 squares left → 2 squares right), then connect the corners neatly with a ruler — the green right half mirrors the cyan left half with 100% accuracy!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c9-91d-1", "Rule: Same perpendicular distance on opposite side of mirror!", 1200], color: "pink" },
          { b: 3, at: 0.2, type: ["c9-91d-2", "Plot mirrored vertices first, then join with ruler ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 9.1 WORKED FIGURE IT OUT: RECTANGLE DIAGONAL VS RHOMBUS PROOF
      // -------------------------------------------------------------------
      {
        id: "l1-sec-9-1-diagonal-proof",
        section: "9.1",
        sectionTitle: "9.1 Figure it Out: Rectangle Diagonal Trap",
        pill: "5. 9.1 Diagonal Proof",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT Figure it Out: Why Rectangle Diagonals MISS — While Rhombus Diagonals MATCH!",
          marks: [
            { shape: "rect", x: 56, y: 40, width: 205, height: 112, beat: 0, color: "cyan" },
            { shape: "line", x: 56, y: 152, x2: 261, y2: 40, beat: 1, color: "pink" },
            { shape: "label", x: 42, y: 184, text: "Rectangle: Diagonal FAILS!", beat: 1, color: "pink" },
            { shape: "polygon", points: [[515, 34], [615, 96], [515, 158], [415, 96]], beat: 2, color: "green" },
            { shape: "line", x: 515, y: 34, x2: 515, y2: 158, beat: 2, color: "yellow" },
            { shape: "line", x: 415, y: 96, x2: 615, y2: 96, beat: 2, color: "yellow" },
            { shape: "label", x: 392, y: 184, text: "Rhombus: BOTH Diagonals Work ✓", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Figure it Out Diagonal Symmetry (p. 220)",
          concept: "A diagonal of a non-square rectangle cuts it into two equal-area halves, YET folding along it makes the corners MISS! Therefore a non-square rectangle has ONLY 2 lines of symmetry (not 4!).",
          example: "Rectangle = 2 mid-lines · Rhombus = 2 diagonals · Square = BOTH (2 + 2 = 4 lines!).",
        },
        beats: [
          beat("Let us solve the #1 exam trap in Section 9.1: a diagonal cuts a rectangle into two congruent triangles of equal area — so is it a line of symmetry?"),
          beat("Test it with any notebook page! Fold a non-square rectangle diagonally from corner to corner: the opposite corners stick out and MISS each other! Because length ≠ breadth, a rectangle's diagonals are NOT lines of symmetry!"),
          beat("Now compare a Rhombus on the right (all 4 sides equal): fold along EITHER yellow diagonal and the corners land right on top of each other cleanly!"),
          beat("That explains why a Square — which is BOTH a rectangle AND a rhombus — gets ALL FOUR lines: 2 middle lines plus 2 diagonals!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c9-91e-1", "Non-square Rectangle: ONLY 2 lines (diagonals MISS!)", 1200], color: "pink" },
          { b: 3, at: 0.2, type: ["c9-91e-2", "Rhombus: 2 diagonals · Square: 2 mid + 2 diag = 4 ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 1 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l1-lab-line-symmetry",
        section: "9.1",
        sectionTitle: "9.1 Level 1 Interactive Symmetry Lab",
        pill: "6. Level 1 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done exploring Level 1 (9.1 Line of Symmetry)? Move to Level 2 (9.2 Rotational Symmetry)!",
        labType: "concept-explorer",
        labTitle: "Line Symmetry · Paper-Fold Holes & Regular Polygon Lines Lab",
        labParams: { defaultA: 2, defaultB: 2 },
        beats: [
          beat("Experiment in this Level 1 Lab! Check how 2 perpendicular folds create 2 × 2 = 4 symmetric punch holes, and how a 4-sided regular polygon (square) has 4 lines of symmetry!"),
          beat("Click Done whenever you are ready to enter Level 2: Section 9.2 Rotational Symmetry!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["c9-l1-lab", "Interactive Lab: Mirror Folds & Regular Polygon Lines!", 900], color: "pink" }],
      },
    ],

    "2": [
      // -------------------------------------------------------------------
      // 9.2 ROTATIONAL SYMMETRY (CENTRE, ANGLE & ORDER)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-9-2-rotational-basics",
        section: "9.2",
        sectionTitle: "9.2 Rotational Symmetry (Centre, Angle & Order)",
        pill: "1. 9.2 Rotational Basics",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 9.2 (pp. 228–232): Spinning Around Centre → Order = 360° ÷ Angle!",
          marks: [
            { shape: "rect", x: 74, y: 44, width: 96, height: 96, beat: 0, color: "green" },
            { shape: "circle", x: 122, y: 92, r: 5, beat: 0, color: "yellow" },
            { shape: "label", x: 52, y: 170, text: "Square: 90° (Order 4)", beat: 0, color: "green" },
            { shape: "polygon", points: [[295, 40], [352, 142], [238, 142]], beat: 1, color: "cyan" },
            { shape: "circle", x: 295, y: 108, r: 5, beat: 1, color: "yellow" },
            { shape: "label", x: 224, y: 170, text: "Eq. △: 120° (Order 3)", beat: 1, color: "cyan" },
            { shape: "label", x: 405, y: 54, text: "Centre of Rotation = Fixed Hub", beat: 0, color: "yellow" },
            { shape: "label", x: 405, y: 96, text: "Smallest Angle < 360° that matches", beat: 1, color: "white" },
            { shape: "label", x: 405, y: 138, text: "Order = 360° ÷ Smallest Angle!", beat: 2, color: "green" },
            { shape: "label", x: 405, y: 176, text: "Rect: 180° → Order = 360÷180 = 2", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Section 9.2 Rotational Symmetry (pp. 228–232)",
          concept: "A shape has Rotational Symmetry if turning it around a fixed Centre of Rotation by an angle LESS than 360° maps it identically onto itself! Order = 360° ÷ Smallest Angle of Rotation.",
          example: "Square: 90° (Order 4) · Eq. Triangle: 120° (Order 3) · Rectangle: 180° (Order 2).",
        },
        beats: [
          beat("Welcome to Level 2 — Section 9.2: Rotational Symmetry! Pin a square or 4-blade windmill at its yellow Centre of Rotation and spin it: every 90° quarter turn, it looks 100% identical!"),
          beat("Spin an equilateral triangle (or 3-blade ceiling fan) around its hub: it matches identically every 120° — at 120°, 240°, and 360°! That smallest turn (< 360°) is called the Angle of Rotation."),
          beat("Count how many times a figure matches itself during ONE full 360° spin — that is its Order of Rotational Symmetry! Use the formula: Order = 360° ÷ Smallest Angle!"),
          beat("Check all three: Square = 360° ÷ 90° = Order 4; Equilateral Triangle = 360° ÷ 120° = Order 3; Rectangle = 360° ÷ 180° = Order 2!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c9-92a-1", "Order of Rotational Symmetry = 360° ÷ Smallest Angle", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["c9-92a-2", "Square: 90° (4) · Eq.△: 120° (3) · Rect: 180° (2) ✓", 1200], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 9.2 ROTATIONAL SYMMETRY WITHOUT LINE SYMMETRY (PINWHEEL, PARALLELOGRAM, S/N/Z)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-9-2-rotation-only",
        section: "9.2",
        sectionTitle: "9.2 Rotation WITHOUT Line Symmetry",
        pill: "2. 9.2 Rotation Only!",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 9.2: Zero Mirror Lines — Yet Clear Rotational Symmetry!",
          marks: [
            { shape: "polygon", points: [[95, 52], [235, 52], [195, 142], [55, 142]], beat: 0, color: "cyan" },
            { shape: "circle", x: 145, y: 97, r: 5, beat: 0, color: "yellow" },
            { shape: "label", x: 56, y: 174, text: "Parallelogram: 0L, 180° (2)", beat: 0, color: "cyan" },
            { shape: "line", x: 355, y: 42, x2: 355, y2: 148, beat: 1, color: "green" },
            { shape: "line", x: 302, y: 95, x2: 408, y2: 95, beat: 1, color: "green" },
            { shape: "line", x: 355, y: 42, x2: 390, y2: 56, beat: 1, color: "pink" },
            { shape: "line", x: 408, y: 95, x2: 394, y2: 130, beat: 1, color: "pink" },
            { shape: "line", x: 355, y: 148, x2: 320, y2: 134, beat: 1, color: "pink" },
            { shape: "line", x: 302, y: 95, x2: 316, y2: 60, beat: 1, color: "pink" },
            { shape: "circle", x: 355, y: 95, r: 5, beat: 1, color: "yellow" },
            { shape: "label", x: 274, y: 174, text: "Pinwheel: 0L, 90° (Order 4)", beat: 1, color: "green" },
            { shape: "label", x: 485, y: 74, text: "Letters: S, N, Z", beat: 2, color: "yellow" },
            { shape: "label", x: 485, y: 114, text: "• 0 lines of symmetry", beat: 2, color: "pink" },
            { shape: "label", x: 485, y: 152, text: "• 180° turn → Order 2 ✓", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Rotational Symmetry Without Line Symmetry (pp. 232–235)",
          concept: "A shape does NOT need any line of symmetry to have rotational symmetry! A Parallelogram, a Pinwheel (paper windmill), and capital letters S, N, and Z all have 0 mirror lines yet strong rotational symmetry!",
          example: "Parallelogram & S, N, Z: 0 lines, Order 2 (180°) · 4-blade Pinwheel: 0 lines, Order 4 (90°).",
        },
        beats: [
          beat("Can a figure have ZERO lines of symmetry and STILL have rotational symmetry? YES! Look at the cyan Parallelogram on the left: try folding it horizontally, vertically, or diagonally — NO fold matches! Yet turn it 180° upside down, and it lands right onto itself (Order 2)!"),
          beat("Look at the green-and-pink Pinwheel in the middle: because its tips all hook clockwise, any mirror flips them anti-clockwise (0 mirror lines!). Yet spinning it 90° matches identically 4 times per turn — Order 4!"),
          beat("Check capital letters S, N, and Z on the right! None of them can be folded symmetrically across any mirror line."),
          beat("Yet rotate S, N, or Z by 180 degrees upside down and they look 100% unchanged — giving Order 2 rotational symmetry with ZERO lines of symmetry!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["c9-92b-1", "Parallelogram: 0 mirror lines · Order 2 at 180° ✓", 1100], color: "cyan" },
          { b: 1, at: 0.2, type: ["c9-92b-2", "Pinwheel: 0 lines · Order 4 (90°)  |  S, N, Z: 0 lines · Order 2", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 9.2 COMBINED SYMMETRIES CLASSIFICATION (BOTH vs ONLY-LINE vs ONLY-ROT)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-9-2-combined",
        section: "9.2",
        sectionTitle: "9.2 Combined Symmetries Classification",
        pill: "3. 9.2 Combined Table",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 9.2 (pp. 236–238): Sorting Shapes by Line & Rotational Symmetry!",
          marks: [
            { shape: "rect", x: 32, y: 34, width: 208, height: 152, beat: 0, color: "green" },
            { shape: "label", x: 48, y: 64, text: "BOTH Symmetries:", beat: 0, color: "green" },
            { shape: "label", x: 48, y: 100, text: "Square (4L, 4R)", beat: 0, color: "white" },
            { shape: "label", x: 48, y: 132, text: "Rectangle (2L, 2R)", beat: 0, color: "white" },
            { shape: "label", x: 48, y: 164, text: "Circle (∞L, ∞R) · H,I,O,X", beat: 0, color: "white" },
            { shape: "rect", x: 256, y: 34, width: 208, height: 152, beat: 1, color: "yellow" },
            { shape: "label", x: 272, y: 64, text: "ONLY Line Sym:", beat: 1, color: "yellow" },
            { shape: "label", x: 272, y: 100, text: "Isosceles △ (1L, 1R)", beat: 1, color: "white" },
            { shape: "label", x: 272, y: 132, text: "Kite & Semicircle (1L)", beat: 1, color: "white" },
            { shape: "label", x: 272, y: 164, text: "Letters A, M, T, U, V", beat: 1, color: "white" },
            { shape: "rect", x: 480, y: 34, width: 208, height: 152, beat: 2, color: "pink" },
            { shape: "label", x: 496, y: 64, text: "ONLY Rotation:", beat: 2, color: "pink" },
            { shape: "label", x: 496, y: 100, text: "Parallelogram (0L, 2R)", beat: 2, color: "white" },
            { shape: "label", x: 496, y: 132, text: "Pinwheel (0L, 4R)", beat: 2, color: "white" },
            { shape: "label", x: 496, y: 164, text: "Letters S, N, Z (0L, 2R)", beat: 2, color: "white" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Combined Symmetries (pp. 236–238)",
          concept: "Every shape falls into one of four classes: (1) BOTH Line & Rotational, (2) ONLY Line (Order 1), (3) ONLY Rotational (0 lines), or (4) NEITHER (like a scalene triangle or letter F)!",
          example: "Regular n-gon always has BOTH: n lines of symmetry AND Order n rotational symmetry!",
        },
        beats: [
          beat("Let us organise every shape from Chapter 9 into NCERT's complete symmetry chart! Green column — BOTH symmetries: Square (4L, 4R), Rectangle (2L, 2R), Equilateral Triangle (3L, 3R), Circle (∞L, ∞R), and letters H, I, O, X!"),
          beat("Yellow column — ONLY Line Symmetry (no rotational match before 360°): Isosceles triangle, Kite, Semicircle, and letters A, M, T, U, and V!"),
          beat("Pink column — ONLY Rotational Symmetry (zero mirror lines): Parallelogram, Pinwheel, and letters S, N, and Z! And shapes like a Scalene triangle or letter F have NEITHER!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["c9-92c-1", "Regular n-gon ALWAYS has n mirror lines AND Order n rotation!", 1200], color: "green" },
          { b: 2, at: 0.2, type: ["c9-92c-2", "Scalene △ & Letter F have NEITHER line nor rotational symmetry!", 1200], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 9.2 360° DIVISOR TEST & RADIAL RANGOLI DESIGNS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-9-2-divisor-360",
        section: "9.2",
        sectionTitle: "9.2 Factors of 360° & Radial Designs",
        pill: "4. 9.2 360° Divisor Test",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT Figure it Out (pp. 233–236): Which Angles Can Be Angles of Rotation?",
          marks: [
            { shape: "label", x: 34, y: 38, text: "Rule: Smallest Angle of Rotation MUST divide 360° evenly!", beat: 0, color: "yellow" },
            { shape: "label", x: 34, y: 82, text: "5-petal Starfish / Rangoli:  360° ÷ 5 = 72°  ✓ (Valid, Order 5)", beat: 1, color: "green" },
            { shape: "label", x: 34, y: 124, text: "8-petal Lotus / Kolam:       360° ÷ 8 = 45°  ✓ (Valid, Order 8)", beat: 2, color: "cyan" },
            { shape: "label", x: 34, y: 168, text: "Test 50° or 100°?  360° ÷ 100° = 3.6  ✗ IMPOSSIBLE!", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Figure it Out Angles of Symmetry (pp. 233–236)",
          concept: "Because repeating the smallest rotation angle must land cleanly back at 360°, the smallest angle MUST be an exact factor of 360°! Valid examples: 45°, 60°, 72°, 90°, 120°, 180°. Impossible: 50°, 100°, 150°!",
          example: "If smallest angle = 60°, ALL angles of symmetry are its multiples up to 360°: 60°, 120°, 180°, 240°, 300°, 360°!",
        },
        beats: [
          beat("Here is a favourite NCERT reasoning question! Can a figure have ANY angle — like 72° or 100° — as its smallest angle of rotational symmetry? Test whether it divides 360° evenly!"),
          beat("Test 72° (like a 5-petal Rangoli or starfish): 360° ÷ 72° = 5 with ZERO remainder! So 72° is 100% VALID (Order 5, matching at 72°, 144°, 216°, 288°, 360°)!"),
          beat("Test 45° (an 8-petal Kolam or regular octagon): 360° ÷ 45° = 8 — VALID (Order 8)!"),
          beat("Now test 100° or 50°: 360 ÷ 100 = 3.6 (remainder 60°!) — it overshoots 360° without landing back cleanly, so 100° is MATHEMATICALLY IMPOSSIBLE as a smallest angle of rotation!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c9-92d-1", "Valid Angles = Exact Factors of 360° (45°, 60°, 72°, 90°, 120°, 180°)", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["c9-92d-2", "100° & 50° do NOT divide 360° evenly → IMPOSSIBLE! ✗", 1100], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 9.2 WORKED FIGURE IT OUT (4-BEAT FLOW DIAGRAM)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-9-2-figure-it-out",
        section: "9.2",
        sectionTitle: "9.2 Worked Figure it Out (Hexagon & Angles)",
        pill: "5. 9.2 Figure it Out",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "Section 9.2 Worked Method: Finding Order & All Symmetry Angles",
          items: ["1. Pin Centre of Hub", "2. Smallest Turn = 60°", "3. Order=360÷60 = 6 ✓"],
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Section 9.2 Figure it Out (pp. 235–239)",
          concept: "Given a figure (like a Regular Hexagon or 6-spoke wheel): find its Centre, measure its smallest matching turn (60°), divide 360° by it to get Order (6), and list all multiples up to 360°!",
          example: "Regular Hexagon: Order = 6 · Angles of symmetry = 60°, 120°, 180°, 240°, 300°, 360°.",
        },
        beats: [
          beat("Let us walk through NCERT's clean 3-step method to find rotational symmetry for ANY figure — using a 6-sided Regular Hexagon as our example!"),
          beat("Step 1: Locate the exact Centre of Rotation where the opposite diagonals meet (like the hub of a bicycle wheel)."),
          beat("Step 2: Rotate clockwise until corner 1 lands squarely on corner 2 — that smallest matching turn is 60 degrees!"),
          beat("Step 3: Divide 360° by 60° to get Order 6 — and list EVERY angle of symmetry by skip-counting by 60°: 60°, 120°, 180°, 240°, 300°, and 360°!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c9-92ex-1", "Smallest turn = 60°  →  Order = 360° ÷ 60° = 6", 1100], color: "yellow" },
          { b: 3, at: 0.2, type: ["c9-92ex-2", "All 6 angles: 60°, 120°, 180°, 240°, 300°, 360° ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 9.2 COMMON EXAM TRAPS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-9-2-traps",
        section: "9.2",
        sectionTitle: "9.2 Common Exam Traps",
        pill: "6. 9.2 Exam Traps",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Chapter 9 Exam Traps vs Right Rule",
          pairs: [
            ["Rectangle diagonal is a mirror", "Fold a page — corners miss! (2L)"],
            ["Saying 100° is a rotation angle", "Must divide 360° evenly (3.6 ✗)!"],
            ["Calling Order 1 'symmetric'", "Rotational symmetry needs Order ≥2"],
          ],
        },
        textbookBox: {
          ref: "Exam Trap Check · Ch. 9 (Sections 9.1–9.2)",
          concept: "Always verify: rectangle diagonals fail, smallest rotation angle must divide 360° evenly, and real rotational symmetry requires Order ≥ 2!",
        },
        beats: [
          beat("Before starting your Chapter 9 Test, check these three exam traps! First, a non-square rectangle's diagonal is NOT a line of symmetry — only a square and rhombus have diagonal symmetry!"),
          beat("Second, never pick an angle like 100° or 50° as a smallest rotation angle because they do not divide 360° evenly."),
          beat("Third, EVERY random shape matches itself after a full 360° spin (Order 1) — so we only say a figure HAS rotational symmetry when its Order is 2 or more!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["c9-trap-1", "Rectangle = 2 lines ONLY (diagonals are NOT mirror lines!)", 1200], color: "pink" },
          { b: 2, at: 0.2, type: ["c9-trap-2", "Rotational symmetry requires Order ≥ 2 & angle | 360° ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 2 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l2-lab-rotational",
        section: "9.2",
        sectionTitle: "9.2 Level 2 Interactive Rotation Lab",
        pill: "7. Level 2 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done with Chapter 9 (Sections 9.1–9.2)? Ready for Practice & Chapter Test!",
        labType: "concept-explorer",
        labTitle: "Level 2 · Order × Smallest Angle = 360° Explorer",
        labParams: { defaultA: 4, defaultB: 90 },
        beats: [
          beat("Test every valid factor pair of 360° in this Level 2 Lab! Check 4 × 90 = 360 (Square), 3 × 120 = 360 (Equilateral Triangle), 5 × 72 = 360 (5-petal Starfish), and 6 × 60 = 360 (Hexagon)!"),
          beat("Click Done whenever you are ready to tackle the full Chapter 9 Practice, Printable Worksheet, and Chapter Test!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["c9-l2-lab", "Level 2 Lab: Order × Smallest Angle ALWAYS Equals 360°!", 900], color: "cyan" }],
      },
    ],
  },
};
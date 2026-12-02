// tools/model3/chapters/c6-deep-ch8.mjs
// Full Textbook-Depth Sub-Chapter Module — NCERT Class 6 Ganita Prakash
// Chapter 8: Playing with Constructions (ALL Sections 8.1 through 8.5, pp. 187–216)
// Strictly validated against ChalkVisual.tsx (720x210, green|yellow|cyan|pink|white, polygon [[x,y]], flow<=3, compare<=34ch)

import { beat } from "./c6-part1-ch1-ch2.mjs";

export const CH8_DEEP = {
  id: "cbse-6-maths-playing-with-constructions",
  chapter: "playing-with-constructions",
  title: "Playing with Constructions",
  textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 8 Playing with Constructions (Sections 8.1–8.5)",
  levels: {
    "1": [
      // -------------------------------------------------------------------
      // 8.1 ARTWORK: CONCENTRIC CIRCLES & WAVY WAVE
      // -------------------------------------------------------------------
      {
        id: "l1-sec-8-1-circles-waves",
        section: "8.1",
        sectionTitle: "8.1 Artwork (Circles & Wavy Waves)",
        pill: "1. 8.1 Circles & Waves",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 8.1: Concentric Circles & Alternating Wavy Wave Arcs!",
          marks: [
            { shape: "circle", x: 135, y: 102, r: 62, beat: 0, color: "green" },
            { shape: "circle", x: 135, y: 102, r: 34, beat: 0, color: "cyan" },
            { shape: "circle", x: 135, y: 102, r: 5, beat: 0, color: "yellow" },
            { shape: "line", x: 135, y: 102, x2: 197, y2: 102, beat: 1, color: "pink" },
            { shape: "label", x: 146, y: 92, text: "r = 4 cm", beat: 1, color: "pink" },
            { shape: "label", x: 52, y: 190, text: "Same centre → Concentric!", beat: 1, color: "cyan" },
            { shape: "line", x: 275, y: 102, x2: 665, y2: 102, beat: 2, color: "white" },
            { shape: "circle", x: 350, y: 102, r: 42, beat: 2, color: "yellow" },
            { shape: "circle", x: 434, y: 102, r: 42, beat: 2, color: "cyan" },
            { shape: "circle", x: 518, y: 102, r: 42, beat: 3, color: "green" },
            { shape: "label", x: 315, y: 186, text: "Wavy Wave: centres spaced by 2r (diameter)!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Section 8.1 Artwork (pp. 187–190)",
          concept: "A compass fixes the exact radius r between its metal needle (centre) and pencil tip. Circles sharing the same centre are Concentric. Alternating equal-radius half-circles along a central line build NCERT's Wavy Wave!",
          example: "Radius r = 4 cm → Diameter d = 2r = 8 cm → Space wave centres 8 cm apart!",
        },
        tip: "Hold your compass ONLY by its top knob when spinning so the legs never squeeze shut!",
        beats: [
          beat("Hello everyone, and welcome to Chapter 8: Playing with Constructions! With just a ruler and a compass, we can create stunning mathematical artwork with pinpoint accuracy."),
          beat("Place the compass needle on a single yellow dot and spin circles of radius 2 cm and 4 cm: circles sharing the exact same centre are called Concentric Circles — like ripples in a pond!"),
          beat("Now try NCERT's Wavy Wave on page 190! Draw a crisp straight baseline and mark centre dots spaced evenly by one full diameter (2r) apart."),
          beat("Keep the compass opening locked at radius r: draw an upper half-circle on dot 1, a lower half-circle on dot 2, and an upper half-circle on dot 3 — creating a seamless rolling wave!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c8-81a-1", "Same centre + different radii = Concentric Circles", 1100], color: "cyan" },
          { b: 3, at: 0.2, type: ["c8-81a-2", "Wavy Wave: alternating equal semicircles spaced by 2r ✓", 1200], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 8.1 ARTWORK: VESICA PISCIS ("EYES") & 6-PETAL ROSETTE
      // -------------------------------------------------------------------
      {
        id: "l1-sec-8-1-eyes-rosette",
        section: "8.1",
        sectionTitle: "8.1 Artwork (Eyes / Vesica Piscis & Rosette)",
        pill: "2. 8.1 Eyes & Rosette",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 8.1 Figure it Out: Overlapping 'Eye' (Vesica Piscis) & 6-Petal Rosette!",
          marks: [
            { shape: "circle", x: 145, y: 102, r: 58, beat: 0, color: "cyan" },
            { shape: "circle", x: 203, y: 102, r: 58, beat: 1, color: "pink" },
            { shape: "circle", x: 145, y: 102, r: 5, beat: 0, color: "yellow" },
            { shape: "circle", x: 203, y: 102, r: 5, beat: 1, color: "yellow" },
            { shape: "label", x: 74, y: 186, text: "Eye / Vesica Piscis (d = r)", beat: 1, color: "pink" },
            { shape: "circle", x: 470, y: 100, r: 56, beat: 2, color: "green" },
            { shape: "circle", x: 526, y: 100, r: 22, beat: 2, color: "yellow" },
            { shape: "circle", x: 414, y: 100, r: 22, beat: 2, color: "yellow" },
            { shape: "circle", x: 498, y: 52, r: 22, beat: 3, color: "cyan" },
            { shape: "circle", x: 442, y: 52, r: 22, beat: 3, color: "cyan" },
            { shape: "circle", x: 498, y: 148, r: 22, beat: 3, color: "pink" },
            { shape: "circle", x: 442, y: 148, r: 22, beat: 3, color: "pink" },
            { shape: "label", x: 382, y: 192, text: "6-Petal Rosette: step by SAME radius r!", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Section 8.1 Eyes & Petal Rosette (pp. 190–192)",
          concept: "Draw two equal circles of radius r where each passes through the OTHER's centre — the almond overlap is the 'Eye' (Vesica Piscis)! Stepping the SAME radius r around a circle's edge marks 6 equal petals (a Rosette)!",
          example: "Compass radius r fits around its own circumference in EXACTLY 6 equal chords!",
        },
        beats: [
          beat("Let us create two classic geometric designs from NCERT Section 8.1! First, draw a cyan circle of radius r around a yellow centre dot."),
          beat("Now place your compass needle RIGHT ON the edge of that cyan circle and draw a second pink circle of the EXACT same radius r! Look at the glowing almond shape where they overlap — that is the Vesica Piscis, or 'Eye'!"),
          beat("Next, build a 6-Petal Rangoli Rosette! Draw one green circle of radius r, place your needle on its edge, and keep stepping around the rim without changing the radius!"),
          beat("Amazingly, the radius fits around the circle in EXACTLY 6 equal steps — returning cleanly to your starting dot to blossom into a 6-petal flower!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c8-81b-1", "Eye (Vesica Piscis): 2 equal circles through each other's centre", 1200], color: "pink" },
          { b: 3, at: 0.2, type: ["c8-81b-2", "6-Petal Rosette: radius r steps around a circle 6 times ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 8.2 SQUARES AND RECTANGLES (PROPERTIES & TILTED SQUARES)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-8-2-squares-rectangles",
        section: "8.2",
        sectionTitle: "8.2 Squares and Rectangles",
        pill: "3. 8.2 Squares & Rects",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 8.2: 90° Corners, Equal Opposite Sides & Tilted Squares!",
          marks: [
            { shape: "rect", x: 46, y: 42, width: 175, height: 108, beat: 0, color: "cyan" },
            { shape: "rect", x: 46, y: 132, width: 16, height: 18, beat: 0, color: "yellow" },
            { shape: "rect", x: 205, y: 132, width: 16, height: 18, beat: 0, color: "yellow" },
            { shape: "label", x: 54, y: 176, text: "Rectangle (opp. equal)", beat: 0, color: "cyan" },
            { shape: "rect", x: 280, y: 46, width: 102, height: 102, beat: 1, color: "green" },
            { shape: "rect", x: 280, y: 132, width: 16, height: 16, beat: 1, color: "yellow" },
            { shape: "label", x: 274, y: 176, text: "Square (all 4 equal)", beat: 1, color: "green" },
            { shape: "polygon", points: [[525, 34], [595, 100], [525, 166], [455, 100]], beat: 2, color: "pink" },
            { shape: "label", x: 432, y: 192, text: "Tilted 45° → STILL a Square! ✓", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Section 8.2 Squares and Rectangles (pp. 193–196)",
          concept: "Rectangle: opposite sides are equal AND all 4 angles are 90°. Square: a SPECIAL rectangle where ALL 4 sides are equal AND all 4 angles are 90°! Rotating a square NEVER changes what shape it is!",
          example: "Every square is a rectangle, but NOT every rectangle is a square!",
        },
        beats: [
          beat("In Section 8.2, we examine the exact mathematical definitions of Rectangles and Squares! A Rectangle has opposite sides equal in length AND all four corner angles equal to 90 degrees."),
          beat("A Square has ALL four sides equal AND all four corners equal to 90 degrees! Notice that every square automatically satisfies the rectangle rules — so every square is a special kind of rectangle!"),
          beat("Now look at the pink shape on the right, rotated by 45 degrees like a baseball diamond! Many people call it a 'diamond' and forget what it really is."),
          beat("Measure its 4 sides (all equal!) and check its 4 corners (all 90°!): rotating a shape NEVER changes its identity — a tilted square is STILL 100% a Square!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c8-82-1", "Every Square is a Rectangle (all 4 sides equal + four 90°s)", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["c8-82-2", "Orientation independence: A tilted square is STILL a square ✓", 1200], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 8.3 CONSTRUCTING A SQUARE (4-BEAT FLOW DIAGRAM)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-8-3-construct-square",
        section: "8.3",
        sectionTitle: "8.3 Constructing a Square (Side 5 cm)",
        pill: "4. 8.3 Construct Square",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "Section 8.3: Constructing Square PQRS (Side = 5 cm)",
          items: ["1. Base PQ = 5 cm", "2. 90° Rays + 5 cm Arcs", "3. Join SR & Verify ✓"],
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Section 8.3 Constructing a Square (pp. 196–197)",
          concept: "Use a ruler (from 0), a protractor/set-square for exact 90° perpendiculars, and a compass locked to 5 cm so every side has IDENTICAL precision!",
          example: "Square PQRS: PQ = QR = RS = SP = 5 cm, ∠P = ∠Q = ∠R = ∠S = 90°.",
        },
        beats: [
          beat("Let us construct an exact 5 centimetre Square PQRS cleanly using a ruler, protractor, and compass!"),
          beat("Step 1: Place your ruler flat and draw base segment PQ starting strictly at the 0 cm mark to the 5 cm mark."),
          beat("Step 2: Use your protractor (or set-square) to draw exact 90 degree upright rays at BOTH P and Q. Open your compass to 5 cm and cut crisp arcs on both rays to mark corners S and R!"),
          beat("Step 3: Join S to R with your ruler! Do the final accuracy check: confirm SR measures exactly 5 cm and corners S and R are 90 degrees!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c8-83a-1", "Erect 90° rays at P & Q → Compass arcs 5 cm → S & R", 1200], color: "cyan" },
          { b: 3, at: 0.2, type: ["c8-83a-2", "Join SR → Verify all 4 sides = 5 cm & all corners = 90° ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 8.3 CONSTRUCTING A RECTANGLE (WORKED FIGURE IT OUT: 6 CM × 4 CM)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-8-3-construct-rect",
        section: "8.3",
        sectionTitle: "8.3 Constructing a Rectangle (6 cm × 4 cm)",
        pill: "5. 8.3 Construct Rect",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 8.3 Worked Example: Rectangle ABCD (6 cm × 4 cm)",
          marks: [
            { shape: "line", x: 105, y: 158, x2: 365, y2: 158, beat: 0, color: "yellow" },
            { shape: "label", x: 190, y: 186, text: "1) Base AB = 6 cm", beat: 0, color: "yellow" },
            { shape: "line", x: 105, y: 158, x2: 105, y2: 46, beat: 1, color: "cyan" },
            { shape: "line", x: 365, y: 158, x2: 365, y2: 46, beat: 1, color: "cyan" },
            { shape: "label", x: 378, y: 108, text: "2) 90° · 4 cm", beat: 1, color: "cyan" },
            { shape: "line", x: 105, y: 46, x2: 365, y2: 46, beat: 2, color: "green" },
            { shape: "label", x: 182, y: 34, text: "3) Join CD = 6 cm", beat: 2, color: "green" },
            { shape: "line", x: 105, y: 158, x2: 365, y2: 46, beat: 3, color: "pink" },
            { shape: "line", x: 105, y: 46, x2: 365, y2: 158, beat: 3, color: "pink" },
            { shape: "label", x: 488, y: 108, text: "Check: AC = BD ✓", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Section 8.3 Constructing a Rectangle (pp. 197–198)",
          concept: "Draw length AB = 6 cm → erect 90° perpendiculars at A and B → cut compass arcs of breadth 4 cm for D and C → join CD → verify equal diagonals AC = BD!",
          example: "Rectangle ABCD: AB = CD = 6 cm, AD = BC = 4 cm, all angles = 90°.",
        },
        beats: [
          beat("Now let us construct Rectangle ABCD with length 6 cm and breadth 4 cm! Step 1: Draw horizontal base AB equal to 6 cm cleanly from the 0 mark."),
          beat("Step 2: Draw exact 90 degree perpendicular lines rising from A and B. Open your compass to 4 cm and mark points D (above A) and C (above B)!"),
          beat("Step 3: Connect D to C neatly with your ruler — check that CD measures 6 cm and both top corners are 90 degrees."),
          beat("Step 4 (The Carpenter's Secret): Stretch your compass from A to C, then test B to D! Carpenters check wooden door frames this exact way — if both diagonals match, your rectangle is 100% square-cornered!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c8-83b-1", "AB = 6 cm · 90° rays at A & B · Compass 4 cm → D & C", 1200], color: "cyan" },
          { b: 3, at: 0.2, type: ["c8-83b-2", "Carpenter's Check: Diagonal AC = Diagonal BD ✓", 1100], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 1 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l1-lab-constructions",
        section: "8.3",
        sectionTitle: "8.3 Level 1 Interactive Compass Lab",
        pill: "6. Level 1 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done exploring Level 1 (Sections 8.1–8.3)? Move to Level 2 (House/Equidistant Arcs & Diagonals)!",
        labType: "circle-radius-slider",
        labTitle: "Playing with Constructions · Compass Radius & Wave Spacing Lab",
        labParams: { defaultA: 4, defaultB: 2 },
        beats: [
          beat("Experiment with your virtual compass radius! Set r = 4 cm to see diameter d = 8 cm (the exact spacing between Wavy Wave centres!), then try r = 5 cm and r = 6 cm."),
          beat("Click Done whenever you are ready to enter Level 2: Splitting Rectangles, House Roofs, and Exploring Diagonals!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["c8-l1-lab", "Interactive Lab: Radius r Controls Wave Diameter 2r!", 900], color: "pink" }],
      },
    ],

    "2": [
      // -------------------------------------------------------------------
      // 8.4 AN EXPLORATION IN RECTANGLES (SPLITTING INTO EQUAL SQUARES)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-8-4-splitting-rects",
        section: "8.4",
        sectionTitle: "8.4 Splitting & Forming Rectangles",
        pill: "1. 8.4 Split Rectangles",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 8.4 (pp. 198–200): Building a Rectangle From 3 Identical Squares!",
          marks: [
            { shape: "rect", x: 70, y: 50, width: 105, height: 105, beat: 0, color: "cyan" },
            { shape: "label", x: 105, y: 108, text: "4×4", beat: 0, color: "cyan" },
            { shape: "rect", x: 175, y: 50, width: 105, height: 105, beat: 1, color: "green" },
            { shape: "label", x: 210, y: 108, text: "4×4", beat: 1, color: "green" },
            { shape: "rect", x: 280, y: 50, width: 105, height: 105, beat: 1, color: "yellow" },
            { shape: "label", x: 315, y: 108, text: "4×4", beat: 1, color: "yellow" },
            { shape: "label", x: 430, y: 66, text: "Breadth = 4 cm", beat: 2, color: "pink" },
            { shape: "label", x: 430, y: 106, text: "Length = 3 × 4 = 12 cm", beat: 2, color: "green" },
            { shape: "label", x: 430, y: 146, text: "Rule: l = k × b (k squares!)", beat: 3, color: "yellow" },
            { shape: "label", x: 96, y: 190, text: "Reverse: Cut 12×4 into 3 identical 4×4 squares cleanly!", beat: 3, color: "cyan" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Section 8.4 An Exploration in Rectangles (pp. 198–200)",
          concept: "A rectangle can be split into k identical side-by-side squares ONLY when its Length = k × Breadth! You can also cut any square in half along a mid-line to create two identical rectangles!",
          example: "3 identical 4 cm squares → 12 cm × 4 cm rectangle · 2 identical 5 cm squares → 10 cm × 5 cm rectangle.",
        },
        beats: [
          beat("Welcome to Level 2 — Sections 8.4 and 8.5! NCERT page 199 asks a clever puzzle: what dimensions must a rectangle have so it divides cleanly into 3 identical squares?"),
          beat("Start with one 4 cm by 4 cm cyan square, then attach a second green 4×4 square and a third yellow 4×4 square right beside it!"),
          beat("Look at the combined outer rectangle: the breadth stays 4 cm, while the total length becomes 3 × 4 = 12 centimetres!"),
          beat("So remember the exact rule: a rectangle splits into k identical squares in a row whenever Length = k × Breadth!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c8-84a-1", "3 identical 4×4 squares → 12 cm × 4 cm rectangle", 1100], color: "green" },
          { b: 3, at: 0.2, type: ["c8-84a-2", "General Rule: k squares in a row ⇔ Length = k × Breadth ✓", 1200], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 8.4 HOUSE, PERSON, EYES & EQUIDISTANT CIRCLE INTERSECTIONS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-8-4-house-equidistant",
        section: "8.4",
        sectionTitle: "8.4 House, Person & Equidistant Points",
        pill: "2. 8.4 House & Arcs",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 8.4 (pp. 206–210): Points Equidistant From A & B = Circle Intersections!",
          marks: [
            { shape: "rect", x: 115, y: 108, width: 170, height: 80, beat: 0, color: "cyan" },
            { shape: "circle", x: 115, y: 108, r: 5, beat: 0, color: "yellow" },
            { shape: "circle", x: 285, y: 108, r: 5, beat: 0, color: "yellow" },
            { shape: "label", x: 92, y: 114, text: "A", beat: 0, color: "yellow" },
            { shape: "label", x: 296, y: 114, text: "B", beat: 0, color: "yellow" },
            { shape: "line", x: 115, y: 108, x2: 200, y2: 32, beat: 1, color: "green" },
            { shape: "line", x: 285, y: 108, x2: 200, y2: 32, beat: 2, color: "green" },
            { shape: "circle", x: 200, y: 32, r: 7, beat: 2, color: "pink" },
            { shape: "label", x: 216, y: 38, text: "Peak P (PA = PB = 5 cm!)", beat: 2, color: "pink" },
            { shape: "label", x: 365, y: 66, text: "Equidistant Point Theorem:", beat: 1, color: "yellow" },
            { shape: "label", x: 365, y: 104, text: "• Circle(A, r) meets Circle(B, r)", beat: 2, color: "cyan" },
            { shape: "label", x: 365, y: 142, text: "• Intersection P has PA = PB = r!", beat: 3, color: "green" },
            { shape: "label", x: 365, y: 178, text: "Builds House, Person & Eyes ✓", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · House, Person & Equidistant Points (pp. 206–210)",
          concept: "To locate a point P at the EXACT same distance r from both A and B (PA = PB = r), swing equal-radius compass arcs from A and B — their intersection IS point P!",
          example: "House wall AB = 5 cm + 5 cm arcs from A & B → symmetrical roof peak P (equilateral △PAB)!",
        },
        beats: [
          beat("Look at NCERT's creative Figure it Out constructions — the House, the Person, and the Eyes! Start with the square house wall whose top beam AB is 5 cm long."),
          beat("How do we place roof peak P so BOTH roof edges are exactly 5 cm without guessing? Open your compass to 5 cm, place the needle on A, and swing an arc above AB!"),
          beat("Keep the compass locked at 5 cm, move the needle to B, and swing a second arc crossing the first at P! Because P lies on BOTH 5 cm circles, PA equals PB equals 5 cm!"),
          beat("Every compass-art figure in Section 8.4 — the House roof, the curved shoulders of the Person, and symmetric Eyes — relies on this exact Equidistant Circle-Intersection rule!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c8-84b-1", "Equal arcs from A & B cross at P → PA = PB = r ✓", 1200], color: "pink" },
          { b: 3, at: 0.2, type: ["c8-84b-2", "Powers House roofs, equilateral triangles & curved art!", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 8.5 EXPLORING DIAGONALS OF RECTANGLES AND SQUARES
      // -------------------------------------------------------------------
      {
        id: "l2-sec-8-5-diagonals",
        section: "8.5",
        sectionTitle: "8.5 Exploring Diagonals of Rectangles and Squares",
        pill: "3. 8.5 Diagonals Explored",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 8.5 (pp. 200–205): Equal, Bisecting — and 90° in a Square!",
          marks: [
            { shape: "rect", x: 46, y: 42, width: 170, height: 112, beat: 0, color: "cyan" },
            { shape: "line", x: 46, y: 154, x2: 216, y2: 42, beat: 0, color: "yellow" },
            { shape: "line", x: 46, y: 42, x2: 216, y2: 154, beat: 0, color: "pink" },
            { shape: "circle", x: 131, y: 98, r: 5, beat: 1, color: "green" },
            { shape: "label", x: 52, y: 184, text: "Rect: AC=BD & bisect", beat: 1, color: "cyan" },
            { shape: "rect", x: 278, y: 42, width: 112, height: 112, beat: 2, color: "green" },
            { shape: "line", x: 278, y: 154, x2: 390, y2: 42, beat: 2, color: "yellow" },
            { shape: "line", x: 278, y: 42, x2: 390, y2: 154, beat: 2, color: "yellow" },
            { shape: "label", x: 325, y: 88, text: "90°", beat: 2, color: "pink" },
            { shape: "label", x: 270, y: 184, text: "Square: AC ⊥ BD (90°!)", beat: 2, color: "green" },
            { shape: "label", x: 432, y: 66, text: "In BOTH Rect & Square:", beat: 1, color: "yellow" },
            { shape: "label", x: 432, y: 102, text: "• AC = BD & OA=OB=OC=OD", beat: 1, color: "white" },
            { shape: "label", x: 432, y: 140, text: "ONLY in a Square:", beat: 3, color: "pink" },
            { shape: "label", x: 432, y: 174, text: "• Diagonals cross at 90° & 45°!", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Section 8.5 Exploring Diagonals (pp. 200–205)",
          concept: "In EVERY rectangle & square: diagonals are EQUAL (AC = BD) and BISECT each other (OA = OB = OC = OD). In a SQUARE ONLY, diagonals ALSO intersect at 90° (AC ⊥ BD) and split each corner into 45° + 45°!",
          example: "A circle centred at O with radius OA passes cleanly through ALL 4 corners A, B, C, D!",
        },
        beats: [
          beat("In Section 8.5, draw both diagonals inside a Rectangle (left). Measure them carefully: diagonal AC and diagonal BD are ALWAYS equal in length!"),
          beat("Check where they cross at centre dot O: OA = OB = OC = OD! That means the diagonals BISECT each other — and a compass centred at O with radius OA passes cleanly through all 4 corners!"),
          beat("Now draw both diagonals inside a Square (middle)! Not only are they equal and bisecting — measure the centre angle with a protractor: in a Square, diagonals meet at an EXACT 90° right angle (AC ⊥ BD)!"),
          beat("And notice the corners of a Square: each diagonal splits the 90° corner cleanly in half into 45° + 45° (in a non-square rectangle, the diagonal splits 90° unequally, like 30° + 60°)!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c8-85a-1", "Rectangle & Square: AC = BD and OA = OB = OC = OD ✓", 1200], color: "yellow" },
          { b: 3, at: 0.2, type: ["c8-85a-2", "Square Bonus: AC ⊥ BD (90° at centre) & 45° corners ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 8.5 CONSTRUCTING A RECTANGLE GIVEN 1 SIDE & 1 DIAGONAL
      // -------------------------------------------------------------------
      {
        id: "l2-sec-8-5-side-diagonal",
        section: "8.5",
        sectionTitle: "8.5 Construct Rectangle From 1 Side & 1 Diagonal",
        pill: "4. 8.5 Side + Diagonal",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT pp. 201–204: Draw Rectangle Given AB = 5 cm & Diagonal AC = 7 cm!",
          marks: [
            { shape: "line", x: 95, y: 162, x2: 285, y2: 162, beat: 0, color: "yellow" },
            { shape: "label", x: 152, y: 188, text: "1) Base AB = 5 cm", beat: 0, color: "yellow" },
            { shape: "line", x: 285, y: 162, x2: 285, y2: 32, beat: 1, color: "cyan" },
            { shape: "label", x: 296, y: 118, text: "2) 90° ray", beat: 1, color: "cyan" },
            { shape: "line", x: 95, y: 162, x2: 285, y2: 52, beat: 2, color: "pink" },
            { shape: "circle", x: 285, y: 52, r: 6, beat: 2, color: "pink" },
            { shape: "label", x: 132, y: 98, text: "3) 7 cm arc → C!", beat: 2, color: "pink" },
            { shape: "line", x: 95, y: 162, x2: 95, y2: 52, beat: 3, color: "green" },
            { shape: "line", x: 95, y: 52, x2: 285, y2: 52, beat: 3, color: "green" },
            { shape: "label", x: 425, y: 82, text: "4) Copy BC at A → D", beat: 3, color: "green" },
            { shape: "label", x: 425, y: 122, text: "Join CD → ABCD ✓", beat: 3, color: "green" },
            { shape: "label", x: 425, y: 164, text: "Note: Diagonal > Side!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Constructing From 1 Side & 1 Diagonal (pp. 201–204)",
          concept: "Given ONLY base AB = 5 cm and diagonal AC = 7 cm (breadth unknown!): draw AB, erect a 90° ray at B, and swing a 7 cm compass arc from A to cut the ray at exact corner C!",
          example: "Once C is found, copy height BC onto a 90° ray at A to locate D and join CD!",
        },
        beats: [
          beat("Here is NCERT Section 8.5's star construction challenge! Build Rectangle ABCD given ONLY base AB = 5 cm and diagonal AC = 7 cm — notice breadth BC is NOT given!"),
          beat("Steps 1 & 2: Draw base AB equal to 5 cm with your ruler, then erect a tall 90 degree perpendicular ray straight up from corner B."),
          beat("Step 3 (The Compass Magic): Open your compass to the exact diagonal length (7 cm), set the needle on A, and swing a pink arc to cut that upright ray! The intersection IS corner C!"),
          beat("Step 4: Measure BC with your compass, mark the same height on a 90° ray at A to get D, and join C to D! Notice why a diagonal must ALWAYS be longer than either side — otherwise the arc could never reach the upright ray!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c8-85b-1", "7 cm arc from A cuts 90° ray at B → locates corner C!", 1200], color: "pink" },
          { b: 3, at: 0.2, type: ["c8-85b-2", "Copy height BC at A to find D, then join CD ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 8.5 WORKED FIGURE IT OUT (DIAGONAL + ANGLE CONSTRUCTION — 4-BEAT FLOW)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-8-5-figure-it-out",
        section: "8.5",
        sectionTitle: "8.5 Figure it Out (Diagonals & Angles)",
        pill: "5. 8.5 Figure it Out",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "NCERT 8.5 Figure it Out: Rectangle From Diagonal 6 cm & Angle 60°!",
          items: ["Draw AC=6cm, Mid O(3)", "Draw BD=6cm at 60°", "Join A-B-C-D → Rect ✓"],
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Section 8.5 Figure it Out (pp. 204–206)",
          concept: "Because rectangle diagonals are EQUAL and BISECT each other, drawing two 6 cm segments crossing at their midpoints (3 cm each side) at ANY angle (like 60°) and joining the 4 tips ALWAYS forms a rectangle! (At 90°, it forms a SQUARE!)",
          example: "Square with diagonal AC = 8 cm → half-diagonal OA = 4 cm, ∠CAB = 45°!",
        },
        beats: [
          beat("Let us solve NCERT's brilliant Figure it Out reverse challenge: Construct a rectangle whose diagonals are 6 cm long and cross each other at an angle of 60 degrees!"),
          beat("Step 1: Draw first diagonal AC = 6 cm with your ruler, and mark its exact midpoint O at 3 cm."),
          beat("Step 2: Place your protractor at O, mark a 60° line straight through O, and use your compass (3 cm each way from O) to mark B and D — making second diagonal BD = 6 cm!"),
          beat("Step 3: Connect the 4 outer tips A-B-C-D! Because OA = OB = OC = OD = 3 cm, all four corners are guaranteed 90° — and if you cross them at 90° instead of 60°, you get a perfect Square!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c8-85ex-1", "Two equal 6 cm segments bisecting at O (3 cm each) at 60°", 1200], color: "yellow" },
          { b: 3, at: 0.2, type: ["c8-85ex-2", "Join A-B-C-D → Rectangle! (At 90° → Square! ✓)", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 8.5 COMMON EXAM TRAPS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-8-5-traps",
        section: "8.5",
        sectionTitle: "8.5 Common Exam Traps",
        pill: "6. 8.5 Exam Traps",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Chapter 8 Exam Traps vs Precision Habits",
          pairs: [
            ["Calling tilted square a 'diamond'", "Rotated square is STILL a square!"],
            ["Saying rectangle diagonals are ⊥", "Only SQUARE diagonals meet at 90°!"],
            ["Measuring from plastic ruler edge", "ALWAYS start strictly at 0 mark!"],
          ],
        },
        textbookBox: {
          ref: "Exam Trap Check · Ch. 8 (Sections 8.1–8.5)",
          concept: "Remember: tilted squares are squares, only square diagonals meet at 90°, a diagonal is always longer than a side, and always measure from 0!",
        },
        beats: [
          beat("Check these three classic Chapter 8 traps! First, a square rotated 45 degrees is STILL a square — check its equal sides and 90° corners, never its tilt."),
          beat("Second, while BOTH rectangle and square diagonals are equal and bisect each other, ONLY a square's diagonals cross at 90 degrees!"),
          beat("Third, always measure from the 0 tick (not the ruler's plastic end), keep your pencil sharp, and hold your compass by its top knob!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c8-trap-1", "Rectangle diagonals: Equal & bisect (NOT 90° unless Square!)", 1200], color: "pink" },
          { b: 2, at: 0.2, type: ["c8-trap-2", "Sharp pencil + 0 mark + top compass knob = Full Marks ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 2 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l2-lab-constructions",
        section: "8.5",
        sectionTitle: "8.5 Level 2 Interactive Diagonal Circle Lab",
        pill: "7. Level 2 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done with Chapter 8 (Sections 8.1–8.5)? Ready for Practice & Chapter Test!",
        labType: "circle-radius-slider",
        labTitle: "Level 2 · Circumscribed Rectangle Circle & Diagonal Lab",
        labParams: { defaultA: 7, defaultB: 2 },
        beats: [
          beat("Test Section 8.5's circumscribed circle property in this Level 2 Lab! Set r = 3 (for half-diagonal OA = 3 cm) → diameter d = 6 cm (full diagonal AC = BD = 6 cm!), or set r = 7 cm for our 7 cm diagonal sweep!"),
          beat("Click Done whenever you are ready to tackle the full Chapter 8 Practice, Printable Worksheet, and Chapter Test!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["c8-l2-lab", "Level 2 Lab: Half-Diagonal OA = Radius r → Full Diagonal = 2r!", 900], color: "cyan" }],
      },
    ],
  },
};
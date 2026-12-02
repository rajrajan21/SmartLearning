// tools/model3/chapters/c6-deep-ch6.mjs
// Full Textbook-Depth Sub-Chapter Module — NCERT Class 6 Ganita Prakash
// Chapter 6: Perimeter and Area (ALL Sections 6.1 through 6.3, pp. 129–150)
// Strictly validated against ChalkVisual.tsx (720x210, green|yellow|cyan|pink|white, polygon [[x,y]], flow<=3, compare<=34ch)

import { beat } from "./c6-part1-ch1-ch2.mjs";

export const CH6_DEEP = {
  id: "cbse-6-maths-perimeter-and-area",
  chapter: "perimeter-and-area",
  title: "Perimeter and Area",
  textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 6 Perimeter and Area (Sections 6.1–6.3)",
  levels: {
    "1": [
      // -------------------------------------------------------------------
      // 6.1 PERIMETER OF CLOSED FIGURES, RECTANGLES & SQUARES
      // -------------------------------------------------------------------
      {
        id: "l1-sec-6-1-perimeter-basics",
        section: "6.1",
        sectionTitle: "6.1 Perimeter (Polygons, Rectangles & Squares)",
        pill: "1. 6.1 Perimeter Basics",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 6.1 (pp. 129–131): Perimeter = Total Distance Around the Boundary",
          marks: [
            { shape: "rect", x: 48, y: 42, width: 215, height: 108, beat: 0, color: "yellow" },
            { shape: "label", x: 122, y: 32, text: "l = 12 cm", beat: 0, color: "yellow" },
            { shape: "label", x: 274, y: 100, text: "b = 8 cm", beat: 0, color: "pink" },
            { shape: "label", x: 54, y: 178, text: "P = 2×(12+8) = 40 cm", beat: 1, color: "green" },
            { shape: "polygon", points: [[425, 42], [520, 150], [372, 150]], beat: 2, color: "cyan" },
            { shape: "label", x: 374, y: 178, text: "Triangle: a + b + c", beat: 2, color: "cyan" },
            { shape: "rect", x: 575, y: 56, width: 92, height: 92, beat: 3, color: "green" },
            { shape: "label", x: 562, y: 178, text: "Square: 4×1m=4m", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 6 · Section 6.1 Perimeter (pp. 129–131)",
          concept: "Perimeter is the total length along the outer boundary of ANY closed figure. Triangle: a + b + c · Rectangle: P = 2 × (l + b) · Square: P = 4 × side.",
          example: "12 cm × 8 cm rectangle → 40 cm · Debojeet's 1 m square photo frame → 4 × 1 m = 4 m of wood.",
        },
        tip: "Think of an ant walking all the way around the outside border — never through the middle!",
        beats: [
          beat("Hello everyone, and welcome to Chapter 6: Perimeter and Area! Perimeter is simply the total distance you walk all the way around the outer boundary of any closed figure."),
          beat("Look at NCERT page 130: a 12 centimetre by 8 centimetre rectangle has two opposite lengths and two opposite breadths. One half-walk is 12 + 8 = 20 cm, so both halves give Perimeter = 2 × 20 = 40 cm!"),
          beat("For ANY triangle or irregular polygon whose sides differ, just add every outer side together: a plus b plus c!"),
          beat("For a Square with 4 equal sides — like Debojeet's 1 metre square photo frame on page 131 — multiply 4 times the side length: 4 × 1 m = 4 metres of wooden strip!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c6-61a-1", "Rectangle: P = 2 × (l + b) = 2 × (12 + 8) = 40 cm", 1100], color: "yellow" },
          { b: 3, at: 0.2, type: ["c6-61a-2", "Triangle: a + b + c  |  Square: 4 × side", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 6.1 REGULAR POLYGONS & RESHAPING A WIRE
      // -------------------------------------------------------------------
      {
        id: "l1-sec-6-1-polygons-wire",
        section: "6.1",
        sectionTitle: "6.1 Regular Polygons & Wire Reshaping",
        pill: "2. 6.1 Polygons & Wire",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT p. 132 Q2 (16 cm Wire) & Q5 (36 cm Regular Polygons: P = n × side)",
          marks: [
            { shape: "label", x: 34, y: 36, text: "Q2 Wire: 5×3 Rectangle (P=16 cm) → Square side = 16 ÷ 4 = 4 cm", beat: 0, color: "yellow" },
            { shape: "rect", x: 64, y: 68, width: 92, height: 92, beat: 1, color: "cyan" },
            { shape: "label", x: 56, y: 186, text: "Square: 36÷4=9", beat: 1, color: "cyan" },
            { shape: "polygon", points: [[325, 64], [390, 160], [260, 160]], beat: 2, color: "green" },
            { shape: "label", x: 252, y: 186, text: "Eq. △: 36÷3=12", beat: 2, color: "green" },
            { shape: "polygon", points: [[525, 68], [580, 68], [608, 114], [580, 160], [525, 160], [497, 114]], beat: 3, color: "pink" },
            { shape: "label", x: 478, y: 186, text: "Hexagon: 36÷6=6", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 6 · Page 132 Figure it Out Q2 & Q5",
          concept: "For ANY Regular Polygon with n equal sides: Perimeter = n × side, and Side = Perimeter ÷ n! Straightening and re-bending a wire NEVER changes its Perimeter!",
          example: "36 cm string → Square (9 cm), Equilateral Triangle (12 cm), Regular Hexagon (6 cm).",
        },
        beats: [
          beat("Look at two classic NCERT page 132 wire problems! First, Q2: a wire forms a 5 cm by 3 cm rectangle, so total wire length is 2 × (5 + 3) = 16 cm. Re-bending that SAME wire into a square gives 16 ÷ 4 = 4 cm per side!"),
          beat("Now solve Q5 with a 36 centimetre string! Because regular polygons have ALL sides equal, simply divide 36 by the number of sides! For a Square (4 sides): 36 ÷ 4 = 9 centimetres per side."),
          beat("Re-bend the exact same 36 cm string into an Equilateral Triangle (3 equal sides): 36 ÷ 3 = 12 centimetres per side!"),
          beat("Finally, bend it into a Regular Hexagon (6 equal sides): 36 ÷ 6 = 6 centimetres per side! Notice: more equal sides means each individual side gets shorter!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["c6-61b-1", "Regular Polygon: P = n × side  |  Side = P ÷ n", 1100], color: "yellow" },
          { b: 3, at: 0.2, type: ["c6-61b-2", "36 cm String: Square 9 · Triangle 12 · Hexagon 6 cm ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 6.1 WORKED FIGURE IT OUT: FENCING COST & 3-ROUND ROPE
      // -------------------------------------------------------------------
      {
        id: "l1-sec-6-1-fencing-rope",
        section: "6.1",
        sectionTitle: "6.1 Fencing Cost & Multi-Round Rope",
        pill: "3. 6.1 Fencing & Rope",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT p. 132 Q6 (3-Round Rope) & Q4 (Fencing Cost at ₹40/m)",
          marks: [
            { shape: "rect", x: 56, y: 46, width: 215, height: 112, beat: 0, color: "green" },
            { shape: "label", x: 96, y: 98, text: "Farm 230m × 160m", beat: 0, color: "white" },
            { shape: "rect", x: 48, y: 38, width: 231, height: 128, beat: 1, color: "yellow" },
            { shape: "rect", x: 40, y: 30, width: 247, height: 144, beat: 1, color: "cyan" },
            { shape: "label", x: 325, y: 48, text: "Q6 (3 rounds): 1 lap = 2×(230+160) = 780 m", beat: 1, color: "green" },
            { shape: "label", x: 325, y: 88, text: "Total Rope = 3 × 780 m = 2,340 m ✓", beat: 1, color: "cyan" },
            { shape: "label", x: 325, y: 136, text: "Q4 Park (150m × 120m): P = 2×270 = 540 m", beat: 2, color: "yellow" },
            { shape: "label", x: 325, y: 176, text: "Cost @ ₹40/m: 54×4=216 → ₹21,600 ✓", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 6 · Page 132 Figure it Out Q4 & Q6",
          concept: "Multiple rounds of rope = Rounds × Perimeter. Fencing cost = Perimeter × Rate per metre!",
          example: "Q6: 3 × 780 m = 2,340 m · Q4: 540 m × ₹40/m = ₹21,600.",
        },
        beats: [
          beat("Let us solve two exam-favourite NCERT word problems from page 132! First, Q6: a farmer fences a 230 metre by 160 metre field using 3 full rounds of rope."),
          beat("One round equals 2 × (230 + 160) = 2 × 390 = 780 metres. Wrapping 3 stacked rounds needs 3 × 780 = 2,340 metres of rope!"),
          beat("Now solve Q4: a rectangular city park is 150 m long and 120 m wide, and fencing costs ₹40 per metre. First find Perimeter: 2 × (150 + 120) = 2 × 270 = 540 metres!"),
          beat("Multiply 540 m by ₹40 using a crisp mental trick: 54 × 4 = 216, then attach the two zeros → ₹21,600 total fencing cost!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c6-61c-1", "Q6: 3 Rounds × 780 m = 2,340 m rope ✓", 1100], color: "cyan" },
          { b: 3, at: 0.2, type: ["c6-61c-2", "Q4: 540 m × ₹40/m = ₹21,600 ✓", 1100], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 6.1 MISSING SIDES & RECTILINEAR L-SHAPE PERIMETER
      // -------------------------------------------------------------------
      {
        id: "l1-sec-6-1-missing-sides",
        section: "6.1",
        sectionTitle: "6.1 Missing Sides & L-Shape Perimeter",
        pill: "4. 6.1 Missing Sides",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 6.1: Half-Perimeter Shortcut & Rectilinear L-Shape Boundaries!",
          marks: [
            { shape: "polygon", points: [[64, 38], [174, 38], [174, 102], [274, 102], [274, 168], [64, 168]], beat: 0, color: "cyan" },
            { shape: "label", x: 102, y: 30, text: "6 m", beat: 0, color: "yellow" },
            { shape: "label", x: 212, y: 94, text: "4 m", beat: 1, color: "yellow" },
            { shape: "label", x: 148, y: 190, text: "Bottom = 6 + 4 = 10 m", beat: 1, color: "green" },
            { shape: "label", x: 26, y: 106, text: "7m", beat: 0, color: "pink" },
            { shape: "label", x: 284, y: 140, text: "3m", beat: 1, color: "pink" },
            { shape: "label", x: 345, y: 50, text: "Missing vertical step = 7 − 3 = 4 m!", beat: 1, color: "pink" },
            { shape: "label", x: 345, y: 94, text: "L-Shape P = 10+7+6+4+4+3 = 34 m", beat: 2, color: "green" },
            { shape: "label", x: 345, y: 136, text: "Shortcut: Same as 10×7 box (2×17=34)!", beat: 2, color: "cyan" },
            { shape: "label", x: 345, y: 180, text: "Q1 Reverse: P=36, b=7 → l = 18−7 = 11!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 6 · Page 132 Q1 & Rectilinear Missing Sides",
          concept: "In any rectilinear L-shape, top horizontal pieces ALWAYS sum to the full bottom, and right vertical pieces ALWAYS sum to the full left! For a reverse rectangle: l = (P ÷ 2) − b.",
          example: "L-shape (10 m wide, 7 m tall) → missing step = 7 − 3 = 4 m → P = 34 m (= full 10×7 box!).",
        },
        beats: [
          beat("How do we find the Perimeter of a rectilinear L-shaped courtyard when one inner side is unlabelled? Look at the cyan L-shape: full left height is 7 m, top width is 6 m."),
          beat("Use opposite-side balance! Horizontal: top pieces 6 m and 4 m add up to the full bottom of 10 m. Vertical: right height 3 m plus the missing inner vertical step must equal 7 m — so the missing step is 7 − 3 = 4 m!"),
          beat("Now add every outer edge: 10 + 7 + 6 + 4 + 4 + 3 = 34 metres! Notice a genius shortcut: pushing the recessed corner outward gives the EXACT same perimeter as a full 10 × 7 rectangle (2 × 17 = 34 m)!"),
          beat("And remember NCERT Q1's Half-Perimeter reverse trick for rectangles: if P = 36 cm and b = 7 cm, cut P in half (18 cm = l + b), then subtract 7 to get l = 11 cm!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c6-61d-1", "Missing vertical step = 7 − 3 = 4 m → P = 34 m ✓", 1100], color: "green" },
          { b: 3, at: 0.2, type: ["c6-61d-2", "Reverse Rectangle: l = (P ÷ 2) − b = 18 − 7 = 11 cm ✓", 1200], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 6.2 AREA OF RECTANGLES & SQUARES (UNIT SQUARES)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-6-2-area-grid",
        section: "6.2",
        sectionTitle: "6.2 Area (Unit Squares, Rectangle & Square)",
        pill: "5. 6.2 Area = Unit Squares",
        kind: "chalkboard",
        visual: { kind: "area-grid", title: "Section 6.2: Area = Counting 1×1 Unit Squares Inside!" },
        textbookBox: {
          ref: "NCERT Ch. 6 · Section 6.2 Area (pp. 134–136)",
          concept: "Area is the amount of flat surface enclosed inside a closed figure, measured in square units (sq cm or sq m). Rectangle Area = l × b · Square Area = side × side (s²).",
          example: "6 cm × 4 cm rectangle → 24 sq cm · 5 cm square → 5 × 5 = 25 sq cm.",
        },
        tip: "Golden Unit Rule: Boundary/Fence = cm or m · Flat Floor/Paint/Grass = sq cm or sq m!",
        beats: [
          beat("Welcome to Section 6.2: Area! While Perimeter walks the outside fence, Area measures the entire flat surface covered INSIDE — counted in 1-by-1 unit squares!"),
          beat("Look at our chalkboard grid: 6 unit squares across in each row, and 4 neat rows top-to-bottom. Counting by rows gives 6 × 4 = 24 square units — proving Rectangle Area = length × breadth!"),
          beat("For a Square where length and breadth are equal (say side 5 cm), Square Area = side × side = 5 × 5 = 25 square centimetres!"),
          beat("Never forget the unit difference: Perimeter uses plain linear units (cm, m), while Area ALWAYS uses square units (sq cm, sq m)!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c6-62a-1", "Rectangle Area = l × b  |  Square Area = s × s", 1100], color: "green" },
          { b: 3, at: 0.2, type: ["c6-62a-2", "Perimeter → cm / m   |   Area → sq cm / sq m ✓", 1100], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 6.2 UNIT CONVERSIONS & WORKED TILING / CARPET PROBLEM (4-BEAT FLOW)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-6-2-tiling-units",
        section: "6.2",
        sectionTitle: "6.2 Unit Conversions & Tiling Problems",
        pill: "6. 6.2 Tiling & Units",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "Section 6.2 Figure it Out: Tiling a 6 m × 4 m Floor!",
          items: ["1 sq m = 10,000 sq cm", "Floor = 240,000 sq cm", "Tiles = 240k÷2500 = 96"],
        },
        textbookBox: {
          ref: "NCERT Ch. 6 · Tiling, Carpet & Square Unit Conversions (pp. 136–139)",
          concept: "Since 1 m = 100 cm, 1 sq m = 100 cm × 100 cm = 10,000 sq cm! Always convert floor and tile dimensions to the SAME unit before dividing: Number of Tiles = Floor Area ÷ Tile Area.",
          example: "Floor 6 m × 4 m (600 cm × 400 cm = 2,40,000 sq cm) ÷ 50 cm × 50 cm tile (2,500 sq cm) = 96 tiles!",
        },
        beats: [
          beat("Let us solve a classic CBSE Class 6 tiling problem! A classroom floor is 6 m long and 4 m wide. How many square marble tiles of side 50 cm are needed to cover it?"),
          beat("Step 1 (Watch the Unit Conversion!): Since 1 m = 100 cm, 1 square metre is 100 cm × 100 cm = 10,000 square centimetres — NOT 100 sq cm! Convert the floor to centimetres: 600 cm × 400 cm."),
          beat("Step 2: Multiply to find both areas in square centimetres: Floor Area = 600 × 400 = 2,40,000 sq cm, and One Tile Area = 50 × 50 = 2,500 sq cm!"),
          beat("Step 3: Divide Floor Area by Tile Area: 2,40,000 ÷ 2,500 = 2,400 ÷ 25 = 96 tiles! (Quick mental check: 4 tiles of 50 cm fit inside 1 sq m, so 24 sq m × 4 = 96 tiles ✓!)"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c6-62b-1", "1 sq m = 100 cm × 100 cm = 10,000 sq cm (NOT 100!)", 1200], color: "yellow" },
          { b: 3, at: 0.2, type: ["c6-62b-2", "Tiles = 2,40,000 ÷ 2,500 = 96 tiles ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 6.2 ESTIMATING IRREGULAR CURVED SHAPES ON 1 CM × 1 CM GRID
      // -------------------------------------------------------------------
      {
        id: "l1-sec-6-2-irregular-grid",
        section: "6.2",
        sectionTitle: "6.2 Irregular Curved Regions on a Grid",
        pill: "7. 6.2 Irregular Grid",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT p. 144: Estimating Leaves & Curved Shapes on a 1 cm × 1 cm Grid",
          marks: [
            { shape: "rect", x: 52, y: 38, width: 46, height: 46, beat: 0, color: "green" },
            { shape: "label", x: 112, y: 68, text: "Full square → Count as 1", beat: 0, color: "green" },
            { shape: "rect", x: 52, y: 98, width: 46, height: 46, beat: 1, color: "cyan" },
            { shape: "label", x: 112, y: 128, text: "More than half → Count as 1", beat: 1, color: "cyan" },
            { shape: "polygon", points: [[422, 84], [468, 84], [422, 38]], beat: 2, color: "yellow" },
            { shape: "label", x: 482, y: 68, text: "Exact half → Count ½", beat: 2, color: "yellow" },
            { shape: "polygon", points: [[422, 144], [446, 144], [422, 122]], beat: 2, color: "pink" },
            { shape: "label", x: 482, y: 132, text: "Less than half → Ignore (0)", beat: 2, color: "pink" },
            { shape: "label", x: 76, y: 184, text: "Example: 6 full + 3 (>half) + 4 (half) = 6 + 3 + 2 = 11 sq cm!", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 6 · Estimating Irregular Regions (p. 144)",
          concept: "Trace curved shapes (like leaves or footprints) onto 1 cm × 1 cm squared paper: Full = 1 · More than half = 1 · Exact half = ½ · Less than half = 0 (ignore).",
          example: "6 full + 3 more-than-half + 4 exact halves = 6 + 3 + 2 = 11 sq cm.",
        },
        beats: [
          beat("How do we find the area of a curved leaf or handprint when there is no length-times-breadth formula? Trace it onto 1 cm by 1 cm graph paper and use NCERT's 4-step grid rule!"),
          beat("First, count every completely FULL square inside the outline as 1 sq cm. Second, count every square that is MORE than half covered as 1 sq cm too."),
          beat("Third, count every EXACT half-covered square as ½ sq cm (so two halves make 1 full square). Fourth, completely ignore tiny corners covering LESS than half a square (count as 0)!"),
          beat("Check our example: 6 full squares + 3 more-than-half squares + 4 halves (= 2) gives an accurate estimate of 11 square centimetres!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c6-62c-1", "Grid Rule: Full = 1 · >Half = 1 · Half = ½ · <Half = 0", 1200], color: "yellow" },
          { b: 3, at: 0.2, type: ["c6-62c-2", "Estimate = 6 + 3 + (4 × ½) = 11 sq cm ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 6.2 SAME PERIMETER ≠ SAME AREA & SAME AREA ≠ SAME PERIMETER
      // -------------------------------------------------------------------
      {
        id: "l1-sec-6-2-perim-vs-area",
        section: "6.2",
        sectionTitle: "6.2 Same Perimeter ≠ Same Area (Both Ways!)",
        pill: "8. 6.2 Same P ≠ Same A",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT p. 137: Both Directions — Perimeter & Area Are Independent!",
          marks: [
            { shape: "rect", x: 34, y: 32, width: 315, height: 150, beat: 0, color: "yellow" },
            { shape: "label", x: 50, y: 58, text: "SAME Perimeter = 16 cm:", beat: 0, color: "yellow" },
            { shape: "label", x: 50, y: 92, text: "7 × 1 → Area = 7 sq cm", beat: 0, color: "white" },
            { shape: "label", x: 50, y: 124, text: "5 × 3 → Area = 15 sq cm", beat: 1, color: "cyan" },
            { shape: "label", x: 50, y: 158, text: "4 × 4 → Area = 16 (MAX! ★)", beat: 1, color: "green" },
            { shape: "rect", x: 372, y: 32, width: 315, height: 150, beat: 2, color: "pink" },
            { shape: "label", x: 388, y: 58, text: "SAME Area = 12 sq cm:", beat: 2, color: "pink" },
            { shape: "label", x: 388, y: 92, text: "12 × 1 → P = 26 cm (Longest!)", beat: 2, color: "white" },
            { shape: "label", x: 388, y: 124, text: "6 × 2  → P = 16 cm", beat: 3, color: "cyan" },
            { shape: "label", x: 388, y: 158, text: "4 × 3  → P = 14 cm (Compact!)", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 6 · Page 137 Same Area vs Same Perimeter",
          concept: "Two shapes with the SAME perimeter can have totally different areas (square maximizes area!). Conversely, two shapes with the SAME area can have totally different perimeters (skinny strips maximize perimeter!).",
          example: "P = 16 → Areas 7, 12, 15, 16 · Area = 12 → Perimeters 26, 16, 14!",
        },
        beats: [
          beat("One of the most important lessons in Chapter 6 is that Perimeter and Area do NOT determine each other! Look at the left box where EVERY rectangle has Perimeter 16 cm: 7×1 has area only 7 sq cm."),
          beat("Make the sides more balanced — 5×3 gives area 15 sq cm, and the 4×4 Square reaches the MAXIMUM possible area of 16 sq cm!"),
          beat("Now look at the right box — the exact opposite! Every rectangle holds the SAME Area of 12 sq cm, yet a skinny 12×1 strip has a giant perimeter of 26 cm!"),
          beat("Pack those same 12 tiles tightly into 6×2 (P = 16 cm) or 4×3 (P = 14 cm) — compact shapes hide touching edges inside and shrink the perimeter!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c6-62d-1", "Fixed Perimeter → Square traps MAXIMUM Area!", 1100], color: "yellow" },
          { b: 3, at: 0.2, type: ["c6-62d-2", "Fixed Area → Skinny = Max P · Compact = Min P ✓", 1100], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 1 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l1-lab-perim-area",
        section: "6.2",
        sectionTitle: "6.2 Level 1 Interactive Grid Lab",
        pill: "9. Level 1 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done exploring Level 1 (Sections 6.1–6.2)? Move to Level 2 (Tracks, L-Shapes, Section 6.3 Triangles & Area Mazes)!",
        labType: "area-perimeter-grid",
        labTitle: "Perimeter & Area · Live Rectangle Builder",
        labParams: { defaultA: 6, defaultB: 4 },
        beats: [
          beat("Test our discovery live in the Grid Lab! Compare 6×2 (P=16, A=12) against 4×3 (P=14, A=12), and compare 5×3 (P=16, A=15) against 4×4 (P=16, A=16)!"),
          beat("Click Done whenever you are ready for Level 2: Akshi & Toshi Tracks, Section 6.3 Triangles, Composite Shapes & Area Mazes!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["c6-l1-lab", "Interactive Lab: Compare Same P vs Same Area Live!", 900], color: "pink" }],
      },
    ],

    "2": [
      // -------------------------------------------------------------------
      // 6.1 WORKED FIGURE IT OUT: AKSHI & TOSHI RUNNING TRACKS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-6-1-akshi-toshi",
        section: "6.1",
        sectionTitle: "6.1 Akshi & Toshi Running Tracks (p. 133)",
        pill: "1. 6.1 Running Tracks",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT p. 133: Outer Track (5 Laps) vs Inner Track (7 Laps)!",
          marks: [
            { shape: "rect", x: 40, y: 34, width: 240, height: 138, beat: 0, color: "cyan" },
            { shape: "rect", x: 80, y: 62, width: 160, height: 82, beat: 0, color: "green" },
            { shape: "label", x: 92, y: 54, text: "Akshi 70×40 (220m)", beat: 0, color: "cyan" },
            { shape: "label", x: 92, y: 108, text: "Toshi 60×30 (180m)", beat: 0, color: "green" },
            { shape: "label", x: 320, y: 54, text: "Akshi: 5 × 220 m = 1,100 m", beat: 1, color: "cyan" },
            { shape: "label", x: 320, y: 96, text: "Toshi: 7 × 180 m = 1,260 m ★", beat: 2, color: "green" },
            { shape: "label", x: 320, y: 138, text: "Toshi wins by 1,260 − 1,100 = 160 m!", beat: 2, color: "yellow" },
            { shape: "label", x: 320, y: 180, text: "1,000 m on Akshi = 4 laps (880m) + 120m", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 6 · Page 133 Akshi & Toshi Running Tracks",
          concept: "Total Distance = Laps × Perimeter of 1 Lap. Never judge by track size alone — more laps on an inner track can beat fewer laps on an outer track!",
          example: "Akshi: 5 × 220 m = 1,100 m vs Toshi: 7 × 180 m = 1,260 m (Toshi leads by 160 m!).",
        },
        beats: [
          beat("Welcome to Level 2! Let us solve NCERT's famous page 133 Running Tracks puzzle: Akshi runs on the outer 70 m × 40 m track (1 lap = 220 m), while Toshi runs on the inner 60 m × 30 m track (1 lap = 180 m)."),
          beat("Akshi completes 5 rounds: 5 × 220 = 1,100 metres."),
          beat("Toshi completes 7 rounds: 7 × 180 = 1,260 metres! Even though Toshi's track is smaller, Toshi ran 160 metres FARTHER than Akshi!"),
          beat("Check NCERT's position question too: where is Akshi after running 1,000 m? Four full laps cover 4 × 220 = 880 m, so she is 1,000 − 880 = 120 m into her 5th lap!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c6-61r-1", "Akshi (1,100 m) vs Toshi (1,260 m) → Toshi +160 m!", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["c6-61r-2", "1,000 m = 4 full laps (880 m) + 120 m ✓", 1100], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 6.2 COMPOSITE L-SHAPES (2 METHODS) & HOUSE FLOOR PLANS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-6-2-lshape-floorplan",
        section: "6.2",
        sectionTitle: "6.2 L-Shapes (2 Ways) & Floor Plans",
        pill: "2. 6.2 L-Shapes & Plans",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT p. 138 (Two-Method L-Shape) & p. 146 (House Floor Plans)",
          marks: [
            { shape: "polygon", points: [[56, 36], [176, 36], [176, 106], [266, 106], [266, 174], [56, 174]], beat: 0, color: "cyan" },
            { shape: "line", x: 56, y: 106, x2: 176, y2: 106, beat: 1, color: "yellow" },
            { shape: "label", x: 82, y: 78, text: "A: 6×4=24", beat: 1, color: "yellow" },
            { shape: "label", x: 118, y: 148, text: "B: 10×3=30", beat: 1, color: "cyan" },
            { shape: "label", x: 315, y: 56, text: "Method 1 (Split): 24 + 30 = 54 sq m", beat: 1, color: "green" },
            { shape: "label", x: 315, y: 100, text: "Method 2 (Cutout): (10×7)−(4×4) = 54", beat: 2, color: "pink" },
            { shape: "label", x: 315, y: 148, text: "House Plan: Hall(5×4) + Room(4×4)", beat: 3, color: "yellow" },
            { shape: "label", x: 315, y: 182, text: "= 20 + 16 = 36 sq m total ✓", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 6 · p. 138 L-Shapes & pp. 146–147 House Floor Plans",
          concept: "Find composite rectilinear area TWO ways: (1) Split into rectangles & ADD, or (2) Full outer bounding box MINUS the missing corner! Apply the same room-by-room sum to house plans!",
          example: "L-Shape: 24 + 30 = 54 sq m = 70 − 16 · House Plan: Hall (20) + Room (16) = 36 sq m.",
        },
        beats: [
          beat("Look at NCERT page 138: how do smart students solve any L-shaped area with 100% accuracy? Solve with Method 1, then cross-check with Method 2!"),
          beat("Method 1 (Split & Add): draw one horizontal cut to create Box A (6 × 4 = 24 sq m) and Box B (10 × 3 = 30 sq m). Add them: 24 + 30 = 54 sq m!"),
          beat("Method 2 (Big Box Minus Cutout): imagine the complete 10 × 7 outer box (70 sq m) and subtract the missing 4 × 4 corner (16 sq m): 70 − 16 ALSO equals 54 sq m!"),
          beat("Use the exact same idea on Charan's and Sharan's House Floor Plans (pp. 146–147): compute each room (Hall 5×4 = 20, Bedroom 4×4 = 16) and add to get 36 sq m!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c6-62l-1", "Method 1 (Split): 24 + 30 = 54 sq m", 1000], color: "green" },
          { b: 2, at: 0.2, type: ["c6-62l-2", "Method 2 (Cutout): 70 − 16 = 54 sq m (Verified! ✓)", 1100], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 6.3 AREA OF A TRIANGLE (DIAGONAL SPLIT & GENERAL TRIANGLE!)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-6-3-triangle-area",
        section: "6.3",
        sectionTitle: "6.3 Area of a Triangle",
        pill: "3. 6.3 Area of Triangle",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 6.3 (pp. 142–143): Diagonal Split → Area(△) = ½ × base × height!",
          marks: [
            { shape: "rect", x: 46, y: 42, width: 200, height: 112, beat: 0, color: "cyan" },
            { shape: "line", x: 46, y: 154, x2: 246, y2: 42, beat: 1, color: "yellow" },
            { shape: "label", x: 115, y: 178, text: "base = 6 cm", beat: 0, color: "cyan" },
            { shape: "label", x: 18, y: 102, text: "4", beat: 0, color: "pink" },
            { shape: "label", x: 145, y: 132, text: "12 sq cm", beat: 1, color: "green" },
            { shape: "rect", x: 315, y: 42, width: 170, height: 112, beat: 2, color: "cyan" },
            { shape: "polygon", points: [[315, 154], [485, 154], [385, 42]], beat: 2, color: "green" },
            { shape: "line", x: 385, y: 42, x2: 385, y2: 154, beat: 2, color: "yellow" },
            { shape: "label", x: 342, y: 178, text: "ANY △ = ½ × Rect!", beat: 2, color: "green" },
            { shape: "label", x: 515, y: 78, text: "Area of △ =", beat: 3, color: "yellow" },
            { shape: "label", x: 515, y: 116, text: "½ × base × height", beat: 3, color: "green" },
            { shape: "label", x: 515, y: 154, text: "= ½ × 6 × 4 = 12 ✓", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 6 · Section 6.3 Area of a Triangle (pp. 142–143)",
          concept: "A diagonal splits any rectangle into TWO congruent right triangles, so each right triangle has Area = ½ × Rectangle! Even for a non-right triangle, dropping a perpendicular height splits it into two right triangles — so Area = ½ × base × height ALWAYS!",
          example: "Base = 6 cm, Height = 4 cm → Area = ½ × 6 × 4 = 12 sq cm.",
        },
        beats: [
          beat("Welcome to Section 6.3: Area of a Triangle! Look at the 6 cm by 4 cm rectangle on the left — its full area is 6 × 4 = 24 square centimetres."),
          beat("Slice straight along the yellow diagonal like cutting a sandwich! Both right triangles are identical (congruent) halves, so each triangle has area ½ × 24 = 12 square centimetres!"),
          beat("Now look at the tilted green triangle in the middle: drop a straight yellow height line from the top vertex! That splits it into a left right-triangle (half the left box) plus a right right-triangle (half the right box) — STILL exact half of the enclosing rectangle!"),
          beat("That proves the universal formula for EVERY triangle: Area = ½ × base × height! Always use the perpendicular height, never a slanted side!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c6-63a-1", "Diagonal splits rectangle into 2 congruent triangles!", 1100], color: "yellow" },
          { b: 3, at: 0.2, type: ["c6-63a-2", "Universal Formula: Area(△) = ½ × base × height ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 6.3 COMPOSITE FIGURES (RECTANGLES + TRIANGLES)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-6-3-composite-shapes",
        section: "6.3",
        sectionTitle: "6.3 Composite Figures (Rectangles + Triangles)",
        pill: "4. 6.3 Composite Figures",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT p. 144–145: Split Complex Shapes Into Rectangles + Triangles!",
          marks: [
            { shape: "rect", x: 90, y: 92, width: 180, height: 84, beat: 0, color: "cyan" },
            { shape: "polygon", points: [[90, 92], [270, 92], [180, 32]], beat: 0, color: "green" },
            { shape: "line", x: 180, y: 32, x2: 180, y2: 92, beat: 1, color: "yellow" },
            { shape: "label", x: 152, y: 140, text: "6 × 4 = 24", beat: 1, color: "cyan" },
            { shape: "label", x: 188, y: 74, text: "h=3", beat: 1, color: "yellow" },
            { shape: "label", x: 330, y: 58, text: "1) Wall Rectangle = 6 × 4 = 24 sq cm", beat: 1, color: "cyan" },
            { shape: "label", x: 330, y: 104, text: "2) Roof Triangle = ½ × 6 × 3 = 9 sq cm", beat: 2, color: "green" },
            { shape: "label", x: 330, y: 152, text: "Total Area = 24 + 9 = 33 sq cm ✓", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 6 · Figure it Out Composite Polygons (pp. 144–145)",
          concept: "Break any house, arrow, boat, or trapezium silhouette into clean non-overlapping rectangles and triangles, find each part's area, and sum them!",
          example: "House front: 6×4 wall (24) + triangle roof base 6, height 3 (9) → Total = 33 sq cm.",
        },
        beats: [
          beat("On pages 144–145, NCERT gives composite shapes like houses, arrows, and trapeziums on squared grids! Never guess — slice them cleanly into rectangles and triangles!"),
          beat("Part 1 (Cyan Wall): The rectangular base is 6 cm wide and 4 cm tall, giving 6 × 4 = 24 square centimetres."),
          beat("Part 2 (Green Roof Triangle): It shares the exact same base of 6 cm and rises to a perpendicular height of 3 cm: Area = ½ × 6 × 3 = ½ × 18 = 9 square centimetres!"),
          beat("Add both pieces together: 24 + 9 = 33 square centimetres total area!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c6-63b-1", "Roof Triangle = ½ × 6 × 3 = 9 sq cm", 1000], color: "green" },
          { b: 3, at: 0.2, type: ["c6-63b-2", "Composite Total = 24 + 9 = 33 sq cm ✓", 1100], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 6.3 NCERT AREA MAZE PUZZLES (pp. 148–149)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-6-3-area-mazes",
        section: "6.3",
        sectionTitle: "6.3 NCERT Area Maze Puzzles",
        pill: "5. 6.3 Area Mazes",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT pp. 148–149: Deduce Missing Area Using Shared Edges!",
          marks: [
            { shape: "rect", x: 56, y: 48, width: 140, height: 112, beat: 0, color: "cyan" },
            { shape: "rect", x: 196, y: 48, width: 196, height: 112, beat: 0, color: "green" },
            { shape: "label", x: 86, y: 108, text: "Area = 20", beat: 0, color: "cyan" },
            { shape: "label", x: 108, y: 38, text: "5 cm", beat: 0, color: "yellow" },
            { shape: "label", x: 274, y: 38, text: "7 cm", beat: 0, color: "yellow" },
            { shape: "label", x: 262, y: 108, text: "Area = ?", beat: 0, color: "pink" },
            { shape: "label", x: 432, y: 70, text: "Step 1: Height = 20 ÷ 5 = 4 cm", beat: 1, color: "yellow" },
            { shape: "label", x: 432, y: 114, text: "Step 2: Shared wall = 4 cm!", beat: 2, color: "cyan" },
            { shape: "label", x: 432, y: 158, text: "Step 3: Area = 7 × 4 = 28 sq cm ✓", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 6 · Pages 148–149 Area Maze Puzzles",
          concept: "When two rectangles sit side-by-side sharing a vertical wall, they have the EXACT same height! Use the known box to unlock the shared edge, then compute the unknown box!",
          example: "Left box (width 5, Area 20) → shared height = 4 cm → Right box (width 7) → Area = 28 sq cm!",
        },
        beats: [
          beat("Finish Chapter 6 with NCERT's beloved Area Maze puzzles from pages 148–149! Two rectangles share a middle wall: the left box has width 5 cm and area 20 sq cm; the right box has width 7 cm — find its area!"),
          beat("Step 1: Use the left rectangle to unlock the hidden height! Since Area = width × height, divide: 20 ÷ 5 = 4 centimetres."),
          beat("Step 2: Both boxes share that exact middle vertical wall, so the right rectangle ALSO has height 4 centimetres!"),
          beat("Step 3: Multiply the right rectangle's width by its shared height: 7 × 4 = 28 square centimetres — solved cleanly with pure whole-number logic!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c6-63m-1", "Shared Height = 20 ÷ 5 = 4 cm", 1000], color: "yellow" },
          { b: 3, at: 0.2, type: ["c6-63m-2", "Right Area = 7 × 4 = 28 sq cm ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 6.3 COMMON EXAM TRAPS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-6-3-traps",
        section: "6.3",
        sectionTitle: "6.3 Common Exam Traps",
        pill: "6. 6.3 Exam Traps",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Chapter 6 Exam Traps vs Right Rule",
          pairs: [
            ["Writing 1 sq m = 100 sq cm", "1 sq m = 100×100 = 10,000 sq cm!"],
            ["Same perimeter = same area", "Square maximizes area for fixed P!"],
            ["Forgetting ½ on triangle area", "Triangle = ½ × (base × height)!"],
          ],
        },
        textbookBox: {
          ref: "Exam Trap Check · Ch. 6 (Sections 6.1–6.3)",
          concept: "Always verify square-unit conversions (10,000 sq cm per sq m), number of rope/track rounds, and the ½ factor on triangles!",
        },
        beats: [
          beat("Check these three biggest Chapter 6 exam traps! First, 1 square metre equals 100 cm × 100 cm = 10,000 square centimetres — NEVER 100 sq cm!"),
          beat("Second, never assume equal perimeters mean equal areas — for a fixed fence, a square traps the largest area."),
          beat("Third, never forget the ½ in Triangle Area = ½ × base × height, and always measure perpendicular height, never a slanted side!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["c6-trap-1", "1 sq m = 10,000 sq cm  |  Units: cm (P) vs sq cm (A)", 1200], color: "pink" },
          { b: 2, at: 0.2, type: ["c6-trap-2", "Triangle Area = ½ × base × perpendicular height ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 2 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l2-lab-perim-area",
        section: "6.3",
        sectionTitle: "6.3 Level 2 Interactive Area & Triangle Lab",
        pill: "7. Level 2 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done with Chapter 6 (Sections 6.1–6.3)? Ready for Practice & Chapter Test!",
        labType: "area-perimeter-grid",
        labTitle: "Level 2 · Fixed-Perimeter Max-Area & Half-Triangle Lab",
        labParams: { defaultA: 4, defaultB: 4 },
        beats: [
          beat("Use this Level 2 Grid Lab to test both Level 2 laws! First verify 4×4 gives maximum Area 16 for Perimeter 16; then halve any rectangle's Area mentally to find its diagonal triangle's area!"),
          beat("Click Done whenever you are ready to tackle the full Chapter 6 Practice, Printable Worksheet, and Chapter Test!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["c6-l2-lab", "Level 2 Lab: Max-Area Square & Half-Rectangle Triangles!", 900], color: "cyan" }],
      },
    ],
  },
};
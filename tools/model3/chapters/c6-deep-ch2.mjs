// tools/model3/chapters/c6-deep-ch2.mjs
// Full Textbook-Depth Sub-Chapter Module — NCERT Class 6 Ganita Prakash
// Chapter 2: Lines and Angles (ALL Sections 2.1 through 2.11, pp. 13–54)
// Strictly validated against ChalkVisual.tsx (720x210, green|yellow|cyan|pink|white, polygon [[x,y]], flow<=3, compare<=34ch)

import { beat } from "./c6-part1-ch1-ch2.mjs";

export const CH2_DEEP = {
  id: "cbse-6-maths-lines-and-angles",
  chapter: "lines-and-angles",
  title: "Lines and Angles",
  textbookRef: "NCERT Class 6 Ganita Prakash · Ch. 2 Lines and Angles (Sections 2.1–2.11)",
  levels: {
    "1": [
      // -------------------------------------------------------------------
      // 2.1 POINT
      // -------------------------------------------------------------------
      {
        id: "l1-sec-2-1-point",
        section: "2.1",
        sectionTitle: "2.1 Point",
        pill: "1. 2.1 Point",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 2.1: A Point Marks an Exact Location (Zero Size)",
          marks: [
            { shape: "circle", x: 110, y: 78, r: 5, beat: 0, color: "yellow" },
            { shape: "label", x: 122, y: 84, text: "P", beat: 0, color: "yellow" },
            { shape: "circle", x: 245, y: 126, r: 5, beat: 1, color: "green" },
            { shape: "label", x: 258, y: 132, text: "Q", beat: 1, color: "green" },
            { shape: "circle", x: 185, y: 46, r: 5, beat: 1, color: "cyan" },
            { shape: "label", x: 198, y: 52, text: "R", beat: 1, color: "cyan" },
            { shape: "rect", x: 350, y: 34, width: 330, height: 142, beat: 2, color: "cyan" },
            { shape: "label", x: 370, y: 64, text: "Properties of a Point:", beat: 2, color: "yellow" },
            { shape: "label", x: 370, y: 98, text: "• Exact position / location", beat: 2, color: "white" },
            { shape: "label", x: 370, y: 128, text: "• Zero length, width, thickness", beat: 3, color: "green" },
            { shape: "label", x: 370, y: 158, text: "• Named by 1 CAPITAL letter", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 2 · Section 2.1 Point (p. 13)",
          concept: "A point determines an exact location in space. It has NO length, NO breadth, and NO thickness. We denote a point by a tiny dot and a single capital letter (P, Q, R).",
          example: "Tip of a compass needle, a distant star in the night sky, or Chennai marked on an India map.",
        },
        tip: "The sharper your pencil tip, the closer your dot gets to a true mathematical point!",
        beats: [
          beat("Welcome to Chapter 2 of Ganita Prakash: Lines and Angles! Every geometric figure — from a triangle to a huge suspension bridge — starts with the simplest building block: a Point, shown here as dot P."),
          beat("Look at points P, Q, and R scattered on the chalkboard. We ALWAYS name points using single capital letters so everyone knows the exact spot we mean."),
          beat("In real life, think of the sharp metal tip of a compass, a city dot like Chennai or Delhi on a map, or a tiny star shining in the night sky."),
          beat("Remember the mathematical definition: a true point marks ONLY a location — it has zero length, zero width, and zero thickness!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["c2-21-1", "Point = Exact location (no length, width, or thickness)", 1100], color: "yellow" },
          { b: 3, at: 0.2, type: ["c2-21-2", "Always name points with CAPITAL letters: P, Q, R", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 2.2 LINE SEGMENT
      // -------------------------------------------------------------------
      {
        id: "l1-sec-2-2-line-segment",
        section: "2.2",
        sectionTitle: "2.2 Line Segment",
        pill: "2. 2.2 Line Segment",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 2.2: Shortest Straight Path Between Two Fixed Points",
          marks: [
            { shape: "circle", x: 95, y: 108, r: 6, beat: 0, color: "yellow" },
            { shape: "label", x: 74, y: 136, text: "A", beat: 0, color: "yellow" },
            { shape: "circle", x: 355, y: 108, r: 6, beat: 0, color: "yellow" },
            { shape: "label", x: 358, y: 136, text: "B", beat: 0, color: "yellow" },
            { shape: "line", x: 95, y: 108, x2: 355, y2: 108, beat: 1, color: "green" },
            { shape: "label", x: 168, y: 94, text: "Segment AB (6 cm)", beat: 1, color: "green" },
            { shape: "polygon", points: [[465, 148], [635, 148], [550, 44]], beat: 2, color: "cyan" },
            { shape: "label", x: 452, y: 168, text: "X", beat: 2, color: "cyan" },
            { shape: "label", x: 638, y: 168, text: "Y", beat: 2, color: "cyan" },
            { shape: "label", x: 544, y: 36, text: "Z", beat: 2, color: "cyan" },
            { shape: "label", x: 458, y: 196, text: "3 segments: XY, YZ, ZX", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 2 · Section 2.2 Line Segment (pp. 14–15)",
          concept: "A line segment is the SHORTEST straight path joining two fixed points A and B. It has 2 endpoints and a definite measurable length. Segment AB and Segment BA are the EXACT same segment!",
          example: "Edge of a ruler, side of a notebook, or a tightly stretched string between two pegs.",
        },
        tip: "Order does NOT matter for a line segment: Segment AB = Segment BA!",
        beats: [
          beat("Now mark two points A and B on paper. You could connect them with many wiggly curved paths, or you can pull a string tightly straight from A to B."),
          beat("That tightest, shortest straight path between A and B is called Line Segment AB! It has 2 fixed endpoints (A and B) and a definite length you can measure with a ruler, like 6 centimetres."),
          beat("Let us solve NCERT's Figure it Out check on the right: how many line segments form triangle XYZ? Count the sides: segment XY, segment YZ, and segment ZX — 3 line segments!"),
          beat("And notice: walking from A to B covers the exact same segment as walking from B to A, so Segment AB equals Segment BA!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c2-22-1", "Line Segment AB = Shortest path · 2 fixed endpoints", 1100], color: "green" },
          { b: 3, at: 0.2, type: ["c2-22-2", "Segment AB = Segment BA (measurable fixed length)", 1100], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 2.3 LINE
      // -------------------------------------------------------------------
      {
        id: "l1-sec-2-3-line",
        section: "2.3",
        sectionTitle: "2.3 Line",
        pill: "3. 2.3 Line",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 2.3: Extending Endlessly in BOTH Directions",
          marks: [
            { shape: "line", x: 55, y: 56, x2: 435, y2: 56, beat: 0, color: "pink" },
            { shape: "circle", x: 155, y: 56, r: 5, beat: 0, color: "yellow" },
            { shape: "circle", x: 335, y: 56, r: 5, beat: 0, color: "yellow" },
            { shape: "label", x: 150, y: 84, text: "A", beat: 0, color: "yellow" },
            { shape: "label", x: 330, y: 84, text: "B", beat: 0, color: "yellow" },
            { shape: "label", x: 455, y: 62, text: "← Line AB (line l) →", beat: 0, color: "pink" },
            { shape: "circle", x: 165, y: 152, r: 6, beat: 1, color: "green" },
            { shape: "line", x: 95, y: 152, x2: 235, y2: 152, beat: 1, color: "cyan" },
            { shape: "line", x: 165, y: 108, x2: 165, y2: 196, beat: 1, color: "yellow" },
            { shape: "line", x: 112, y: 118, x2: 218, y2: 186, beat: 1, color: "pink" },
            { shape: "label", x: 255, y: 146, text: "1 point → Infinite lines!", beat: 2, color: "cyan" },
            { shape: "label", x: 255, y: 182, text: "2 points → ONLY 1 unique line!", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 2 · Section 2.3 Line (pp. 15–16)",
          concept: "Extend a line segment endlessly in BOTH directions to get a Line. It has 0 endpoints and infinite length. Named by two points on it (Line AB = Line BA) or a small letter (line l).",
          example: "Through 1 point: infinitely many lines · Through 2 given points: EXACTLY 1 unique line!",
        },
        beats: [
          beat("What happens if we stretch Line Segment AB forever past A on the left AND forever past B on the right? We get a Line — marked with arrows at both ends!"),
          beat("Because a line never stops, it has ZERO endpoints and no fixed length. We can name it Line AB, Line BA, or simply by a single lowercase letter like line l."),
          beat("Now test NCERT's Figure it Out puzzle! Look at the single green dot at the bottom left: how many lines can pass through ONE point? Infinitely many — like spokes of a wheel!"),
          beat("Now pick TWO distinct points A and B: place your ruler across both. Only ONE unique straight line can ever pass through two given points!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["c2-23-1", "Line AB = Line BA · 0 endpoints · Infinite both ways", 1100], color: "pink" },
          { b: 3, at: 0.2, type: ["c2-23-2", "1 point → ∞ lines  |  2 points → Exactly 1 unique line!", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 2.4 RAY
      // -------------------------------------------------------------------
      {
        id: "l1-sec-2-4-ray",
        section: "2.4",
        sectionTitle: "2.4 Ray",
        pill: "4. 2.4 Ray",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 2.4: Starts at 1 Fixed Point & Shoots Endlessly One Way!",
          marks: [
            { shape: "circle", x: 105, y: 66, r: 8, beat: 0, color: "yellow" },
            { shape: "line", x: 105, y: 66, x2: 395, y2: 66, beat: 0, color: "cyan" },
            { shape: "circle", x: 255, y: 66, r: 5, beat: 0, color: "cyan" },
            { shape: "label", x: 96, y: 98, text: "A (Start)", beat: 0, color: "yellow" },
            { shape: "label", x: 250, y: 98, text: "B", beat: 0, color: "cyan" },
            { shape: "label", x: 425, y: 72, text: "Ray AB → (Starts at A)", beat: 1, color: "cyan" },
            { shape: "circle", x: 355, y: 146, r: 8, beat: 2, color: "pink" },
            { shape: "line", x: 355, y: 146, x2: 85, y2: 146, beat: 2, color: "pink" },
            { shape: "circle", x: 205, y: 146, r: 5, beat: 2, color: "pink" },
            { shape: "label", x: 344, y: 178, text: "B (Start)", beat: 2, color: "pink" },
            { shape: "label", x: 200, y: 178, text: "A", beat: 2, color: "pink" },
            { shape: "label", x: 425, y: 152, text: "← Ray BA (Starts at B)", beat: 2, color: "pink" },
            { shape: "label", x: 195, y: 202, text: "CRITICAL RULE: Ray AB ≠ Ray BA!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 2 · Section 2.4 Ray (pp. 16–18)",
          concept: "A ray is a portion of a line that starts at ONE fixed initial point (origin) and goes endlessly in one direction. The FIRST letter MUST always be its starting point!",
          example: "Light beam from a torch, sunrays from the Sun, laser pointer beam.",
        },
        tip: "Segment AB = BA and Line AB = BA, ONLY Ray AB ≠ Ray BA because rays have direction!",
        beats: [
          beat("Switch on a torch in a dark room! The light starts at the bulb — point A — and shoots forward endlessly in one straight direction through point B. That is a Ray!"),
          beat("A ray has EXACTLY 1 endpoint (its starting point A) and goes on forever on the other side, so we name it Ray AB — writing the starting point A FIRST."),
          beat("Now look at the pink ray below: it starts at B and shoots left through A! That is Ray BA."),
          beat("Compare both drawings carefully: Ray AB and Ray BA start at different points and shoot in opposite directions — so Ray AB is NEVER equal to Ray BA!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c2-24-1", "Ray = 1 starting endpoint + endless in 1 direction", 1100], color: "cyan" },
          { b: 3, at: 0.2, type: ["c2-24-2", "First letter = Start point  →  Ray AB ≠ Ray BA!", 1100], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 2.5 ANGLE (ARMS, VERTEX, NAMING ∠ABC vs ∠CBA)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-2-5-angle",
        section: "2.5",
        sectionTitle: "2.5 Angle",
        pill: "5. 2.5 Angle & Naming",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 2.5: Two Rays + Common Vertex → Vertex Letter in MIDDLE!",
          marks: [
            { shape: "line", x: 120, y: 146, x2: 325, y2: 146, beat: 0, color: "cyan" },
            { shape: "line", x: 120, y: 146, x2: 265, y2: 46, beat: 0, color: "yellow" },
            { shape: "circle", x: 120, y: 146, r: 7, beat: 1, color: "pink" },
            { shape: "label", x: 90, y: 174, text: "B (Vertex)", beat: 1, color: "pink" },
            { shape: "label", x: 270, y: 46, text: "A (Arm BA)", beat: 1, color: "yellow" },
            { shape: "label", x: 332, y: 152, text: "C (Arm BC)", beat: 1, color: "cyan" },
            { shape: "label", x: 430, y: 66, text: "Correct: ∠ABC or ∠CBA", beat: 2, color: "green" },
            { shape: "label", x: 430, y: 108, text: "Wrong:   ∠BAC or ∠ACB", beat: 2, color: "pink" },
            { shape: "line", x: 120, y: 146, x2: 310, y2: 96, beat: 3, color: "green" },
            { shape: "label", x: 318, y: 98, text: "D", beat: 3, color: "green" },
            { shape: "label", x: 430, y: 158, text: "3 angles at B: ∠ABD, ∠DBC, ∠ABC!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 2 · Section 2.5 Angle & Naming (pp. 19–22)",
          concept: "An angle is formed by two rays (arms) sharing a common starting point called the vertex. In 3-letter naming (∠ABC or ∠CBA), the vertex letter MUST always sit in the middle!",
          example: "When ray BD splits ∠ABC, never write just '∠B' — specify ∠ABD, ∠DBC, or ∠ABC!",
        },
        tip: "Always circle the vertex first — put that letter in the exact middle of the 3-letter angle name!",
        beats: [
          beat("Open a pair of scissors or a notebook cover: two rays meet at a single hinge corner to form an Angle!"),
          beat("Here, Ray BA and Ray BC are the two arms, and their shared corner B is called the Vertex."),
          beat("When naming this angle with three letters, ALWAYS keep the vertex B right in the middle: angle ABC or angle CBA! Writing angle BAC puts A in the middle, which is wrong."),
          beat("Look at NCERT's Figure it Out puzzle when a green ray BD is added: now THREE angles share vertex B! Calling it 'angle B' would confuse everyone, so 3-letter names (∠ABD, ∠DBC, ∠ABC) make it crystal clear!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c2-25-1", "Vertex B in MIDDLE: ∠ABC = ∠CBA (NOT ∠BAC!)", 1100], color: "green" },
          { b: 3, at: 0.2, type: ["c2-25-2", "Shared vertex B → Name all 3: ∠ABD, ∠DBC, ∠ABC", 1200], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 2.6 COMPARING ANGLES
      // -------------------------------------------------------------------
      {
        id: "l1-sec-2-6-comparing-angles",
        section: "2.6",
        sectionTitle: "2.6 Comparing Angles",
        pill: "6. 2.6 Comparing Angles",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 2.6: Superimposition — Arm Length NEVER Changes Angle Size!",
          marks: [
            { shape: "line", x: 75, y: 146, x2: 155, y2: 146, beat: 0, color: "yellow" },
            { shape: "line", x: 75, y: 146, x2: 75, y2: 66, beat: 0, color: "yellow" },
            { shape: "rect", x: 75, y: 128, width: 18, height: 18, beat: 0, color: "pink" },
            { shape: "label", x: 52, y: 178, text: "Tiny Watch: 90°", beat: 0, color: "yellow" },
            { shape: "line", x: 255, y: 156, x2: 435, y2: 156, beat: 1, color: "green" },
            { shape: "line", x: 255, y: 156, x2: 255, y2: 34, beat: 1, color: "green" },
            { shape: "rect", x: 255, y: 136, width: 20, height: 20, beat: 1, color: "pink" },
            { shape: "label", x: 252, y: 186, text: "Big Wall Clock: ALSO 90°!", beat: 1, color: "green" },
            { shape: "label", x: 470, y: 74, text: "Method: Tracing Paper", beat: 2, color: "cyan" },
            { shape: "label", x: 470, y: 112, text: "Match vertex + 1 arm", beat: 2, color: "white" },
            { shape: "label", x: 470, y: 150, text: "Wider opening = Bigger!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 2 · Section 2.6 Comparing Angles (pp. 23–25)",
          concept: "To compare two angles without a protractor, trace one on tracing paper and superimpose (overlap) its vertex and one arm onto the other. Angle size depends ONLY on the opening between arms — NEVER on arm length!",
          example: "At 3:00, a tiny wristwatch and a giant railway station clock show the EXACT same 90° angle!",
        },
        beats: [
          beat("Look at a tricky NCERT question: at 3 o'clock, look at the tiny hands on a wristwatch (left) versus the huge hands on a railway station clock (right). Which angle is bigger?"),
          beat("Neither — they are 100% EQUAL! Both open to an exact square corner of 90 degrees. Making the arms longer NEVER increases the size of an angle!"),
          beat("How do we compare two close angles accurately without a protractor? Trace the first angle onto transparent paper and lay its vertex and bottom arm directly on top of the second angle — called Superimposition!"),
          beat("Whichever angle's second arm opens wider out is the larger angle!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c2-26-1", "Golden Truth: Longer arms ≠ bigger angle!", 1100], color: "green" },
          { b: 2, at: 0.2, type: ["c2-26-2", "Superimpose vertex + 1 arm → Wider opening wins!", 1100], color: "cyan" },
        ],
      },

      // -------------------------------------------------------------------
      // 2.7 MAKING ROTATING ARMS
      // -------------------------------------------------------------------
      {
        id: "l1-sec-2-7-rotating-arms",
        section: "2.7",
        sectionTitle: "2.7 Making Rotating Arms",
        pill: "7. 2.7 Rotating Arms",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 2.7: Two Pinned Paper Strips = Rotating Angle Tester!",
          marks: [
            { shape: "line", x: 105, y: 152, x2: 285, y2: 152, beat: 0, color: "cyan" },
            { shape: "circle", x: 105, y: 152, r: 8, beat: 0, color: "yellow" },
            { shape: "label", x: 80, y: 184, text: "Pin (Vertex)", beat: 0, color: "yellow" },
            { shape: "line", x: 105, y: 152, x2: 255, y2: 96, beat: 1, color: "green" },
            { shape: "label", x: 262, y: 94, text: "Small turn (Acute)", beat: 1, color: "green" },
            { shape: "line", x: 105, y: 152, x2: 105, y2: 36, beat: 2, color: "yellow" },
            { shape: "label", x: 120, y: 46, text: "Quarter turn (90°)", beat: 2, color: "yellow" },
            { shape: "line", x: 105, y: 152, x2: 34, y2: 88, beat: 3, color: "pink" },
            { shape: "label", x: 350, y: 82, text: "An angle measures TURN!", beat: 2, color: "cyan" },
            { shape: "label", x: 350, y: 124, text: "Closed → Quarter → Half → Full!", beat: 3, color: "pink" },
            { shape: "label", x: 350, y: 164, text: "Doors, fans & scissors rotate!", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 2 · Section 2.7 Making Rotating Arms (pp. 25–26)",
          concept: "Pin two cardboard strips or straws at one end to make a Rotating Angle Tester. Rotating one arm away from the other shows that an angle is literally a measure of TURN!",
          example: "Closed arms = 0° · Quarter turn = 90° · Half turn = 180° · Full spin = 360°.",
        },
        beats: [
          beat("In Section 2.7, NCERT invites you to build your own angle tester! Pin two stiff paper strips or straws together at one end with a brass pin — that pin is your Vertex."),
          beat("Start with both strips lying completely on top of each other (zero turn). Now slowly rotate the top strip up to the green position: a small sharp turn!"),
          beat("Keep turning until the strip stands straight up like a book corner: a quarter turn of 90 degrees! You can carry this tester around your classroom to compare door hinges, desk corners, and laptop lids!"),
          beat("Keep spinning past 90 degrees to an obtuse wide turn, a half turn (straight line), and all the way around a full 360 degree circle!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c2-27-1", "Angle = Measure of TURN from closed (0°) to full (360°)", 1200], color: "green" },
          { b: 2, at: 0.2, type: ["c2-27-2", "Quarter turn = 90° · Half turn = 180° · Full = 360°", 1200], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 1 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l1-lab-angles",
        section: "2.7",
        sectionTitle: "2.7 Interactive Angle Turns Lab",
        pill: "8. Level 1 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done exploring Level 1 (Sections 2.1–2.7)? Move to Level 2 (Sections 2.8–2.11)!",
        labType: "concept-explorer",
        labTitle: "Lines & Angles · Rotating Turns Explorer (Steps × 30°)",
        labParams: { defaultA: 3, defaultB: 30 },
        beats: [
          beat("Explore turning steps in this Level 1 Lab! Keep the second slider at 30 degrees (one clock-hour turn) and move the first slider from 1 to 6 to feel how turns grow into 30°, 60°, 90°, 120°, 150°, and 180°."),
          beat("Take your time experimenting, then click Done to unlock Level 2: Special Angles, Protractors, Drawing & Clocks!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["c2-l1-lab", "Interactive Lab: Rotating Turns × 30° = Angle!", 900], color: "pink" }],
      },
    ],

    "2": [
      // -------------------------------------------------------------------
      // 2.8 SPECIAL TYPES OF ANGLES (FULL TAXONOMY)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-2-8-special-angles",
        section: "2.8",
        sectionTitle: "2.8 Special Types of Angles",
        pill: "1. 2.8 Special Angles",
        kind: "chalkboard",
        visual: { kind: "geometry-angles", title: "Section 2.8: Acute, Right (90°), Obtuse, Straight (180°) & Reflex!" },
        textbookBox: {
          ref: "NCERT Ch. 2 · Section 2.8 Special Types of Angles (pp. 27–38)",
          concept: "Zero = 0° · Acute: 0° < θ < 90° · Right = 90° · Obtuse: 90° < θ < 180° · Straight = 180° · Reflex: 180° < θ < 360° · Complete = 360°.",
          example: "35° (Acute), 90° (Right), 125° (Obtuse), 180° (Straight), 240° (Reflex).",
        },
        beats: [
          beat("Welcome to Level 2 — Sections 2.8 through 2.11! Look at all five major angle families drawn across the board."),
          beat("When two rays overlap with zero opening, that is a Zero Angle (0°). Open sharper than a square corner (between 0° and 90°) for an Acute Angle; hit an exact square corner for a Right Angle (90°)!"),
          beat("Open wider than 90° but narrower than a flat line for an Obtuse Angle (90° to 180°); open flat into opposite rays for a Straight Angle (180°)!"),
          beat("Keep turning PAST 180° (between 180° and 360°) to create a Reflex Angle — and returning all the way home completes a Full / Complete Angle of 360°!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c2-28a-1", "Zero=0° · Acute<90° · Right=90° · Obtuse 90°–180°", 1200], color: "yellow" },
          { b: 3, at: 0.2, type: ["c2-28a-2", "Straight=180° · Reflex 180°–360° · Complete=360°", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 2.8 PAPER FOLDING & PERPENDICULAR LINES
      // -------------------------------------------------------------------
      {
        id: "l2-sec-2-8-paper-folding",
        section: "2.8",
        sectionTitle: "2.8 Paper Folding & Perpendicular Lines",
        pill: "2. 2.8 Folding & ⊥ Lines",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT Paper Folding: Exact 90° (⊥), 45° & 135° Without a Protractor!",
          marks: [
            { shape: "rect", x: 48, y: 36, width: 144, height: 112, beat: 0, color: "cyan" },
            { shape: "line", x: 120, y: 36, x2: 120, y2: 148, beat: 0, color: "yellow" },
            { shape: "line", x: 48, y: 92, x2: 192, y2: 92, beat: 1, color: "green" },
            { shape: "rect", x: 120, y: 76, width: 16, height: 16, beat: 1, color: "pink" },
            { shape: "label", x: 54, y: 176, text: "AB ⊥ CD (90°)", beat: 1, color: "green" },
            { shape: "line", x: 275, y: 146, x2: 435, y2: 146, beat: 2, color: "cyan" },
            { shape: "line", x: 275, y: 146, x2: 275, y2: 36, beat: 2, color: "yellow" },
            { shape: "line", x: 275, y: 146, x2: 375, y2: 46, beat: 2, color: "pink" },
            { shape: "label", x: 325, y: 132, text: "45°", beat: 2, color: "pink" },
            { shape: "label", x: 465, y: 64, text: "90° ÷ 2 = 45° (Acute)", beat: 2, color: "pink" },
            { shape: "label", x: 465, y: 108, text: "90° + 45° = 135° (Obtuse)", beat: 3, color: "green" },
            { shape: "label", x: 465, y: 152, text: "Letters E, H, L, T → 90° ✓", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 2 · Paper Folding & Perpendicular Lines (pp. 27–33)",
          concept: "Lines meeting at an exact 90° right angle are Perpendicular (written AB ⊥ CD). Folding a straight crease onto itself creates 90°; halving 90° gives 45°; 90° + 45° gives 135°!",
          example: "Figure it Out: Capital letters E, F, H, L, T have right angles; A, V, N, Z have acute angles!",
        },
        beats: [
          beat("Let us do NCERT's hands-on paper-folding activity! Fold any rectangular sheet once to make a sharp straight crease of 180 degrees."),
          beat("Fold that crease neatly back onto itself and unfold: the two crossing creases meet at an exact 90 degree right angle! Lines meeting at 90° are called Perpendicular Lines (AB ⊥ CD)."),
          beat("Fold one 90 degree corner in half again and you bisect it into two exact 45 degree acute angles!"),
          beat("Combine a 90 degree quarter with one 45 degree fold to make 135 degrees! And check NCERT's alphabet puzzle: letters E, F, H, L, and T are packed with right angles!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c2-28b-1", "Perpendicular Lines (AB ⊥ CD) intersect at 90°", 1100], color: "green" },
          { b: 3, at: 0.2, type: ["c2-28b-2", "Half of 90° = 45°  |  90° + 45° = 135° ✓", 1100], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 2.9 MEASURING ANGLES (PROTRACTOR)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-2-9-measuring-angles",
        section: "2.9",
        sectionTitle: "2.9 Measuring Angles",
        pill: "3. 2.9 Measuring Angles",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 2.9: 1° = 1/360 of a Turn · Reading a Protractor Cleanly",
          marks: [
            { shape: "line", x: 110, y: 152, x2: 390, y2: 152, beat: 0, color: "cyan" },
            { shape: "circle", x: 250, y: 152, r: 6, beat: 1, color: "yellow" },
            { shape: "line", x: 250, y: 152, x2: 332, y2: 52, beat: 1, color: "green" },
            { shape: "label", x: 295, y: 136, text: "50°", beat: 2, color: "green" },
            { shape: "label", x: 356, y: 174, text: "0° (Inner)", beat: 1, color: "cyan" },
            { shape: "label", x: 96, y: 174, text: "0° (Outer)", beat: 2, color: "pink" },
            { shape: "label", x: 430, y: 52, text: "1° = 1/360 of full circle", beat: 0, color: "yellow" },
            { shape: "label", x: 430, y: 92, text: "1) Centre mark on vertex", beat: 1, color: "white" },
            { shape: "label", x: 430, y: 132, text: "2) Align 0° on base arm", beat: 2, color: "cyan" },
            { shape: "label", x: 430, y: 172, text: "3) Sharp? Read 50°, NOT 130°!", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 2 · Section 2.9 Measuring Angles (pp. 38–46)",
          concept: "A full turn is divided into 360 equal degrees (1° = 1/360 turn). A protractor has TWO scales (inner and outer 0°→180°). Always count from the 0° mark sitting on your base arm!",
          example: "Base ray pointing right → read inner scale from 0° → Acute angle = 50° (not 130°!).",
        },
        tip: "Before reading the number, ask: 'Does it look sharper (< 90°) or wider (> 90°) than a book corner?'",
        beats: [
          beat("How do we measure any angle accurately in degrees? Divide a full circle into 360 tiny equal wedges — each wedge is 1 degree (1°)! That is why a half-circle protractor runs from 0° to 180°."),
          beat("Step 1: Place the protractor's centre crosshair directly on the angle's vertex, and align its baseline cleanly along the bottom ray."),
          beat("Step 2: Notice the protractor has TWO scales — an inner scale starting at 0° on the right, and an outer scale starting at 0° on the left! ALWAYS count from whichever 0° sits on your base ray!"),
          beat("Step 3: Do the instant sanity check! Our green angle opens narrower than a 90° square corner, so it MUST be 50° (acute), NOT 130°!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["c2-29-1", "1 Full Turn = 360°  ·  1° = 1/360 of a turn", 1100], color: "yellow" },
          { b: 3, at: 0.2, type: ["c2-29-2", "Always start from 0° on base ray → Acute = 50° (not 130°)", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 2.10 DRAWING ANGLES (ACUTE, OBTUSE & REFLEX!)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-2-10-drawing-angles",
        section: "2.10",
        sectionTitle: "2.10 Drawing Angles",
        pill: "4. 2.10 Drawing Angles",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "Section 2.10: Drawing Acute (65°), Obtuse (125°) & Reflex (240°)",
          items: ["Draw Ray & Align 0°", "Dot 65°/125° & Join", "Reflex: 360°−240°=120°"],
        },
        textbookBox: {
          ref: "NCERT Ch. 2 · Section 2.10 Drawing Angles (pp. 46–48)",
          concept: "To draw any angle ≤ 180°: draw base ray BC, align protractor 0° on BC, mark the target degree dot, and join B to the dot! To draw a Reflex angle (like 240°): draw the inner 360° − 240° = 120° angle and mark the OUTER arc!",
          example: "Reflex 240° → draw 120° inner angle, then shade the outside 240° turn!",
        },
        beats: [
          beat("Now let us learn Section 2.10: Drawing angles neatly using just a ruler and protractor! We will master Acute (65°), Obtuse (125°), and even Reflex (240°) angles!"),
          beat("Step 1: Draw a crisp base ray BC with your ruler, place the protractor centre exactly on vertex B, and line up the 0° baseline along ray BC."),
          beat("Step 2: Count from THAT 0° up to 65° (for acute ∠ABC = 65°) or past 90° up to 125° (for obtuse ∠PQR = 125°), mark a sharp pencil dot, and join vertex to dot!"),
          beat("Step 3 (Reflex Trick): Since a protractor stops at 180°, how do we draw 240°? Subtract from 360°: 360 minus 240 equals 120°. Draw a 120° angle, then curve your angle arrow around the OUTSIDE — that outer turn is exact 240°!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["c2-210-1", "Acute 65° (< 90°) · Obtuse 125° (90°–180°)", 1100], color: "cyan" },
          { b: 3, at: 0.2, type: ["c2-210-2", "Draw Reflex 240° = Draw inner 120° & mark outer arc ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 2.11 CLOCKS & COMPASS DIRECTIONS (FIGURE IT OUT)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-2-11-clocks-compass",
        section: "2.11",
        sectionTitle: "2.11 Clocks & Compass Directions",
        pill: "5. 2.11 Clocks & Compass",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 2.11 Figure it Out: Wall Clocks (30°/hr) & Compass Turns",
          marks: [
            { shape: "circle", x: 135, y: 102, r: 62, beat: 0, color: "cyan" },
            { shape: "line", x: 135, y: 102, x2: 135, y2: 48, beat: 0, color: "yellow" },
            { shape: "line", x: 135, y: 102, x2: 184, y2: 130, beat: 1, color: "pink" },
            { shape: "label", x: 74, y: 188, text: "4:00 → 120°", beat: 1, color: "pink" },
            { shape: "label", x: 230, y: 42, text: "Clock: 1 hr = 360° ÷ 12 = 30°", beat: 0, color: "yellow" },
            { shape: "label", x: 230, y: 80, text: "2:00=60° · 3:00=90° · 5:00=150°", beat: 1, color: "green" },
            { shape: "line", x: 560, y: 44, x2: 560, y2: 164, beat: 2, color: "cyan" },
            { shape: "line", x: 500, y: 104, x2: 620, y2: 104, beat: 2, color: "cyan" },
            { shape: "label", x: 554, y: 36, text: "N", beat: 2, color: "yellow" },
            { shape: "label", x: 626, y: 110, text: "E", beat: 2, color: "yellow" },
            { shape: "label", x: 554, y: 182, text: "S", beat: 2, color: "yellow" },
            { shape: "label", x: 480, y: 110, text: "W", beat: 2, color: "yellow" },
            { shape: "label", x: 230, y: 134, text: "Compass: N→E = 90° · N→SE = 135°", beat: 2, color: "cyan" },
            { shape: "label", x: 230, y: 174, text: "N→W clockwise = 270° (Reflex!)", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 2 · Section 2.11 Figure it Out Exercises (pp. 48–52)",
          concept: "Clock: 1 hour gap = 360° ÷ 12 = 30°. Compass: N, E, S, W sit 90° apart; halfway points (NE, SE, SW, NW) sit 45° apart!",
          example: "4:00 = 120° (Obtuse) · N to SE clockwise = 90° + 45° = 135° · N to W clockwise = 270° (Reflex).",
        },
        beats: [
          beat("Let us solve the classic Section 2.11 Figure it Out problems! On a 12-hour clock, 360 degrees divided by 12 hours gives exactly 30 degrees per hour mark."),
          beat("Multiply cleanly: 2 o'clock is 60° (acute), 3 o'clock is 90° (right), 4 o'clock is 120° (obtuse), 5 o'clock is 150° (obtuse), and 6 o'clock is 180° (straight)!"),
          beat("Now check Compass Directions on the right: North, East, South, and West are 90° apart! Turning clockwise from North to South-East adds 90° plus 45° equals 135°!"),
          beat("And turning clockwise from North past East and South all the way to West covers 3 right angles: 3 times 90° equals 270 degrees — a Reflex Angle!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c2-211a-1", "Clock: 2:00=60° · 3:00=90° · 4:00=120° · 6:00=180°", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["c2-211a-2", "Compass CW: N→E=90° · N→SE=135° · N→W=270° ✓", 1200], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 2.11 FIGURE IT OUT REASONING & ASHOKA CHAKRA
      // -------------------------------------------------------------------
      {
        id: "l2-sec-2-11-reasoning-chakra",
        section: "2.11",
        sectionTitle: "2.11 Angle Reasoning & Ashoka Chakra",
        pill: "6. 2.11 Reasoning & Chakra",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT Figure it Out: Straight Lines (180°), Right Corners (90°) & Ashoka Chakra!",
          marks: [
            { shape: "line", x: 55, y: 120, x2: 325, y2: 120, beat: 0, color: "cyan" },
            { shape: "line", x: 190, y: 120, x2: 265, y2: 46, beat: 0, color: "yellow" },
            { shape: "label", x: 108, y: 98, text: "115°", beat: 0, color: "pink" },
            { shape: "label", x: 235, y: 98, text: "x = ?", beat: 0, color: "green" },
            { shape: "label", x: 64, y: 158, text: "x = 180° − 115° = 65° ✓", beat: 1, color: "green" },
            { shape: "circle", x: 520, y: 94, r: 54, beat: 2, color: "cyan" },
            { shape: "circle", x: 520, y: 94, r: 7, beat: 2, color: "yellow" },
            { shape: "line", x: 520, y: 40, x2: 520, y2: 148, beat: 2, color: "cyan" },
            { shape: "line", x: 466, y: 94, x2: 574, y2: 94, beat: 2, color: "cyan" },
            { shape: "line", x: 482, y: 56, x2: 558, y2: 132, beat: 2, color: "yellow" },
            { shape: "line", x: 558, y: 56, x2: 482, y2: 132, beat: 2, color: "yellow" },
            { shape: "label", x: 375, y: 176, text: "Ashoka Chakra (24 spokes): 360° ÷ 24 = 15°!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Ch. 2 · Section 2.11 Reasoning & Ashoka Chakra (pp. 49–54)",
          concept: "Angles on a straight line sum to 180°; angles inside a right corner sum to 90°; equal spokes around a wheel divide 360° equally!",
          example: "115° + x = 180° → x = 65° · India's 24-spoke Ashoka Chakra: 360° ÷ 24 = 15° between adjacent spokes!",
        },
        beats: [
          beat("Let us solve two favourite NCERT reasoning questions without a protractor! On the left, two angles sit on a straight line: one is 115°, find missing angle x."),
          beat("Since a straight line totals 180°, subtract: 180 minus 115 equals 65 degrees! Similarly, if a 90° right corner splits into 35° and y, then y equals 90 minus 35 equals 55 degrees!"),
          beat("Now look at the Ashoka Chakra on India's national flag — it has 24 equally spaced spokes radiating from the centre!"),
          beat("What is the exact angle between any two neighbouring spokes? Divide a full circle by 24: 360 degrees divided by 24 equals 15 degrees — an acute angle!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["c2-211b-1", "Straight: 180°−115°=65°  |  Right: 90°−35°=55°", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["c2-211b-2", "Ashoka Chakra (24 spokes): 360° ÷ 24 = 15° ✓", 1100], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // COMMON EXAM TRAPS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-2-11-traps",
        section: "2.11",
        sectionTitle: "2.11 Common Exam Traps",
        pill: "7. 2.11 Exam Traps",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Chapter 2 Exam Traps vs Right Rule",
          pairs: [
            ["Saying Ray AB = Ray BA", "Rays have direction: Ray AB ≠ BA!"],
            ["Vertex letter not in middle", "Vertex MUST sit in middle (∠ABC)!"],
            ["Longer arms = bigger angle", "Only the opening turn matters!"],
          ],
        },
        textbookBox: {
          ref: "Exam Trap Check · Ch. 2 (Sections 2.1–2.11)",
          concept: "Always verify ray start order, middle vertex letter, and the 0° protractor scale before locking in your answer!",
        },
        beats: [
          beat("Before taking the Chapter 2 Test, watch out for these three classic traps! First, Ray AB and Ray BA are DIFFERENT rays — always write the starting point first."),
          beat("Second, always put the vertex letter in the exact middle of a 3-letter angle name (∠ABC, not ∠BAC)."),
          beat("Third, never get fooled by arm length or the wrong protractor scale — check whether the angle looks acute (< 90°) or obtuse (> 90°)!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["c2-trap-1", "Ray AB ≠ Ray BA  |  Vertex ALWAYS middle in ∠ABC", 1200], color: "pink" },
          { b: 2, at: 0.2, type: ["c2-trap-2", "Sanity check: Acute < 90° < Obtuse < 180° < Reflex ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 2 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l2-lab-angles",
        section: "2.11",
        sectionTitle: "2.11 Level 2 Interactive Angle Lab",
        pill: "8. Level 2 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done with Chapter 2 (Sections 2.1–2.11)? Ready for Practice & Chapter Test!",
        labType: "concept-explorer",
        labTitle: "Level 2 · Reflex Clock & Spoke Angle Lab",
        labParams: { defaultA: 7, defaultB: 30 },
        beats: [
          beat("Test reflex angles in this Level 2 lab! Multiply 7 hours × 30° = 210° (reflex!), or test 8 × 30° = 240° and subtract from 360° to find the smaller inner angle (120°)!"),
          beat("Click Done whenever you are ready to tackle the full Chapter 2 Practice, Worksheet, and Chapter Test!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["c2-l2-lab", "Level 2 Lab: Reflex Angles (> 180°) & 360° Complements!", 900], color: "cyan" }],
      },
    ],
  },
};
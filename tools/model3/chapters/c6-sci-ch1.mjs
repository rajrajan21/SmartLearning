// tools/model3/chapters/c6-sci-ch1.mjs
// Full Textbook-Depth Sub-Chapter Module — NCERT Class 6 Curiosity Science
// Chapter 1: The Wonderful World of Science (Sections 1.1 through 1.5, pp. 1–10)
// Strictly validated against ChalkVisual.tsx (720x210, green|yellow|cyan|pink|white, polygon [[x,y]], flow<=3, compare<=34ch)

import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SCI_CH1 = {
  id: "cbse-6-science-the-wonderful-world-of-science",
  chapter: "the-wonderful-world-of-science",
  title: "The Wonderful World of Science",
  textbookRef: "NCERT Class 6 Curiosity · Ch. 1 The Wonderful World of Science",
  levels: {
    "1": [
      // -------------------------------------------------------------------
      // 1.1 WHAT IS SCIENCE? & THE UNENDING JIGSAW PUZZLE
      // -------------------------------------------------------------------
      {
        id: "l1-sec-1-1-what-is-science",
        section: "1.1",
        sectionTitle: "1.1 What is Science?",
        pill: "1. 1.1 What Is Science?",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 1.1: Curiosity ('Why?' & 'How?') + The Giant Jigsaw Puzzle!",
          marks: [
            { shape: "circle", x: 118, y: 88, r: 46, beat: 0, color: "yellow" },
            { shape: "label", x: 96, y: 96, text: "WHY?", beat: 0, color: "yellow" },
            { shape: "label", x: 56, y: 162, text: "Curiosity starts it!", beat: 0, color: "yellow" },
            { shape: "rect", x: 255, y: 40, width: 88, height: 54, beat: 1, color: "green" },
            { shape: "rect", x: 348, y: 40, width: 88, height: 54, beat: 1, color: "cyan" },
            { shape: "rect", x: 255, y: 98, width: 88, height: 54, beat: 2, color: "pink" },
            { shape: "rect", x: 348, y: 98, width: 88, height: 54, beat: 2, color: "yellow" },
            { shape: "label", x: 245, y: 178, text: "Giant Unending Jigsaw Puzzle", beat: 2, color: "green" },
            { shape: "label", x: 472, y: 66, text: "Science is:", beat: 1, color: "cyan" },
            { shape: "label", x: 472, y: 100, text: "• Observing carefully", beat: 2, color: "white" },
            { shape: "label", x: 472, y: 132, text: "• Thinking & testing", beat: 3, color: "green" },
            { shape: "label", x: 472, y: 164, text: "• Updating with evidence!", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Curiosity Ch. 1 · Section 1.1 What is Science? (pp. 1–2)",
          concept: "Science is a way of thinking, observing, and doing things to understand the world around us and uncover the secrets of the universe. The most important ingredient in science is CURIOSITY!",
          example: "Science is like a giant, unending jigsaw puzzle — every new discovery adds a piece, and better evidence can even rearrange older pieces!",
        },
        tip: "A true scientist is simply someone who never stops asking 'Why?' and 'How?'!",
        beats: [
          beat("Hello everyone, and welcome to Class 6 Science: The Wonderful World of Science! Think about how children look at everything and ask 'Why does the sky glow blue?' or 'How does a flower bloom?' — that spark of Curiosity is the heart of Science!"),
          beat("Science is NOT just memorising facts from a textbook. Science is a lively way of thinking, observing closely, and testing ideas to understand how the universe works."),
          beat("Your NCERT Curiosity book compares science to a giant, unending jigsaw puzzle! Every new observation or discovery adds a brand-new piece to our understanding."),
          beat("And here is what makes science so honest: whenever new evidence shows a better fit, scientists happily move old puzzle pieces around — the adventure of discovery never ends!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["s1-11-1", "Science = Way of thinking, observing & testing driven by CURIOSITY", 1200], color: "yellow" },
          { b: 2, at: 0.2, type: ["s1-11-2", "Unending Jigsaw Puzzle: New evidence adds & updates pieces ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 1.2 SCIENCE EVERYWHERE (FROM KITCHEN TO OUTER SPACE)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-1-2-science-everywhere",
        section: "1.2",
        sectionTitle: "1.2 Science Everywhere Around Us",
        pill: "2. 1.2 Science Everywhere",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 1.2: Science Lives From Our Kitchen to Deep Oceans & Outer Space!",
          marks: [
            { shape: "rect", x: 36, y: 36, width: 196, height: 120, beat: 0, color: "yellow" },
            { shape: "label", x: 54, y: 68, text: "At Home & Kitchen", beat: 0, color: "yellow" },
            { shape: "label", x: 54, y: 102, text: "• Boiling water/milk", beat: 0, color: "white" },
            { shape: "label", x: 54, y: 132, text: "• Cooking dal & rice", beat: 0, color: "white" },
            { shape: "rect", x: 262, y: 36, width: 196, height: 120, beat: 1, color: "green" },
            { shape: "label", x: 280, y: 68, text: "Nature & Oceans", beat: 1, color: "green" },
            { shape: "label", x: 280, y: 102, text: "• Seeds → Big trees", beat: 1, color: "white" },
            { shape: "label", x: 280, y: 132, text: "• Deep sea creatures", beat: 1, color: "white" },
            { shape: "rect", x: 488, y: 36, width: 196, height: 120, beat: 2, color: "cyan" },
            { shape: "label", x: 506, y: 68, text: "Sky & Outer Space", beat: 2, color: "cyan" },
            { shape: "label", x: 506, y: 102, text: "• Twinkling stars", beat: 2, color: "white" },
            { shape: "label", x: 506, y: 132, text: "• Sun, Moon & Planets", beat: 2, color: "white" },
            { shape: "label", x: 112, y: 190, text: "From a tiny grain of sand to distant galaxies — science connects it all!", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Curiosity Ch. 1 · Section 1.2 Science Everywhere (pp. 2–3)",
          concept: "Science is NOT locked inside laboratories! It happens in your kitchen, in school playgrounds, in deep ocean trenches, and across outer space — everywhere patterns wait to be noticed.",
          example: "Why does milk boil over? Why do stars shine? Why does a raindrop fall? Every single question is science!",
        },
        beats: [
          beat("Where do we find science? Right inside your own kitchen! Watch water boil into steam, dough puff up into a hot roti, or ice melt in a glass of lemonade — every single one is science in action."),
          beat("Step outdoors into gardens, forests, and deep oceans: watch a tiny mango seed grow into a towering tree, or a crawling caterpillar transform inside a cocoon into a colourful butterfly!"),
          beat("Now look high above at night: why do stars shine, why does the Moon change shape every week, and how do planets travel around the Sun?"),
          beat("From the smallest grain of sand under your foot to the farthest galaxy in space, science is an adventure waiting everywhere you look!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["s1-12-1", "Science happens in kitchens, gardens, oceans & space!", 1100], color: "yellow" },
          { b: 3, at: 0.2, type: ["s1-12-2", "Every 'Why?' about ordinary life opens a new discovery ✓", 1100], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 1.3 PLANET EARTH, LIFE & BIODIVERSITY
      // -------------------------------------------------------------------
      {
        id: "l1-sec-1-3-earth-life",
        section: "1.3",
        sectionTitle: "1.3 Planet Earth & Living Diversity",
        pill: "3. 1.3 Earth & Life",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 1.3: Planet Earth — Our Unique Home Full of Living Wonders!",
          marks: [
            { shape: "circle", x: 145, y: 102, r: 62, beat: 0, color: "cyan" },
            { shape: "circle", x: 122, y: 86, r: 22, beat: 0, color: "green" },
            { shape: "circle", x: 168, y: 120, r: 18, beat: 0, color: "green" },
            { shape: "label", x: 82, y: 188, text: "Earth = Only known life!", beat: 0, color: "cyan" },
            { shape: "label", x: 265, y: 48, text: "Amazing Growth & Change:", beat: 1, color: "yellow" },
            { shape: "label", x: 265, y: 84, text: "• Tiny seed → Tall banyan tree", beat: 1, color: "green" },
            { shape: "label", x: 265, y: 118, text: "• Caterpillar → Colourful butterfly", beat: 2, color: "pink" },
            { shape: "label", x: 265, y: 154, text: "• Diverse habitats: deserts, seas, snow", beat: 2, color: "cyan" },
            { shape: "label", x: 265, y: 188, text: "All living things need FOOD & WATER to grow!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Curiosity Ch. 1 · Section 1.3 Our Home Earth (pp. 3–4)",
          concept: "Earth is the ONLY planet we know that supports life! It hosts an astonishing diversity of plants and animals across deserts, oceans, forests, and mountains — and every living being needs food and water to survive and grow.",
          example: "Seed sprouting into a plant · Caterpillar transforming into a butterfly.",
        },
        beats: [
          beat("Our scientific journey begins right on our home planet, Earth! Among all planets we have explored so far, Earth is the ONLY one known to support life — so protecting our environment is vital."),
          beat("Look at the astonishing living diversity on Earth: a tiny dry seed absorbs water and sunlight to grow into a giant banyan tree!"),
          beat("Animals show wonderful transformations too — a crawling caterpillar spins a cocoon and emerges as a butterfly, while camels thrive in dry deserts and fish breathe underwater!"),
          beat("Yet every single plant and animal on Earth shares a core need: food for energy and water for life — leading us straight to studying food, water, and materials!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["s1-13a-1", "Earth = Only known planet supporting life → Protect it!", 1100], color: "cyan" },
          { b: 3, at: 0.2, type: ["s1-13a-2", "Growth & diversity: Seed→Tree · Caterpillar→Butterfly ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 1.3 FOOD, WATER (3 STATES) & EVERYDAY MATERIALS
      // -------------------------------------------------------------------
      {
        id: "l1-sec-1-3-food-water-materials",
        section: "1.3",
        sectionTitle: "1.3 Food, Water & Everyday Materials",
        pill: "4. 1.3 Food, Water & Matter",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 1.3: India's Food Variety, Water's 3 States & Sorting Materials!",
          marks: [
            { shape: "rect", x: 36, y: 34, width: 205, height: 142, beat: 0, color: "yellow" },
            { shape: "label", x: 54, y: 64, text: "Diverse Indian Food:", beat: 0, color: "yellow" },
            { shape: "label", x: 54, y: 100, text: "• Idli, Roti, Dal, Rice", beat: 0, color: "white" },
            { shape: "label", x: 54, y: 134, text: "• Gives energy & growth", beat: 0, color: "green" },
            { shape: "rect", x: 258, y: 34, width: 205, height: 142, beat: 1, color: "cyan" },
            { shape: "label", x: 274, y: 64, text: "Water's 3 States:", beat: 1, color: "cyan" },
            { shape: "label", x: 274, y: 100, text: "• Ice (Solid · Cold)", beat: 1, color: "white" },
            { shape: "label", x: 274, y: 132, text: "• Water (Liquid · Rain)", beat: 2, color: "green" },
            { shape: "label", x: 274, y: 162, text: "• Steam (Gas · Hot!)", beat: 2, color: "pink" },
            { shape: "rect", x: 480, y: 34, width: 205, height: 142, beat: 3, color: "pink" },
            { shape: "label", x: 496, y: 64, text: "Everyday Materials:", beat: 3, color: "pink" },
            { shape: "label", x: 496, y: 100, text: "• Paper, Metal, Wood", beat: 3, color: "white" },
            { shape: "label", x: 496, y: 134, text: "• Plastic, Glass, Rubber", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Curiosity Ch. 1 · Food, Water & Materials (pp. 4–5)",
          concept: "India has rich food diversity giving us nutrients for growth. Water delights us by existing naturally in 3 states — solid ice, liquid water, and gaseous steam! Everyday objects are made of carefully chosen materials.",
          example: "Why is a cooking pan made of metal (conducts heat), while its handle is plastic or wood (stays cool)?",
        },
        beats: [
          beat("Look at the amazing diversity of tasty foods across India — idli and sambar in the South, roti and dal in the North, rice and fish in the East! Science helps us discover what nutrients are inside our food."),
          beat("Next, think about Water — one of nature's most magical substances! Cool water down below 0°C and it freezes into solid Ice."),
          beat("At normal room temperature it flows as liquid Water and falls from clouds as rain — and heat it on a stove and it boils into invisible gaseous Steam!"),
          beat("Now glance around your study desk: notebooks are made of paper, rulers of plastic or steel, erasers of rubber, and keys of metal. Asking WHY each object uses a specific material is pure science!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["s1-13b-1", "Water's 3 States: Solid (Ice) ↔ Liquid (Water) ↔ Gas (Steam)", 1200], color: "cyan" },
          { b: 3, at: 0.2, type: ["s1-13b-2", "Materials chosen by properties: Metal, Plastic, Wood, Glass ✓", 1200], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 1.3 ROADMAP OF CLASS 6 CURIOSITY (TEMPERATURE, MAGNETS & SPACE)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-1-3-class6-roadmap",
        section: "1.3",
        sectionTitle: "1.3 Exploring Heat, Magnets & Space",
        pill: "5. 1.3 Class 6 Roadmap",
        kind: "chalkboard",
        visual: {
          kind: "concept-map",
          title: "Class 6 Science Journey",
          items: ["Heat & Thermometers", "Magnets & Forces", "Measurement & Motion", "Sun, Moon & Stars"],
        },
        textbookBox: {
          ref: "NCERT Curiosity Ch. 1 · Preview of Our Class 6 Explorations (pp. 5–6)",
          concept: "Throughout Class 6 Curiosity, we connect everyday mysteries: measuring hot & cold accurately, how magnets pull iron without touching, separating mixtures, measuring lengths, and gazing at the stars!",
          example: "Every chapter fits like another connected piece into our big jigsaw puzzle of Science!",
        },
        beats: [
          beat("Chapter 1 also gives us a thrilling preview of our entire Class 6 Science adventure! We will learn how to measure temperature accurately when someone has a fever or when water boils."),
          beat("We will investigate invisible forces like Magnets — why a fridge magnet clings to steel yet ignores wood or plastic!"),
          beat("We will measure lengths accurately, discover how mixtures like salt and sand are separated, and trace how living organisms adapt to their habitats."),
          beat("And finally, we will journey beyond Earth to study the Sun, Moon, constellations, and planets of our Solar System!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["s1-13c-1", "Class 6 Topics: Living World · Food · Magnets · Water · Heat", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["s1-13c-2", "Every chapter connects together into one big Science puzzle ✓", 1200], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 1 INTERACTIVE LAB (LIGHT BULB / SWITCH CURIOSITY!)
      // -------------------------------------------------------------------
      {
        id: "l1-lab-curiosity-bulb",
        section: "1.3",
        sectionTitle: "1.3 Level 1 Interactive Light-Bulb Lab",
        pill: "6. Level 1 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done exploring the Light Bulb & Switch Lab? Move to Level 2 (The Scientific Method & Daily Detectives)!",
        labType: "circuit-builder",
        labTitle: "Everyday Science Lab · Why Won't the Light Bulb Glow?",
        labParams: { defaultA: 1, defaultB: 1 },
        beats: [
          beat("Try NCERT Chapter 1's light-bulb mystery right here! Toggle the switch open and closed — observe what happens to the bulb when the electrical path breaks versus completes!"),
          beat("Click Done whenever you are ready for Level 2: The 5-Step Scientific Method and Everyday Detective Stories!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["s1-l1-lab", "Interactive Lab: Test Switch Open vs Closed on the Bulb!", 900], color: "pink" }],
      },
    ],

    "2": [
      // -------------------------------------------------------------------
      // 1.4 THE SCIENTIFIC METHOD (5 STEPS)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-1-4-scientific-method",
        section: "1.4",
        sectionTitle: "1.4 The Scientific Method (5 Steps)",
        pill: "1. 1.4 Scientific Method",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 1.4 (pp. 6–8): The 5-Step Scientific Method!",
          marks: [
            { shape: "rect", x: 34, y: 40, width: 118, height: 64, beat: 0, color: "yellow" },
            { shape: "label", x: 52, y: 78, text: "1. Observe", beat: 0, color: "yellow" },
            { shape: "rect", x: 168, y: 40, width: 122, height: 64, beat: 0, color: "cyan" },
            { shape: "label", x: 184, y: 78, text: "2. Question", beat: 0, color: "cyan" },
            { shape: "rect", x: 306, y: 40, width: 122, height: 64, beat: 1, color: "pink" },
            { shape: "label", x: 326, y: 78, text: "3. Guess", beat: 1, color: "pink" },
            { shape: "rect", x: 444, y: 40, width: 112, height: 64, beat: 2, color: "green" },
            { shape: "label", x: 468, y: 78, text: "4. Test!", beat: 2, color: "green" },
            { shape: "rect", x: 572, y: 40, width: 124, height: 64, beat: 2, color: "yellow" },
            { shape: "label", x: 586, y: 78, text: "5. Analyse", beat: 2, color: "yellow" },
            { shape: "label", x: 64, y: 146, text: "Guess = Hypothesis (a smart, testable possible answer!)", beat: 1, color: "pink" },
            { shape: "label", x: 64, y: 184, text: "If test proves Guess wrong → Don't quit! Form a NEW guess & retest ✓", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Curiosity Ch. 1 · Section 1.4 The Scientific Method (pp. 6–8)",
          concept: "Scientists solve mysteries using a clear 5-step method: (1) Observe something interesting → (2) Ask a Question → (3) Guess a possible answer (Hypothesis) → (4) Test it by experiment/observation → (5) Analyse results & conclude!",
          example: "If your first guess fails the test, you learned what is NOT the cause — make a better second guess!",
        },
        beats: [
          beat("Welcome to Level 2 — Sections 1.4 and 1.5! How do scientists actually find reliable answers? They follow a step-by-step process called the Scientific Method: Step 1 is Observe closely, and Step 2 is Ask a clear Question!"),
          beat("Step 3: Make a smart, testable Guess — in science, we call an educated guess a Hypothesis!"),
          beat("Step 4: Test your guess through a careful experiment or fresh observations! Step 5: Analyse the results honestly to see whether your guess actually answered the question."),
          beat("Here is the best part: if your test proves your first guess WRONG, you have NOT failed! You ruled out one cause, so you simply form a new guess and test again!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["s1-14a-1", "Observe → Question → Guess (Hypothesis) → Test → Analyse", 1200], color: "yellow" },
          { b: 3, at: 0.2, type: ["s1-14a-2", "Wrong guess ≠ failure → Eliminate it & test a better guess ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 1.4 DETECTIVE CASE 1: PEN STOPS WRITING (4-BEAT FLOW DIAGRAM)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-1-4-broken-pen",
        section: "1.4",
        sectionTitle: "1.4 Worked Case: Why Did the Pen Stop Writing?",
        pill: "2. 1.4 Broken Pen Case",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "NCERT Ch. 1 Worked Case: Pen Stops Writing During Homework!",
          items: ["Guess 1: Ink finished?", "Test: Open & check!", "Ink full → Guess 2: Dry!"],
        },
        textbookBox: {
          ref: "NCERT Curiosity Ch. 1 · The Pen Detective Example (pp. 7–8)",
          concept: "You ALREADY use the scientific method every day! When a pen stops writing, you guess the ink ran out, unscrew it to test your guess, and if ink is still inside, you form a second guess (ink dried up / nib blocked)!",
          example: "Observation → Guess 1 (empty) → Test (open pen) → Refill full! → Guess 2 (dried nib) → Test!",
        },
        beats: [
          beat("Look at NCERT Curiosity's classic everyday example on page 7: you are writing your homework and suddenly your pen stops writing! Without even realising it, you become a scientist!"),
          beat("Step 1 (Observe & Guess 1): You ask 'Why did my pen stop?' Your first smart guess is: 'Maybe the ink has finished!'"),
          beat("Step 2 (Test!): You unscrew the pen and inspect the refill tube. Suppose the refill is STILL half full of ink — your test just disproved Guess 1!"),
          beat("Step 3 (New Guess & Retest!): You form Guess 2: 'Maybe the ink dried at the tip!' You scribble firmly on rough paper or warm the nib — and the pen writes smoothly again! That is the Scientific Method in action!"),
        ],
        cues: [
          { b: 2, at: 0.2, type: ["s1-14b-1", "Test Guess 1: Open refill → Ink still present → Guess 1 ruled out!", 1200], color: "cyan" },
          { b: 3, at: 0.2, type: ["s1-14b-2", "Guess 2: Dried nib → Test on scratch paper → Solved! ✓", 1100], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 1.5 EVERYDAY SCIENTISTS (TYRE, BULB & DAL IN COOKER!)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-1-5-daily-scientists",
        section: "1.5",
        sectionTitle: "1.5 Scientists in Everyday Life",
        pill: "3. 1.5 Daily Scientists",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 1.5 (pp. 8–9): Mechanics, Electricians & Cooks ALL Use Science!",
          marks: [
            { shape: "rect", x: 34, y: 34, width: 205, height: 150, beat: 0, color: "cyan" },
            { shape: "label", x: 50, y: 64, text: "Bicycle Mechanic:", beat: 0, color: "cyan" },
            { shape: "label", x: 50, y: 98, text: "Flat tyre → Puncture?", beat: 0, color: "white" },
            { shape: "label", x: 50, y: 132, text: "Test: Dip tube in water", beat: 0, color: "yellow" },
            { shape: "label", x: 50, y: 164, text: "Bubbles = Exact hole! ✓", beat: 0, color: "green" },
            { shape: "rect", x: 258, y: 34, width: 205, height: 150, beat: 1, color: "yellow" },
            { shape: "label", x: 274, y: 64, text: "Electrician (Bulb):", beat: 1, color: "yellow" },
            { shape: "label", x: 274, y: 98, text: "Bulb off → Switch/Fuse?", beat: 1, color: "white" },
            { shape: "label", x: 274, y: 132, text: "Test: Try another bulb", beat: 1, color: "cyan" },
            { shape: "label", x: 274, y: 164, text: "Pinpoints real fault! ✓", beat: 1, color: "green" },
            { shape: "rect", x: 482, y: 34, width: 205, height: 150, beat: 2, color: "pink" },
            { shape: "label", x: 498, y: 64, text: "Kitchen Cook (Dal):", beat: 2, color: "pink" },
            { shape: "label", x: 498, y: 98, text: "Dal spills from cooker!", beat: 2, color: "white" },
            { shape: "label", x: 498, y: 132, text: "Guess: Too much water?", beat: 2, color: "yellow" },
            { shape: "label", x: 498, y: 164, text: "Test less water/flame ✓", beat: 2, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Curiosity Ch. 1 · Section 1.5 Everyday Problem Solvers (pp. 8–9)",
          concept: "You don't need a white lab coat to do science! A bicycle repair person, an electrician, and a cook all observe, guess, test, and solve problems scientifically every day!",
          example: "Dipping a bicycle tube in water reveals air bubbles escaping right from the puncture hole!",
        },
        beats: [
          beat("Look at three everyday scientists highlighted on page 8 of NCERT Curiosity! First, a bicycle repair mechanic facing a flat tyre: they guess there is a puncture, pump air into the tube, and dip it into a tub of water — rising bubbles pinpoint the exact hole!"),
          beat("Second, an electrician fixing a room light that refuses to glow: first check if the switch and power supply work, then swap in a known working bulb to test whether the old bulb is fused!"),
          beat("Third, a cook noticing dal spilling out of a whistling pressure cooker: they guess there was too much water or too high a flame, and next time test slightly less water and medium heat — problem solved!"),
        ],
        cues: [
          { b: 0, at: 0.2, type: ["s1-15a-1", "Mechanic: Tube in water → Bubbles prove exact puncture!", 1200], color: "cyan" },
          { b: 2, at: 0.2, type: ["s1-15a-2", "Electrician & Cook: Guess → Test one variable → Solve ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // 1.5 ACTIVITY 1.1: ASKING GOOD SCIENTIFIC QUESTIONS & TEAMWORK
      // -------------------------------------------------------------------
      {
        id: "l2-sec-1-5-good-questions",
        section: "1.5",
        sectionTitle: "1.5 Activity 1.1: Asking Testable Questions",
        pill: "4. 1.5 Asking Good Whys",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT Activity 1.1: Turning Everyday Wonder Into Testable Questions!",
          marks: [
            { shape: "label", x: 36, y: 38, text: "Great Scientific Questions Are Specific & Testable:", beat: 0, color: "yellow" },
            { shape: "label", x: 36, y: 80, text: "• 'Does ice melt faster in sunlight or in the shade?' (Test!)", beat: 1, color: "cyan" },
            { shape: "label", x: 36, y: 118, text: "• 'Does a wet towel dry faster in a breeze or still room?'", beat: 2, color: "green" },
            { shape: "label", x: 36, y: 156, text: "• 'Why do some seeds float in water while others sink?'", beat: 2, color: "pink" },
            { shape: "label", x: 36, y: 192, text: "Teamwork: Scientists across the world share & test together!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Curiosity Ch. 1 · Activity 1.1 & Teamwork (pp. 9–10)",
          concept: "A great scientific question can be investigated by observation or a fair test! Science is rarely done alone — teams of scientists around the world share ideas, check each other's tests, and discover together!",
          example: "Place two identical ice cubes — one in sun, one in shade — and time both to test fairly!",
        },
        beats: [
          beat("In NCERT Activity 1.1, you are invited to keep your own 'Curiosity Notebook' of questions! Notice what makes a scientific question extra powerful: it is specific and testable!"),
          beat("For example: 'Does an ice cube melt faster in direct sunlight or in the shade?' You can test that right at home with two identical ice cubes and a clock!"),
          beat("Try two more: 'Does a wet handkerchief dry faster under a fan or in a still corner?' and 'Why do damaged seeds float in water while healthy seeds sink?'"),
          beat("And remember NCERT's closing message on page 10: science is a joyful TEAM adventure! Working with your classmates — sharing ideas, questioning gently, and testing together — makes discovery twice as fun!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["s1-15b-1", "Good Question = Specific + Testable with a Fair Experiment!", 1200], color: "cyan" },
          { b: 3, at: 0.2, type: ["s1-15b-2", "Science thrives on curiosity, honesty & teamwork ✓", 1100], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 1.5 COMMON SCIENCE MYTHS & EXAM TRAPS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-1-5-traps",
        section: "1.5",
        sectionTitle: "1.5 Common Science Myths & Traps",
        pill: "5. 1.5 Science Myths",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Common Science Myths vs Scientific Truth",
          pairs: [
            ["Science only happens in big labs", "Kitchens, bike shops & homes too!"],
            ["A wrong guess means you failed", "Wrong guesses eliminate bad leads!"],
            ["Science knows every final answer", "Unending puzzle — always growing!"],
          ],
        },
        textbookBox: {
          ref: "Concept Check · Curiosity Ch. 1 (Sections 1.1–1.5)",
          concept: "Science belongs to everyone, welcomes wrong hypotheses as learning steps, and constantly grows as better observations arrive!",
        },
        beats: [
          beat("Let us bust three common myths about Science! Myth 1: 'Science only happens in fancy laboratories with white coats.' False — kitchens, gardens, and bicycle shops use the exact same scientific method!"),
          beat("Myth 2: 'If my hypothesis turns out wrong, I failed.' False — disproving a wrong guess brings you one giant step closer to the real answer!"),
          beat("Myth 3: 'Science already has every final answer.' False — science is an unending jigsaw puzzle that keeps growing whenever curious minds like yours ask 'Why?'!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["s1-trap-1", "Wrong Hypothesis = Valuable Clue, NEVER Failure!", 1100], color: "pink" },
          { b: 2, at: 0.2, type: ["s1-trap-2", "To be a wise person, you must first be a 'Whys' person! ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 2 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l2-lab-scientific-method",
        section: "1.5",
        sectionTitle: "1.5 Level 2 Interactive Inquiry Lab",
        pill: "6. Level 2 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done with Science Chapter 1 (Sections 1.1–1.5)? Ready for Practice & Chapter Test!",
        labType: "concept-explorer",
        labTitle: "Level 2 · Controlled Variable Exploration Lab",
        labParams: { defaultA: 5, defaultB: 2 },
        beats: [
          beat("Practice fair scientific testing in this sandbox! Change ONLY ONE slider at a time while holding the other slider steady — that is how scientists test one variable cleanly!"),
          beat("Click Done whenever you are ready to tackle the full Chapter 1 Practice, Printable Worksheet, and Chapter Test!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["s1-l2-lab", "Level 2 Lab: Change ONE Variable at a Time for a Fair Test!", 900], color: "cyan" }],
      },
    ],
  },
};
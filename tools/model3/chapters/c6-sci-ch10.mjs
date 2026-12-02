import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SCI_CH10 = {
  id: "cbse-6-science-living-creatures-exploring-their-characteristics",
  chapter: "living-creatures-exploring-their-characteristics",
  title: "Living Creatures: Exploring their Characteristics",
  textbookRef: "NCERT Class 6 Curiosity · Ch. 10 Living Creatures: Exploring their Characteristics",
  levels: {
    "1": [
      {
        id: "l1-living-vs-nonliving",
        section: "10.1",
        sectionTitle: "What Sets the Living Apart from the Non-living?",
        pill: "1. Living vs Non-Living (Activity 10.1)",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Living Beings vs Non-Living Things",
          leftHeader: "Living Beings",
          rightHeader: "Non-Living Things",
          pairs: [
            { left: "Pigeon/Plant: Shows ALL signs", right: "Car/Cloud: Moves, NOT living" },
            { left: "Grows from inside, needs food", right: "Cannot grow on its own" },
            { left: "Respires, excretes, reproduces", right: "No reproduction or response" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §10.1 & Activity 10.1 (pp. 183–185)",
          text: "During a morning walk, Avadhi spots a shell that could house a living snail. In Activity 10.1, we classify classroom objects and creatures. Movement alone cannot define life—cars and clouds move, yet are non-living, while rooted plants are living because they show ALL essential characteristics of life."
        },
        beats: [
          beat(
            "On a morning walk, Avadhi starts to pick up a snail-like shell until her mother stops her: 'Wait—it isn't moving, yet a living creature may be inside!' That sparks Activity 10.1 in class: how do we truly tell living from non-living?",
            "On a morning walk, Avadhi starts to pick up a shell until her mother stops her: Wait, it is not moving, yet a living creature may be inside! That sparks Activity 10 point 1 in class: how do we truly tell living from non-living?"
          ),
          beat(
            "Students often shout: 'Living things move!' Wait—check that trap! Cars zoom down Indian highways and monsoon clouds drift across the sky, yet cars and clouds are NON-LIVING.",
            "Students often shout: Living things move! Wait, check that trap! Cars zoom down roads and clouds drift across the sky, yet cars and clouds are non-living."
          ),
          beat(
            "Meanwhile, a neem tree or mango plant stays rooted in one spot all its life—yet it IS a living being! Why? Because movement from place to place is only one type of movement.",
            "Meanwhile, a neem tree or mango plant stays rooted in one spot all its life, yet it is a living being! Why? Because walking from place to place is only one type of movement."
          ),
          beat(
            "Golden rule of §10.1: a non-living thing may mimic one sign (like moving), but ONLY a living being shows the full checklist—movement, growth, nutrition, respiration, excretion, response to stimuli, reproduction, and eventually death.",
            "Golden rule of section 10 point 1: a non-living thing may mimic one sign like moving, but only a living being shows the full checklist—movement, growth, nutrition, respiration, excretion, response to stimuli, reproduction, and eventually death."
          )
        ],
        cues: [
          { b: 0, text: "Activity 10.1: Classify surroundings (pencil, book, pigeon, plant)" },
          { b: 1, text: "Exam trap: Moving cars & drifting clouds are still non-living" },
          { b: 2, text: "Plants stay fixed in soil yet are living beings" },
          { b: 3, text: "Living beings share the complete set of life characteristics" }
        ]
      },
      {
        id: "l1-movement-growth-nutrition-respiration",
        section: "10.1",
        sectionTitle: "Movement, Growth, Food & Respiration",
        pill: "2. Movement, Growth, Food & Breathing",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Core Characteristics of Living Beings (Part 1)",
          center: "Life Processes (1)",
          items: [
            { label: "Movement", detail: "Plants open flowers & trap bugs" },
            { label: "Growth", detail: "Permanent inside size increase" },
            { label: "Nutrition", detail: "Food gives energy & repair" },
            { label: "Respiration", detail: "Breathing; leaves use stomata" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §10.1 (pp. 185–186)",
          text: "Even fixed plants show movements—flowers opening, climbers coiling around supports, and insectivorous Drosera folding sticky hair-like leaves over insects. Living beings grow permanently from within, need food (nutrition), and respire (plants exchange air through tiny leaf pores called stomata)."
        },
        beats: [
          beat(
            "Even without legs, plants show real movement! Flowers open at sunrise, climbers coil around bamboo sticks, and insectivorous plants like Drosera fold sticky hair-like projections over trapped insects!",
            "Even without legs, plants show real movement! Flowers open at sunrise, climbers coil around supports, and insectivorous plants like Drosera fold sticky hair-like projections over trapped insects."
          ),
          beat(
            "Second sign: Growth—a permanent increase in size from INSIDE the body. Remember how last year's school uniform became too short this year? You grew from within!",
            "Second sign: Growth, a permanent increase in size from inside the body. Remember how last year's school uniform became too short this year? You grew from within."
          ),
          beat(
            "Third sign: Nutrition (food). Animals eat plants or other animals for energy, growth, and repair, while green plants prepare their own food in their leaves.",
            "Third sign: Nutrition, or food. Animals eat plants or other animals for energy, growth, and repair, while green plants make their own food in their leaves."
          ),
          beat(
            "Fourth sign: Respiration—living beings take in air and release gases to get energy from food. Breathing is part of respiration! Feel your chest rise when you run—and remember plants breathe through microscopic leaf pores called STOMATA.",
            "Fourth sign: Respiration. Living beings take in air and release gases to get energy from food. Breathing is part of respiration, and plants exchange air through tiny leaf pores called stomata."
          )
        ],
        cues: [
          { b: 0, text: "Plant movement: flowers opening, climbers coiling, Drosera trapping insects" },
          { b: 1, text: "Growth = permanent increase in size from inside the body" },
          { b: 2, text: "Nutrition = taking/making food for growth, repair & energy" },
          { b: 3, text: "Respiration = air exchange (humans: lungs/chest; plants: stomata)" }
        ]
      },
      {
        id: "l1-excretion-stimuli-reproduction-death",
        section: "10.1",
        sectionTitle: "Excretion, Stimuli, Reproduction & Death",
        pill: "3. Excretion, Stimuli & Reproduction",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Core Characteristics of Living Beings (Part 2)",
          center: "Life Processes (2)",
          items: [
            { label: "Excretion", detail: "Sweat, urine; droplets on leaves" },
            { label: "Stimuli Response", detail: "Mimosa folds leaves on touch" },
            { label: "Reproduction", detail: "Young ones continue the species" },
            { label: "Natural Death", detail: "Every living body ends its life" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §10.1 (pp. 186–187)",
          text: "Excretion is the removal of wastes from the body (sweat and urine in animals; tiny droplets on grass/rose leaves in plants). Any event prompting a reaction is a stimulus (stepping on a thorn, Mimosa folding leaves). Reproduction produces young ones of one's own kind so life continues; finally, all living beings die."
        },
        beats: [
          beat(
            "Fifth sign: Excretion—getting rid of wastes built up inside the body. Humans excrete wastes through urine and salty sweat (those white salt patches on summer shirts!); plants release excess water and salts as tiny droplets on grass or rose leaves.",
            "Fifth sign: Excretion, getting rid of wastes from the body. Humans excrete wastes through urine and sweat, while plants release excess water and salts as tiny droplets on grass or rose leaves."
          ),
          beat(
            "Sixth sign: Response to stimuli! A STIMULUS is any event or change that makes a living being react—pulling your foot away from a thorn, mouth watering at hot jalebis, or a touch-me-not (Mimosa / chhui-mui) folding its leaves the instant you touch it (or certain plants folding leaves after sunset)!",
            "Sixth sign: Response to stimuli! A stimulus is any event or change that makes a living being react, like pulling your foot from a thorn, or a touch-me-not Mimosa plant folding its leaves the instant you touch it."
          ),
          beat(
            "Seventh sign: Reproduction—producing new individuals of one's own kind (cats having kittens, bean pods holding seeds). Reproduction ensures continuity of life on Earth.",
            "Seventh sign: Reproduction, producing new individuals of one's own kind, like cats having kittens or bean pods holding seeds. Reproduction ensures the continuity of life on Earth."
          ),
          beat(
            "Eighth sign: Death! When a living creature stops showing all life processes—never to grow, respire, or respond again—it dies. A dry wooden chair came from a living tree, yet the wood itself is now non-living!",
            "Eighth sign: Death! When a living creature permanently stops showing all life processes, it dies. A wooden chair came from a living tree, yet the cut wood itself is now non-living."
          )
        ],
        cues: [
          { b: 0, text: "Excretion: sweat & urine in animals; water/salt droplets in plants" },
          { b: 1, text: "Stimulus → reaction (thorn, hot cup, Mimosa folding, sunset leaves)" },
          { b: 2, text: "Reproduction keeps a species continuing across generations" },
          { b: 3, text: "Every living creature eventually dies and loses life processes" }
        ]
      },
      {
        id: "l1-seed-germination-conditions",
        section: "10.2",
        sectionTitle: "Essential Conditions for Germination of a Seed",
        pill: "4. Seed Germination (Activity 10.2)",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Activity 10.2: 4 Bean Pots — What Makes a Seed Sprout?",
          marks: [
            { shape: "rect", x: 35, y: 55, w: 145, h: 110, color: "pink", beat: 1 },
            { shape: "label", x: 107, y: 44, text: "Pot A: Dry + Sun", color: "pink", beat: 1 },
            { shape: "label", x: 107, y: 95, text: "No water", color: "white", beat: 1 },
            { shape: "label", x: 107, y: 138, text: "NO sprout", color: "pink", beat: 1 },

            { shape: "rect", x: 205, y: 55, w: 145, h: 110, color: "cyan", beat: 2 },
            { shape: "rect", x: 207, y: 90, w: 141, h: 73, color: "cyan", beat: 2 },
            { shape: "label", x: 277, y: 44, text: "Pot B: Flooded", color: "cyan", beat: 2 },
            { shape: "label", x: 277, y: 80, text: "Air blocked!", color: "yellow", beat: 2 },
            { shape: "label", x: 277, y: 138, text: "NO sprout", color: "pink", beat: 2 },

            { shape: "rect", x: 375, y: 55, w: 145, h: 110, color: "green", beat: 3 },
            { shape: "label", x: 447, y: 44, text: "Pot C: Moist + Dark", color: "green", beat: 3 },
            { shape: "label", x: 447, y: 95, text: "Water + Air", color: "white", beat: 3 },
            { shape: "label", x: 447, y: 138, text: "SPROUTS!", color: "green", beat: 3 },

            { shape: "rect", x: 545, y: 55, w: 145, h: 110, color: "yellow", beat: 3 },
            { shape: "label", x: 617, y: 44, text: "Pot D: Moist + Sun", color: "yellow", beat: 3 },
            { shape: "label", x: 617, y: 95, text: "Water + Air", color: "white", beat: 3 },
            { shape: "label", x: 617, y: 138, text: "SPROUTS!", color: "green", beat: 3 },

            { shape: "label", x: 360, y: 194, text: "Bean germination needs RIGHT WATER + AIR (soil spaces); sun needed later!", color: "yellow", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §10.2 & Activity 10.2 (pp. 188–190)",
          text: "In Activity 10.2, bean seeds in Pot A (dry) and Pot B (completely submerged in excess water) fail to germinate, whereas Pots C (moist, dark) and D (moist, sunlight) both sprout. Germination needs the right amount of water (to soften the seed coat) and air (in soil spaces)."
        },
        beats: [
          beat(
            "Wait—a dry rajma or bean seed in a kitchen jar looks totally lifeless! Is it living? Give it the right conditions and watch it wake up and sprout—a process called GERMINATION.",
            "Wait, a dry rajma or bean seed in a kitchen jar looks totally lifeless! Is it living? Give it the right conditions and watch it wake up and sprout, a process called germination."
          ),
          beat(
            "Activity 10.2 tests four bean pots for 15 days. Pot A gets sunlight but NO water: zero germination! Water is essential to soften the tough outer seed coat so the tiny embryo inside can grow.",
            "Activity 10 point 2 tests four bean pots for 15 days. Pot A gets sunlight but no water, so zero germination occurs! Water is essential to soften the outer seed coat so the tiny embryo inside can grow."
          ),
          beat(
            "Pot B gets EXCESS water—completely submerged! Surprise: zero germination again! Why? Excess water fills all the tiny air gaps between soil particles, cutting off the AIR (oxygen) the seed needs to respire.",
            "Pot B gets excess water, completely submerged! Surprise: zero germination again! Why? Excess water fills all the tiny air gaps in the soil, cutting off the air the seed needs to respire."
          ),
          beat(
            "Pot C (moist soil in complete darkness) and Pot D (moist soil in sunlight) BOTH sprout! So bean seeds need water and air—not sunlight—to germinate (though exceptions like Coleus/Petunia need light, and Calendula/Zinnia need darkness!).",
            "Pot C with moist soil in complete darkness, and Pot D with moist soil in sunlight, both sprout! So bean seeds need water and air, not sunlight, to germinate."
          )
        ],
        cues: [
          { b: 0, text: "Germination = seed turning into a sprout with root & shoot" },
          { b: 1, text: "Pot A (no water): fails; water softens seed coat & activates embryo" },
          { b: 2, text: "Pot B (excess water): fails; water drives out air from soil gaps" },
          { b: 3, text: "Pots C & D sprout: bean germination needs water + air (not sunlight)" }
        ]
      },
      {
        id: "l1-plant-growth-movement-bose",
        section: "10.3",
        sectionTitle: "Growth and Movement in Plants",
        pill: "5. Roots, Shoots & J.C. Bose (Act. 10.3)",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Activity 10.3: Gravity, Light & J.C. Bose's Crescograph",
          marks: [
            { shape: "rect", x: 45, y: 55, w: 120, h: 105, color: "cyan", beat: 0 },
            { shape: "label", x: 105, y: 44, text: "A: Upright + Sun", color: "cyan", beat: 0 },
            { shape: "line", x1: 105, y1: 105, x2: 105, y2: 72, color: "green", beat: 0 },
            { shape: "line", x1: 105, y1: 105, x2: 105, y2: 145, color: "yellow", beat: 0 },
            { shape: "label", x: 105, y: 174, text: "Shoot ↑  Root ↓", color: "white", beat: 0 },

            { shape: "rect", x: 195, y: 55, w: 135, h: 105, color: "pink", beat: 1 },
            { shape: "label", x: 262, y: 44, text: "B: Upside Down!", color: "pink", beat: 1 },
            { shape: "line", x1: 245, y1: 105, x2: 280, y2: 72, color: "green", beat: 1 },
            { shape: "line", x1: 245, y1: 105, x2: 275, y2: 148, color: "yellow", beat: 1 },
            { shape: "label", x: 262, y: 174, text: "U-turns! Shoot ↑ Root ↓", color: "pink", beat: 1 },

            { shape: "rect", x: 360, y: 55, w: 145, h: 105, color: "yellow", beat: 2 },
            { shape: "label", x: 432, y: 44, text: "C: Light 1 Side", color: "yellow", beat: 2 },
            { shape: "line", x1: 425, y1: 125, x2: 472, y2: 82, color: "green", beat: 2 },
            { shape: "line", x1: 425, y1: 125, x2: 425, y2: 150, color: "yellow", beat: 2 },
            { shape: "label", x: 432, y: 174, text: "Shoot bends to light!", color: "green", beat: 2 },

            { shape: "rect", x: 530, y: 55, w: 155, h: 105, color: "green", beat: 3 },
            { shape: "label", x: 607, y: 74, text: "Know a Scientist", color: "green", beat: 3 },
            { shape: "label", x: 607, y: 98, text: "J.C. Bose (1858–1937)", color: "yellow", beat: 3 },
            { shape: "label", x: 607, y: 122, text: "Built Crescograph:", color: "white", beat: 3 },
            { shape: "label", x: 607, y: 142, text: "recorded plant growth", color: "cyan", beat: 3 },

            { shape: "label", x: 360, y: 196, text: "Shoots grow upward & toward sunlight; roots grow downward!", color: "white", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §10.3, Activity 10.3 & Know a Scientist (pp. 190–193)",
          text: "Activity 10.3 shows that even when a seedling is placed upside down (Beaker B) or lit from one side (Beaker C), roots always grow downward and shoots grow upward toward sunlight. Jagadish Chandra Bose (1858–1937) invented the crescograph to record plant responses to light, heat, electricity, and gravity."
        },
        beats: [
          beat(
            "Once a seed sprouts, how does the tiny seedling know which way is up for leaves and down for soil? Activity 10.3 tests this with three sprouted gram or bean seedlings in clear beakers A, B, and C!",
            "Once a seed sprouts, how does the tiny seedling know which way is up for leaves and down for soil? Activity 10 point 3 tests this with three sprouted seedlings in clear beakers A, B, and C."
          ),
          beat(
            "In Beaker A (upright in full light), the shoot goes straight up and the root goes straight down. Now flip Beaker B completely UPSIDE DOWN! Surprise: both bend sharply—the root curves back downward and the shoot curves back upward!",
            "In Beaker A, upright in full light, the shoot goes straight up and the root goes straight down. Now flip Beaker B completely upside down! Surprise: both bend sharply so the root curves downward and the shoot curves upward."
          ),
          beat(
            "In Beaker C, cover the pot with a cardboard box that has only ONE small light hole on the side. Within days, the shoot leans noticeably toward that bright hole! Conclusion: shoots grow upward toward sunlight, while roots grow downward toward gravity.",
            "In Beaker C, cover the pot with a box that has only one small light hole on the side. Within days, the shoot bends noticeably toward that bright hole! Shoots grow upward toward sunlight, while roots grow downward."
          ),
          beat(
            "Know a Scientist: Great Indian physicist-biologist Jagadish Chandra Bose (1858–1937) built a super-sensitive instrument called the CRESCOGRAPH that magnified tiny plant growth and proved plants sense and respond to light, heat, electricity, and gravity!",
            "Know a Scientist: Great Indian scientist Jagadish Chandra Bose built a sensitive instrument called the crescograph that recorded tiny plant growth and proved plants sense and respond to light, heat, electricity, and gravity."
          )
        ],
        cues: [
          { b: 0, text: "Activity 10.3: Observing root & shoot direction in Beakers A, B, C" },
          { b: 1, text: "Inverted seedling (B) self-corrects: root bends down, shoot bends up" },
          { b: 2, text: "One-sided light (C): shoot bends toward light; roots grow downward" },
          { b: 3, text: "J.C. Bose (1858–1937) invented the crescograph to study plant responses" }
        ]
      },
      {
        id: "l1-life-cycle-of-plant",
        section: "10.4",
        sectionTitle: "Life Cycle of a Plant",
        pill: "6. Life Cycle of a Plant (Activity 10.4)",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "Activity 10.4: Seed-to-Seed Life Cycle of a Bean Plant",
          items: [
            { label: "1. Seed → Seedling", detail: "Water & air trigger root + shoot sprout" },
            { label: "2. Leaves → Flowers", detail: "Plant grows tall, blooms into flowers" },
            { label: "3. Pods & New Seeds", detail: "Fruits hold seeds; parent dies, cycle repeats" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §10.4 & Activity 10.4 (pp. 194–195)",
          text: "In Activity 10.4, observing a bean or bhindi plant over three months reveals its full life cycle: seed → germination into seedling → mature plant → flowers → fruit/pods containing new seeds → drying/death of parent plant while new seeds restart the cycle."
        },
        beats: [
          beat(
            "In Activity 10.4, plant a bean or bhindi (okra) seed in a sunny pot and keep a three-month plant diary. What amazing transformations happen from week to week?",
            "In Activity 10 point 4, plant a bean or bhindi seed in a sunny pot and keep a three-month plant diary. What transformations happen from week to week?"
          ),
          beat(
            "Stage 1: Given moist soil and air, the seed germinates into a tiny seedling with roots anchoring downward and green leaves unfolding upward into the sun.",
            "Stage 1: Given moist soil and air, the seed germinates into a tiny seedling with roots anchoring downward and green leaves unfolding upward into the sun."
          ),
          beat(
            "Stage 2: Over several weeks, the stem grows taller, more branches and leaves appear, and tiny flower buds open into colourful flowers.",
            "Stage 2: Over several weeks, the stem grows taller, more branches and leaves appear, and tiny flower buds open into colourful flowers."
          ),
          beat(
            "Stage 3: Flowers develop into bean pods (fruits) packed with brand-new seeds! Eventually the parent plant turns yellow, dries up, and dies—while its seeds lie ready to start the next generation's LIFE CYCLE!",
            "Stage 3: Flowers develop into bean pods packed with brand-new seeds! Eventually the parent plant dries up and dies, while its seeds are ready to start the next generation's life cycle."
          )
        ],
        cues: [
          { b: 0, text: "Activity 10.4: Track a bean or bhindi plant over ~3 months" },
          { b: 1, text: "Seed germinates into seedling with growing root & leafy shoot" },
          { b: 2, text: "Young plant matures and produces flowers" },
          { b: 3, text: "Flowers → pods/fruits with seeds → parent dies, new seeds repeat cycle" }
        ]
      }
    ],
    "2": [
      {
        id: "l2-mosquito-life-cycle",
        section: "10.5.1",
        sectionTitle: "Life Cycle of a Mosquito",
        pill: "1. Mosquito Life Cycle (Activity 10.5)",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "4 Stages of Mosquito Life Cycle (Activity 10.5)",
          marks: [
            { shape: "rect", x: 45, y: 55, w: 135, h: 68, color: "white", beat: 1 },
            { shape: "label", x: 112, y: 80, text: "Stage I: EGGS", color: "yellow", beat: 1 },
            { shape: "label", x: 112, y: 104, text: "Laid on/near water", color: "white", beat: 1 },

            { shape: "line", x1: 185, y1: 88, x2: 220, y2: 88, color: "cyan", beat: 1 },
            { shape: "polygon", points: [[224, 88], [214, 82], [214, 94]], color: "cyan", beat: 1 },

            { shape: "rect", x: 228, y: 55, w: 135, h: 68, color: "cyan", beat: 2 },
            { shape: "label", x: 295, y: 80, text: "Stage II: LARVA", color: "cyan", beat: 2 },
            { shape: "label", x: 295, y: 104, text: "Worm-like wriggler", color: "white", beat: 2 },

            { shape: "line", x1: 368, y1: 88, x2: 403, y2: 88, color: "cyan", beat: 2 },
            { shape: "polygon", points: [[407, 88], [397, 82], [397, 94]], color: "cyan", beat: 2 },

            { shape: "rect", x: 410, y: 55, w: 135, h: 68, color: "pink", beat: 2 },
            { shape: "label", x: 477, y: 80, text: "Stage III: PUPA", color: "pink", beat: 2 },
            { shape: "label", x: 477, y: 104, text: "Comma-shaped", color: "white", beat: 2 },

            { shape: "line", x1: 550, y1: 88, x2: 580, y2: 88, color: "green", beat: 3 },
            { shape: "polygon", points: [[584, 88], [574, 82], [574, 94]], color: "green", beat: 3 },

            { shape: "rect", x: 585, y: 55, w: 110, h: 68, color: "green", beat: 3 },
            { shape: "label", x: 640, y: 80, text: "IV: ADULT", color: "green", beat: 3 },
            { shape: "label", x: 640, y: 104, text: "Flies out!", color: "white", beat: 3 },

            { shape: "label", x: 360, y: 158, text: "Activity 10.5 proof: Isolate larva & pupa in water jars!", color: "yellow", beat: 2 },
            { shape: "label", x: 360, y: 184, text: "Larva turns into Pupa → Pupa transforms into Adult Mosquito!", color: "green", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §10.5.1 & Activity 10.5 (pp. 196–199)",
          text: "A mosquito passes through four distinct stages: egg → larva → pupa → adult mosquito. In Activity 10.5, Avadhi separates aquatic larvae and pupae into two jars to prove larvae turn into pupae, and pupae transform into flying adult mosquitoes."
        },
        beats: [
          beat(
            "Do mosquitoes begin life with wings? Not at all! Look inside an open stagnant water drum or desert cooler during monsoon, and you might spot tiny wriggling creatures.",
            "Do mosquitoes begin life with wings? Not at all! Look inside an open stagnant water drum or desert cooler, and you might spot tiny wriggling creatures."
          ),
          beat(
            "Stage I begins when an adult female mosquito lays tiny EGGS directly on or near stagnant water. Those eggs hatch into active, worm-like Stage II LARVAE (wrigglers) that swim in the water.",
            "Stage 1 begins when an adult female mosquito lays tiny eggs directly on or near stagnant water. Those eggs hatch into active, worm-like Stage 2 larvae that swim in the water."
          ),
          beat(
            "How did Avadhi prove in Activity 10.5 whether larva comes before pupa? She separated larvae into one jar and comma-shaped PUPAE into another! In a few days, larvae became pupae, and pupae emerged as winged adults—never the reverse!",
            "How did Avadhi prove in Activity 10 point 5 whether larva comes before pupa? She separated larvae into one jar and comma-shaped pupae into another! In a few days, larvae became pupae, and pupae emerged as winged adults."
          ),
          beat(
            "Notice how dramatically body shape changes across the 4 stages: Egg → Larva → Pupa → Adult Mosquito! If you only saw a larva and an adult side by side, you'd never guess they are the exact same creature.",
            "Notice how dramatically body shape changes across the four stages: egg, larva, pupa, adult mosquito! If you only saw a larva and an adult side by side, you would never guess they are the exact same creature."
          )
        ],
        cues: [
          { b: 0, text: "Mosquitoes breed in stagnant water (coolers, tyres, flower pots)" },
          { b: 1, text: "Stage I: Egg → Stage II: Aquatic worm-like Larva" },
          { b: 2, text: "Activity 10.5: Isolate larva & pupa to verify Larva → Pupa → Adult" },
          { b: 3, text: "Complete sequence: Egg → Larva → Pupa → Adult mosquito" }
        ]
      },
      {
        id: "l2-prevent-mosquito-breeding",
        section: "10.5.1",
        sectionTitle: "Stopping Mosquito Breeding",
        pill: "2. Stopping Mosquito Breeding",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "Breaking the Mosquito Life Cycle in Stagnant Water",
          items: [
            { label: "1. Stagnant Water", detail: "Eggs, larvae & pupae live in still water" },
            { label: "2. Surface Breathing", detail: "Larvae & pupae swim up to breathe air" },
            { label: "3. Cut Off Air / Drain", detail: "Empty coolers/pots or add thin oil film" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §10.5.1 Mosquito Control (pp. 196–198)",
          text: "Female mosquitoes transmit dangerous diseases like malaria, dengue, and chikungunya. Because larvae and pupae must come to the water surface to breathe air, draining stagnant water—or spraying kerosene oil to form a thin air-blocking film—breaks their life cycle."
        },
        beats: [
          beat(
            "Why do municipal health teams and schools inspect desert coolers, terrace flower pots, and old tyres after every rain? Because mosquitoes carry malaria, dengue, and chikungunya!",
            "Why do health teams and schools inspect desert coolers, flower pots, and old tyres after every rain? Because mosquitoes carry malaria, dengue, and chikungunya."
          ),
          beat(
            "Here is the mosquito's weak spot: both the larva and pupa live inside stagnant water, yet neither can breathe underwater like a fish! Both must swim up to the water surface repeatedly to gulp air.",
            "Here is the mosquito's weak spot: both the larva and pupa live inside stagnant water, yet neither can breathe underwater like a fish! Both must swim up to the water surface repeatedly to gulp air."
          ),
          beat(
            "When a thin layer of kerosene oil is sprayed on stagnant puddles or blocked drains, the oil floats on top and seals the water surface—cutting off air so larvae and pupae suffocate before becoming biting adults!",
            "When a thin layer of kerosene oil is sprayed on stagnant puddles or blocked drains, the oil floats on top and seals the water surface, cutting off air so larvae and pupae suffocate before becoming adults."
          ),
          beat(
            "Even better around home and school: empty and scrub coolers weekly, cover overhead tanks tightly, and never let rainwater pool in broken pots or tyres—no stagnant water means no breeding!",
            "Even better around home and school: empty and scrub coolers weekly, cover water tanks tightly, and never let rainwater pool in broken pots or tyres. No stagnant water means no breeding."
          )
        ],
        cues: [
          { b: 0, text: "Mosquitoes spread malaria, dengue, and chikungunya" },
          { b: 1, text: "Larvae & pupae rise to the water surface to breathe air" },
          { b: 2, text: "Kerosene oil film blocks air at surface → disrupts breeding" },
          { b: 3, text: "Best habit: drain stagnant water in coolers, pots & tyres weekly" }
        ]
      },
      {
        id: "l2-frog-life-cycle",
        section: "10.5.2",
        sectionTitle: "Life Cycle of a Frog",
        pill: "3. Life Cycle of a Frog",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Frog Life Cycle: From Pond Spawn to Land & Water Adult",
          marks: [
            { shape: "rect", x: 30, y: 58, w: 120, h: 86, color: "white", beat: 1 },
            { shape: "circle", cx: 75, cy: 90, r: 8, color: "cyan", beat: 1 },
            { shape: "circle", cx: 92, cy: 96, r: 8, color: "cyan", beat: 1 },
            { shape: "circle", cx: 108, cy: 88, r: 8, color: "cyan", beat: 1 },
            { shape: "label", x: 90, y: 126, text: "1. Spawn (Day 1)", color: "yellow", beat: 1 },

            { shape: "line", x1: 152, y1: 100, x2: 174, y2: 100, color: "cyan", beat: 1 },
            { shape: "polygon", points: [[178, 100], [168, 94], [168, 106]], color: "cyan", beat: 1 },

            { shape: "rect", x: 180, y: 58, w: 125, h: 86, color: "cyan", beat: 2 },
            { shape: "label", x: 242, y: 84, text: "2. Tadpole + Tail", color: "cyan", beat: 2 },
            { shape: "label", x: 242, y: 106, text: "(Day 7–10)", color: "white", beat: 2 },
            { shape: "label", x: 242, y: 126, text: "Swims, gills", color: "yellow", beat: 2 },

            { shape: "line", x1: 307, y1: 100, x2: 329, y2: 100, color: "cyan", beat: 2 },
            { shape: "polygon", points: [[333, 100], [323, 94], [323, 106]], color: "cyan", beat: 2 },

            { shape: "rect", x: 335, y: 58, w: 160, h: 86, color: "pink", beat: 2 },
            { shape: "label", x: 415, y: 84, text: "3. Legs → Froglet", color: "pink", beat: 2 },
            { shape: "label", x: 415, y: 106, text: "8–12 weeks", color: "white", beat: 2 },
            { shape: "label", x: 415, y: 126, text: "Tail shrinks!", color: "yellow", beat: 2 },

            { shape: "line", x1: 497, y1: 100, x2: 519, y2: 100, color: "green", beat: 3 },
            { shape: "polygon", points: [[523, 100], [513, 94], [513, 106]], color: "green", beat: 3 },

            { shape: "rect", x: 525, y: 58, w: 165, h: 86, color: "green", beat: 3 },
            { shape: "label", x: 607, y: 84, text: "4. Adult Frog", color: "green", beat: 3 },
            { shape: "label", x: 607, y: 106, text: "(14 weeks)", color: "white", beat: 3 },
            { shape: "label", x: 607, y: 126, text: "Water + Land", color: "cyan", beat: 3 },

            { shape: "label", x: 360, y: 178, text: "Stage IA Spawn (Day 1) → IB Embryo (Day 3–4) → IIA/B Tadpole → III Froglet → IV Adult", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §10.5.2 (pp. 199–201)",
          text: "On a rainy walk to a shallow pond, Avadhi and Aayush see frog spawn (jelly-like cluster of eggs, Day 1). Eggs develop into embryo (Day 3–4) → tadpole with tail (Day 7–10) → tadpole with legs (8–10 weeks) → froglet (12 weeks) → adult frog (14 weeks) living in both water and on land."
        },
        beats: [
          beat(
            "One rainy afternoon, Avadhi and Aayush wear full sleeves and full pants (to guard against mosquitoes!) and walk with their science teacher to a shallow pond to observe frog spawn.",
            "One rainy afternoon, Avadhi and Aayush wear full sleeves and full pants and walk with their science teacher to a shallow pond to observe frog spawn."
          ),
          beat(
            "On Day 1, frogs lay hundreds of eggs held together in a clear, protective jelly-like cluster called SPAWN. By Day 3–4, a tiny embryo takes shape inside each jelly egg.",
            "On Day 1, frogs lay hundreds of eggs held together in a protective jelly-like cluster called spawn. By Day 3 to 4, a tiny embryo takes shape inside each egg."
          ),
          beat(
            "By Day 7–10, a tail-wiggling TADPOLE hatches! It has no legs, swims like a little fish, and breathes underwater. Around 8–10 weeks, hind legs sprout; by 12 weeks, it becomes a FROGLET as the tail gradually shrinks away!",
            "By Day 7 to 10, a tail-wiggling tadpole hatches! It has no legs and swims like a little fish. Around 8 to 10 weeks, legs grow; by 12 weeks, it becomes a froglet as the tail shrinks away."
          ),
          beat(
            "By 14 weeks, the tail disappears completely and it hops onto land as an ADULT FROG—capable of living both in water and on land (breathing via lungs on land and moist skin in water)!",
            "By 14 weeks, the tail disappears completely and it hops onto land as an adult frog, living both in water and on land!"
          )
        ],
        cues: [
          { b: 0, text: "Safety tip: wear full sleeves near monsoon ponds & watch from safe edge" },
          { b: 1, text: "Spawn = jelly-like cluster of frog eggs (Day 1) → Embryo (Day 3–4)" },
          { b: 2, text: "Tadpole (tail, Day 7–10) → Tadpole with legs (8–10 wk) → Froglet (12 wk)" },
          { b: 3, text: "Adult frog (14 wk): no tail, strong hind legs, lives in water & on land" }
        ]
      },
      {
        id: "l2-compare-mosquito-frog",
        section: "10.5",
        sectionTitle: "Comparing Mosquito and Frog Life Cycles",
        pill: "4. Mosquito vs Frog Life Cycles",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Mosquito vs Frog Life Cycles",
          leftHeader: "Mosquito Life Cycle",
          rightHeader: "Frog Life Cycle",
          pairs: [
            { left: "Stages: Egg → Larva → Pupa", right: "Stages: Spawn → Tadpole → Froglet" },
            { left: "Has distinct pupa stage", right: "No pupa stage; tail shrinks" },
            { left: "Adult flies in air (insect)", right: "Adult lives on land & water" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §10.5 & Exercises Q6 (pp. 196–203)",
          text: "Both mosquitoes and frogs lay eggs in or near water and undergo major body changes from aquatic young stages to adults. However, mosquitoes pass through larva and pupa stages into flying insects, whereas frogs pass through tadpole and froglet stages (with no pupa) into amphibians."
        },
        beats: [
          beat(
            "A favourite NCERT Chapter 10 question asks: compare the life cycles of a mosquito and a frog! Start with what they SHARE.",
            "A favourite NCERT Chapter 10 question asks: compare the life cycles of a mosquito and a frog! Start with what they share."
          ),
          beat(
            "Similarities: Both start as eggs laid in or near water, both spend their young stages living strictly in water, and both undergo dramatic transformations in body shape before reaching adulthood.",
            "Similarities: Both start as eggs laid in or near water, both spend their young stages living strictly in water, and both undergo dramatic transformations in body shape before reaching adulthood."
          ),
          beat(
            "Differences: A mosquito goes Egg → Larva → Pupa → flying Adult insect, whereas a frog has NO pupa stage—it goes Spawn → Tadpole → Tadpole with legs → Froglet → Adult frog living both on land and in water!",
            "Differences: A mosquito goes egg, larva, pupa, flying adult insect, whereas a frog has no pupa stage. It goes spawn, tadpole, froglet, to an adult frog living both on land and in water!"
          )
        ],
        cues: [
          { b: 0, text: "Compare both similarities and differences clearly in exams" },
          { b: 1, text: "Shared: eggs in/near water, aquatic young, big body transformation" },
          { b: 2, text: "Different: mosquito has pupa & flies; frog has tadpole/froglet & hops/swims" }
        ]
      },
      {
        id: "l2-germination-tropism-traps",
        section: "10.2–10.3",
        sectionTitle: "Common Exam Traps in Germination & Tropism",
        pill: "5. Germination & Plant Tropism Traps",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Germination Traps vs Real Science",
          leftHeader: "Common Exam Trap",
          rightHeader: "Real Scientific Reason",
          pairs: [
            { left: "Trap: Waterlogged seed swells", right: "Fact: Excess water blocks air!" },
            { left: "Trap: Seeds need sun to sprout", right: "Fact: Bean sprouts in dark too" },
            { left: "Trap: Dry chana is non-living", right: "Fact: Living, waits for water" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · §10.2–10.3 & Exercises Q7–Q8 (pp. 188–193, 203)",
          text: "Do not confuse seed germination with photosynthesis: germinating bean seeds use stored food inside the seed and need only water and air (soil spaces). Sunlight is needed AFTER green leaves appear to keep growing healthily."
        },
        beats: [
          beat(
            "Let's bust three classic Chapter 10 exam traps! Trap 1: 'Seeds in Pot B got plenty of water—why didn't they sprout?' Because flooding soil squeezes out air from soil pores, drowning the respiring seed!",
            "Let us bust three classic Chapter 10 exam traps! Trap 1: Seeds in Pot B got plenty of water, why did they not sprout? Because flooding soil squeezes out air from soil pores, drowning the seed."
          ),
          beat(
            "Trap 2: 'Do bean seeds need sunlight to germinate?' Look back at Pot C in Activity 10.2: moist bean seeds sprouted fine in total darkness! They use food stored inside the seed first, and only need sunlight once green leaves unfold.",
            "Trap 2: Do bean seeds need sunlight to germinate? Look back at Pot C: moist bean seeds sprouted fine in total darkness! They use stored food first, and need sunlight later once green leaves unfold."
          ),
          beat(
            "Trap 3: 'Is a dry chana or rajma seed non-living?' No! A seed is a resting living structure holding a tiny embryo—add right water and air, and it germinates, grows, respires, and continues the plant's life cycle!",
            "Trap 3: Is a dry chana or rajma seed non-living? No! A seed is a resting living structure holding a tiny embryo. Add right water and air, and it germinates and grows!"
          )
        ],
        cues: [
          { b: 0, text: "Excess water prevents sprouting by blocking oxygen/air in soil" },
          { b: 1, text: "Bean germination needs water + air; light is needed later for leaves" },
          { b: 2, text: "Dry seeds are living embryos waiting for germination conditions" }
        ]
      },
      {
        id: "l2-chapter-mastery-puzzles",
        section: "10.1–10.5",
        sectionTitle: "Chapter 10 Synthesis & Case Puzzles",
        pill: "6. Chapter 10 Mastery & Case Puzzles",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Chapter 10 Big Picture Checklist",
          center: "Living Creature Test",
          items: [
            { label: "Complete Checklist", detail: "Movement alone never proves life" },
            { label: "Seed Germination", detail: "Right water + soil air spaces" },
            { label: "Plant Responses", detail: "Roots ↓, Shoots ↑ (Crescograph)" },
            { label: "Animal Cycles", detail: "Mosquito (4) & Frog (spawn→frog)" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Ch. 10 Exercises Q7–Q10 (pp. 202–204)",
          text: "Apply Chapter 10 ideas to open-ended problems: Tara & Vijay's sideways pot (roots curve down, shoots curve up toward light), testing unknown shells or seeds carefully, and seeing how reproduction links individual death to species survival."
        },
        beats: [
          beat(
            "Final challenge from NCERT Exercises (like Tara and Vijay's experiment): suppose a potted plant gets knocked onto its side for a week near a sunny window. What happens to the root and shoot?",
            "Final challenge from NCERT Exercises, like Tara and Vijay's experiment: suppose a potted plant gets knocked onto its side for a week near a sunny window. What happens to the root and shoot?"
          ),
          beat(
            "Both bend smoothly! The shoot tips curve upward toward the window's sunlight, while the roots inside the soil curve downward toward gravity—just as we proved in Activity 10.3 and J.C. Bose measured with his crescograph!",
            "Both bend smoothly! The shoot tips curve upward toward the window's sunlight, while the roots inside the soil curve downward toward gravity, just as we proved in Activity 10 point 3."
          ),
          beat(
            "Put the whole chapter together: never judge life by a single trait like car motion; test seeds with right water and air; watch plants respond to light and gravity; and respect aquatic life cycles of frogs and mosquitoes!",
            "Put the whole chapter together: never judge life by a single trait like car motion; test seeds with right water and air; watch plants respond to light and gravity; and understand the aquatic life cycles of frogs and mosquitoes."
          )
        ],
        cues: [
          { b: 0, text: "Sideways pot puzzle: predict root & shoot curvature after 1 week" },
          { b: 1, text: "Roots turn downward; shoots bend upward toward window light" },
          { b: 2, text: "Full mastery: 8 life traits + germination + tropisms + animal cycles" }
        ]
      }
    ]
  }
};
// tools/model3/chapters/c6-sci-ch2.mjs
// Full Textbook-Depth Sub-Chapter Module — NCERT Class 6 Curiosity Science
// Chapter 2: Diversity in the Living World (Sections 2.1 through 2.5, pp. 11–34)
// Strictly validated against ChalkVisual.tsx (720x210, green|yellow|cyan|pink|white, polygon [[x,y]], flow<=3, compare<=34ch)

import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SCI_CH2 = {
  id: "cbse-6-science-diversity-in-the-living-world",
  chapter: "diversity-in-the-living-world",
  title: "Diversity in the Living World",
  textbookRef: "NCERT Class 6 Curiosity · Ch. 2 Diversity in the Living World",
  levels: {
    "1": [
      // -------------------------------------------------------------------
      // 2.1 BIODIVERSITY IN NATURE
      // -------------------------------------------------------------------
      {
        id: "l1-sec-2-1-biodiversity",
        section: "2.1",
        sectionTitle: "2.1 Biodiversity Around Us",
        pill: "1. 2.1 Biodiversity",
        kind: "chalkboard",
        visual: {
          kind: "concept-map",
          title: "Biodiversity in Nature",
          items: ["Plants & Trees", "Birds & Insects", "Land & Sea Animals", "All Depend on Each Other"],
        },
        textbookBox: {
          ref: "NCERT Curiosity Ch. 2 · Section 2.1 Nature Walk & Biodiversity (pp. 11–13)",
          concept: "Biodiversity means the rich variety of plants, animals, birds, and tiny organisms living in a region! Every living thing plays a role — trees shelter birds, bees pollinate flowers, and animals disperse seeds.",
          example: "On Dr. Raghu's nature walk, students noticed grasses, neem trees, butterflies, crows, and ants all sharing one park!",
        },
        tip: "Grouping organisms by shared features makes studying millions of living species clear and simple!",
        beats: [
          beat("Hello everyone, and welcome to Chapter 2: Diversity in the Living World! Join Dr. Raghu and Maniram chacha on a morning nature walk — listen to bird calls, look at tall neem trees, tiny blades of grass, ants, and butterflies!"),
          beat("This rich variety of plants and animals living together in an area is called Biodiversity. Even a single school garden holds dozens of distinct living species!"),
          beat("Notice how every creature depends on others: leafy trees give shade and nesting branches to birds, flowers give nectar to bees, and bees help flowers make fruits and seeds!"),
          beat("Because Earth holds millions of different plants and animals, scientists group them by shared features (like stems, leaves, roots, and movement) to understand them better!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["s2-21-1", "Biodiversity = Variety of all plants & animals in a region", 1100], color: "green" },
          { b: 3, at: 0.2, type: ["s2-21-2", "Grouping by shared features helps us study diversity cleanly ✓", 1200], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 2.2 GROUPING PLANTS (HERBS, SHRUBS, TREES, CLIMBERS & CREEPERS)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-2-2-grouping-plants",
        section: "2.2",
        sectionTitle: "2.2 Grouping Plants by Stem & Height",
        pill: "2. 2.2 Grouping Plants",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 2.2: Herbs, Shrubs, Trees, Climbers & Creepers!",
          marks: [
            { shape: "line", x: 92, y: 146, x2: 92, y2: 102, beat: 0, color: "green" },
            { shape: "circle", x: 92, y: 94, r: 16, beat: 0, color: "green" },
            { shape: "label", x: 46, y: 174, text: "Herb (Soft)", beat: 0, color: "green" },
            { shape: "line", x: 235, y: 146, x2: 205, y2: 96, beat: 1, color: "yellow" },
            { shape: "line", x: 235, y: 146, x2: 265, y2: 96, beat: 1, color: "yellow" },
            { shape: "circle", x: 235, y: 88, r: 28, beat: 1, color: "yellow" },
            { shape: "label", x: 180, y: 174, text: "Shrub (Base wood)", beat: 1, color: "yellow" },
            { shape: "rect", x: 382, y: 88, width: 22, height: 58, beat: 2, color: "pink" },
            { shape: "circle", x: 393, y: 66, r: 38, beat: 2, color: "green" },
            { shape: "label", x: 344, y: 174, text: "Tree (Thick trunk)", beat: 2, color: "cyan" },
            { shape: "label", x: 495, y: 74, text: "Weak Stems:", beat: 3, color: "pink" },
            { shape: "label", x: 495, y: 110, text: "• Climber: climbs up (Pea)", beat: 3, color: "cyan" },
            { shape: "label", x: 495, y: 146, text: "• Creeper: ground (Pumpkin)", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Curiosity Ch. 2 · Section 2.2 Grouping Plants (pp. 14–16)",
          concept: "Herbs = short with soft green stems (tomato, coriander). Shrubs = medium with hard woody stems branching near the ground (rose, hibiscus). Trees = tall with a thick woody trunk branching high up (mango, neem). Weak stems = Climbers (climb support) & Creepers (spread on ground).",
          example: "Tomato = Herb · Rose/Tulsi = Shrub · Mango = Tree · Money plant = Climber · Pumpkin = Creeper.",
        },
        beats: [
          beat("Let us group plants by height, stem hardness, and where branches begin! First, Herbs are short plants with soft, green, tender stems — like tomato, coriander, and mint."),
          beat("Second, Shrubs are medium-sized plants with hard woody (though not very thick) stems whose branches sprout right near the ground — like rose, hibiscus, and tulsi!"),
          beat("Third, Trees are tall plants with a thick, hard brown woody trunk whose branches spread out high above the ground — like mango, neem, and banyan trees!"),
          beat("What about plants with weak stems that cannot stand upright? Climbers (like pea and money plant) coil up a stick or wall for support, while Creepers (like pumpkin and watermelon) spread flat along the ground!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["s2-22a-1", "Herb (soft) · Shrub (woody near base) · Tree (tall thick trunk)", 1200], color: "yellow" },
          { b: 3, at: 0.2, type: ["s2-22a-2", "Weak stems: Climbers climb up · Creepers spread on ground ✓", 1200], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 2.2 LEAF VENATION & ROOT SYSTEMS
      // -------------------------------------------------------------------
      {
        id: "l1-sec-2-2-venation-roots",
        section: "2.2",
        sectionTitle: "2.2 Leaf Venation & Root Systems",
        pill: "3. 2.2 Leaves & Roots",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 2.2: Reticulate vs Parallel Venation  &  Taproot vs Fibrous Root!",
          marks: [
            { shape: "polygon", points: [[125, 28], [178, 72], [125, 118], [72, 72]], beat: 0, color: "green" },
            { shape: "line", x: 125, y: 28, x2: 125, y2: 118, beat: 0, color: "yellow" },
            { shape: "line", x: 125, y: 58, x2: 158, y2: 46, beat: 0, color: "yellow" },
            { shape: "line", x: 125, y: 82, x2: 92, y2: 68, beat: 0, color: "yellow" },
            { shape: "label", x: 46, y: 146, text: "Reticulate (Net-like)", beat: 0, color: "green" },
            { shape: "line", x: 125, y: 156, x2: 125, y2: 196, beat: 1, color: "pink" },
            { shape: "line", x: 125, y: 168, x2: 102, y2: 184, beat: 1, color: "pink" },
            { shape: "line", x: 125, y: 174, x2: 148, y2: 190, beat: 1, color: "pink" },
            { shape: "label", x: 165, y: 184, text: "↔ Taproot!", beat: 1, color: "pink" },
            { shape: "rect", x: 390, y: 34, width: 145, height: 76, beat: 2, color: "cyan" },
            { shape: "line", x: 390, y: 54, x2: 535, y2: 54, beat: 2, color: "yellow" },
            { shape: "line", x: 390, y: 74, x2: 535, y2: 74, beat: 2, color: "yellow" },
            { shape: "line", x: 390, y: 94, x2: 535, y2: 94, beat: 2, color: "yellow" },
            { shape: "label", x: 382, y: 142, text: "Parallel (Side-by-side)", beat: 2, color: "cyan" },
            { shape: "line", x: 462, y: 154, x2: 432, y2: 194, beat: 3, color: "yellow" },
            { shape: "line", x: 462, y: 154, x2: 452, y2: 196, beat: 3, color: "yellow" },
            { shape: "line", x: 462, y: 154, x2: 472, y2: 196, beat: 3, color: "yellow" },
            { shape: "line", x: 462, y: 154, x2: 492, y2: 194, beat: 3, color: "yellow" },
            { shape: "label", x: 512, y: 184, text: "↔ Fibrous Root!", beat: 3, color: "yellow" },
          ],
        },
        textbookBox: {
          ref: "NCERT Curiosity Ch. 2 · Leaf Venation & Roots (pp. 17–20)",
          concept: "Venation is the pattern of veins on a leaf! Reticulate = net-like web (hibiscus, peepal) ↔ Taproot (1 thick main root + side branches). Parallel = straight parallel veins (banana, grass, wheat) ↔ Fibrous root (bunch of similar thin roots)!",
          example: "Hibiscus/Mustard: Reticulate + Taproot · Grass/Wheat/Banana: Parallel + Fibrous root!",
        },
        beats: [
          beat("Hold a hibiscus or peepal leaf up to the sunlight: thin lines called Veins form a branching net-like web on both sides of the central midrib — that is Reticulate Venation!"),
          beat("Look underground at plants with reticulate leaves (like mustard, chickpea, and hibiscus): they grow a Taproot — ONE thick main central root with smaller side roots branching out!"),
          beat("Now examine a banana leaf, wheat leaf, or blade of grass: the veins run straight side-by-side without crossing like railway tracks — that is Parallel Venation!"),
          beat("Look underground at plants with parallel leaves (like grass, wheat, and onion): instead of one thick main root, a bunch of similar thin roots sprout directly from the stem base — a Fibrous Root!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["s2-22b-1", "Reticulate Leaf (net web) ↔ Taproot (1 thick main root)", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["s2-22b-2", "Parallel Leaf (side-by-side) ↔ Fibrous Root (thin bunch) ✓", 1200], color: "cyan" },
        ],
      },

      // -------------------------------------------------------------------
      // 2.3 SEEDS & COTYLEDONS (DICOT vs MONOCOT GOLDEN TRIAD!)
      // -------------------------------------------------------------------
      {
        id: "l1-sec-2-3-dicot-monocot",
        section: "2.3",
        sectionTitle: "2.3 Seeds, Cotyledons (Dicot vs Monocot)",
        pill: "4. 2.3 Dicot vs Monocot",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "NCERT Activity: The Golden Plant Triad (Seed ↔ Leaf ↔ Root!)",
          marks: [
            { shape: "rect", x: 36, y: 32, width: 312, height: 152, beat: 0, color: "green" },
            { shape: "circle", x: 86, y: 76, r: 20, beat: 0, color: "yellow" },
            { shape: "line", x: 86, y: 56, x2: 86, y2: 96, beat: 0, color: "green" },
            { shape: "label", x: 120, y: 66, text: "DICOT (2 Cotyledons)", beat: 0, color: "green" },
            { shape: "label", x: 120, y: 94, text: "e.g., Chickpea, Pea, Rajma", beat: 0, color: "white" },
            { shape: "label", x: 54, y: 132, text: "• Leaf: Reticulate venation", beat: 1, color: "yellow" },
            { shape: "label", x: 54, y: 164, text: "• Root: Taproot system ✓", beat: 1, color: "green" },
            { shape: "rect", x: 372, y: 32, width: 312, height: 152, beat: 2, color: "cyan" },
            { shape: "circle", x: 422, y: 76, r: 20, beat: 2, color: "pink" },
            { shape: "label", x: 454, y: 66, text: "MONOCOT (1 Cotyledon)", beat: 2, color: "cyan" },
            { shape: "label", x: 454, y: 94, text: "e.g., Maize, Wheat, Rice", beat: 2, color: "white" },
            { shape: "label", x: 390, y: 132, text: "• Leaf: Parallel venation", beat: 3, color: "yellow" },
            { shape: "label", x: 390, y: 164, text: "• Root: Fibrous root system ✓", beat: 3, color: "cyan" },
          ],
        },
        textbookBox: {
          ref: "NCERT Curiosity Ch. 2 · Seeds & Cotyledons Activity (pp. 20–21)",
          concept: "Soak chickpea (chana) & maize seeds overnight! Dicots split cleanly into 2 cotyledons (seed leaves) and have Reticulate leaves + Taproots. Monocots have 1 single cotyledon and have Parallel leaves + Fibrous roots!",
          example: "Predict roots WITHOUT uprooting! See a parallel leaf → immediately know it is Monocot with a Fibrous root!",
        },
        tip: "Remember the 3-letter memory anchor: D-R-T (Dicot · Reticulate · Taproot) and M-P-F (Monocot · Parallel · Fibrous)!",
        beats: [
          beat("Try NCERT's soaked-seed activity! Soak chickpea (chana) and maize seeds overnight. Gently peel the skin off a soaked chickpea: it splits cleanly into TWO fleshy halves called Cotyledons — making it a Dicot!"),
          beat("Here is nature's amazing link: Dicots (2 cotyledons — like chickpea, pea, rajma, mango) have Reticulate leaf venation AND a Taproot system! Remember D-R-T!"),
          beat("Now try splitting a soaked maize (corn) grain — it stays as ONE single piece (1 cotyledon!), making it a Monocot!"),
          beat("Monocots (like maize, wheat, rice, and grass) have Parallel leaf venation AND a Fibrous root system! Remember M-P-F — now you can predict ANY plant's hidden root just by inspecting its leaf!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["s2-23a-1", "D-R-T: Dicot (2 cotyledons) ↔ Reticulate ↔ Taproot", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["s2-23a-2", "M-P-F: Monocot (1 cotyledon) ↔ Parallel ↔ Fibrous ✓", 1200], color: "cyan" },
        ],
      },

      // -------------------------------------------------------------------
      // 2.3 GROUPING ANIMALS BY MOVEMENT & BODY FEATURES
      // -------------------------------------------------------------------
      {
        id: "l1-sec-2-3-animal-movement",
        section: "2.3",
        sectionTitle: "2.3 Grouping Animals by Movement",
        pill: "5. 2.3 Animal Movement",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 2.3: How Animals Move & Which Body Parts Help!",
          marks: [
            { shape: "label", x: 36, y: 38, text: "• Walk / Run (Legs):     Goat, Cow, Dog, Ant (6 legs!)", beat: 0, color: "green" },
            { shape: "label", x: 36, y: 78, text: "• Fly (Wings):           Pigeon, Eagle, Butterfly, Honeybee", beat: 1, color: "cyan" },
            { shape: "label", x: 36, y: 118, text: "• Swim (Fins / Webbed):  Fish (fins & tail), Duck (webbed feet)", beat: 2, color: "yellow" },
            { shape: "label", x: 36, y: 158, text: "• Crawl / Slither:       Snake (no legs!), Earthworm, Housefly", beat: 3, color: "pink" },
            { shape: "label", x: 36, y: 192, text: "• Hop / Jump:            Frog (strong hind legs), Grasshopper", beat: 3, color: "white" },
          ],
        },
        textbookBox: {
          ref: "NCERT Curiosity Ch. 2 · Grouping Animals (pp. 21–22)",
          concept: "Animals move differently to find food and escape danger — walking, running, flying, swimming, crawling, or hopping — using specialised body parts (legs, wings, fins, webbed feet, or flexible muscular bodies)!",
          example: "Birds & insects BOTH fly with wings, while fish use fins and ducks use webbed feet to swim!",
        },
        beats: [
          beat("Just like plants, we can group animals by how they move and which body parts help them! Land runners like goats, dogs, and tiny 6-legged ants walk and run using legs."),
          beat("Birds like pigeons and eagles — as well as insects like butterflies and honeybees — fly through the air using wings!"),
          beat("In water, fish swim gracefully using fins and a muscular tail, while water birds like ducks paddle with webbed feet!"),
          beat("Snakes and earthworms slither or crawl cleanly using their whole flexible bodies without any legs, while frogs and grasshoppers hop long distances using strong hind legs!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["s2-23b-1", "Legs → Walk/Hop  ·  Wings → Fly  ·  Fins/Webbed → Swim", 1200], color: "cyan" },
          { b: 3, at: 0.2, type: ["s2-23b-2", "Body structure ALWAYS matches an animal's lifestyle ✓", 1100], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 1 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l1-lab-diversity",
        section: "2.3",
        sectionTitle: "2.3 Level 1 Interactive Grouping Lab",
        pill: "6. Level 1 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done exploring Level 1 (Plants, Venation, Seeds & Animals)? Move to Level 2 (Habitats, Adaptations & Sacred Groves)!",
        labType: "concept-explorer",
        labTitle: "Diversity Lab · Dicot/Monocot & Biodiversity Trait Counter",
        labParams: { defaultA: 2, defaultB: 3 },
        beats: [
          beat("Reflect on our plant grouping rules in this sandbox! Notice our 2 major seed groups (Dicot & Monocot) × 3 linked traits (Seed, Leaf, Root) = 6 clear identification clues!"),
          beat("Click Done whenever you are ready to enter Level 2: Deserts, Mountains, Aquatic Adaptations & Sacred Groves!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["s2-l1-lab", "Interactive Lab: 2 Groups (D-R-T & M-P-F) × 3 Linked Traits!", 900], color: "pink" }],
      },
    ],

    "2": [
      // -------------------------------------------------------------------
      // 2.4 TERRESTRIAL HABITATS: HOT RAJASTHAN vs COLD LADAKH DESERTS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-2-4-deserts",
        section: "2.4",
        sectionTitle: "2.4 Desert Habitats (Hot Rajasthan vs Cold Ladakh)",
        pill: "1. 2.4 Desert Adaptations",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 2.4 (pp. 23–27): Adaptations in Hot vs Cold Indian Deserts!",
          marks: [
            { shape: "rect", x: 34, y: 34, width: 312, height: 152, beat: 0, color: "yellow" },
            { shape: "label", x: 52, y: 64, text: "Hot Desert (Rajasthan):", beat: 0, color: "yellow" },
            { shape: "label", x: 52, y: 98, text: "• Camel: 1 hump (stores FAT!)", beat: 0, color: "white" },
            { shape: "label", x: 52, y: 130, text: "• Long legs + wide padded hooves", beat: 1, color: "green" },
            { shape: "label", x: 52, y: 162, text: "• Cactus: fleshy stem + spines!", beat: 1, color: "cyan" },
            { shape: "rect", x: 372, y: 34, width: 312, height: 152, beat: 2, color: "cyan" },
            { shape: "label", x: 390, y: 64, text: "Cold Desert (Ladakh):", beat: 2, color: "cyan" },
            { shape: "label", x: 390, y: 98, text: "• Ladakh Camel: 2 humps!", beat: 2, color: "pink" },
            { shape: "label", x: 390, y: 130, text: "• Shorter legs for rocky hills", beat: 3, color: "white" },
            { shape: "label", x: 390, y: 162, text: "• Long thick fur for freezing cold!", beat: 3, color: "green" },
          ],
        },
        textbookBox: {
          ref: "NCERT Curiosity Ch. 2 · Habitats & Desert Adaptations (pp. 23–27)",
          concept: "A Habitat is the natural home providing food, water, air & shelter; Adaptations are special features helping survival! Hot-desert camels have 1 hump & long legs; Cold-desert Ladakh camels have 2 humps, shorter legs & thick fur!",
          example: "Cactus leaves turn into SPINES to cut water loss; its thick fleshy green STEM stores water & makes food!",
        },
        beats: [
          beat("Welcome to Level 2 — Habitats & Adaptations! A Habitat is an organism's natural home, and Adaptations are special body features that help it survive there. Look at the Hot Desert of Rajasthan!"),
          beat("The Rajasthan Camel has long legs lifting its body off burning sand, wide hooves that don't sink, 1 hump storing FAT for energy, and barely sweats or urinates! Cactus plants store water in thick fleshy green stems and replace leaves with sharp spines to stop water loss!"),
          beat("Now travel north to India's Cold Desert in Ladakh! Surprisingly, Ladakh ALSO has camels — but adapted to freezing rocky mountains!"),
          beat("The Ladakh (Bactrian) camel has TWO humps (storing extra fat for harsh winters when food is scarce), shorter sturdy legs for rocky slopes, and a thick shaggy coat of winter hair!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["s2-24a-1", "Hot Desert: 1-hump camel (long legs) · Cactus (fleshy stem + spines)", 1200], color: "yellow" },
          { b: 3, at: 0.2, type: ["s2-24a-2", "Cold Ladakh Desert: 2-hump camel (short legs + thick winter fur) ✓", 1200], color: "cyan" },
        ],
      },

      // -------------------------------------------------------------------
      // 2.4 MOUNTAINS, FORESTS & GRASSLANDS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-2-4-mountains-forests",
        section: "2.4",
        sectionTitle: "2.4 Mountains, Forests & Grasslands",
        pill: "2. 2.4 Mountains & Forests",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 2.4: Conical Mountain Trees (Deodar/Pine) & Terrestrial Habitats!",
          marks: [
            { shape: "polygon", points: [[145, 30], [225, 146], [65, 146]], beat: 0, color: "green" },
            { shape: "rect", x: 135, y: 146, width: 20, height: 34, beat: 0, color: "yellow" },
            { shape: "label", x: 56, y: 196, text: "Conical Deodar / Pine", beat: 0, color: "green" },
            { shape: "label", x: 275, y: 50, text: "Himalayan / Nilgiri Mountains:", beat: 1, color: "cyan" },
            { shape: "label", x: 275, y: 84, text: "• Conical shape + sloping branches → snow slides off!", beat: 1, color: "green" },
            { shape: "label", x: 275, y: 118, text: "• Mountain Goat / Yak → thick fur + gripping hooves!", beat: 2, color: "yellow" },
            { shape: "label", x: 275, y: 158, text: "Forests & Grasslands (Terrestrial):", beat: 3, color: "pink" },
            { shape: "label", x: 275, y: 190, text: "• Rich canopy (Tigers, Deer) · Open grass (Lions, Cheetahs)", beat: 3, color: "white" },
          ],
        },
        textbookBox: {
          ref: "NCERT Curiosity Ch. 2 · Mountain & Terrestrial Habitats (pp. 26–28)",
          concept: "Land homes (deserts, mountains, forests, grasslands) are Terrestrial Habitats! Mountain Deodar and Pine trees grow in a conical shape with sloping branches so heavy snow slides cleanly off without snapping branches!",
          example: "Deodar trees (conical) · Mountain goat / Snow leopard (thick fur, strong hooves).",
        },
        beats: [
          beat("Look at the tall green Deodar and Pine trees growing in the snowy Himalayas and high Nilgiri mountains! Notice their distinct triangle-like Conical Shape."),
          beat("Why are mountain trees shaped like cones with sloping, flexible branches? When heavy winter snow falls, it slides straight off instead of piling up and snapping the branches!"),
          beat("Mountain animals like mountain goats, yaks, and snow leopards adapt with thick warm fur coats and tough hooves built for gripping steep rocky cliffs."),
          beat("Together, Deserts, Mountains, Forests, and Grasslands are called Terrestrial (land) Habitats — each sheltering unique adapted wildlife!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["s2-24b-1", "Deodar / Pine: Conical shape + sloping branches → snow slides off!", 1200], color: "green" },
          { b: 3, at: 0.2, type: ["s2-24b-2", "Terrestrial Habitats = Desert, Mountain, Forest, Grassland ✓", 1200], color: "cyan" },
        ],
      },

      // -------------------------------------------------------------------
      // 2.4 AQUATIC HABITATS & AMPHIBIANS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-2-4-aquatic-amphibians",
        section: "2.4",
        sectionTitle: "2.4 Aquatic Habitats & Amphibians",
        pill: "3. 2.4 Aquatic & Frogs",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Section 2.4: Ponds, Rivers & Oceans — Fish, Lotus & Amphibians!",
          marks: [
            { shape: "polygon", points: [[64, 86], [145, 56], [215, 86], [145, 116]], beat: 0, color: "cyan" },
            { shape: "polygon", points: [[215, 86], [250, 62], [250, 110]], beat: 0, color: "yellow" },
            { shape: "label", x: 64, y: 146, text: "Streamlined Fish + Fins + Gills", beat: 0, color: "cyan" },
            { shape: "label", x: 315, y: 48, text: "1) Fish (Aquatic Animal):", beat: 0, color: "cyan" },
            { shape: "label", x: 315, y: 78, text: "• Streamlined boat body + gills + fins!", beat: 1, color: "white" },
            { shape: "label", x: 315, y: 114, text: "2) Lotus (Aquatic Plant):", beat: 2, color: "green" },
            { shape: "label", x: 315, y: 144, text: "• Broad waxy floating leaves + hollow stem!", beat: 2, color: "yellow" },
            { shape: "label", x: 64, y: 188, text: "3) Amphibians (Frog): Live on LAND & WATER (lungs + moist skin + webbed feet!)", beat: 3, color: "pink" },
          ],
        },
        textbookBox: {
          ref: "NCERT Curiosity Ch. 2 · Aquatic Habitats & Amphibians (pp. 28–30)",
          concept: "Ponds, rivers, lakes, and oceans are Aquatic Habitats! Fish have streamlined bodies, gills, and fins; Lotus has broad waxy waterproof leaves and hollow stems; Amphibians (frogs) survive on BOTH land and water!",
          example: "Streamlined shape reduces water resistance; waxy coating stops lotus leaves from rotting!",
        },
        beats: [
          beat("Now dive into Aquatic Habitats — ponds, lakes, rivers, and vast oceans! Look at the Fish's tapered boat-like shape, called a Streamlined Body."),
          beat("Its streamlined shape slices smoothly through water with minimal drag, its Fins and tail steer and balance, and its Gills breathe dissolved oxygen right out of water!"),
          beat("Look at a Lotus plant floating in a pond: its broad flat leaves carry a waxy waterproof coating so water rolls off without rotting them, and its long, hollow, airy stem bends gently with water currents!"),
          beat("And what about Frogs? Frogs are Amphibians — built for BOTH land and water! They leap on land using strong hind legs and lungs, and swim in ponds using webbed feet and moist breathing skin!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["s2-24c-1", "Fish: Streamlined body + Fins + Gills (dissolved O₂)", 1100], color: "cyan" },
          { b: 3, at: 0.2, type: ["s2-24c-2", "Lotus: Waxy leaves + hollow stem · Frog: Amphibian ✓", 1200], color: "pink" },
        ],
      },

      // -------------------------------------------------------------------
      // 2.5 PROTECTING BIODIVERSITY, SACRED GROVES & INDIAN PIONEERS (4-BEAT FLOW)
      // -------------------------------------------------------------------
      {
        id: "l2-sec-2-5-conservation",
        section: "2.5",
        sectionTitle: "2.5 Sacred Groves & Biodiversity Conservation",
        pill: "4. 2.5 Sacred Groves",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "Section 2.5: Protecting Habitats Saves Every Living Species!",
          items: ["Sacred Groves (Community)", "Project Tiger & Bustard", "Janaki Ammal & Salim Ali"],
        },
        textbookBox: {
          ref: "NCERT Curiosity Ch. 2 · Biodiversity Conservation & Pioneers (pp. 30–33)",
          concept: "Destroying habitats threatens biodiversity! India protects wildlife through community-guarded Sacred Groves (undisturbed forests), Project Tiger (1973), and Great Indian Bustard sanctuaries.",
          example: "Indian pioneers: Dr. Janaki Ammal (Save Silent Valley botanist) & Salim Ali (Birdman of India)!",
        },
        beats: [
          beat("How do we protect Earth's precious biodiversity when cutting down forests and polluting rivers damages habitats? NCERT highlights three inspiring Indian conservation stories!"),
          beat("First, Sacred Groves: across India (Western Ghats, Meghalaya, Rajasthan, Tamil Nadu), local communities have guarded untouched patches of forest for centuries — no hunting or tree-felling allowed, turning them into safe treasures of rare plants and animals!"),
          beat("Second, national conservation missions like Project Tiger (launched in 1973), the Cheetah Reintroduction Project, and protected grasslands for the endangered Great Indian Bustard!"),
          beat("Third, remember two Indian science heroes in your textbook: botanist Dr. Janaki Ammal (who helped lead the 'Save Silent Valley' movement) and ornithologist Salim Ali — the 'Birdman of India'!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["s2-25-1", "Sacred Groves = Community-protected undisturbed forests!", 1100], color: "green" },
          { b: 3, at: 0.2, type: ["s2-25-2", "Heroes: Dr. Janaki Ammal (Botany) & Salim Ali (Birds) ✓", 1200], color: "yellow" },
        ],
      },

      // -------------------------------------------------------------------
      // 2.5 COMMON EXAM TRAPS
      // -------------------------------------------------------------------
      {
        id: "l2-sec-2-5-traps",
        section: "2.5",
        sectionTitle: "2.5 Common Exam Traps",
        pill: "5. 2.5 Exam Traps",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Science Ch. 2 Exam Traps vs True Fact",
          pairs: [
            ["Cactus spines carry out food", "Fleshy green STEM makes food!"],
            ["Camel hump stores liquid water", "Hump stores FAT for food energy!"],
            ["Parallel leaf has a taproot", "Parallel leaf → FIBROUS root!"],
          ],
        },
        textbookBox: {
          ref: "Exam Trap Check · Curiosity Ch. 2 (Sections 2.1–2.5)",
          concept: "Watch out for three classic misconceptions: cactus stems make food (not spines), camel humps store fat (not water), and parallel venation pairs with fibrous roots!",
        },
        beats: [
          beat("Before taking your Science Chapter 2 Test, bust these three famous exam traps! Trap 1: In a cactus, the sharp spines are modified leaves that STOP water loss — it is the thick fleshy GREEN STEM that makes food!"),
          beat("Trap 2: A camel's hump does NOT hold sloshing liquid water — it stores FAT, giving food energy during long desert journeys!"),
          beat("Trap 3: Never pair a parallel-veined leaf (like wheat or grass) with a taproot — remember M-P-F (Monocot · Parallel · Fibrous) and D-R-T (Dicot · Reticulate · Taproot)!"),
        ],
        cues: [
          { b: 1, at: 0.2, type: ["s2-trap-1", "Cactus green STEM makes food · Camel hump stores FAT!", 1200], color: "pink" },
          { b: 2, at: 0.2, type: ["s2-trap-2", "D-R-T (Dicot·Reticulate·Tap) | M-P-F (Monocot·Parallel·Fibrous) ✓", 1200], color: "green" },
        ],
      },

      // -------------------------------------------------------------------
      // LEVEL 2 INTERACTIVE LAB
      // -------------------------------------------------------------------
      {
        id: "l2-lab-habitats",
        section: "2.5",
        sectionTitle: "2.5 Level 2 Interactive Habitat & Adaptation Lab",
        pill: "6. Level 2 Lab",
        kind: "interactive-lab",
        autoStop: true,
        confirmPrompt: "Done with Science Chapter 2 (Diversity in the Living World)? Ready for Practice & Chapter Test!",
        labType: "concept-explorer",
        labTitle: "Level 2 · Habitat Diversity & Adaptation Matrix Lab",
        labParams: { defaultA: 4, defaultB: 2 },
        beats: [
          beat("Review the big habitat map in this Level 2 Lab! Notice our 4 major terrestrial habitats (Desert, Mountain, Forest, Grassland) plus Aquatic habitats — and how every organism's features fit its home!"),
          beat("Click Done whenever you are ready to tackle the full Science Chapter 2 Practice, Printable Worksheet, and Chapter Test!"),
        ],
        cues: [{ b: 0, at: 0.1, type: ["s2-l2-lab", "Level 2 Lab: Match Every Organism's Adaptations to Its Habitat!", 900], color: "cyan" }],
      },
    ],
  },
};
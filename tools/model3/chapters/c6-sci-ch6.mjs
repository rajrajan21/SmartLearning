import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SCI_CH6 = {
  id: "cbse-6-science-materials-around-us",
  chapter: "materials-around-us",
  title: "Materials Around Us",
  textbookRef: "NCERT Class 6 Curiosity · Ch. 6 Materials Around Us",
  levels: {
    "1": [
      {
        id: "sci-c6-ch6-l1-s1",
        section: "6.1",
        sectionTitle: "Observing Objects Around Us & Pottery Heritage",
        pill: "1. Objects vs Materials",
        kind: "chalkboard",
        visual: {
          kind: "concept-map",
          center: "Objects & Materials",
          items: [
            { label: "Material Meaning", detail: "Substance used to make object", color: "yellow", beat: 0 },
            { label: "1 Obj -> Many", detail: "Pen: plastic, metal & ink", color: "cyan", beat: 1 },
            { label: "1 Mat -> Many", detail: "Plastic: bottle, chair, pen", color: "green", beat: 1 },
            { label: "Indian Pottery", detail: "Terracotta & Harappan slips", color: "pink", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 6.1 · Activity 6.1 (Table 6.1) & Do You Know?",
          text: "Any substance used to create an object is a material. One object can use many materials, and one material can make many objects. Baked clay pottery is called terracotta—perfected in ancient India from Lahuradewa and Mehrgarh to the Sindhu-Sarasvati Civilisation."
        },
        beats: [
          beat(
            "After summer break, Ghulan and Sheeta compare notebooks and pens while teacher Madam Vidya asks how classroom objects look, feel, and weigh. Every object around us is made of some substance—called a material (paper, wood, cloth, glass, metal, plastic, clay).",
            "In section six point one, Ghulan and Sheeta return after summer break and show off their new notebooks and pens. Their science teacher, Madam Vidya, asks them to notice the shapes, colours, feel, and weight of everyday items. Any substance used to create an object—such as wood, paper, glass, metal, plastic, or clay—is called a material."
          ),
          beat(
            "In Activity 6.1 (Table 6.1), list objects and what they are made of. Notice two patterns: ONE object can use MANY materials (a pen uses plastic, metal, and ink), and ONE material can make MANY objects (wood makes desks, doors, pencils, and spoons).",
            "In Activity six point one, you fill Table six point one with objects around you and their materials. Very quickly you discover two key rules: a single object like a pen can combine several materials—plastic, metal, and ink—and a single material like wood or plastic can be shaped into many different objects."
          ),
          beat(
            "Indian heritage check: The earliest Indian pottery dates back 7,000–8,000 years (Lahuradewa, Mehrgarh). By 2600–1900 BCE, the Sindhu-Sarasvati (Harappan) Civilisation made wheel-turned red pottery painted black with decorative coats called 'slips' and baked clay called terracotta. Even Rasaratnasamuchchaya (10.3) notes crucibles made of clay and iron!",
            "India's mastery of materials goes back thousands of years! Pottery from Lahuradewa and Mehrgarh dates back seven to eight thousand years. During the Sindhu-Sarasvati, or Harappan, Civilisation, potters crafted wheel-turned bright red vessels with black designs, protective coats called slips, and kiln-baked clay called terracotta—while ancient texts like Rasaratnasamuchchaya describe crucibles made from clay and iron."
          )
        ],
        cues: [
          { b: 0, text: "Ghulan, Sheeta & Madam Vidya; definition of material" },
          { b: 1, text: "Activity 6.1: many-to-one & one-to-many object-material links" },
          { b: 2, text: "Ancient Indian terracotta pottery & Harappan slips" }
        ]
      },
      {
        id: "sci-c6-ch6-l1-s2",
        section: "6.2",
        sectionTitle: "How to Group Materials? Classification & Purpose",
        pill: "2. Classification & Tumbler Test",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Activity 6.2 & 6.3: Grouping Materials",
          leftHeader: "Object / Purpose",
          rightHeader: "Best Material & Why",
          pairs: [
            { left: "Water tumbler (must hold)", right: "Glass, steel, clay (non-porous)", beat: 1 },
            { left: "Bad tumbler: cloth or paper", right: "Leaks water; cooking burns it", beat: 1 },
            { left: "Classification by property", right: "Groups by use, look, hardness", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 6.2 · Activity 6.2 (Fig. 6.1) & Activity 6.3 (Fig. 6.2)",
          text: "Arranging objects into groups based on common properties is called classification. We choose materials for an object (like glass, steel, or clay for a tumbler) based on its properties and purpose—never cloth or paper!"
        },
        beats: [
          beat(
            "Look at a grocery shop or a kitchen shelf: cereals, pulses, spices, and oils sit in separate groups so we find things fast. In Activity 6.2 (Fig. 6.1), grouping objects by a common property—shape, colour, shine, hardness, or material—is called classification.",
            "Section six point two asks: how should we group materials? Think of your kitchen or a grocery store—keeping pulses, spices, and grains grouped separately makes everything easy to find. Arranging objects into groups based on a shared property is called classification."
          ),
          beat(
            "In Activity 6.3 (Fig. 6.2), what makes a good water tumbler? Glass, stainless steel, brass, plastic, or baked clay—because they hold water without leaking! Why NOT a cloth tumbler or paper cooking pot? Cloth lets water seep right out, and paper catches fire on a stove!",
            "Next, Activity six point three asks a fun question: what material should you pick to make a water tumbler? Glass, stainless steel, plastic, or clay work wonderfully because they hold liquids without leaking. Using cloth for a tumbler lets water leak straight through, and using paper for a cooking pot would burn on the stove!"
          ),
          beat(
            "Golden principle: The properties of a material AND the purpose of the object together decide which material we choose. Notice also that objects can be classified in MORE than one way depending on which property you pick!",
            "So here is the golden principle: both the properties of a material and the intended use of the object decide which material we select. And remember, the same pile of objects can be classified in several different ways depending on the property you focus on."
          )
        ],
        cues: [
          { b: 0, text: "Classification = grouping objects by common properties" },
          { b: 1, text: "Activity 6.3: tumblers need non-leaking glass, metal, or clay" },
          { b: 2, text: "Choice of material depends on properties & object purpose" }
        ]
      },
      {
        id: "sci-c6-ch6-l1-s3",
        section: "6.2",
        sectionTitle: "Sports Balls & Material Properties",
        pill: "3. Sports Balls & Bounce (6.4)",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Activity 6.4: Same-Size Balls, Different Materials",
          marks: [
            { shape: "label", x: 360, y: 18, text: "Activity 6.4: Drop Same-Size Balls from Fixed Height", color: "yellow", beat: 0 },
            { shape: "line", x1: 55, y1: 44, x2: 665, y2: 44, color: "white", beat: 0 },
            { shape: "label", x: 118, y: 36, text: "Fixed Drop Height", color: "white", beat: 0 },
            { shape: "line", x1: 55, y1: 144, x2: 665, y2: 144, color: "white", beat: 0 },
            { shape: "circle", cx: 180, cy: 62, r: 14, color: "green", beat: 0 },
            { shape: "line", x1: 180, y1: 144, x2: 180, y2: 78, color: "green", beat: 0 },
            { shape: "label", x: 180, y: 162, text: "Tennis (Highest bounce)", color: "green", beat: 0 },
            { shape: "circle", cx: 360, cy: 82, r: 14, color: "yellow", beat: 1 },
            { shape: "line", x1: 360, y1: 144, x2: 360, y2: 98, color: "yellow", beat: 1 },
            { shape: "label", x: 360, y: 162, text: "Rubber / Plastic ball", color: "yellow", beat: 1 },
            { shape: "circle", cx: 540, cy: 118, r: 14, color: "pink", beat: 2 },
            { shape: "line", x1: 540, y1: 144, x2: 540, y2: 132, color: "pink", beat: 2 },
            { shape: "label", x: 540, y: 162, text: "Cricket (Hard, low)", color: "pink", beat: 2 },
            { shape: "rect", x: 40, y: 174, w: 640, h: 26, color: "cyan", beat: 2 },
            { shape: "label", x: 360, y: 191, text: "Material decides bounce, weight & safety — never use a cricket ball in tennis!", color: "white", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 6.2 · Activity 6.4 (Fig. 6.3 & Table 6.2)",
          text: "Balls of identical size made from different materials (rubber, leather, plastic) bounce to different heights when dropped from the same height, explaining why each sport requires a specific material."
        },
        beats: [
          beat(
            "In Activity 6.4 (Fig. 6.3), take same-sized balls made of different materials—a tennis ball, a rubber ball, a plastic ball, and a cricket ball—and drop each from the exact same height, recording bounce height in Table 6.2.",
            "Activity six point four gives a great real-world test: take a tennis ball, a rubber ball, a plastic ball, and a cricket ball—all roughly the same size—and drop each one from the exact same height, noting how high each bounces in Table six point two."
          ),
          beat(
            "Notice the difference! The hollow rubber/tennis ball rebounds high, whereas a heavy, solid leather-and-cork cricket ball bounces far less and hits much harder.",
            "Immediately you spot a sharp contrast: a tennis ball or bouncy rubber ball springs high back into the air, while a solid cricket ball stays much lower and feels far heavier."
          ),
          beat(
            "Real-world check: Can you play lawn tennis with a hard, heavy cricket ball? No—it would smash the racket strings, barely bounce on the court, and be unsafe! Different sports depend on material properties like bounce, hardness, and texture.",
            "Think about what that means on the playground: could you play lawn tennis with a cricket ball? Never! It would damage the racket, fail to bounce properly, and risk injury. Each sport matches the material's bounce, hardness, weight, and surface texture."
          )
        ],
        cues: [
          { b: 0, text: "Activity 6.4: drop same-size balls from fixed height" },
          { b: 1, text: "Tennis/rubber bounces high; cricket ball stays low & heavy" },
          { b: 2, text: "Each sport chooses ball material for bounce & safety" }
        ]
      },
      {
        id: "sci-c6-ch6-l1-s4",
        section: "6.3.1",
        sectionTitle: "Appearance of Materials: Lustrous vs Non-Lustrous",
        pill: "4. Appearance: Lustrous vs Dull",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "6.3.1: Lustrous vs Non-Lustrous",
          leftHeader: "Lustrous (Shiny Surface)",
          rightHeader: "Non-Lustrous (Dull Surface)",
          pairs: [
            { left: "Freshly cut iron, copper", right: "Wood, paper, rubber, jute", beat: 0 },
            { left: "Aluminium, gold, silver", right: "Old copper/iron tarnished", beat: 1 },
            { left: "Rubbing restores metal shine", right: "Trap: Shiny wax/plastic != metal", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 6.3.1 · Appearance & Lustre",
          text: "Materials with shiny surfaces are lustrous (typically metals like iron, copper, zinc, aluminium), whereas materials without shine are non-lustrous (paper, wood, rubber, jute). Air and moisture can dull metal surfaces."
        },
        beats: [
          beat(
            "Section 6.3 tests properties systematically. First, appearance (6.3.1): materials that have a natural shiny surface—such as iron, copper, zinc, aluminium, silver, and gold—are called lustrous; wood, paper, rubber, and jute look dull and are non-lustrous.",
            "Section six point three dives into the specific properties of materials, starting with appearance in six point three point one. Materials with a shiny surface—usually metals such as iron, copper, zinc, and aluminium—are said to have lustre, or be lustrous. Materials without shine, like wood, paper, rubber, and jute rope, are non-lustrous."
          ),
          beat(
            "Why does an old copper vessel or iron rod look dull and brownish? Reaction with air and moisture forms a dull coating on the surface! Rub it with sandpaper or inspect a freshly cut metal edge—its true metallic lustre shines right back!",
            "Have you wondered why an old copper lota or an iron gate looks dull instead of shiny? Exposure to air and moisture slowly dulls the outer layer. Look at a freshly cut face or rub it lightly with sandpaper, and the metallic lustre gleams right back!"
          ),
          beat(
            "Common exam trap: 'Every shiny object is made of metal.' FALSE! Non-metals like paper, wood, or plastic can look shiny when polished or coated with wax/varnish—so check other properties too before calling something a metal!",
            "Watch out for an important textbook trap: are all lustrous materials metals? No! Wood, cardboard, or plastic can look shiny if polished or coated with plastic or wax. Always look closely before assuming something shiny must be a metal."
          )
        ],
        cues: [
          { b: 0, text: "Lustrous (iron, copper, aluminium) vs non-lustrous (wood, jute)" },
          { b: 1, text: "Air & moisture dull metals; fresh cut restores shine" },
          { b: 2, text: "Trap: polished or wax-coated non-metals can also shine" }
        ]
      },
      {
        id: "sci-c6-ch6-l1-s5",
        section: "6.3.2",
        sectionTitle: "Which Materials Are Hard?",
        pill: "5. Hard vs Soft Materials",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "6.3.2 Activity 6.5: Hard vs Soft Materials",
          marks: [
            { shape: "label", x: 360, y: 18, text: "6.3.2 Activity 6.5: Compress & Scratch Test", color: "yellow", beat: 0 },
            { shape: "rect", x: 45, y: 42, w: 300, h: 86, color: "green", beat: 0 },
            { shape: "label", x: 195, y: 62, text: "SOFT (Easy to press/scratch)", color: "green", beat: 0 },
            { shape: "label", x: 195, y: 88, text: "Sponge, cotton, candle wax", color: "white", beat: 0 },
            { shape: "label", x: 195, y: 110, text: "Compresses or scratches easily", color: "cyan", beat: 0 },
            { shape: "rect", x: 375, y: 42, w: 300, h: 86, color: "pink", beat: 1 },
            { shape: "label", x: 525, y: 62, text: "HARD (Hard to press/scratch)", color: "pink", beat: 1 },
            { shape: "label", x: 525, y: 88, text: "Iron, stone, brick, wood", color: "white", beat: 1 },
            { shape: "label", x: 525, y: 110, text: "Resists pressing & scratching", color: "yellow", beat: 1 },
            { shape: "line", x1: 70, y1: 152, x2: 645, y2: 152, color: "yellow", beat: 2 },
            { shape: "polygon", points: [[655, 152], [642, 146], [642, 158]], color: "yellow", beat: 2 },
            { shape: "label", x: 135, y: 142, text: "Sponge", color: "green", beat: 2 },
            { shape: "label", x: 350, y: 142, text: "Rubber (in between!)", color: "cyan", beat: 2 },
            { shape: "label", x: 585, y: 142, text: "Iron", color: "pink", beat: 2 },
            { shape: "rect", x: 40, y: 172, w: 640, h: 28, color: "cyan", beat: 2 },
            { shape: "label", x: 360, y: 190, text: "Hardness is relative: rubber is harder than sponge yet softer than iron!", color: "white", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 6.3.2 · Activity 6.5 (Table 6.3)",
          text: "Materials that can be compressed or scratched easily are soft (sponge, cotton, candle wax), while those difficult to compress or scratch are hard (stone, iron, wood). Hardness is a relative property."
        },
        beats: [
          beat(
            "In Activity 6.5 (Table 6.3), squeeze and lightly scratch everyday items with a metal key: materials you can compress or scratch easily—like a sponge, cotton, chalk, or candle wax—are called soft.",
            "Section six point three point two checks hardness. In Activity six point five, press and test different objects from Table six point three. Materials that can be compressed or scratched easily—such as a sponge, cotton wool, or candle wax—are soft."
          ),
          beat(
            "Materials that refuse to compress or scratch easily—like brick, stone, wood, and iron—are called hard. Notice we don't just guess by looking; we test by pressing and scratching!",
            "Materials that are difficult to compress or scratch—like brick, stone, wood, and iron—are hard. Notice we never judge hardness just by looking; we test by compressing or scratching."
          ),
          beat(
            "Key insight: Hardness and softness are RELATIVE! Take a rubber eraser: it is harder than a sponge, yet much softer than an iron nail. Always specify what you are comparing against!",
            "Here is the sharpest takeaway from this section: hardness is always relative! A rubber eraser is harder than a sponge, yet softer than iron. Keep that relative comparison in mind for trick questions."
          )
        ],
        cues: [
          { b: 0, text: "Soft = easy to compress or scratch (sponge, wax, cotton)" },
          { b: 1, text: "Hard = hard to compress or scratch (stone, wood, iron)" },
          { b: 2, text: "Relative scale: sponge < rubber < wood < iron" }
        ]
      },
      {
        id: "sci-c6-ch6-l1-s6",
        section: "6.3.3",
        sectionTitle: "Transparent, Translucent and Opaque Materials",
        pill: "6. Seeing Through Materials",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "6.3.3 Seeing Through Materials (Fig. 6.5)",
          marks: [
            { shape: "label", x: 360, y: 18, text: "6.3.3 Hide-and-Seek Test: Transparent, Translucent, Opaque", color: "yellow", beat: 0 },
            { shape: "rect", x: 40, y: 40, w: 200, h: 118, color: "cyan", beat: 0 },
            { shape: "circle", cx: 140, cy: 84, r: 18, color: "white", beat: 0 },
            { shape: "label", x: 140, y: 124, text: "TRANSPARENT", color: "cyan", beat: 0 },
            { shape: "label", x: 140, y: 144, text: "Glass, air, clean water", color: "white", beat: 0 },
            { shape: "rect", x: 260, y: 40, w: 200, h: 118, color: "yellow", beat: 1 },
            { shape: "circle", cx: 360, cy: 84, r: 18, color: "yellow", beat: 1 },
            { shape: "line", x1: 336, y1: 70, x2: 384, y2: 98, color: "white", beat: 1 },
            { shape: "label", x: 360, y: 124, text: "TRANSLUCENT (Blurry)", color: "yellow", beat: 1 },
            { shape: "label", x: 360, y: 144, text: "Frosted glass, butter paper", color: "white", beat: 1 },
            { shape: "rect", x: 480, y: 40, w: 200, h: 118, color: "pink", beat: 2 },
            { shape: "rect", x: 530, y: 64, w: 100, h: 40, color: "pink", beat: 2 },
            { shape: "label", x: 580, y: 124, text: "OPAQUE (Blocked)", color: "pink", beat: 2 },
            { shape: "label", x: 580, y: 144, text: "Brick wall, tree, wood, metal", color: "white", beat: 2 },
            { shape: "rect", x: 40, y: 170, w: 640, h: 28, color: "green", beat: 3 },
            { shape: "label", x: 360, y: 188, text: "Clean water is transparent — stir in chalk or milk and it becomes opaque!", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 6.3.3 · Fig. 6.5 & Activity 6.6 (Table 6.4)",
          text: "Materials through which objects can be seen clearly are transparent (glass, air, clean water), seen partially/unclearly are translucent (frosted glass, butter paper), and not seen at all are opaque (wood, brick wall, metals)."
        },
        beats: [
          beat(
            "Ghulan, Sheeta, and Sara play hide-and-seek (Fig. 6.5) while Sheeta's younger brother watches through a clear glass window. Materials through which things can be seen CLEARLY—like window glass, air, clean water, and cellophane paper—are transparent.",
            "In section six point three point three, Ghulan, Sheeta, and Sara play hide-and-seek while Sheeta's little brother watches through a glass window. Because glass lets us see objects clearly on the other side, glass—along with air, clean water, and cellophane paper—is called transparent."
          ),
          beat(
            "Sara hides behind a frosted glass door: her brother sees only a blurry outline! Materials through which objects can be seen, yet NOT clearly—like frosted glass, butter paper, or oiled paper—are translucent.",
            "Sara chooses a frosted glass door: her brother spots a hazy shape, not clear details. Materials through which objects can be seen partially or blurred—such as frosted glass, butter paper, and oiled paper—are called translucent."
          ),
          beat(
            "Ghulan hides behind a brick wall and Sheeta behind a big tree trunk—neither can be seen at all! Materials through which you cannot see at all—like brick walls, wood, cardboard, and metals—are opaque.",
            "Meanwhile, Ghulan hides behind a brick wall and Sheeta hides behind a thick tree, so nobody can see them at all! Materials that completely block our view—such as brick, wood, cardboard, and metals—are opaque."
          ),
          beat(
            "Activity 6.6 puzzle: Is water transparent? Yes—clean water lets you see a coin at the bottom of a glass. Can you make water opaque? Stir in milk, muddy soil, or chalk powder—now you can't see through it!",
            "Check the clever question in Activity six point six: clean water is transparent, so why can you not see fish at the bottom of a muddy pond? Adding chalk powder, soil, or milk turns clear water translucent or even opaque!"
          )
        ],
        cues: [
          { b: 0, text: "Transparent: clear view (glass window, air, clean water)" },
          { b: 1, text: "Translucent: blurry view (frosted glass, butter paper)" },
          { b: 2, text: "Opaque: no view at all (brick wall, tree, wood, metal)" },
          { b: 3, text: "Activity 6.6: adding milk or mud makes clear water opaque" }
        ]
      }
    ],
    "2": [
      {
        id: "sci-c6-ch6-l2-s1",
        section: "6.3.4",
        sectionTitle: "Soluble vs Insoluble Solids in Water",
        pill: "1. Soluble vs Insoluble Solids",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "Activity 6.7: Testing 5 Solids in Water",
          items: [
            { label: "1. Soluble (Disappear)", detail: "Sugar & salt dissolve -> clear water", beat: 1 },
            { label: "2. Insoluble (Settle)", detail: "Sand & chalk powder sink to bottom", beat: 2 },
            { label: "3. Insoluble (Float)", detail: "Sawdust floats on water surface", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 6.3.4 · Activity 6.7 (Table 6.5)",
          text: "Materials that completely disappear when stirred into water are soluble (sugar, salt, glucose, gur). Materials that do not disappear even on stirring are insoluble—some settle down (sand, chalk powder), while others float (sawdust)."
        },
        beats: [
          beat(
            "Hot after evening play, Ghulan drinks cold shikanji (lemonade) made by his mother—and notices the sugar and salt completely vanish in water! Does EVERY solid disappear in water? Activity 6.7 tests five solids in five two-thirds-full glass tumblers.",
            "Section six point three point four opens with Ghulan coming home thirsty from play, drinking refreshing shikanji made with water, sugar, salt, and lemon juice. He notices the sugar and salt disappear on stirring! Does everything disappear in water? Activity six point seven tests five solids in five glass tumblers."
          ),
          beat(
            "Stir a teaspoon of sugar in Tumbler 1 and salt in Tumbler 2 (Table 6.5): both disappear completely, leaving clear water! Materials that dissolve completely in water—like sugar, salt, glucose, and jaggery (gur)—are called soluble.",
            "Stir sugar in the first tumbler and salt in the second, recording Table six point five: both vanish completely into clear water! Materials that mix and disappear completely in water—like sugar, salt, glucose, and jaggery—are soluble."
          ),
          beat(
            "Now stir chalk powder in Tumbler 3 and sand in Tumbler 4: neither disappears! Left standing, chalk powder and sand settle down at the bottom—they are insoluble in water.",
            "Next stir chalk powder into tumbler three and sand into tumbler four. Even after vigorous stirring, neither dissolves—both slowly sink and settle at the bottom. They are insoluble in water."
          ),
          beat(
            "Finally, stir sawdust in Tumbler 5: it does NOT dissolve either, and instead of sinking, the light wood bits float on top! Trap alert: Whether an insoluble solid sinks (sand) or floats (sawdust), both are INSOLUBLE!",
            "Finally, stir sawdust into tumbler five. It refuses to dissolve too, and floats on top of the water instead of sinking! Remember this exam trap: both sinking sand and floating sawdust are insoluble, because neither dissolves in water."
          )
        ],
        cues: [
          { b: 0, text: "Ghulan's shikanji & Activity 6.7 setup (5 tumblers)" },
          { b: 1, text: "Sugar & salt disappear completely -> soluble in water" },
          { b: 2, text: "Chalk powder & sand sink undisturbed -> insoluble" },
          { b: 3, text: "Sawdust floats on top -> still insoluble!" }
        ]
      },
      {
        id: "sci-c6-ch6-l2-s2",
        section: "6.3.4",
        sectionTitle: "Liquids, Gases in Water & Homemade ORS",
        pill: "2. Liquids, Gases & ORS Mix",
        kind: "chalkboard",
        visual: {
          kind: "concept-map",
          center: "Water Mixtures",
          items: [
            { label: "Mixable Liquids", detail: "Vinegar, honey, lemon juice", color: "green", beat: 0 },
            { label: "Unmixable Oil", detail: "Forms separate top layer", color: "pink", beat: 1 },
            { label: "Dissolved Gases", detail: "Oxygen sustains fish & plants", color: "cyan", beat: 2 },
            { label: "Make Own ORS", detail: "6 tsp sugar + 1/2 tsp salt / 1 L", color: "yellow", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 6.3.4 · Liquids, Gases & Make Your Own ORS Box",
          text: "Some liquids mix completely in water (vinegar, honey), while oil forms a separate layer. Dissolved oxygen gas keeps aquatic life alive. Homemade ORS: 6 tsp sugar + 1/2 tsp salt in 1 L boiled cooled water."
        },
        beats: [
          beat(
            "What about liquids mixed into water? Vinegar, lemon juice, and honey mix completely with water, just like soluble solids!",
            "Solids aren't the only things we stir into water—what about other liquids? Vinegar, lemon juice, and honey blend completely into water."
          ),
          beat(
            "Test cooking or mustard oil in water: even after shaking hard, when left undisturbed, the oil separates out and floats as a distinct layer on top!",
            "Try stirring mustard oil or coconut oil into water, though, and watch what happens: when left still for a minute, the oil separates out and forms a separate layer floating on top."
          ),
          beat(
            "Gases too! Some gases dissolve in water—most importantly OXYGEN gas, which is vital for the survival of fish, frogs, and underwater aquatic plants!",
            "Even some gases dissolve in water! Most vital of all is oxygen gas dissolved in rivers, ponds, and oceans—without dissolved oxygen, aquatic animals like fish and underwater plants could not survive."
          ),
          beat(
            "Life-saving skill ('Make your own ORS!'): Oral Rehydration Solution treats dehydration. If pharmacy packets aren't handy, dissolve 6 teaspoons of sugar and half a teaspoon of common salt completely in 1 litre of boiled and cooled water!",
            "And here is a life-saving home science recipe from the textbook: Oral Rehydration Solution, or ORS, treats dehydration. If a ready packet isn't available, dissolve six teaspoons of sugar and half a teaspoon of common salt completely in one litre of boiled and cooled water."
          )
        ],
        cues: [
          { b: 0, text: "Vinegar, lemon juice & honey mix completely in water" },
          { b: 1, text: "Oil does not mix; forms a separate layer on top" },
          { b: 2, text: "Dissolved oxygen gas supports aquatic plants & animals" },
          { b: 3, text: "Homemade ORS: 6 tsp sugar + 1/2 tsp salt in 1 L water" }
        ]
      },
      {
        id: "sci-c6-ch6-l2-s3",
        section: "6.3.5",
        sectionTitle: "How Heavy or Light? Concept of Mass",
        pill: "3. Mass: Heavy vs Light (6.8)",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "6.3.5 Activity 6.8: Same Size Cups, Different Mass",
          marks: [
            { shape: "label", x: 360, y: 18, text: "6.3.5 Activity 6.8: Weighing Equal Volumes", color: "yellow", beat: 0 },
            { shape: "polygon", points: [[115, 62], [185, 62], [173, 134], [127, 134]], color: "cyan", beat: 0 },
            { shape: "label", x: 150, y: 98, text: "Water", color: "cyan", beat: 0 },
            { shape: "label", x: 150, y: 152, text: "Cup A (Lightest)", color: "cyan", beat: 0 },
            { shape: "polygon", points: [[325, 62], [395, 62], [383, 134], [337, 134]], color: "yellow", beat: 1 },
            { shape: "label", x: 360, y: 98, text: "Sand", color: "yellow", beat: 1 },
            { shape: "label", x: 360, y: 152, text: "Cup B (Heavier)", color: "yellow", beat: 1 },
            { shape: "polygon", points: [[535, 62], [605, 62], [593, 134], [547, 134]], color: "pink", beat: 2 },
            { shape: "label", x: 570, y: 98, text: "Pebbles", color: "pink", beat: 2 },
            { shape: "label", x: 570, y: 152, text: "Cup C (Heaviest)", color: "pink", beat: 2 },
            { shape: "rect", x: 40, y: 170, w: 640, h: 28, color: "green", beat: 3 },
            { shape: "label", x: 360, y: 188, text: "Balance measures MASS: heavier cup has more mass (more matter inside)", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 6.3.5 · Activity 6.8 (Fig. 6.7)",
          text: "Half-filling three identical paper cups with water (A), sand (B), and pebbles (C) and weighing them on a balance measures mass. Heavier objects have more mass; lighter objects have less mass."
        },
        beats: [
          beat(
            "In Activity 6.8 (Fig. 6.7), take three identical paper cups and fill each halfway: Cup A with water, Cup B with sand, and Cup C with pebbles. Even though each fills the exact same half-cup space, predict which weighs least!",
            "Section six point three point five explores how heavy or light materials are. In Activity six point eight, take three identical paper cups and fill each halfway: cup A with water, cup B with sand, and cup C with pebbles. Even though all three hold the exact same half-cup amount of space, predict which is lightest!"
          ),
          beat(
            "Weigh each cup on a balance (Fig. 6.7): Cup A (water) is lighter than Cup B (sand)!",
            "Now place each cup on a balance and record the reading. Just as you guessed, cup A with water is lighter than cup B with sand."
          ),
          beat(
            "And Cup C (pebbles) turns out heavier still than sand or water! Equal sizes of different materials do NOT weigh the same.",
            "And cup C filled with pebbles is heavier than both water and sand! Clearly, equal-sized cups of different materials do not have the same heaviness."
          ),
          beat(
            "Scientifically, heaviness or lightness is measured as a property called MASS: the heavier object has MORE mass, and the lighter object has LESS mass. (In daily speech people say 'weight', though in higher classes you'll learn how mass and weight differ!)",
            "Scientifically, we measure how heavy or light something is by a property called mass: the heavier object has more mass, and the lighter object has less mass. People often say weight in everyday talk, and in higher classes you will learn the exact relation between mass and weight."
          )
        ],
        cues: [
          { b: 0, text: "Activity 6.8: 3 identical half-cups (water, sand, pebbles)" },
          { b: 1, text: "Balance shows sand cup B is heavier than water cup A" },
          { b: 2, text: "Pebbles cup C is heaviest of all three" },
          { b: 3, text: "Heavier = more mass; lighter = less mass" }
        ]
      },
      {
        id: "sci-c6-ch6-l2-s4",
        section: "6.3.6",
        sectionTitle: "Space and Volume",
        pill: "4. Space and Volume",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "6.3.6 Space & Volume (Madam Vidya's Class)",
          marks: [
            { shape: "label", x: 360, y: 18, text: "6.3.6 Space & Volume: Every Material Occupies Space", color: "yellow", beat: 0 },
            { shape: "rect", x: 45, y: 44, w: 225, h: 102, color: "pink", beat: 0 },
            { shape: "rect", x: 98, y: 60, w: 118, h: 48, color: "yellow", beat: 0 },
            { shape: "label", x: 157, y: 88, text: "School Bag", color: "white", beat: 0 },
            { shape: "label", x: 157, y: 132, text: "Bags occupy seat space!", color: "pink", beat: 0 },
            { shape: "rect", x: 335, y: 42, w: 85, h: 96, color: "white", beat: 1 },
            { shape: "rect", x: 337, y: 96, w: 81, h: 40, color: "cyan", beat: 1 },
            { shape: "label", x: 377, y: 154, text: "Less Volume", color: "cyan", beat: 1 },
            { shape: "rect", x: 465, y: 42, w: 85, h: 96, color: "white", beat: 1 },
            { shape: "rect", x: 467, y: 66, w: 81, h: 70, color: "green", beat: 1 },
            { shape: "label", x: 507, y: 154, text: "More Volume", color: "green", beat: 1 },
            { shape: "label", x: 632, y: 84, text: "500 mL", color: "yellow", beat: 2 },
            { shape: "label", x: 632, y: 106, text: "1 L = 1000 mL", color: "white", beat: 2 },
            { shape: "rect", x: 40, y: 172, w: 640, h: 26, color: "cyan", beat: 2 },
            { shape: "label", x: 360, y: 189, text: "Space occupied by an object or liquid is its VOLUME (measured in L & mL)", color: "white", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 6.3.6 · Fig. 6.8 (Tumblers with Varying Water Levels)",
          text: "Madam Vidya's classroom bag puzzle shows materials occupy space. The space occupied by matter is its volume, measured for liquids in litres (L) and millilitres (mL), where 1 L = 1000 mL."
        },
        beats: [
          beat(
            "Next morning, Madam Vidya tricks her class: 'Keep your school bags on your seats and sit down!' Nobody can sit—because the bags occupy that seat space! Every material occupies space.",
            "In section six point three point six, Madam Vidya tries a clever classroom demonstration: she tells everyone to leave their school bags on their chairs and sit down! Of course, nobody can sit—because the bags are already occupying that space."
          ),
          beat(
            "Now compare two identical glass tumblers filled to different heights with water (Fig. 6.8): the tumbler filled higher holds more water—meaning that water occupies MORE space! The space occupied by a substance is its volume.",
            "Look at Figure six point eight: two identical glass tumblers hold water at different levels. The tumbler filled higher holds water that occupies more space! The amount of space occupied by an object or liquid is called its volume."
          ),
          beat(
            "Check any drinking-water bottle label: it lists volume in millilitres (mL) or litres (L), such as 500 mL or 1 L (1 L = 1000 mL). Note the exact symbols: capital L for litre, and lowercase m + capital L for mL!",
            "Pick up a water bottle and check its printed label: it states the liquid's volume in millilitres, symbol mL, or litres, symbol capital L—for instance, five hundred mL or one L, where one litre equals one thousand millilitres."
          )
        ],
        cues: [
          { b: 0, text: "School-bag puzzle proves materials occupy space" },
          { b: 1, text: "Fig. 6.8 tumblers: space occupied = volume" },
          { b: 2, text: "Liquid volume units: L and mL (1 L = 1000 mL)" }
        ]
      },
      {
        id: "sci-c6-ch6-l2-s5",
        section: "6.4",
        sectionTitle: "What Is Matter? Mass, Volume & SI Writing Rules",
        pill: "5. What Is Matter? & SI Rules",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "6.4: Matter, Mass & Volume Units",
          leftHeader: "Property & Meaning",
          rightHeader: "Units & Writing Rules",
          pairs: [
            { left: "Mass = quantity of matter", right: "SI: kilogram (kg), gram (g)", beat: 1 },
            { left: "Volume = space occupied", right: "Litre (L), millilitre (mL)", beat: 2 },
            { left: "Air has mass & volume -> matter", right: "5 kg, 500 mL (space, no dot)", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 6.4 · Mass, Volume & SI Unit Rules",
          text: "Anything that occupies space (has volume) and has mass is called matter. SI unit of mass is kilogram (kg); smaller masses use gram (g). Write 'kg' lowercase with no internal space, leave a space after the number (e.g., 7 kg), and use no full stop."
        },
        beats: [
          beat(
            "Every material we tested has TWO universal properties: mass AND volume. Scientists give a single name to everything sharing both: anything that occupies space and has mass is called MATTER!",
            "Section six point four brings the whole chapter together! Every material around us shares two fundamental properties: mass and volume. So anything that occupies space and has mass is called matter."
          ),
          beat(
            "What about invisible AIR? Blow air into a balloon: it inflates (occupies space!), and an inflated balloon balances slightly heavier than an empty one (has mass!). Therefore air—just like water, wood, and iron—is matter!",
            "Wait—what about invisible air? Blow air into a balloon: it swells up, proving air occupies space, and weighing an inflated balloon against an empty one shows air has mass too! So solids, liquids, and gases like air are all matter."
          ),
          beat(
            "The SI unit of mass is the kilogram (kg), and smaller masses use gram (g), where 1 kg = 1000 g. Liquid volumes use litre (L) and millilitre (mL); solid/room volumes also use cubic metre (m³) or cubic centimetre (cm³) in higher study.",
            "Remember the units: the SI unit of mass is the kilogram, symbol kg, with one kilogram equal to one thousand grams. Liquid volumes are written in litres, capital L, or millilitres, mL."
          ),
          beat(
            "Strict NCERT SI rules for mass: write 'kg' in lowercase with NO space between k and g; ALWAYS leave a space between the number and unit ('7 kg', not '7kg'); never add 's' ('7 kgs' is wrong); and put NO full stop after kg unless ending a sentence!",
            "And master these strict textbook formatting rules for mass: always write k g in lowercase with no space between k and g, leave a space between the number and the unit like seven space k g, never add a plural s, and skip the full stop unless it ends a sentence!"
          )
        ],
        cues: [
          { b: 0, text: "Matter = anything that occupies space and has mass" },
          { b: 1, text: "Balloon check proves invisible air has mass & volume -> matter" },
          { b: 2, text: "SI mass unit = kilogram (kg); 1 kg = 1000 g; volume = L, mL" },
          { b: 3, text: "Rules: '7 kg' (lowercase, space after number, no 's', no dot)" }
        ]
      },
      {
        id: "sci-c6-ch6-l2-s6",
        section: "6.4",
        sectionTitle: "Ayurveda 20 Gunas, Plastics & Chapter Traps",
        pill: "6. 20 Gunas, Plastics & Exam Traps",
        kind: "chalkboard",
        visual: {
          kind: "concept-map",
          center: "Ch. 6 Wrap-Up",
          items: [
            { label: "Ayurveda 20 Gunas", detail: "10 opposite property pairs", color: "yellow", beat: 0 },
            { label: "Plastic Debate", detail: "Light/durable vs waste bane", color: "pink", beat: 1 },
            { label: "Trap: Shiny", detail: "Polished non-metals shine too", color: "cyan", beat: 2 },
            { label: "Trap: Insoluble", detail: "Sinking OR floating = insoluble", color: "green", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 6.4 · Do You Know? (Ayurveda), Think it over! & Review",
          text: "Ancient Indian Ayurveda described 20 Gunas (ten pairs of opposite properties like heavy/light, hard/soft) to classify matter. Plastics are lightweight and durable yet require responsible reuse/recycling."
        },
        beats: [
          beat(
            "Long ago, ancient Indian Ayurveda classified matter and medicines using 20 Gunas—ten pairs of opposite properties such as Guru (heavy)/Laghu (light), Kathina (hard)/Mridu (soft), and Snigdha (smooth)/Ruksha (rough)—showing how deeply property-based thinking runs in Indian science!",
            "Before finishing Chapter six, enjoy a remarkable connection from the Do You Know box: ancient Indian Ayurveda described twenty Gunas—ten pairs of opposite properties like heavy and light, hard and soft, smooth and rough—to understand matter and medicines systematically."
          ),
          beat(
            "Think it over: Is plastic a boon or a bane? Plastics are light, waterproof, unbreakable, and mouldable—great for medical syringes and water bottles—yet careless single-use dumping harms soil and animals. Wise citizens reduce, reuse, and recycle!",
            "Think over the textbook's big question too: is plastic a boon or a bane? Because plastic is light, cheap, waterproof, and durable, it helps in hospitals and daily life, yet throwing single-use plastics everywhere pollutes soil and water. Mindful use and recycling make all the difference."
          ),
          beat(
            "Final Ch. 6 sanity check—three classic traps to beat: (1) Not every shiny object is a metal; (2) Hardness is relative (rubber > sponge, < iron); (3) Both sinking sand and floating sawdust are insoluble in water, and air IS matter!",
            "Let us finish with a rapid sanity check of three top exam traps: first, polished or coated non-metals can look shiny without being metals; second, hardness is always relative; third, both sinking sand and floating sawdust are insoluble, and invisible air is definitely matter because it has mass and occupies space!"
          )
        ],
        cues: [
          { b: 0, text: "Ayurveda's 20 Gunas = 10 opposite property pairs" },
          { b: 1, text: "Plastics: useful properties vs responsible waste care" },
          { b: 2, text: "Beat top traps: shine, relative hardness, floating insoluble, air" }
        ]
      }
    ]
  }
};
import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SCI_CH3 = {
  id: "cbse-6-science-mindful-eating-a-path-to-a-healthy-body",
  chapter: "mindful-eating-a-path-to-a-healthy-body",
  title: "Mindful Eating: A Path to a Healthy Body",
  textbookRef: "NCERT Class 6 Curiosity · Ch. 3 Mindful Eating: A Path to a Healthy Body",
  levels: {
    "1": [
      {
        id: "sci-c6-ch3-l1-s1",
        section: "3.1",
        sectionTitle: "What Do We Eat?",
        pill: "1. Daily Food Variety",
        kind: "chalkboard",
        visual: {
          kind: "concept-map",
          center: "Daily Food Log",
          items: [
            { label: "Weekly Meals", detail: "Track morning, noon & night", color: "yellow", beat: 0 },
            { label: "Not Identical", detail: "Dishes change day to day", color: "cyan", beat: 0 },
            { label: "Peer Compare", detail: "Friends eat varied items", color: "green", beat: 1 },
            { label: "Why Variety?", detail: "Taste, family habit & crops", color: "pink", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 3.1 · Activity 3.1 & Table 3.1",
          text: "Record all food items consumed over a week in Table 3.1 and compare with friends to discover similarities and rich diversity in everyday meals."
        },
        beats: [
          beat(
            "In Activity 3.1, you log everything you eat from Monday to Sunday in Table 3.1. Notice you rarely repeat the exact same plate at every meal—perhaps poha or idli in the morning, and dal-chawal or roti-sabzi at lunch.",
            "Let us begin with a simple question from section three point one: what do we eat? In Activity three point one, you record your meals for a whole week in Table three point one. Very quickly you notice that you do not eat the exact same dish at every meal—you might have poha or idli for breakfast, and dal-chawal or roti-sabzi for lunch."
          ),
          beat(
            "Comparing your Table 3.1 with classmates shows both shared staples (like rice, wheat, dal, milk) and striking differences across families, seasons, and traditions.",
            "When you compare your weekly list with your friends in class, you spot both similarities and differences. Most families share staples like rice, wheat, pulses, or vegetables, yet the exact dishes, spices, and snacks vary wonderfully from home to home."
          ),
          beat(
            "Sanity check: Food diversity is not random—it reflects what grows locally, family culture, climate, and personal taste. Mindful eating starts by noticing what goes onto our plate.",
            "Here is a quick sanity check: this variety is never accidental. It comes from local crops, climate, family customs, and taste preferences. Paying attention to what we actually eat each day is the very first step of mindful eating."
          )
        ],
        cues: [
          { b: 0, text: "Activity 3.1: log weekly meals in Table 3.1" },
          { b: 1, text: "Compare classmate lists for shared staples & differences" },
          { b: 2, text: "Variety stems from crops, climate, culture & taste" }
        ]
      },
      {
        id: "sci-c6-ch3-l1-s2",
        section: "3.1.1",
        sectionTitle: "Food in Different Regions",
        pill: "2. Regional Food & Crops",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Table 3.2: Crops Shape Regional Food",
          leftHeader: "State & Local Crops",
          rightHeader: "Traditional Dishes",
          pairs: [
            { left: "Punjab: Maize, wheat, pulses", right: "Makki roti, saag, chhole, lassi", beat: 0 },
            { left: "Karnataka: Rice, ragi, coconut", right: "Idli, dosa, ragi mudde, chutney", beat: 1 },
            { left: "Manipur: Rice, bamboo, soya", right: "Eromba, singju, kangsoi, tea", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 3.1.1 · Activity 3.2 & Table 3.2",
          text: "India's diverse soil and climate produce different crops in different states. Traditional regional dishes and beverages are closely built around locally grown crops."
        },
        beats: [
          beat(
            "India has diverse soils and climates, so each state grows suited crops. In Punjab, maize, wheat, chickpea, and pulses yield makki di roti, sarson da saag, chhole bhature, parantha, and lassi or chhach.",
            "In section three point one point one, Activity three point two explores food across Indian states. Because India has varied soil types and climates, different regions grow different crops. In Punjab, fertile plains grow maize, wheat, and chickpeas—giving us makki di roti, sarson da saag, chhole bhature, and cool lassi or chhach."
          ),
          beat(
            "In Karnataka, rice, ragi, urad, and coconut lead to idli, dosa, sambhar, coconut chutney, ragi mudde, palya, and rasam. In Manipur, rice, bamboo, and soya bean shape eromba, utti, singju, kangsoi, and black tea.",
            "Move south to Karnataka, where rice, ragi, urad dal, and coconut thrive—so traditional plates feature idli, dosa, sambhar, coconut chutney, ragi mudde, and rasam. Head northeast to Manipur, where rice, bamboo, and soya bean give us eromba, utti, singju, kangsoi, and black tea."
          ),
          beat(
            "Exam tip: If asked why traditional foods differ across states, link four factors from NCERT: (1) local soil and climate, (2) locally cultivated crops, (3) taste preferences, and (4) culture and traditions.",
            "Remember this golden rule for exams: whenever a question asks why traditional foods differ from state to state, connect it directly to locally grown crops shaped by soil and climate, along with taste preferences, culture, and traditions."
          )
        ],
        cues: [
          { b: 0, text: "Soil & climate -> local crops -> regional dishes (Punjab)" },
          { b: 1, text: "Karnataka (rice, ragi, coconut) & Manipur (bamboo, soya)" },
          { b: 2, text: "Link dishes to crops, climate, taste & culture" }
        ]
      },
      {
        id: "sci-c6-ch3-l1-s3",
        section: "3.1.2",
        sectionTitle: "How Have Cooking Practices Changed Over Time?",
        pill: "3. Changing Cooking Tools",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Culinary Practices: Then vs Now",
          leftHeader: "Traditional Practice",
          rightHeader: "Modern Practice",
          pairs: [
            { left: "Chulha (wood/coal stove)", right: "Modern gas stove", beat: 0 },
            { left: "Sil-batta (stone grinding)", right: "Electrical mixer grinder", beat: 1 },
            { left: "Local & seasonal ingredients", right: "Faster transport & tech", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 3.1.2 · Activity 3.3 & Fig. 3.1",
          text: "Culinary practices have shifted from chulha and sil-batta to gas stoves and electrical grinders due to technological development, better transport, and communication."
        },
        beats: [
          beat(
            "Cooking practices—also called culinary practices—have changed over generations. Activity 3.3 asks you to interview elders: earlier, families cooked mostly on a traditional chulha; today most homes use a gas stove.",
            "In section three point one point two, Activity three point three invites you to talk to grandparents and elders. Cooking practices, also known as culinary practices, have transformed. Earlier, most Indian kitchens cooked slowly on an earthen chulha; today, most families use a modern gas stove."
          ),
          beat(
            "Spices and chutneys were once ground by hand on a stone sil-batta (Fig. 3.1c). Today an electrical grinder finishes the job in seconds with far less physical effort.",
            "Think about grinding spices or chutney. Elders used a heavy stone sil-batta by hand, which took time and strength. Today an electric mixer grinder does it in moments."
          ),
          beat(
            "Three NCERT drivers behind these changes: technological development, improved transportation (bringing out-of-season or distant foods), and better communication. Wise balance: use modern convenience while keeping wholesome traditional meals!",
            "Why did these culinary practices change? The textbook highlights three key reasons: technological development, improved transportation that brings distant foods to our markets, and better communication sharing recipes everywhere. Modern tools save effort, yet keeping traditional home-cooked local foods keeps us healthy."
          )
        ],
        cues: [
          { b: 0, text: "Culinary practices shifted from chulha to gas stove" },
          { b: 1, text: "Manual stone sil-batta replaced by electrical grinder" },
          { b: 2, text: "Driven by technology, transport & communication" }
        ]
      },
      {
        id: "sci-c6-ch3-l1-s4",
        section: "3.2",
        sectionTitle: "Carbohydrates and Fats: Energy-Giving Foods",
        pill: "4. Energy Foods: Carbs & Fats",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Energy-Giving Foods: Carbs vs Fats",
          leftHeader: "Carbohydrates (Instant Fuel)",
          rightHeader: "Fats (Stored Energy)",
          pairs: [
            { left: "Glucose gives instant energy", right: "Energy reserve under skin", beat: 0 },
            { left: "Wheat, rice, potato, banana", right: "Ghee, oil, butter, groundnut", beat: 1 },
            { left: "Sugarcane, mango, sweet potato", right: "Nuts, seeds, winter laddoos", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 3.2 · Fig. 3.2 & Fig. 3.3",
          text: "Carbohydrates and fats provide energy for all activities and are called energy-giving foods. Glucose gives instant energy, while fats act as stored energy."
        },
        beats: [
          beat(
            "At the school Traditional Food Festival ('Eat Healthy, Live Healthy'), nutrition expert Dr Poshita tells Medu and Mishti: 'Health is the Ultimate Wealth.' Missing a meal leaves us tired because food fuels every cell.",
            "In section three point two, Medu and Mishti visit their school's Traditional Food Festival, where nutrition expert Dr Poshita shares a golden rule: Health is the Ultimate Wealth. Have you noticed how sluggish you feel when you skip breakfast? That happens because your body has run low on fuel."
          ),
          beat(
            "Why does a marathon runner drink glucose water? Glucose is a simple carbohydrate that gives instant energy. Other carbohydrate sources (Fig. 3.2) include wheat, rice, maize, bajra, potato, sweet potato, sugarcane, banana, pineapple, mango, and common sugar.",
            "That is why a marathon runner sips glucose water during and after a race—glucose is a carbohydrate that delivers instant energy. Rich carbohydrate sources include cereals like wheat, rice, maize, and bajra, vegetables like potato and sweet potato, sweet fruits like banana and mango, and sugarcane."
          ),
          beat(
            "Traditional winter laddoos mix besan, wheat flour, ghee, goond (edible gum), nuts, and seeds. Ghee, butter, oils, groundnuts, walnuts, almonds, coconuts, and sunflower or sesame seeds are rich in fats (Fig. 3.3)—our stored energy.",
            "Now think of traditional winter laddoos made with wheat flour or besan, ghee, goond, almonds, and seeds. Ghee, oils, butter, groundnuts, walnuts, coconut, and pumpkin or sesame seeds supply fats. Unlike quick glucose, fat is our body's source of stored energy."
          ),
          beat(
            "Nature check: Polar bears accumulate thick fat under their skin to survive months of winter sleep (hibernation) without eating! Together, carbohydrates and fats are called energy-giving foods.",
            "Look at nature's clever example in the textbook: polar bears build up thick layers of fat under their skin so they can survive months of winter hibernation without eating. Together, carbohydrates and fats are called energy-giving foods."
          )
        ],
        cues: [
          { b: 0, text: "Dr Poshita: Health is the Ultimate Wealth" },
          { b: 1, text: "Carbohydrates (glucose, cereals, potato) = primary/instant fuel" },
          { b: 2, text: "Fats (ghee, oils, nuts, seeds, laddoos) = stored energy" },
          { b: 3, text: "Polar bear fat sustains hibernation; carbs + fats = energy foods" }
        ]
      },
      {
        id: "sci-c6-ch3-l1-s5",
        section: "3.2",
        sectionTitle: "Proteins, Roughage, and Water",
        pill: "5. Proteins, Fibre & Water",
        kind: "chalkboard",
        visual: {
          kind: "concept-map",
          center: "Build & Clean",
          items: [
            { label: "Plant Proteins", detail: "Pulses, beans, peas, nuts", color: "green", beat: 0 },
            { label: "Animal Proteins", detail: "Milk, paneer, egg, fish", color: "yellow", beat: 1 },
            { label: "Roughage (Fibre)", detail: "Sweeps undigested waste", color: "cyan", beat: 2 },
            { label: "Water", detail: "Absorbs food, removes waste", color: "pink", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 3.2 · Fig. 3.4 & Dietary Fibres",
          text: "Proteins are body-building foods needed for growth and repair. Dietary fibres (roughage) and water provide no energy, yet are essential to remove waste and absorb nutrients."
        },
        beats: [
          beat(
            "Proteins help in growth and repair of tissues, so they are called body-building foods. Growing children and sportspersons need adequate protein daily—plant sources include moong, tuar dal, gram, kidney beans, peas, soya bean, nuts, and edible mushrooms.",
            "If carbohydrates and fats are fuel, proteins are the bricks that build and repair your body—so we call them body-building foods. Growing children and sportspersons especially need proteins to build strong muscles. Excellent plant sources include moong, tuar dal, chana, rajma, peas, soya beans, nuts, and even edible mushrooms."
          ),
          beat(
            "Animal sources of protein (Fig. 3.4b) include milk, paneer, eggs, fish, and meat. Trap alert: Pulses like chana or soya bean are protein-rich, NOT grain-only carbs like rice!",
            "Animal sources of protein include milk, paneer, eggs, fish, and meat. Watch out for a common exam trap: pulses like chana, kidney beans, and soya beans belong to protein-rich foods, unlike rice or maize which are mainly carbohydrates."
          ),
          beat(
            "Dietary fibres—also called roughage—come mainly from plant foods (green leafy vegetables, fresh fruits, wholegrains, pulses, nuts). Roughage gives NO nutrients, yet it helps remove undigested food and ensures smooth passage of stools.",
            "Next come dietary fibres, also known as roughage. Here is a crucial point: roughage does not supply nutrients or energy, yet we cannot stay healthy without it. Found in leafy greens, fresh fruits, wholegrains, pulses, and nuts, roughage sweeps out undigested waste and prevents constipation."
          ),
          beat(
            "Water is equally essential: it helps our body absorb nutrients from digested food and flushes out wastes through sweat and urine. Drink clean water regularly every day!",
            "Finally, never forget water. Water helps the body absorb nutrients from food and removes waste through sweat and urine. Along with plant-rich meals, drinking enough water keeps your whole system running smoothly."
          )
        ],
        cues: [
          { b: 0, text: "Proteins = body-building foods (pulses, soya, mushrooms)" },
          { b: 1, text: "Animal proteins: milk, paneer, egg, fish, meat" },
          { b: 2, text: "Roughage gives no nutrients, aids smooth bowel movement" },
          { b: 3, text: "Water absorbs nutrients & removes waste via sweat/urine" }
        ]
      },
      {
        id: "sci-c6-ch3-l1-s6",
        section: "3.2",
        sectionTitle: "Vitamins, Minerals & Deficiency Diseases",
        pill: "6. Protective Foods & Deficiencies",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Protective Nutrients & Deficiency Checks",
          marks: [
            { shape: "rect", x: 30, y: 12, w: 660, h: 30, color: "white", beat: 0 },
            { shape: "label", x: 360, y: 31, text: "Vitamins & Minerals: Protective Foods (Small Amounts, Big Role)", color: "yellow", beat: 0 },
            { shape: "rect", x: 35, y: 52, w: 315, h: 108, color: "cyan", beat: 1 },
            { shape: "label", x: 192, y: 72, text: "Vitamins (A, B1, C, D)", color: "cyan", beat: 1 },
            { shape: "circle", cx: 75, cy: 108, r: 16, color: "yellow", beat: 1 },
            { shape: "label", x: 205, y: 102, text: "Vit C (amla, lemon) -> prevents Scurvy", color: "white", beat: 1 },
            { shape: "label", x: 205, y: 125, text: "Vit A -> Night blindness | B1 -> Beriberi", color: "white", beat: 1 },
            { shape: "label", x: 205, y: 147, text: "Vit D (sunlight) -> prevents Rickets", color: "green", beat: 1 },
            { shape: "rect", x: 370, y: 52, w: 315, h: 108, color: "pink", beat: 2 },
            { shape: "label", x: 527, y: 72, text: "Minerals (Ca, Iodine, Iron)", color: "pink", beat: 2 },
            { shape: "rect", x: 392, y: 95, w: 20, h: 20, color: "white", beat: 2 },
            { shape: "label", x: 540, y: 102, text: "Iodine (iodised salt) -> Goitre", color: "white", beat: 2 },
            { shape: "label", x: 530, y: 125, text: "Iron (spinach, beetroot) -> Anaemia", color: "white", beat: 2 },
            { shape: "label", x: 530, y: 147, text: "Calcium (milk, curd) -> Weak bones", color: "green", beat: 2 },
            { shape: "rect", x: 35, y: 170, w: 650, h: 28, color: "green", beat: 3 },
            { shape: "label", x: 360, y: 188, text: "Coluthur Gopalan (500+ foods) -> Mid Day Meal / PM POSHAN | Wash before cutting!", color: "yellow", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 3.2 · Cases 1–2, Fig. 3.5 & Know a Scientist",
          text: "Vitamins and minerals protect us from diseases. Long-term lack causes deficiency diseases like scurvy (Vit C), goitre (iodine), rickets (Vit D), beriberi (Vit B1), night blindness (Vit A), and anaemia (iron)."
        },
        beats: [
          beat(
            "Vitamins and minerals are needed in small amounts, yet they protect our body from diseases. Major food components—carbohydrates, fats, proteins, vitamins, and minerals—are together called nutrients.",
            "Vitamins and minerals are needed in tiny quantities, yet they act like bodyguards protecting us from illness. Together with carbohydrates, fats, and proteins, they form our major nutrients."
          ),
          beat(
            "Case 1 (1746): Scottish physician James Lind found lemons and oranges cured sailors' bleeding gums (scurvy)—caused by Vitamin C deficiency. Also know Fig. 3.5: Vit A lack -> night blindness; Vit B1 -> beriberi; Vit D (made in sunlight!) -> rickets (soft bent bones).",
            "Two famous cases prove their power. In 1746, Dr James Lind noticed sailors on long voyages suffered bleeding gums—scurvy—and recovered when given lemons and oranges rich in Vitamin C. From Figure three point five, remember: lack of Vitamin A causes night blindness, lack of Vitamin B one causes beriberi, and lack of Vitamin D—which our skin makes in sunlight—causes rickets."
          ),
          beat(
            "Case 2 (1960s): Neck swelling (goitre) in Himalayan & Northern plains came from iodine-poor soil. Adding iodine to salt (salt is harvested by Agariyas in Gujarat!) cut goitre sharply. Also remember: lack of iron -> anaemia (weakness); lack of calcium -> weak bones & tooth decay.",
            "In Case two, 1960s surveys found neck swelling—goitre—in the Himalayas and Northern plains because local soil lacked iodine. Mixing iodine into common salt, much of it farmed by the Agariya community in the Little Rann of Kutch, solved it! Also remember: iron deficiency causes anaemia, and calcium deficiency leads to weak bones and tooth decay."
          ),
          beat(
            "Cooking tip & Indian hero: Heat destroys Vitamin C, and washing cut/peeled veggies washes away vitamins—always wash whole before cutting! Coluthur Gopalan (1918–2019) analysed 500+ Indian foods, leading to the 2002 Mid Day Meal (now PM POSHAN).",
            "Two practical takeaways: first, high heat destroys Vitamin C and washing already-cut vegetables washes vitamins out, so wash vegetables whole and eat fresh fruits raw. Second, remember Dr Coluthur Gopalan, who analysed over five hundred Indian foods and helped inspire India's Mid Day Meal programme, now called PM POSHAN."
          )
        ],
        cues: [
          { b: 0, text: "5 major nutrients: carbs, fats, proteins, vitamins, minerals" },
          { b: 1, text: "Vit A (vision), B1 (beriberi), C (scurvy), D (sunlight/rickets)" },
          { b: 2, text: "Minerals: iodine (goitre), iron (anaemia), calcium (bones)" },
          { b: 3, text: "Wash veggies before cutting; Coluthur Gopalan & PM POSHAN" }
        ]
      }
    ],
    "2": [
      {
        id: "sci-c6-ch3-l2-s1",
        section: "3.3.1",
        sectionTitle: "Test for Starch",
        pill: "1. Starch Test (Iodine)",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Activity 3.5: Testing for Starch with Iodine",
          marks: [
            { shape: "label", x: 360, y: 24, text: "Activity 3.5: Diluted Iodine Test for Starch", color: "yellow", beat: 0 },
            { shape: "circle", cx: 195, cy: 108, r: 44, color: "white", beat: 0 },
            { shape: "label", x: 195, y: 108, text: "Potato Slice", color: "white", beat: 0 },
            { shape: "circle", cx: 525, cy: 108, r: 44, color: "green", beat: 0 },
            { shape: "label", x: 525, y: 108, text: "Cucumber Slice", color: "green", beat: 0 },
            { shape: "polygon", points: [[190, 36], [200, 36], [195, 58]], color: "yellow", beat: 1 },
            { shape: "polygon", points: [[520, 36], [530, 36], [525, 58]], color: "yellow", beat: 1 },
            { shape: "label", x: 360, y: 48, text: "Add 2-3 drops diluted iodine solution", color: "yellow", beat: 1 },
            { shape: "circle", cx: 195, cy: 108, r: 30, color: "cyan", beat: 2 },
            { shape: "label", x: 195, y: 162, text: "Blue-Black = STARCH Present!", color: "cyan", beat: 2 },
            { shape: "label", x: 525, y: 162, text: "Stays brown = NO Starch", color: "green", beat: 2 },
            { shape: "rect", x: 40, y: 175, w: 640, h: 26, color: "pink", beat: 3 },
            { shape: "label", x: 360, y: 192, text: "Exam Trap: Sugar is a carbohydrate, NOT starch -> no blue-black with iodine!", color: "pink", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 3.3 & 3.3.1 · Activity 3.5 & Fig. 3.7",
          text: "Place 2–3 drops of diluted iodine solution on a food sample. A blue-black colour indicates the presence of starch (a type of carbohydrate)."
        },
        beats: [
          beat(
            "Can we tell what nutrients are inside food just by looking? No—a slice of potato and a slice of cucumber both look pale and moist! School labs can test starch, fats, and proteins easily (vitamins and minerals require specialised instruments).",
            "Can you identify nutrients just by looking at food? Not really—a pale slice of potato and a slice of cucumber look quite similar. While vitamins and minerals need well-equipped labs to detect, section three point three shows simple classroom tests for starch, fat, and protein."
          ),
          beat(
            "In Activity 3.5, place small pieces of potato, bread, boiled rice, cucumber, gram, or peanuts on separate dishes. Add 2–3 drops of diluted brownish iodine solution using a dropper.",
            "Let us run Activity three point five: the test for starch. Place small pieces of potato, bread, boiled rice, and cucumber on clean dishes. Using a dropper, add two to three drops of diluted iodine solution to each item."
          ),
          beat(
            "Watch carefully: potato, bread, and boiled rice turn deep blue-black—proving starch is present! Cucumber, butter, and oil do not turn blue-black because they lack starch.",
            "Look at the colour change! Potato, bread, and boiled rice turn a dramatic blue-black colour—that blue-black shade is the sure sign of starch. Cucumber, butter, and oil stay brownish because they do not contain starch."
          ),
          beat(
            "Common exam trap: Glucose and table sugar are carbohydrates too, yet iodine ONLY detects starch—so pure sugar water will NOT turn blue-black with iodine!",
            "Here is a classic exam trap to dodge: iodine tests specifically for starch, which is one kind of carbohydrate. Simple sugars like glucose or table sugar are carbohydrates too, but they will not turn blue-black with iodine."
          )
        ],
        cues: [
          { b: 0, text: "Visual looks mislead; school tests detect starch, fat, protein" },
          { b: 1, text: "Add 2-3 drops diluted iodine on food samples" },
          { b: 2, text: "Blue-black colour confirms starch (potato, rice, bread)" },
          { b: 3, text: "Trap: simple sugar does NOT turn blue-black with iodine" }
        ]
      },
      {
        id: "sci-c6-ch3-l2-s2",
        section: "3.3.2",
        sectionTitle: "Test for Fats",
        pill: "2. Fat Test (Oily Patch)",
        kind: "chalkboard",
        visual: {
          kind: "board-scene",
          title: "Activity 3.6: Paper Press Test for Fats",
          marks: [
            { shape: "label", x: 360, y: 24, text: "Activity 3.6: Testing for Fats on Paper", color: "yellow", beat: 0 },
            { shape: "rect", x: 40, y: 48, w: 190, h: 112, color: "white", beat: 0 },
            { shape: "circle", cx: 135, cy: 96, r: 16, color: "yellow", beat: 0 },
            { shape: "label", x: 135, y: 138, text: "1. Wrap & press food", color: "white", beat: 0 },
            { shape: "line", x1: 238, y1: 104, x2: 268, y2: 104, color: "cyan", beat: 1 },
            { shape: "rect", x: 275, y: 48, w: 185, h: 112, color: "cyan", beat: 1 },
            { shape: "label", x: 367, y: 88, text: "2. Dry water first!", color: "cyan", beat: 1 },
            { shape:
              "label", x: 367, y: 116, text: "Water dries away;", color: "white", beat: 1 },
            { shape: "label", x: 367, y: 138, text: "fat patch stays", color: "yellow", beat: 1 },
            { shape: "line", x1: 468, y1: 104, x2: 495, y2: 104, color: "yellow", beat: 2 },
            { shape: "rect", x: 500, y: 48, w: 185, h: 112, color: "yellow", beat: 2 },
            { shape: "circle", cx: 592, cy: 96, r: 24, color: "yellow", beat: 2 },
            { shape: "label", x: 592, y: 140, text: "3. Translucent = FAT!", color: "green", beat: 2 },
            { shape: "rect", x: 40, y: 172, w: 645, h: 28, color: "green", beat: 2 },
            { shape: "label", x: 362, y: 190, text: "Peanuts, butter, oil & crushed coconut leave an oily translucent patch", color: "white", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 3.3.2 · Activity 3.6",
          text: "Press food wrapped in paper without tearing it, allow any water to dry, and hold the paper against light. A translucent oily patch proves the food contains fat."
        },
        beats: [
          beat(
            "In Activity 3.6, wrap each food item (crushed peanuts, butter, coconut, potato, cucumber) in a clean piece of paper and press gently without tearing the paper.",
            "Now let us test for fats using Activity three point six. Place a small amount of food—like crushed peanuts, butter, crushed coconut, potato, or cucumber—inside a piece of paper and press it gently without tearing."
          ),
          beat(
            "Crucial step! Juicy foods like cucumber wet the paper too. Let the paper dry for a short while: water evaporates completely, whereas oil or fat remains behind.",
            "Do not jump to conclusions too fast! A wet cucumber slice also darkens paper at first. Always let the paper dry for a few minutes. Water evaporates into the air, while fat stays on the paper."
          ),
          beat(
            "Hold the dried paper up against a bright window or light. If faint light shines through a permanent oily patch—as with peanuts, butter, oil, and coconut—that confirms fat is present!",
            "Next, hold the dried paper up against a light source. If light passes faintly through a permanent oily patch—just like with peanuts, butter, oil, or coconut—you have confirmed the presence of fat."
          )
        ],
        cues: [
          { b: 0, text: "Wrap food sample in paper and press gently" },
          { b: 1, text: "Wait for any water spot to dry before checking" },
          { b: 2, text: "Translucent oily patch against light confirms fat" }
        ]
      },
      {
        id: "sci-c6-ch3-l2-s3",
        section: "3.3.3",
        sectionTitle: "Test for Proteins",
        pill: "3. Protein Test (Violet)",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "Activity 3.7: Protein Test (Teacher Demo)",
          items: [
            { label: "1. Mash & Dissolve", detail: "Grind paste; shake half tsp in water", beat: 1 },
            { label: "2. Two Reagents", detail: "2 drops CuSO4 + 10 drops caustic soda", beat: 2 },
            { label: "3. Violet Colour", detail: "Violet = Protein (e.g. gram, peanuts)", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 3.3.3 · Activity 3.7, Fig. 3.8 & Table 3.3",
          text: "Add 2 drops of copper sulphate solution and 10 drops of caustic soda solution to a food-water paste and leave undisturbed. A violet colour indicates protein. Peanuts test positive for both proteins and fats!"
        },
        beats: [
          beat(
            "Activity 3.7 is demonstrated by your teacher because copper sulphate and caustic soda are harmful chemicals. Safety rules: never touch, taste, or smell chemicals; wash any spill immediately with water!",
            "Section three point three point three brings us to the protein test, Activity three point seven. Because the chemicals used—copper sulphate and caustic soda—are harmful to skin and eyes, your teacher demonstrates this experiment. Never touch, smell, or taste lab chemicals, and wash spills at once with plenty of water."
          ),
          beat(
            "Step 1: Grind solid foods (like boiled gram, peas, soya bean, peanuts, or bread) into a paste or powder with a pestle and mortar. Put half a teaspoon into a clean test tube with 2–3 teaspoons of water and shake well.",
            "Step one: mash or powder the food item in a pestle and mortar. Put half a teaspoon of the paste into a clean test tube, add two to three teaspoons of water, and shake well."
          ),
          beat(
            "Step 2: Using separate droppers, add 2 drops of copper sulphate solution (blue) followed by 10 drops of caustic soda solution. Shake gently and let the tube stand undisturbed for a few minutes.",
            "Step two: using one dropper, add two drops of copper sulphate solution. Then, with a separate dropper, add ten drops of caustic soda solution. Shake gently and let the test tube stand for a few minutes."
          ),
          beat(
            "Step 3: A clear violet colour proves proteins are present (gram, soya bean, peanuts). Big insight from Table 3.3: crushed peanuts test positive for BOTH fats (oily patch) and proteins (violet)—single foods often hold multiple nutrients!",
            "Step three: if the mixture turns violet, proteins are present—as seen in boiled gram, soya bean, and peanuts. Look at what Table three point three reveals: peanuts show both an oily fat patch and a violet protein colour! One food item can carry more than one nutrient."
          )
        ],
        cues: [
          { b: 0, text: "Teacher demo only; strict chemical safety rules" },
          { b: 1, text: "Step 1: Paste + 2-3 tsp water in test tube" },
          { b: 2, text: "Step 2: 2 drops CuSO4 + 10 drops caustic soda" },
          { b: 3, text: "Step 3: Violet = protein; peanuts have both protein & fat" }
        ]
      },
      {
        id: "sci-c6-ch3-l2-s4",
        section: "3.4",
        sectionTitle: "Balanced Diet & Avoiding Junk Food",
        pill: "4. Balanced Diet vs Junk Food",
        kind: "chalkboard",
        visual: {
          kind: "compare-table",
          title: "Activity 3.9: Label Check (per 100 g)",
          leftHeader: "Potato Wafers (per 100 g)",
          rightHeader: "Roasted Chana (per 100 g)",
          pairs: [
            { left: "Energy 536 kcal | Fat 35.0 g", right: "Energy 355 kcal | Fat 6.26 g", beat: 1 },
            { left: "Protein 7.0 g | Fibre 4.8 g", right: "Protein 18.6 g | Fibre 16.8 g", beat: 2 },
            { left: "Junk food -> obesity risk", right: "Balanced, protein & fibre rich", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 3.4 · Activity 3.8, Activity 3.9 & FSSAI",
          text: "A balanced diet supplies all essential nutrients in right amounts plus roughage and water. Junk foods pack excess fat/sugar and few nutrients, risking obesity. FSSAI regulates food quality in India."
        },
        beats: [
          beat(
            "Do you and your grandparents need the same amount of nutrients? No! Nutrient amounts depend on age, gender, physical activity, health, and lifestyle. A balanced diet supplies all nutrients in the right quantities, plus roughage and water (Activity 3.8).",
            "Section three point four asks a smart question: do you and your grandparents need the exact same amount of nutrients? No—needs depend on age, gender, physical activity, and health. A balanced diet is one that gives all essential nutrients in the right quantities for your body, along with adequate roughage and water."
          ),
          beat(
            "In Activity 3.9, compare 100 g nutrition labels: potato wafers pack 536 kilocalories and 35.0 g fat, whereas roasted chana gives 355 kilocalories with just 6.26 g fat.",
            "In Activity three point nine, let us read food packet labels like a scientist. Per hundred grams, potato wafers pack five hundred thirty-six kilocalories and thirty-five grams of fat, while roasted chana has three hundred fifty-five kilocalories and only six point two six grams of fat."
          ),
          beat(
            "Look closer: roasted chana gives 18.64 g protein and 16.8 g dietary fibre—more than double the protein (7.0 g) and triple the fibre (4.8 g) of potato wafers!",
            "Check the protective and building nutrients too! Roasted chana gives eighteen point six four grams of protein and sixteen point eight grams of dietary fibre, compared to only seven grams of protein and four point eight grams of fibre in potato wafers."
          ),
          beat(
            "Potato wafers, candy bars, and fizzy drinks are junk foods—high in sugar/fat calories, low in protein, vitamins, minerals, and fibre—leading to obesity. Also know: fortification adds missing nutrients (like iodised salt), and FSSAI regulates food quality in India.",
            "Foods like potato wafers, candy bars, and carbonated drinks are junk foods: high in fat or sugar calories yet poor in protein, vitamins, minerals, and fibre. Eating them often can cause obesity and health troubles. Always check food labels, know that fortification improves foods like iodised salt, and remember FSSAI regulates food safety in India."
          )
        ],
        cues: [
          { b: 0, text: "Balanced diet fits age, activity & includes fibre + water" },
          { b: 1, text: "Wafers (536 kcal, 35g fat) vs Roasted Chana (6.26g fat)" },
          { b: 2, text: "Roasted chana delivers ~2.6x protein & ~3.5x fibre" },
          { b: 3, text: "Junk foods risk obesity; know fortification & FSSAI" }
        ]
      },
      {
        id: "sci-c6-ch3-l2-s5",
        section: "3.5",
        sectionTitle: "Millets: Nutrition-Rich Cereals",
        pill: "5. Millets: Nutri-Cereals",
        kind: "chalkboard",
        visual: {
          kind: "concept-map",
          center: "Indian Millets",
          items: [
            { label: "Native Grains", detail: "Jowar, bajra, ragi, sanwa", color: "yellow", beat: 0 },
            { label: "Climate Hardy", detail: "Grow in varied conditions", color: "green", beat: 1 },
            { label: "Nutri-Cereals", detail: "Vitamins, iron, Ca & fibre", color: "cyan", beat: 1 },
            { label: "Exam Trap", detail: "Millets = grains, Chana = pulse", color: "pink", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "Section 3.5 · Fig. 3.9 Sanwa (Barnyard Millet)",
          text: "Millets (jowar, bajra, ragi, sanwa) are small-grained native Indian crops grown easily across climates. Rich in vitamins, iron, calcium, and fibre, they are called nutri-cereals."
        },
        beats: [
          beat(
            "Jowar, bajra, ragi, and sanwa (barnyard millet, Fig. 3.9) are small-sized grains native to India. They have been part of traditional Indian meals—from ragi mudde to bajra roti—for centuries.",
            "Section three point five spotlights millets—small-sized native grains of India such as jowar, bajra, ragi, and sanwa, also called barnyard millet. For centuries, families across India have cooked them into bajra rotis, jowar bhakris, and ragi mudde."
          ),
          beat(
            "Why are millets called 'nutri-cereals'? Because they grow easily in diverse, even dry climates and pack generous vitamins, minerals like iron and calcium, and dietary fibres—helping complete a balanced diet.",
            "Why do nutritionists call millets nutri-cereals? First, farmers can cultivate them across varied and tough climates. Second, they are rich sources of vitamins, minerals like iron and calcium, and dietary fibres that support a balanced diet."
          ),
          beat(
            "Textbook Exercise Trap: 'Odd one out: Jowar, Bajra, Ragi, Chana.' Answer: Chana! Jowar, bajra, and ragi are millets (grains), whereas chana (gram) is a protein-rich pulse.",
            "Watch out for question one in the textbook exercises: pick the odd one out among jowar, bajra, ragi, and chana. The odd one out is chana, because jowar, bajra, and ragi are millets, whereas chana is a pulse rich in protein."
          )
        ],
        cues: [
          { b: 0, text: "Jowar, bajra, ragi, sanwa: native Indian millets" },
          { b: 1, text: "Hardy crops rich in vitamins, iron, calcium & fibre" },
          { b: 2, text: "Exam trap: Chana is a pulse, not a millet" }
        ]
      },
      {
        id: "sci-c6-ch3-l2-s6",
        section: "3.6",
        sectionTitle: "Food Miles: From Farm to Our Plate",
        pill: "6. Food Miles & Mindful Eating",
        kind: "chalkboard",
        visual: {
          kind: "flow-diagram",
          title: "Story of a Chapati: Farm to Plate (Fig. 3.10)",
          items: [
            { label: "1. Farm & Harvest", detail: "Farmer grows wheat, threshes & winnows", beat: 1 },
            { label: "2. Store, Grind & Move", detail: "Grain stored, milled to atta, trucked to shop", beat: 2 },
            { label: "3. Local & Zero Waste", detail: "Cut food miles; honour farmers' effort", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "Section 3.6 · Fig. 3.10 & Food Miles",
          text: "Food miles measure the total distance food travels from producer (farm) to consumer (plate). Eating local, plant-based food and never wasting food helps health, farmers, and the planet."
        },
        beats: [
          beat(
            "Food miles mean the entire distance food travels from the farm (producer) to our plate (consumer). Even one simple chapati goes through a long journey involving many hardworking hands.",
            "Our final section, three point six, introduces a powerful idea: food miles—the entire distance an item of food travels from the farm where it is produced to the plate where we eat it."
          ),
          beat(
            "Trace Fig. 3.10—the story of a chapati: first, a farmer sows seeds, irrigates, harvests wheat, and separates grain by threshing and winnowing.",
            "Follow Figure three point ten, the story of a chapati. Step one happens on the farm: a farmer sows wheat, tends the crop, harvests it, and separates the grains through threshing and winnowing."
          ),
          beat(
            "Next, grains are stored safely, ground into flour (atta) and packed at a mill, transported to retail shops, bought by our family, and finally cooked into warm chapatis on our plate.",
            "Step two is storage, processing, and transport: the wheat is stored in godowns, ground into atta and packed, carried by trucks to retail shops, and finally brought home and cooked into chapatis."
          ),
          beat(
            "Mindful eating takeaway: Preferring locally grown, seasonal, plant-based foods lowers food miles—saving fuel, cutting pollution, supporting local farmers, and keeping food fresh. And never waste food on your plate!",
            "So what does mindful eating mean at the end of the day? Choose balanced, locally grown, and mostly plant-based foods to shrink food miles, support local farmers, and protect our planet—and never waste a single bite, respecting everyone who brought that meal to your plate."
          )
        ],
        cues: [
          { b: 0, text: "Food miles = distance from farm (producer) to plate (consumer)" },
          { b: 1, text: "Stage 1: Growing wheat, harvesting, threshing & winnowing" },
          { b: 2, text: "Stage 2: Storage, milling into atta, packing & transport" },
          { b: 3, text: "Choose local foods & avoid food waste to protect planet" }
        ]
      }
    ]
  }
};
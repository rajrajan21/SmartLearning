import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SST_CH4 = {
  id: "cbse-6-social-science-timeline-and-sources-of-history",
  chapter: "timeline-and-sources-of-history",
  title: "Timeline and Sources of History",
  textbookRef: "NCERT Class 6 Exploring Society: India and Beyond · Ch. 4 Timeline and Sources of History",
  levels: {
    "1": [
      {
        id: "sst-ch4-l1-s1",
        section: "4.1",
        sectionTitle: "How Do We Learn About the Past?",
        pill: "1. Studying the Past",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Four Experts Who Uncover the Past",
          center: "Studying the Past",
          items: [
            "Geologists: Study rocks, soil, mountains, rivers & oceans",
            "Palaeontologists: Study fossils of ancient plants & animals",
            "Anthropologists: Study human societies & cultures over time",
            "Archaeologists: Dig up tools, pots, beads, bones & ruins"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Sec. 4.1 (p. 59–61)",
          text: "History is the study of the human past—an 'unending dialogue between the present and the past' (E.H. Carr). Geologists, palaeontologists, anthropologists and archaeologists uncover clues beneath Earth's surface."
        },
        beats: [
          beat(
            "History is the study of the human past. Historian E.H. Carr called it an unending dialogue between the present and the past—we understand today's society in the light of yesterday's.",
            "History is the study of the human past. Historian E H Carr called it an unending dialogue between the present and the past, because we understand today's society in the light of yesterday's."
          ),
          beat(
            "Earth is roughly 4.54 billion years old, yet modern humans (Homo sapiens) appeared only about 300,000 years ago—a tiny, recent fraction of Earth's story.",
            "Earth is roughly four point five four billion years old, yet modern humans, Homo sapiens, appeared only about three hundred thousand years ago, a tiny recent fraction of Earth's story."
          ),
          beat(
            "Two earth-focused specialists investigate deep time: geologists study physical features like soil, stones, hills and oceans, while palaeontologists examine fossils—preserved impressions or remains of ancient plants, animals and humans.",
            "Two earth-focused specialists investigate deep time: geologists study physical features like soil, stones, hills and oceans, while palaeontologists examine fossils, which are preserved impressions or remains of ancient plants, animals and humans."
          ),
          beat(
            "Two human-focused specialists reconstruct human life: anthropologists study human cultures from earliest times to today, while archaeologists excavate physical remains like tools, pots, beads, figurines, burnt grains, bricks and bones.",
            "Two human-focused specialists reconstruct human life: anthropologists study human cultures from earliest times to today, while archaeologists excavate physical remains like tools, pots, beads, figurines, burnt grains, bricks and bones."
          )
        ],
        cues: [
          { b: 0, text: "History links today with yesterday (E.H. Carr's dialogue)" },
          { b: 1, text: "Earth (~4.54 billion yrs) vs Homo sapiens (~300,000 yrs)" },
          { b: 2, text: "Geologists (rocks & landforms) & Palaeontologists (fossils)" },
          { b: 3, text: "Anthropologists (cultures) & Archaeologists (excavations)" }
        ]
      },
      {
        id: "sst-ch4-l1-s2",
        section: "4.2",
        sectionTitle: "Measuring Time: Calendars & Eras",
        pill: "2. Calendars & Eras",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Calendars, Indian Panchanga & Time Units",
          leftHeader: "Solar & Global Calendar",
          rightHeader: "Indian Calendars & Time Units",
          pairs: [
            { left: "Gregorian: 365 days + leap year", right: "Panchanga: solar & lunar cycles" },
            { left: "Decade 10 yrs; Century 100 yrs", right: "Millennium: 1,000 years span" },
            { left: "Era: starts at a key milestone", right: "Vikrama (57 BCE) & Shaka (78 CE)" }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Sec. 4.2 (p. 61–65)",
          text: "Every culture developed calendars around days and years. Alongside the global Gregorian calendar, India uses the Panchanga and traditional eras such as Vikrama Samvat and Shaka Samvat, plus units like decades, centuries and millennia."
        },
        beats: [
          beat(
            "History measures time in days and years, and groups longer spans into a decade (10 years), a century (100 years) and a millennium (1,000 years). An era is a distinct count of years beginning from a major event or ruler's reign.",
            "History measures time in days and years, and groups longer spans into a decade of ten years, a century of one hundred years, and a millennium of one thousand years. An era is a distinct count of years beginning from a major event or ruler's reign."
          ),
          beat(
            "The Gregorian calendar—based on Earth's revolution around the Sun with leap years—is used worldwide today. Side by side, Hindu, Muslim, Jewish and Chinese calendars mark festivals and auspicious dates.",
            "The Gregorian calendar, based on Earth's revolution around the Sun with leap years, is used worldwide today. Side by side, Hindu, Muslim, Jewish and Chinese calendars mark festivals and auspicious dates."
          ),
          beat(
            "In India, a Panchanga is a traditional calendar and almanac tracking solar and lunar positions to predict eclipses, sunrise, sunset and festivals, alongside historic Indian eras like Vikrama Samvat (57 BCE) and Shaka Samvat (78 CE).",
            "In India, a Panchanga is a traditional calendar and almanac tracking solar and lunar positions to predict eclipses, sunrise, sunset and festivals, alongside historic Indian eras like Vikrama Samvat from fifty-seven B C E and Shaka Samvat from seventy-eight C E."
          )
        ],
        cues: [
          { b: 0, text: "Units: days, years, decade (10), century (100), millennium (1,000)" },
          { b: 1, text: "Gregorian calendar coexists with cultural & religious calendars" },
          { b: 2, text: "Panchanga tracks sun/moon; Vikrama & Shaka Samvat eras" }
        ]
      },
      {
        id: "sst-ch4-l1-s3",
        section: "4.2",
        sectionTitle: "Timelines, BCE/CE & No Year Zero",
        pill: "3. Timelines & BCE/CE",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Reading a Historical Timeline (No Year Zero)",
          marks: [
            { shape: "line", x1: 40, y1: 115, x2: 680, y2: 115, color: "white", beat: 0 },
            { shape: "line", x1: 350, y1: 60, x2: 350, y2: 170, color: "pink", beat: 1 },
            { shape: "circle", cx: 140, cy: 115, r: 8, color: "yellow", beat: 1 },
            { shape: "label", x: 140, y: 90, text: "560 BCE (Buddha)", color: "yellow", beat: 1 },
            { shape: "label", x: 245, y: 150, text: "<- BCE / BC (Backwards)", color: "yellow", beat: 1 },
            { shape: "circle", cx: 560, cy: 115, r: 8, color: "cyan", beat: 2 },
            { shape: "label", x: 560, y: 90, text: "2024 CE", color: "cyan", beat: 2 },
            { shape: "label", x: 465, y: 150, text: "CE / AD (Forwards) ->", color: "cyan", beat: 2 },
            { shape: "rect", x: 265, y: 40, w: 170, h: 28, color: "green", beat: 3 },
            { shape: "label", x: 350, y: 58, text: "1 BCE -> 1 CE (NO Year 0)", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Sec. 4.2 (p. 62–64)",
          text: "A timeline orders events chronologically. Years before Jesus's conventional birth are counted backwards as BCE (formerly BC), and years after are counted forwards as CE (formerly AD)—with no Year Zero in between."
        },
        beats: [
          beat(
            "A timeline is a line showing events in the chronological order they occurred, from earlier on the left to later on the right. It helps us compare when different civilisations and events happened.",
            "A timeline is a line showing events in the chronological order they occurred, from earlier on the left to later on the right. It helps us compare when different civilisations and events happened."
          ),
          beat(
            "Years before the conventional birth year of Jesus Christ are counted backwards and labelled BCE (Before Common Era), formerly called BC (Before Christ). Thus 560 BCE (birth of the Buddha) is earlier than 250 BCE.",
            "Years before the conventional birth year of Jesus Christ are counted backwards and labelled B C E, Before Common Era, formerly called B C, Before Christ. Thus five hundred sixty B C E, birth of the Buddha, is earlier than two hundred fifty B C E."
          ),
          beat(
            "Years from that starting point onward are counted forwards as CE (Common Era), formerly called AD (Anno Domini, Latin for 'in the year of the Lord').",
            "Years from that starting point onward are counted forwards as C E, Common Era, formerly called A D, Anno Domini, Latin for in the year of the Lord."
          ),
          beat(
            "Crucially, the Gregorian calendar has no Year Zero: 1 CE follows immediately after 1 BCE. So from 2 BCE to 2 CE, only 3 years pass (2 + 2 - 1 = 3).",
            "Crucially, the Gregorian calendar has no Year Zero: one C E follows immediately after one B C E. So from two B C E to two C E, only three years pass, because two plus two minus one equals three."
          )
        ],
        cues: [
          { b: 0, text: "Timelines arrange dates & events in chronological order" },
          { b: 1, text: "BCE / BC counts backwards before the starting point" },
          { b: 2, text: "CE / AD counts forwards from the starting point" },
          { b: 3, text: "No Year Zero: 1 BCE jumps straight to 1 CE" }
        ]
      },
      {
        id: "sst-ch4-l1-s4",
        section: "4.3",
        sectionTitle: "Sources of History: Clues in Stone & Ground",
        pill: "4. Archaeological Sources",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Archaeological Sources & Material Clues",
          center: "Material Clues",
          items: [
            "Excavations: Tools, pottery, toys, beads, grains & burials",
            "Monuments & Mounds: Temples, forts, houses & buried ruins",
            "Inscriptions (Epigraphy): Writings on stone & copper plates",
            "Coins (Numismatics) & Manuscripts: Rulers, trade & texts"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Sec. 4.3 (p. 66–68)",
          text: "A source of history is any place, person, text or object giving information about the past. Museums preserve statues, coins and ornaments, while archaeologists uncover mounds, excavations, inscriptions and manuscripts."
        },
        beats: [
          beat(
            "Historians assemble the past like a jigsaw puzzle—though some pieces remain missing forever. Any place, person, text or object that reveals information about a past event or period is called a source of history.",
            "Historians assemble the past like a jigsaw puzzle, though some pieces remain missing forever. Any place, person, text or object that reveals information about a past event or period is called a source of history."
          ),
          beat(
            "Archaeological sources come from the ground and old structures: monuments, ancient mounds, habitations and burials, plus excavated objects such as stone tools, weapons, pottery, toys, figurines, beads and burnt plant or animal remains.",
            "Archaeological sources come from the ground and old structures: monuments, ancient mounds, habitations and burials, plus excavated objects such as stone tools, weapons, pottery, toys, figurines, beads and burnt plant or animal remains."
          ),
          beat(
            "Inscriptions—messages engraved on hard surfaces like stone pillars or copper plates and studied by epigraphists (epigraphy)—along with ancient coins (studied in numismatics) and old handwritten manuscripts preserved in museums reveal rulers, dates, languages and trade.",
            "Inscriptions, which are messages engraved on hard surfaces like stone pillars or copper plates and studied by epigraphists in epigraphy, along with ancient coins studied in numismatics and old handwritten manuscripts preserved in museums reveal rulers, dates, languages and trade."
          )
        ],
        cues: [
          { b: 0, text: "Sources act like puzzle pieces (some still missing)" },
          { b: 1, text: "Excavations, monuments, mounds, pottery, tools & burials" },
          { b: 2, text: "Inscriptions (epigraphy), coins (numismatics) & manuscripts" }
        ]
      },
      {
        id: "sst-ch4-l1-s5",
        section: "4.3",
        sectionTitle: "Literary, Oral & Artistic Sources",
        pill: "5. Texts, Oral & Art",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "Piecing Together Written, Oral & Artistic Clues",
          items: [
            "1. Literary: Vedas, Itihasas, plays, science & foreign accounts",
            "2. Oral & Artistic: Folklore, genealogies, cave art & sculptures",
            "3. Verify: Cross-check sources with science, diaries & archives"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Sec. 4.3 (p. 67–69)",
          text: "Historians combine Indian literature and foreign travelogues with oral traditions, artistic sculptures and paintings, and even modern scientific studies and family records to verify what actually happened."
        },
        beats: [
          beat(
            "Alongside physical artefacts, historians rely on written records, spoken traditions, visual art and scientific analysis to hear multiple voices from the past.",
            "Alongside physical artefacts, historians rely on written records, spoken traditions, visual art and scientific analysis to hear multiple voices from the past."
          ),
          beat(
            "Step one: literary sources span Indian texts—the Vedas and Itihasas, poems, plays, story collections, historical chronicles and scientific treatises—as well as foreign accounts and travelogues written by visiting travellers.",
            "Step one: literary sources span Indian texts, including the Vedas and Itihasas, poems, plays, story collections, historical chronicles and scientific treatises, as well as foreign accounts and travelogues written by visiting travellers."
          ),
          beat(
            "Step two: oral sources pass down genealogical records, folk songs and folklore across generations, while artistic sources—cave paintings, panels and sculptures—show clothing, beliefs and daily scenes visually.",
            "Step two: oral sources pass down genealogical records, folk songs and folklore across generations, while artistic sources like cave paintings, panels and sculptures show clothing, beliefs and daily scenes visually."
          ),
          beat(
            "Step three: for recent centuries, newspapers, photographs, diaries and electronic media join scientific genetics and climate tests. Historians compare every source to confirm facts or resolve contradictions.",
            "Step three: for recent centuries, newspapers, photographs, diaries and electronic media join scientific genetics and climate tests. Historians compare every source to confirm facts or resolve contradictions."
          )
        ],
        cues: [
          { b: 0, text: "Multiple source families give a fuller historical picture" },
          { b: 1, text: "Step 1: Vedas, Itihasas, plays, science texts & travelogues" },
          { b: 2, text: "Step 2: Folklore, genealogies, paintings & sculptures" },
          { b: 3, text: "Step 3: Cross-check with science, diaries & newspapers" }
        ]
      },
      {
        id: "sst-ch4-l1-s6",
        section: "4.4",
        sectionTitle: "Early Humans, Ice Age & First Farmers",
        pill: "6. Early Human History",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "From Hunter-Gatherers to Settled Villages",
          items: [
            "1. Hunter-Gatherers: Fire, stone tools, shell beads & cave art",
            "2. Ice Age (100k–12k yrs ago): Freezing cold, then warming melt",
            "3. Farming & Settlements: Cereals, cattle/goats, rivers & pottery"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Sec. 4.4 (p. 69–72)",
          text: "Early Homo sapiens lived in bands as hunter-gatherers using fire and stone tools. When the last Ice Age ended around 12,000 years ago, warmer climates enabled cereal cultivation, animal domestication and river-valley villages."
        },
        beats: [
          beat(
            "Modern humans (Homo sapiens) walked the Earth for roughly 300,000 years, facing harsh climates and wild animals while learning to cooperate in small mobile bands.",
            "Modern humans, Homo sapiens, walked the Earth for roughly three hundred thousand years, facing harsh climates and wild animals while learning to cooperate in small mobile bands."
          ),
          beat(
            "Step one: early humans were hunter-gatherers who hunted animals and gathered edible plants and fruits. They sheltered in caves, made stone tools and axes, used fire, wore ornaments of stone, shells and teeth, and painted rock art from ~40,000 BCE.",
            "Step one: early humans were hunter-gatherers who hunted animals and gathered edible plants and fruits. They sheltered in caves, made stone tools and axes, used fire, wore ornaments of stone, shells and teeth, and painted rock art from about forty thousand B C E."
          ),
          beat(
            "Step two: during the last Ice Age—lasting from over 100,000 years ago until about 12,000 years ago—huge sheets of ice covered much of Earth; when the climate later warmed, melting ice fed rivers and oceans.",
            "Step two: during the last Ice Age, lasting from over one hundred thousand years ago until about twelve thousand years ago, huge sheets of ice covered much of Earth; when the climate later warmed, melting ice fed rivers and oceans."
          ),
          beat(
            "Step three: improved conditions from around 10,000 BCE let groups settle near fertile river valleys, cultivate cereals and grains, domesticate cattle and goats, craft clay pottery and form lasting villages.",
            "Step three: improved conditions from around ten thousand B C E let groups settle near fertile river valleys, cultivate cereals and grains, domesticate cattle and goats, craft clay pottery and form lasting villages."
          )
        ],
        cues: [
          { b: 0, text: "Homo sapiens cooperated for ~300,000 years to survive" },
          { b: 1, text: "Step 1: Hunter-gatherers, fire, stone tools & rock art" },
          { b: 2, text: "Step 2: Last Ice Age (~100,000–12,000 yrs ago) & warming" },
          { b: 3, text: "Step 3: Settled farming, cattle/goats, river villages & pottery" }
        ]
      }
    ],
    "2": [
      {
        id: "sst-ch4-l2-s1",
        section: "4.1",
        sectionTitle: "Deep Time: Earth's Scale & Fossils",
        pill: "1. Deep Time & Fossils",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Humans in the Vast Scale of Earth History",
          marks: [
            { shape: "line", x1: 45, y1: 120, x2: 675, y2: 120, color: "white", beat: 0 },
            { shape: "circle", cx: 75, cy: 120, r: 9, color: "pink", beat: 0 },
            { shape: "label", x: 95, y: 88, text: "Earth: 4.54 Bn yrs", color: "pink", beat: 0 },
            { shape: "circle", cx: 260, cy: 120, r: 8, color: "green", beat: 1 },
            { shape: "label", x: 260, y: 152, text: "Fish / Dinosaurs (Mn yrs)", color: "green", beat: 1 },
            { shape: "circle", cx: 470, cy: 120, r: 7, color: "yellow", beat: 2 },
            { shape: "label", x: 470, y: 88, text: "Fire ~1 Mn | Humans 300k", color: "yellow", beat: 2 },
            { shape: "circle", cx: 635, cy: 120, r: 7, color: "cyan", beat: 3 },
            { shape: "label", x: 615, y: 152, text: "Writing ~6,500 yrs", color: "cyan", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Fig. 4.1 & 4.2 (p. 60–61)",
          text: "Earth's 4.54-billion-year history spans first cells, atmospheric oxygen, fish, dinosaurs, mammals, primates, fire (~1 million years ago), Homo sapiens (~300,000 years ago) and writing (~6,500 years ago)."
        },
        beats: [
          beat(
            "Fig. 4.1 puts human history in perspective: Earth formed 4.54 billion years ago, followed billions of years later by first cells, atmospheric oxygen (~2.33 billion years ago) and early marine life.",
            "Figure four point one puts human history in perspective: Earth formed four point five four billion years ago, followed billions of years later by first cells, atmospheric oxygen about two point three three billion years ago, and early marine life."
          ),
          beat(
            "Hundreds of millions of years ago came fish, amphibians, insects, reptiles, dinosaurs, birds, mammals and flowering plants—studied by geologists through rock layers and palaeontologists through fossils.",
            "Hundreds of millions of years ago came fish, amphibians, insects, reptiles, dinosaurs, birds, mammals and flowering plants, studied by geologists through rock layers and palaeontologists through fossils."
          ),
          beat(
            "Primates appeared roughly 10 million years ago, controlled fire around 1 million years ago, and Homo sapiens emerged about 300,000 years ago—studied by anthropologists and archaeologists.",
            "Primates appeared roughly ten million years ago, controlled fire around one million years ago, and Homo sapiens emerged about three hundred thousand years ago, studied by anthropologists and archaeologists."
          ),
          beat(
            "Writing itself was invented only around 6,500 years ago! Everything before writing must be reconstructed entirely from fossils, rocks, tools, bones and artwork rather than written texts.",
            "Writing itself was invented only around six thousand five hundred years ago! Everything before writing must be reconstructed entirely from fossils, rocks, tools, bones and artwork rather than written texts."
          )
        ],
        cues: [
          { b: 0, text: "Earth (4.54 Bn yrs) & early oxygen/cells predated life on land" },
          { b: 1, text: "Fossils & strata record fish, dinosaurs, birds & mammals" },
          { b: 2, text: "Fire (~1 Mn yrs ago) & Homo sapiens (~300,000 yrs ago)" },
          { b: 3, text: "Writing (~6,500 yrs ago) marks a very late milestone" }
        ]
      },
      {
        id: "sst-ch4-l2-s2",
        section: "4.2",
        sectionTitle: "Calculating Centuries, Millennia & Dates",
        pill: "2. Date & Century Math",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Solving BCE/CE & Century Problems",
          leftHeader: "Timeline & Century Rules",
          rightHeader: "Worked Examples",
          pairs: [
            { left: "No Year Zero: 1 BCE -> 1 CE", right: "2 BCE to 2 CE = 2+2-1 = 3 yrs" },
            { left: "Buddha (560 BCE) to 2024 CE", right: "560 + 2024 - 1 = 2,583 years" },
            { left: "21st century CE: 2001 to 2100", right: "3rd mill. BCE: 3000 to 2001 BCE" }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Sec. 4.2 (p. 63–65)",
          text: "Because 1 CE follows 1 BCE directly without a Year Zero, calculate spans across BCE and CE by adding both numbers and subtracting 1. Centuries CE run from years ending in 01 to 00 (e.g., 21st century: 2001–2100)."
        },
        beats: [
          beat(
            "Why does counting across BCE and CE trip students up? Because the Gregorian calendar skips Year Zero! Counting 2 BCE, 1 BCE, 1 CE, 2 CE gives only 3 steps between 2 BCE and 2 CE: add 2 + 2 and subtract 1.",
            "Why does counting across B C E and C E trip students up? Because the Gregorian calendar skips Year Zero! Counting two B C E, one B C E, one C E, two C E gives only three steps between two B C E and two C E: add two plus two and subtract one."
          ),
          beat(
            "Apply the same add-and-subtract-one rule to larger dates: the Buddha was born around 560 BCE, so up to 2024 CE is 560 + 2024 - 1 = 2,583 years ago.",
            "Apply the same add-and-subtract-one rule to larger dates: the Buddha was born around five hundred sixty B C E, so up to twenty twenty-four C E is five hundred sixty plus twenty twenty-four minus one, which equals two thousand five hundred eighty-three years ago."
          ),
          beat(
            "Centuries and millennia follow strict boundaries too: the 21st century CE runs from 2001 to 2100 CE (and 20th century CE from 1901 to 2000 CE), while backwards in BCE the 3rd millennium BCE spans 3000 BCE down to 2001 BCE.",
            "Centuries and millennia follow strict boundaries too: the twenty-first century C E runs from two thousand one to twenty-one hundred C E, and the twentieth century C E from nineteen hundred one to two thousand C E, while backwards in B C E the third millennium B C E spans three thousand B C E down to two thousand one B C E."
          )
        ],
        cues: [
          { b: 0, text: "No Year Zero rule: add BCE + CE dates, then subtract 1" },
          { b: 1, text: "Buddha example: 560 + 2024 - 1 = 2,583 years" },
          { b: 2, text: "Centuries & millennia run from ..01 to ..00 (forward & backward)" }
        ]
      },
      {
        id: "sst-ch4-l2-s3",
        section: "4.2",
        sectionTitle: "From Global Timelines to Indian Eras",
        pill: "3. Global & Indian Eras",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "Reading Compressed Timelines & Multiple Calendars",
          items: [
            "1. Dotted Skips: Compressing 300,000 BCE so timelines fit pages",
            "2. Milestones: 40k BCE art, 4000 BCE cities, 2000 BCE Indus",
            "3. Indian Eras: Panchanga, Vikrama (57 BCE) & Shaka (78 CE)"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Fig. 4.3 & Sec. 4.2 (p. 62–65)",
          text: "Fig. 4.3 uses dotted skipped sections because an even-scale timeline from 300,000 BCE would be nearly 3 metres long! Alongside CE/BCE, India's Panchanga and Vikrama and Shaka eras preserve astronomical timekeeping."
        },
        beats: [
          beat(
            "Timelines covering hundreds of thousands of years cannot stay strictly to scale on two textbook pages—otherwise Fig. 4.3 would stretch nearly 3 metres wide!",
            "Timelines covering hundreds of thousands of years cannot stay strictly to scale on two textbook pages, otherwise Figure four point three would stretch nearly three metres wide!"
          ),
          beat(
            "Step one: textbooks insert dotted skipped portions across huge quiet stretches—for instance between 300,000 BCE (Homo sapiens) and 40,000 BCE (first rock art), and down to the Ice Age.",
            "Step one: textbooks insert dotted skipped portions across huge quiet stretches, for instance between three hundred thousand B C E for Homo sapiens and forty thousand B C E for first rock art, and down to the Ice Age."
          ),
          beat(
            "Step two: later dense milestones stand closer together—6000 BCE pottery and copper metallurgy in India, 4000 BCE Mesopotamian cities, 2000 BCE Indus-Sarasvati civilisation, ~560 BCE the Buddha, Ashoka, and 1 CE.",
            "Step two: later dense milestones stand closer together: six thousand B C E pottery and copper metallurgy in India, four thousand B C E Mesopotamian cities, two thousand B C E Indus-Sarasvati civilisation, around five hundred sixty B C E the Buddha, Ashoka, and one C E."
          ),
          beat(
            "Step three: historians convert across systems like India's solar-lunar Panchanga, Vikrama Samvat (starting 57 BCE) and Shaka Samvat (starting 78 CE, adopted as India's official national calendar alongside the Gregorian calendar).",
            "Step three: historians convert across systems like India's solar-lunar Panchanga, Vikrama Samvat starting in fifty-seven B C E, and Shaka Samvat starting in seventy-eight C E, adopted as India's official national calendar alongside the Gregorian calendar."
          )
        ],
        cues: [
          { b: 0, text: "A 300,000-year even-scale timeline would need ~3 metres" },
          { b: 1, text: "Step 1: Dotted skips compress vast prehistoric intervals" },
          { b: 2, text: "Step 2: 6000 BCE pottery -> 4000 BCE cities -> 2000 BCE Indus" },
          { b: 3, text: "Step 3: Panchanga, Vikrama (57 BCE) & Shaka (78 CE) eras" }
        ]
      },
      {
        id: "sst-ch4-l2-s4",
        section: "4.3",
        sectionTitle: "Epigraphy, Numismatics & Jigsaw Logic",
        pill: "4. Epigraphy & Coins",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "How Historians Cross-Check Sources",
          leftHeader: "Material & Written Sources",
          rightHeader: "What Historians Learn",
          pairs: [
            { left: "Epigraphy: stone & copper texts", right: "Royal orders, laws & donations" },
            { left: "Numismatics: ancient coins", right: "Rulers, dates, metals & trade" },
            { left: "Manuscripts & foreign accounts", right: "Ideas, travel & cross-checking" }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Sec. 4.3 (p. 66–69)",
          text: "No single source tells the whole truth. Historians compare epigraphy, numismatics, excavations, manuscripts, travelogues and oral folklore—resolving contradictions just like fitting jigsaw pieces."
        },
        beats: [
          beat(
            "Each source reveals a different facet of the past. Epigraphy—the study of inscriptions carved on stone pillars, temple walls and copper plates—preserves durable records of royal proclamations, land grants and laws.",
            "Each source reveals a different facet of the past. Epigraphy, the study of inscriptions carved on stone pillars, temple walls and copper plates, preserves durable records of royal proclamations, land grants and laws."
          ),
          beat(
            "Numismatics—the study of coins—reveals kings' names, scripts, dates, art styles and the metals circulating along trade routes, while manuscripts on birch bark or palm leaf preserve literature, science and chronicles.",
            "Numismatics, the study of coins, reveals kings' names, scripts, dates, art styles and the metals circulating along trade routes, while manuscripts on birch bark or palm leaf preserve literature, science and chronicles."
          ),
          beat(
            "Because a royal inscription might boast and a foreign travelogue might misunderstand local customs, historians cross-check texts against excavated artefacts, folklore and scientific dating to verify what actually happened.",
            "Because a royal inscription might boast and a foreign travelogue might misunderstand local customs, historians cross-check texts against excavated artefacts, folklore and scientific dating to verify what actually happened."
          )
        ],
        cues: [
          { b: 0, text: "Epigraphy reads durable stone & copper-plate inscriptions" },
          { b: 1, text: "Numismatics & manuscripts track trade, rulers & knowledge" },
          { b: 2, text: "Cross-checking resolves bias & fits puzzle pieces together" }
        ]
      },
      {
        id: "sst-ch4-l2-s5",
        section: "4.4",
        sectionTitle: "Survival & Art in the Ice Age",
        pill: "5. Ice Age & Rock Art",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Early Human Bands & Ice Age Adaptation",
          marks: [
            { shape: "polygon", points: [[45, 175], [120, 65], [195, 175]], color: "cyan", beat: 0 },
            { shape: "label", x: 120, y: 48, text: "Ice Age (~100k–12k yrs)", color: "cyan", beat: 0 },
            { shape: "circle", cx: 300, cy: 115, r: 38, color: "yellow", beat: 1 },
            { shape: "label", x: 300, y: 119, text: "Caves & Fire", color: "yellow", beat: 1 },
            { shape: "rect", x: 390, y: 72, w: 135, h: 85, color: "pink", beat: 2 },
            { shape: "label", x: 458, y: 108, text: "Rock Art", color: "white", beat: 2 },
            { shape: "label", x: 458, y: 128, text: "(~40,000 BCE)", color: "pink", beat: 2 },
            { shape: "circle", cx: 615, cy: 115, r: 45, color: "green", beat: 3 },
            { shape: "label", x: 615, y: 112, text: "Tools, Shells", color: "green", beat: 3 },
            { shape: "label", x: 615, y: 130, text: "& Bands", color: "green", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Sec. 4.4 (p. 69–71)",
          text: "Facing the freezing Ice Age (~100,000 to ~12,000 years ago), early hunter-gatherer bands cooperated closely, crafted stone axes and blades, wore shell and tooth ornaments, and painted animals and human scenes on cave walls."
        },
        beats: [
          beat(
            "During the last Ice Age—from over 100,000 years ago until roughly 12,000 years ago—freezing temperatures locked vast amounts of water in ice sheets across continents, making food and shelter hard to secure.",
            "During the last Ice Age, from over one hundred thousand years ago until roughly twelve thousand years ago, freezing temperatures locked vast amounts of water in ice sheets across continents, making food and shelter hard to secure."
          ),
          beat(
            "Early hunter-gatherers survived in small bands or groups, sharing caves and temporary camps, using fire for warmth, cooking and protection, and developing language to coordinate hunts.",
            "Early hunter-gatherers survived in small bands or groups, sharing caves and temporary camps, using fire for warmth, cooking and protection, and developing language to coordinate hunts."
          ),
          beat(
            "Around 40,000 BCE onward, early humans created rock paintings inside caves—like world-famous rock shelters depicting animals, hunting and life—offering precious visual clues into their beliefs and daily struggles.",
            "Around forty thousand B C E onward, early humans created rock paintings inside caves, like world-famous rock shelters depicting animals, hunting and life, offering precious visual clues into their beliefs and daily struggles."
          ),
          beat(
            "Archaeologists also find improved stone axes, blades and arrowheads alongside simple ornaments carved from stones, sea shells and animal teeth—showing craftsmanship and personal expression even in harsh times.",
            "Archaeologists also find improved stone axes, blades and arrowheads alongside simple ornaments carved from stones, sea shells and animal teeth, showing craftsmanship and personal expression even in harsh times."
          )
        ],
        cues: [
          { b: 0, text: "Ice Age (~100,000–12,000 yrs ago) reshaped landscapes & survival" },
          { b: 1, text: "Bands used caves, fire & language to survive together" },
          { b: 2, text: "Cave rock art (~40,000 BCE) captures early beliefs & hunts" },
          { b: 3, text: "Stone blades, axes & shell/tooth ornaments show early skill" }
        ]
      },
      {
        id: "sst-ch4-l2-s6",
        section: "4.4",
        sectionTitle: "Post-Ice Age Revolution & Complex Society",
        pill: "6. Farming & Villages",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "How Warming Triggered Farming & Early Villages",
          center: "Settled Life",
          items: [
            "River Valleys: Melting ice created fertile soil for cereals & grains",
            "Domestication: Cattle, goats & sheep provided steady food & milk",
            "New Tech: Clay pottery (~6000 BCE) & early copper metallurgy",
            "Society: Hamlets -> villages, shared land, chieftains & exchange"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 4 · Sec. 4.4 (p. 71–73)",
          text: "As Earth warmed after ~12,000 years ago, settlements rose near rivers. Farming cereals, herding cattle and goats, pottery and copper working transformed small hamlets into thriving villages with leaders and trade networks."
        },
        beats: [
          beat(
            "Once the Ice Age ended around 12,000 years ago, melting ice swelled rivers and enriched river valleys with moist, fertile soil—encouraging bands to stay in one place near reliable water.",
            "Once the Ice Age ended around twelve thousand years ago, melting ice swelled rivers and enriched river valleys with moist, fertile soil, encouraging bands to stay in one place near reliable water."
          ),
          beat(
            "From about 10,000 BCE onward, people cultivated cereals and grains and domesticated animals such as cattle and goats. With steadier harvests and milk or meat, populations grew quickly.",
            "From about ten thousand B C E onward, people cultivated cereals and grains and domesticated animals such as cattle and goats. With steadier harvests and milk or meat, populations grew quickly."
          ),
          beat(
            "Settled life spurred new technologies: in the Indian Subcontinent from around 6000 BCE onward, communities perfected clay pottery for storing grain and water and began copper metallurgy to shape stronger tools.",
            "Settled life spurred new technologies: in the Indian Subcontinent from around six thousand B C E onward, communities perfected clay pottery for storing grain and water and began copper metallurgy to shape stronger tools."
          ),
          beat(
            "Early farming hamlets had no rigid individual land ownership—members worked collectively for group welfare under leaders or chieftains—and gradually grew into interconnected villages trading food, pots and ornaments, paving the way for the first cities.",
            "Early farming hamlets had no rigid individual land ownership; members worked collectively for group welfare under leaders or chieftains, and gradually grew into interconnected villages trading food, pots and ornaments, paving the way for the first cities."
          )
        ],
        cues: [
          { b: 0, text: "Post-Ice Age warming (~12,000 yrs ago) opened river valleys" },
          { b: 1, text: "Cereal crops & domesticated cattle/goats (~10,000 BCE)" },
          { b: 2, text: "Pottery & early copper tools in India (~6000 BCE onward)" },
          { b: 3, text: "Collective hamlets grew into villages with chieftains & trade" }
        ]
      }
    ]
  }
};
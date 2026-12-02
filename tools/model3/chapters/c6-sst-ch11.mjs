import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SST_CH11 = {
  id: "cbse-6-social-science-grassroots-democracy-part-2-local-government-in-rural-areas",
  chapter: "grassroots-democracy-part-2-local-government-in-rural-areas",
  title: "Grassroots Democracy - Part 2: Local Government in Rural Areas",
  textbookRef: "NCERT Class 6 Exploring Society: India and Beyond · Ch. 11 Grassroots Democracy - Part 2: Local Government in Rural Areas",
  levels: {
    "1": [
      {
        id: "ch11-l1-1",
        section: "11.1",
        sectionTitle: "Why Villages Need Local Government",
        pill: "1. Village Needs",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Lakshmanpur Village & Local Needs",
          marks: [
            { shape: "polygon", points: [[25, 112], [95, 42], [165, 112]], color: "cyan", beat: 0 },
            { shape: "polygon", points: [[125, 112], [200, 38], [275, 112]], color: "cyan", beat: 0 },
            { shape: "label", x: 25, y: 26, text: "HIMALAYAN FOOTHILLS", color: "cyan", beat: 0 },
            { shape: "label", x: 315, y: 26, text: "LAKSHMANPUR (~700 PEOPLE)", color: "yellow", beat: 0 },
            { shape: "rect", x: 45, y: 125, w: 50, h: 35, color: "white", beat: 1 },
            { shape: "polygon", points: [[40, 125], [70, 105], [100, 125]], color: "pink", beat: 1 },
            { shape: "rect", x: 120, y: 125, w: 50, h: 35, color: "white", beat: 1 },
            { shape: "polygon", points: [[115, 125], [145, 105], [175, 125]], color: "pink", beat: 1 },
            { shape: "label", x: 30, y: 182, text: "200 Houses: Farmers & Livestock", color: "white", beat: 1 },
            { shape: "rect", x: 285, y: 55, w: 130, h: 55, color: "green", beat: 2 },
            { shape: "label", x: 298, y: 78, text: "Field Water", color: "green", beat: 2 },
            { shape: "label", x: 298, y: 98, text: "& Irrigation", color: "white", beat: 2 },
            { shape: "rect", x: 430, y: 55, w: 130, h: 55, color: "yellow", beat: 2 },
            { shape: "label", x: 443, y: 78, text: "Repair Rain-", color: "yellow", beat: 2 },
            { shape: "label", x: 443, y: 98, text: "Damaged Road", color: "white", beat: 2 },
            { shape: "rect", x: 575, y: 55, w: 125, h: 55, color: "cyan", beat: 3 },
            { shape: "label", x: 588, y: 78, text: "Maintain", color: "cyan", beat: 3 },
            { shape: "label", x: 588, y: 98, text: "Primary School", color: "white", beat: 3 },
            { shape: "line", x1: 285, y1: 142, x2: 700, y2: 142, color: "yellow", beat: 3 },
            { shape: "label", x: 305, y: 168, text: "Villagers govern locally via Panchayat!", color: "yellow", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 11 · Opening & Lakshmanpur",
          text: "Almost two-thirds of India's 1.4+ billion people live across ~600,000 villages. Mahatma Gandhi observed, 'The real India lives in its villages.' In Lakshmanpur, villagers solve local needs together through self-government."
        },
        beats: [
          beat("India has about 600,000 villages, 8,000 towns, and over 4,000 cities, with almost two-thirds of its 1.4 billion people living in rural areas. Welcome to Lakshmanpur in the Himalayan foothills!", "India has about six hundred thousand villages, with almost two-thirds of its one point four billion people living in rural areas. Let us visit Lakshmanpur in the Himalayan foothills."),
          beat("Lakshmanpur has 200 houses and about 700 people. Most villagers are farmers who rear cows or goats, while some have relatives in the armed forces or young people working in cities.", "Lakshmanpur has two hundred houses and about seven hundred people, mostly farmers rearing cows or goats, with some relatives in the armed forces or youth working in cities."),
          beat("Daily life brings urgent local needs: water for fields, or repairing the main village road damaged by heavy monsoon rains.", "Daily life brings local needs like water for the fields or repairing a main road damaged by heavy rains."),
          beat("The village must also maintain its primary school. Instead of waiting for distant state capitals, villagers take decisions and raise funds locally through their Panchayat.", "They also maintain their primary school. Rather than waiting on distant officials, villagers solve daily needs through local self-government.")
        ],
        cues: [
          { b: 0, text: "~600,000 villages · 2/3 rural India" },
          { b: 1, text: "Lakshmanpur: 200 houses, ~700 people" },
          { b: 2, text: "Local needs: irrigation & road repair" },
          { b: 3, text: "Self-government solves local issues" }
        ]
      },
      {
        id: "ch11-l1-2",
        section: "11.2",
        sectionTitle: "The Three-Tier Panchayati Raj System",
        pill: "2. Three Tiers",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "Panchayati Raj: Bottom-Up Three-Tier Pyramid",
          items: [
            "1. Gram Panchayat (Village)",
            "2. Panchayat Samiti (Block)",
            "3. Zila Parishad (District)"
          ]
        },
        textbookBox: {
          ref: "NCERT Fig. 11.1 · Panchayati Raj System",
          text: "Panchayati Raj (from 'Panchayat', meaning village council) works from the bottom up at three levels: village, block, and district. Together they handle agriculture, housing, roads, water, education, health care, social welfare, and culture."
        },
        beats: [
          beat("Every Indian village has a local self-government council called a Panchayat. Across India, the Panchayati Raj system works from the bottom up in a three-tier pyramid.", "Every Indian village has a local council called a Panchayat. The Panchayati Raj system works from the bottom up in a three-tier structure."),
          beat("Tier 1 at the base is the Gram Panchayat or Village Parishad, closest to rural families, managing village roads, water, sanitation, and local welfare.", "At the base is the Gram Panchayat at the village level, closest to rural families and handling everyday village needs."),
          beat("Tier 2 in the middle is the Panchayat Samiti, also called Block Panchayat or Mandal Parishad, linking groups of villages across a development block.", "In the middle is the Panchayat Samiti at the block level, coordinating groups of villages."),
          beat("Tier 3 at the top is the Zila Parishad or District Panchayat, overseeing district-wide plans for agriculture, housing, education, health care, and culture.", "At the top is the Zila Parishad at the district level, guiding development across the whole district.")
        ],
        cues: [
          { b: 0, text: "Panchayat = village council (bottom-up)" },
          { b: 1, text: "Village level: Gram Panchayat" },
          { b: 2, text: "Block level: Panchayat Samiti / Mandal" },
          { b: 3, text: "District level: Zila Parishad" }
        ]
      },
      {
        id: "ch11-l1-3",
        section: "11.3",
        sectionTitle: "Gram Sabha, Gram Panchayat & Village Officials",
        pill: "3. Gram Sabha",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Inside Village Governance",
          center: "Gram Panchayat",
          items: [
            "Gram Sabha (Adult Voters)",
            "Sarpanch / Pradhan (Head)",
            "Ward Panchs (Elected)",
            "Panchayat Secretary",
            "Patwari (Land & Maps)"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 11 · Gram Panchayat & Officials",
          text: "The Gram Sabha is the assembly of all enrolled adult voters in a village who discuss local matters and directly elect the Gram Panchayat. A Panchayat Secretary handles meetings and records, while a Patwari maintains land records and old maps."
        },
        beats: [
          beat("At the heart of village democracy is the Gram Panchayat, elected by the villagers themselves to run daily affairs.", "At the heart of village democracy is the Gram Panchayat, elected directly by the people."),
          beat("Who elects it? The Gram Sabha! Every adult enrolled as a voter in the village or neighbouring villages is a member—men and women meet here to discuss issues and take decisions directly.", "The Gram Sabha includes all adult voters in the village. Women and men meet directly in the Gram Sabha to discuss problems and elect their council."),
          beat("Each Gram Panchayat elects a president or head called the Sarpanch or Pradhan, alongside Ward Panchs representing different village wards. Today, more and more women serve as Sarpanchs!", "The Gram Panchayat elects a head called the Sarpanch or Pradhan, working with Ward Panchs. Today, many women lead villages as Sarpanchs."),
          beat("To run smoothly, the Gram Panchayat is assisted by a Panchayat Secretary who calls meetings, keeps minutes, and maintains official records.", "A Panchayat Secretary assists the council by calling meetings and keeping official records."),
          beat("In many parts of India, an officer called the Patwari also assists by maintaining villagers' land records—sometimes keeping maps that are generations old!", "The Patwari maintains villagers' land records and often preserves maps that are generations old.")
        ],
        cues: [
          { b: 0, text: "Gram Panchayat: village executive" },
          { b: 1, text: "Gram Sabha = all adult village voters" },
          { b: 2, text: "Sarpanch (Pradhan) + Ward Panchs" },
          { b: 3, text: "Panchayat Secretary keeps records" },
          { b: 4, text: "Patwari keeps land records & old maps" }
        ]
      },
      {
        id: "ch11-l1-4",
        section: "11.4",
        sectionTitle: "Exemplary Sarpanchs Transforming Villages",
        pill: "4. Sarpanch Leaders",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Three Inspiring Sarpanchs in Rural India",
          leftHeader: "Sarpanch & Village",
          rightHeader: "Key Transformation",
          pairs: [
            ["Kamble (Tarangfal, MH)", "Lok seva motto; inclusive lead"],
            ["Vandana Maida (Khankhandvi)", "1st woman Sarpanch; sanitation"],
            ["Popatrao Pawar (Hiware Bazar)", "Watershed, trees; Padma Shri"]
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 11 · Exemplary Sarpanchs",
          text: "Inspiring leaders show how Panchayats transform villages: Dnyaneshwar Kamble (Tarangfal, Maharashtra), Vandana Bahadur Maida (Khankhandvi, MP), and Padma Shri awardee Popatrao Baguji Pawar (Hiware Bazar, Maharashtra)."
        },
        beats: [
          beat("Dedicated Sarpanchs prove that strong local leadership can uplift an entire village. Let us meet three inspiring leaders from your textbook.", "Dedicated Sarpanchs show how grassroots leadership can transform an entire village."),
          beat("In 2017, Dnyaneshwar Kamble, a transgender person, defeated six candidates to become Sarpanch of Tarangfal village in Maharashtra's Solapur district, guided by the motto 'lok seva, gram seva'—service to the village is service to the public.", "Dnyaneshwar Kamble, a transgender leader elected Sarpanch of Tarangfal in Maharashtra in 2017, lives by the motto lok seva, gram seva: service to the village is service to the public."),
          beat("In Madhya Pradesh's Khankhandvi village, Vandana Bahadur Maida of the Bhil community defied patriarchal norms to become the first female Sarpanch, rallying women to Sabha meetings and improving education and sanitation.", "Vandana Bahadur Maida from the Bhil community became the first woman Sarpanch of Khankhandvi in Madhya Pradesh, bringing women into Sabha meetings and improving education and sanitation."),
          beat("In Maharashtra's drought-hit Hiware Bazar, Sarpanch Popatrao Baguji Pawar applied Anna Hazare's model of rainwater harvesting, watershed conservation, and planting lakhs of trees—recharging groundwater and earning the Padma Shri in 2020.", "In Hiware Bazar, Sarpanch Popatrao Baguji Pawar used rainwater harvesting, watershed conservation, and lakhs of trees to recharge groundwater, winning the Padma Shri in 2020.")
        ],
        cues: [
          { b: 0, text: "Grassroots leaders change rural life" },
          { b: 1, text: "Dnyaneshwar Kamble: Tarangfal, 2017" },
          { b: 2, text: "Vandana Maida: Bhil 1st woman Sarpanch" },
          { b: 3, text: "Popatrao Pawar: Hiware Bazar greening" }
        ]
      },
      {
        id: "ch11-l1-5",
        section: "11.5",
        sectionTitle: "Child-Friendly Panchayat Initiative",
        pill: "5. Child Voices",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Bal Sabhas, Bal Panchayats & Children's Parliament",
          marks: [
            { shape: "rect", x: 185, y: 12, w: 350, h: 32, color: "yellow", beat: 0 },
            { shape: "label", x: 205, y: 33, text: "CHILD-FRIENDLY PANCHAYAT INITIATIVE", color: "yellow", beat: 0 },
            { shape: "line", x1: 360, y1: 44, x2: 125, y2: 70, color: "white", beat: 0 },
            { shape: "line", x1: 360, y1: 44, x2: 360, y2: 70, color: "white", beat: 0 },
            { shape: "line", x1: 360, y1: 44, x2: 595, y2: 70, color: "white", beat: 0 },
            { shape: "rect", x: 20, y: 70, w: 210, h: 120, color: "pink", beat: 1 },
            { shape: "label", x: 35, y: 94, text: "MAHARASHTRA", color: "pink", beat: 1 },
            { shape: "label", x: 35, y: 118, text: "Bal Sabhas & Panchayats", color: "white", beat: 1 },
            { shape: "label", x: 35, y: 142, text: "- End child labour", color: "green", beat: 1 },
            { shape: "label", x: 35, y: 164, text: "- Stop child marriage", color: "green", beat: 1 },
            { shape: "rect", x: 255, y: 70, w: 210, h: 120, color: "cyan", beat: 2 },
            { shape: "label", x: 270, y: 94, text: "WEST SIKKIM", color: "cyan", beat: 2 },
            { shape: "label", x: 270, y: 118, text: "Sangkhu Radhu Khandu", color: "white", beat: 2 },
            { shape: "label", x: 270, y: 142, text: "- School compound walls", color: "yellow", beat: 2 },
            { shape: "label", x: 270, y: 164, text: "- Midday meal kitchens", color: "yellow", beat: 2 },
            { shape: "rect", x: 490, y: 70, w: 210, h: 120, color: "green", beat: 3 },
            { shape: "label", x: 505, y: 94, text: "RAJASTHAN", color: "green", beat: 3 },
            { shape: "label", x: 505, y: 118, text: "Children's Parliament", color: "white", beat: 3 },
            { shape: "label", x: 505, y: 142, text: "- Barefoot College (8-14)", color: "cyan", beat: 3 },
            { shape: "label", x: 505, y: 164, text: "- 2001 Honorary Award", color: "cyan", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 11 · Child-Friendly Panchayats",
          text: "Under the Child-Friendly Panchayat Initiative, children voice concerns in Bal Sabhas and Bal Panchayats. Examples span Maharashtra's Bal Panchayats, West Sikkim's Sangkhu Radhu Khandu Gram Panchayat, and Rajasthan's Children's Parliament."
        },
        beats: [
          beat("Panchayats are meant to listen to everyone's voice—including children! Across India, the Child-Friendly Panchayat Initiative encourages regular Bal Sabhas and Bal Panchayats where village elders help resolve children's concerns.", "Panchayats must listen to everyone's voice, including children. Bal Sabhas and Bal Panchayats let young people speak up while village elders help solve their concerns."),
          beat("In Maharashtra, Bal Panchayats fought child labour and child marriage. Young members convinced parents to keep girls in school instead of arranging early marriages, bringing many children back to classrooms.", "In Maharashtra, Bal Panchayats worked to end child labour and child marriage, convincing parents to send children back to school."),
          beat("In West Sikkim, the Sangkhu Radhu Khandu Gram Panchayat earned recognition as a Child-Friendly Gram Panchayat by building school compound walls for safety and school kitchens for hygienic midday meals.", "In West Sikkim, Sangkhu Radhu Khandu Gram Panchayat built school compound walls for safety and kitchens for clean midday meals."),
          beat("In Rajasthan, Bunker Roy's Barefoot College sparked the Children's Parliament for ages 8 to 14—complete with night schools, voter IDs, campaigning, and a Cabinet—winning the World's Children's Honorary Award in 2001.", "In Rajasthan, the Children's Parliament from Bunker Roy's Barefoot College gave rural children night schools, voter IDs, and elected cabinets, winning a global award in 2001.")
        ],
        cues: [
          { b: 0, text: "Bal Sabha & Bal Panchayat = child voice" },
          { b: 1, text: "Maharashtra: no child labour/marriage" },
          { b: 2, text: "Sikkim: safety walls & clean kitchens" },
          { b: 3, text: "Rajasthan: Children's Parliament (2001)" }
        ]
      },
      {
        id: "ch11-l1-6",
        section: "11.6",
        sectionTitle: "Panchayat Samiti, Zila Parishad & Women's Reservation",
        pill: "6. Block & District",
        kind: "compare-table",
        visual: {
          type: "compare-table",
          title: "Higher Rural Tiers & Inclusive Rules",
          leftHeader: "Institution / Rule",
          rightHeader: "Role in Rural Governance",
          pairs: [
            ["Panchayat Samiti (Block)", "Links villages; merges plans"],
            ["Zila Parishad (District)", "District planning & scheme funds"],
            ["1/3rd Women's Reservation", "Reserved seats across 3 tiers"]
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 11 · Panchayat Samiti & Zila Parishad",
          text: "The Panchayat Samiti at the block level links Gram Panchayats to the district Zila Parishad, coordinating plans and schemes like the Pradhan Mantri Gram Sadak Yojana. Across all three tiers, one-third of seats are reserved for women."
        },
        beats: [
          beat("Above the village Gram Panchayat sit two coordinating tiers—the Panchayat Samiti at the block level and the Zila Parishad at the district level—linking every village to larger development funds.", "Above the Gram Panchayat sit the Panchayat Samiti at the block level and the Zila Parishad at the district level."),
          beat("The Panchayat Samiti collects development plans from all Gram Panchayats in its block, bundles them together, and helps allot funds for projects like all-weather rural roads under the Pradhan Mantri Gram Sadak Yojana.", "The Panchayat Samiti links villages and districts, gathering Gram Panchayat plans and bringing funds for projects like all-weather rural roads."),
          beat("At the district level, the Zila Parishad coordinates district-wide development. Members at these tiers are elected by local people, and may include village Sarpanchs and local MLAs.", "The Zila Parishad coordinates district-wide development, with elected members alongside Sarpanchs and local legislators."),
          beat("Crucially, one-third of all seats across all three tiers are reserved for women, alongside special rules so disadvantaged groups can voice their needs—even as exact structures vary from state to state.", "One-third of seats across all three tiers are reserved for women, alongside special safeguards for disadvantaged sections of society.")
        ],
        cues: [
          { b: 0, text: "Block & District coordinate above villages" },
          { b: 1, text: "Samiti links villages & PMGSY roads" },
          { b: 2, text: "Zila Parishad guides district plans" },
          { b: 3, text: "1/3rd seats reserved for women" }
        ]
      },
      {
        id: "ch11-l1-7",
        section: "11.7",
        sectionTitle: "Ancient Roots: Kautilya's Arthashastra",
        pill: "7. Arthashastra",
        kind: "board-scene",
        visual: {
          type: "board-scene",
          title: "Kautilya's Four Administrative Headquarters",
          marks: [
            { shape: "label", x: 35, y: 26, text: "ARTHASHASTRA (~2,300 YRS AGO): VILLAGE TO CAPITAL", color: "yellow", beat: 0 },
            { shape: "line", x1: 35, y1: 170, x2: 685, y2: 170, color: "white", beat: 0 },
            { shape: "label", x: 45, y: 116, text: "Sub-District HQ", color: "white", beat: 1 },
            { shape: "rect", x: 45, y: 125, w: 135, h: 45, color: "green", beat: 1 },
            { shape: "label", x: 56, y: 145, text: "SANGRAHANA", color: "green", beat: 1 },
            { shape: "label", x: 56, y: 162, text: "10 Villages", color: "white", beat: 1 },
            { shape: "label", x: 205, y: 96, text: "District HQ", color: "white", beat: 2 },
            { shape: "rect", x: 205, y: 105, w: 135, h: 65, color: "cyan", beat: 2 },
            { shape: "label", x: 216, y: 132, text: "KARVATIKA", color: "cyan", beat: 2 },
            { shape: "label", x: 216, y: 152, text: "100 Villages", color: "white", beat: 2 },
            { shape: "label", x: 365, y: 76, text: "Regional HQ", color: "white", beat: 3 },
            { shape: "rect", x: 365, y: 85, w: 135, h: 85, color: "pink", beat: 3 },
            { shape: "label", x: 376, y: 120, text: "DRONAMUKHA", color: "pink", beat: 3 },
            { shape: "label", x: 376, y: 140, text: "400 Villages", color: "white", beat: 3 },
            { shape: "label", x: 525, y: 56, text: "Provincial HQ", color: "white", beat: 4 },
            { shape: "rect", x: 525, y: 65, w: 150, h: 105, color: "yellow", beat: 4 },
            { shape: "label", x: 538, y: 110, text: "STHANIYA", color: "yellow", beat: 4 },
            { shape: "label", x: 538, y: 132, text: "800 Villages", color: "white", beat: 4 },
            { shape: "label", x: 45, y: 194, text: "Multi-tier rural administration has deep roots in ancient India!", color: "cyan", beat: 4 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 11 · Kautilya's Arthashastra",
          text: "Written ~2,300 years ago by Kautilya (Chanakya), the Arthashastra outlines an administrative hierarchy from village to capital: sangrahana (10 villages), karvatika (100), dronamukha (400), and sthaniya (800)."
        },
        beats: [
          beat("Organising rural governance in layers is not new in India! Around 2,300 years ago, Kautilya—also known as Chanakya—wrote the Arthashastra on statecraft, economy, and a ruler's duties.", "Organising rural governance in layers has ancient roots. About two thousand three hundred years ago, Kautilya wrote the Arthashastra on statecraft and administration."),
          beat("At the smallest cluster, Kautilya proposed a sangrahana—a sub-district headquarters set up for every 10 villages.", "First, Kautilya proposed a sangrahana, a sub-district headquarters for every ten villages."),
          beat("Next came the karvatika—a district headquarters established for every 100 villages.", "Second was the karvatika, a district headquarters for every one hundred villages."),
          beat("Above that stood the dronamukha, serving as a larger regional headquarters for every 400 villages.", "Third was the dronamukha, set up for every four hundred villages."),
          beat("And at the provincial level stood the sthaniya—a headquarters for every 800 villages—showing how an organised ladder from village to capital existed millennia ago.", "Fourth was the sthaniya, a provincial headquarters for every eight hundred villages, showing a clear village-to-capital ladder.")
        ],
        cues: [
          { b: 0, text: "Arthashastra by Kautilya (~2,300 yrs ago)" },
          { b: 1, text: "Sangrahana = 10 villages (sub-district)" },
          { b: 2, text: "Karvatika = 100 villages (district)" },
          { b: 3, text: "Dronamukha = 400 villages" },
          { b: 4, text: "Sthaniya = 800 villages (provincial)" }
        ]
      }
    ],
    "2": [
      {
        id: "ch11-l2-1",
        section: "11.1",
        sectionTitle: "Why Self-Government Beats Distant Rule",
        pill: "1. Self-Rule Logic",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Distant Capital vs. Rural Self-Government",
          leftHeader: "Distant Central Rule",
          rightHeader: "Local Self-Government",
          pairs: [
            ["Far from village needs", "Solves local issues quickly"],
            ["Slow top-down decisions", "Direct Gram Sabha voice"],
            ["Limited citizen feedback", "People co-design village plans"]
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 11 · Importance of Panchayati Raj",
          text: "In a vast nation of 600,000 villages, local self-government lets rural citizens manage their own affairs, prioritise urgent needs like water or roads, and collaborate directly in development plans."
        },
        beats: [
          beat("Why can't a single national or state office run all 600,000 Indian villages? Because every village faces distinct seasonal and local realities—like Lakshmanpur's monsoon-damaged road or field water needs.", "A distant capital cannot know the daily realities of six hundred thousand villages like Lakshmanpur."),
          beat("Distant officials take time to notice a broken culvert or school roof, whereas local representatives live in the village and can act right away.", "Local representatives live in the village and can act quickly on repairs, water, and school needs."),
          beat("Instead of top-down orders, the Gram Sabha brings villagers together to debate priorities directly—where women and men both shape decisions.", "Instead of top-down orders, the Gram Sabha lets village women and men debate priorities directly."),
          beat("Thus Panchayati Raj transforms villagers from passive recipients into active partners who plan, monitor, and manage local development.", "Panchayati Raj turns villagers into active partners who design and oversee their own development.")
        ],
        cues: [
          { b: 0, text: "600,000 villages have unique local needs" },
          { b: 1, text: "Proximity brings faster solutions" },
          { b: 2, text: "Gram Sabha enables direct debate" },
          { b: 3, text: "Citizens become active co-planners" }
        ]
      },
      {
        id: "ch11-l2-2",
        section: "11.2",
        sectionTitle: "Direct & Representative Democracy in Action",
        pill: "2. Dual Democracy",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "How Rural Democracy Combines Two Forms",
          center: "Rural Democracy",
          items: [
            "Gram Sabha: Direct Voice",
            "Gram Panchayat: Elected",
            "5-Year Election Term",
            "Accountable Sarpanch",
            "Public Sabha Review"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 11 · Before We Move On",
          text: "Democracy in the Panchayati Raj system works both through direct participation of people (in the Gram Sabha) and through their elected representatives (Gram Panchayat, Panchayat Samiti, and Zila Parishad)."
        },
        beats: [
          beat("A common exam mix-up is confusing the Gram Sabha with the Gram Panchayat. Together, they blend two styles of democracy inside every village!", "Students often mix up the Gram Sabha and Gram Panchayat, yet together they combine two forms of democracy."),
          beat("Nobody elects the Gram Sabha—every adult enrolled on the village voter list is automatically a member! That is direct democracy, because villagers participate personally.", "Nobody elects the Gram Sabha: every adult voter in the village is a member, practicing direct democracy."),
          beat("The Gram Sabha then elects the smaller executive council—the Gram Panchayat—whose Ward Panchs and Sarpanch generally serve a five-year term as elected representatives.", "The Gram Sabha elects the Gram Panchayat—Ward Panchs and the Sarpanch—who serve a five-year term as representatives."),
          beat("Because the Sarpanch and Ward Panchs answer back to the Gram Sabha, citizens keep a public watch on how funds are spent and whether projects are completed.", "Because the Sarpanch answers to the Gram Sabha, villagers keep a direct check on local spending and projects.")
        ],
        cues: [
          { b: 0, text: "Gram Sabha vs. Gram Panchayat" },
          { b: 1, text: "Gram Sabha = direct (all adult voters)" },
          { b: 2, text: "Gram Panchayat = elected (5-year term)" },
          { b: 3, text: "Sabha holds Sarpanch accountable" }
        ]
      },
      {
        id: "ch11-l2-3",
        section: "11.3",
        sectionTitle: "Administrative Backbone: Secretary & Patwari",
        pill: "3. Village Records",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "From Village Decision to Official Record",
          items: [
            "1. Gram Sabha Resolution",
            "2. Secretary Records & Links",
            "3. Patwari Land Records & Maps"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 11 · Think About It (Patwari Maps)",
          text: "The Panchayat Secretary calls meetings and maintains official records, while the Patwari maintains villagers' land records and generations-old maps that reveal past and present village changes."
        },
        beats: [
          beat("Elected villagers set priorities, but government-appointed officers keep administration accurate and continuous across years. Let us trace how a village decision becomes an official record.", "Elected villagers set priorities, while appointed officers keep records accurate across years."),
          beat("Step 1: In the Gram Sabha or Gram Panchayat, villagers discuss an issue—such as laying a farm canal or building a road—and pass a decision.", "Step one: villagers and Panchs discuss a village need and pass a decision."),
          beat("Step 2: The Panchayat Secretary—an appointed official—calls meetings, writes down the proceedings, maintains Panchayat accounts, and links the village council to higher government offices.", "Step two: the Panchayat Secretary calls meetings, writes official minutes, and connects the council to government departments."),
          beat("Step 3: Whenever land boundaries or public paths are involved, the Patwari consults land records and generations-old village maps—helping compare past river courses, fields, and roads with the present!", "Step three: the Patwari checks land records and generations-old maps, which help compare past boundaries, fields, and paths with the present.")
        ],
        cues: [
          { b: 0, text: "Elected council + permanent staff" },
          { b: 1, text: "Step 1: Council passes resolution" },
          { b: 2, text: "Step 2: Secretary logs & links govt" },
          { b: 3, text: "Step 3: Patwari reads old land maps" }
        ]
      },
      {
        id: "ch11-l2-4",
        section: "11.4",
        sectionTitle: "Why Exemplary Sarpanchs Succeeded",
        pill: "4. Change Drivers",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Ingredients of Rural Transformation",
          center: "Village Revival",
          items: [
            "Inclusive Representation",
            "Women in Gram Sabha",
            "Rainwater Harvesting",
            "Watershed & Lakhs of Trees",
            "Villager Collaboration"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 11 · Case Studies Synthesis",
          text: "Whether breaking social barriers (Dnyaneshwar Kamble), mobilising Bhil women (Vandana Bahadur Maida), or reviving groundwater (Popatrao Pawar), rural revival depends on inclusive leadership plus active villager collaboration."
        },
        beats: [
          beat("Looking across Tarangfal, Khankhandvi, and Hiware Bazar, what turned struggling villages into national models? Five shared drivers stand out.", "Across Tarangfal, Khankhandvi, and Hiware Bazar, five shared drivers explain how villages transformed."),
          beat("First is inclusive representation: Dnyaneshwar Kamble's election victory over six rivals showed voters judging leadership by 'lok seva, gram seva' rather than prejudice.", "First is inclusive leadership, as seen in Dnyaneshwar Kamble winning on a motto of public service."),
          beat("Second is women's mobilisation: Vandana Bahadur Maida did not govern alone—she persuaded Bhil women to attend Sabha meetings so sanitation and education became shared priorities.", "Second is bringing women into Sabha meetings, as Vandana Bahadur Maida did for education and sanitation."),
          beat("Third is ecological planning: in drought-prone Hiware Bazar, Popatrao Pawar followed Anna Hazare's watershed conservation, rainwater harvesting, and planting lakhs of trees to recharge groundwater.", "Third is ecological revival: Popatrao Pawar used rainwater harvesting, watershed works, and lakhs of trees to restore groundwater."),
          beat("Above all, Hiware Bazar only turned green and prosperous through villager collaboration—proving a Sarpanch succeeds when the whole community works together.", "Above all, Hiware Bazar succeeded through community collaboration alongside its Sarpanch.")
        ],
        cues: [
          { b: 0, text: "Common patterns across 3 Sarpanchs" },
          { b: 1, text: "Merit & service over social barriers" },
          { b: 2, text: "Women attending Sabhas drives change" },
          { b: 3, text: "Watershed + trees recharge groundwater" },
          { b: 4, text: "Villager teamwork seals success" }
        ]
      },
      {
        id: "ch11-l2-5",
        section: "11.5",
        sectionTitle: "Youth Participation: Rights, Practice & Impact",
        pill: "5. Youth Civics",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "How Child-Friendly Panchayats Empower Youth",
          items: [
            "1. Safe Schools & Bal Sabhas",
            "2. Voter IDs & Child Cabinet",
            "3. Education & Equality Gains"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 11 · Let's Explore (Bal Panchayat)",
          text: "Children's parliaments and Bal Panchayats teach democratic procedures while solving real challenges—from school compound walls and midday meal kitchens in Sikkim to ending child labour and child marriage in Maharashtra."
        },
        beats: [
          beat("The textbook asks you to role-play a Bal Panchayat in class. Why does children's participation matter in real village governance? Let us trace the three-step cycle.", "Why does children's participation matter in rural governance? Let us trace the three-step empowerment cycle."),
          beat("Step 1 — Safe Spaces & Voice: Bal Sabhas let children ask for real improvements—like Sangkhu Radhu Khandu's school walls and hygienic kitchens in West Sikkim, or Maharashtra Bal Panchayats rescuing children from labour and early marriage.", "Step one: Bal Sabhas create safe spaces, leading to school walls and kitchens in Sikkim and stopping child labour and early marriage in Maharashtra."),
          beat("Step 2 — Democratic Practice: In Rajasthan's Children's Parliament at Barefoot College, children aged 8 to 14 learn formal elections with voter IDs, campaigning, and an elected Cabinet managing night schools.", "Step two: Rajasthan's Children's Parliament teaches ages eight to fourteen real democracy with voter IDs, campaigning, and a child Cabinet."),
          beat("Step 3 — Lasting Community Gains: Winning the 2001 World's Children's Honorary Award, young leaders improved access to education, sanitation, and social equality across their villages.", "Step three: these young leaders expanded education, sanitation, and social equality, earning the 2001 World's Children's Honorary Award.")
        ],
        cues: [
          { b: 0, text: "Youth civics creates lasting change" },
          { b: 1, text: "Step 1: Bal Sabhas, safety & schooling" },
          { b: 2, text: "Step 2: Voter IDs, elections & Cabinet" },
          { b: 3, text: "Step 3: Education, hygiene & equality" }
        ]
      },
      {
        id: "ch11-l2-6",
        section: "11.6",
        sectionTitle: "Block-District Coordination & Constitutional Safeguards",
        pill: "6. System Links",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Plan Flow, Scheme Delivery & Inclusion Safeguards",
          marks: [
            { shape: "label", x: 25, y: 24, text: "HOW PLANS, FUNDS & INCLUSION WORK TOGETHER", color: "yellow", beat: 0 },
            { shape: "rect", x: 30, y: 145, w: 235, h: 42, color: "green", beat: 1 },
            { shape: "label", x: 42, y: 171, text: "Gram Panchayat (Village Plans)", color: "green", beat: 1 },
            { shape: "line", x1: 147, y1: 145, x2: 147, y2: 135, color: "white", beat: 1 },
            { shape: "rect", x: 52, y: 95, w: 235, h: 40, color: "cyan", beat: 1 },
            { shape: "label", x: 64, y: 120, text: "Panchayat Samiti (Block Link)", color: "cyan", beat: 1 },
            { shape: "line", x1: 170, y1: 95, x2: 170, y2: 85, color: "white", beat: 1 },
            { shape: "rect", x: 75, y: 45, w: 235, h: 40, color: "yellow", beat: 1 },
            { shape: "label", x: 87, y: 70, text: "Zila Parishad (District Funds)", color: "yellow", beat: 1 },
            { shape: "line", x1: 287, y1: 115, x2: 342, y2: 115, color: "pink", beat: 2 },
            { shape: "rect", x: 342, y: 75, w: 178, h: 80, color: "pink", beat: 2 },
            { shape: "label", x: 355, y: 98, text: "Scheme Delivery:", color: "pink", beat: 2 },
            { shape: "label", x: 355, y: 120, text: "PM Gram Sadak", color: "white", beat: 2 },
            { shape: "label", x: 355, y: 140, text: "Yojana (Roads)", color: "white", beat: 2 },
            { shape: "rect", x: 538, y: 45, w: 165, h: 142, color: "cyan", beat: 3 },
            { shape: "label", x: 550, y: 72, text: "SAFEGUARDS:", color: "yellow", beat: 3 },
            { shape: "label", x: 550, y: 98, text: "- 1/3 Women Seats", color: "white", beat: 3 },
            { shape: "label", x: 550, y: 122, text: "- Disadvantaged", color: "white", beat: 3 },
            { shape: "label", x: 550, y: 142, text: "  Group Rules", color: "white", beat: 3 },
            { shape: "label", x: 550, y: 168, text: "- State Flexibility", color: "green", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 11 · Think About It & Let's Explore",
          text: "Panchayat Samitis merge Gram Panchayat plans for higher-level funding (such as all-weather rural roads under PMGSY). Because States oversee local bodies, structures vary slightly—yet all enforce 1/3rd reservation for women and rules for disadvantaged groups."
        },
        beats: [
          beat("How do village requests turn into real roads and budgets, and why does Panchayati Raj vary slightly from state to state? Let us connect the whole system.", "How do village proposals turn into funded roads, and why do structures vary slightly across states?"),
          beat("First, development plans travel bottom-up: Gram Panchayats submit local proposals to the block Panchayat Samiti, which consolidates them and forwards them toward the district Zila Parishad.", "Village Gram Panchayats send plans up to the block Panchayat Samiti, which combines them for district Zila Parishad funding."),
          beat("Through this block-level link, funds for major schemes reach villages—like the Pradhan Mantri Gram Sadak Yojana, which builds all-weather rural roads connecting farms to markets and schools.", "This coordination brings national schemes to villages, such as the Pradhan Mantri Gram Sadak Yojana for all-weather rural roads."),
          beat("Meanwhile, State authority gives flexibility across India, while national safeguards reserve one-third of seats for women and protect disadvantaged groups so poorer citizens always have a voice.", "States tailor exact details locally, while national rules reserve one-third of seats for women and protect disadvantaged groups.")
        ],
        cues: [
          { b: 0, text: "Plans, schemes & safeguards connect" },
          { b: 1, text: "Plans rise: Village -> Block -> District" },
          { b: 2, text: "PM Gram Sadak Yojana = all-weather roads" },
          { b: 3, text: "1/3 women + weaker sections + state rules" }
        ]
      },
      {
        id: "ch11-l2-7",
        section: "11.7",
        sectionTitle: "From Kautilya's Four Units to Today's Map",
        pill: "7. Then & Now",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Arthashastra Tiers vs. Modern Equivalents",
          leftHeader: "Arthashastra Unit (Villages)",
          rightHeader: "Modern Equivalent",
          pairs: [
            ["Sangrahana (10 villages)", "Sub-district / Block HQ"],
            ["Karvatika (100 villages)", "District HQ (Zila level)"],
            ["Dronamukha / Sthaniya", "Division (400) / State (800)"]
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 11 · Let's Explore (Arthashastra)",
          text: "NCERT asks what modern names match Kautilya's four units: sangrahana (10 villages) resembles a sub-district or block HQ, karvatika (100) a district HQ, dronamukha (400) a regional division, and sthaniya (800) a provincial or state HQ."
        },
        beats: [
          beat("In the final 'Let's Explore' box, NCERT asks: in today's language, what names would we give Kautilya's four administrative units from the Arthashastra? Let us match ancient and modern tiers.", "NCERT asks what today's names match Kautilya's four administrative units. Let us compare ancient and modern tiers."),
          beat("Kautilya's sangrahana covered 10 villages—very much like today's sub-district, tehsil, or block headquarters where a Panchayat Samiti coordinates neighbouring villages.", "Sangrahana, for ten villages, corresponds to today's sub-district or block headquarters."),
          beat("Karvatika covered 100 villages—the textbook itself translates it as a district headquarters, comparable to a Zila Parishad serving the villages of a district.", "Karvatika, for one hundred villages, corresponds to a district headquarters."),
          beat("Dronamukha for 400 villages matches a large regional or divisional headquarters, while sthaniya for 800 villages acts as a provincial or state headquarters—showing India's multi-tier governance tradition spans over two millennia!", "Dronamukha for four hundred villages resembles a regional division, and sthaniya for eight hundred villages matches a provincial or state headquarters.")
        ],
        cues: [
          { b: 0, text: "Matching Arthashastra to today's India" },
          { b: 1, text: "Sangrahana (10) -> Sub-district / Block" },
          { b: 2, text: "Karvatika (100) -> District HQ" },
          { b: 3, text: "Dronamukha (400) / Sthaniya (800)" }
        ]
      }
    ]
  }
};
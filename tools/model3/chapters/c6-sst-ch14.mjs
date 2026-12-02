import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SST_CH14 = {
  id: "cbse-6-social-science-economic-activities-around-us",
  chapter: "economic-activities-around-us",
  title: "Economic Activities Around Us",
  textbookRef: "NCERT Class 6 Exploring Society: India and Beyond · Ch. 14 Economic Activities Around Us",
  levels: {
    "1": [
      {
        id: "ch14-l1-1",
        section: "14.1",
        sectionTitle: "Classifying Economic Activities into Three Sectors",
        pill: "1. Three Sectors",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "The Three Sectors of Economic Activity",
          items: [
            "1. Primary (From Nature)",
            "2. Secondary (Process Goods)",
            "3. Tertiary (Deliver Services)"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 14 · Economic Sectors",
          text: "As technology advanced, economic activities multiplied far beyond farming. Economists group them into three broad sectors—Primary, Secondary, and Tertiary—that work together for the economic prosperity of a nation."
        },
        beats: [
          beat("Long ago, most people worked in farming, raising livestock, weaving, or pottery. Today, millions of jobs exist—so we group economic activities into three broad economic sectors.", "Long ago most people farmed or wove, whereas today millions of jobs fit into three broad economic sectors."),
          beat("First is the Primary Sector: activities where people work directly with nature to obtain raw natural products like grain, fish, wood, coal, or milk.", "First is the primary sector, where people obtain raw products directly from nature."),
          beat("Second is the Secondary Sector: factories, workshops, and builders that process primary raw materials into finished goods, roads, and power.", "Second is the secondary sector, which processes raw natural materials into finished goods, buildings, and power."),
          beat("Third is the Tertiary Sector: services—such as transport, shops, banking, doctors, and teachers—that support the first two sectors and serve people.", "Third is the tertiary sector, providing services like transport, shops, banking, doctors, and teaching.")
        ],
        cues: [
          { b: 0, text: "3 broad groups drive prosperity" },
          { b: 1, text: "Primary: directly from nature" },
          { b: 2, text: "Secondary: processing & building" },
          { b: 3, text: "Tertiary: services linking everything" }
        ]
      },
      {
        id: "ch14-l1-2",
        section: "14.2",
        sectionTitle: "Primary Sector: Directly Dependent on Nature",
        pill: "2. Primary Sector",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Activities Directly Dependent on Nature",
          center: "Primary Sector",
          items: [
            "Agriculture & Farming",
            "Dairy & Livestock Raising",
            "Forestry (Wood & Pulp)",
            "Fishing & Aquaculture",
            "Mining (Coal & Minerals)"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 14 · Primary Activities",
          text: "Primary sector economic activities depend directly on nature to produce goods—including agriculture (growing grains, vegetables, fruits), forestry (collecting wood), animal husbandry and dairy farming, fishing, and mining."
        },
        beats: [
          beat("Whenever an economic activity produces goods directly from land, water, forests, or underground minerals, it belongs to the Primary Sector.", "Any work that gets goods directly from land, water, forests, or mines belongs to the primary sector."),
          beat("The most common primary activity is agriculture—cultivating grains, pulses, vegetables, cotton, tea, sugarcane, and fruits on farms.", "Agriculture—growing grains, vegetables, cotton, tea, and fruits—is the most widespread primary activity."),
          beat("Raising livestock such as cows, buffaloes, sheep, and poultry for milk, eggs, and wool—along with forestry to gather timber and wood pulp—are also primary activities.", "Raising livestock for milk and wool, along with forestry to collect timber and wood pulp, are primary activities."),
          beat("Fishing in rivers and oceans gathers fish directly from nature, while mining extracts coal, iron ore, and natural stones from beneath the Earth.", "Fishing in rivers and oceans and mining coal or minerals from the Earth are also primary activities.")
        ],
        cues: [
          { b: 0, text: "Primary = direct use of nature" },
          { b: 1, text: "Farming crops, fruits & cotton" },
          { b: 2, text: "Dairy farming & forestry (wood)" },
          { b: 3, text: "Fishing & mining coal/minerals" }
        ]
      },
      {
        id: "ch14-l1-3",
        section: "14.3",
        sectionTitle: "Secondary Sector: Processing, Factories & Utilities",
        pill: "3. Secondary Sector",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "How the Secondary Sector Transforms Primary Inputs",
          leftHeader: "Primary Raw Input",
          rightHeader: "Secondary Processed Good",
          pairs: [
            ["Grains, Tea & Sugarcane", "Flour, Tea Packs & Sugar"],
            ["Cotton, Wood & Raw Milk", "Cloth, Furniture, Butter"],
            ["Builders & Power Plants", "Homes, Water & Electricity"]
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 14 · Secondary Activities",
          text: "Secondary sector activities transform raw materials from the primary sector into finished products for sale or consumption—including food mills, textile and auto factories, construction of buildings and roads, and supplying water, electricity, and solar power."
        },
        beats: [
          beat("We rarely eat raw wheat kernels or wear raw cotton bolls! That is where the Secondary Sector steps in—transforming primary raw materials into finished products.", "The secondary sector transforms primary raw materials into finished products we can use or consume."),
          beat("In mills and food factories, grain becomes flour, groundnuts yield cooking oil, tea leaves are processed into tea, and sugarcane is refined into sugar.", "Mills turn grain into flour, groundnuts into oil, tea leaves into tea, and sugarcane into sugar."),
          beat("Textile plants spin cotton into cloth, carpenters and factories turn wood into furniture and paper, and dairy plants turn liquid milk into butter, cheese, ghee, and milk powder.", "Factories spin cotton into cloth, shape wood into furniture and paper, and turn milk into butter and cheese."),
          beat("The secondary sector also includes construction—building homes, schools, and roads—and utilities that produce and supply water, electricity, and solar power.", "It also includes constructing buildings and roads, as well as supplying water and electricity.")
        ],
        cues: [
          { b: 0, text: "Secondary = processing raw inputs" },
          { b: 1, text: "Mills: flour, oil, tea & sugar" },
          { b: 2, text: "Factories: cloth, furniture, butter" },
          { b: 3, text: "Includes construction & electricity" }
        ]
      },
      {
        id: "ch14-l1-4",
        section: "14.4",
        sectionTitle: "Tertiary Sector: The Service Sector",
        pill: "4. Tertiary Sector",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Essential Services in the Tertiary Sector",
          center: "Tertiary (Services)",
          items: [
            "Transport (Truck, Rail, Ship)",
            "Retail Shops & Warehouses",
            "Banking & Business Trade",
            "Doctors & Healthcare",
            "Teachers, Mobile & Internet"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 14 · Tertiary (Service) Sector",
          text: "Tertiary sector activities provide services that support primary and secondary activities as well as people—including transport, warehouses, retail shops, banking, healthcare, education, repair work, and mobile/internet communication."
        },
        beats: [
          beat("Unlike primary and secondary activities, the Tertiary Sector does not grow crops or manufacture physical objects—instead, it provides vital services! That is why it is also called the service sector.", "Unlike farms and factories, the tertiary sector provides helpful services, so it is also called the service sector."),
          beat("Truck drivers, railways, ships, and aeroplanes move raw crops to factories and finished goods to markets, while warehouses safely store products until sale.", "Trucks, railways, ships, planes, and warehouses move and store goods between farms, factories, and markets."),
          beat("Fruit vendors, vegetable sellers, and retail shopkeepers sell goods directly to households, while banks help farmers and businesses manage money and loans.", "Shopkeepers and vendors sell goods to families, while banks help farmers and businesses manage money."),
          beat("Doctors, nurses, teachers, mechanics, hotel staff, software engineers, and mobile and internet networks also belong to the tertiary sector—making daily life run smoothly!", "Doctors, teachers, repair workers, software engineers, and communication networks are all part of the tertiary sector.")
        ],
        cues: [
          { b: 0, text: "Tertiary = service sector (no physical good)" },
          { b: 1, text: "Transport & warehouses move goods" },
          { b: 2, text: "Retail shops, vendors & banking" },
          { b: 3, text: "Health, teaching, repair & internet" }
        ]
      },
      {
        id: "ch14-l1-5",
        section: "14.5",
        sectionTitle: "The AMUL Story & India's Dairy Cooperatives",
        pill: "5. AMUL Story",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "How AMUL United Farmers Across All Three Sectors",
          marks: [
            { shape: "label", x: 25, y: 24, text: "AMUL STORY (ANAND, 1946): FROM MIDDLEMEN TO COOPERATIVE", color: "yellow", beat: 0 },
            { shape: "rect", x: 20, y: 48, w: 200, h: 134, color: "pink", beat: 1 },
            { shape: "label", x: 32, y: 72, text: "BEFORE 1946", color: "pink", beat: 1 },
            { shape: "label", x: 32, y: 96, text: "- Milk spoiled fast", color: "white", beat: 1 },
            { shape: "label", x: 32, y: 118, text: "- Unfair middlemen", color: "white", beat: 1 },
            { shape: "label", x: 32, y: 142, text: "Sardar Patel advised:", color: "yellow", beat: 1 },
            { shape: "label", x: 32, y: 162, text: "Form a Cooperative!", color: "green", beat: 1 },
            { shape: "line", x1: 222, y1: 115, x2: 248, y2: 115, color: "white", beat: 2 },
            { shape: "rect", x: 250, y: 48, w: 225, h: 134, color: "cyan", beat: 2 },
            { shape: "label", x: 262, y: 72, text: "AMUL COOPERATIVE", color: "cyan", beat: 2 },
            { shape: "label", x: 262, y: 94, text: "Tribhuvandas Patel &", color: "white", beat: 2 },
            { shape: "label", x: 262, y: 112, text: "Dr. Verghese Kurien", color: "white", beat: 2 },
            { shape: "label", x: 262, y: 136, text: "Primary: Cow Milk", color: "green", beat: 2 },
            { shape: "label", x: 262, y: 154, text: "Secondary: Butter/Cheese", color: "yellow", beat: 2 },
            { shape: "label", x: 262, y: 172, text: "Tertiary: Trucks & Shops", color: "pink", beat: 2 },
            { shape: "line", x1: 477, y1: 115, x2: 503, y2: 115, color: "white", beat: 3 },
            { shape: "rect", x: 505, y: 48, w: 195, h: 134, color: "green", beat: 3 },
            { shape: "label", x: 517, y: 72, text: "DAIRY BRANDS", color: "green", beat: 3 },
            { shape: "label", x: 517, y: 98, text: "- Mother Dairy (Delhi)", color: "white", beat: 3 },
            { shape: "label", x: 517, y: 120, text: "- Nandini (Karnataka)", color: "white", beat: 3 },
            { shape: "label", x: 517, y: 142, text: "- Sudha (Bihar)", color: "white", beat: 3 },
            { shape: "label", x: 517, y: 164, text: "- Aavin (Tamil Nadu)", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 14 · Anand Milk Union Limited (AMUL)",
          text: "Founded in 1946 on Sardar Vallabhbhai Patel's advice under Tribhuvandas Patel and Dr. Verghese Kurien, AMUL freed Anand's farmers from middlemen and united Primary (milking), Secondary (butter/cheese), and Tertiary (trucks/retail) sectors—inspiring Nandini, Mother Dairy, Aavin, and Sudha."
        },
        beats: [
          beat("How do all three sectors work together in real life? Look at AMUL—Anand Milk Union Limited—in Anand district, Gujarat!", "To see all three sectors working together in real life, let us explore the story of AMUL in Anand, Gujarat."),
          beat("Before 1946, farmers walked or cycled long distances in hot weather to sell fresh milk. Milk often spoiled, and middlemen paid unfair low prices. Farmers sought Sardar Vallabhbhai Patel's help, who advised forming a cooperative!", "Before 1946, milk spoiled quickly and middlemen paid low prices. Sardar Vallabhbhai Patel advised farmers to form a cooperative."),
          beat("In 1946, lawyer Tribhuvandas Patel and dairy engineer Dr. Verghese Kurien launched AMUL. Farmers—including women—owned the union together across all three sectors: Primary (milking cows), Secondary (pasteurising and making butter, cheese, ghee, and milk powder), and Tertiary (trucks, rail, and retail stores)!", "Under Tribhuvandas Patel and Dr. Verghese Kurien, AMUL united Primary milking, Secondary butter and cheese factories, and Tertiary delivery trucks and shops."),
          beat("AMUL's success inspired cooperative dairy brands across India: Mother Dairy in Delhi-NCR, Nandini in Karnataka, Aavin in Tamil Nadu, Sudha in Bihar, Vijaya in Andhra Pradesh, Verka in Punjab, and Kevi in Nagaland.", "This cooperative model inspired Mother Dairy, Nandini, Aavin, Sudha, Vijaya, Verka, and Kevi across India.")
        ],
        cues: [
          { b: 0, text: "AMUL = Anand Milk Union Limited" },
          { b: 1, text: "Sardar Patel: beat middlemen via coop" },
          { b: 2, text: "1946: Tribhuvandas + Kurien (all 3 sectors)" },
          { b: 3, text: "Sister coops: Nandini, Mother Dairy, Sudha" }
        ]
      },
      {
        id: "ch14-l1-6",
        section: "14.6",
        sectionTitle: "Interdependence Among Sectors & Paper Recycling",
        pill: "6. Interdependence",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "How All Three Sectors Make Your Textbook + Paper Recycling",
          marks: [
            { shape: "label", x: 30, y: 24, text: "SECTOR INTERDEPENDENCE: HOW YOUR TEXTBOOK IS MADE", color: "yellow", beat: 0 },
            { shape: "rect", x: 25, y: 50, w: 195, h: 86, color: "green", beat: 1 },
            { shape: "label", x: 38, y: 76, text: "1. PRIMARY SECTOR", color: "green", beat: 1 },
            { shape: "label", x: 38, y: 100, text: "Trees cut for wood pulp", color: "white", beat: 1 },
            { shape: "label", x: 38, y: 120, text: "(Forestry raw material)", color: "white", beat: 1 },
            { shape: "line", x1: 222, y1: 93, x2: 258, y2: 93, color: "white", beat: 2 },
            { shape: "rect", x: 260, y: 50, w: 200, h: 86, color: "cyan", beat: 2 },
            { shape: "label", x: 273, y: 76, text: "2. SECONDARY SECTOR", color: "cyan", beat: 2 },
            { shape: "label", x: 273, y: 100, text: "Pulp -> Paper -> Books", color: "white", beat: 2 },
            { shape: "label", x: 273, y: 120, text: "(Factory & printing)", color: "white", beat: 2 },
            { shape: "line", x1: 462, y1: 93, x2: 498, y2: 93, color: "white", beat: 3 },
            { shape: "rect", x: 500, y: 50, w: 195, h: 86, color: "pink", beat: 3 },
            { shape: "label", x: 513, y: 76, text: "3. TERTIARY SECTOR", color: "pink", beat: 3 },
            { shape: "label", x: 513, y: 100, text: "Trucks deliver to", color: "white", beat: 3 },
            { shape: "label", x: 513, y: 120, text: "bookshops & schools", color: "white", beat: 3 },
            { shape: "rect", x: 25, y: 152, w: 670, h: 44, color: "yellow", beat: 4 },
            { shape: "label", x: 42, y: 179, text: "RECYCLE: 1 tonne paper saves 17 trees & 70% less energy & water!", color: "yellow", beat: 4 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 14 · Fig. 14.1 & Paper Recycling",
          text: "Your own textbook proves all three sectors depend on one another: forestry extracts wood pulp (Primary), mills turn pulp into paper and printed books (Secondary), and trucks and bookstores deliver them (Tertiary). Recycling 1 tonne of paper saves 17 trees and 70% energy and water!"
        },
        beats: [
          beat("Look down at the Social Science textbook on your desk—it could never exist without all three economic sectors working together in sequence!", "The very textbook in your hands could not exist without all three sectors working together."),
          beat("Stage 1 — Primary Sector: In forests, wood pulp—the wooden fibre of trees—is harvested as a raw natural material.", "First, in the primary sector, wood pulp is harvested from forest trees as a raw material."),
          beat("Stage 2 — Secondary Sector: Paper mills transform that wood pulp into crisp sheets of paper, and printing presses bind them into textbooks.", "Second, in the secondary sector, paper mills turn wood pulp into paper and printing presses bind the books."),
          beat("Stage 3 — Tertiary Sector: Lorries, trains, warehouses, and retail bookstores transport and sell the books so students can read them.", "Third, in the tertiary sector, trucks and bookstores transport and sell the books to students."),
          beat("Best of all, recycling old paper protects forests: recycling just one tonne of paper saves 17 trees, 2.5 cubic metres of landfill space, and uses 70% less energy and water than making new paper from pulp!", "And recycling just one tonne of paper saves seventeen trees and uses seventy percent less energy and water!")
        ],
        cues: [
          { b: 0, text: "Fig. 14.1: Textbook needs all 3 sectors" },
          { b: 1, text: "Primary: trees yield wood pulp" },
          { b: 2, text: "Secondary: pulp -> paper -> printed book" },
          { b: 3, text: "Tertiary: trucks & stores reach students" },
          { b: 4, text: "1 tonne recycled paper = 17 trees saved!" }
        ]
      }
    ],
    "2": [
      {
        id: "ch14-l2-1",
        section: "14.1",
        sectionTitle: "Why Economic Activities Expanded Over Decades",
        pill: "1. Sector Evolution",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "How Technology Multiplied Economic Sectors",
          leftHeader: "Earlier Rural Economy",
          rightHeader: "Modern 3-Sector Economy",
          pairs: [
            ["Mostly farming & livestock", "Tech adds factories & services"],
            ["Pottery, weaving at village", "Large textile & steel plants"],
            ["Local bartering & short trips", "Banking, IT & cold-chain trucks"]
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 14 · Growth of Economic Activities",
          text: "Over recent decades, human needs and technology multiplied economic activities enormously—growing from small village farming and pottery into automated factories, cold-chain logistics, banking, and software services."
        },
        beats: [
          beat("Why did economists invent the three-sector classification? Because modern economies are vastly more specialised than earlier village life.", "Modern economies are far more specialised than earlier village economies, making sector classification essential."),
          beat("Earlier, most people worked directly in agriculture, livestock rearing, tool-making, pottery, and handloom weaving within their village.", "Earlier, most livelihoods centred on farming, livestock, pottery, and handloom weaving within the village."),
          beat("As machines, electricity, and factories arrived, secondary manufacturing expanded—turning steel, cotton, milk, and wheat into mass-produced goods.", "Technology expanded secondary manufacturing—turning steel, cotton, milk, and wheat into factory goods."),
          beat("Meanwhile, rising trade created massive demand for tertiary services—from refrigerated trucks and warehouses to banks, telecommunications, healthcare, and software!", "Growing trade then expanded tertiary services like cold-chain trucks, banking, healthcare, and software.")
        ],
        cues: [
          { b: 0, text: "Why classify into 3 sectors?" },
          { b: 1, text: "Past: mostly primary & village crafts" },
          { b: 2, text: "Factories scaled up secondary goods" },
          { b: 3, text: "Trade grew banking, logistics & IT" }
        ]
      },
      {
        id: "ch14-l2-2",
        section: "14.2",
        sectionTitle: "Distinguishing Primary Activities Carefully",
        pill: "2. Nature Base",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Core Sub-Branches of the Primary Sector",
          leftHeader: "Primary Sub-Activity",
          rightHeader: "Resource & Output",
          pairs: [
            ["Farming & Dairy Livestock", "Grains, veggies, fruits & milk"],
            ["Forestry & Bee-Keeping", "Timber, wood pulp & honey"],
            ["Fishing & Mineral Mining", "Fish catch, coal & metal ores"]
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 14 · Primary Sector Precision",
          text: "A common error is thinking the Primary Sector means only crop farming. In fact, it covers all direct extraction or cultivation from nature: agriculture, dairy livestock, forestry, bee-keeping, fishing, and mining."
        },
        beats: [
          beat("Students often call the Primary Sector only 'the farming sector'—which is incomplete! Any activity harvesting raw goods straight from nature belongs here.", "The primary sector includes far more than crop farming—it covers every direct harvest from nature."),
          beat("Agriculture and animal husbandry use soil and living animals to produce grains, fruits, vegetables, eggs, wool, and fresh milk.", "Agriculture and animal husbandry use soil and livestock to produce grains, fruits, wool, and milk."),
          beat("Forestry collects timber and wooden fibres (pulp) from forests, while bee-keeping harvests natural honey and wax.", "Forestry harvests timber and wood pulp, while bee-keeping gathers honey directly from nature."),
          beat("Fishing harvests aquatic life from rivers and seas, and mining extracts coal, iron ore, and minerals from the Earth—all supplying raw inputs for the Secondary Sector!", "Fishing and mining extract fish, coal, and metal ores—supplying raw materials to the secondary sector.")
        ],
        cues: [
          { b: 0, text: "Primary != farming alone" },
          { b: 1, text: "Crops + dairy livestock & poultry" },
          { b: 2, text: "Forestry (pulp/wood) & bee-keeping" },
          { b: 3, text: "Fishing & mining supply raw inputs" }
        ]
      },
      {
        id: "ch14-l2-3",
        section: "14.3",
        sectionTitle: "Connecting Ch. 13 Value Addition to the Secondary Sector",
        pill: "3. Processing Value",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "How Secondary Processing Adds Value",
          items: [
            "1. Raw Primary Input (Cotton/Milk)",
            "2. Factory / Mill Processing",
            "3. Higher-Value Finished Product"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 13 & 14 Link · Processing & Value",
          text: "The Secondary Sector operationalises Chapter 13's concept of value addition: factories and workshops take raw materials like cotton, wood, or milk and process them into higher-value goods like cloth, paper, butter, and cheese."
        },
        beats: [
          beat("Notice how Chapter 13 and Chapter 14 fit together like puzzle pieces! Chapter 13 showed Rajesh turning ₹600 wood into a ₹1,000 chair—that exact transformation is what the Secondary Sector does at scale.", "Chapter thirteen's value addition is exactly what the secondary sector performs across entire industries."),
          beat("Step 1 — Primary Input: Farms and forests supply raw inputs such as cotton bolls, groundnuts, sugarcane, timber, and liquid milk.", "Step one: farms and forests supply raw inputs like cotton, sugarcane, wood, and raw milk."),
          beat("Step 2 — Secondary Processing: Textile mills spin cotton into fabric, oil mills press groundnuts, and dairy plants pasteurise milk into butter, cheese, ghee, and milk powder.", "Step two: mills and factories spin cloth, press oil, and convert liquid milk into butter, cheese, and milk powder."),
          beat("Step 3 — Higher-Value Output: Finished goods last longer, travel farther, and serve far more needs—creating industrial jobs, construction infrastructure, and electricity utilities too!", "Step three: finished goods last longer, travel farther, and meet more needs, supported by construction and power plants.")
        ],
        cues: [
          { b: 0, text: "Secondary = scaled value addition" },
          { b: 1, text: "Step 1: Raw inputs (cotton/milk/wood)" },
          { b: 2, text: "Step 2: Mills & factories transform inputs" },
          { b: 3, text: "Step 3: Durable higher-value products" }
        ]
      },
      {
        id: "ch14-l2-4",
        section: "14.4",
        sectionTitle: "Why the Tertiary Sector Powers Growth",
        pill: "4. Service Engine",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Tertiary Services Link Farms & Factories to Consumers",
          marks: [
            { shape: "label", x: 25, y: 24, text: "TERTIARY SECTOR: THE INVISIBLE ENGINE LINKING ALL SECTORS", color: "yellow", beat: 0 },
            { shape: "rect", x: 25, y: 58, w: 175, h: 118, color: "green", beat: 1 },
            { shape: "label", x: 38, y: 84, text: "FARMS & FACTORIES", color: "green", beat: 1 },
            { shape: "label", x: 38, y: 110, text: "Produce grain, milk,", color: "white", beat: 1 },
            { shape: "label", x: 38, y: 130, text: "cloth & machines", color: "white", beat: 1 },
            { shape: "label", x: 38, y: 154, text: "(Need buyers & loans)", color: "yellow", beat: 1 },
            { shape: "line", x1: 202, y1: 117, x2: 243, y2: 117, color: "white", beat: 2 },
            { shape: "rect", x: 245, y: 48, w: 240, h: 138, color: "pink", beat: 2 },
            { shape: "label", x: 258, y: 74, text: "TERTIARY SERVICES", color: "pink", beat: 2 },
            { shape: "label", x: 258, y: 98, text: "- Trucks, Rail & Ships", color: "white", beat: 2 },
            { shape: "label", x: 258, y: 118, text: "- Cold Storage & Warehouses", color: "white", beat: 2 },
            { shape: "label", x: 258, y: 138, text: "- Banking & Insurance", color: "white", beat: 2 },
            { shape: "label", x: 258, y: 158, text: "- Shops, IT & Software", color: "white", beat: 2 },
            { shape: "line", x1: 487, y1: 117, x2: 523, y2: 117, color: "white", beat: 3 },
            { shape: "rect", x: 525, y: 58, w: 175, h: 118, color: "cyan", beat: 3 },
            { shape: "label", x: 538, y: 84, text: "CONSUMERS & WORLD", color: "cyan", beat: 3 },
            { shape: "label", x: 538, y: 110, text: "Buy fresh goods,", color: "white", beat: 3 },
            { shape: "label", x: 538, y: 130, text: "use healthcare &", color: "white", beat: 3 },
            { shape: "label", x: 538, y: 150, text: "school education", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 14 · Role of the Tertiary Sector",
          text: "Even though tertiary workers do not produce raw goods or factory objects, Primary and Secondary sectors cannot grow without them: transport, warehouses, banking, retail vendors, communication, healthcare, and education keep the whole economy moving."
        },
        beats: [
          beat("Could a dairy farm or automobile factory survive without the Tertiary Sector? Never! Let us see why services are the connecting engine of the economy.", "Could farms or factories survive without the tertiary sector? No—services connect every part of the economy."),
          beat("Farms grow perishable vegetables and milk, while factories assemble tractors and notebooks—yet those goods sit uselessly on the floor without financing, storage, and transport.", "Farms and factories produce goods, yet those goods cannot reach markets without loans, storage, and transport."),
          beat("Tertiary services bridge that gap: trucks, trains, air cargo, and cold warehouses preserve and move goods; banks lend money; retail shops sell products; and mobile/IT networks coordinate orders.", "Trucks, trains, warehouses, banks, retail shops, and mobile networks move, store, finance, and sell those goods."),
          beat("Meanwhile, schools, hospitals, and repair services keep workers skilled and healthy—helping families in both villages and cities thrive!", "Meanwhile, schools, hospitals, and repair workers keep citizens healthy and skilled across India.")
        ],
        cues: [
          { b: 0, text: "Tertiary links all economic sectors" },
          { b: 1, text: "Goods stall without storage & buyers" },
          { b: 2, text: "Transport, warehouses, banks & shops" },
          { b: 3, text: "Education & healthcare build human skill" }
        ]
      },
      {
        id: "ch14-l2-5",
        section: "14.5",
        sectionTitle: "Why Cooperatives Like AMUL Transform Farmers' Lives",
        pill: "5. Cooperative Power",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "How AMUL Solved Middlemen Exploitation",
          items: [
            "1. Pool Village Milk (No Middlemen)",
            "2. Chill, Pasteurise & Make Goods",
            "3. Refrigerated Delivery & Fair Pay"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 14 · Why Cooperatives Matter",
          text: "A cooperative is a group owned and managed collectively by its members. By pooling village milk and owning processing and distribution jointly, AMUL eliminated middlemen, empowered women dairy farmers, and created steady prosperity."
        },
        beats: [
          beat("What makes a cooperative like AMUL so special compared to an ordinary private factory? Collective ownership by the producers themselves!", "What makes a cooperative like AMUL special is that the farmers themselves own and manage it together."),
          beat("Step 1 — Pool Supply & Cut Middlemen: Before 1946, individual farmers had weak bargaining power and had to accept low prices before milk spoiled. By pooling milk into village cooperatives, farmers gained collective strength.", "Step one: pooling village milk replaced weak individual selling with collective strength and eliminated middlemen."),
          beat("Step 2 — Own the Secondary Factory: Under Tribhuvandas Patel and Dr. Verghese Kurien, farmers built their own chilling and processing plants—turning excess milk into butter, cheese, ghee, and milk powder so nothing spoiled!", "Step two: farmers jointly ran pasteurising and dairy factories, converting excess milk into butter, cheese, and milk powder."),
          beat("Step 3 — Share Tertiary Profits & Empower Women: Selling across India and abroad through trucks, trains, and retail stores brought higher, steady incomes straight back to farming families and gave village women financial independence.", "Step three: nationwide transport and retail sales returned fair profits directly to farming families and empowered rural women.")
        ],
        cues: [
          { b: 0, text: "Cooperative = collective farmer ownership" },
          { b: 1, text: "Step 1: Pool milk & remove middlemen" },
          { b: 2, text: "Step 2: Process surplus into dairy goods" },
          { b: 3, text: "Step 3: Fair profits & women empowerment" }
        ]
      },
      {
        id: "ch14-l2-6",
        section: "14.6",
        sectionTitle: "Complete Synthesis: Sector Chains & Sustainable Choices",
        pill: "6. Full Chain",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Tracing Every Product & Protecting Resources",
          center: "All 3 Sectors + Care",
          items: [
            "Primary Extracts Nature's Base",
            "Secondary Manufactures Goods",
            "Tertiary Moves & Sells Outputs",
            "One Breakdown Stops Chain",
            "Recycle Paper: Save 17 Trees"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 14 · Let's Explore & Don't Miss Out",
          text: "From butter and cheese to textbooks, no product reaches us without Primary, Secondary, and Tertiary interdependence. If one sector fails—like unrefrigerated milk spoiling—the chain breaks; and recycling paper saves 17 trees per tonne plus 70% energy and water."
        },
        beats: [
          beat("Think about the 'What would happen if...' questions across Chapter 14: if truck drivers strike, or factories lack milk, or farmers lose grazing land, every single sector feels the shock!", "If transport stops, factories stall, or farms fail, every other sector immediately feels the shock because all three are interdependent."),
          beat("Whenever you inspect any everyday item—a cotton shirt, a loaf of bread, AMUL butter, or a textbook—trace all three links: nature's raw input, factory processing, and service delivery.", "For any everyday item—bread, cotton cloth, butter, or a textbook—you can trace primary input, secondary processing, and tertiary delivery."),
          beat("Notice also how primary resources like trees are precious. In the textbook's 'Don't Miss Out' box, recycling one tonne of used paper saves 17 trees and 2.5 cubic metres of landfill space!", "Primary resources like forests are precious: recycling one tonne of used paper saves seventeen trees and landfill space."),
          beat("It also uses 70 percent less energy and water than turning fresh wood pulp into paper—proving that smart secondary recycling and responsible consumption keep all three sectors sustainable!", "Paper recycling also cuts energy and water use by seventy percent, making our three-sector economy sustainable.")
        ],
        cues: [
          { b: 0, text: "Sectors depend on each other like links" },
          { b: 1, text: "Trace bread, cloth, butter & textbooks" },
          { b: 2, text: "Recycle 1 tonne paper = save 17 trees" },
          { b: 3, text: "70% less energy & water via recycling" }
        ]
      }
    ]
  }
};
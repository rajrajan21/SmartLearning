import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SST_CH3 = {
  id: "cbse-6-social-science-landforms-and-life",
  chapter: "landforms-and-life",
  title: "Landforms and Life",
  textbookRef: "NCERT Class 6 Exploring Society: India and Beyond · Ch. 3 Landforms and Life",
  levels: {
    "1": [
      {
        id: "sst-ch3-l1-s1",
        section: "3.1",
        sectionTitle: "What Are Landforms?",
        pill: "1. Three Major Landforms",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Mountains, Plateaus and Plains",
          marks: [
            { shape: "line", x1: 20, y1: 180, x2: 700, y2: 180, color: "white", beat: 0 },
            { shape: "polygon", points: [[60, 180], [160, 45], [260, 180]], color: "cyan", beat: 1 },
            { shape: "polygon", points: [[135, 80], [160, 45], [185, 80]], color: "white", beat: 1 },
            { shape: "label", x: 160, y: 32, text: "Mountains (Steep & High)", color: "cyan", beat: 1 },
            { shape: "polygon", points: [[280, 180], [315, 105], [445, 105], [480, 180]], color: "yellow", beat: 2 },
            { shape: "label", x: 380, y: 92, text: "Plateau (Flat Top)", color: "yellow", beat: 2 },
            { shape: "rect", x: 490, y: 158, w: 195, h: 22, color: "green", beat: 3 },
            { shape: "line", x1: 240, y1: 165, x2: 670, y2: 165, color: "cyan", beat: 3 },
            { shape: "label", x: 585, y: 145, text: "Plains (<= 300 m)", color: "green", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Sec. 3.1 (p. 41–43)",
          text: "A landform is a physical feature on Earth's surface shaped over millions of years. Travelling from Chhota Nagpur to Prayagraj and Almora reveals the three major categories: mountains, plateaus and plains."
        },
        beats: [
          beat(
            "A landform is a natural physical feature on the Earth's surface, shaped slowly over millions of years. The Atharva Veda's Bhumi Sukta celebrates Earth's many heights, slopes and great plains.",
            "A landform is a natural physical feature on the Earth's surface, shaped slowly over millions of years. The Atharva Veda's Bhumi Sukta celebrates Earth's many heights, slopes and great plains."
          ),
          beat(
            "Mountains rise much higher than surrounding land with a broad base, steep slopes and a narrow summit. At high altitudes, solid precipitation falls as snow or hail and feeds rivers when summer snow melts.",
            "Mountains rise much higher than surrounding land with a broad base, steep slopes and a narrow summit. At high altitudes, solid precipitation falls as snow or hail and feeds rivers when summer snow melts."
          ),
          beat(
            "Plateaus are elevated tablelands that rise steeply from surrounding land and have a mostly flat top, such as Jharkhand's Chhota Nagpur Plateau.",
            "Plateaus are elevated tablelands that rise steeply from surrounding land and have a mostly flat top, such as Jharkhand's Chhota Nagpur Plateau."
          ),
          beat(
            "Plains, like Prayagraj on the Ganga Plain, are extensive flat or gently rolling lands generally not more than 300 m above sea level. Each landform supports distinct climates, flora, fauna and human populations.",
            "Plains, like Prayagraj on the Ganga Plain, are extensive flat or gently rolling lands generally not more than three hundred metres above sea level. Each landform supports distinct climates, flora, fauna and human populations."
          )
        ],
        cues: [
          { b: 0, text: "Landforms shape Earth's surface over millions of years" },
          { b: 1, text: "Mountains: broad base, steep slopes, high altitude snow" },
          { b: 2, text: "Plateaus: raised flat-topped highlands with steep sides" },
          { b: 3, text: "Plains: broad flat lowlands under 300 m above sea level" }
        ]
      },
      {
        id: "sst-ch3-l1-s2",
        section: "3.2",
        sectionTitle: "Mountains & World Ranges",
        pill: "2. Mountains & Ranges",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Young Mountains vs Old Mountains & Hills",
          leftHeader: "Young & High Mountains",
          rightHeader: "Old & Lower Highlands",
          pairs: [
            { left: "Himalayas: sharp, tall, rising", right: "Aravalli Range: worn & rounded" },
            { left: "Everest 8,849 m; Kanchenjunga", right: "Hills: gentler slopes, lower" },
            { left: "Ranges: Andes, Alps; Kilimanjaro", right: "Anamudi: South India highest" }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Sec. 3.2 (p. 43–46)",
          text: "Most mountains belong to long ranges such as the Himalayas (Asia), Alps (Europe) and Andes (South America). Young mountains like the Himalayas have sharp peaks; old ranges like the Aravallis are rounded by erosion."
        },
        beats: [
          beat(
            "Most mountains form long chains called ranges: the Himalayas in Asia, the Alps in Europe (highest peak Mont Blanc) and the Andes in South America (highest peak Mount Aconcagua). Mount Kilimanjaro in eastern Africa is an isolated mountain, while Anamudi in Kerala is South India's highest peak.",
            "Most mountains form long chains called ranges: the Himalayas in Asia, the Alps in Europe with Mont Blanc, and the Andes in South America with Mount Aconcagua. Mount Kilimanjaro in eastern Africa is an isolated mountain, while Anamudi in Kerala is South India's highest peak."
          ),
          beat(
            "The Himalayas hold the world's highest peaks, including Mount Everest at 8,849 m and Kanchenjunga at 8,586 m. Because the Himalayas formed recently in Earth's history, they are young mountains with tall, sharp peaks that are still rising.",
            "The Himalayas hold the world's highest peaks, including Mount Everest at eight thousand eight hundred forty-nine metres and Kanchenjunga at eight thousand five hundred eighty-six metres. Because the Himalayas formed recently in Earth's history, they are young mountains with tall, sharp peaks that are still rising."
          ),
          beat(
            "By contrast, older ranges like the Aravalli Range have shorter, rounded peaks worn down by erosion over millions of years. Highlands that are lower than mountains with gentler slopes and rounded tops are called hills.",
            "By contrast, older ranges like the Aravalli Range have shorter, rounded peaks worn down by erosion over millions of years. Highlands that are lower than mountains with gentler slopes and rounded tops are called hills."
          )
        ],
        cues: [
          { b: 0, text: "Ranges: Himalayas, Alps, Andes; isolated Kilimanjaro; Anamudi" },
          { b: 1, text: "Young mountains (Himalayas): sharp peaks, Everest 8,849 m" },
          { b: 2, text: "Old mountains (Aravalli): eroded; hills have gentler slopes" }
        ]
      },
      {
        id: "sst-ch3-l1-s3",
        section: "3.3",
        sectionTitle: "Mountain Environment & Life",
        pill: "3. Mountain Life & Hazards",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Mountain Ecosystems, Livelihoods & Challenges",
          center: "Mountain Life",
          items: [
            "Flora: Conifers (pine, fir, deodar) & alpine moss/lichen",
            "Fauna: Yak, snow leopard, ibex, tahr, golden eagle",
            "Work: Terrace farming, herding, tourism & pilgrimages",
            "Hazards: Avalanches, landslides, cloudbursts & flash floods"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Sec. 3.3 (p. 46–51)",
          text: "Montane forests of conifers give way higher up to grasses, mosses and lichens. People practise terrace farming and herding, welcome pilgrims and climbers like Bachendri Pal and Arunima Sinha, and face hazards like landslides and avalanches."
        },
        beats: [
          beat(
            "Mountain slopes grow montane forests of tall, cone-shaped conifers—pines, firs, spruce and deodar—whose pointed leaves shed snow. Above the tree line, only grasses, mosses and lichens survive, sheltering wildlife like the yak, snow leopard, ibex, Himalayan tahr, black bear and golden eagle.",
            "Mountain slopes grow montane forests of tall, cone-shaped conifers such as pines, firs, spruce and deodar, whose pointed leaves shed snow. Above the tree line, only grasses, mosses and lichens survive, sheltering wildlife like the yak, snow leopard, ibex, Himalayan tahr, black bear and golden eagle."
          ),
          beat(
            "Because steep slopes make regular farming tough, people cut steps into slopes for terrace farming, graze herds of sheep and yaks, and earn income from tourism and pilgrimage. Bachendri Pal (1984) was the first Indian woman to climb Everest, and she trained Arunima Sinha, who scaled Everest in 2013 after losing a leg.",
            "Because steep slopes make regular farming tough, people cut steps into slopes for terrace farming, graze herds of sheep and yaks, and earn income from tourism and pilgrimage. Bachendri Pal in nineteen eighty-four was the first Indian woman to climb Everest, and she trained Arunima Sinha, who scaled Everest in twenty thirteen after losing a leg."
          ),
          beat(
            "Traditional communities revere peaks as sacred: Tibetans worship Everest as Chomolungma ('Mother Goddess of the World'), Nepalis call it Sagarmatha ('Goddess of the Sky'), and Mount Kailash is sacred to Hinduism, Buddhism, Jainism and Bon.",
            "Traditional communities revere peaks as sacred: Tibetans worship Everest as Chomolungma, meaning Mother Goddess of the World, Nepalis call it Sagarmatha, meaning Goddess of the Sky, and Mount Kailash is sacred to Hinduism, Buddhism, Jainism and Bon."
          ),
          beat(
            "Mountain life also brings serious natural and human-made hazards: freezing weather, heavy snowfall, avalanches of sliding snow and ice, landslides of earth and rock, cloudbursts, flash floods, and damage from uncontrolled tourism.",
            "Mountain life also brings serious natural and human-made hazards: freezing weather, heavy snowfall, avalanches of sliding snow and ice, landslides of earth and rock, cloudbursts, flash floods, and damage from uncontrolled tourism."
          )
        ],
        cues: [
          { b: 0, text: "Montane conifers & alpine fauna (yak, snow leopard, ibex)" },
          { b: 1, text: "Terrace farming, herding, tourism; Bachendri Pal & Arunima Sinha" },
          { b: 2, text: "Sacred peaks: Chomolungma, Sagarmatha & Mount Kailash" },
          { b: 3, text: "Hazards: avalanches, landslides, cloudbursts, flash floods" }
        ]
      },
      {
        id: "sst-ch3-l1-s4",
        section: "3.4",
        sectionTitle: "Plateaus: Elevated Tablelands",
        pill: "4. Plateaus & Minerals",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Plateaus: Minerals, Soils & Waterfalls",
          marks: [
            { shape: "polygon", points: [[40, 175], [85, 70], [450, 70], [490, 175]], color: "yellow", beat: 0 },
            { shape: "label", x: 265, y: 55, text: "Elevated Flat Surface (Tibetan / Deccan)", color: "yellow", beat: 0 },
            { shape: "rect", x: 120, y: 110, w: 120, h: 45, color: "pink", beat: 1 },
            { shape: "label", x: 180, y: 137, text: "Iron, Coal, Gold", color: "white", beat: 1 },
            { shape: "rect", x: 280, y: 70, w: 150, h: 18, color: "green", beat: 2 },
            { shape: "label", x: 355, y: 103, text: "Lava Black vs Laterite Soil", color: "green", beat: 2 },
            { shape: "line", x1: 465, y1: 70, x2: 520, y2: 175, color: "cyan", beat: 3 },
            { shape: "circle", cx: 525, cy: 175, r: 10, color: "cyan", beat: 3 },
            { shape: "label", x: 590, y: 120, text: "Hundru, Jog, Nohkalikai", color: "cyan", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Sec. 3.4 (p. 51–52)",
          text: "Plateaus are raised flat-topped landforms with steep slopes, from the Tibetan Plateau ('Roof of the World') to the ancient volcanic Deccan Plateau. Known as 'storehouses of minerals', they also host spectacular waterfalls."
        },
        beats: [
          beat(
            "A plateau rises above surrounding land with a mostly flat top and steep sides. The Tibetan Plateau—averaging 4,500 m high and stretching 2,500 km—is the largest and highest ('Roof of the World'), while India's Deccan Plateau is one of the oldest, formed by ancient volcanic activity.",
            "A plateau rises above surrounding land with a mostly flat top and steep sides. The Tibetan Plateau, averaging four thousand five hundred metres high and stretching two thousand five hundred kilometres, is the largest and highest, nicknamed the Roof of the World, while India's Deccan Plateau is one of the oldest, formed by ancient volcanic activity."
          ),
          beat(
            "Plateaus are called 'storehouses of minerals', making mining a major occupation. India's Chhota Nagpur Plateau holds huge reserves of iron, coal and manganese, while the East African Plateau is famous for gold and diamond mining.",
            "Plateaus are called storehouses of minerals, making mining a major occupation. India's Chhota Nagpur Plateau holds huge reserves of iron, coal and manganese, while the East African Plateau is famous for gold and diamond mining."
          ),
          beat(
            "Many plateaus have rocky or weathered laterite soils that are less fertile for farming than plains. However, volcanic lava plateaus like parts of the Deccan have rich black soil that supports thriving crops.",
            "Many plateaus have rocky or weathered laterite soils that are less fertile for farming than plains. However, volcanic lava plateaus like parts of the Deccan have rich black soil that supports thriving crops."
          ),
          beat(
            "Rivers plunging off steep plateau edges create famous waterfalls: Victoria Falls on the Zambezi River in southern Africa, Hundru Falls on the Subarnarekha in Chhota Nagpur, Jog Falls on the Sharavati in the Western Ghats, and Meghalaya's 340 m Nohkalikai Falls.",
            "Rivers plunging off steep plateau edges create famous waterfalls: Victoria Falls on the Zambezi River in southern Africa, Hundru Falls on the Subarnarekha in Chhota Nagpur, Jog Falls on the Sharavati in the Western Ghats, and Meghalaya's three hundred forty metre Nohkalikai Falls."
          )
        ],
        cues: [
          { b: 0, text: "Tibetan ('Roof of the World') & ancient volcanic Deccan Plateau" },
          { b: 1, text: "Mineral storehouses: iron, coal, manganese; gold & diamonds" },
          { b: 2, text: "Rocky/laterite soil vs fertile volcanic black lava soil" },
          { b: 3, text: "Waterfalls: Hundru, Jog, Nohkalikai (340 m) & Victoria Falls" }
        ]
      },
      {
        id: "sst-ch3-l1-s5",
        section: "3.5",
        sectionTitle: "Plains & Fertile Floodplains",
        pill: "5. Plains & Rivers",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "How River Plains Support Life & Face Pressures",
          items: [
            "1. Sediments: Ganga, Indus & Brahmaputra deposit fertile alluvium",
            "2. Life: 40 crore in Ganga Plain; crops, irrigation & boat transport",
            "3. Strain: Groundwater depletion, crowding & river pollution"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Sec. 3.5 (p. 53–56)",
          text: "Plains lie mostly under 300 m above sea level. Rivers deposit rock, sand and silt sediments to build fertile floodplains like the Ganga, Indus and Brahmaputra plains, supporting dense populations, farming and river transport."
        },
        beats: [
          beat(
            "Plains are vast flat or gently undulating lands under 300 m above sea level, free of big hills or deep valleys. In India, the Indus, Ganga and Brahmaputra rivers shape great plains where early civilisations and modern cities thrive.",
            "Plains are vast flat or gently undulating lands under three hundred metres above sea level, free of big hills or deep valleys. In India, the Indus, Ganga and Brahmaputra rivers shape great plains where early civilisations and modern cities thrive."
          ),
          beat(
            "Step one: rivers starting in the Himalayas collect rock, sand and silt—called sediments—and deposit them across floodplains as rich alluvial soil ideal for agriculture.",
            "Step one: rivers starting in the Himalayas collect rock, sand and silt, called sediments, and deposit them across floodplains as rich alluvial soil ideal for agriculture."
          ),
          beat(
            "Step two: around 40 crore people—over one-fourth of India's population—live in the Ganga Plain, growing rice, wheat, maize, barley, millets, cotton, jute and hemp, fishing, using irrigation canals and groundwater, and travelling by river boats.",
            "Step two: around forty crore people, over one-fourth of India's population, live in the Ganga Plain, growing rice, wheat, maize, barley, millets, cotton, jute and hemp, fishing, using irrigation canals and groundwater, and travelling by river boats."
          ),
          beat(
            "Step three: heavy pumping of groundwater for irrigation has caused groundwater depletion, while dense populations and waste threaten rivers with serious pollution.",
            "Step three: heavy pumping of groundwater for irrigation has caused groundwater depletion, while dense populations and waste threaten rivers with serious pollution."
          )
        ],
        cues: [
          { b: 0, text: "Plains (< 300 m): Indus, Ganga & Brahmaputra river systems" },
          { b: 1, text: "Step 1: Himalayan sediments build fertile alluvial floodplains" },
          { b: 2, text: "Step 2: 40 crore people, diverse crops, irrigation & river boats" },
          { b: 3, text: "Step 3: Groundwater depletion, overcrowding & river pollution" }
        ]
      },
      {
        id: "sst-ch3-l1-s6",
        section: "3.6",
        sectionTitle: "Deserts, Coasts & Resilience",
        pill: "6. Deserts & Five Tinais",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Beyond the Big Three: Deserts, Coasts & Culture",
          center: "Human Resilience",
          items: [
            "Hot Deserts: Thar (India) & Sahara (Africa)",
            "Cold Deserts: Gobi (Asia) & Antarctica",
            "Coasts & Islands: Fishing, seafaring & ports",
            "Sangam Five Tinais: Kurinji, Mullai, Marudam, Neydal, Palai"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Sec. 3.6 (p. 56–57)",
          text: "Beyond mountains, plateaus and plains, dry deserts (hot like the Thar and Sahara, cold like the Gobi) and coastal regions show human resilience. Ancient Tamil Sangam poetry classified life into five tinais."
        },
        beats: [
          beat(
            "Earth's surface also includes deserts—vast dry expanses with very little precipitation and unique plants and animals. Hot deserts include the Thar Desert in northwest India and the Sahara in Africa, while the Gobi Desert in Asia (and Antarctica) are cold deserts.",
            "Earth's surface also includes deserts, vast dry expanses with very little precipitation and unique plants and animals. Hot deserts include the Thar Desert in northwest India and the Sahara in Africa, while the Gobi Desert in Asia and Antarctica are cold deserts."
          ),
          beat(
            "Despite harsh heat, cold or scarce water, communities across deserts, coasts and islands show remarkable resilience—adapting homes, migration routes and livelihoods, and preserving rich folk songs and legends in the Thar Desert.",
            "Despite harsh heat, cold or scarce water, communities across deserts, coasts and islands show remarkable resilience, adapting homes, migration routes and livelihoods, and preserving rich folk songs and legends in the Thar Desert."
          ),
          beat(
            "Ancient Tamil Sangam poetry captured how landforms shape livelihoods and culture through five tinais: Kurinji (mountains, hunting/gathering), Mullai (forests/grasslands, cattle rearing), Marudam (fertile plains, farming), Neydal (coasts, fishing and seafaring) and Palai (arid deserts, journeying).",
            "Ancient Tamil Sangam poetry captured how landforms shape livelihoods and culture through five tinais: Kurinji for mountains with hunting and gathering, Mullai for forests and grasslands with cattle rearing, Marudam for fertile plains with farming, Neydal for coasts with fishing and seafaring, and Palai for arid deserts with journeying."
          )
        ],
        cues: [
          { b: 0, text: "Hot deserts (Thar, Sahara) vs cold deserts (Gobi, Antarctica)" },
          { b: 1, text: "Resilience: desert folk songs, coastal fishing & island adaptation" },
          { b: 2, text: "Five tinais link mountains, forests, plains, coasts & deserts to life" }
        ]
      }
    ],
    "2": [
      {
        id: "sst-ch3-l2-s1",
        section: "3.2",
        sectionTitle: "Mountain Formation & Biodiversity",
        pill: "1. Young vs Old Mountains",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Altitude Zones & Mountain Age",
          marks: [
            { shape: "polygon", points: [[50, 185], [185, 35], [320, 185]], color: "cyan", beat: 0 },
            { shape: "polygon", points: [[148, 80], [185, 35], [222, 80]], color: "white", beat: 0 },
            { shape: "label", x: 185, y: 22, text: "Young: Himalayas (Sharp & Rising)", color: "cyan", beat: 0 },
            { shape: "line", x1: 85, y1: 145, x2: 285, y2: 145, color: "green", beat: 1 },
            { shape: "line", x1: 120, y1: 105, x2: 250, y2: 105, color: "yellow", beat: 1 },
            { shape: "label", x: 350, y: 145, text: "Montane Conifers (Pine, Fir, Deodar)", color: "green", beat: 1 },
            { shape: "label", x: 350, y: 105, text: "Alpine Grasses, Mosses & Lichens", color: "yellow", beat: 1 },
            { shape: "polygon", points: [[460, 185], [520, 125], [580, 125], [640, 185]], color: "pink", beat: 2 },
            { shape: "label", x: 550, y: 170, text: "Old: Aravalli (Eroded)", color: "pink", beat: 2 },
            { shape: "label", x: 460, y: 55, text: "Kalidasa: Lord of Mountains", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Sec. 3.2–3.3 (p. 44–48)",
          text: "Young mountains like the Himalayas are still growing taller, whereas ancient ranges like the Aravallis were rounded by erosion. Kalidasa's Kumarasambhava praises the Himalayas for shaking deodars and feeding the Ganga."
        },
        beats: [
          beat(
            "Mountains take shape over millions of years. Young mountains such as the Himalayas and the Andes (with Mount Aconcagua) formed more recently in Earth's history, leaving tall, jagged peaks; the Himalayas are still slowly rising today.",
            "Mountains take shape over millions of years. Young mountains such as the Himalayas and the Andes with Mount Aconcagua formed more recently in Earth's history, leaving tall, jagged peaks; the Himalayas are still slowly rising today."
          ),
          beat(
            "Temperature drops with altitude, creating clear vegetation zones: lower slopes hold montane conifer forests (pine, fir, spruce, deodar) shaped like cones to shed snow, while higher slopes support only hardy grasses, mosses and lichens below permanent snow.",
            "Temperature drops with altitude, creating clear vegetation zones: lower slopes hold montane conifer forests of pine, fir, spruce and deodar shaped like cones to shed snow, while higher slopes support only hardy grasses, mosses and lichens below permanent snow."
          ),
          beat(
            "Old mountains like India's Aravalli Range have stood for far longer, so wind, rain and ice erosion wore their sharp summits down into gentler, rounded peaks—similar to lower hills.",
            "Old mountains like India's Aravalli Range have stood for far longer, so wind, rain and ice erosion wore their sharp summits down into gentler, rounded peaks, similar to lower hills."
          ),
          beat(
            "Over 1,500 years ago, the Sanskrit poet Kalidasa opened Kumarasambhava by praising the Himalayas as 'Lord of mountains', stretching from western to eastern oceans and cooling mountain dwellers with winds carrying spray from the descending Ganga.",
            "Over one thousand five hundred years ago, the Sanskrit poet Kalidasa opened Kumarasambhava by praising the Himalayas as Lord of mountains, stretching from western to eastern oceans and cooling mountain dwellers with winds carrying spray from the descending Ganga."
          )
        ],
        cues: [
          { b: 0, text: "Tectonic uplift builds young sharp peaks (Himalayas, Andes)" },
          { b: 1, text: "Altitude zones: montane conifers -> alpine moss -> snow" },
          { b: 2, text: "Long erosion rounds old mountains like the Aravalli Range" },
          { b: 3, text: "Kalidasa's Kumarasambhava links Himalayas, deodars & Ganga" }
        ]
      },
      {
        id: "sst-ch3-l2-s2",
        section: "3.3",
        sectionTitle: "Mountain Culture, Courage & Hazards",
        pill: "2. Courage & Fragility",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "Balancing Human Spirit & Fragile Mountain Ecosystems",
          items: [
            "1. Adaptation & Courage: Terrace farming, herding, Pal & Sinha",
            "2. Sacred Reverence: Chomolungma, Sagarmatha & Mount Kailash",
            "3. Fragile Risks: Avalanches, cloudbursts & excess tourism"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Sec. 3.3 (p. 48–51)",
          text: "People adapt to rugged slopes through terrace farming, herding and tourism, yet must guard against avalanches, landslides, cloudbursts, flash floods and environmental stress from uncontrolled tourism."
        },
        beats: [
          beat(
            "Living in the mountains demands skill and determination: farmers carve flat terraces into slopes, herders move flocks across pastures, and mountaineers push human limits on high peaks.",
            "Living in the mountains demands skill and determination: farmers carve flat terraces into slopes, herders move flocks across pastures, and mountaineers push human limits on high peaks."
          ),
          beat(
            "Step one: inspiring climbers prove human resilience—Bachendri Pal led women's expeditions and became the first Indian woman atop Mount Everest in 1984 (Padma Shri 1984, Padma Bhushan 2019), later mentoring Arunima Sinha, who climbed Everest in 2013 and every continent's highest peak including Mount Vinson in Antarctica.",
            "Step one: inspiring climbers prove human resilience. Bachendri Pal led women's expeditions and became the first Indian woman atop Mount Everest in nineteen eighty-four, winning the Padma Shri and later the Padma Bhushan, and mentored Arunima Sinha, who climbed Everest in twenty thirteen and every continent's highest peak including Mount Vinson in Antarctica."
          ),
          beat(
            "Step two: reverence helps protect nature—traditional communities worship sacred summits like Everest (Chomolungma in Tibetan, Sagarmatha in Nepali) and Mount Kailash, revered across Hinduism, Buddhism, Jainism and Bon.",
            "Step two: reverence helps protect nature. Traditional communities worship sacred summits like Everest, called Chomolungma in Tibetan and Sagarmatha in Nepali, and Mount Kailash, revered across Hinduism, Buddhism, Jainism and Bon."
          ),
          beat(
            "Step three: fragile slopes face severe hazards—melting snow triggers avalanches, heavy rain causes cloudbursts, flash floods and landslides, and uncontrolled tourism brings traffic, garbage and water shortages.",
            "Step three: fragile slopes face severe hazards. Melting snow triggers avalanches, heavy rain causes cloudbursts, flash floods and landslides, and uncontrolled tourism brings traffic, garbage and water shortages."
          )
        ],
        cues: [
          { b: 0, text: "Mountain life balances rugged terrain with human grit" },
          { b: 1, text: "Step 1: Bachendri Pal (1984) & Arunima Sinha (2013, 7 summits)" },
          { b: 2, text: "Step 2: Sacred peaks revered across four faiths at Kailash" },
          { b: 3, text: "Step 3: Avalanches, landslides, cloudbursts & tourism strain" }
        ]
      },
      {
        id: "sst-ch3-l2-s3",
        section: "3.4",
        sectionTitle: "Plateau Geology, Soils & Falls",
        pill: "3. Plateaus: Minerals & Soil",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Plateau Soils, Minerals & Waterfalls",
          leftHeader: "Plateau Soils & Waterfalls",
          rightHeader: "Plateau Mineral Storehouses",
          pairs: [
            { left: "Rocky & laterite: less fertile", right: "Chhota Nagpur: iron, coal, ore" },
            { left: "Deccan lava: rich black soil", right: "East Africa: gold and diamonds" },
            { left: "Hundru, Jog, Nohkalikai (340 m)", right: "Victoria Falls on Zambezi River" }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Sec. 3.4 (p. 51–52)",
          text: "Plateau environments vary widely: rocky or weathered laterite soils limit farming compared to plains, whereas volcanic lava plateaus hold rich black soil. Steep escarpments form dramatic waterfalls and expose mineral wealth."
        },
        beats: [
          beat(
            "Like mountains, plateaus can be young or old, ranging from hundreds to thousands of metres high. While rocky or laterite plateau soils are generally less fertile for crops than alluvial plains, volcanic lava plateaus like the Deccan contain fertile black soil.",
            "Like mountains, plateaus can be young or old, ranging from hundreds to thousands of metres high. While rocky or laterite plateau soils are generally less fertile for crops than alluvial plains, volcanic lava plateaus like the Deccan contain fertile black soil."
          ),
          beat(
            "Because ancient rocks lie close to the surface, plateaus are true 'storehouses of minerals'. Major mines operate in Jharkhand's Chhota Nagpur Plateau (rich in iron, coal and manganese) and the East African Plateau (famous for gold and diamonds).",
            "Because ancient rocks lie close to the surface, plateaus are true storehouses of minerals. Major mines operate in Jharkhand's Chhota Nagpur Plateau, rich in iron, coal and manganese, and the East African Plateau, famous for gold and diamonds."
          ),
          beat(
            "Where rivers cross the steep edges of plateaus, they plunge into spectacular waterfalls—such as Hundru Falls (Subarnarekha River), Jog Falls (Sharavati River), Nohkalikai Falls dropping 340 m from the Cherrapunji Plateau, and Victoria Falls on the Zambezi.",
            "Where rivers cross the steep edges of plateaus, they plunge into spectacular waterfalls, such as Hundru Falls on the Subarnarekha River, Jog Falls on the Sharavati River, Nohkalikai Falls dropping three hundred forty metres from the Cherrapunji Plateau, and Victoria Falls on the Zambezi."
          )
        ],
        cues: [
          { b: 0, text: "Rocky/laterite plateau soil vs fertile volcanic black soil" },
          { b: 1, text: "Mining wealth: Chhota Nagpur (iron/coal) & East Africa (gold)" },
          { b: 2, text: "Steep edges create Hundru, Jog, Nohkalikai & Victoria Falls" }
        ]
      },
      {
        id: "sst-ch3-l2-s4",
        section: "3.5",
        sectionTitle: "Floodplain Agriculture & Pressures",
        pill: "4. Ganga Plain Pressures",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "From Mountain Snowmelt to Ganga Plain Sustainability",
          items: [
            "1. River Network: Ganga + Yamuna & Ghagara feed alluvial plains",
            "2. Dense Settlement: Ancient cities to 40 crore people today",
            "3. Modern Challenge: Canal/well irrigation lowers groundwater"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Sec. 3.5 (p. 48, 53–56)",
          text: "The nearly 2,500 km Ganga and its tributaries like the Yamuna and Ghagara nourish India's most populous plain. Shifting from rainfed crops to groundwater irrigation boosted harvests but depleted water tables alongside pollution."
        },
        beats: [
          beat(
            "Flat plains with fertile soil and steady water have cradled civilisations for millennia—from the Indus, Ganga and Brahmaputra plains in India to the Nile, Yangtze and Mississippi plains worldwide.",
            "Flat plains with fertile soil and steady water have cradled civilisations for millennia, from the Indus, Ganga and Brahmaputra plains in India to the Nile, Yangtze and Mississippi plains worldwide."
          ),
          beat(
            "Step one: flowing nearly 2,500 km from the Himalayas, the Ganga gathers water and sediments from major tributaries like the Yamuna and Ghagara, renewing fertile soil across northern and eastern India.",
            "Step one: flowing nearly two thousand five hundred kilometres from the Himalayas, the Ganga gathers water and sediments from major tributaries like the Yamuna and Ghagara, renewing fertile soil across northern and eastern India."
          ),
          beat(
            "Step two: easy flat terrain for roads, railways and river boats—still vital along stretches of the Ganga—supports about 40 crore people growing food and fibre crops, while river sources and confluences remain deeply sacred.",
            "Step two: easy flat terrain for roads, railways and river boats, still vital along stretches of the Ganga, supports about forty crore people growing food and fibre crops, while river sources and confluences remain deeply sacred."
          ),
          beat(
            "Step three: moving from rainfed farming to heavy canal and tubewell irrigation raised yields but caused severe groundwater depletion, compounded by overcrowding and industrial or domestic river pollution.",
            "Step three: moving from rainfed farming to heavy canal and tubewell irrigation raised yields but caused severe groundwater depletion, compounded by overcrowding and industrial or domestic river pollution."
          )
        ],
        cues: [
          { b: 0, text: "Fertile floodplains nurtured Earth's earliest civilisations" },
          { b: 1, text: "Step 1: Ganga (2,500 km) + Yamuna & Ghagara deposit silt" },
          { b: 2, text: "Step 2: Boats, roads & sacred confluences serve 40 crore people" },
          { b: 3, text: "Step 3: Tubewell irrigation depletes groundwater; pollution rises" }
        ]
      },
      {
        id: "sst-ch3-l2-s5",
        section: "3.6",
        sectionTitle: "Deserts, Coasts & The Five Tinais",
        pill: "5. Landscapes & Livelihoods",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Ancient Tamil Five Tinais & Human Adaptation",
          leftHeader: "Tamil Tinai & Landscape",
          rightHeader: "Main Occupation & Adaptation",
          pairs: [
            { left: "Kurinji (hills) & Mullai (forest)", right: "Hunting, gathering; cattle care" },
            { left: "Marudam (plains) & Neydal (coast)", right: "Crop farming; fishing, seafaring" },
            { left: "Palai (arid) & Thar/Gobi deserts", right: "Journeying, herding, folk lore" }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Sec. 3.6 (p. 56–57)",
          text: "Resilience is the capacity to adapt to and overcome challenges. From hot Thar and Sahara deserts to the cold Gobi, and across the five Sangam tinais, geography shapes occupations, poetry and culture."
        },
        beats: [
          beat(
            "Deserts receive minimal precipitation and test human endurance—whether scorching hot like India's Thar and Africa's Sahara, or freezing cold like Asia's Gobi and Antarctica. Yet communities adapt, weaving desert life into Thar folk songs and legends.",
            "Deserts receive minimal precipitation and test human endurance, whether scorching hot like India's Thar and Africa's Sahara, or freezing cold like Asia's Gobi and Antarctica. Yet communities adapt, weaving desert life into Thar folk songs and legends."
          ),
          beat(
            "Along coastal plains and islands, proximity to oceans creates a maritime lifestyle centred on fishing, boatbuilding and seafaring trade, complementing inland farming in fertile river valleys.",
            "Along coastal plains and islands, proximity to oceans creates a maritime lifestyle centred on fishing, boatbuilding and seafaring trade, complementing inland farming in fertile river valleys."
          ),
          beat(
            "Ancient Tamil Sangam literature unified these environments into five tinais—linking Kurinji mountains, Mullai pastures, Marudam plains, Neydal coasts and Palai arid lands to distinct occupations, deities and human emotions.",
            "Ancient Tamil Sangam literature unified these environments into five tinais, linking Kurinji mountains, Mullai pastures, Marudam plains, Neydal coasts and Palai arid lands to distinct occupations, deities and human emotions."
          )
        ],
        cues: [
          { b: 0, text: "Hot (Thar, Sahara) & cold (Gobi) deserts showcase resilience" },
          { b: 1, text: "Coasts & islands foster fishing, seafaring & maritime trade" },
          { b: 2, text: "Five tinais show deep ancient awareness of land & lifestyle" }
        ]
      },
      {
        id: "sst-ch3-l2-s6",
        section: "3.1",
        sectionTitle: "Comparing All Major Landforms",
        pill: "6. Landform Synthesis",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Landforms, Resources & Human Responsibility",
          center: "Landforms & Life",
          items: [
            "Mountains: Snowmelt rivers, timber, terrace farms, sacred peaks",
            "Plateaus: Minerals (iron, coal, gold), lava soil, waterfalls",
            "Plains: Alluvial crops, dense cities, boats, water stress",
            "Deserts & Coasts: Resilience, migration, fishing & cultural heritage"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 3 · Review (p. 41–58)",
          text: "Every landform offers unique opportunities and challenges. Understanding how mountains, plateaus, plains, deserts and coasts connect helps us protect fragile ecosystems and sustain human life."
        },
        beats: [
          beat(
            "Mountains act as Earth's water towers: their glaciers and summer snowmelt feed great rivers, their conifers shelter rare wildlife, and their steep slopes require careful conservation against landslides and excess tourism.",
            "Mountains act as Earth's water towers: their glaciers and summer snowmelt feed great rivers, their conifers shelter rare wildlife, and their steep slopes require careful conservation against landslides and excess tourism."
          ),
          beat(
            "Plateaus serve as mineral storehouses powering industry, generate hydroelectric potential at steep waterfalls, and reward farming wherever ancient volcanic lava created dark, fertile black soil.",
            "Plateaus serve as mineral storehouses powering industry, generate hydroelectric potential at steep waterfalls, and reward farming wherever ancient volcanic lava created dark, fertile black soil."
          ),
          beat(
            "Plains feed billions through alluvial floodplains and easy transport, yet their dense populations—like 40 crore people in the Ganga Plain—must curb groundwater depletion and river pollution.",
            "Plains feed billions through alluvial floodplains and easy transport, yet their dense populations, like forty crore people in the Ganga Plain, must curb groundwater depletion and river pollution."
          ),
          beat(
            "Together with resilient desert and coastal communities, all landforms remind us of the Atharva Veda's message: Earth is our mother, and caring for her diverse heights, slopes and plains sustains all life.",
            "Together with resilient desert and coastal communities, all landforms remind us of the Atharva Veda's message: Earth is our mother, and caring for her diverse heights, slopes and plains sustains all life."
          )
        ],
        cues: [
          { b: 0, text: "Mountains: river sources, biodiversity & fragile slope care" },
          { b: 1, text: "Plateaus: mining wealth, waterfalls & volcanic black soils" },
          { b: 2, text: "Plains: food baskets needing clean rivers & saved groundwater" },
          { b: 3, text: "Resilience across deserts & coasts honours Bhumi Sukta" }
        ]
      }
    ]
  }
};
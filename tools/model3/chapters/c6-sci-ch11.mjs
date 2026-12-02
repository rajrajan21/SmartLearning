import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SCI_CH11 = {
  id: "cbse-6-science-natures-treasures",
  chapter: "natures-treasures",
  title: "Nature's Treasures",
  textbookRef: "NCERT Class 6 Curiosity · Ch. 11 Nature's Treasures",
  levels: {
    "1": [
      {
        id: "sci-ch11-l1-air-composition",
        section: "11.1",
        sectionTitle: "Air",
        pill: "1. Air & Its Composition",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Composition of Air (100 Equal Parts)",
          marks: [
            { shape: "label", x: 360, y: 28, text: "Air = Mixture of Gases", color: "white", align: "center" },
            { shape: "rect", x: 60, y: 52, w: 468, h: 48, color: "cyan", fill: true },
            { shape: "rect", x: 528, y: 52, w: 126, h: 48, color: "green", fill: true },
            { shape: "rect", x: 654, y: 52, w: 6, h: 48, color: "yellow", fill: true },
            { shape: "rect", x: 60, y: 52, w: 600, h: 48, color: "white" },
            { shape: "label", x: 294, y: 126, text: "Nitrogen: 78%", color: "cyan", align: "center" },
            { shape: "label", x: 585, y: 126, text: "Oxygen: 21%", color: "green", align: "center" },
            { shape: "line", x1: 657, y1: 100, x2: 657, y2: 152, color: "yellow" },
            { shape: "label", x: 560, y: 172, text: "Argon, CO2 & other gases: 1%", color: "yellow", align: "center" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 11.1, Activity 11.1 & Fig. 11.1",
          text: "Air surrounds the Earth as a mixture of gases: 78% nitrogen, 21% oxygen, and 1% argon, carbon dioxide, and other gases. Oxygen is essential for breathing and survival."
        },
        beats: [
          beat(
            "Bhoomi and Surya visit their grandmother Ajji in a village near the Western Ghats and notice the fresh, cool air.",
            "Bhoomi and Surya visit their grandmother Ajji in a village near the Western Ghats and notice the fresh, cool air."
          ),
          beat(
            "In Activity 11.1, holding your breath even briefly feels uncomfortable because your body constantly needs oxygen from air.",
            "In Activity eleven point one, holding your breath even briefly feels uncomfortable because your body constantly needs oxygen from air."
          ),
          beat(
            "Out of 100 parts of air, 78% is nitrogen, 21% is oxygen, and just 1% is argon, carbon dioxide, and other gases.",
            "Out of one hundred parts of air, seventy-eight percent is nitrogen, twenty-one percent is oxygen, and just one percent is argon, carbon dioxide, and other gases."
          ),
          beat(
            "Though invisible, we feel air when tree leaves rustle, clothes sway, or book pages flutter under a fan.",
            "Though invisible, we feel air when tree leaves rustle, clothes sway, or book pages flutter under a fan."
          )
        ],
        cues: [
          { b: 0, text: "Fresh air at Ajji's village" },
          { b: 1, text: "Activity 11.1: Oxygen for survival" },
          { b: 2, text: "78% N2, 21% O2, 1% CO2 & others" },
          { b: 3, text: "Seeing air's effect on leaves & pages" }
        ]
      },
      {
        id: "sci-ch11-l1-water-scarcity",
        section: "11.2",
        sectionTitle: "Water",
        pill: "2. Freshwater & Scarcity",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Earth's Water Sources",
          headers: ["Saline Water", "Freshwater"],
          rows: [
            ["Found in oceans and seas", "Rivers, lakes, ponds, wells"],
            ["Salty; unfit for drinking", "Fit for drinking and farming"],
            ["Abundant across Earth", "Very limited; needs saving"]
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 11.2, Activity 11.3 & Table 11.1",
          text: "Most water on Earth is in oceans and seas and is saline. Only a tiny fraction is freshwater, which is threatened by wastage and pollution. World Water Day is observed on 22 March."
        },
        beats: [
          beat(
            "We need water every day for drinking, cooking, bathing, washing, growing crops, and running industries.",
            "We need water every day for drinking, cooking, bathing, washing, growing crops, and running industries."
          ),
          beat(
            "Oceans and seas hold huge amounts of water, but it is saline and cannot be used for drinking or farming.",
            "Oceans and seas hold huge amounts of water, but it is saline and cannot be used for drinking or farming."
          ),
          beat(
            "Usable freshwater from rivers, lakes, ponds, and underground wells is limited, and many people walk far to fetch it.",
            "Usable freshwater from rivers, lakes, ponds, and underground wells is limited, and many people walk far to fetch it."
          ),
          beat(
            "In Activity 11.3, we spot waste like open taps and leaks, and learn to stop dumping plastics and waste into rivers; World Water Day is 22 March.",
            "In Activity eleven point three, we spot waste like open taps and leaks, and learn to stop dumping plastics and waste into rivers; World Water Day is twenty-second March."
          )
        ],
        cues: [
          { b: 0, text: "Daily uses: home, farm, industry" },
          { b: 1, text: "Ocean water is saline (salty)" },
          { b: 2, text: "Freshwater is scarce & precious" },
          { b: 3, text: "Save water & mark 22 March" }
        ]
      },
      {
        id: "sci-ch11-l1-sun-energy",
        section: "11.3",
        sectionTitle: "Energy from the Sun",
        pill: "3. Sun: Primary Energy",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "How Energy Flows from the Sun",
          items: [
            { label: "1. Sunlight Reaches Earth", detail: "Provides natural heat & light" },
            { label: "2. Plants Make Food", detail: "Photosynthesis stores solar energy" },
            { label: "3. Animals & Humans Eat", detail: "Grass feeds cow; plants & animals feed us" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 11.3 Energy from the Sun",
          text: "The Sun is the main source of energy on Earth. Plants use sunlight to produce food, and animals and humans depend on plants directly or indirectly for energy."
        },
        beats: [
          beat(
            "Look up on a bright morning—the Sun is the main source of energy that makes life on Earth possible.",
            "Look up on a bright morning—the Sun is the main source of energy that makes life on Earth possible."
          ),
          beat(
            "First, the Sun floods our planet with warmth and natural light, helping dry clothes and preserve foods like red chillies.",
            "First, the Sun floods our planet with warmth and natural light, helping dry clothes and preserve foods like red chillies."
          ),
          beat(
            "Second, green plants capture sunlight to prepare food through photosynthesis, turning solar energy into stored nourishment.",
            "Second, green plants capture sunlight to prepare food through photosynthesis, turning solar energy into stored nourishment."
          ),
          beat(
            "Third, when a cow grazes grass or we eat plant and animal foods, that energy traces right back to the Sun.",
            "Third, when a cow grazes grass or we eat plant and animal foods, that energy traces right back to the Sun."
          )
        ],
        cues: [
          { b: 0, text: "Sun: Earth's main energy source" },
          { b: 1, text: "Heat & light dry food & clothes" },
          { b: 2, text: "Plants convert sunlight to food" },
          { b: 3, text: "All food chains link back to Sun" }
        ]
      },
      {
        id: "sci-ch11-l1-forests-wildlife",
        section: "11.4",
        sectionTitle: "Forests",
        pill: "4. Forests & Wildlife",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Why Forests Matter",
          center: "Forest Ecosystem",
          items: [
            { label: "Dense Plant Life", detail: "Herbs, shrubs, and tall trees" },
            { label: "Wildlife Habitat", detail: "Food & shelter for animals & birds" },
            { label: "Soil Enrichment", detail: "Decaying leaves add nutrients" },
            { label: "Soil Protection", detail: "Roots hold soil & prevent erosion" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 11.4 Forests",
          text: "Forests are large areas with dense growth of herbs, shrubs, and trees. They shelter wildlife, enrich soil with decaying leaves, and keep nature balanced."
        },
        beats: [
          beat(
            "Ajji takes Bhoomi and Surya into a nearby forest—a large area packed with herbs, shrubs, and towering trees.",
            "Ajji takes Bhoomi and Surya into a nearby forest—a large area packed with herbs, shrubs, and towering trees."
          ),
          beat(
            "She tells them to pick only fallen nellikai, or Indian gooseberries, leaving fruits on branches for wild birds and animals.",
            "She tells them to pick only fallen nellikai, or Indian gooseberries, leaving fruits on branches for wild birds and animals."
          ),
          beat(
            "Fallen leaves rot and enrich the soil, while tree roots bind soil firmly; cutting forests destroys habitats and washes soil away.",
            "Fallen leaves rot and enrich the soil, while tree roots bind soil firmly; cutting forests destroys habitats and washes soil away."
          )
        ],
        cues: [
          { b: 0, text: "Herbs, shrubs, and trees together" },
          { b: 1, text: "Sharing nellikai with wildlife" },
          { b: 2, text: "Leaves feed soil; roots stop erosion" }
        ]
      },
      {
        id: "sci-ch11-l1-soil-rocks",
        section: "11.5",
        sectionTitle: "Soil, Rocks and Minerals",
        pill: "5. Soil & Rocks",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "How Soil Forms Over Thousands of Years",
          items: [
            { label: "1. Rocks Break Down", detail: "Sun, water & wind weather rocks" },
            { label: "2. Organics Mix In", detail: "Decaying plants & animals add humus" },
            { label: "3. Living Soil Forms", detail: "Supports roots, microbes & earthworms" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 11.5 & Activity 11.4",
          text: "Soil is formed over thousands of years by the breaking down of rocks by the Sun, water, and wind, mixed with decaying plants and animals. Rocks also provide building materials and ancient tools."
        },
        beats: [
          beat(
            "While planting vegetables in Ajji's garden, Bhoomi and Surya gently loosen soil lumps and spot pebbles, roots, and earthworms.",
            "While planting vegetables in Ajji's garden, Bhoomi and Surya gently loosen soil lumps and spot pebbles, roots, and earthworms."
          ),
          beat(
            "Soil begins as solid rocks that slowly crack and crumble over thousands of years under the Sun, flowing water, and wind.",
            "Soil begins as solid rocks that slowly crack and crumble over thousands of years under the Sun, flowing water, and wind."
          ),
          beat(
            "Dead plants and animals decay and mix into these fine particles, giving soils from different places different colours and textures, as seen in Activity 11.4.",
            "Dead plants and animals decay and mix into these fine particles, giving soils from different places different colours and textures, as seen in Activity eleven point four."
          ),
          beat(
            "Loosening soil creates tiny air spaces so roots breathe and grow easily; rocks themselves have served humans from ancient hand axes and arrowheads to modern buildings.",
            "Loosening soil creates tiny air spaces so roots breathe and grow easily; rocks themselves have served humans from ancient hand axes and arrowheads to modern buildings."
          )
        ],
        cues: [
          { b: 0, text: "Earthworms & loose garden soil" },
          { b: 1, text: "Sun, water & wind weather rocks" },
          { b: 2, text: "Activity 11.4: Soil colour & texture" },
          { b: 3, text: "Air spaces for roots; stone tools" }
        ]
      },
      {
        id: "sci-ch11-l1-renewable-nonrenewable",
        section: "11.7",
        sectionTitle: "Natural Resources: Renewable and Non-renewable",
        pill: "6. Renewable vs Non-renewable",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Two Types of Natural Resources",
          headers: ["Renewable Resources", "Non-renewable Resources"],
          rows: [
            ["Restored in reasonable time", "Take millions of years to form"],
            ["Nature keeps replenishing them", "Limited; get exhausted on use"],
            ["Air, water, sunlight, forests", "Coal, petroleum, gas, minerals"]
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 11.7 Natural Resources",
          text: "Materials obtained from nature are natural resources, while things we make from them (bulbs, bicycles, solar panels) are human-made resources. Natural resources are classified as renewable or non-renewable."
        },
        beats: [
          beat(
            "Things nature gives us directly—like air, water, sunlight, soil, forests, and fuels—are called natural resources, while bicycles, furniture, and bulbs are human-made resources.",
            "Things nature gives us directly—like air, water, sunlight, soil, forests, and fuels—are called natural resources, while bicycles, furniture, and bulbs are human-made resources."
          ),
          beat(
            "Renewable resources—such as air, water, sunlight, and forests—are replenished by nature within a reasonable time, just like bird droppings planting new nellikai trees.",
            "Renewable resources—such as air, water, sunlight, and forests—are replenished by nature within a reasonable time, just like bird droppings planting new nellikai trees."
          ),
          beat(
            "Non-renewable resources—like coal, petroleum, natural gas, minerals, rocks, and soil—exist in limited amounts and take millions of years to form, so once exhausted, they are gone.",
            "Non-renewable resources—like coal, petroleum, natural gas, minerals, rocks, and soil—exist in limited amounts and take millions of years to form, so once exhausted, they are gone."
          )
        ],
        cues: [
          { b: 0, text: "Natural vs human-made resources" },
          { b: 1, text: "Renewable: restored by nature" },
          { b: 2, text: "Non-renewable: limited & exhaustible" }
        ]
      }
    ],
    "2": [
      {
        id: "sci-ch11-l2-wind-windmills",
        section: "11.1",
        sectionTitle: "Air — Wind and Windmills",
        pill: "1. Wind & Windmill Farms",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Windmills & Major Wind Farms in India",
          marks: [
            { shape: "line", x1: 45, y1: 72, x2: 115, y2: 72, color: "cyan" },
            { shape: "line", x1: 35, y1: 98, x2: 105, y2: 98, color: "cyan" },
            { shape: "line", x1: 55, y1: 124, x2: 115, y2: 124, color: "cyan" },
            { shape: "polygon", points: [[186, 182], [195, 95], [205, 95], [214, 182]], color: "white" },
            { shape: "circle", cx: 200, cy: 95, r: 8, color: "yellow", fill: true },
            { shape: "line", x1: 200, y1: 95, x2: 200, y2: 36, color: "yellow" },
            { shape: "line", x1: 200, y1: 95, x2: 252, y2: 126, color: "yellow" },
            { shape: "line", x1: 200, y1: 95, x2: 148, y2: 126, color: "yellow" },
            { shape: "line", x1: 130, y1: 182, x2: 270, y2: 182, color: "green" },
            { shape: "label", x: 200, y: 199, text: "Wind turns wings -> Energy", color: "white", align: "center" },
            { shape: "rect", x: 345, y: 26, w: 345, h: 164, color: "cyan" },
            { shape: "label", x: 517, y: 50, text: "Leading Indian Wind Farms", color: "yellow", align: "center" },
            { shape: "label", x: 517, y: 82, text: "1. Muppandal (Tamil Nadu)", color: "white", align: "center" },
            { shape: "label", x: 517, y: 110, text: "2. Jaisalmer (Rajasthan)", color: "white", align: "center" },
            { shape: "label", x: 517, y: 138, text: "3. Brahmanvel (Maharashtra)", color: "white", align: "center" },
            { shape: "label", x: 517, y: 170, text: "Electricity, Water Pumps, Flour Mills", color: "green", align: "center" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 11.1, Activity 11.2 & Fig. 11.3",
          text: "Moving air is called wind. A firki (paper pinwheel) and a windmill both spin when wind pushes their blades. Muppandal (Tamil Nadu), Jaisalmer (Rajasthan), and Brahmanvel (Maharashtra) are leading windmill farms in India."
        },
        beats: [
          beat(
            "Moving air is called wind—sometimes it blows gently as a cool breeze, and sometimes fiercely during a storm.",
            "Moving air is called wind—sometimes it blows gently as a cool breeze, and sometimes fiercely during a storm."
          ),
          beat(
            "In Activity 11.2, you fold a 15 cm by 15 cm paper square into a firki; when you blow or run with it, wind spins the blades.",
            "In Activity eleven point two, you fold a fifteen by fifteen centimetre paper square into a firki; when you blow or run with it, wind spins the blades."
          ),
          beat(
            "A windmill works just like a giant firki: wind turns its large wings to run flour mills, pump water from wells, or generate electricity.",
            "A windmill works just like a giant firki: wind turns its large wings to run flour mills, pump water from wells, or generate electricity."
          ),
          beat(
            "India generates clean wind power at large windmill farms such as Muppandal in Tamil Nadu, Jaisalmer in Rajasthan, and Brahmanvel in Maharashtra.",
            "India generates clean wind power at large windmill farms such as Muppandal in Tamil Nadu, Jaisalmer in Rajasthan, and Brahmanvel in Maharashtra."
          )
        ],
        cues: [
          { b: 0, text: "Wind: breeze vs fast storm" },
          { b: 1, text: "Activity 11.2: 15x15 cm paper firki" },
          { b: 2, text: "Windmills: mills, pumps, electricity" },
          { b: 3, text: "Muppandal, Jaisalmer, Brahmanvel" }
        ]
      },
      {
        id: "sci-ch11-l2-rainwater-stepwells",
        section: "11.2",
        sectionTitle: "Water Conservation",
        pill: "2. Rainwater Harvesting & Stepwells",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "Collecting & Storing Rainwater",
          items: [
            { label: "1. Rain Falls", detail: "Monsoon rain lands on roofs & ground" },
            { label: "2. Guided Collection", detail: "Pipes & stone trenches channel water" },
            { label: "3. Safe Storage", detail: "Tanks, Bawadi & Vav store for dry months" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 11.2 & Fig. 11.4",
          text: "Rainwater harvesting collects rainwater from buildings and homes for later use. Traditional stepwells—Bawadi in Rajasthan and Vav in Gujarat—store rainwater and water seeping from nearby lakes, ponds, and rivers."
        },
        beats: [
          beat(
            "Because freshwater is scarce and unevenly available, conserving every drop and preventing pollution are urgent duties.",
            "Because freshwater is scarce and unevenly available, conserving every drop and preventing pollution are urgent duties."
          ),
          beat(
            "During monsoon rains, rooftops in homes, schools, and residential buildings can catch clean rainwater before it runs away.",
            "During monsoon rains, rooftops in homes, schools, and residential buildings can catch clean rainwater before it runs away."
          ),
          beat(
            "Pipes carry this rooftop water into storage tanks or underground pits, a practice known as rainwater harvesting.",
            "Pipes carry this rooftop water into storage tanks or underground pits, a practice known as rainwater harvesting."
          ),
          beat(
            "In dry regions, India also built traditional stone-lined stepwells—called Bawadi in Rajasthan and Vav in Gujarat—that store both rainwater and seepage from nearby lakes and rivers.",
            "In dry regions, India also built traditional stone-lined stepwells—called Bawadi in Rajasthan and Vav in Gujarat—that store both rainwater and seepage from nearby lakes and rivers."
          )
        ],
        cues: [
          { b: 0, text: "Conserving scarce freshwater" },
          { b: 1, text: "Catching monsoon rain on rooftops" },
          { b: 2, text: "Storing water in tanks & pits" },
          { b: 3, text: "Stepwells: Bawadi (RJ) & Vav (GJ)" }
        ]
      },
      {
        id: "sci-ch11-l2-solar-devices",
        section: "11.3",
        sectionTitle: "Solar Devices",
        pill: "3. Harnessing Solar Technology",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Everyday & Modern Uses of Solar Energy",
          center: "Solar Energy",
          items: [
            { label: "Solar Panels", detail: "Convert sunlight into electricity" },
            { label: "Solar Water Heater", detail: "Warms household water cleanly" },
            { label: "Solar Cooker", detail: "Cooks food without smoke or fuel" },
            { label: "One Limitation", detail: "Needs bright sun; weak on cloudy days" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 11.3 Uses of Solar Energy",
          text: "Solar energy is captured by solar panels to generate electricity, by solar water heaters to warm water, and by solar cookers to cook food cleanly without smoke."
        },
        beats: [
          beat(
            "In many Indian homes, families offer water to the morning Sun in gratitude; today, science also harnesses sunlight through clever solar devices.",
            "In many Indian homes, families offer water to the morning Sun in gratitude; today, science also harnesses sunlight through clever solar devices."
          ),
          beat(
            "Solar panels on rooftops and streetlights trap sunlight to produce electricity, while solar water heaters warm bathwater and solar cookers prepare meals cleanly.",
            "Solar panels on rooftops and streetlights trap sunlight to produce electricity, while solar water heaters warm bathwater and solar cookers prepare meals cleanly."
          ),
          beat(
            "Solar cooking produces zero smoke and saves fuel, though its drawback is depending on sunshine—so it slows down on cloudy days or cannot work at night.",
            "Solar cooking produces zero smoke and saves fuel, though its drawback is depending on sunshine—so it slows down on cloudy days or cannot work at night."
          )
        ],
        cues: [
          { b: 0, text: "Gratitude & modern solar science" },
          { b: 1, text: "Solar panels, heaters & cookers" },
          { b: 2, text: "Clean fuel, but needs sunlight" }
        ]
      },
      {
        id: "sci-ch11-l2-vanmahotsav-chipko",
        section: "11.4",
        sectionTitle: "Conserving Forests",
        pill: "4. Van Mahotsav & Chipko",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "India's Forest Conservation Traditions",
          marks: [
            { shape: "rect", x: 114, y: 128, w: 12, h: 52, color: "yellow", fill: true },
            { shape: "rect", x: 175, y: 118, w: 14, h: 62, color: "yellow", fill: true },
            { shape: "rect", x: 236, y: 130, w: 12, h: 50, color: "yellow", fill: true },
            { shape: "circle", cx: 120, cy: 108, r: 25, color: "green", fill: true },
            { shape: "circle", cx: 182, cy: 90, r: 34, color: "green", fill: true },
            { shape: "circle", cx: 242, cy: 110, r: 24, color: "green", fill: true },
            { shape: "circle", cx: 182, cy: 132, r: 46, color: "pink" },
            { shape: "line", x1: 72, y1: 180, x2: 292, y2: 180, color: "green" },
            { shape: "label", x: 182, y: 199, text: "Embrace & Save Trees", color: "pink", align: "center" },
            { shape: "rect", x: 332, y: 26, w: 356, h: 46, color: "green" },
            { shape: "label", x: 510, y: 54, text: "Sacred Groves: Ancient Protected Forests", color: "white", align: "center" },
            { shape: "rect", x: 332, y: 82, w: 356, h: 46, color: "yellow" },
            { shape: "label", x: 510, y: 110, text: "Van Mahotsav: Tree Festival Every July", color: "white", align: "center" },
            { shape: "rect", x: 332, y: 138, w: 356, h: 46, color: "pink" },
            { shape: "label", x: 510, y: 166, text: "Chipko Movement: 1970s, Uttarakhand", color: "white", align: "center" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 11.4 Van Mahotsav & Chipko Movement",
          text: "Van Mahotsav is a week-long forest festival celebrated across India in July to plant trees. In the early 1970s, local women in Uttarakhand hugged trees in the famous Chipko movement to stop felling."
        },
        beats: [
          beat(
            "India has a long tradition of respecting forests, including sacred groves—patches of forest protected by communities for generations.",
            "India has a long tradition of respecting forests, including sacred groves—patches of forest protected by communities for generations."
          ),
          beat(
            "Every July, schools and communities celebrate Van Mahotsav, a week-long festival dedicated to planting new saplings and expanding green cover.",
            "Every July, schools and communities celebrate Van Mahotsav, a week-long festival dedicated to planting new saplings and expanding green cover."
          ),
          beat(
            "In the early 1970s in Uttarakhand, local women led the famous Chipko movement by encircling and hugging trees so loggers could not cut them down.",
            "In the early nineteen seventies in Uttarakhand, local women led the famous Chipko movement by encircling and hugging trees so loggers could not cut them down."
          ),
          beat(
            "Both community protection and tree-planting drives remind us that saving forests protects birds, soil, and our own future.",
            "Both community protection and tree-planting drives remind us that saving forests protects birds, soil, and our own future."
          )
        ],
        cues: [
          { b: 0, text: "Sacred groves: ancient forest care" },
          { b: 1, text: "Van Mahotsav: July tree planting" },
          { b: 2, text: "Chipko (1970s): hugging trees" },
          { b: 3, text: "Protecting habitats & green cover" }
        ]
      },
      {
        id: "sci-ch11-l2-rocks-minerals",
        section: "11.5",
        sectionTitle: "Rocks and Minerals",
        pill: "5. Indian Rocks & Minerals",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Rocks, Minerals & Everyday Metals",
          center: "Rocks & Minerals",
          items: [
            { label: "Building Stones", detail: "Granite, sandstone & marble" },
            { label: "Roofs & Bricks", detail: "Slate for roofs; laterite as bricks" },
            { label: "Metal Ores", detail: "Bauxite (Al), iron, copper & gold" },
            { label: "Mobile Phones", detail: "~12 minerals: gold, silver, copper, cobalt" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 11.5 Rocks and Minerals",
          text: "Important rocks like granite, sandstone, marble, slate, and laterite are used in buildings, roofs, and bricks. Rocks are made of minerals, from which metals like aluminium, iron, copper, and gold are extracted."
        },
        beats: [
          beat(
            "Look around our buildings and monuments: granite builds sturdy floors and pillars, sandstone forms forts, and marble creates statues and tabletops.",
            "Look around our buildings and monuments: granite builds sturdy floors and pillars, sandstone forms forts, and marble creates statues and tabletops."
          ),
          beat(
            "In several regions of India, flat slate rocks are laid for roofing, while laterite rock is cut into rectangular blocks and used like bricks.",
            "In several regions of India, flat slate rocks are laid for roofing, while laterite rock is cut into rectangular blocks and used like bricks."
          ),
          beat(
            "Every rock is made of minerals; from mineral ores we extract aluminium (from bauxite), iron, copper, and gold—in fact, a simple mobile phone uses around a dozen minerals like gold, silver, copper, and cobalt!",
            "Every rock is made of minerals; from mineral ores we extract aluminium from bauxite, iron, copper, and gold—in fact, a simple mobile phone uses around a dozen minerals like gold, silver, copper, and cobalt!"
          )
        ],
        cues: [
          { b: 0, text: "Granite, sandstone & marble" },
          { b: 1, text: "Slate roofs & laterite bricks" },
          { b: 2, text: "Bauxite, copper, gold & electronics" }
        ]
      },
      {
        id: "sci-ch11-l2-fossil-fuels-cities",
        section: "11.6",
        sectionTitle: "Fossil Fuels & Resources We Use",
        pill: "6. Fossil Fuels & City Choices",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "Fossil Fuels: Formation, Use & Conservation",
          items: [
            { label: "1. Millions of Years", detail: "Buried plants & microbes form fuels" },
            { label: "2. Coal, Oil & Gas", detail: "Petrol, diesel, kerosene, CNG & LPG" },
            { label: "3. Wise Conservation", detail: "Walk, cycle, use public transport" }
          ]
        },
        textbookBox: {
          ref: "NCERT Class 6 Curiosity · Sec. 11.6, 11.8, Activity 11.5 & 11.6",
          text: "Coal, petroleum (giving petrol, diesel, kerosene), and natural gas are fossil fuels formed over millions of years. Overuse causes air pollution, so we must conserve them and use cleaner alternatives."
        },
        beats: [
          beat(
            "Most trucks carrying rocks and vehicles in Activity 11.5 run on petrol or diesel, which—along with kerosene—come from petroleum.",
            "Most trucks carrying rocks and vehicles in Activity eleven point five run on petrol or diesel, which—along with kerosene—come from petroleum."
          ),
          beat(
            "Petroleum, natural gas, and coal are fossil fuels, formed over millions of years from ancient plants and microorganisms buried deep inside the Earth.",
            "Petroleum, natural gas, and coal are fossil fuels, formed over millions of years from ancient plants and microorganisms buried deep inside the Earth."
          ),
          beat(
            "Coal mainly generates electricity; natural gas fuels cooking, power plants, and cleaner CNG vehicles, while LPG and natural gas replace smoky wood, coal, and dung cakes in kitchens.",
            "Coal mainly generates electricity; natural gas fuels cooking, power plants, and cleaner C N G vehicles, while L P G and natural gas replace smoky wood, coal, and dung cakes in kitchens."
          ),
          beat(
            "When Bhoomi and Surya return to the city in Section 11.8, smoky skies and fewer trees show why we must list our daily resources (Activity 11.6) and conserve fuels by walking, cycling, and riding buses.",
            "When Bhoomi and Surya return to the city in Section eleven point eight, smoky skies and fewer trees show why we must list our daily resources in Activity eleven point six and conserve fuels by walking, cycling, and riding buses."
          )
        ],
        cues: [
          { b: 0, text: "Activity 11.5: Petrol, diesel, kerosene" },
          { b: 1, text: "Buried remains -> fossil fuels" },
          { b: 2, text: "Coal power; cleaner CNG & LPG" },
          { b: 3, text: "City pollution & Activity 11.6 habits" }
        ]
      }
    ]
  }
};
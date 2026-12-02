import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SST_CH5 = {
  id: "cbse-6-social-science-india-that-is-bharat",
  chapter: "india-that-is-bharat",
  title: "India, That Is Bharat",
  textbookRef: "NCERT Class 6 Exploring Society: India and Beyond · Ch. 5 India, That Is Bharat",
  levels: {
    "1": [
      {
        id: "sst-ch5-l1-s1",
        section: "5.1",
        sectionTitle: "Defining India: Modern Nation vs Ancient Subcontinent",
        pill: "1. Subcontinent & Borders",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Natural Frontiers of the Indian Subcontinent",
          marks: [
            { shape: "polygon", points: [[220, 48], [360, 22], [500, 48]], color: "white", beat: 0 },
            { shape: "label", x: 360, y: 65, text: "Himalayas (North)", color: "white", beat: 0 },
            { shape: "polygon", points: [[220, 78], [500, 78], [360, 178]], color: "green", beat: 1 },
            { shape: "label", x: 360, y: 118, text: "Indian Subcontinent", color: "yellow", beat: 1 },
            { shape: "label", x: 145, y: 145, text: "Arabian Sea", color: "cyan", beat: 2 },
            { shape: "label", x: 575, y: 145, text: "Bay of Bengal", color: "cyan", beat: 2 },
            { shape: "line", x1: 210, y1: 192, x2: 510, y2: 192, color: "cyan", beat: 2 },
            { shape: "label", x: 360, y: 204, text: "Indian Ocean (South)", color: "cyan", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Sec. 5.1 (p. 75–77)",
          text: "Today's Republic of India has fixed borders and states, whereas historically the Indian Subcontinent had shifting boundaries and many names—united early on by geography, culture and spiritual life."
        },
        beats: [
          beat(
            "Today, India is a modern nation with well-defined borders, states and population. Yet our land has a continuous civilisation stretching back thousands of years under different names and changing boundaries.",
            "Today, India is a modern nation with well-defined borders, states and population. Yet our land has a continuous civilisation stretching back thousands of years under different names and changing boundaries."
          ),
          beat(
            "Historically, this vast triangular landmass is known as the Indian Subcontinent—bounded in the north by towering snow-capped Himalayas and framed by oceans on the west, south and east.",
            "Historically, this vast triangular landmass is known as the Indian Subcontinent, bounded in the north by towering snow-capped Himalayas and framed by oceans on the west, south and east."
          ),
          beat(
            "Because natural frontiers like mountains and seas set this region apart from the rest of Asia, peoples within the Subcontinent developed deep shared traditions across regions.",
            "Because natural frontiers like mountains and seas set this region apart from the rest of Asia, peoples within the Subcontinent developed deep shared traditions across regions."
          ),
          beat(
            "As Sri Aurobindo wrote, India's spiritual and cultural unity took shape very early and became woven into daily life across the land—long before modern political borders existed.",
            "As Sri Aurobindo wrote, India's spiritual and cultural unity took shape very early and became woven into daily life across the land, long before modern political borders existed."
          )
        ],
        cues: [
          { b: 0, text: "Modern nation vs ancient land with shifting boundaries" },
          { b: 1, text: "Indian Subcontinent bounded by Himalayas & three seas" },
          { b: 2, text: "Natural frontiers encouraged shared cultural exchange" },
          { b: 3, text: "Sri Aurobindo: early cultural & spiritual unity" }
        ]
      },
      {
        id: "sst-ch5-l1-s2",
        section: "5.2",
        sectionTitle: "Early Indian Names: Sapta Sindhava & Mahabharata",
        pill: "2. Rigveda & Mahabharata",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "How Ancient Indian Texts Named the Land",
          center: "Ancient Indian Names",
          items: [
            "Rigveda: 'Sapta Sindhava' (Land of the 7 Rivers in NW)",
            "Mahabharata Regions: Kashmira, Kurukshetra, Vanga, Kaccha, Kerala",
            "Bharatavarsha: 'Country of the Bharatas' (pan-Subcontinent)",
            "Jambudvipa: 'Island of the fruit of the jamun tree'"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Sec. 5.2 (p. 77–79)",
          text: "The Rigveda names the northwest 'Sapta Sindhava' (land of the seven rivers, from Sindhu). Later, the Mahabharata lists regions across the land and introduces 'Bharatavarsha' and 'Jambudvipa' for the entire Subcontinent."
        },
        beats: [
          beat(
            "The Rigveda, India's oldest text composed several thousand years ago, calls the northwest region of the Subcontinent 'Sapta Sindhava'—meaning the 'land of the seven rivers', derived from 'Sindhu', the Sanskrit name for the Indus River.",
            "The Rigveda, India's oldest text composed several thousand years ago, calls the northwest region of the Subcontinent Sapta Sindhava, meaning the land of the seven rivers, derived from Sindhu, the Sanskrit name for the Indus River."
          ),
          beat(
            "Centuries later, the great epic Mahabharata mentions regions stretching across the whole Subcontinent: Kashmira (Kashmir), Kurukshetra (Haryana), Vanga (Bengal), Pragjyotisha (Assam), Kaccha (Kutch) and Kerala.",
            "Centuries later, the great epic Mahabharata mentions regions stretching across the whole Subcontinent: Kashmira or Kashmir, Kurukshetra in Haryana, Vanga or Bengal, Pragjyotisha in Assam, Kaccha or Kutch, and Kerala."
          ),
          beat(
            "In the Mahabharata we also meet two names embracing the entire Indian Subcontinent: 'Bharatavarsha'—meaning 'the country of the Bharatas', referring to an ancient Vedic tribe—and 'Jambudvipa', meaning 'the island of the fruit of the jamun tree', native to India.",
            "In the Mahabharata we also meet two names embracing the entire Indian Subcontinent: Bharatavarsha, meaning the country of the Bharatas, referring to an ancient Vedic tribe, and Jambudvipa, meaning the island of the fruit of the jamun tree, native to India."
          )
        ],
        cues: [
          { b: 0, text: "Rigveda: Sapta Sindhava (northwest seven rivers, from Sindhu)" },
          { b: 1, text: "Mahabharata names Kashmira, Vanga, Pragjyotisha, Kaccha, Kerala" },
          { b: 2, text: "Bharatavarsha (land of Bharatas) & Jambudvipa (jamun tree)" }
        ]
      },
      {
        id: "sst-ch5-l1-s3",
        section: "5.2",
        sectionTitle: "Ashoka, Vishnu Purana & Tamil Sangam",
        pill: "3. Ashoka, Purana & Sangam",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Pan-Indian Geography in Inscriptions & Texts",
          marks: [
            { shape: "rect", x: 35, y: 40, w: 195, h: 130, color: "yellow", beat: 0 },
            { shape: "label", x: 132, y: 78, text: "Ashoka (~250 BCE)", color: "yellow", beat: 0 },
            { shape: "label", x: 132, y: 108, text: "Used 'Jambudvipa'", color: "white", beat: 0 },
            { shape: "label", x: 132, y: 132, text: "(India, Pak, Ban, Afg)", color: "yellow", beat: 0 },
            { shape: "rect", x: 262, y: 40, w: 195, h: 130, color: "green", beat: 1 },
            { shape: "label", x: 360, y: 78, text: "Vishnu Purana", color: "green", beat: 1 },
            { shape: "label", x: 360, y: 108, text: "North of Ocean to", color: "white", beat: 1 },
            { shape: "label", x: 360, y: 132, text: "Snowy Mountains", color: "green", beat: 1 },
            { shape: "rect", x: 490, y: 40, w: 195, h: 130, color: "cyan", beat: 2 },
            { shape: "label", x: 587, y: 78, text: "Tamil Sangam", color: "cyan", beat: 2 },
            { shape: "label", x: 587, y: 108, text: "Cape Kumari to", color: "white", beat: 2 },
            { shape: "label", x: 587, y: 132, text: "Great North Mountain", color: "cyan", beat: 2 },
            { shape: "label", x: 360, y: 195, text: "Name today: Bharat (North) / Bharatam (South)", color: "pink", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Sec. 5.2 (p. 78–80)",
          text: "Around 250 BCE, Emperor Ashoka used 'Jambudvipa' for the Subcontinent. Later, the Vishnu Purana and ~2,000-year-old Tamil Sangam poetry both defined India from the snowy northern mountains to the southern ocean and Cape Kumari."
        },
        beats: [
          beat(
            "Around 250 BCE, the Mauryan Emperor Ashoka carved stone inscriptions using 'Jambudvipa' to describe the whole of India—covering today's India, Bangladesh, Pakistan and parts of Afghanistan.",
            "Around two hundred fifty B C E, the Mauryan Emperor Ashoka carved stone inscriptions using Jambudvipa to describe the whole of India, covering today's India, Bangladesh, Pakistan and parts of Afghanistan."
          ),
          beat(
            "A few centuries later, 'Bharata' became the standard name. The Vishnu Purana defines it clearly: 'The country that lies north of the ocean and south of the snowy mountains is called Bharata.'",
            "A few centuries later, Bharata became the standard name. The Vishnu Purana defines it clearly: the country that lies north of the ocean and south of the snowy mountains is called Bharata."
          ),
          beat(
            "Remarkably, ancient Tamil Sangam literature from about 2,000 years ago shared the exact same geographic vision—praising a king known 'from Cape Kumari in the south, from the great mountain in the north, from the oceans on the east and on the west'.",
            "Remarkably, ancient Tamil Sangam literature from about two thousand years ago shared the exact same geographic vision, praising a king known from Cape Kumari in the south, from the great mountain in the north, and from the oceans on the east and on the west."
          ),
          beat(
            "This ancient name endures across the country today: written generally as 'Bharat' in north India and often 'Bharatam' in south India.",
            "This ancient name endures across the country today: written generally as Bharat in north India and often Bharatam in south India."
          )
        ],
        cues: [
          { b: 0, text: "Ashoka (~250 BCE) used Jambudvipa in stone inscriptions" },
          { b: 1, text: "Vishnu Purana: north of the ocean, south of snowy mountains" },
          { b: 2, text: "Tamil Sangam poem: Cape Kumari to Himalayas & east-west seas" },
          { b: 3, text: "Still alive today as Bharat (North) & Bharatam (South)" }
        ]
      },
      {
        id: "sst-ch5-l1-s4",
        section: "5.2",
        sectionTitle: "India, That Is Bharat in the Constitution",
        pill: "4. Constitution of India",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Dual Identity in the Constitution of India",
          leftHeader: "Constitution Details",
          rightHeader: "Meaning & Heritage",
          pairs: [
            { left: "English: 'India, that is Bharat'", right: "Hindi: 'Bharat arthath India'" },
            { left: "Came into force in 1950 CE", right: "Appears on the very first page" },
            { left: "Constitution: nation's basic laws", right: "Links modern India to Bharat" }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Don't Miss Out (p. 81–82)",
          text: "The Constitution of India—the document spelling out the nation's basic principles and laws, in force since 1950—opens right at the start with 'India, that is Bharat' (and 'Bharat arthath India' in Hindi)."
        },
        beats: [
          beat(
            "A Constitution is a foundational document that spells out the basic principles and laws of a nation. India's Constitution came into force in 1950.",
            "A Constitution is a foundational document that spells out the basic principles and laws of a nation. India's Constitution came into force in nineteen fifty."
          ),
          beat(
            "On the very first page of the original English Constitution (Article 1), the framers placed the words 'India, that is Bharat'—and in the Hindi version, 'Bharat arthath India'.",
            "On the very first page of the original English Constitution, in Article One, the framers placed the words India, that is Bharat, and in the Hindi version, Bharat arthath India."
          ),
          beat(
            "Using both names side by side connects the modern Republic of India directly with thousands of years of cultural memory and ancient geography.",
            "Using both names side by side connects the modern Republic of India directly with thousands of years of cultural memory and ancient geography."
          )
        ],
        cues: [
          { b: 0, text: "Constitution (1950) sets basic national principles & laws" },
          { b: 1, text: "'India, that is Bharat' / 'Bharat arthath India' on page 1" },
          { b: 2, text: "Unites modern republic with ancient Bharat heritage" }
        ]
      },
      {
        id: "sst-ch5-l1-s5",
        section: "5.3",
        sectionTitle: "How Persians & Greeks Named India",
        pill: "5. Persian & Greek Names",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "From River 'Sindhu' to Persian 'Hind' & Greek 'Indike'",
          items: [
            "1. Sindhu: Ancient name of the Indus River in the northwest",
            "2. Persians (6th c. BCE): Adapted Sindhu -> Hind, Hidu, Hindu",
            "3. Greeks: Dropped initial 'h' -> Indoi / Indike -> India"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Sec. 5.3 (p. 81–82)",
          text: "The first foreigners to mention India were ancient Persians in the 6th century BCE, adapting 'Sindhu' into 'Hind', 'Hidu' or 'Hindu' (a geographic term). Ancient Greeks dropped the 'h' to coin 'Indoi' and 'Indike'."
        },
        beats: [
          beat(
            "Not all names came from inside India. Foreign rulers, scholars and travellers also named the land—and nearly all of their words traced back to one river: the Sindhu (Indus).",
            "Not all names came from inside India. Foreign rulers, scholars and travellers also named the land, and nearly all of their words traced back to one river: the Sindhu, or Indus."
          ),
          beat(
            "Step one: in the northwest flowed the mighty Sindhu River, which anchored the earliest Vedic geography.",
            "Step one: in the northwest flowed the mighty Sindhu River, which anchored the earliest Vedic geography."
          ),
          beat(
            "Step two: in the 6th century BCE, a Persian emperor from Iran conquered the Indus region. In Persian stone inscriptions, they adapted 'Sindhu' into 'Hind', 'Hidu' or 'Hindu'—used purely as a geographical name, NOT a religion.",
            "Step two: in the sixth century B C E, a Persian emperor from Iran conquered the Indus region. In Persian stone inscriptions, they adapted Sindhu into Hind, Hidu or Hindu, used purely as a geographical name, not a religion."
          ),
          beat(
            "Step three: learning from Persian records, ancient Greeks named the land 'Indoi' or 'Indike'—dropping the initial 'h' of 'Hindu' because that sound did not exist in Greek—which later led to Latin 'India' and French 'Inde'.",
            "Step three: learning from Persian records, ancient Greeks named the land Indoi or Indike, dropping the initial h of Hindu because that sound did not exist in Greek, which later led to Latin India and French Inde."
          )
        ],
        cues: [
          { b: 0, text: "Foreign names for India mostly trace back to River Sindhu" },
          { b: 1, text: "Step 1: Sindhu (Indus) River in northwest Subcontinent" },
          { b: 2, text: "Step 2: Persians (6th c. BCE) -> Hind, Hidu, Hindu (geographic)" },
          { b: 3, text: "Step 3: Greeks dropped 'h' -> Indoi / Indike -> India" }
        ]
      },
      {
        id: "sst-ch5-l1-s6",
        section: "5.3",
        sectionTitle: "Chinese Names, Xuanzang & Hindustan",
        pill: "6. Chinese & Hindustan",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "Chinese Respect, Xuanzang & Origin of 'Hindustan'",
          items: [
            "1. Chinese 'Yintu/Yindu': Derived from Sindhu via Hindhu/Indu",
            "2. 'Tianzhu' & Xuanzang: 'Heavenly Master'; 7th c. CE monk",
            "3. 'Hindustan': First in a Persian inscription ~1,800 yrs ago"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Sec. 5.3 (p. 82–83)",
          text: "Ancient Chinese texts called India 'Yintu'/'Yindu' and 'Tianzhu' ('Heavenly Master', honouring the Buddha's homeland), while monk Xuanzang stayed 17 years in the 7th century CE. 'Hindustan' first appeared in a Persian inscription ~1,800 years ago."
        },
        beats: [
          beat(
            "Eastern neighbours and later Asian empires also crafted lasting names for the Subcontinent through trade, Buddhist scholarship and royal inscriptions.",
            "Eastern neighbours and later Asian empires also crafted lasting names for the Subcontinent through trade, Buddhist scholarship and royal inscriptions."
          ),
          beat(
            "Step one: ancient Chinese texts called India 'Yintu' or 'Yindu'—another transformation of 'Sindhu' (passing through Hindhu and Indu into Chinese sounds).",
            "Step one: ancient Chinese texts called India Yintu or Yindu, another transformation of Sindhu, passing through Hindhu and Indu into Chinese sounds."
          ),
          beat(
            "Step two: the Chinese also used 'Tianzhu', meaning 'Heavenly Master', showing deep reverence for India as the land of the Buddha. In the 7th century CE, the Chinese monk Xuanzang (formerly spelt Hiuen Tsang) travelled India for 17 years, collecting and translating Sanskrit Buddhist texts.",
            "Step two: the Chinese also used Tianzhu, meaning Heavenly Master, showing deep reverence for India as the land of the Buddha. In the seventh century C E, the Chinese monk Xuanzang, formerly spelt Hiuen Tsang, travelled India for seventeen years, collecting and translating Sanskrit Buddhist texts."
          ),
          beat(
            "Step three: the name 'Hindustan' first appeared in a Persian inscription about 1,800 years ago, and centuries later became the common term used by most newcomers for the entire Indian Subcontinent.",
            "Step three: the name Hindustan first appeared in a Persian inscription about one thousand eight hundred years ago, and centuries later became the common term used by most newcomers for the entire Indian Subcontinent."
          )
        ],
        cues: [
          { b: 0, text: "Asian exchanges added Chinese & later Persian names" },
          { b: 1, text: "Step 1: Chinese 'Yintu' / 'Yindu' adapted from 'Sindhu'" },
          { b: 2, text: "Step 2: 'Tianzhu' ('Heavenly Master') & Xuanzang (17 yrs)" },
          { b: 3, text: "Step 3: 'Hindustan' began in Persian inscription ~1,800 yrs ago" }
        ]
      }
    ],
    "2": [
      {
        id: "sst-ch5-l2-s1",
        section: "5.1",
        sectionTitle: "Geography & Cultural Unity of the Subcontinent",
        pill: "1. Geography & Unity",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "How Geography & Ideas Defined Ancient India",
          center: "Subcontinent Identity",
          items: [
            "Peninsula & Mountains: Himalayas north, seas on three sides",
            "Shifting Polities: Kingdoms rose & fell, yet identity lasted",
            "Cultural Continuity: Pilgrimages, languages & shared epics",
            "Sri Aurobindo: Spiritual unity woven into everyday life"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Sec. 5.1 (p. 75–77)",
          text: "Before 1947 drew modern borders, the Indian Subcontinent's six-country geographic zone formed a distinct world of its own—held together less by one single kingdom than by shared cultural and spiritual life."
        },
        beats: [
          beat(
            "If you look at a physical map of Asia, the Indian Subcontinent stands out like a giant triangle: walled off in the north by the Himalayas and Hindu Kush, and surrounded on the west, south and east by the Arabian Sea, Indian Ocean and Bay of Bengal.",
            "If you look at a physical map of Asia, the Indian Subcontinent stands out like a giant triangle: walled off in the north by the Himalayas and Hindu Kush, and surrounded on the west, south and east by the Arabian Sea, Indian Ocean and Bay of Bengal."
          ),
          beat(
            "Even though dynasties and kingdoms expanded or shrank over millennia, people inside this natural geographic unit shared trade routes, sacred rivers, festivals and stories.",
            "Even though dynasties and kingdoms expanded or shrank over millennia, people inside this natural geographic unit shared trade routes, sacred rivers, festivals and stories."
          ),
          beat(
            "That is why Sri Aurobindo observed that India's cultural and spiritual unity became 'an integral part of life' from very early times—making Bharat recognisable long before modern passports or state lines.",
            "That is why Sri Aurobindo observed that India's cultural and spiritual unity became an integral part of life from very early times, making Bharat recognisable long before modern passports or state lines."
          )
        ],
        cues: [
          { b: 0, text: "Physical map shows clear Himalayan & oceanic boundaries" },
          { b: 1, text: "Shared trade, rivers & epics bridged changing kingdoms" },
          { b: 2, text: "Spiritual & cultural unity preceded modern nation borders" }
        ]
      },
      {
        id: "sst-ch5-l2-s2",
        section: "5.2",
        sectionTitle: "From Sapta Sindhava to Bharatavarsha & Jambudvipa",
        pill: "2. Vedic & Epic Geography",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Regional vs Subcontinent-Wide Indian Names",
          leftHeader: "Ancient Indian Name",
          rightHeader: "Scope & Literal Meaning",
          pairs: [
            { left: "Sapta Sindhava (Rigveda)", right: "Northwest land of 7 rivers" },
            { left: "Bharatavarsha (Mahabharata)", right: "Country of the Bharatas" },
            { left: "Jambudvipa (Epic & Ashoka)", right: "Island of the jamun tree" }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Sec. 5.2 (p. 77–79)",
          text: "Be careful with exam traps: the Rigveda does NOT describe all of India—only northwest 'Sapta Sindhava'. Complete Subcontinent-wide geography first appears in texts like the Mahabharata and Vishnu Purana."
        },
        beats: [
          beat(
            "Historians notice a clear geographic expansion across ancient texts. The Rigveda focuses on the northwest ('Sapta Sindhava'—seven rivers around the Sindhu) and does NOT describe the entire Indian Subcontinent.",
            "Historians notice a clear geographic expansion across ancient texts. The Rigveda focuses on the northwest, Sapta Sindhava, seven rivers around the Sindhu, and does not describe the entire Indian Subcontinent."
          ),
          beat(
            "By the time of the Mahabharata, awareness spans north to south and west to east—naming Kashmira, Kurukshetra, Vanga, Pragjyotisha, Kaccha and Kerala—and introducing 'Bharatavarsha' ('country of the Bharatas', an ancient Vedic tribe).",
            "By the time of the Mahabharata, awareness spans north to south and west to east, naming Kashmira, Kurukshetra, Vanga, Pragjyotisha, Kaccha and Kerala, and introducing Bharatavarsha, country of the Bharatas, an ancient Vedic tribe."
          ),
          beat(
            "The Mahabharata and Emperor Ashoka (~250 BCE) also use 'Jambudvipa' ('island of the jamun tree', NOT mango!). Ashoka's inscriptions apply Jambudvipa to present-day India, Bangladesh, Pakistan and parts of Afghanistan.",
            "The Mahabharata and Emperor Ashoka around two hundred fifty B C E also use Jambudvipa, island of the jamun tree, not mango! Ashoka's inscriptions apply Jambudvipa to present-day India, Bangladesh, Pakistan and parts of Afghanistan."
          )
        ],
        cues: [
          { b: 0, text: "Trap check: Rigveda describes only NW Sapta Sindhava" },
          { b: 1, text: "Mahabharata lists north-south-east-west regions + Bharatavarsha" },
          { b: 2, text: "Jambudvipa = jamun tree (not mango); Ashoka (~250 BCE)" }
        ]
      },
      {
        id: "sst-ch5-l2-s3",
        section: "5.2",
        sectionTitle: "North & South Agree: Purana to Sangam",
        pill: "3. Purana & Tamil Voices",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Sanskrit Purana & Tamil Sangam Map the Same Bharat",
          marks: [
            { shape: "line", x1: 60, y1: 45, x2: 660, y2: 45, color: "white", beat: 0 },
            { shape: "label", x: 360, y: 30, text: "NORTH: Himalayas ('Himadri' / Great Mountain)", color: "white", beat: 0 },
            { shape: "rect", x: 90, y: 68, w: 240, h: 75, color: "yellow", beat: 1 },
            { shape: "label", x: 210, y: 98, text: "Vishnu Purana (Sanskrit)", color: "yellow", beat: 1 },
            { shape: "label", x: 210, y: 122, text: "North of Ocean, South of Snow", color: "white", beat: 1 },
            { shape: "rect", x: 390, y: 68, w: 240, h: 75, color: "green", beat: 2 },
            { shape: "label", x: 510, y: 98, text: "Tamil Sangam (~2,000 yrs)", color: "green", beat: 2 },
            { shape: "label", x: 510, y: 122, text: "Cape Kumari to Himalayas", color: "white", beat: 2 },
            { shape: "line", x1: 60, y1: 168, x2: 660, y2: 168, color: "cyan", beat: 3 },
            { shape: "label", x: 360, y: 192, text: "SOUTH, EAST & WEST: Oceans -> Bharat / Bharatam", color: "cyan", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Sec. 5.2 (p. 79–81)",
          text: "Both northern Sanskrit texts (Vishnu Purana) and southern Tamil Sangam poems (~2,000 years ago) independently framed the exact same geographic borders—proving ancient Indians shared a clear map of their homeland."
        },
        beats: [
          beat(
            "Both northern and southern literary traditions independently used natural features—the snowy northern Himalayas and surrounding oceans—as the fixed coordinates of one shared country.",
            "Both northern and southern literary traditions independently used natural features, the snowy northern Himalayas and surrounding oceans, as the fixed coordinates of one shared country."
          ),
          beat(
            "In Sanskrit, the Vishnu Purana declares: 'uttaram yat samudrasya himadreshcaiva dakshinam, varsham tad bharatam nama'—the country north of the ocean and south of the snowy mountains is Bharata.",
            "In Sanskrit, the Vishnu Purana declares that the country north of the ocean and south of the snowy mountains is Bharata."
          ),
          beat(
            "In ancient Tamil Sangam poetry (~2,000 years old), a poet praises a king whose fame reaches 'from Cape Kumari in the south, from the great mountain in the north, from the oceans on the east and on the west'.",
            "In ancient Tamil Sangam poetry, around two thousand years old, a poet praises a king whose fame reaches from Cape Kumari in the south, from the great mountain in the north, and from the oceans on the east and on the west."
          ),
          beat(
            "That shared north-south vision explains why 'Bharat' (and southern 'Bharatam') remained a living identity straight into the 1950 Constitution's 'India, that is Bharat'.",
            "That shared north-south vision explains why Bharat, and southern Bharatam, remained a living identity straight into the nineteen fifty Constitution's India, that is Bharat."
          )
        ],
        cues: [
          { b: 0, text: "Mountains & seas gave north & south identical boundaries" },
          { b: 1, text: "Vishnu Purana: north of sea, south of snowy Himadri" },
          { b: 2, text: "Sangam poem: Cape Kumari, northern mountain, east & west seas" },
          { b: 3, text: "Shared ancient map leads directly to 'India, that is Bharat'" }
        ]
      },
      {
        id: "sst-ch5-l2-s4",
        section: "5.3",
        sectionTitle: "Tracing the Sindhu Chain Across Languages",
        pill: "4. The Sindhu Name Chain",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "How One River Word Transformed Across Continents",
          items: [
            "1. Sindhu -> Persian Hindhu: 's' became 'h' (6th c. BCE Iran)",
            "2. Hindhu -> Greek Indoi/Indike: Initial 'h' dropped -> India",
            "3. Hindhu -> Indu -> Chinese Yindu: Sound shift to East Asia"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Sec. 5.3 (p. 81–82)",
          text: "Language sound changes explain India's global names: Sanskrit 'Sindhu' shifted to Persian 'Hind'/'Hindu', which lost its 'h' in Greek ('Indoi'/'Indike') to yield Latin 'India' and French 'Inde', while passing east as Chinese 'Yintu'/'Yindu'."
        },
        beats: [
          beat(
            "Sound shifts between languages show how tightly ancient civilisations interacted: one Sanskrit river name—Sindhu—travelled west to Europe and east to China.",
            "Sound shifts between languages show how tightly ancient civilisations interacted: one Sanskrit river name, Sindhu, travelled west to Europe and east to China."
          ),
          beat(
            "Step one: when 6th-century BCE Persians controlled the Indus valley, their language shifted 's' to 'h', turning 'Sindhu' into 'Hind', 'Hidu' and 'Hindu' in royal inscriptions.",
            "Step one: when sixth-century B C E Persians controlled the Indus valley, their language shifted s to h, turning Sindhu into Hind, Hidu and Hindu in royal inscriptions."
          ),
          beat(
            "Step two: ancient Greeks learned of the region from Persian sources, but Greek lacked the initial 'h' sound—turning 'Hindu' into 'Indoi' (people) or 'Indike' (land), which passed via Latin into English 'India' and French 'Inde'.",
            "Step two: ancient Greeks learned of the region from Persian sources, but Greek lacked the initial h sound, turning Hindu into Indoi or Indike, which passed via Latin into English India and French Inde."
          ),
          beat(
            "Step three: travelling eastward, 'Sindhu' shifted through 'Hindhu' and 'Indu' into Chinese 'Yintu' and 'Yindu'—proving both 'India' and 'Yindu' share the exact same river root.",
            "Step three: travelling eastward, Sindhu shifted through Hindhu and Indu into Chinese Yintu and Yindu, proving both India and Yindu share the exact same river root."
          )
        ],
        cues: [
          { b: 0, text: "One Sanskrit river name travelled west and east" },
          { b: 1, text: "Step 1: Sindhu -> Persian Hind / Hidu / Hindu ('s' -> 'h')" },
          { b: 2, text: "Step 2: Greek dropped 'h' -> Indoi / Indike -> India / Inde" },
          { b: 3, text: "Step 3: Sindhu -> Hindhu -> Indu -> Chinese Yintu / Yindu" }
        ]
      },
      {
        id: "sst-ch5-l2-s5",
        section: "5.3",
        sectionTitle: "Xuanzang, Tianzhu & History of Hindustan",
        pill: "5. Xuanzang & Hindustan",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Clarifying Meanings of Foreign Terms",
          leftHeader: "Foreign Term & Origin",
          rightHeader: "Historical Context & Meaning",
          pairs: [
            { left: "Persian: Hind, Hidu, Hindu", right: "Geographical term, not religion" },
            { left: "Chinese: Yindu & Tianzhu", right: "From Sindhu; 'Heavenly Master'" },
            { left: "Hindustan (Persian, ~1800 yrs)", right: "Early inscription -> later use" }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Sec. 5.3 (p. 81–83)",
          text: "Do not confuse ancient terms with modern meanings: 6th-century BCE Persian 'Hindu' meant the land of the Indus (not religion), Chinese 'Tianzhu' honoured the Buddha's land, and 'Hindustan' dates back ~1,800 years in Persia."
        },
        beats: [
          beat(
            "Exam tip: in ancient 6th-century BCE Persian inscriptions, 'Hindu' was purely a geographical name for the land around the Sindhu—it did NOT refer to the Hindu religion as it does today.",
            "Exam tip: in ancient sixth-century B C E Persian inscriptions, Hindu was purely a geographical name for the land around the Sindhu; it did not refer to the Hindu religion as it does today."
          ),
          beat(
            "In China, alongside 'Yindu', texts used 'Tianzhu', meaning 'Heavenly Master'—reflecting deep spiritual respect for India as the birthplace of the Buddha. In the 7th century CE, Xuanzang spent 17 years visiting Indian centres of learning, meeting scholars and translating Buddhist manuscripts.",
            "In China, alongside Yindu, texts used Tianzhu, meaning Heavenly Master, reflecting deep spiritual respect for India as the birthplace of the Buddha. In the seventh century C E, Xuanzang spent seventeen years visiting Indian centres of learning, meeting scholars and translating Buddhist manuscripts."
          ),
          beat(
            "Finally, note the timeline of 'Hindustan': it was NOT first a Greek inscription (false!), but appeared in a Persian inscription around 1,800 years ago before later becoming widely used across the Subcontinent.",
            "Finally, note the timeline of Hindustan: it was not first a Greek inscription, that is false, but appeared in a Persian inscription around one thousand eight hundred years ago before later becoming widely used across the Subcontinent."
          )
        ],
        cues: [
          { b: 0, text: "Ancient Persian 'Hindu' was geographic, NOT religious" },
          { b: 1, text: "Tianzhu ('Heavenly Master') & Xuanzang's 17-year study tour" },
          { b: 2, text: "Hindustan came from a Persian inscription ~1,800 years ago" }
        ]
      },
      {
        id: "sst-ch5-l2-s6",
        section: "5.1",
        sectionTitle: "One Land, Many Names: Synthesis",
        pill: "6. Synthesis of Names",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "How Internal & External Names Converged",
          center: "India, That Is Bharat",
          items: [
            "Vedic & Epic Roots: Sapta Sindhava, Bharatavarsha, Jambudvipa",
            "Geographic Consensus: Ashoka, Vishnu Purana & Tamil Sangam",
            "Global River Echoes: Hind, Indoi/Indike, Yindu, Hindustan, India",
            "1950 Constitution: Unites 'India' & 'Bharat' on page one"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 5 · Summary (p. 75–84)",
          text: "Every name for India tells a chapter of our story—from Vedic rivers and epic Bharatavarsha to Ashoka's Jambudvipa, Sangam borders, and Persian, Greek and Chinese encounters, culminating in 'India, that is Bharat'."
        },
        beats: [
          beat(
            "Looking across three millennia, two distinct naming streams flowed together: names created by Indians inside the Subcontinent, and names coined by neighbours across Asia and Europe.",
            "Looking across three millennia, two distinct naming streams flowed together: names created by Indians inside the Subcontinent, and names coined by neighbours across Asia and Europe."
          ),
          beat(
            "Inside the land, names grew from regional rivers (Rigveda's Sapta Sindhava) to the full Subcontinent (Mahabharata's Bharatavarsha and Jambudvipa, Ashoka's Jambudvipa, the Vishnu Purana's Bharata and Sangam poetry's Cape Kumari to Himalayas).",
            "Inside the land, names grew from regional rivers like the Rigveda's Sapta Sindhava to the full Subcontinent: Mahabharata's Bharatavarsha and Jambudvipa, Ashoka's Jambudvipa, the Vishnu Purana's Bharata, and Sangam poetry from Cape Kumari to the Himalayas."
          ),
          beat(
            "Outside the land, nearly every name echoed the Sindhu River—Persian Hind/Hindu and later Hindustan, Greek Indoi/Indike leading to India, and Chinese Yindu—alongside Tianzhu honouring Buddhist learning.",
            "Outside the land, nearly every name echoed the Sindhu River: Persian Hind or Hindu and later Hindustan, Greek Indoi or Indike leading to India, and Chinese Yindu, alongside Tianzhu honouring Buddhist learning."
          ),
          beat(
            "When independent India adopted its Constitution in 1950, the very opening line—'India, that is Bharat' ('Bharat arthath India')—honoured both streams as one living nation.",
            "When independent India adopted its Constitution in nineteen fifty, the very opening line, India, that is Bharat, and Bharat arthath India, honoured both streams as one living nation."
          )
        ],
        cues: [
          { b: 0, text: "Internal heritage + external contacts shaped India's names" },
          { b: 1, text: "Sapta Sindhava -> Bharatavarsha, Jambudvipa & Bharata" },
          { b: 2, text: "Sindhu echoed globally as Hind, Indoi, Yindu & Hindustan" },
          { b: 3, text: "1950 Constitution unites both in 'India, that is Bharat'" }
        ]
      }
    ]
  }
};
import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SST_CH8 = {
  id: "cbse-6-social-science-unity-in-diversity-or-many-in-the-one",
  chapter: "unity-in-diversity-or-many-in-the-one",
  title: "Unity in Diversity, or 'Many in the One'",
  textbookRef: "NCERT Class 6 Exploring Society: India and Beyond · Ch. 8 Unity in Diversity, or 'Many in the One'",
  levels: {
    "1": [
      {
        id: "sst-ch8-l1-s1",
        section: "8.1",
        sectionTitle: "A Rich Diversity: People of India",
        pill: "1. People of India Project",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Anthropological Survey: 'People of India' Project",
          marks: [
            { shape: "rect", x: 30, y: 24, w: 200, h: 72, color: "cyan", beat: 0 },
            { shape: "label", x: 52, y: 52, text: "1.4 Billion People", color: "cyan", beat: 0 },
            { shape: "label", x: 52, y: 76, text: "18% of World Population", color: "white", beat: 0 },
            { shape: "rect", x: 260, y: 24, w: 200, h: 72, color: "yellow", beat: 1 },
            { shape: "label", x: 282, y: 52, text: "4,635 Communities", color: "yellow", beat: 1 },
            { shape: "label", x: 282, y: 76, text: "Across All States", color: "white", beat: 1 },
            { shape: "rect", x: 490, y: 24, w: 200, h: 72, color: "green", beat: 2 },
            { shape: "label", x: 515, y: 52, text: "325 Languages", color: "green", beat: 2 },
            { shape: "label", x: 515, y: 76, text: "Using 25 Scripts", color: "white", beat: 2 },
            { shape: "line", x1: 90, y1: 122, x2: 630, y2: 122, color: "pink", beat: 3 },
            { shape: "rect", x: 135, y: 138, w: 450, h: 52, color: "pink", beat: 3 },
            { shape: "label", x: 168, y: 169, text: "Vincent Smith: India offers 'Unity in Diversity'", color: "yellow", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Sec. 8.1 (pp. 125–126)",
          text: "The Anthropological Survey of India's 'People of India' project surveyed 4,635 communities across all states and counted 325 languages written in 25 scripts. Historian Vincent Smith concluded that India offers 'unity in diversity'."
        },
        beats: [
          beat(
            "Travelling across India by train reveals changing landscapes, dresses, foods, languages, and scripts. With over 1.4 billion people (about 18 percent of humanity), India's variety is naturally immense.",
            "Travelling across India by train reveals changing landscapes, dresses, foods, languages, and scripts. With over one point four billion people, about eighteen percent of humanity, India's variety is naturally immense."
          ),
          beat(
            "In the late 20th century, the Anthropological Survey of India conducted the 'People of India' project, surveying 4,635 communities across every state.",
            "In the late twentieth century, the Anthropological Survey of India conducted the People of India project, surveying four thousand six hundred thirty-five communities across every state."
          ),
          beat(
            "The project counted 325 languages using 25 scripts, and observed that many Indians are migrants living away from their birthplace or original community.",
            "The project counted three hundred twenty-five languages using twenty-five scripts, and observed that many Indians are migrants living away from their birthplace or original community."
          ),
          beat(
            "Over a century ago, British historian Vincent Smith wondered how a history of such bewildering diversity could be written, and found the answer: India offers 'unity in diversity'.",
            "Over a century ago, British historian Vincent Smith wondered how a history of such bewildering diversity could be written, and found the answer: India offers unity in diversity."
          )
        ],
        cues: [
          { b: 0, text: "1.4 billion people (~18% of world)" },
          { b: 1, text: "ASI survey: 4,635 communities" },
          { b: 2, text: "325 languages, 25 scripts & migration" },
          { b: 3, text: "Vincent Smith: 'Unity in diversity'" }
        ]
      },
      {
        id: "sst-ch8-l1-s2",
        section: "8.2",
        sectionTitle: "Unity in Food: Grains & Spices",
        pill: "2. Staple Grains, Pulses & Spices",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Same Ingredients, Endless Regional Dishes",
          center: "Shared Indian Kitchen",
          items: [
            "Cereals: Rice, Wheat, Barley",
            "Millets: Bajra, Jowar, Ragi",
            "Pulses: Dals, Grams, Rajma",
            "Spices: Turmeric, Ginger, Cumin",
            "Cardamom & Black Pepper"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Sec. 8.2 (pp. 127–128)",
          text: "India has thousands or even lakhs of regional dishes, yet almost every region relies on the same staple grains, pulses, and spices — showing how shared ingredients create endless variety."
        },
        beats: [
          beat(
            "You can taste thousands — even lakhs — of distinct regional dishes across India, yet most of them start from the same basic ingredients.",
            "You can taste thousands, even lakhs, of distinct regional dishes across India, yet most of them start from the same basic ingredients."
          ),
          beat(
            "Common staple cereals include rice (such as basmati, ponni, sona masuri, and kollam), wheat, and barley, alongside nutritious millets like pearl millet (bajra), sorghum (jowar), and finger millet (ragi).",
            "Common staple cereals include rice, such as basmati, ponni, sona masuri, and kollam, wheat, and barley, alongside nutritious millets like pearl millet or bajra, sorghum or jowar, and finger millet or ragi."
          ),
          beat(
            "Pulses such as moong, masoor, arhar, and chana dal, along with grams, rajma, and lobia, appear in kitchens from north to south.",
            "Pulses such as moong, masoor, arhar, and chana dal, along with grams, rajma, and lobia, appear in kitchens from north to south."
          ),
          beat(
            "Shared spices like turmeric, ginger, cumin, cardamom, and black pepper — plus common vegetables and cooking oils — unite Indian cooking while letting every region craft unique flavours.",
            "Shared spices like turmeric, ginger, cumin, cardamom, and black pepper, plus common vegetables and cooking oils, unite Indian cooking while letting every region craft unique flavours."
          )
        ],
        cues: [
          { b: 0, text: "Thousands of dishes from shared staples" },
          { b: 1, text: "Cereals & millets: rice, wheat, bajra, jowar, ragi" },
          { b: 2, text: "Pulses: dals, grams, rajma & lobia" },
          { b: 3, text: "Spices: turmeric, ginger, cumin, cardamom, pepper" }
        ]
      },
      {
        id: "sst-ch8-l1-s3",
        section: "8.3",
        sectionTitle: "Textiles, Saris & Chintz",
        pill: "3. Sari, Dhoti & Famous Weaves",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Unstitched Cloth & India's Famous Weaves",
          center: "Sari & Dhoti (Unstitched Cloth)",
          items: [
            "Banarasi & Kanjivaram Silk",
            "Paithani & Patan Patola",
            "Assam Muga & Mysore Silk",
            "Cotton & Vaishali Stone Relief",
            "17th-c. Chintz Global Fame"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Sec. 8.3 (pp. 128–131)",
          text: "Traditional Indian garments like the sari and dhoti are plain unstitched lengths of cloth woven and draped differently across regions. Indian cotton printed as 'chintz' became so popular in 17th-century Europe that England and France banned its import."
        },
        beats: [
          beat(
            "Though every region has its own style of dress, traditional Indian clothing shares the idea of an unstitched length of cloth — most famously the sari (and the dhoti).",
            "Though every region has its own style of dress, traditional Indian clothing shares the idea of an unstitched length of cloth, most famously the sari and the dhoti."
          ),
          beat(
            "The sari comes in hundreds of cotton, silk, and modern synthetic varieties. Famous silk saris include Banarasi, Kanjivaram, Paithani, Patan Patola, Muga (from Assam), and Mysore silk.",
            "The sari comes in hundreds of cotton, silk, and modern synthetic varieties. Famous silk saris include Banarasi, Kanjivaram, Paithani, Patan Patola, Muga from Assam, and Mysore silk."
          ),
          beat(
            "An ancient stone relief from Vaishali (Bihar) shows that women wore the sari many centuries ago, and communities still drape it in dozens of creative regional styles.",
            "An ancient stone relief from Vaishali in Bihar shows that women wore the sari many centuries ago, and communities still drape it in dozens of creative regional styles."
          ),
          beat(
            "Indian textiles were prized worldwide for their cotton and natural dyes. A vibrant printed cotton cloth called 'chintz' swept 17th-century Europe with huge demand.",
            "Indian textiles were prized worldwide for their cotton and natural dyes. A vibrant printed cotton cloth called chintz swept seventeenth-century Europe with huge demand."
          ),
          beat(
            "Chintz became so popular that sales of European cloth fell — leading England and France to ban imports of Indian chintz to protect their own textile industries.",
            "Chintz became so popular that sales of European cloth fell, leading England and France to ban imports of Indian chintz to protect their own textile industries."
          )
        ],
        cues: [
          { b: 0, text: "Sari & dhoti: plain unstitched cloth" },
          { b: 1, text: "Banarasi, Kanjivaram, Paithani, Patola, Muga" },
          { b: 2, text: "Vaishali relief & varied draping styles" },
          { b: 3, text: "Printed cotton chintz loved in Europe" },
          { b: 4, text: "17th-c. import bans by England & France" }
        ]
      },
      {
        id: "sst-ch8-l1-s4",
        section: "8.4",
        sectionTitle: "Harvest Festivals Across India",
        pill: "4. Makara Sankranti & Harvest Names",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "One Harvest Season (~Jan 14), Many Regional Names",
          marks: [
            { shape: "circle", cx: 360, cy: 105, r: 52, color: "yellow", beat: 0 },
            { shape: "label", x: 325, y: 100, text: "JAN 14", color: "yellow", beat: 0 },
            { shape: "label", x: 316, y: 120, text: "Harvest Unity", color: "white", beat: 0 },
            { shape: "rect", x: 25, y: 20, w: 250, h: 66, color: "cyan", beat: 1 },
            { shape: "label", x: 40, y: 46, text: "North & West:", color: "cyan", beat: 1 },
            { shape: "label", x: 40, y: 69, text: "Lohri, Maghi, Uttarayan, Khichdi", color: "white", beat: 1 },
            { shape: "rect", x: 445, y: 20, w: 250, h: 66, color: "green", beat: 2 },
            { shape: "label", x: 460, y: 46, text: "East & Northeast:", color: "green", beat: 2 },
            { shape: "label", x: 460, y: 69, text: "Magh Bihu, Poush Songkranti", color: "white", beat: 2 },
            { shape: "rect", x: 185, y: 158, w: 350, h: 44, color: "pink", beat: 3 },
            { shape: "label", x: 202, y: 185, text: "South: Pongal, Pedda Panduga, Makara Vilakku", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Sec. 8.4 (pp. 131–133)",
          text: "Around January 14 every year, people across India celebrate the start of the harvest season on the same occasion under different regional names such as Makara Sankranti, Pongal, Lohri, Uttarayan, and Magh Bihu."
        },
        beats: [
          beat(
            "India celebrates a huge variety of festivals, and many major celebrations occur on the exact same date across the country with different local names and customs.",
            "India celebrates a huge variety of festivals, and many major celebrations occur on the exact same date across the country with different local names and customs."
          ),
          beat(
            "Around January 14, Makara Sankranti marks the harvest season. In the north and west it is called Shishur Saenkraat (Kashmir), Maghi or Lohri (Punjab, Haryana), Khichdi Parv (North India), and Uttarayan (Gujarat).",
            "Around January fourteenth, Makara Sankranti marks the harvest season. In the north and west it is called Shishur Saenkraat in Kashmir, Maghi or Lohri in Punjab and Haryana, Khichdi Parv in North India, and Uttarayan in Gujarat."
          ),
          beat(
            "In eastern and northeastern India, the same harvest festival is celebrated with joy as Magh Bihu in Assam and Poush Songkranti in West Bengal.",
            "In eastern and northeastern India, the same harvest festival is celebrated with joy as Magh Bihu in Assam and Poush Songkranti in West Bengal."
          ),
          beat(
            "In southern India, it is celebrated as Pongal (Tamil Nadu), Pedda Panduga (Andhra Pradesh), Makara Sankramana (Karnataka), and Makara Vilakku (Kerala) — one harvest spirit expressed in many forms.",
            "In southern India, it is celebrated as Pongal in Tamil Nadu, Pedda Panduga in Andhra Pradesh, Makara Sankramana in Karnataka, and Makara Vilakku in Kerala, showing one harvest spirit expressed in many forms."
          )
        ],
        cues: [
          { b: 0, text: "Same date, different regional festival names" },
          { b: 1, text: "Makara Sankranti: Lohri, Uttarayan, Khichdi" },
          { b: 2, text: "East: Magh Bihu & Poush Songkranti" },
          { b: 3, text: "South: Pongal, Pedda Panduga, Vilakku" }
        ]
      },
      {
        id: "sst-ch8-l1-s5",
        section: "8.5",
        sectionTitle: "Panchatantra: Fables That Travelled",
        pill: "5. Panchatantra by Vishnu Sharma",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "How the Panchatantra Spread Worldwide",
          items: [
            "1. Sanskrit fables (2,200+ yrs ago)",
            "2. Adapted in Indian languages",
            "3. 200 versions in 50+ tongues"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Sec. 8.5 (pp. 133–134)",
          text: "Indian literature shares common themes despite differences in language. The Panchatantra, attributed to Vishnu Sharma over 2,200 years ago, uses animal characters to teach life wisdom and inspired ~200 adaptations in over 50 languages."
        },
        beats: [
          beat(
            "Indian literature is extraordinarily diverse in languages and styles, yet shared stories and moral themes weave it together.",
            "Indian literature is extraordinarily diverse in languages and styles, yet shared stories and moral themes weave it together."
          ),
          beat(
            "The Panchatantra is an ancient collection of fables — attributed to sage Vishnu Sharma — written in Sanskrit at least 2,200 years ago, using talking animals to teach practical wisdom and life skills.",
            "The Panchatantra is an ancient collection of fables, attributed to sage Vishnu Sharma, written in Sanskrit at least two thousand two hundred years ago, using talking animals to teach practical wisdom and life skills."
          ),
          beat(
            "Over the centuries, these delightful stories were retold and adapted into nearly every Indian language, reaching children and adults in every region.",
            "Over the centuries, these delightful stories were retold and adapted into nearly every Indian language, reaching children and adults in every region."
          ),
          beat(
            "The Panchatantra also travelled far beyond India — to Southeast Asia, the Arab world, and Europe — inspiring about 200 adaptations in more than 50 languages worldwide.",
            "The Panchatantra also travelled far beyond India, to Southeast Asia, the Arab world, and Europe, inspiring about two hundred adaptations in more than fifty languages worldwide."
          )
        ],
        cues: [
          { b: 0, text: "Literature shares themes across languages" },
          { b: 1, text: "Vishnu Sharma's Sanskrit fables (2,200+ yrs)" },
          { b: 2, text: "Adapted across nearly every Indian language" },
          { b: 3, text: "~200 adaptations in 50+ world languages" }
        ]
      },
      {
        id: "sst-ch8-l1-s6",
        section: "8.5",
        sectionTitle: "Ramayana & Mahabharata Retellings",
        pill: "6. Epics Across Regions & Tribes",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Epics Connecting Regions & Communities",
          center: "Ramayana & Mahabharata",
          items: [
            "7,000+ Original Sanskrit Pages",
            "100+ Folk Versions in Tamil Nadu",
            "Tribal Versions: Bhils, Gonds, Mundas",
            "Northeast & Himalayan Legends",
            "K.S. Singh: Pandava Folklore Web"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Sec. 8.5 (pp. 134–136)",
          text: "India's two great epics, the Ramayana and Mahabharata, have been translated and adapted across India and Southeast Asia for over 2,000 years — including countless folk versions and tribal traditions of the Bhils, Gonds, and Mundas."
        },
        beats: [
          beat(
            "India's two great epics, the Ramayana and the Mahabharata — together filling around 7,000 pages in original Sanskrit — tell stories of heroes who struggle to re-establish dharma (righteousness).",
            "India's two great epics, the Ramayana and the Mahabharata, together filling around seven thousand pages in original Sanskrit, tell stories of heroes who struggle to re-establish dharma or righteousness."
          ),
          beat(
            "For over two millennia, both epics were translated and reshaped into regional literatures and folk traditions across India and Southeast Asia. One scholar counted about a hundred folk Mahabharatas in Tamil Nadu alone.",
            "For over two millennia, both epics were translated and reshaped into regional literatures and folk traditions across India and Southeast Asia. One scholar counted about a hundred folk Mahabharatas in Tamil Nadu alone."
          ),
          beat(
            "Tribal communities — including the Bhils, Gonds, Mundas, and tribes of the Northeast and the Himalayas — have their own vibrant versions and local legends of the epics.",
            "Tribal communities, including the Bhils, Gonds, Mundas, and tribes of the Northeast and the Himalayas, have their own vibrant versions and local legends of the epics."
          ),
          beat(
            "As anthropologist K.S. Singh observed: 'There is hardly a place in the country which the epic heroes such as the Pandavas, did not visit according to folklores' — forming a dense web of shared cultural memory.",
            "As anthropologist K S Singh observed: There is hardly a place in the country which the epic heroes such as the Pandavas did not visit according to folklores, forming a dense web of shared cultural memory."
          )
        ],
        cues: [
          { b: 0, text: "Two Sanskrit epics of dharma (~7,000 pp.)" },
          { b: 1, text: "100+ folk Mahabharatas in Tamil Nadu" },
          { b: 2, text: "Tribal epics: Bhils, Gonds, Mundas, NE" },
          { b: 3, text: "K.S. Singh: Pandava folklore links India" }
        ]
      }
    ],
    "2": [
      {
        id: "sst-ch8-l2-s1",
        section: "8.1",
        sectionTitle: "Tagore, Sri Aurobindo & Vincent Smith",
        pill: "1. 'Many in the One' Philosophy",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Key Thinkers on Unity in Diversity",
          leftHeader: "Thinker / Historian",
          rightHeader: "Core Insight on India",
          pairs: [
            {
              left: "Rabindranath Tagore",
              right: "Touch of the One in the many"
            },
            {
              left: "Sri Aurobindo",
              right: "Many in the One; Swadharma"
            },
            {
              left: "Vincent Smith (Historian)",
              right: "India offers unity in diversity"
            }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Sec. 8.1 (pp. 125–126)",
          text: "Rabindranath Tagore prayed never to lose 'the touch of the one in the play of the many', while Sri Aurobindo explained that 'Many in the One' allows India to honour each group's Swabhava and Swadharma."
        },
        beats: [
          beat(
            "Chapter 8 opens with two famous Indian thinkers. Poet Rabindranath Tagore prayed to experience 'the touch of the one in the play of the many' — celebrating joyful variety rooted in oneness.",
            "Chapter eight opens with two famous Indian thinkers. Poet Rabindranath Tagore prayed to experience the touch of the one in the play of the many, celebrating joyful variety rooted in oneness."
          ),
          beat(
            "Philosopher Sri Aurobindo called this 'the Many in the One' — explaining that unity in diversity is India's natural path, anchored in Swabhava (one's true nature) and Swadharma (one's true duty).",
            "Philosopher Sri Aurobindo called this the Many in the One, explaining that unity in diversity is India's natural path, anchored in Swabhava or one's true nature, and Swadharma or one's true duty."
          ),
          beat(
            "Unity does NOT mean uniformity (making everyone dress, eat, or speak identically). Historian Vincent Smith saw that India's diverse regions still share an unmistakable civilisational bond.",
            "Unity does not mean uniformity, or making everyone dress, eat, or speak identically. Historian Vincent Smith saw that India's diverse regions still share an unmistakable civilisational bond."
          ),
          beat(
            "Modern migration highlighted by the 'People of India' survey reinforces this bond: as people move across states for work and study, cuisines, languages, and festivals mingle every day.",
            "Modern migration highlighted by the People of India survey reinforces this bond: as people move across states for work and study, cuisines, languages, and festivals mingle every day."
          )
        ],
        cues: [
          { b: 0, text: "Tagore: 'touch of the one in the many'" },
          { b: 1, text: "Sri Aurobindo: Swabhava & Swadharma" },
          { b: 2, text: "Unity is not uniformity (Vincent Smith)" },
          { b: 3, text: "Migration weaves communities together" }
        ]
      },
      {
        id: "sst-ch8-l2-s2",
        section: "8.2",
        sectionTitle: "Food: One Pantry, Endless Dishes",
        pill: "2. Food: Shared Base, Local Art",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Unity & Diversity in Indian Cuisine",
          leftHeader: "Underlying Unity (Base)",
          rightHeader: "Regional Diversity (Dishes)",
          pairs: [
            {
              left: "Rice, wheat, barley & millets",
              right: "Idli, roti, bhakri & khichdi"
            },
            {
              left: "Pulses: arhar, moong & chana",
              right: "Sambar, dal fry & rasam styles"
            },
            {
              left: "Turmeric, ginger, pepper, cumin",
              right: "Unique spice blends per region"
            }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Sec. 8.2 (pp. 127–128)",
          text: "Indian food illustrates 'Many in the One': from the same staple grains, dals, and spices, different climates, soils, and culinary traditions create an endless variety of regional dishes."
        },
        beats: [
          beat(
            "Why does food provide such a clear lesson in unity in diversity? Because the basic pantry across India overlaps widely, even though finished meals look and taste remarkably different.",
            "Why does food provide such a clear lesson in unity in diversity? Because the basic pantry across India overlaps widely, even though finished meals look and taste remarkably different."
          ),
          beat(
            "One staple grain — rice or wheat or millet — becomes steamed idlis and dosas in the south, rotis or parathas in the north, bhakri in Maharashtra, and khichdi across states.",
            "One staple grain, such as rice or wheat or millet, becomes steamed idlis and dosas in the south, rotis or parathas in the north, bhakri in Maharashtra, and khichdi across states."
          ),
          beat(
            "Similarly, common pulses (arhar, moong, masoor, chana, rajma) and everyday spices (turmeric, cumin, ginger, cardamom, black pepper) are combined with local oils and vegetables to invent thousands of recipes.",
            "Similarly, common pulses like arhar, moong, masoor, chana, and rajma, and everyday spices like turmeric, cumin, ginger, cardamom, and black pepper, are combined with local oils and vegetables to invent thousands of recipes."
          ),
          beat(
            "Thus, the same ingredients represent underlying unity, while regional creativity and local geography produce rich culinary diversity.",
            "Thus, the same ingredients represent underlying unity, while regional creativity and local geography produce rich culinary diversity."
          )
        ],
        cues: [
          { b: 0, text: "Shared pantry -> diverse regional meals" },
          { b: 1, text: "Same grains become idli, roti, bhakri" },
          { b: 2, text: "Pulses & spices tailored by local taste" },
          { b: 3, text: "Shared ingredients = unity; recipes = diversity" }
        ]
      },
      {
        id: "sst-ch8-l2-s3",
        section: "8.3",
        sectionTitle: "Textiles: Craft, Heritage & Trade",
        pill: "3. Sari Craft & Global Chintz Trade",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "From Simple Unstitched Cloth to Global Craft",
          items: [
            "1. One unstitched cloth form",
            "2. Regional weaves, dyes & drapes",
            "3. Global demand & 17th-c. bans"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Sec. 8.3 (pp. 128–131)",
          text: "Travellers admired the sari for its simplicity, versatility, and artistry — from ancient Vaishali reliefs to silk weaves like Banarasi, Kanjivaram, Paithani, Patola, and Muga, and printed cotton chintz sought around the world."
        },
        beats: [
          beat(
            "Like food, Indian textiles reveal unity inside variety: a single unstitched cloth — the sari or dhoti — remains recognisable from Kashmir to Kanyakumari.",
            "Like food, Indian textiles reveal unity inside variety: a single unstitched cloth, the sari or dhoti, remains recognisable from Kashmir to Kanyakumari."
          ),
          beat(
            "Step one is that shared unstitched form — simple, cool in tropical climates, and versatile enough to double as a head cover, sling, or wrap.",
            "Step one is that shared unstitched form: simple, cool in tropical climates, and versatile enough to double as a head cover, sling, or wrap."
          ),
          beat(
            "Step two is regional artistry: weavers in different parts of India mastered distinct looms, silk varieties (Banarasi, Kanjivaram, Paithani, Patan Patola, Muga, Mysore), cotton patterns, and draping styles.",
            "Step two is regional artistry: weavers in different parts of India mastered distinct looms, silk varieties like Banarasi, Kanjivaram, Paithani, Patan Patola, Muga, and Mysore, cotton patterns, and draping styles."
          ),
          beat(
            "Step three is global impact: India produced the world's finest cottons and printed chintz, whose vibrant fast colours so dominated 17th-century European fashion that England and France banned chintz imports to save local jobs.",
            "Step three is global impact: India produced the world's finest cottons and printed chintz, whose vibrant fast colours so dominated seventeenth-century European fashion that England and France banned chintz imports to save local jobs."
          )
        ],
        cues: [
          { b: 0, text: "Unstitched cloth unites regional dress" },
          { b: 1, text: "Simplicity & versatility of sari/dhoti" },
          { b: 2, text: "Regional silk & cotton weaving mastery" },
          { b: 3, text: "Global chintz craze & European bans" }
        ]
      },
      {
        id: "sst-ch8-l2-s4",
        section: "8.4",
        sectionTitle: "Seasons, Sky & Shared Celebrations",
        pill: "4. One Sun, Many Harvest Festivals",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "January 14 Harvest Festival Across Regions",
          leftHeader: "Region / States",
          rightHeader: "Festival Name(s)",
          pairs: [
            {
              left: "Punjab, Kashmir & Gujarat",
              right: "Lohri, Saenkraat & Uttarayan"
            },
            {
              left: "Assam, Bengal & North India",
              right: "Magh Bihu, Poush & Khichdi"
            },
            {
              left: "TN, Andhra & Kerala",
              right: "Pongal, Pedda Panduga, Vilakku"
            }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Sec. 8.4 (pp. 131–133)",
          text: "Despite different names and local traditions — bonfires in Lohri, kites in Uttarayan, overflowing rice in Pongal, feasting in Magh Bihu — all these festivals celebrate the same mid-January harvest transition."
        },
        beats: [
          beat(
            "Why do more than a dozen Indian states celebrate a major festival on or around January 14 every year? Because India's agricultural calendar follows the sun and changing seasons.",
            "Why do more than a dozen Indian states celebrate a major festival on or around January fourteenth every year? Because India's agricultural calendar follows the sun and changing seasons."
          ),
          beat(
            "In northern and western states, communities welcome warmer days and winter crops with bonfires at Lohri and Maghi (Punjab, Haryana), Shishur Saenkraat (Kashmir), Khichdi Parv (North India), and kite flying at Uttarayan (Gujarat).",
            "In northern and western states, communities welcome warmer days and winter crops with bonfires at Lohri and Maghi in Punjab and Haryana, Shishur Saenkraat in Kashmir, Khichdi Parv in North India, and kite flying at Uttarayan in Gujarat."
          ),
          beat(
            "In Assam and Bengal, families gather for community feasts and seasonal sweets during Magh Bihu and Poush Songkranti.",
            "In Assam and Bengal, families gather for community feasts and seasonal sweets during Magh Bihu and Poush Songkranti."
          ),
          beat(
            "Across the south — Pongal in Tamil Nadu, Pedda Panduga in Andhra Pradesh, Makara Sankramana in Karnataka, and Makara Vilakku in Kerala — farmers thank nature, cattle, and the sun for the new harvest.",
            "Across the south, through Pongal in Tamil Nadu, Pedda Panduga in Andhra Pradesh, Makara Sankramana in Karnataka, and Makara Vilakku in Kerala, farmers thank nature, cattle, and the sun for the new harvest."
          )
        ],
        cues: [
          { b: 0, text: "Solar & harvest cycle unites Jan 14" },
          { b: 1, text: "North/West: Lohri, Saenkraat, Uttarayan" },
          { b: 2, text: "East: Magh Bihu & Poush Songkranti" },
          { b: 3, text: "South: Pongal, Panduga, Vilakku" }
        ]
      },
      {
        id: "sst-ch8-l2-s5",
        section: "8.5",
        sectionTitle: "Epics, Moral Values & Oral Culture",
        pill: "5. How Epics & Fables Connect India",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Shared Epics & Fables Across Oral & Written India",
          marks: [
            { shape: "rect", x: 245, y: 76, w: 230, h: 58, color: "yellow", beat: 0 },
            { shape: "label", x: 266, y: 102, text: "DHARMA & MORAL STORIES", color: "yellow", beat: 0 },
            { shape: "label", x: 280, y: 122, text: "Shared Cultural Memory", color: "white", beat: 0 },
            { shape: "line", x1: 245, y1: 92, x2: 185, y2: 55, color: "cyan", beat: 1 },
            { shape: "rect", x: 25, y: 20, w: 190, h: 50, color: "cyan", beat: 1 },
            { shape: "label", x: 42, y: 49, text: "Panchatantra (Global)", color: "white", beat: 1 },
            { shape: "line", x1: 475, y1: 92, x2: 535, y2: 55, color: "green", beat: 2 },
            { shape: "rect", x: 505, y: 20, w: 190, h: 50, color: "green", beat: 2 },
            { shape: "label", x: 520, y: 49, text: "100+ Tamil Folk Versions", color: "white", beat: 2 },
            { shape: "line", x1: 245, y1: 120, x2: 185, y2: 158, color: "pink", beat: 3 },
            { shape: "rect", x: 25, y: 148, w: 215, h: 48, color: "pink", beat: 3 },
            { shape: "label", x: 40, y: 176, text: "Tribal Legends (Bhil, Gond)", color: "white", beat: 3 },
            { shape: "line", x1: 475, y1: 120, x2: 535, y2: 158, color: "cyan", beat: 3 },
            { shape: "rect", x: 480, y: 148, w: 215, h: 48, color: "cyan", beat: 3 },
            { shape: "label", x: 496, y: 176, text: "Oral Verses in Villages", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Sec. 8.5 (pp. 134–136)",
          text: "For over two millennia, the Ramayana, Mahabharata, and Panchatantra shaped everyday wisdom across India — even among non-literate villagers who knew hundreds of verses by heart and among tribal communities with their own versions."
        },
        beats: [
          beat(
            "Literature does not merely entertain — the Ramayana, Mahabharata, and Panchatantra taught ethical values like dharma, truth, loyalty, and practical wisdom across social classes and regions.",
            "Literature does not merely entertain: the Ramayana, Mahabharata, and Panchatantra taught ethical values like dharma, truth, loyalty, and practical wisdom across social classes and regions."
          ),
          beat(
            "The Panchatantra's animal fables crossed linguistic and religious borders, flowing from Sanskrit into regional Indian tongues and becoming ~200 world classics in Asia, the Arab world, and Europe.",
            "The Panchatantra's animal fables crossed linguistic and religious borders, flowing from Sanskrit into regional Indian tongues and becoming about two hundred world classics in Asia, the Arab world, and Europe."
          ),
          beat(
            "The epics inspired countless creative retellings — from classical poetry and temple sculpture to nearly a hundred folk Mahabharatas in Tamil Nadu and performances across Southeast Asia.",
            "The epics inspired countless creative retellings, from classical poetry and temple sculpture to nearly a hundred folk Mahabharatas in Tamil Nadu and performances across Southeast Asia."
          ),
          beat(
            "Because India prized oral memory, even non-literate villagers knew hundreds of verses by heart and linked local hills, rivers, and tribal legends of the Bhils, Gonds, and Mundas to epic heroes like the Pandavas.",
            "Because India prized oral memory, even non-literate villagers knew hundreds of verses by heart and linked local hills, rivers, and tribal legends of the Bhils, Gonds, and Mundas to epic heroes like the Pandavas."
          )
        ],
        cues: [
          { b: 0, text: "Stories teach shared dharma & values" },
          { b: 1, text: "Panchatantra bridges India & the world" },
          { b: 2, text: "Regional, folk & SE Asian adaptations" },
          { b: 3, text: "Oral memory & tribal Pandava folklore" }
        ]
      },
      {
        id: "sst-ch8-l2-s6",
        section: "8.1",
        sectionTitle: "Unity Enriched by Diversity",
        pill: "6. Synthesis: Diversity as Strength",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Synthesis: Unity Nourishing Diversity",
          marks: [
            { shape: "rect", x: 110, y: 150, w: 500, h: 44, color: "yellow", beat: 0 },
            { shape: "label", x: 175, y: 177, text: "UNDERLYING UNITY (Shared Roots & Values)", color: "yellow", beat: 0 },
            { shape: "rect", x: 55, y: 82, w: 135, h: 48, color: "cyan", beat: 1 },
            { shape: "label", x: 75, y: 111, text: "Food Staples", color: "white", beat: 1 },
            { shape: "rect", x: 215, y: 82, w: 135, h: 48, color: "green", beat: 1 },
            { shape: "label", x: 230, y: 111, text: "Sari & Craft", color: "white", beat: 1 },
            { shape: "rect", x: 375, y: 82, w: 135, h: 48, color: "pink", beat: 2 },
            { shape: "label", x: 392, y: 111, text: "Harvest Joys", color: "white", beat: 2 },
            { shape: "rect", x: 535, y: 82, w: 135, h: 48, color: "cyan", beat: 2 },
            { shape: "label", x: 548, y: 111, text: "Epics & Arts", color: "white", beat: 2 },
            { shape: "polygon", points: [[140, 62], [360, 16], [580, 62]], color: "yellow", beat: 3 },
            { shape: "label", x: 215, y: 54, text: "DIVERSITY CELEBRATED AS ENRICHMENT", color: "green", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 8 · Sec. 8.1–8.5 (p. 136)",
          text: "'Indian culture celebrates diversity as an enrichment, but never loses sight of the underlying unity which nourishes that diversity.' Food, textiles, festivals, classical arts, architecture, and literature all express 'Many in the One'."
        },
        beats: [
          beat(
            "Putting the whole chapter together, India's 4,635 communities and 325 languages do not stand apart as isolated islands — an underlying cultural unity supports them like fertile soil.",
            "Putting the whole chapter together, India's four thousand six hundred thirty-five communities and three hundred twenty-five languages do not stand apart as isolated islands; an underlying cultural unity supports them like fertile soil."
          ),
          beat(
            "In daily material life, shared staple grains and spices give rise to countless regional dishes, while one unstitched sari or dhoti inspires hundreds of regional weaves like Banarasi, Kanjivaram, Patola, and Muga.",
            "In daily material life, shared staple grains and spices give rise to countless regional dishes, while one unstitched sari or dhoti inspires hundreds of regional weaves like Banarasi, Kanjivaram, Patola, and Muga."
          ),
          beat(
            "In community life and art, one solar harvest date becomes Pongal, Lohri, Uttarayan, and Magh Bihu, while classical arts, architecture, the Panchatantra, and the two epics create a shared imagination.",
            "In community life and art, one solar harvest date becomes Pongal, Lohri, Uttarayan, and Magh Bihu, while classical arts, architecture, the Panchatantra, and the two epics create a shared imagination."
          ),
          beat(
            "As NCERT concludes: Indian culture celebrates diversity as an enrichment, while never losing sight of the underlying unity that nourishes that diversity — truly 'Many in the One'.",
            "As the textbook concludes: Indian culture celebrates diversity as an enrichment, while never losing sight of the underlying unity that nourishes that diversity, truly Many in the One."
          )
        ],
        cues: [
          { b: 0, text: "Underlying unity nourishes 4,635 communities" },
          { b: 1, text: "Material culture: shared grains & textiles" },
          { b: 2, text: "Shared harvest calendar, epics & arts" },
          { b: 3, text: "Diversity as enrichment ('Many in the One')" }
        ]
      }
    ]
  }
};
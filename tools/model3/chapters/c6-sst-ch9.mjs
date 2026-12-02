import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SST_CH9 = {
  id: "cbse-6-social-science-family-and-community",
  chapter: "family-and-community",
  title: "Family and Community",
  textbookRef: "NCERT Class 6 Exploring Society: India and Beyond · Ch. 9 Family and Community",
  levels: {
    "1": [
      {
        id: "sst-ch9-l1-s1",
        section: "9.1",
        sectionTitle: "Family: Types & Kinship Words",
        pill: "1. Joint, Nuclear & Kinship Terms",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Family Types & Rich Indian Kinship Terms",
          marks: [
            { shape: "rect", x: 30, y: 20, w: 315, h: 86, color: "cyan", beat: 0 },
            { shape: "label", x: 48, y: 46, text: "JOINT FAMILY", color: "cyan", beat: 0 },
            { shape: "label", x: 48, y: 70, text: "Grandparents, Parents, Uncles,", color: "white", beat: 0 },
            { shape: "label", x: 48, y: 92, text: "Aunts, Siblings & Cousins", color: "white", beat: 0 },
            { shape: "rect", x: 375, y: 20, w: 315, h: 86, color: "green", beat: 1 },
            { shape: "label", x: 393, y: 46, text: "NUCLEAR FAMILY", color: "green", beat: 1 },
            { shape: "label", x: 393, y: 70, text: "Couple & Children", color: "white", beat: 1 },
            { shape: "label", x: 393, y: 92, text: "(Or One Parent & Children)", color: "white", beat: 1 },
            { shape: "rect", x: 30, y: 126, w: 660, h: 66, color: "yellow", beat: 2 },
            { shape: "label", x: 48, y: 152, text: "Indian Kinship Words: Bua, Tau, Chacha, Mausi, Nana, Nani", color: "yellow", beat: 2 },
            { shape: "label", x: 48, y: 176, text: "No separate word for 'cousin' — cousins are brothers & sisters", color: "pink", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Sec. 9.1 (pp. 137–139)",
          text: "The family is the fundamental and most ancient unit of any society. India has both joint families (several generations together) and nuclear families, plus rich kinship terms across Indian languages."
        },
        beats: [
          beat(
            "Almost all of us live in a family — the fundamental and oldest unit of human society. A joint family brings several generations together under one roof: grandparents, parents, uncles, aunts, siblings, and cousins.",
            "Almost all of us live in a family, the fundamental and oldest unit of human society. A joint family brings several generations together under one roof: grandparents, parents, uncles, aunts, siblings, and cousins."
          ),
          beat(
            "A nuclear family consists of a couple and their children, or sometimes a single parent living with children.",
            "A nuclear family consists of a couple and their children, or sometimes a single parent living with children."
          ),
          beat(
            "While English uses general words like 'uncle' or 'aunt', Indian languages have exact kinship terms — such as bua, tau, chacha, chachi, mausi, nana, and nani in Hindi, and distinct words for elder and younger siblings in Tamil.",
            "While English uses general words like uncle or aunt, Indian languages have exact kinship terms, such as bua, tau, chacha, chachi, mausi, nana, and nani in Hindi, and distinct words for elder and younger siblings in Tamil."
          ),
          beat(
            "Remarkably, most Indian languages have no separate word for 'cousin' — cousins are simply called brothers and sisters, showing how close extended family bonds are.",
            "Remarkably, most Indian languages have no separate word for cousin. Cousins are simply called brothers and sisters, showing how close extended family bonds are."
          )
        ],
        cues: [
          { b: 0, text: "Family = oldest unit; joint family structure" },
          { b: 1, text: "Nuclear family: couple (or 1 parent) & kids" },
          { b: 2, text: "Exact Indian kinship terms (bua, tau, mausi)" },
          { b: 3, text: "Cousins treated as brothers & sisters" }
        ]
      },
      {
        id: "sst-ch9-l1-s2",
        section: "9.1",
        sectionTitle: "Roles, Duties & Family Values",
        pill: "2. Ahimsa, Dana, Seva & Tyaga",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Values Practised Inside a Family",
          center: "Family as First School",
          items: [
            "Dharma (Doing One's Duty)",
            "Ahimsa (Non-Violence & Care)",
            "Dana (Giving & Sharing)",
            "Seva (Selfless Service)",
            "Tyaga (Sacrifice for Others)"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Sec. 9.1 (pp. 139–140)",
          text: "Family relationships rest on love, care, cooperation, and interdependence. Indian culture calls our duty 'dharma', and the family acts as a 'school' teaching ahimsa, dana, seva, and tyaga."
        },
        beats: [
          beat(
            "Family relationships are built on love, care, cooperation (working together), and interdependence. As ancient Tamil poet Tiruvalluvar wrote, 'Love and dharma are the flower and fruit of family life.'",
            "Family relationships are built on love, care, cooperation, meaning working together, and interdependence. As ancient Tamil poet Tiruvalluvar wrote, Love and dharma are the flower and fruit of family life."
          ),
          beat(
            "Every member has roles and duties — called dharma in Indian culture. Parents nurture children to grow up happy and responsible, while children gradually take on chores and care for elders.",
            "Every member has roles and duties, called dharma in Indian culture. Parents nurture children to grow up happy and responsible, while children gradually take on chores and care for elders."
          ),
          beat(
            "The family acts as a 'school' where children learn core values by practising them daily: ahimsa (non-violence and gentleness) and dana (generous giving).",
            "The family acts as a school where children learn core values by practising them daily: ahimsa, meaning non-violence and gentleness, and dana, meaning generous giving."
          ),
          beat(
            "Homes also teach seva (serving others willingly) and tyaga (giving up one's own wish so another family member's need is met).",
            "Homes also teach seva, meaning serving others willingly, and tyaga, meaning giving up one's own wish so another family member's need is met."
          )
        ],
        cues: [
          { b: 0, text: "Love, cooperation & Tiruvalluvar's quote" },
          { b: 1, text: "Dharma: shared roles & caring for elders" },
          { b: 2, text: "Family as 'school': ahimsa & dana" },
          { b: 3, text: "Seva (service) & tyaga (sacrifice)" }
        ]
      },
      {
        id: "sst-ch9-l1-s3",
        section: "9.1",
        sectionTitle: "Stories: Shalini & Tenzing's Families",
        pill: "3. Shalini (Kerala) & Tenzing (Meghalaya)",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Two Indian Families in Action",
          leftHeader: "Shalini's Family (Kerala)",
          rightHeader: "Tenzing's Family (Meghalaya)",
          pairs: [
            {
              left: "Joint family celebrating Onam",
              right: "Multi-generation village home"
            },
            {
              left: "Helped uncle who lost his job",
              right: "Father & elders share all chores"
            },
            {
              left: "Shalini chose cotton over silk",
              right: "Grandpa aids study & social work"
            }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Sec. 9.1 (pp. 140–142)",
          text: "Shalini's family in Kerala stood by her uncle during Onam, showing tyaga and sharing. In Meghalaya, Tenzing's father, mother, and grandparents share household chores, storytelling, homework, and social work."
        },
        beats: [
          beat(
            "In Kerala, Shalini lives in a joint family with her parents, younger brother, grandmother Acchamma, uncle Chittappa, aunt Chitti, and cousin Chinni.",
            "In Kerala, Shalini lives in a joint family with her parents, younger brother, grandmother Acchamma, uncle Chittappa, aunt Chitti, and cousin Chinni."
          ),
          beat(
            "Before Onam, Chittappa lost his job and could not buy festival clothes. Shalini's parents bought new clothes for everyone, and Shalini happily accepted a simple cotton dress instead of silk — showing tyaga (sacrifice) and care.",
            "Before Onam, Chittappa lost his job and could not buy festival clothes. Shalini's parents bought new clothes for everyone, and Shalini happily accepted a simple cotton dress instead of silk, showing tyaga or sacrifice and care."
          ),
          beat(
            "In Meghalaya, Tenzing's father runs a small grocery shop and pitches in with cleaning, gardening, and household chores whenever Tenzing's mother gets busy with outside work.",
            "In Meghalaya, Tenzing's father runs a small grocery shop and pitches in with cleaning, gardening, and household chores whenever Tenzing's mother gets busy with outside work."
          ),
          beat(
            "Tenzing's grandmother shares wisdom stories, his grandfather helps with homework and local social work, and the whole family plans and saves together for future needs.",
            "Tenzing's grandmother shares wisdom stories, his grandfather helps with homework and local social work, and the whole family plans and saves together for future needs."
          )
        ],
        cues: [
          { b: 0, text: "Shalini's joint family in Kerala" },
          { b: 1, text: "Onam story: cotton over silk (tyaga)" },
          { b: 2, text: "Tenzing's father shares home chores" },
          { b: 3, text: "Grandparents guide & family saves" }
        ]
      },
      {
        id: "sst-ch9-l1-s4",
        section: "9.2",
        sectionTitle: "What Is a Community?",
        pill: "4. Families Connected in Community",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "How Connected Families Form a Community",
          center: "Community Support Web",
          items: [
            "Festivals, Feasts & Weddings",
            "Shared Sowing & Harvesting",
            "Common Water, Forests & Grazing",
            "Unwritten Rules & Mutual Duties",
            "Rural & Urban Neighbourhoods"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Sec. 9.2 (pp. 143–144)",
          text: "A group of connected families and individuals supporting one another forms a community. Rural and tribal communities often follow unwritten rules to manage shared water, grazing lands, and forest produce fairly."
        },
        beats: [
          beat(
            "Families do not live in isolation — they connect with neighbouring families and people around them to form a wider group called a community.",
            "Families do not live in isolation; they connect with neighbouring families and people around them to form a wider group called a community."
          ),
          beat(
            "Community members come together to celebrate festivals, organise weddings and feasts, and help one another during busy farming seasons like sowing and harvesting.",
            "Community members come together to celebrate festivals, organise weddings and feasts, and help one another during busy farming seasons like sowing and harvesting."
          ),
          beat(
            "Many tribal and village communities created unwritten rules to share natural wealth — such as water sources, grazing lands, and forest produce — fairly so every family had secure access.",
            "Many tribal and village communities created unwritten rules to share natural wealth, such as water sources, grazing lands, and forest produce, fairly so every family had secure access."
          ),
          beat(
            "Shared access also requires shared duty: every family and individual must follow community rules and pitch in, or the community cannot run smoothly.",
            "Shared access also requires shared duty: every family and individual must follow community rules and pitch in, or the community cannot run smoothly."
          )
        ],
        cues: [
          { b: 0, text: "Connected families form a community" },
          { b: 1, text: "Support for festivals, weddings & farming" },
          { b: 2, text: "Unwritten rules for shared water & forests" },
          { b: 3, text: "Rights require shared community duties" }
        ]
      },
      {
        id: "sst-ch9-l1-s5",
        section: "9.2",
        sectionTitle: "Halma & Chennai Flood Relief",
        pill: "5. Bhil Halma & Chennai Floods",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "Bhil Halma Tradition in Jhabua (MP)",
          items: [
            "1. Acute annual water crisis",
            "2. Unpaid trees & rainwater trenches",
            "3. Served Mother Earth (Padma Shri)"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Sec. 9.2 (pp. 144–145)",
          text: "Around Jhabua (Madhya Pradesh), the Bhil community used their 'halma' tradition — helping one another in crisis without pay — to plant thousands of trees and harvest rainwater. During the 2015 Chennai floods, private groups fed thousands."
        },
        beats: [
          beat(
            "Real-life crises show community spirit at its best. Year after year, the region around Jhabua in Madhya Pradesh suffered a severe water shortage.",
            "Real-life crises show community spirit at its best. Year after year, the region around Jhabua in Madhya Pradesh suffered a severe water shortage."
          ),
          beat(
            "Drawing on their 'halma' tradition — coming together to help any person or family in crisis — the Bhil community united across hundreds of villages.",
            "Drawing on their halma tradition, meaning coming together to help any person or family in crisis, the Bhil community united across hundreds of villages."
          ),
          beat(
            "Without taking any payment, they planted thousands of trees, dug rainwater trenches, and built water-harvesting structures to 'serve Mother Earth' — earning Shri Mahesh Sharma of the Shivganga movement the Padma Shri in 2019.",
            "Without taking any payment, they planted thousands of trees, dug rainwater trenches, and built water-harvesting structures to serve Mother Earth, earning Shri Mahesh Sharma of the Shivganga movement the Padma Shri in two thousand nineteen."
          ),
          beat(
            "Similarly, during the 2015 Chennai floods, when roads turned into rivers and shops closed, private spiritual and religious organisations stepped up without being asked to cook and distribute food to stranded residents.",
            "Similarly, during the two thousand fifteen Chennai floods, when roads turned into rivers and shops closed, private spiritual and religious organisations stepped up without being asked to cook and distribute food to stranded residents."
          )
        ],
        cues: [
          { b: 0, text: "Jhabua (MP) faced acute water crisis" },
          { b: 1, text: "Bhil halma tradition: unite in crisis" },
          { b: 2, text: "Unpaid trees & trenches; Padma Shri 2019" },
          { b: 3, text: "Chennai floods 2015: free community meals" }
        ]
      },
      {
        id: "sst-ch9-l1-s6",
        section: "9.2",
        sectionTitle: "Urban Community: Kamal Parmar & RWAs",
        pill: "6. Kamal Parmar & Urban RWAs",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Urban Communities: Compassion & Civic Groups",
          marks: [
            { shape: "rect", x: 30, y: 24, w: 325, h: 120, color: "cyan", beat: 0 },
            { shape: "label", x: 48, y: 50, text: "KAMAL PARMAR (AHMEDABAD)", color: "cyan", beat: 0 },
            { shape: "label", x: 48, y: 76, text: "Free classes 5:30–9:30 pm", color: "white", beat: 1 },
            { shape: "label", x: 48, y: 100, text: "Free dinner • 150 children", color: "yellow", beat: 1 },
            { shape: "label", x: 48, y: 124, text: "Teachers & older kids volunteered", color: "green", beat: 2 },
            { shape: "rect", x: 380, y: 24, w: 310, h: 120, color: "pink", beat: 3 },
            { shape: "label", x: 398, y: 50, text: "URBAN COMMUNITIES", color: "pink", beat: 3 },
            { shape: "label", x: 398, y: 76, text: "Residents' Welfare Assoc. (RWA)", color: "white", beat: 3 },
            { shape: "label", x: 398, y: 100, text: "Waste, parks & colony rules", color: "white", beat: 3 },
            { shape: "label", x: 398, y: 124, text: "School clubs, NSS, Scouts", color: "yellow", beat: 3 },
            { shape: "rect", x: 90, y: 162, w: 540, h: 36, color: "green", beat: 2 },
            { shape: "label", x: 112, y: 185, text: "Volunteer lesson: 'We went to teach, instead we learnt a lot'", color: "green", beat: 2 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Sec. 9.2 (pp. 146–148)",
          text: "In Ahmedabad, workshop owner Kamal Parmar taught 150 street children every evening (5:30–9:30 pm) with free dinner. Urban residents also form Residents' Welfare Associations (RWAs), clubs, and service groups."
        },
        beats: [
          beat(
            "Community spirit thrives in cities too. Over 20 years ago in Ahmedabad (Gujarat), Kamal Parmar, owner of a small auto-fabrication workshop, noticed underprivileged street children who had dropped out or never attended school.",
            "Community spirit thrives in cities too. Over twenty years ago in Ahmedabad, Gujarat, Kamal Parmar, owner of a small auto-fabrication workshop, noticed underprivileged street children who had dropped out or never attended school."
          ),
          beat(
            "After his workday, Kamal taught them free from 5:30 to 9:30 pm every evening and provided a free dinner. Soon 150 eager children attended regularly despite lacking benches or a quiet classroom.",
            "After his workday, Kamal taught them free from five thirty to nine thirty in the evening every day and provided a free dinner. Soon one hundred fifty eager children attended regularly despite lacking benches or a quiet classroom."
          ),
          beat(
            "Inspired by his seva, local school teachers and older school students volunteered to teach — and one volunteer admitted: 'We went there to teach, instead we learnt a lot from them.'",
            "Inspired by his seva, local school teachers and older school students volunteered to teach, and one volunteer admitted: We went there to teach, instead we learnt a lot from them."
          ),
          beat(
            "Cities also have Residents' Welfare Associations (RWAs) that set rules for waste management, cleanliness, and parks — alongside school sports teams, science clubs, Scouts and Guides, and NSS service groups.",
            "Cities also have Residents Welfare Associations that set rules for waste management, cleanliness, and parks, alongside school sports teams, science clubs, Scouts and Guides, and National Service Scheme groups."
          )
        ],
        cues: [
          { b: 0, text: "Kamal Parmar notices street children in Ahmedabad" },
          { b: 1, text: "Free classes (5:30–9:30 pm) + dinner for 150" },
          { b: 2, text: "Teachers & student volunteers join seva" },
          { b: 3, text: "RWAs, school clubs, Scouts & NSS" }
        ]
      }
    ],
    "2": [
      {
        id: "sst-ch9-l2-s1",
        section: "9.1",
        sectionTitle: "Comparing Joint & Nuclear Families",
        pill: "1. Joint vs Nuclear Family Life",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Joint Family vs Nuclear Family",
          leftHeader: "Joint Family",
          rightHeader: "Nuclear Family",
          pairs: [
            {
              left: "Multiple generations under 1 roof",
              right: "Parents & children (or 1 parent)"
            },
            {
              left: "Shared costs, chores & childcare",
              right: "More privacy & mobility for jobs"
            },
            {
              left: "Daily wisdom from grandparents",
              right: "Fewer relatives close at hand"
            }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Sec. 9.1 (pp. 137, 140–142)",
          text: "Modern cities, job transfers, and smaller apartments lead many couples to live in nuclear families, yet both joint and nuclear families rely on love, cooperation, and mutual support."
        },
        beats: [
          beat(
            "Why do some families live as joint families while others live as nuclear families? Both structures serve real human needs and reflect changing lifestyles.",
            "Why do some families live as joint families while others live as nuclear families? Both structures serve real human needs and reflect changing lifestyles."
          ),
          beat(
            "A joint family pools income, shares housework and childcare, and surrounds children with grandparents, aunts, uncles, and cousins — though living with many people can mean less personal space.",
            "A joint family pools income, shares housework and childcare, and surrounds children with grandparents, aunts, uncles, and cousins, though living with many people can mean less personal space."
          ),
          beat(
            "Modern living — moving to new cities for jobs, smaller urban flats, and independent careers — leads many couples to form nuclear families, offering privacy and flexibility.",
            "Modern living, such as moving to new cities for jobs, smaller urban flats, and independent careers, leads many couples to form nuclear families, offering privacy and flexibility."
          ),
          beat(
            "However, nuclear families may miss daily help during emergencies unless neighbours and extended relatives stay closely connected.",
            "However, nuclear families may miss daily help during emergencies unless neighbours and extended relatives stay closely connected."
          )
        ],
        cues: [
          { b: 0, text: "Both family forms meet real needs" },
          { b: 1, text: "Joint: pooled support & grandparent wisdom" },
          { b: 2, text: "Nuclear: privacy & job mobility" },
          { b: 3, text: "Extended ties & neighbours bridge gaps" }
        ]
      },
      {
        id: "sst-ch9-l2-s2",
        section: "9.1",
        sectionTitle: "Kinship Language & Shared Family Roles",
        pill: "2. Why Indian Kinship Words Matter",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Language Reflects Family Closeness & Evolving Roles",
          marks: [
            { shape: "rect", x: 30, y: 24, w: 195, h: 74, color: "pink", beat: 0 },
            { shape: "label", x: 48, y: 52, text: "English Terms:", color: "pink", beat: 0 },
            { shape: "label", x: 48, y: 76, text: "Uncle / Aunt / Cousin", color: "white", beat: 0 },
            { shape: "line", x1: 225, y1: 60, x2: 285, y2: 60, color: "yellow", beat: 1 },
            { shape: "rect", x: 285, y: 24, w: 405, h: 74, color: "cyan", beat: 1 },
            { shape: "label", x: 303, y: 52, text: "Indian Terms Show Exact Bond:", color: "cyan", beat: 1 },
            { shape: "label", x: 303, y: 76, text: "Bua, Mausi, Tau, Chacha, Chittappa", color: "white", beat: 1 },
            { shape: "rect", x: 30, y: 120, w: 660, h: 70, color: "green", beat: 2 },
            { shape: "label", x: 48, y: 146, text: "Cousins = Brothers & Sisters (deep extended solidarity)", color: "green", beat: 2 },
            { shape: "label", x: 48, y: 170, text: "Shared & flexible roles: Tenzing's father cooks, cleans & gardens", color: "yellow", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Sec. 9.1 (pp. 138–142)",
          text: "Language reveals social values: precise Indian kinship words distinguish maternal, paternal, and elder-younger ties, while stories like Tenzing's show that household roles can adapt fairly as family needs change."
        },
        beats: [
          beat(
            "Compare English and Indian kinship vocabulary: English uses just 'uncle' or 'aunt' for both parents' sides and calls children of aunts and uncles 'cousins'.",
            "Compare English and Indian kinship vocabulary: English uses just uncle or aunt for both parents' sides and calls children of aunts and uncles cousins."
          ),
          beat(
            "Indian languages use distinct terms — bua, tau, chacha, mausi, chittappa, chitti — distinguishing father's side from mother's side and elder from younger siblings.",
            "Indian languages use distinct terms, such as bua, tau, chacha, mausi, chittappa, and chitti, distinguishing father's side from mother's side and elder from younger siblings."
          ),
          beat(
            "Calling cousins 'brother' and 'sister' reflects an Indian tradition where extended relatives stand by one another in tough times — just as Shalini's parents supported Chittappa's family.",
            "Calling cousins brother and sister reflects an Indian tradition where extended relatives stand by one another in tough times, just as Shalini's parents supported Chittappa's family."
          ),
          beat(
            "At the same time, family roles are not rigid: in Meghalaya, Tenzing's father happily took up cooking, cleaning, and gardening when his wife became busy, showing fairness and partnership.",
            "At the same time, family roles are not rigid: in Meghalaya, Tenzing's father happily took up cooking, cleaning, and gardening when his wife became busy, showing fairness and partnership."
          )
        ],
        cues: [
          { b: 0, text: "English lumps relations into uncle/aunt/cousin" },
          { b: 1, text: "Indian terms mark maternal, paternal & age" },
          { b: 2, text: "Cousins as siblings strengthens solidarity" },
          { b: 3, text: "Tenzing's father models flexible shared roles" }
        ]
      },
      {
        id: "sst-ch9-l2-s3",
        section: "9.1",
        sectionTitle: "Tiruvalluvar: Love & Dharma at Home",
        pill: "3. Love, Dharma & Daily Values",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "How Family Nurtures Civic Values",
          items: [
            "1. Receive love, care & protection",
            "2. Practise ahimsa, dana & seva",
            "3. Put family first via tyaga"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Sec. 9.1 (pp. 137, 139–141)",
          text: "Tiruvalluvar compares love and dharma to a flower and its fruit: love at home blooms into moral duty, teaching children ahimsa, dana, seva, and tyaga through real-life actions rather than lectures."
        },
        beats: [
          beat(
            "Tiruvalluvar's insight — 'Love and dharma are the flower and fruit of family life' — shows how everyday affection ripens into lifelong ethical responsibility.",
            "Tiruvalluvar's insight, that love and dharma are the flower and fruit of family life, shows how everyday affection ripens into lifelong ethical responsibility."
          ),
          beat(
            "Step one begins in childhood: receiving unconditional love, shelter, and guidance builds emotional security and trust.",
            "Step one begins in childhood: receiving unconditional love, shelter, and guidance builds emotional security and trust."
          ),
          beat(
            "Step two happens through daily habits: practising ahimsa (speaking kindly without hurting), dana (sharing food or pocket money), and seva (helping grandparents with medicines or chores).",
            "Step two happens through daily habits: practising ahimsa, speaking kindly without hurting, dana, sharing food or pocket money, and seva, helping grandparents with medicines or chores."
          ),
          beat(
            "Step three is tyaga (willing sacrifice): just as Shalini wore cotton so her cousin could celebrate Onam, choosing others' well-being prepares young people to become caring citizens.",
            "Step three is tyaga, or willing sacrifice: just as Shalini wore cotton so her cousin could celebrate Onam, choosing others' well-being prepares young people to become caring citizens."
          )
        ],
        cues: [
          { b: 0, text: "Love blooms into dharma (Tiruvalluvar)" },
          { b: 1, text: "Care at home builds trust & security" },
          { b: 2, text: "Ahimsa, dana & seva learned by doing" },
          { b: 3, text: "Tyaga turns home lessons into citizenship" }
        ]
      },
      {
        id: "sst-ch9-l2-s4",
        section: "9.2",
        sectionTitle: "Rural vs Urban Community Action",
        pill: "4. Rural Halma vs Urban Initiatives",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Rural & Urban Communities Compared",
          leftHeader: "Rural Community (Jhabua)",
          rightHeader: "Urban Community (Ahmedabad)",
          pairs: [
            {
              left: "Traditional halma duty to Earth",
              right: "Individual initiative (Parmar)"
            },
            {
              left: "Unwritten rules on water & land",
              right: "Written RWA rules on parks/waste"
            },
            {
              left: "Villages dig trenches together",
              right: "Teachers & students volunteer"
            }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Sec. 9.2 (pp. 144–147)",
          text: "Whether in rural Jhabua's halma water-conservation drive or urban Ahmedabad's evening classes by Kamal Parmar, true community service acts out of duty and compassion without expecting payment."
        },
        beats: [
          beat(
            "Communities work slightly differently in villages and cities, yet share the exact same spirit of selfless mutual help.",
            "Communities work slightly differently in villages and cities, yet share the exact same spirit of selfless mutual help."
          ),
          beat(
            "In rural Jhabua, the Bhils drew on an ancestral tribal tradition — halma — uniting hundreds of villages through unwritten rules to plant trees, dig trenches, and heal Mother Earth.",
            "In rural Jhabua, the Bhils drew on an ancestral tribal tradition, halma, uniting hundreds of villages through unwritten rules to plant trees, dig trenches, and heal Mother Earth."
          ),
          beat(
            "In urban Ahmedabad, Kamal Parmar noticed neglected street children and started teaching and feeding them after work — proving one caring person can spark a whole volunteer community of teachers and older students.",
            "In urban Ahmedabad, Kamal Parmar noticed neglected street children and started teaching and feeding them after work, proving one caring person can spark a whole volunteer community of teachers and older students."
          ),
          beat(
            "Both examples — along with Chennai's flood-relief kitchens and city Residents' Welfare Associations — show that communities thrive when people give time and care without expecting money in return.",
            "Both examples, along with Chennai's flood-relief kitchens and city Residents Welfare Associations, show that communities thrive when people give time and care without expecting money in return."
          )
        ],
        cues: [
          { b: 0, text: "Rural & urban forms, same selfless spirit" },
          { b: 1, text: "Jhabua: ancestral halma & unwritten rules" },
          { b: 2, text: "Ahmedabad: one citizen sparks volunteers" },
          { b: 3, text: "Service without expecting reward" }
        ]
      },
      {
        id: "sst-ch9-l2-s5",
        section: "9.2",
        sectionTitle: "Many Communities, One Interdependent Web",
        pill: "5. Multiple Communities & Civic Duty",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Every Person Belongs to Multiple Communities",
          center: "Interdependent Communities",
          items: [
            "School: Class, Kabaddi, Band, NSS",
            "Neighbourhood & RWA Rules",
            "Traders & Municipal Workers",
            "Farmers, Drivers & Shopkeepers",
            "Doctors, Plumbers, Police & Teachers"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Sec. 9.2 (pp. 147–148)",
          text: "No community is self-sufficient: a Residents' Welfare Association depends on traders for supplies and municipal workers for waste. Every person belongs to overlapping school, neighbourhood, linguistic, and hobby communities."
        },
        beats: [
          beat(
            "A single student belongs to many overlapping communities at once: a family, a class, a school sports team or science club, a neighbourhood, a linguistic group, and perhaps Scouts or NSS.",
            "A single student belongs to many overlapping communities at once: a family, a class, a school sports team or science club, a neighbourhood, a linguistic group, and perhaps Scouts or National Service Scheme."
          ),
          beat(
            "Even an urban Residents' Welfare Association (RWA) that sets rules for cleanliness, parks, and waste cannot function alone.",
            "Even an urban Residents Welfare Association that sets rules for cleanliness, parks, and waste cannot function alone."
          ),
          beat(
            "Communities are deeply interdependent: an RWA relies on the trading community for daily supplies and on municipal sanitation workers to keep streets clean.",
            "Communities are deeply interdependent: a Residents Welfare Association relies on the trading community for daily supplies and on municipal sanitation workers to keep streets clean."
          ),
          beat(
            "In a single day, we depend on farmers, truck drivers, shopkeepers, teachers, doctors, nurses, electricians, plumbers, and police — reminding us to respect every worker's role.",
            "In a single day, we depend on farmers, truck drivers, shopkeepers, teachers, doctors, nurses, electricians, plumbers, and police, reminding us to respect every worker's role."
          )
        ],
        cues: [
          { b: 0, text: "We belong to many overlapping communities" },
          { b: 1, text: "RWAs manage local parks & waste rules" },
          { b: 2, text: "Interdependence with traders & municipal staff" },
          { b: 3, text: "Daily reliance on farmers, drivers, doctors" }
        ]
      },
      {
        id: "sst-ch9-l2-s6",
        section: "9.2",
        sectionTitle: "From Family to Responsible Citizenship",
        pill: "6. Synthesis: Home to Active Citizen",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Concentric Circles of Belonging & Duty",
          marks: [
            { shape: "circle", cx: 360, cy: 105, r: 94, color: "green", beat: 2 },
            { shape: "circle", cx: 360, cy: 105, r: 62, color: "cyan", beat: 1 },
            { shape: "circle", cx: 360, cy: 105, r: 30, color: "yellow", beat: 0 },
            { shape: "label", x: 334, y: 109, text: "FAMILY", color: "yellow", beat: 0 },
            { shape: "label", x: 318, y: 62, text: "COMMUNITY", color: "cyan", beat: 1 },
            { shape: "label", x: 294, y: 28, text: "SOCIETY & EARTH", color: "green", beat: 2 },
            { shape: "label", x: 24, y: 50, text: "Love, Dharma,", color: "yellow", beat: 0 },
            { shape: "label", x: 24, y: 72, text: "Ahimsa, Dana,", color: "yellow", beat: 0 },
            { shape: "label", x: 24, y: 94, text: "Seva & Tyaga", color: "yellow", beat: 0 },
            { shape: "label", x: 486, y: 50, text: "Halma, RWAs,", color: "pink", beat: 3 },
            { shape: "label", x: 486, y: 72, text: "Flood Aid &", color: "pink", beat: 3 },
            { shape: "label", x: 486, y: 94, text: "Civic Duty", color: "pink", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 9 · Sec. 9.1–9.2 (pp. 137–148)",
          text: "From the inner circle of the family to wider rural and urban communities and the planet itself, shared rules, cooperation, seva, and interdependence sustain a healthy democratic society."
        },
        beats: [
          beat(
            "Chapter 9 shows that social life begins in the inner circle of the family, where love and dharma teach ahimsa, dana, seva, and tyaga.",
            "Chapter nine shows that social life begins in the inner circle of the family, where love and dharma teach ahimsa, dana, seva, and tyaga."
          ),
          beat(
            "Those values expand outward into the community circle — helping neighbours during celebrations, harvests, and hardships, and following fair rules for shared resources.",
            "Those values expand outward into the community circle, helping neighbours during celebrations, harvests, and hardships, and following fair rules for shared resources."
          ),
          beat(
            "At the widest circle — society and Mother Earth — acts like the Bhil halma water drive, Chennai flood kitchens, and Kamal Parmar's evening school protect vulnerable people and our shared environment.",
            "At the widest circle, society and Mother Earth, acts like the Bhil halma water drive, Chennai flood kitchens, and Kamal Parmar's evening school protect vulnerable people and our shared environment."
          ),
          beat(
            "Because Chapter 9 sits under 'Governance and Democracy', it reminds us that strong democracy starts at home and in active, caring communities before reaching village panchayats or city councils.",
            "Because Chapter nine sits under Governance and Democracy, it reminds us that strong democracy starts at home and in active, caring communities before reaching village panchayats or city councils."
          )
        ],
        cues: [
          { b: 0, text: "Inner circle: family values & dharma" },
          { b: 1, text: "Middle circle: mutual community support" },
          { b: 2, text: "Outer circle: civic service & Earth care" },
          { b: 3, text: "Foundation for grassroots democracy" }
        ]
      }
    ]
  }
};
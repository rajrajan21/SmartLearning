import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SST_CH10 = {
  id: "cbse-6-social-science-grassroots-democracy-part-1-governance",
  chapter: "grassroots-democracy-part-1-governance",
  title: "Grassroots Democracy — Part 1: Governance",
  textbookRef: "NCERT Class 6 Exploring Society: India and Beyond · Ch. 10 Grassroots Democracy — Part 1: Governance",
  levels: {
    "1": [
      {
        id: "sst-ch10-l1-s1",
        section: "10.1",
        sectionTitle: "What Is Governance & Why Rules Matter",
        pill: "1. Rules, Laws & Governance",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Rules, Governance & Government",
          center: "Governance & Laws",
          items: [
            "Home, School & Exam Rules",
            "Traffic Rules Prevent Chaos",
            "Governance: Rules + Enforcement",
            "Government: System That Runs It",
            "Laws Can Change With Citizen Say"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Sec. 10.1 (pp. 150–152)",
          text: "Governance is the process of taking decisions, organising society's life with rules, and ensuring they are followed. Government is the system that does this, and laws are its important rules — which citizens can help update."
        },
        beats: [
          beat(
            "When large numbers of people live together, disagreements and disorder can arise. Rules at home, in school, during exams, on roads (traffic rules), and at workplaces keep society fair and orderly.",
            "When large numbers of people live together, disagreements and disorder can arise. Rules at home, in school, during exams, on roads as traffic rules, and at workplaces keep society fair and orderly."
          ),
          beat(
            "Governance is the process of taking decisions, organising society's life with different sets of rules, and making sure everyone follows them.",
            "Governance is the process of taking decisions, organising society's life with different sets of rules, and making sure everyone follows them."
          ),
          beat(
            "The group of individuals or the system that makes the rules and ensures they are followed is called a government.",
            "The group of individuals or the system that makes the rules and ensures they are followed is called a government."
          ),
          beat(
            "Some of the more important rules are called laws. Just as students can ask a school to improve a rule, rules and laws are not fixed forever — citizens also have a say in changing them.",
            "Some of the more important rules are called laws. Just as students can ask a school to improve a rule, rules and laws are not fixed forever; citizens also have a say in changing them."
          )
        ],
        cues: [
          { b: 0, text: "Rules prevent chaos at school, work & roads" },
          { b: 1, text: "Governance = deciding, organising & enforcing" },
          { b: 2, text: "Government = group/system enforcing rules" },
          { b: 3, text: "Laws = key rules; citizens help update them" }
        ]
      },
      {
        id: "sst-ch10-l1-s2",
        section: "10.2",
        sectionTitle: "Three Organs & Cybercrime Example",
        pill: "2. Legislature, Executive & Judiciary",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "How the Three Organs Handle Cybercrime",
          items: [
            "1. Legislature passes cyber laws",
            "2. Executive (police) arrests thief",
            "3. Judiciary tries & punishes"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Sec. 10.2 (pp. 153–154)",
          text: "A modern government works through three organs: the Legislature (makes/updates laws), the Executive (implements laws via ministers and police), and the Judiciary (courts that decide guilt, punish offenders, and check fairness)."
        },
        beats: [
          beat(
            "In the past, sending money used paper money orders or demand drafts. Today, digital transfers are fast — yet cyber criminals steal money without leaving their desks, showing why governments need three distinct organs.",
            "In the past, sending money used paper money orders or demand drafts. Today, digital transfers are fast, yet cyber criminals steal money without leaving their desks, showing why governments need three distinct organs."
          ),
          beat(
            "First, the Legislature — an assembly of elected representatives — makes new cyber laws, or updates and removes existing laws to stop new crimes.",
            "First, the Legislature, an assembly of elected representatives, makes new cyber laws, or updates and removes existing laws to stop new crimes."
          ),
          beat(
            "Second, the Executive implements ('executes') those laws. It includes the head of state, ministers, and law-and-order agencies such as the cyber police who track and arrest criminals.",
            "Second, the Executive implements or executes those laws. It includes the head of state, ministers, and law-and-order agencies such as the cyber police who track and arrest criminals."
          ),
          beat(
            "Third, the Judiciary is the system of courts (District Courts, High Courts, and the Supreme Court) that decides whether someone broke the law, sets punishments, and checks whether laws or executive actions are fair.",
            "Third, the Judiciary is the system of courts, including District Courts, High Courts, and the Supreme Court, that decides whether someone broke the law, sets punishments, and checks whether laws or executive actions are fair."
          )
        ],
        cues: [
          { b: 0, text: "Digital crime needs three distinct organs" },
          { b: 1, text: "Legislature: makes, updates & removes laws" },
          { b: 2, text: "Executive: ministers & police enforce laws" },
          { b: 3, text: "Judiciary: courts judge & review fairness" }
        ]
      },
      {
        id: "sst-ch10-l1-s3",
        section: "10.2",
        sectionTitle: "Separation of Powers & Mottoes",
        pill: "3. Checks, Balances & Mottoes",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Separation of Powers & National Mottoes",
          marks: [
            { shape: "circle", cx: 215, cy: 105, r: 34, color: "yellow", beat: 0 },
            { shape: "label", x: 176, y: 109, text: "GOVERNANCE", color: "yellow", beat: 0 },
            { shape: "rect", x: 145, y: 16, w: 140, h: 36, color: "cyan", beat: 1 },
            { shape: "label", x: 170, y: 39, text: "Legislature", color: "white", beat: 1 },
            { shape: "rect", x: 30, y: 144, w: 140, h: 36, color: "green", beat: 1 },
            { shape: "label", x: 60, y: 167, text: "Executive", color: "white", beat: 1 },
            { shape: "rect", x: 260, y: 144, w: 140, h: 36, color: "pink", beat: 1 },
            { shape: "label", x: 292, y: 167, text: "Judiciary", color: "white", beat: 1 },
            { shape: "line", x1: 145, y1: 42, x2: 95, y2: 144, color: "yellow", beat: 2 },
            { shape: "line", x1: 285, y1: 42, x2: 335, y2: 144, color: "yellow", beat: 2 },
            { shape: "line", x1: 170, y1: 162, x2: 260, y2: 162, color: "yellow", beat: 2 },
            { shape: "rect", x: 430, y: 26, w: 260, h: 70, color: "cyan", beat: 3 },
            { shape: "label", x: 446, y: 52, text: "Govt of India Motto:", color: "cyan", beat: 3 },
            { shape: "label", x: 446, y: 76, text: "Satyameva Jayate (Truth wins)", color: "white", beat: 3 },
            { shape: "rect", x: 430, y: 116, w: 260, h: 70, color: "pink", beat: 3 },
            { shape: "label", x: 446, y: 142, text: "Supreme Court Motto:", color: "pink", beat: 3 },
            { shape: "label", x: 446, y: 166, text: "Yato Dharmastato Jayah", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Sec. 10.2–10.3 (pp. 154, 156)",
          text: "Separation of powers keeps the three organs separate so they provide checks and balances. Ancient wisdom inspires India's mottoes: 'Satyameva Jayate' (Government of India) and 'Yato Dharmastato Jayah' (Supreme Court)."
        },
        beats: [
          beat(
            "Although the Legislature, Executive, and Judiciary work together around governance, in any good system they must not all be controlled by the same group of people.",
            "Although the Legislature, Executive, and Judiciary work together around governance, in any good system they must not all be controlled by the same group of people."
          ),
          beat(
            "Keeping the three organs distinct is called 'separation of powers' — each has its own defined role: lawmaking, implementation, and judging.",
            "Keeping the three organs distinct is called separation of powers; each has its own defined role: lawmaking, implementation, and judging."
          ),
          beat(
            "Separation of powers creates a system of 'checks and balances': each organ can monitor the others and restore balance if any organ acts beyond its expected role.",
            "Separation of powers creates a system of checks and balances: each organ can monitor the others and restore balance if any organ acts beyond its expected role."
          ),
          beat(
            "India's institutions carry inspiring Sanskrit mottoes: 'Satyameva Jayate' ('Truth alone triumphs') for the Government of India, and 'Yato Dharmastato Jayah' ('Where there is dharma, there is victory') for the Supreme Court.",
            "India's institutions carry inspiring Sanskrit mottoes: Satyameva Jayate, meaning Truth alone triumphs, for the Government of India, and Yato Dharmastato Jayah, meaning Where there is dharma, there is victory, for the Supreme Court."
          )
        ],
        cues: [
          { b: 0, text: "Three organs interact without merging" },
          { b: 1, text: "Separation of powers defines distinct roles" },
          { b: 2, text: "Checks & balances prevent power abuse" },
          { b: 3, text: "Satyameva Jayate & Yato Dharmastato Jayah" }
        ]
      },
      {
        id: "sst-ch10-l1-s4",
        section: "10.3",
        sectionTitle: "Three Levels of Government in India",
        pill: "4. Local, State & Central Tiers",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Three Tiers of Indian Government (Fig. 10.4)",
          marks: [
            { shape: "polygon", points: [[195, 22], [115, 76], [275, 76]], color: "pink", beat: 2 },
            { shape: "label", x: 162, y: 65, text: "CENTRAL", color: "white", beat: 2 },
            { shape: "polygon", points: [[115, 78], [70, 132], [320, 132], [275, 78]], color: "cyan", beat: 1 },
            { shape: "label", x: 132, y: 112, text: "STATE LEVEL", color: "white", beat: 1 },
            { shape: "polygon", points: [[70, 134], [25, 188], [365, 188], [320, 134]], color: "green", beat: 0 },
            { shape: "label", x: 105, y: 168, text: "LOCAL LEVEL (Base)", color: "white", beat: 0 },
            { shape: "rect", x: 400, y: 26, w: 290, h: 160, color: "yellow", beat: 3 },
            { shape: "label", x: 416, y: 54, text: "Electric Bulb Analogy:", color: "yellow", beat: 3 },
            { shape: "label", x: 416, y: 80, text: "1. Check switch/fuse (Local)", color: "white", beat: 3 },
            { shape: "label", x: 416, y: 106, text: "2. Call electrician (State)", color: "white", beat: 3 },
            { shape: "label", x: 416, y: 132, text: "3. Electricity Board (Centre)", color: "white", beat: 3 },
            { shape: "label", x: 416, y: 164, text: "Same for floods & emergencies!", color: "green", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Sec. 10.3 (pp. 155–156)",
          text: "India governs through three tiers: Local (village, town, or locality), State (an entire state like Haryana or Assam), and Central or Union (the whole nation) — handling problems according to their scale."
        },
        beats: [
          beat(
            "India's government operates at three levels or tiers, shaped like a pyramid. At the wide base is the Local level — serving your village, town, or city locality.",
            "India's government operates at three levels or tiers, shaped like a pyramid. At the wide base is the Local level, serving your village, town, or city locality."
          ),
          beat(
            "In the middle is the State level — covering an entire state such as Haryana, Assam, or Kerala.",
            "In the middle is the State level, covering an entire state such as Haryana, Assam, or Kerala."
          ),
          beat(
            "At the top is the Central or Union level — handling matters that concern the whole country.",
            "At the top is the Central or Union level, handling matters that concern the whole country."
          ),
          beat(
            "Just like checking a home bulb (fuse -> electrician -> Electricity Board), a small neighbourhood flood is handled locally, a multi-town flood brings State rescue teams, and a massive flood brings Central relief and the army.",
            "Just like checking a home bulb from fuse to electrician to the Electricity Board, a small neighbourhood flood is handled locally, a multi-town flood brings State rescue teams, and a massive flood brings Central relief and the army."
          )
        ],
        cues: [
          { b: 0, text: "Local tier = village, town or locality" },
          { b: 1, text: "State tier = entire state" },
          { b: 2, text: "Central/Union tier = whole country" },
          { b: 3, text: "Bulb & flood analogies: scale of action" }
        ]
      },
      {
        id: "sst-ch10-l1-s5",
        section: "10.3",
        sectionTitle: "Central & State Government Structure",
        pill: "5. Parliament, Assemblies & Courts",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Central vs State Organs (Fig. 10.5)",
          leftHeader: "Central (Union) Level",
          rightHeader: "State Level",
          pairs: [
            {
              left: "Lok Sabha & Rajya Sabha make laws",
              right: "Vidhan Sabha makes State laws"
            },
            {
              left: "President (nominal) & PM (head)",
              right: "Governor (nominal) & CM (head)"
            },
            {
              left: "Supreme Court & defence/currency",
              right: "High Court & police/public health"
            }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Sec. 10.3 (pp. 156–157)",
          text: "Both Central and State governments have all three organs: Parliament (Lok Sabha & Rajya Sabha) vs Vidhan Sabha; President & Prime Minister vs Governor & Chief Minister; Supreme Court vs High Courts."
        },
        beats: [
          beat(
            "Both the Central (Union) government and State governments have their own Legislature, Executive, and Judiciary working at their respective levels.",
            "Both the Central or Union government and State governments have their own Legislature, Executive, and Judiciary working at their respective levels."
          ),
          beat(
            "At the Centre, the Legislature has two Houses — the Lok Sabha and Rajya Sabha — formulating national laws. At the State level, the Vidhan Sabha (State Assembly) makes State laws.",
            "At the Centre, the Legislature has two Houses, the Lok Sabha and Rajya Sabha, formulating national laws. At the State level, the Vidhan Sabha or State Assembly makes State laws."
          ),
          beat(
            "In the Executive, the President of India (Central) and State Governor (State) are 'nominal' heads (heads in name), while the Prime Minister and Chief Minister are the real executive heads leading the ministers.",
            "In the Executive, the President of India at the Centre and the State Governor in each State are nominal heads, meaning heads in name, while the Prime Minister and Chief Minister are the real executive heads leading the ministers."
          ),
          beat(
            "For justice, the Supreme Court of India sits at the national level and High Courts lead State courts. Notice how responsibilities differ too: Defence and currency are Central, police and irrigation are State, while Education is shared.",
            "For justice, the Supreme Court of India sits at the national level and High Courts lead State courts. Notice how responsibilities differ too: Defence and currency are Central, police and irrigation are State, while Education is shared."
          )
        ],
        cues: [
          { b: 0, text: "Central & State each have 3 organs" },
          { b: 1, text: "Lok/Rajya Sabha vs Vidhan Sabha" },
          { b: 2, text: "Nominal (President/Governor) vs PM/CM" },
          { b: 3, text: "Supreme vs High Court; shared Education" }
        ]
      },
      {
        id: "sst-ch10-l1-s6",
        section: "10.4",
        sectionTitle: "Dr. Kalam & Grassroots Democracy",
        pill: "6. Dr. Kalam & Grassroots Democracy",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Democracy & Grassroots Participation",
          center: "Democracy (Rule of People)",
          items: [
            "Demos + Kratos (People's Rule)",
            "Direct: Class Picnic Hand-Vote",
            "Representative: MLAs & MPs",
            "970 Million Voters (Age 18+)",
            "Dr. A.P.J. Abdul Kalam (11th Pres.)"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Sec. 10.4 (pp. 158–160)",
          text: "Born in Rameswaram (1931), 'Missile Man' Dr. A.P.J. Abdul Kalam served as India's 11th President (2002–2007) and inspired youth. In India's representative democracy, citizens 18+ elect MLAs and MPs, while grassroots democracy empowers ordinary people."
        },
        beats: [
          beat(
            "Born in a humble family in Rameswaram, Tamil Nadu (1931), renowned scientist Dr. A.P.J. Abdul Kalam — nicknamed the 'Missile Man of India' — served as India's 11th President (2002–2007) and stayed deeply connected to students and youth.",
            "Born in a humble family in Rameswaram, Tamil Nadu in nineteen thirty-one, renowned scientist Doctor A P J Abdul Kalam, nicknamed the Missile Man of India, served as India's eleventh President from two thousand two to two thousand seven, and stayed deeply connected to students and youth."
          ),
          beat(
            "The word 'democracy' comes from two Greek words: 'demos' (people) and 'kratos' (rule or power) — literally meaning 'rule of the people'.",
            "The word democracy comes from two Greek words: demos, meaning people, and kratos, meaning rule or power, literally meaning rule of the people."
          ),
          beat(
            "In a direct democracy, everyone votes directly — like a class raising hands to pick Picnic Place A or Place B.",
            "In a direct democracy, everyone votes directly, like a class raising hands to pick Picnic Place A or Place B."
          ),
          beat(
            "Because India is huge — the world's largest democracy with about 970 million voters in 2024 — citizens aged 18 and above vote in elections for representatives: MLAs at the State level and MPs at the national level.",
            "Because India is huge, the world's largest democracy with about nine hundred seventy million voters in two thousand twenty-four, citizens aged eighteen and above vote in elections for representatives: Members of Legislative Assembly at the State level and Members of Parliament at the national level."
          ),
          beat(
            "This is representative democracy. Together with grassroots democracy — enabling ordinary citizens at the pyramid's base to join decisions affecting their lives — it makes rule of the people real.",
            "This is representative democracy. Together with grassroots democracy, enabling ordinary citizens at the pyramid's base to join decisions affecting their lives, it makes rule of the people real."
          )
        ],
        cues: [
          { b: 0, text: "Dr. Kalam: Missile Man & 11th President" },
          { b: 1, text: "Greek demos + kratos = rule of people" },
          { b: 2, text: "Direct democracy: picnic hand-raising vote" },
          { b: 3, text: "970M voters (18+) elect MLAs & MPs" },
          { b: 4, text: "Grassroots = ordinary citizens have a say" }
        ]
      }
    ],
    "2": [
      {
        id: "sst-ch10-l2-s1",
        section: "10.1",
        sectionTitle: "Governance vs Government & Evolving Laws",
        pill: "1. Governance, Government & Dynamic Laws",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Distinguishing Governance, Government & Laws",
          leftHeader: "Key Civic Term",
          rightHeader: "Exact Meaning & Role",
          pairs: [
            {
              left: "Governance (the process)",
              right: "Making & enforcing society rules"
            },
            {
              left: "Government (the system)",
              right: "People & bodies running the rules"
            },
            {
              left: "Laws (key public rules)",
              right: "Changeable with citizen voices"
            }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Sec. 10.1 (pp. 149–152)",
          text: "Rules are not merely restrictions — they protect peace, justice, and public services. And because society changes (such as moving from paper drafts to digital banking), laws must also adapt through citizen participation."
        },
        beats: [
          beat(
            "Students often mix up 'governance' and 'government'. Governance is the ongoing process of taking decisions and enforcing rules; government is the specific group or system carrying out that process.",
            "Students often mix up governance and government. Governance is the ongoing process of taking decisions and enforcing rules; government is the specific group or system carrying out that process."
          ),
          beat(
            "Rules do not exist to trouble people — traffic signals let millions reach work safely, while workplace rules protect both employers and employees.",
            "Rules do not exist to trouble people: traffic signals let millions reach work safely, while workplace rules protect both employers and employees."
          ),
          beat(
            "Government also provides essential public services — roads, railways, postal services, schools, hospitals, and emergency rescue — funded and organised for all.",
            "Government also provides essential public services, such as roads, railways, postal services, schools, hospitals, and emergency rescue, funded and organised for all."
          ),
          beat(
            "Crucially, laws evolve as life changes: digital banking created cybercrime, requiring brand-new laws — and citizens can always speak up to update unfair or outdated rules.",
            "Crucially, laws evolve as life changes: digital banking created cybercrime, requiring brand-new laws, and citizens can always speak up to update unfair or outdated rules."
          )
        ],
        cues: [
          { b: 0, text: "Governance (process) vs Government (system)" },
          { b: 1, text: "Rules protect fairness & safety for all" },
          { b: 2, text: "Public services rely on governance" },
          { b: 3, text: "Laws adapt to new needs like cybercrime" }
        ]
      },
      {
        id: "sst-ch10-l2-s2",
        section: "10.2",
        sectionTitle: "Why Separation of Powers Matters",
        pill: "2. Why Powers Must Stay Separate",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "What Happens With vs Without Separation of Powers",
          marks: [
            { shape: "rect", x: 30, y: 24, w: 315, h: 120, color: "pink", beat: 0 },
            { shape: "label", x: 48, y: 50, text: "IF ONE GROUP CONTROLS ALL 3:", color: "pink", beat: 0 },
            { shape: "label", x: 48, y: 78, text: "Makes unfair laws for itself", color: "white", beat: 1 },
            { shape: "label", x: 48, y: 104, text: "Uses police without limit", color: "white", beat: 1 },
            { shape: "label", x: 48, y: 130, text: "No fair court to appeal to!", color: "yellow", beat: 1 },
            { shape: "rect", x: 375, y: 24, w: 315, h: 120, color: "green", beat: 2 },
            { shape: "label", x: 393, y: 50, text: "SEPARATION OF POWERS:", color: "green", beat: 2 },
            { shape: "label", x: 393, y: 78, text: "Courts review executive acts", color: "white", beat: 2 },
            { shape: "label", x: 393, y: 104, text: "Courts check if laws are fair", color: "white", beat: 2 },
            { shape: "label", x: 393, y: 130, text: "Each organ checks the others", color: "cyan", beat: 3 },
            { shape: "rect", x: 85, y: 162, w: 550, h: 36, color: "yellow", beat: 3 },
            { shape: "label", x: 112, y: 185, text: "Mahabharata: 'Ruler protects dharma; dharma protects the ruler'", color: "yellow", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Sec. 10.2 (pp. 149, 154)",
          text: "If one group controlled Legislature, Executive, and Judiciary together, citizens could face tyranny. Separation of powers lets courts review unfair laws or executive orders — upholding dharma and justice."
        },
        beats: [
          beat(
            "Imagine what would happen if the exact same group of rulers wrote the laws, commanded the police, and judged every court case: there would be no impartial referee!",
            "Imagine what would happen if the exact same group of rulers wrote the laws, commanded the police, and judged every court case: there would be no impartial referee!"
          ),
          beat(
            "Without separation of powers, leaders could pass unfair laws, arrest critics freely, and block citizens from receiving justice.",
            "Without separation of powers, leaders could pass unfair laws, arrest critics freely, and block citizens from receiving justice."
          ),
          beat(
            "In India's system of checks and balances, the Judiciary can examine whether an executive action was lawful or whether a law passed by the Legislature is fair to all citizens.",
            "In India's system of checks and balances, the Judiciary can examine whether an executive action was lawful or whether a law passed by the Legislature is fair to all citizens."
          ),
          beat(
            "This echoes the Mahabharata quote opening Chapter 10: 'The ruler protects dharma and dharma protects those who protect it' — power must always stay accountable to justice.",
            "This echoes the Mahabharata quote opening Chapter ten: The ruler protects dharma and dharma protects those who protect it, meaning power must always stay accountable to justice."
          )
        ],
        cues: [
          { b: 0, text: "Concentration of all 3 organs = danger" },
          { b: 1, text: "No impartial check leads to abuse" },
          { b: 2, text: "Courts review executive acts & laws" },
          { b: 3, text: "Mahabharata: power bound by dharma" }
        ]
      },
      {
        id: "sst-ch10-l2-s3",
        section: "10.3",
        sectionTitle: "Three Tiers in Action: Disaster Response",
        pill: "3. How Three Tiers Handle a Flood",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "Three Tiers Responding to Heavy Rain & Floods",
          items: [
            "1. Local tier handles minor flood",
            "2. State sends rescue to districts",
            "3. Centre sends army & vast relief"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Sec. 10.3 (pp. 155–156)",
          text: "Why have three tiers of government? Handling local issues locally saves time and matches local needs, while State and Central governments step in with bigger resources when disasters or challenges cross boundaries."
        },
        beats: [
          beat(
            "A single national government sitting far away in New Delhi could not quickly fix every village drain or street light — just as you do not go to the Electricity Board just to change a home bulb.",
            "A single national government sitting far away in New Delhi could not quickly fix every village drain or street light, just as you do not go to the Electricity Board just to change a home bulb."
          ),
          beat(
            "Tier 1 (Local): When heavy rain causes a minor flood in part of a district, local authorities respond immediately because they know the streets and families best.",
            "Tier one, Local: When heavy rain causes a minor flood in part of a district, local authorities respond immediately because they know the streets and families best."
          ),
          beat(
            "Tier 2 (State): If flooding spreads across several towns and many villages, local funds are not enough — so the State Government steps in with rescue teams and state police.",
            "Tier two, State: If flooding spreads across several towns and many villages, local funds are not enough, so the State Government steps in with rescue teams and state police."
          ),
          beat(
            "Tier 3 (Central): If a massive flood or national crisis like the COVID-19 lockdown hits vast regions, the Central Government coordinates national supplies, relief funds, and the armed forces alongside States.",
            "Tier three, Central: If a massive flood or national crisis like the COVID nineteen lockdown hits vast regions, the Central Government coordinates national supplies, relief funds, and the armed forces alongside States."
          )
        ],
        cues: [
          { b: 0, text: "Scale determines which tier acts first" },
          { b: 1, text: "Local tier solves neighbourhood floods fast" },
          { b: 2, text: "State tier sends rescue across districts" },
          { b: 3, text: "Central tier deploys army & vast relief" }
        ]
      },
      {
        id: "sst-ch10-l2-s4",
        section: "10.3",
        sectionTitle: "Who Handles What? Centre vs State Roles",
        pill: "4. Nominal vs Real Heads & Powers",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Functions of Central vs State Government",
          leftHeader: "Central Responsibilities",
          rightHeader: "State Responsibilities",
          pairs: [
            {
              left: "Defence, currency & foreign ties",
              right: "Police, law-order & public health"
            },
            {
              left: "Atomic energy & interstate trade",
              right: "Agriculture & local irrigation"
            },
            {
              left: "National policy & education",
              right: "Adapts laws & runs state schools"
            }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Sec. 10.3 (pp. 156–157)",
          text: "Central functions include defence, foreign affairs, currency, communications, atomic energy, and national policies; State functions include police, public health, agriculture, and irrigation — while Education appears at both levels."
        },
        beats: [
          beat(
            "Why are tasks divided between Central and State governments? Subjects needing one uniform rule across India — Defence, Foreign Affairs, Currency, Atomic Energy, Communications, and Inter-state Commerce — belong to the Centre.",
            "Why are tasks divided between Central and State governments? Subjects needing one uniform rule across India, such as Defence, Foreign Affairs, Currency, Atomic Energy, Communications, and Inter-state Commerce, belong to the Centre."
          ),
          beat(
            "Subjects closely tied to regional geography and daily safety — Police and law and order, Public Health, Agriculture, and Irrigation — are managed by State Governments.",
            "Subjects closely tied to regional geography and daily safety, such as Police and law and order, Public Health, Agriculture, and Irrigation, are managed by State Governments."
          ),
          beat(
            "Notice that 'Education' appears in both Central and State lists in Fig. 10.5: the Centre sets national education policies while States adapt laws and run regional school systems.",
            "Notice that Education appears in both Central and State lists in Figure ten point five: the Centre sets national education policies while States adapt laws and run regional school systems."
          ),
          beat(
            "Remember the difference between 'nominal' and real executive heads too: the President and Governors act as formal, ceremonial heads in name, whereas the Prime Minister and Chief Ministers lead elected cabinets.",
            "Remember the difference between nominal and real executive heads too: the President and Governors act as formal, ceremonial heads in name, whereas the Prime Minister and Chief Ministers lead elected cabinets."
          )
        ],
        cues: [
          { b: 0, text: "Centre: defence, currency, foreign affairs" },
          { b: 1, text: "State: police, health, farming, irrigation" },
          { b: 2, text: "Shared: national policy + state schools" },
          { b: 3, text: "Nominal (President/Governor) vs PM/CM" }
        ]
      },
      {
        id: "sst-ch10-l2-s5",
        section: "10.4",
        sectionTitle: "Direct vs Representative Democracy",
        pill: "5. Direct vs Representative Democracy",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Direct vs Representative Democracy",
          leftHeader: "Direct Democracy",
          rightHeader: "Representative Democracy",
          pairs: [
            {
              left: "Every member votes directly",
              right: "Voters (18+) elect MLAs & MPs"
            },
            {
              left: "Works in small groups (picnic)",
              right: "Works in huge nations (970M)"
            },
            {
              left: "Each person speaks for self",
              right: "Leaders debate & pass laws"
            }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Sec. 10.4 (pp. 159–160)",
          text: "A class voting by raised hands on a picnic spot practises direct democracy. A nation of 1.4 billion people with 970 million voters uses representative democracy, electing MLAs and MPs — combined with grassroots participation."
        },
        beats: [
          beat(
            "Why can't 970 million Indian voters raise their hands together on every law like a school class voting on a picnic? A huge country needs practical decision-making.",
            "Why cannot nine hundred seventy million Indian voters raise their hands together on every law like a school class voting on a picnic? A huge country needs practical decision-making."
          ),
          beat(
            "In direct democracy, every citizen votes directly on the decision itself — ideal for small groups like a classroom or village assembly.",
            "In direct democracy, every citizen votes directly on the decision itself, which is ideal for small groups like a classroom or village assembly."
          ),
          beat(
            "In representative democracy, citizens aged 18 and older elect a class monitor's adult counterpart — MLAs for State Vidhan Sabhas and MPs for Parliament — to debate and make laws on their behalf.",
            "In representative democracy, citizens aged eighteen and older elect a class monitor's adult counterpart, Members of Legislative Assembly for State Vidhan Sabhas and Members of Parliament for Parliament, to debate and make laws on their behalf."
          ),
          beat(
            "To keep representatives accountable, democracy requires regular elections, public debate, independent courts, and active grassroots participation between elections.",
            "To keep representatives accountable, democracy requires regular elections, public debate, independent courts, and active grassroots participation between elections."
          )
        ],
        cues: [
          { b: 0, text: "Scale makes direct national votes impractical" },
          { b: 1, text: "Direct: every member votes on issue itself" },
          { b: 2, text: "Representative: voters elect MLAs & MPs" },
          { b: 3, text: "Elections + courts + grassroots keep it fair" }
        ]
      },
      {
        id: "sst-ch10-l2-s6",
        section: "10.4",
        sectionTitle: "Dr. Kalam's Vision & Citizen Action",
        pill: "6. Synthesis: Power at the Grassroots",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Grassroots Democracy: Citizens at the Pyramid Base",
          marks: [
            { shape: "polygon", points: [[360, 22], [250, 74], [470, 74]], color: "pink", beat: 2 },
            { shape: "label", x: 300, y: 63, text: "Union & State Govts", color: "white", beat: 2 },
            { shape: "polygon", points: [[250, 76], [135, 132], [585, 132], [470, 76]], color: "cyan", beat: 1 },
            { shape: "label", x: 245, y: 112, text: "Local Panchayats & Municipalities", color: "white", beat: 1 },
            { shape: "polygon", points: [[135, 134], [45, 192], [675, 192], [585, 134]], color: "green", beat: 0 },
            { shape: "label", x: 175, y: 170, text: "ORDINARY CITIZENS: Grassroots Base (970M Voters)", color: "yellow", beat: 0 },
            { shape: "label", x: 25, y: 42, text: "Dr. Kalam's Call:", color: "yellow", beat: 3 },
            { shape: "label", x: 25, y: 64, text: "Dream, Innovate, Serve", color: "cyan", beat: 3 },
            { shape: "label", x: 495, y: 42, text: "Rigoberta Menchu:", color: "pink", beat: 3 },
            { shape: "label", x: 495, y: 64, text: "Justice & Dignity for All", color: "white", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 10 · Sec. 10.1–10.4 (pp. 149, 158, 160)",
          text: "'Grassroots democracy' enables ordinary citizens — the wide base of the pyramid — to shape decisions affecting their lives, fulfilling Dr. Kalam's vision of educated, responsible young citizens building a just India."
        },
        beats: [
          beat(
            "Look again at the pyramid of democracy: ordinary citizens are not at the bottom to be ignored — they form the wide, strong foundation of grassroots democracy.",
            "Look again at the pyramid of democracy: ordinary citizens are not at the bottom to be ignored; they form the wide, strong foundation of grassroots democracy."
          ),
          beat(
            "Through local rural and urban bodies — which we will explore in Chapters 11 and 12 — citizens can directly voice local needs like clean water, roads, schools, and sanitation.",
            "Through local rural and urban bodies, which we will explore in Chapters eleven and twelve, citizens can directly voice local needs like clean water, roads, schools, and sanitation."
          ),
          beat(
            "Those local voices connect upward to State Assemblies and the Union Parliament, while checks and balances keep every organ honest and constitutional.",
            "Those local voices connect upward to State Assemblies and the Union Parliament, while checks and balances keep every organ honest and constitutional."
          ),
          beat(
            "Echoing both Dr. A.P.J. Abdul Kalam's call to young people to dream, innovate, and serve society, and Rigoberta Menchu Tum's words on peace, justice, and cultural dignity, good governance begins with active, caring citizens.",
            "Echoing both Doctor A P J Abdul Kalam's call to young people to dream, innovate, and serve society, and Rigoberta Menchu Tum's words on peace, justice, and cultural dignity, good governance begins with active, caring citizens."
          )
        ],
        cues: [
          { b: 0, text: "Ordinary citizens = base of democracy pyramid" },
          { b: 1, text: "Local bodies bridge citizens to daily life" },
          { b: 2, text: "Tiers & checks connect grassroots to Parliament" },
          { b: 3, text: "Kalam & Menchu: justice, dignity & active youth" }
        ]
      }
    ]
  }
};
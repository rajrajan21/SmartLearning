import { beat } from "./c6-part1-ch1-ch2.mjs";

export const SST_CH13 = {
  id: "cbse-6-social-science-the-value-of-work",
  chapter: "the-value-of-work",
  title: "The Value of Work",
  textbookRef: "NCERT Class 6 Exploring Society: India and Beyond · Ch. 13 The Value of Work",
  levels: {
    "1": [
      {
        id: "ch13-l1-1",
        section: "13.1",
        sectionTitle: "Anu & Kabir's Community: Different Kinds of Work",
        pill: "1. Work Around Us",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Activities in Anu & Kabir's Neighbourhood",
          marks: [
            { shape: "label", x: 30, y: 26, text: "ANU & KABIR'S COMMUNITY: WORK FOR PAY VS. WORK FROM CARE", color: "yellow", beat: 0 },
            { shape: "rect", x: 25, y: 48, w: 155, h: 132, color: "cyan", beat: 1 },
            { shape: "label", x: 36, y: 72, text: "GEETA AUNTY", color: "cyan", beat: 1 },
            { shape: "label", x: 36, y: 98, text: "IAF Pilot", color: "white", beat: 1 },
            { shape: "label", x: 36, y: 124, text: "Earns: Salary", color: "green", beat: 1 },
            { shape: "label", x: 36, y: 150, text: "-> Economic", color: "yellow", beat: 1 },
            { shape: "rect", x: 195, y: 48, w: 155, h: 132, color: "pink", beat: 2 },
            { shape: "label", x: 206, y: 72, text: "GRANDFATHER", color: "pink", beat: 2 },
            { shape: "label", x: 206, y: 98, text: "Retired BSF", color: "white", beat: 2 },
            { shape: "label", x: 206, y: 122, text: "Free Geography", color: "white", beat: 2 },
            { shape: "label", x: 206, y: 142, text: "& garden care", color: "white", beat: 2 },
            { shape: "label", x: 206, y: 166, text: "-> Non-Economic", color: "yellow", beat: 2 },
            { shape: "rect", x: 365, y: 48, w: 155, h: 132, color: "green", beat: 3 },
            { shape: "label", x: 376, y: 72, text: "ANU'S PARENTS", color: "green", beat: 3 },
            { shape: "label", x: 376, y: 98, text: "Garment Shop", color: "white", beat: 3 },
            { shape: "label", x: 376, y: 120, text: "-> Economic", color: "yellow", beat: 3 },
            { shape: "label", x: 376, y: 144, text: "Maa: Free knit", color: "white", beat: 3 },
            { shape: "label", x: 376, y: 166, text: "-> Non-Economic", color: "pink", beat: 3 },
            { shape: "rect", x: 535, y: 48, w: 165, h: 132, color: "yellow", beat: 4 },
            { shape: "label", x: 546, y: 72, text: "BROTHER ROHAN", color: "yellow", beat: 4 },
            { shape: "label", x: 546, y: 98, text: "Software Eng.", color: "white", beat: 4 },
            { shape: "label", x: 546, y: 120, text: "-> Economic", color: "green", beat: 4 },
            { shape: "label", x: 546, y: 144, text: "Weekend teach:", color: "white", beat: 4 },
            { shape: "label", x: 546, y: 166, text: "-> Non-Economic", color: "pink", beat: 4 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 13 · Story of Anu & Kabir",
          text: "Anu and Kabir notice people around them doing paid and unpaid work: Geeta Aunty flies for the Air Force, Kabir's grandfather teaches children for free, Anu's parents run a uniform shop while her mother teaches knitting freely, and Rohan volunteers on weekends."
        },
        beats: [
          beat("Every morning around us, people are busy working—at offices, shops, farms, and homes. Anu and Kabir notice that some activities earn money while others are done purely out of love and care.", "Around us, people do many kinds of work—some for money and others purely out of care and love."),
          beat("Their neighbour Geeta Aunty is a pilot in the Indian Air Force. She serves the country and receives a salary—making it an economic activity.", "Geeta Aunty flies for the Indian Air Force, serving the nation while earning a salary—an economic activity."),
          beat("Kabir's grandfather, retired from the Border Security Force, teaches Geography to neighbourhood children for free, tends a vegetable garden, and runs home errands—all non-economic activities.", "Kabir's retired grandfather teaches neighbourhood children for free, gardens, and runs errands—non-economic activities."),
          beat("Anu's parents run a shop selling school uniforms and ready-made garments for income, while her mother also volunteers to teach knitting to women in the community for free.", "Anu's parents run a garment shop for income, while her mother also teaches knitting to women for free."),
          beat("Anu's brother Rohan earns a salary as a software engineer during the week, and volunteers on weekends teaching computer skills to young adults at a nearby college.", "Rohan works as a paid software engineer and volunteers on weekends to teach college youth computer skills.")
        ],
        cues: [
          { b: 0, text: "Work can be paid or unpaid" },
          { b: 1, text: "Geeta Aunty (IAF pilot) -> Economic" },
          { b: 2, text: "Grandfather (free teaching) -> Non-economic" },
          { b: 3, text: "Anu's parents: shop + free knitting" },
          { b: 4, text: "Rohan: software salary + free volunteering" }
        ]
      },
      {
        id: "ch13-l1-2",
        section: "13.2",
        sectionTitle: "Economic vs. Non-Economic Activities",
        pill: "2. Two Types of Work",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Comparing Economic & Non-Economic Activities",
          leftHeader: "Economic Activity",
          rightHeader: "Non-Economic Activity",
          pairs: [
            ["Done for money / worth", "Done from love, care, respect"],
            ["Farmer selling grain; lawyer", "Parents cooking; caring elders"],
            ["Adds income or market wealth", "Builds family & social harmony"]
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 13 · Classifying Activities",
          text: "Economic activities involve money or are performed in exchange for money or money's worth. Non-economic activities do not generate income or wealth; instead, they are done out of gratitude, love, care, and respect."
        },
        beats: [
          beat("How do economists classify all the work humans do? Into two clear groups: economic activities and non-economic activities.", "All human work can be grouped into economic activities and non-economic activities."),
          beat("Economic activities involve earning money or exchanging goods and services for money's worth—like a farmer selling produce in the market, a lawyer earning a fee, or workers building cars in a factory.", "Economic activities earn money or money's worth, like a farmer selling produce, a lawyer earning a fee, or factory workers."),
          beat("Non-economic activities earn no income or wealth. They are performed out of gratitude, love, care, and respect—like parents cooking food, helping with homework, or youth caring for grandparents.", "Non-economic activities earn no money and are done out of love, care, and respect, such as cooking for family or caring for elders."),
          beat("Both types are essential: economic work sustains our material needs, while non-economic work binds families and communities together.", "Both are vital: economic work meets material needs, while non-economic work keeps families and society strong.")
        ],
        cues: [
          { b: 0, text: "Two broad categories of work" },
          { b: 1, text: "Economic = done for money/worth" },
          { b: 2, text: "Non-economic = love, care, respect" },
          { b: 3, text: "Society needs both to flourish" }
        ]
      },
      {
        id: "ch13-l1-3",
        section: "13.3",
        sectionTitle: "Ways People Are Paid: Salary, Wage, Fee & Kind",
        pill: "3. Payment Types",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Four Ways Workers Earn in Kamlapur",
          center: "Modes of Payment",
          items: [
            "Salary: Monthly (Post/Bulldozer)",
            "Fee: Service (Online/Lawyer)",
            "Wage: Daily/Weekly (Sahil)",
            "In Kind: Goods (Mangoes)",
            "Market: Money's Worth"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 13 · Kavya's Visit to Kamlapur",
          text: "When Kavya visits Kamlapur village, she sees four payment modes: monthly salary (post office & bulldozer technician), weekly fee (online classes), daily wage (farm worker Sahil), and payment in kind (mangoes received alongside cash)."
        },
        beats: [
          beat("Not every paid worker earns money the same way! When Kavya visits her aunt in Kamlapur village, she sees four distinct ways economic activities are rewarded.", "Not all economic work is paid the same way. In Kamlapur village, Kavya sees four forms of payment."),
          beat("First is Salary—a fixed regular payment generally paid monthly by an employer, earned by Kavya's uncle operating a highway bulldozer and her aunt working at the village post office.", "First is salary—a fixed monthly payment earned by Kavya's uncle on a construction site and her aunt at the post office."),
          beat("Second is Fee—a payment made to a person or organisation for a professional service or advice, like Kavya's aunt charging a weekly fee for evening online classes, or a lawyer's fee.", "Second is fee—payment for a professional service, like her aunt's evening online classes or a doctor's or lawyer's service."),
          beat("Third is Wage—a payment made by an employer to a worker for a specific period like a day or week. Farm labourer Sahil tills land with a tractor for a daily wage.", "Third is wage—payment for daily or weekly labour, like farm worker Sahil tilling land with a tractor."),
          beat("Fourth is Payment in Kind—a non-cash payment in goods. Sahil takes part of his wage in cash and the rest in fresh mangoes of equal value!", "Fourth is payment in kind—non-cash goods, as when Sahil receives part of his wage in fresh mangoes.")
        ],
        cues: [
          { b: 0, text: "4 payment types in Kamlapur" },
          { b: 1, text: "Salary = fixed regular monthly pay" },
          { b: 2, text: "Fee = payment for professional service" },
          { b: 3, text: "Wage = daily/weekly labour payment" },
          { b: 4, text: "In kind = goods (Sahil's mangoes)" }
        ]
      },
      {
        id: "ch13-l1-4",
        section: "13.4",
        sectionTitle: "Value Addition: How Work Creates Value",
        pill: "4. Value Addition",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "Rajesh the Carpenter Turns ₹600 Wood into ₹1,000 Chair",
          marks: [
            { shape: "label", x: 30, y: 26, text: "VALUE ADDITION: HOW RAJESH TURNS WOOD INTO A CHAIR", color: "yellow", beat: 0 },
            { shape: "rect", x: 30, y: 62, w: 175, h: 95, color: "cyan", beat: 1 },
            { shape: "label", x: 44, y: 88, text: "RAW MATERIAL", color: "cyan", beat: 1 },
            { shape: "label", x: 44, y: 114, text: "Wood from Market", color: "white", beat: 1 },
            { shape: "label", x: 44, y: 140, text: "Cost: Rs. 600", color: "yellow", beat: 1 },
            { shape: "line", x1: 207, y1: 110, x2: 248, y2: 110, color: "white", beat: 2 },
            { shape: "rect", x: 250, y: 62, w: 200, h: 95, color: "pink", beat: 2 },
            { shape: "label", x: 264, y: 88, text: "+ SKILL & EFFORT", color: "pink", beat: 2 },
            { shape: "label", x: 264, y: 114, text: "Rajesh uses tools,", color: "white", beat: 2 },
            { shape: "label", x: 264, y: 136, text: "time & craft (+400)", color: "green", beat: 2 },
            { shape: "line", x1: 452, y1: 110, x2: 493, y2: 110, color: "white", beat: 3 },
            { shape: "rect", x: 495, y: 62, w: 200, h: 95, color: "green", beat: 3 },
            { shape: "label", x: 509, y: 88, text: "FINISHED CHAIR", color: "green", beat: 3 },
            { shape: "label", x: 509, y: 114, text: "Sold in Market", color: "white", beat: 3 },
            { shape: "label", x: 509, y: 140, text: "Price: Rs. 1,000", color: "yellow", beat: 3 },
            { shape: "label", x: 70, y: 188, text: "Value Added = Rs. 1,000 - Rs. 600 = Rs. 400 from skill & work!", color: "yellow", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 13 · Value Addition (Rajesh)",
          text: "Economic activities add value at each stage of transforming raw materials into finished goods. Carpenter Rajesh buys wood for ₹600 and sells a chair for ₹1,000; the extra ₹400 is the value added by his skill, time, tools, and effort."
        },
        beats: [
          beat("Why is a finished wooden chair worth more than rough planks of timber? Because human work transforms materials and creates value addition!", "A finished chair costs more than raw timber because human work creates value addition."),
          beat("Meet Kavya's father, Rajesh, a skilled carpenter. First, he buys raw wood from a nearby market for ₹600.", "Kavya's father Rajesh is a carpenter who buys raw wood from the market for six hundred rupees."),
          beat("Next, Rajesh uses special tools, workshop materials, his craft skill, time, and physical effort to saw, join, and polish the wood into a sturdy chair.", "Next, he applies special tools, craft skill, time, and effort to turn that wood into a sturdy chair."),
          beat("He sells the finished chair for ₹1,000. Subtracting ₹600 for wood leaves ₹400—which represents the monetary value added by Rajesh's skill, time, and labour!", "He sells the chair for one thousand rupees. The extra four hundred rupees is the value added by his skill, time, and work.")
        ],
        cues: [
          { b: 0, text: "Work transforms raw goods into value" },
          { b: 1, text: "Input: wood costs ₹600" },
          { b: 2, text: "Process: Rajesh's tools, skill & effort" },
          { b: 3, text: "Output: ₹1,000 chair (₹400 added)" }
        ]
      },
      {
        id: "ch13-l1-5",
        section: "13.5",
        sectionTitle: "Sevā, Langar & Community Participation",
        pill: "5. Seva & Care",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "Non-Economic Service That Strengthens Society",
          center: "Seva & Community",
          items: [
            "Seva: Selfless Service",
            "Langar: Free Gurudwara Meals",
            "Swachh Bharat Clean Drives",
            "Van Mahotsav Tree Planting",
            "Family Care & Gratitude"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 13 · Importance of Non-Economic Activities",
          text: "Non-economic work creates immense social value without money: family care, sevā (selfless service) such as langar in gurudwaras, collective Swachh Bharat Abhiyan cleanliness drives, and Van Mahotsav tree-planting festivals."
        },
        beats: [
          beat("If non-economic activities do not earn money, why are they priceless? Because they build love, trust, cleanliness, and community well-being!", "Non-economic activities earn no money, yet they build love, clean surroundings, and human solidarity."),
          beat("One powerful Indian tradition is sevā—selfless service performed without expecting any reward, seen in temples, gurudwaras, mosques, and churches.", "Seva means selfless service done without expecting any return, seen across places of worship."),
          beat("At gurudwaras, volunteers run langars—community kitchens that cook and serve free meals to every visitor with humility and care.", "At gurudwaras, volunteers serve free meals in langars—community kitchens built on care and equality."),
          beat("Collective civic drives are also non-economic: under Swachh Bharat Abhiyan, neighbours team up to clean streets and parks.", "Under Swachh Bharat Abhiyan, citizens join cleanliness drives to keep streets and parks spotless."),
          beat("Similarly, during Van Mahotsav—a festival of forests—communities plant trees together to conserve greenery, alongside daily care inside every home.", "During Van Mahotsav, communities plant trees together, just as families care for one another at home.")
        ],
        cues: [
          { b: 0, text: "Social value goes far beyond money" },
          { b: 1, text: "Seva = selfless service without reward" },
          { b: 2, text: "Langar = free gurudwara community meal" },
          { b: 3, text: "Swachh Bharat = collective cleanliness" },
          { b: 4, text: "Van Mahotsav = community tree planting" }
        ]
      },
      {
        id: "ch13-l1-6",
        section: "13.6",
        sectionTitle: "Dignity of All Honest Labour",
        pill: "6. Work as Worship",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "Why Every Honest Work Deserves Respect",
          items: [
            "1. Economic Work Builds Goods",
            "2. Non-Economic Care Bonds Us",
            "3. Both Earn Equal Dignity"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 13 · Vivekananda & Before We Move On",
          text: "Swami Vivekananda urged us to treat work with complete devotion, as worship. From pilots and carpenters to sanitation workers, farm labourers, and caregiving parents, all honest work deserves equal dignity and respect."
        },
        beats: [
          beat("Chapter 13 opens with Swami Vivekananda's inspiring words: when doing any work, devote your whole heart to it as worship. Let us see why every honest effort matters.", "Swami Vivekananda urged us to treat every task with wholehearted devotion. Let us see why all honest work matters."),
          beat("Step 1: Economic work—by farmers, carpenters, farm labourers, teachers, drivers, and pilots—gives us food, furniture, transport, and livelihoods.", "First, economic work by farmers, carpenters, teachers, drivers, and pilots provides essential goods and incomes."),
          beat("Step 2: Non-economic work—by parents cooking meals, elders mentoring kids, and neighbours planting trees—gives us affection, safety, and clean neighbourhoods.", "Second, non-economic work like cooking at home, volunteering, and planting trees nurtures warmth and strong communities."),
          beat("Step 3: Whether paid a salary, daily wage, mangoes in kind, or nothing at all, every honest worker contributes to our lives and deserves equal respect and dignity.", "Therefore, whether paid in cash, kind, or nothing at all, every honest job deserves full dignity and respect.")
        ],
        cues: [
          { b: 0, text: "Vivekananda: do work with full devotion" },
          { b: 1, text: "Step 1: Economic work sustains life" },
          { b: 2, text: "Step 2: Care & seva sustain community" },
          { b: 3, text: "Step 3: All honest labour has dignity" }
        ]
      }
    ],
    "2": [
      {
        id: "ch13-l2-1",
        section: "13.1",
        sectionTitle: "Same Task, Different Purpose: Cracking 'Think About It'",
        pill: "1. Motive Matters",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Can the Same Activity Be Both Economic & Non-Economic?",
          leftHeader: "Same Activity (Example)",
          rightHeader: "Economic or Non-Economic?",
          pairs: [
            ["School teacher (paid salary)", "Economic (exchange for money)"],
            ["Grandfather teaching for free", "Non-economic (love & community)"],
            ["Rohan: job vs. weekend class", "Economic job + free service"]
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 13 · Think About It (Grandfather vs. Teacher)",
          text: "NCERT asks how Kabir's grandfather teaching neighbourhood kids for free differs from school teachers. The physical act—teaching—is the same, but whether it involves monetary exchange decides if it is economic or non-economic."
        },
        beats: [
          beat("Here is a classic conceptual question from the 'Think About It' box: is teaching automatically an economic activity? Not always! What decides it is the presence of monetary exchange.", "Teaching is not always economic or non-economic by itself—the key difference is whether money is exchanged."),
          beat("When your school teacher teaches in class, they perform a professional service under an employment contract and receive a monthly salary—so it is an economic activity.", "School teachers receive a salary for their professional service, making it an economic activity."),
          beat("When Kabir's grandfather teaches Geography to neighbourhood children for free, he seeks no payment—his motive is care, joy, and community spirit, making it a non-economic activity.", "Kabir's grandfather teaches kids for free out of care and community spirit, making it a non-economic activity."),
          beat("Even the same person does both! Rohan writes software for a salary (economic), yet teaches college youth free on weekends (non-economic); Anu's mother runs a shop and also knits freely for neighbours.", "One person can even do both—like Rohan earning a software salary on weekdays and teaching free on weekends.")
        ],
        cues: [
          { b: 0, text: "Action alone doesn't decide category" },
          { b: 1, text: "School teacher (paid) -> Economic" },
          { b: 2, text: "Grandfather (free) -> Non-economic" },
          { b: 3, text: "One person can do both roles" }
        ]
      },
      {
        id: "ch13-l2-2",
        section: "13.2",
        sectionTitle: "A 3-Step Framework to Classify Any Activity",
        pill: "2. Classify Work",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "How to Classify Any Daily Activity",
          items: [
            "1. Identify Payment / Exchange",
            "2. Check Intention & Motive",
            "3. Classify & Value the Work"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 13 · Let's Explore (Classifying Tables)",
          text: "To classify any work in NCERT's tables—from highway bulldozer drivers to home vegetable gardeners—check if money or money's worth is exchanged in a market, or if the work stems from care and personal use."
        },
        beats: [
          beat("In NCERT's 'Let's Explore' activity, you must fill in a blank column labelling activities as economic or non-economic. Use this reliable three-step test on any example!", "Here is a reliable three-step test to classify any activity in your textbook exercises."),
          beat("Step 1 — Check for Money or Money's Worth: Does the worker sell goods in a market or receive cash, salary, wage, fee, or goods in kind? Notice Kabir's grandfather's home garden is for family eating, not market sale!", "Step one: check if money or money's worth is exchanged. A home vegetable garden eaten by the family is not for sale."),
          beat("Step 2 — Examine Motive & Context: If no money is involved, is it done out of love, gratitude, care, or civic duty—like cooking family dinner or volunteering?", "Step two: check whether the motive is love, family care, or civic duty without payment."),
          beat("Step 3 — Classify Without Devaluing: Label paid market work 'economic' and unpaid care or service 'non-economic'—remembering that 'non-economic' still holds huge human and social value!", "Step three: classify paid work as economic and unpaid care as non-economic—remembering both carry real value.")
        ],
        cues: [
          { b: 0, text: "3-step test for textbook classification" },
          { b: 1, text: "Step 1: Is money/market exchange present?" },
          { b: 2, text: "Step 2: Is motive care, love, or duty?" },
          { b: 3, text: "Step 3: Classify without devaluing care" }
        ]
      },
      {
        id: "ch13-l2-3",
        section: "13.3",
        sectionTitle: "Comparing Salary, Wage, Fee & Payment in Kind",
        pill: "3. Payment Nuances",
        kind: "chalkboard",
        visual: {
          type: "compare-table",
          title: "Distinguishing the Four Economic Payment Modes",
          leftHeader: "Payment Mode & Timing",
          rightHeader: "NCERT Example (Kamlapur)",
          pairs: [
            ["Salary (Fixed monthly pay)", "Kavya's uncle & post office aunt"],
            ["Wage (Daily / weekly work)", "Sahil tilling land by tractor"],
            ["Fee & Kind (Service / Goods)", "Online class fee; Sahil mangoes"]
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 13 · Glossary & Kamlapur Case Study",
          text: "Kavya's aunt illustrates two different payment modes in one person: she draws a monthly salary at the village post office and charges a weekly fee for evening online classes. Meanwhile, Sahil earns a daily wage partly in cash and partly in kind (mangoes)."
        },
        beats: [
          beat("Chapter 13 defines six key terms in its sidebars: money's worth, market, fee, salary, wage, and payment in kind. Let us sharpen the difference between the four payment modes.", "Let us sharpen the exact textbook differences among salary, wage, fee, and payment in kind."),
          beat("Salary is a fixed regular payment, usually monthly, from an employer—like Kavya's uncle driving a construction bulldozer or her aunt's post office job.", "Salary is a fixed regular monthly pay from an employer, such as Kavya's aunt at the post office."),
          beat("Wage is paid by an employer for a specific work period like a day or week—such as Sahil tilling a farm with a tractor for a daily wage.", "Wage is paid for a specific period such as a day or week, like Sahil tilling a farm."),
          beat("Fee is paid for a specific professional service or advice—like Kavya's aunt's weekly fee for evening online exam prep—while payment in kind replaces part or all of cash with goods of equal value, like Sahil's mangoes!", "Fee pays for a professional service like online tuition, whereas payment in kind gives goods of equal value, like Sahil's mangoes.")
        ],
        cues: [
          { b: 0, text: "Compare NCERT's 4 payment definitions" },
          { b: 1, text: "Salary = fixed monthly employee pay" },
          { b: 2, text: "Wage = daily/weekly labour pay" },
          { b: 3, text: "Fee = service charge; Kind = goods" }
        ]
      },
      {
        id: "ch13-l2-4",
        section: "13.4",
        sectionTitle: "Tracing Value Addition Across Production",
        pill: "4. Value Chain",
        kind: "chalkboard",
        visual: {
          type: "flow-diagram",
          title: "How Skill & Labour Add Economic Value",
          items: [
            "1. Buy Input (Wood Rs. 600)",
            "2. Transform with Skill (+400)",
            "3. Sell Output (Chair Rs. 1,000)"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 13 · Value Addition Analysis",
          text: "Value addition occurs at every stage where raw inputs are transformed into a more useful product. In Rajesh's workshop, ₹600 of wood becomes a ₹1,000 chair—the ₹400 difference measures the value of his skill, time, tools, and effort."
        },
        beats: [
          beat("How does an economy grow wealthier overall? Through value addition—transforming basic raw materials step by step into useful goods and services people need.", "Economies grow through value addition, turning raw inputs step by step into useful goods."),
          beat("Step 1 — Input Cost: Carpenter Rajesh starts by purchasing raw wood in the market for ₹600. On its own, raw timber cannot seat a student or family member.", "Step one: Rajesh spends six hundred rupees on raw wood, which alone cannot function as furniture."),
          beat("Step 2 — Transformation: Using his tools, workshop experience, hours of labour, and craft skill, Rajesh shapes and joins the timber—adding ₹400 of new economic value.", "Step two: his tools, time, and carpentry skill transform the timber, adding four hundred rupees of value."),
          beat("Step 3 — Market Sale: Selling the chair for ₹1,000 recovers the ₹600 wood cost and rewards Rajesh ₹400 for his work—just as a baker adds value to flour or a tailor adds value to cloth!", "Step three: selling the chair for one thousand rupees recovers the wood cost and pays four hundred rupees for his skill and work.")
        ],
        cues: [
          { b: 0, text: "Value addition drives production" },
          { b: 1, text: "Step 1: Raw wood input (₹600)" },
          { b: 2, text: "Step 2: Craft skill & time (+₹400)" },
          { b: 3, text: "Step 3: Finished market chair (₹1,000)" }
        ]
      },
      {
        id: "ch13-l2-5",
        section: "13.5",
        sectionTitle: "Three Pillars of Non-Economic Value in Society",
        pill: "5. Social Pillars",
        kind: "chalkboard",
        visual: {
          type: "board-scene",
          title: "How Non-Economic Activities Build Quality of Life",
          marks: [
            { shape: "label", x: 25, y: 25, text: "NON-ECONOMIC ACTIVITIES: THREE PILLARS OF WELLBEING", color: "yellow", beat: 0 },
            { shape: "rect", x: 25, y: 52, w: 210, h: 132, color: "pink", beat: 1 },
            { shape: "label", x: 38, y: 78, text: "1. FAMILY CARE", color: "pink", beat: 1 },
            { shape: "label", x: 38, y: 104, text: "Cooking, homework help,", color: "white", beat: 1 },
            { shape: "label", x: 38, y: 124, text: "caring for elders &", color: "white", beat: 1 },
            { shape: "label", x: 38, y: 144, text: "home renovations", color: "white", beat: 1 },
            { shape: "label", x: 38, y: 168, text: "-> Love & Trust", color: "yellow", beat: 1 },
            { shape: "rect", x: 255, y: 52, w: 210, h: 132, color: "cyan", beat: 2 },
            { shape: "label", x: 268, y: 78, text: "2. SEVA & LANGAR", color: "cyan", beat: 2 },
            { shape: "label", x: 268, y: 104, text: "Selfless service at", color: "white", beat: 2 },
            { shape: "label", x: 268, y: 124, text: "gurudwaras, temples,", color: "white", beat: 2 },
            { shape: "label", x: 268, y: 144, text: "mosques & churches", color: "white", beat: 2 },
            { shape: "label", x: 268, y: 168, text: "-> Social Solidarity", color: "yellow", beat: 2 },
            { shape: "rect", x: 485, y: 52, w: 210, h: 132, color: "green", beat: 3 },
            { shape: "label", x: 498, y: 78, text: "3. CIVIC DRIVES", color: "green", beat: 3 },
            { shape: "label", x: 498, y: 104, text: "Swachh Bharat Abhiyan", color: "white", beat: 3 },
            { shape: "label", x: 498, y: 124, text: "cleanups & Van Mahotsav", color: "white", beat: 3 },
            { shape: "label", x: 498, y: 144, text: "tree plantations", color: "white", beat: 3 },
            { shape: "label", x: 498, y: 168, text: "-> Shared Green Earth", color: "yellow", beat: 3 }
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 13 · Social Welfare & Quality of Life",
          text: "Non-economic activities raise overall quality of life across three spheres: family care (cooking, mentoring, elder care), selfless sevā (langar community kitchens), and civic participation (Swachh Bharat Abhiyan and Van Mahotsav)."
        },
        beats: [
          beat("Suppose a town paid for every single act, yet nobody cared for elders, cleaned a park voluntarily, or shared food freely. What would be missing? Three vital pillars of human wellbeing!", "What would a society lack if every act had a price tag? Three vital pillars of wellbeing."),
          beat("Pillar 1 is family care: parents cooking healthy meals and helping with schoolwork, youth caring for grandparents, and family members helping renovate their home—creating lifelong security and gratitude.", "First is family care—cooking meals, helping with homework, caring for grandparents, and maintaining the home."),
          beat("Pillar 2 is sevā and langar: volunteers serving free meals and caring for visitors across gurudwaras, temples, mosques, and churches, proving humanity rises above money.", "Second is seva and langar—selfless service and free community kitchens across places of worship."),
          beat("Pillar 3 is collective civic participation: Swachh Bharat Abhiyan uniting citizens to clean public spaces, and Van Mahotsav uniting communities to plant trees and safeguard forests.", "Third is collective civic action—Swachh Bharat cleanliness drives and Van Mahotsav tree plantations.")
        ],
        cues: [
          { b: 0, text: "Money alone cannot buy wellbeing" },
          { b: 1, text: "Pillar 1: Unpaid care inside families" },
          { b: 2, text: "Pillar 2: Selfless seva & langar" },
          { b: 3, text: "Pillar 3: Swachh Bharat & Van Mahotsav" }
        ]
      },
      {
        id: "ch13-l2-6",
        section: "13.6",
        sectionTitle: "Synthesising Economic Worth, Care & Dignity of Labour",
        pill: "6. Complete View",
        kind: "chalkboard",
        visual: {
          type: "concept-map",
          title: "The Complete Philosophy of Work in Chapter 13",
          center: "Work as Worship",
          items: [
            "Vivekananda: Full Devotion",
            "Dignity of Every Honest Job",
            "Value Beyond Money Alone",
            "Economic + Care Balance",
            "Community Well-Being"
          ]
        },
        textbookBox: {
          ref: "NCERT Ch. 13 · Big Questions Synthesis",
          text: "Answering Chapter 13's Big Questions: people engage in both economic and non-economic work; together they supply goods, incomes, care, and social harmony—and all honest labour merits dignity when done with devotion."
        },
        beats: [
          beat("Let us bring Chapter 13's two Big Questions together: what kinds of work do people do, and how do they enrich our daily lives?", "Let us unite Chapter thirteen's two Big Questions on the kinds of work people do and their value in daily life."),
          beat("First, never confuse 'economic value' with 'human worth'. A farm labourer paid in mangoes or a parent cooking unpaid meals contributes just as vitally to society as a high-paid software engineer.", "Never confuse high pay with human worth: a farm worker, carpenter, or caregiving parent is just as vital as an engineer."),
          beat("Second, economic work creates livelihoods and adds material value—like Rajesh's chair or Kamlapur's highway—while non-economic care and sevā weave the social trust that makes living together joyful.", "Economic work builds goods and livelihoods, while care and seva weave the trust that makes communities joyful."),
          beat("Third, living Swami Vivekananda's motto—doing every task with wholehearted devotion—means valuing every honest worker and contributing both paid skill and selfless care to our world!", "Following Swami Vivekananda's call to work with devotion means respecting all honest labour and sharing both skill and care.")
        ],
        cues: [
          { b: 0, text: "Answering the two Big Questions" },
          { b: 1, text: "Human worth is not equal to salary" },
          { b: 2, text: "Economic goods + non-economic trust" },
          { b: 3, text: "Respect every worker; serve with devotion" }
        ]
      }
    ]
  }
};
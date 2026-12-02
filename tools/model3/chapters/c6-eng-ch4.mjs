import { beat } from "./c6-part1-ch1-ch2.mjs";

export const ENG_CH4 = {
  id: "cbse-6-english-the-unlikely-best-friends",
  classNum: 6,
  subject: "english",
  chapter: "the-unlikely-best-friends",
  title: "The Unlikely Best Friends",
  textbookRef: "NCERT Class 6 Poorvi · Unit 2 Ch. 4 The Unlikely Best Friends",
  levels: {
    level1: {
      title: "Level 1: Storyline, Characters & Friendship Theme",
      subtitle: "Gajaraj's loneliness, Buntee's arrival, painful separation, and joyful reunion",
      steps: [
        {
          id: "eng4-l1-s1",
          section: "1.1",
          sectionTitle: "Gajaraj's Comfort vs. True Companionship",
          pill: "1. Royal Loneliness",
          kind: "chalkboard",
          visual: {
            type: "chalk-diagram",
            width: 720,
            height: 210,
            shapes: [
              { shape: "label", x: 360, y: 20, text: "Why Was Royal Gajaraj Sad?", color: "yellow", beat: 0 },
              { shape: "rect", x: 35, y: 42, w: 285, h: 72, color: "green", beat: 0 },
              { shape: "label", x: 177, y: 68, text: "Royal Comforts & Care", color: "white", beat: 0 },
              { shape: "label", x: 177, y: 92, text: "Best stable booth, food & bath", color: "green", beat: 0 },
              { shape: "line", x1: 320, y1: 78, x2: 400, y2: 78, color: "pink", beat: 1 },
              { shape: "rect", x: 400, y: 42, w: 285, h: 72, color: "pink", beat: 1 },
              { shape: "label", x: 542, y: 68, text: "What Was Missing?", color: "white", beat: 1 },
              { shape: "label", x: 542, y: 92, text: "No friend to play or share joy", color: "pink", beat: 1 },
              { shape: "rect", x: 80, y: 126, w: 560, h: 32, color: "cyan", beat: 2 },
              { shape: "label", x: 360, y: 147, text: "Mahout: Kind caretaker who serves food & bath, not a playmate", color: "cyan", beat: 2 },
              { shape: "rect", x: 110, y: 168, w: 500, h: 32, color: "yellow", beat: 3 },
              { shape: "label", x: 360, y: 189, text: "Gajaraj's Wish: 'I wish I had a friend I can play with.'", color: "yellow", beat: 3 }
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 2 Ch. 4 (Part I, p. 40)",
            text: "In spite of royal comforts, Gajaraj was sad because he had no friends. The mahout was a good caretaker, but not a friend."
          },
          beats: [
            beat(
              "Gajaraj the elephant enjoys the finest life a royal animal could ask for: he lives in the best booth of the king's stables, and the king himself is fond of him and orders top care.",
              "Gajaraj the elephant enjoys the finest life a royal animal could ask for: he lives in the best booth of the king's stables, and the king himself orders top care."
            ),
            beat(
              "Yet despite all those royal comforts, Gajaraj feels deeply sad and lonely. Why? Because material comfort cannot fill the space of a true friend.",
              "Yet despite all those royal comforts, Gajaraj feels deeply sad and lonely. Why? Because material comfort cannot fill the space of a true friend."
            ),
            beat(
              "The only person he interacts with is his mahout (elephant trainer). The mahout is a kind, dutiful man who serves Gajaraj food and gives him a daily bath in the elephant pond—but he is a caretaker, not a companion.",
              "The only person he interacts with is his mahout, the elephant trainer. The mahout is kind and serves food and gives him a daily bath, but he is a caretaker, not a companion."
            ),
            beat(
              "A caretaker fulfills physical needs out of duty, while a friend shares laughter, play, and emotional warmth. Every day, Gajaraj silently wishes, 'I wish I had a friend I can play with.'",
              "A caretaker fulfills physical needs out of duty, while a friend shares play and warmth. Gajaraj silently wishes, 'I wish I had a friend I can play with.'"
            )
          ],
          cues: [
            { b: 0, text: "Best royal booth & king's care" },
            { b: 1, text: "Sad despite royal luxury" },
            { b: 2, text: "Mahout = kind caretaker, not friend" },
            { b: 3, text: "Longs for a real playmate" }
          ]
        },
        {
          id: "eng4-l1-s2",
          section: "1.2",
          sectionTitle: "Sharing Food, Bath Splashes & Back Rides",
          pill: "2. Unlikely Meeting",
          kind: "chalkboard",
          visual: {
            type: "flow-diagram",
            title: "How an Elephant & Stray Dog Bonded",
            items: [
              "1. Gajaraj pushes food to the tired stray",
              "2. Playful trunk splashes at the pond",
              "3. Delighted dog rides on Gajaraj's back"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 2 Ch. 4 (Part I, pp. 40–41)",
            text: "Gajaraj pushed some of the food he was munching towards the dog... Later he playfully splashed water on him and gave him a ride on his back."
          },
          beats: [
            beat(
              "One late evening, an unexpected visitor changes Gajaraj's life: a tired, hungry dog strays into the royal stable. Noticing the small dog's hunger right away, gentle Gajaraj pushes some of his own food toward him.",
              "One late evening, a tired, hungry dog strays into the stable. Noticing the small dog's hunger right away, gentle Gajaraj pushes some of his own food toward him."
            ),
            beat(
              "The grateful dog wags his tail, looks up at the huge elephant to thank him, finishes the meal, and falls fast asleep. The next morning, the kind mahout notices Gajaraj enjoys the company and tosses crumbs to the dog too.",
              "The grateful dog wags his tail, looks up in thanks, eats, and falls asleep. The next morning, the kind mahout sees Gajaraj enjoys the company and tosses crumbs to the dog too."
            ),
            beat(
              "Soon their daily routine turns joyful! When Gajaraj goes to the elephant pond for his bath, the dog follows along and watches him shower with his long trunk.",
              "Soon their daily routine turns joyful! When Gajaraj goes to the elephant pond for his bath, the dog follows along and watches him shower with his long trunk."
            ),
            beat(
              "Playfully, Gajaraj scoops a trunkful of water and splashes it onto his new friend—making the dog yelp (since he hates baths!) and the mahout burst out laughing. On the walk back, Gajaraj lifts the delighted dog onto his broad back for a royal ride!",
              "Playfully, Gajaraj splashes a trunkful of water onto his friend—making the dog yelp since he hates baths, and the mahout laugh. On the walk back, Gajaraj gives the delighted dog a ride on his back!"
            )
          ],
          cues: [
            { b: 0, text: "Stray dog arrives tired & hungry" },
            { b: 1, text: "Gajaraj shares food; mahout approves" },
            { b: 2, text: "Playful bath splashes at the pond" },
            { b: 3, text: "Dog rides happily on elephant's back" }
          ]
        },
        {
          id: "eng4-l1-s3",
          section: "1.3",
          sectionTitle: "The Farmer Claims Buntee & Mutual Sorrow",
          pill: "3. Painful Separation",
          kind: "chalkboard",
          visual: {
            type: "compare-table",
            title: "Separation Breaks Both Friends' Hearts",
            headers: ["Gajaraj at the Stable", "Buntee at the Farm"],
            rows: [
              ["Refused all food for days", "Did not touch food at all"],
              ["No physical illness found", "Looked weak & missed his ride"],
              ["Mahout guessed he missed Buntee", "Farmer saw he missed his friend"]
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 2 Ch. 4 (Part II, pp. 42–44)",
            text: "A farmer passing by yelled, 'Buntee!' and tied a rope round his neck. After returning home, neither Gajaraj nor Buntee touched any food."
          },
          beats: [
            beat(
              "Just when life feels brightest, separation strikes. While walking back from the pond, a passing farmer spots the dog and shouts, 'Buntee!'—revealing the stray actually belongs to him and had gone missing.",
              "Just when life feels brightest, separation strikes. A passing farmer spots the dog and shouts, 'Buntee!'—revealing the dog had disappeared from his home."
            ),
            beat(
              "Glad to find his pet, the farmer hugs Buntee and tosses a rope round his neck. The mahout has no objection—until the farmer pulls the rope and Buntee realizes he is being dragged away from Gajaraj!",
              "Glad to find his pet, the farmer hugs Buntee and puts a rope round his neck. Only when the farmer pulls the rope does Buntee realize he is being taken away from Gajaraj."
            ),
            beat(
              "At the royal stable, Gajaraj sinks back into deep sorrow and refuses to eat for days. Worried, the mahout checks his physical health and stomach, finds nothing wrong, and realizes Gajaraj is heartbroken over losing his only friend.",
              "At the royal stable, Gajaraj sinks into sorrow and refuses to eat for days. The mahout checks his physical health, finds nothing wrong, and realizes Gajaraj misses his only friend."
            ),
            beat(
              "Meanwhile at the farmer's house, Buntee is equally miserable. Tied up far from the stable, he refuses to touch his food too—proving their friendship is deep and mutual.",
              "Meanwhile at the farmer's house, Buntee is equally miserable. Tied up far from the stable, he refuses to touch his food too, proving their bond is deep and mutual."
            )
          ],
          cues: [
            { b: 0, text: "Farmer claims his lost dog Buntee" },
            { b: 1, text: "Rope pulls Buntee away from friend" },
            { b: 2, text: "Gajaraj stops eating (not ill, sad)" },
            { b: 3, text: "Buntee also refuses food at farm" }
          ]
        },
        {
          id: "eng4-l1-s4",
          section: "1.4",
          sectionTitle: "Compassion Frees Buntee & Unites Four Friends",
          pill: "4. Joyful Reunion",
          kind: "chalkboard",
          visual: {
            type: "chalk-diagram",
            width: 720,
            height: 210,
            shapes: [
              { shape: "label", x: 360, y: 22, text: "Climax: Compassion Brings Everyone Together", color: "yellow", beat: 0 },
              { shape: "rect", x: 30, y: 52, w: 190, h: 78, color: "cyan", beat: 0 },
              { shape: "label", x: 125, y: 82, text: "Farmer Frees Buntee", color: "white", beat: 0 },
              { shape: "label", x: 125, y: 106, text: "(Licks hand in thanks)", color: "cyan", beat: 0 },
              { shape: "line", x1: 220, y1: 91, x2: 265, y2: 91, color: "yellow", beat: 1 },
              { shape: "rect", x: 265, y: 52, w: 190, h: 78, color: "yellow", beat: 1 },
              { shape: "label", x: 360, y: 82, text: "Joyous Trunk Swing", color: "white", beat: 1 },
              { shape: "label", x: 360, y: 106, text: "(Both eat happily!)", color: "yellow", beat: 1 },
              { shape: "line", x1: 455, y1: 91, x2: 500, y2: 91, color: "green", beat: 2 },
              { shape: "rect", x: 500, y: 52, w: 190, h: 78, color: "green", beat: 2 },
              { shape: "label", x: 595, y: 82, text: "Masters Hug & Bond", color: "white", beat: 2 },
              { shape: "label", x: 595, y: 106, text: "(Mahout + Farmer)", color: "green", beat: 2 },
              { shape: "rect", x: 105, y: 152, w: 510, h: 38, color: "pink", beat: 3 },
              { shape: "label", x: 360, y: 176, text: "4 Friends at the End: Gajaraj, Buntee, Mahout & Farmer!", color: "pink", beat: 3 }
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 2 Ch. 4 (Part II, p. 45)",
            text: "'It's not only Gajaraj who has found a friend,' said the mahout hugging the farmer, 'I've also found one.'"
          },
          beats: [
            beat(
              "Seeing Buntee starve, the farmer remembers the beaming happiness on the dog's face while sitting on Gajaraj's back. With genuine kindness, he asks, 'Are you missing your friend? I cannot see you go hungry'—and unties the rope!",
              "Seeing Buntee starve, the farmer remembers the joyful look on Buntee's face on Gajaraj's back. Saying 'I cannot see you go hungry,' he unties the rope!"
            ),
            beat(
              "Though weak from hunger, Buntee springs to his feet. Before racing off, he pauses to lick the farmer's hand once—a touching gesture of gratitude for his master's understanding—and dashes straight back to the stable.",
              "Though weak from hunger, Buntee springs to his feet, licks the farmer's hand once in gratitude, and races straight back to the royal stable."
            ),
            beat(
              "At the stable, Gajaraj gently scoops Buntee up in his trunk and gives him a joyous swing! Deeply relieved, the mahout hurries to bring food so both best friends can eat side by side.",
              "At the stable, Gajaraj lifts Buntee in his trunk and gives him a joyous swing! Deeply relieved, the mahout brings food so both friends can eat side by side."
            ),
            beat(
              "The farmer follows Buntee to the stable and watches happily alongside the mahout. Touched by their shared care, the mahout hugs the farmer and declares that he, too, has found a new friend—leaving FOUR happy friends at the end!",
              "The farmer follows Buntee and watches happily alongside the mahout. Touched by their care, the mahout hugs the farmer—leaving four happy friends at the end!"
            )
          ],
          cues: [
            { b: 0, text: "Farmer puts Buntee's joy first" },
            { b: 1, text: "Licks hand in thanks & runs back" },
            { b: 2, text: "Joyous swing & shared meal" },
            { b: 3, text: "Mahout + farmer become friends too" }
          ]
        },
        {
          id: "eng4-l1-s5",
          section: "1.5",
          sectionTitle: "Gajaraj, Buntee, Mahout & The Farmer",
          pill: "5. Character Sketches",
          kind: "chalkboard",
          visual: {
            type: "concept-map",
            title: "Character Traits Across the Story",
            center: "Four Friends",
            items: [
              "Gajaraj: Gentle, generous & fiercely loyal elephant",
              "Buntee: Playful, grateful & devoted little dog",
              "Mahout: Kind, attentive & perceptive caretaker",
              "Farmer: Compassionate owner who respects bonds"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 2 Ch. 4 (Author: Subba Rao)",
            text: "Every character—animal and human alike—shows empathy, turning an owner-pet situation into a four-way friendship."
          },
          beats: [
            beat(
              "Gajaraj is noble, gentle, and generous. Though huge and royally pampered, he immediately notices a small stray's hunger, shares his own food without being asked, and values friendship far above meals or comfort.",
              "Gajaraj is gentle and generous. Though huge and royally pampered, he notices a small stray's hunger, shares his food, and values friendship far above comfort."
            ),
            beat(
              "Buntee is warm-hearted, playful, and deeply loyal. He expresses gratitude naturally—wagging his tail for food, enjoying Gajaraj's company, licking the farmer's hand when freed—and refuses to forget his friend.",
              "Buntee is warm-hearted, playful, and loyal. He expresses gratitude naturally—wagging his tail, licking the farmer's hand when freed—and never forgets his friend."
            ),
            beat(
              "The Mahout is patient and perceptive. He tolerates the stray dog when he sees Gajaraj smiling, laughs at their bath games, and looks beyond physical symptoms to recognize Gajaraj's emotional pain.",
              "The mahout is patient and perceptive. He welcomes the stray dog when he sees Gajaraj happy, and looks beyond physical symptoms to recognize Gajaraj's emotional pain."
            ),
            beat(
              "The Farmer shines at the climax through selfless love. Even though he had searched long for his lost dog, he chooses Buntee's happiness over keeping him tied at home.",
              "The farmer shines at the climax through selfless love. Even after searching long for his lost dog, he chooses Buntee's happiness over keeping him tied at home."
            )
          ],
          cues: [
            { b: 0, text: "Gajaraj: gentle & loyal giant" },
            { b: 1, text: "Buntee: playful & grateful dog" },
            { b: 2, text: "Mahout: observant & caring guide" },
            { b: 3, text: "Farmer: selfless compassion" }
          ]
        },
        {
          id: "eng4-l1-s6",
          section: "1.6",
          sectionTitle: "True Friendship Crosses All Differences",
          pill: "6. Theme & Moral",
          kind: "chalkboard",
          visual: {
            type: "flow-diagram",
            title: "Why This Friendship Is 'Unlikely' Yet True",
            items: [
              "Comforts alone cannot cure loneliness",
              "Kindness & sharing unite very different beings",
              "Real love puts a friend's happiness first"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 2 Theme (Friendship)",
            text: "Why 'unlikely'? An elephant and a dog differ completely in size, lifestyle, and status—yet care and trust make them best friends."
          },
          beats: [
            beat(
              "Why is the chapter titled 'The Unlikely Best Friends'? Because 'unlikely' means unexpected or surprising: a colossal royal elephant living in palace luxury and a tiny wandering dog have nothing obvious in common!",
              "Why is it titled 'The Unlikely Best Friends'? Because 'unlikely' means unexpected: a huge royal elephant and a tiny stray dog have nothing obvious in common!"
            ),
            beat(
              "Yet Subba Rao shows that true friendship never depends on matching size, wealth, or background. It begins with one small act of kindness—pushing some food toward someone hungry—and grows through shared joy.",
              "Yet Subba Rao shows that true friendship never depends on size, wealth, or status. It begins with one small act of kindness and grows through shared joy."
            ),
            beat(
              "A second deep theme is empathy among caretakers: both the mahout and the farmer pay attention to silent feelings—noticing hunger strikes and placing the animals' emotional well-being above rules or pride.",
              "A second deep theme is empathy: both the mahout and the farmer notice silent feelings, placing the animals' emotional well-being above rules or ownership."
            ),
            beat(
              "Best of all, kindness spreads! When Gajaraj and Buntee reunite, their bond creates a brand-new friendship between two strangers—the mahout and the farmer.",
              "Best of all, kindness spreads! When Gajaraj and Buntee reunite, their bond creates a brand-new friendship between the mahout and the farmer."
            )
          ],
          cues: [
            { b: 0, text: "'Unlikely' = surprising size/status gap" },
            { b: 1, text: "Starts with kindness & sharing" },
            { b: 2, text: "Empathy reads unspoken sorrow" },
            { b: 3, text: "Friendship inspires new human bonds" }
          ]
        }
      ]
    },
    level2: {
      title: "Level 2: NCERT Exercises, Grammar & Exam Mastery",
      subtitle: "Extract questions, prefix opposites, three past tenses, describing words & exam traps",
      steps: [
        {
          id: "eng4-l2-s1",
          section: "2.1",
          sectionTitle: "NCERT Extract Questions & Analogies",
          pill: "1. Textual Evidence",
          kind: "chalkboard",
          visual: {
            type: "compare-table",
            title: "NCERT Think & Reflect Answer Keys",
            headers: ["NCERT Prompt / Analogy", "Exact Exam Answer"],
            rows: [
              ["mahout : kind :: Gajaraj : ___", "sad (despite royal comforts)"],
              ["Gajaraj : Buntee :: ___ : farmer", "mahout (became friends too!)"],
              ["Why Buntee licked farmer's hand?", "Gratitude for setting him free"]
            ]
          },
          textbookBox: {
            ref: "Poorvi · Let us discuss & Let us think and reflect (pp. 45–46)",
            text: "Extract clues: mahout gave 'food' + 'bath in the pond'; farmer called Gajaraj Buntee's 'friend'; 2 joy examples: splashed water & gave back ride."
          },
          beats: [
            beat(
              "Let's nail the exact NCERT analogies in 'Let us think and reflect'. Extract 1: `mahout : kind :: Gajaraj : sad` (from the sentence 'Gajaraj was sad because he had no friends'). And the mahout was a good caretaker because he gave **food** to Gajaraj and a **bath** in the pond.",
              "Let's nail the exact NCERT analogies. In Extract one: mahout is to kind as Gajaraj is to sad. And the mahout was a good caretaker because he gave food and a bath in the pond."
            ),
            beat(
              "Extract 2 asks: What word does the farmer use for the elephant? **'friend'**. Why did he remove the rope? He could not bear to see Buntee go hungry and realized Buntee missed Gajaraj. And the analogy: `Gajaraj : Buntee :: mahout : farmer`!",
              "In Extract two: the farmer calls the elephant Buntee's 'friend', and unties the rope because he cannot see Buntee go hungry. And the analogy is: Gajaraj is to Buntee as mahout is to farmer."
            ),
            beat(
              "When asked for two examples proving Gajaraj was happy with Buntee, cite exact scenes: (1) Gajaraj playfully splashed water on him with his trunk during his bath, and (2) Gajaraj lifted Buntee onto his back for a ride.",
              "For two examples showing Gajaraj was happy with Buntee, cite exact scenes: he playfully splashed water on Buntee during his bath, and lifted Buntee onto his back for a ride."
            ),
            beat(
              "And how did the mahout know Gajaraj was sad? He saw Gajaraj wasn't eating, checked him physically to rule out sickness, and concluded he was missing Buntee.",
              "And how did the mahout know Gajaraj was sad? He saw Gajaraj wasn't eating, checked him physically to rule out sickness, and realized he missed Buntee."
            )
          ],
          cues: [
            { b: 0, text: "Analogy 1: mahout:kind :: Gajaraj:sad" },
            { b: 1, text: "Analogy 2: mahout : farmer" },
            { b: 2, text: "2 joy proofs: splashes & back ride" },
            { b: 3, text: "Ruled out illness -> knew sorrow" }
          ]
        },
        {
          id: "eng4-l2-s2",
          section: "2.2",
          sectionTitle: "Story Glossary, Opposites & Negative Prefixes",
          pill: "2. Vocabulary & Prefixes",
          kind: "chalkboard",
          visual: {
            type: "concept-map",
            title: "Vocabulary & Prefix Opposites Puzzle",
            center: "Word Building",
            items: [
              "Prefixes: un- (unkind), in- (incorrect), dis- (disappear), mis- (misuse)",
              "Crossword Across: kind, laughed, asleep, worried, found",
              "Crossword Down: finished, disappeared, happy/joyous",
              "Story Words: booth, strayed, sprang, relieved, satisfaction"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Glossary & Let us learn (pp. 40–47)",
            text: "Negative prefixes change meaning to opposite: un + kind = unkind · in + correct = incorrect · dis + appear = disappear · mis + use = misuse."
          },
          beats: [
            beat(
              "First, master the chapter glossary: **booth** (rectangular stable space), **strayed** (wandered in by mistake), **sprang** (jumped up suddenly), **relieved** (thankful/freed from worry), **joyous** (very happy), and **satisfaction** (contentment).",
              "First, master the glossary: booth means rectangular stable space, strayed means wandered in by mistake, sprang means jumped, relieved means thankful, joyous means happy, and satisfaction means contentment."
            ),
            beat(
              "In 'Let us learn', NCERT teaches how **negative prefixes** placed before a base word create opposites: **un-** (*unhappy, unkind*), **in-** (*incorrect*), **dis-** (*disconnect, disappeared*), and **mis-** (*misuse*).",
              "In 'Let us learn', NCERT teaches negative prefixes placed before a word to make opposites: un- as in unhappy or unkind, in- as in incorrect, dis- as in disconnect, and mis- as in misuse."
            ),
            beat(
              "Now check the NCERT 'We are opposites!' crossword answers—all pulled directly from the story! **Across**: unkind -> *kind*, yelped -> *laughed*, awake -> *asleep*, relieved -> *worried*, lost -> *found*.",
              "Now check the 'We are opposites!' crossword answers—all from the story! Across: unkind becomes kind, yelped becomes laughed, awake becomes asleep, relieved becomes worried, and lost becomes found."
            ),
            beat(
              "**Down**: started -> *finished*, appeared -> *disappeared*, sad -> *happy* (or *joyous/delighted*). Using those puzzle words, you can complete the follow-up pencil paragraph cleanly (*missing/lost, worried, found, relieved*)!",
              "Down: started becomes finished, appeared becomes disappeared, and sad becomes happy. Those exact words fit the follow-up pencil paragraph cleanly!"
            )
          ],
          cues: [
            { b: 0, text: "booth, strayed, sprang, relieved" },
            { b: 1, text: "Prefixes: un-, in-, dis-, mis-" },
            { b: 2, text: "Across: kind, laughed, asleep, found" },
            { b: 3, text: "Down: finished, disappeared, happy" }
          ]
        },
        {
          id: "eng4-l2-s3",
          section: "2.3",
          sectionTitle: "Simple, Progressive & Perfect Past",
          pill: "3. Three Past Tenses",
          kind: "chalkboard",
          visual: {
            type: "compare-table",
            title: "Three Forms of Past Tense in Poorvi",
            headers: ["Past Tense Form", "Rule & Story Example"],
            rows: [
              ["Simple Past (completed)", "V2/-ed: noticed, asked, hugged"],
              ["Past Progressive (ongoing)", "was/were + V-ing: was munching"],
              ["Past Perfect (earlier action)", "had + V3: had tied, had ordered"]
            ]
          },
          textbookBox: {
            ref: "Poorvi · Let us learn (Past Tense, pp. 48–49)",
            text: "Worked farmer passage: 'The farmer came back and noticed that Buntee was sad. He had tied Buntee with a rope the day before. He asked...'"
          },
          beats: [
            beat(
              "NCERT's core grammar lesson in Chapter 4 compares the **three forms of past tense**: (1) **Simple Past** uses the second form of the verb (*-d/-ed* or irregulars like *came, gave*) to show an action completed in the past.",
              "NCERT's core grammar lesson compares three forms of past tense. Simple Past uses the second form of the verb—like noticed, came, or gave—for a completed past action."
            ),
            beat(
              "(2) **Past Progressive** (*was / were + verb + -ing*) shows an action that was continuing and unfinished at a past moment: 'I/He/She/It was munching', 'We/You/They were playing'.",
              "Past Progressive uses was or were plus verb-ing for an ongoing past action, like 'He was munching' or 'They were playing'."
            ),
            beat(
              "(3) **Past Perfect** (*had + third form of the verb / V3*) shows which action happened **earlier** before another past event! Example from the story: the king **had ordered**, Buntee **had disappeared**, and the farmer **had tied** the rope.",
              "Past Perfect uses 'had' plus the third form of the verb to show an action that happened earlier before another past event—like 'the king had ordered' or 'the farmer had tied'."
            ),
            beat(
              "Apply this rule to NCERT's farmer passage: 'The farmer came back and **noticed** (Simple Past) that Buntee was sad. He **had tied** (Past Perfect — happened *the day before*!) Buntee with a rope. He **asked** (Simple Past) him why he was sad.'",
              "Apply this to NCERT's farmer passage: 'The farmer came back and noticed that Buntee was sad. He had tied Buntee with a rope the day before. He asked him why he was sad.'"
            )
          ],
          cues: [
            { b: 0, text: "Simple Past = V2 (completed)" },
            { b: 1, text: "Past Progressive = was/were + V-ing" },
            { b: 2, text: "Past Perfect = had + V3 (earlier)" },
            { b: 3, text: "'the day before' -> 'had tied'" }
          ]
        },
        {
          id: "eng4-l2-s4",
          section: "2.4",
          sectionTitle: "Describing Words & Character Traits",
          pill: "4. Adjectives & Degrees",
          kind: "chalkboard",
          visual: {
            type: "flow-diagram",
            title: "Adjectives & Degrees in the Story",
            items: [
              "Setting & Status: 'best booth', 'royal stables', 'long trunk'",
              "Condition & Mood: 'tired, hungry', 'sad', 'delighted', 'weak'",
              "Comparison Degrees: good/better/best · kind/kinder/kindest"
            ]
          },
          textbookBox: {
            ref: "Poorvi · Describing Words in Text (pp. 40–45)",
            text: "Notice how adjectives shift with the plot: lonely & sad -> playful & delighted -> sad & weak -> joyous & relieved."
          },
          beats: [
            beat(
              "Adjectives (describing words) give colour and emotion to Gajaraj and Buntee's story! Look at the opening setting: *royal* stables, *best* booth (superlative degree of *good -> better -> best*!), and a *kind* caretaker.",
              "Adjectives give colour and emotion to the story! Look at the opening: royal stables, best booth—the superlative of good—and a kind caretaker."
            ),
            beat(
              "Describing words also spotlight physical contrast between the *unlikely* friends: Gajaraj has a *long* trunk and huge size, whereas the stray dog arrives *tired* and *hungry*.",
              "Describing words also spotlight physical contrast: Gajaraj has a long trunk and huge size, while the stray dog arrives tired and hungry."
            ),
            beat(
              "Watch how feeling adjectives track the story's emotional arc: Gajaraj starts *sad*, turns *playful* and *delighted* with his friend, grows *sad* again during separation (while Buntee grows *weak*), and ends in a *joyous* swing with a *relieved* mahout!",
              "Watch how feeling adjectives track the emotional arc: Gajaraj starts sad, turns playful and delighted, grows sad during separation while Buntee grows weak, and ends joyous with a relieved mahout."
            ),
            beat(
              "When building character-sketch answers, always combine trait adjectives with degrees of comparison where natural—for instance, 'Gajaraj was **gentler** and **more generous** than expected, becoming Buntee's **closest** friend.'",
              "When writing character sketches, pair trait adjectives with degrees of comparison—saying Gajaraj was gentler and more generous than expected, becoming Buntee's closest friend."
            )
          ],
          cues: [
            { b: 0, text: "good / better / best booth" },
            { b: 1, text: "Contrast: long trunk vs tired stray" },
            { b: 2, text: "Mood arc: sad -> delighted -> joyous" },
            { b: 3, text: "Use degrees in character sketches" }
          ]
        },
        {
          id: "eng4-l2-s5",
          section: "2.5",
          sectionTitle: "Poem Link, Thank-You Note & Retelling",
          pill: "5. Listen, Speak & Write",
          kind: "chalkboard",
          visual: {
            type: "chalk-diagram",
            width: 720,
            height: 210,
            shapes: [
              { shape: "label", x: 360, y: 22, text: "NCERT Writing Plan: Celebrating a True Friend", color: "yellow", beat: 0 },
              { shape: "circle", cx: 360, cy: 108, r: 44, color: "yellow", beat: 0 },
              { shape: "label", x: 360, y: 104, text: "TRUE", color: "yellow", beat: 0 },
              { shape: "label", x: 360, y: 122, text: "FRIEND", color: "white", beat: 0 },
              { shape: "rect", x: 30, y: 46, w: 220, h: 52, color: "cyan", beat: 1 },
              { shape: "label", x: 140, y: 68, text: "1. Introduce Friend", color: "white", beat: 1 },
              { shape: "label", x: 140, y: 87, text: "Name & what makes bond special", color: "cyan", beat: 1 },
              { shape: "line", x1: 250, y1: 72, x2: 318, y2: 96, color: "cyan", beat: 1 },
              { shape: "rect", x: 30, y: 126, w: 220, h: 52, color: "green", beat: 1 },
              { shape: "label", x: 140, y: 148, text: "2. Vivid Adjectives", color: "white", beat: 1 },
              { shape: "label", x: 140, y: 167, text: "Kind, loyal, playful, caring", color: "green", beat: 1 },
              { shape: "line", x1: 250, y1: 152, x2: 318, y2: 120, color: "green", beat: 1 },
              { shape: "rect", x: 470, y: 46, w: 220, h: 52, color: "pink", beat: 2 },
              { shape: "label", x: 580, y: 68, text: "3. Shared Moment", color: "white", beat: 2 },
              { shape: "label", x: 580, y: 87, text: "Use past tense for a memory", color: "pink", beat: 2 },
              { shape: "line", x1: 470, y1: 72, x2: 402, y2: 96, color: "pink", beat: 2 },
              { shape: "rect", x: 470, y: 126, w: 220, h: 52, color: "yellow", beat: 2 },
              { shape: "label", x: 580, y: 148, text: "4. Thank-You Closing", color: "white", beat: 2 },
              { shape: "label", x: 580, y: 167, text: "Appreciate care & support", color: "yellow", beat: 2 },
              { shape: "line", x1: 470, y1: 152, x2: 402, y2: 120, color: "yellow", beat: 2 },
              { shape: "label", x: 360, y: 196, text: "Tip: Link your note to Gajaraj & Buntee—true friends stand by each other!", color: "white", beat: 3 }
            ]
          },
          textbookBox: {
            ref: "Poorvi · Unit 2 Writing & Speaking Tasks",
            text: "Write a warm note/paragraph to a friend drawing on 'The Unlikely Best Friends'—highlighting loyalty, shared joy, and gratitude."
          },
          beats: [
            beat(
              "Unit 2 ('Friendship') connects this story directly to writing and speaking about real-life friends. Start any 'My Best Friend' note by naming your friend and explaining what makes your bond special.",
              "Unit two connects this story directly to writing and speaking about real-life friends. Start any 'My Best Friend' note by naming your friend and what makes your bond special."
            ),
            beat(
              "Next, weave in vivid describing words—*kind, loyal, playful, understanding*—just as Gajaraj shared his food without being asked and stood faithfully by Buntee.",
              "Next, weave in vivid describing words like kind, loyal, playful, and understanding—just as Gajaraj shared his food without being asked and stood by Buntee."
            ),
            beat(
              "Include one short memory using accurate past tenses (*helped, shared, had forgotten*), mirroring how Buntee showed gratitude by licking the farmer's hand before running back.",
              "Include one short memory using accurate past tenses, mirroring how Buntee showed gratitude by licking the farmer's hand before running back."
            ),
            beat(
              "Close with a sincere thank-you sentence: 'Just like Gajaraj and Buntee, our friendship stays strong through both happy and tough days!'",
              "Close with a sincere thank-you sentence: 'Just like Gajaraj and Buntee, our friendship stays strong through both happy and tough days!'"
            )
          ],
          cues: [
            { b: 0, text: "1. Introduce friend & bond" },
            { b: 1, text: "2. Add vivid trait adjectives" },
            { b: 2, text: "3. Share 1 past-tense memory" },
            { b: 3, text: "4. Express gratitude at the end" }
          ]
        },
        {
          id: "eng4-l2-s6",
          section: "2.6",
          sectionTitle: "High-Scoring Answers & Common Traps",
          pill: "6. Exam Mastery",
          kind: "chalkboard",
          visual: {
            type: "compare-table",
            title: "Avoiding Class 6 Exam Traps",
            headers: ["Common Student Trap", "Exam-Winning Fix"],
            rows: [
              ["Only 2 friends at the end", "Name all 4: animals & masters"],
              ["Simple past for 'day before'", "Use Past Perfect: 'had tied'"],
              ["Calling mahout Gajaraj's friend", "Kind caretaker, not playmate"]
            ]
          },
          textbookBox: {
            ref: "CBSE Class 6 Exam Checklist",
            text: "Must-know details: Author = Subba Rao · Gajaraj (royal elephant) · Buntee (dog) · Mahout = caretaker · 4 friends at end · 3 past tenses."
          },
          beats: [
            beat(
              "Trap 1: When asked 'Who were friends at the end of the story?', students often write only 'Gajaraj and Buntee.' Remember to name ALL FOUR: **Gajaraj, Buntee, the mahout, and the farmer**!",
              "Trap one: When asked 'Who were friends at the end of the story?', students often write only Gajaraj and Buntee. Remember to name all four: Gajaraj, Buntee, the mahout, and the farmer!"
            ),
            beat(
              "Trap 2: Do not blur the mahout's early role. At the start, he was a **kind caretaker** (gave food and daily bath), NOT a friend—whereas by the end, he found a friend in the farmer!",
              "Trap two: Do not blur the mahout's early role. At the start, he was a kind caretaker who gave food and baths, not a friend—while at the end, he found a friend in the farmer!"
            ),
            beat(
              "Trap 3: In grammar fill-in-the-blanks, watch for time markers like *'the day before'*. When one past action happened earlier than another (*noticed* vs *tied the day before*), you MUST use Past Perfect (**had tied**), not Simple Past!",
              "Trap three: In grammar blanks, watch for clues like 'the day before'. When an action happened earlier than another past action, you must use Past Perfect—'had tied'—not Simple Past!"
            ),
            beat(
              "Finally, check two spellings that lose careless half-marks: **Gajaraj** (not *Gajraj*), **Buntee** (with *-ee*), and **mahout** (elephant trainer). Cite exact story actions like *pond splashes*, *trunk swing*, and *refusing food* for 100% scores!",
              "Finally, check three spellings: Gajaraj, Buntee with double-e, and mahout. Cite exact story actions like pond splashes, trunk swing, and refusing food for top marks!"
            )
          ],
          cues: [
            { b: 0, text: "Name all 4 friends at the end" },
            { b: 1, text: "Early mahout = caretaker, not friend" },
            { b: 2, text: "'day before' -> Past Perfect (had tied)" },
            { b: 3, text: "Spellings: Gajaraj, Buntee, mahout" }
          ]
        }
      ]
    }
  }
};
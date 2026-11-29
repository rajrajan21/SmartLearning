const cover = (slug: string) => `/topic-covers/${slug}.webp`;
const lab = (slug: string) => `/lab-covers/${slug}.webp`;
const photo = (slug: string) => `/pictures/${slug}.webp`;

const topics: [RegExp, string][] = [
  [/magnet/, photo("bar-magnet-filings")], [/water.cycle|evaporation|condensation|precipitation/, photo("water-cycle")],
  [/circuits?|ohm|conductors?|electric/, lab("ohms-law")], [/gravity|gravitation|pendulum/, lab("pendulum")],
  [/lenses|lens|refraction|reflection|ray.optic/, lab("convex-lens")], [/sound|pitch|vibration/, lab("sound")],
  [/day.and.night|eclipse|orbit|solar.system|planet/, photo("solar-system")], [/full.moon|lunar|phases.of.the.moon/, photo("full-moon")],
  [/\b(?:sun|stars?)\b/, photo("the-sun")], [/genes|genetic|inheritance|chromosome/, lab("mendelian-genetics")], [/mitosis|cell.division/, lab("mitosis")],
  [/heart|blood.flow|circulation|circulatory/, photo("human-heart")], [/digestion|digestive|nutrition/, photo("digestive-system")],
  [/breath|respiration|lungs/, lab("lungs")], [/cells|organelles|microscope/, lab("cell-explorer")],
  [/photosynth|chlorophyll/, lab("photosynthesis")], [/pollinat|flower|honey/, photo("honey-bee")], [/germinat|seed/, photo("seed-germination")],
  [/acid|alkali|neutralis|\bph\b/, lab("indicator")], [/molecul|matter|solid.*liquid|liquid.*gas/, lab("states-of-matter")],
  [/chemical.bonds?|ionic|covalent/, lab("bonding")], [/metals|elements|bohr|atom/, lab("atom")],
  [/food.web|ecosystem|predator|food.chain/, lab("food-web")], [/forest|mangrove|habitat/, photo("sundarbans-mangrove")],
  [/monsoon|weather|rainfall|climate/, photo("monsoon-clouds")], [/desert|arid/, photo("thar-desert")],
  [/indus|harapp|mohenjo/, photo("mohenjo-daro")], [/ashoka|maurya/, photo("ashoka-pillar")], [/chola|brihadeeswarar/, photo("brihadeeswarar")],
  [/parliament|constitution|democracy/, photo("parliament-india")],
  [/fractions?|decimal|ratio|percent/, lab("fraction-pizza")], [/angles?|protractor/, lab("angle-archer")],
  [/equation|algebra|variables/, lab("algebra-balance")], [/graphs?|coordinates?|slope/, lab("coordinate-rescue")], [/probability|chance/, lab("probability-spinner")],
  [/area|perimeter|shapes|geometr|symmetr|polygons?/, cover("geometry")], [/money|rupees|currency|coins?/, cover("money")],
  [/weights?|kilograms?|capacities|capacity|litres?|liters?|mass|measurement/, cover("litres-and-kilograms")],
  [/grammar|punctuation|nouns?|verbs?|adjective|sentence|writing|ilakkanam/, cover("writing")],
  [/poetry|poem|rhyme|rhythm|couplet|thirukkural/, cover("poetry")],
  [/earth|geograph|continent|maps|landform/, cover("geography")], [/history|empire|kingdom|king|ancient|civilisation|heritage/, cover("history")],
  [/computer|internet|technology|programming|scratch|keyboard/, cover("computing")],
];

export function topicCover(subject: string, chapter: string, topic: string, title: string): string {
  if (chapter === "toy-joy" && !topic) return lab("volume-nets");
  if (chapter === "fair-share" && !topic) return lab("fraction-pizza");
  if (chapter === "fun-with-shapes" && !topic) return cover("geometry");
  if (chapter === "time-goes-on" && !topic) return lab("pendulum");
  if (chapter === "filling-and-lifting") {
    if (/compare|compar/i.test(topic)) return cover("compare-weights");
    if (/estimat/i.test(topic)) return cover("estimate-weights");
    if (/litres|kilograms/i.test(topic)) return cover("litres-and-kilograms");
    return cover(chapter);
  }
  const normal = (value: string) => value.toLowerCase().replaceAll("-", " ");
  const concept = topics.find(([match]) => match.test(normal(topic + " " + title))) ??
    topics.find(([match]) => match.test(normal(chapter)));
  if (concept) return concept[1];
  if (subject === "maths") return cover("numbers");
  if (subject === "science" || subject === "evs") return photo("seed-germination");
  if (subject.includes("social")) return cover("geography");
  if (subject.includes("computer")) return cover("computing");
  return cover("stories");
}

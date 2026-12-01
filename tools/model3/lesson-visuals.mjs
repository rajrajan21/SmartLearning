const map = (title, ...items) => ({ kind: "concept-map", title, items });
const flow = (title, ...items) => ({ kind: "flow-diagram", title, items });

const magnets = {
  "l1-overview": map("Exploring Magnets", "Magnetic materials", "North and south poles", "Attract or repel", "Finding directions"),
  "l1-core-1": map("What magnets attract", "Iron, nickel, cobalt", "Wood: no attraction", "Plastic: no attraction", "Strongest at the poles"),
  "l1-core-2": map("Poles and the compass", "N and S attract", "N and N repel", "S and S repel", "Needle points N–S"),
  "l1-example": flow("Which item is magnetic?", "Bring magnet near", "Iron is attracted", "Wood is not"),
  "l2-example-2": flow("Like magnetic poles repel", "North faces north", "Like poles", "Magnets push apart"),
  "l2-reverse": map("Attraction or repulsion?", "Unlike poles attract", "Like poles repel", "Test with known pole"),
  "l2-recap": map("Magnets in daily life", "Fridge doors", "Speakers and toys", "Crane lifts iron", "Sort iron from waste"),
};
const fields = {
  "l1-overview": flow("Oersted’s observation", "Current in a wire", "Compass turns", "Magnetic field"),
  "l1-core-1": map("Magnetic field lines", "Outside: N to S", "Lines form loops", "Lines never cross", "Closer = stronger"),
  "l1-core-2": flow("Right-hand thumb rule", "Thumb follows current", "Curl the fingers", "Field goes that way"),
  "l1-example": flow("Oersted’s observation", "Switch on current", "Compass deflects", "A field is present"),
  "l2-example-2": flow("Why field lines don’t cross", "Choose one point", "Field has 1 direction", "Lines cannot cross"),
  "l2-reverse": map("Field due to a current", "Straight wire", "Circular field lines", "Reverse the current", "Field also reverses"),
  "l2-recap": map("Magnetic field of a coil", "Field near each turn", "Fields add together", "Stronger at centre", "More turns help"),
};
const electromagnets = {
  "l1-overview": flow("A lifting electromagnet", "Turn current on", "Iron nails lift", "Switch off: nails drop"),
  "l1-core-1": flow("Detecting a magnetic field", "Current in a wire", "Compass turns", "Current makes a field"),
  "l1-core-2": flow("Making an electromagnet", "Insulated wire coil", "Wind around iron", "Connect to a cell"),
  "l1-example": flow("The compass test", "Bring compass near", "Close the circuit", "Needle deflects"),
  "l2-example-2": map("Parts of an electromagnet", "Iron core", "Insulated coil", "Cell supplies current"),
  "l2-reverse": map("Effects of electric current", "Creates a field", "Can heat a wire", "Coil around iron", "Switch on or off"),
  "l2-recap": map("Making the magnet stronger", "More turns of wire", "Stronger current", "Use an iron core"),
};
const magnetism = {
  "l1-overview": map("Magnets and electromagnets", "Permanent magnets", "Magnetic fields", "Field from a current", "Electromagnets"),
  "l1-core-1": map("Magnetic poles and fields", "North and south poles", "Like poles repel", "Unlike poles attract", "Fields act at distance"),
  "l1-core-2": map("From current to magnetism", "Current in a wire", "Coil strengthens field", "Iron core helps", "Switch controls field"),
  "l1-example": flow("Using an electromagnet", "Close the switch", "Pick up iron", "Open switch to drop"),
  "l2-example-2": map("Compare the two magnets", "Permanent: no current", "Coil: needs current", "Switch the field off"),
  "l2-reverse": map("Predict the field", "Change the current", "Change the coil turns", "Observe the effect"),
  "l2-recap": map("Magnetism recap", "Magnetic poles", "Fields around wires", "Coils and iron cores"),
};
const magneticChapters = new Map([
  ["exploring-magnets", magnets],
  ["magnetic-effects-of-electric-current", fields],
  ["ch04-electricity-magnetic-and-heating-effects", electromagnets],
  ["magnetism-and-electromagnetism", magnetism],
]);

const questions = new Map([
  [magnets, [
    ["Which item will a magnet attract?", ["An iron paper clip", "A rubber band", "A wooden ruler"], 0, "Iron is magnetic. Rubber and wood are not attracted."],
    ["Two north poles face each other. What happens?", ["They attract", "They repel", "They lose their poles"], 1, "Like poles repel, so the magnets push apart."],
  ]],
  [fields, [
    ["What happens to a nearby compass when current starts flowing in a wire?", ["Its needle can turn", "Its needle loses both poles", "The wire stops carrying current"], 0, "Current produces a magnetic field that can deflect the compass needle."],
    ["What happens to the field if the current in a straight wire reverses?", ["It vanishes for good", "Its direction reverses", "Its direction stays the same"], 1, "The field direction follows the right-hand thumb rule and reverses when the current reverses."],
  ]],
  [electromagnets, [
    ["When can a simple electromagnet lift an iron nail?", ["While current flows in its coil", "Only when the coil is disconnected", "Only without an iron core"], 0, "The current through the coil creates a magnetic field."],
    ["With the same current, what usually makes the electromagnet stronger?", ["Use fewer coil turns", "Use more coil turns", "Open the switch"], 1, "More turns around the iron core strengthen the magnetic field."],
  ]],
  [magnetism, [
    ["Which pair of magnetic poles attracts?", ["North and north", "South and south", "North and south"], 2, "Unlike poles attract. Like poles repel."],
    ["How can you release iron from a lifting electromagnet?", ["Open the switch", "Increase the current", "Hold the switch closed"], 0, "Opening the switch stops the current and removes the lifting field."],
  ]],
]);

const circuitExamples = new Map([
  ["cbse-10-science-electricity", {
    "l1-core-1": map("Electric current", "Charge per second", "I = Q / t", "Unit: ampere", "Ammeter in series"),
    "l1-core-2": map("Potential difference", "Work per unit charge", "V = W / Q", "Unit: volt", "Voltmeter in parallel"),
    "l1-example": map("Unit of resistance", "Resistance: R", "Unit: ohm (Ω)", "V = I × R"),
    "l2-example-2": flow("Connect an ammeter", "Open the circuit", "Insert it in series", "Read the current"),
    "l2-reverse": map("Current and voltage", "Current: A", "Voltage: V", "Resistance: Ω", "V = I × R"),
    "l2-recap": map("Electrical resistance", "Opposes current", "Measured in ohms", "R = V / I"),
  }],
  ["cbse-7-science-electricity-circuits-and-their-components", {
    "l1-core-2": map("Conductors and insulators", "Copper conducts", "Iron conducts", "Plastic insulates", "Coatings protect"),
    "l2-example-2": flow("Testing a conductor", "Place item in gap", "Close the switch", "Glow: it conducts"),
    "l2-reverse": map("Electrical safety", "Keep hands dry", "Keep sockets clear", "Use cells in class", "Avoid the mains"),
    "l2-recap": map("Safe circuit work", "Use a low-voltage cell", "Keep water away", "Never use a socket"),
  }],
]);

export function correctLessonVisuals(lesson) {
  const visuals = lesson.subject === "science" ? magneticChapters.get(lesson.chapter) : undefined;
  const matched = visuals ?? circuitExamples.get(lesson.id);
  if (!matched) return lesson;
  for (const [level, steps] of Object.entries(lesson.levels)) {
    for (const step of steps) {
      if (matched[step.id] && step.visual?.kind !== "board-scene") step.visual = matched[step.id];
      if (!visuals || step.id !== `l${level}-lab` || !["circuit-builder", "concept-explorer", "magnet-prediction"].includes(step.labType)) continue;
      const [prompt, ...choices] = questions.get(visuals)[Number(level) - 1];
      const instruction = `Prediction check: ${prompt} Reveal the explanation after making your prediction.`;
      step.labType = "magnet-prediction";
      step.labTitle = prompt;
      step.labParams = { choiceA: choices[0][0], choiceB: choices[0][1], choiceC: choices[0][2], correct: choices[1], explanation: choices[2] };
      step.confirmPrompt = "Ready to continue after checking your prediction?";
      step.beats = [{ en: instruction, speakEn: instruction }];
      step.cues = step.cues.map(cue => ({ ...cue, type: [cue.type[0], "Prediction check", cue.type[2]] }));
    }
  }
  return lesson;
}

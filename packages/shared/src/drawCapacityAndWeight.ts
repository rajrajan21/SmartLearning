import type { BoardObject, ClassAction } from "./classroom.js";

type Example = "jug" | "two_jugs" | "space_left" | "check_bags" | "half_kg" | "litre";

export function drawCapacityAndWeight(example: Example, objects: BoardObject[], actions: ClassAction[], id: (prefix: string) => string) {
  function show(object: BoardObject, at = 0) {
    objects.push(object);
    actions.push({ do: "show", target: object.id, at, ms: 0 });
    return object.id;
  }
  const path = (d: string, stroke = "ink", fill?: string, at = 0) =>
    show({ kind: "path", id: id("measureDemo"), d, stroke, fill, width: 4 }, at);
  const label = (x: number, y: number, text: string, size = 29, at = 0) =>
    show({ kind: "text", id: id("measureCaption"), x, y, text, size, color: "ink", anchor: "middle" }, at);
  const hide = (target: string, at: number) => actions.push({ do: "hide", target, at, ms: 0 });

  if (example === "check_bags" || example === "half_kg") {
    const equal = example === "half_kg";
    label(450, 66, equal ? "Two half-kilogram packets" : "Which bag is heavier?", 38);
    path("M 370 386 H 530 L 450 247 Z", "accent", "#91ADCF");
    let previous: string[] = [];
    for (const [frame, slope] of (equal ? [0, 19, 0] : [0, 10, 24, 38]).entries()) {
      const at = frame * 0.22;
      for (const target of previous) hide(target, at);
      const left = 247 - slope, right = 247 + slope;
      previous = [path(`M 215 ${left} L 685 ${right} M 215 ${left} L 158 ${left+72} H 272 Z M 685 ${right} L 628 ${right+72} H 742 Z`, "ink", undefined, at)];
      if (!frame) continue;
      const bag = (x: number, y: number, size: number, fill: string) =>
        path(`M ${x-12} ${y-size} h 24 l ${size/3} ${size} h ${-24-2*size/3} Z`, "earth", fill, at);
      previous.push(bag(equal ? 187 : 215, left+69, 40, "#EDBE74"));
      if (equal && frame === 2) previous.push(bag(241, left+69, 40, "#EDBE74"));
      previous.push(bag(685, right+69, 58, "#9CC694"));
    }
    label(450, 450, equal ? "½ kg + ½ kg = 1 kg" : "The heavier bag lowers its pan", 35, 0.79);
    return;
  }

  const pair = example === "two_jugs", space = example === "space_left", litre = example === "litre";
  label(450, 62, pair ? "Four glasses for each jug" : space ? "Pour the small glass into the large glass" : litre ? "About four glasses make one litre" : "Guess, then pour and count", 36);
  const centers = pair ? [548, 743] : [656];
  for (const x of centers) {
    path(`M ${x-72} 177 L ${x-59} 358 H ${x+59} L ${x+72} 177`, "accent");
    if (!space) path(`M ${x+70} 206 C ${x+135} 201 ${x+129} 313 ${x+63} 313`, "accent");
  }
  const n = pair ? 8 : space ? 1 : 4;
  const cupSpacing = pair ? 46 : 75;
  const start = pair ? 58 : 112;
  const step = 0.63 / n;
  const liquid: (string | undefined)[] = [];
  for (let i = 0; i < n; i++) {
    const x = start + i*cupSpacing, at = 0.18 + i*step;
    const destination = pair && i >= 4 ? 1 : 0;
    const jug = centers[destination]!;
    path(`M ${x-19} 271 l 4 53 h 30 l 4 -53`, "accent");
    const water = path(`M ${x-17} 290 l 3 31 h 28 l 3 -31 Z`, "#267497", "#73CDED");
    hide(water, at+step/2);
    const tippingCup = path(`M ${jug-53} 99 l 25 -17 l 28 20 l -30 16 Z`, "accent", "#D6EEFA", at);
    const stream = show({ kind: "flow", id: id("waterStream"), x: jug, y: 97, len: 186, spread: 12, count: 12, size: 5, speed: 2.5, color: "#267497" }, at);
    hide(stream, at+step*0.95);
    hide(tippingCup, at+step*0.95);
    const previous = liquid[destination];
    if (previous) hide(previous, at+step*0.84);
    const level = space ? 272 : 353 - (i%4+1)*40;
    const halfWidth = 56 + (353-level)*0.074;
    liquid[destination] = path(`M ${jug-halfWidth} ${level} L ${jug-56} 353 H ${jug+56} L ${jug+halfWidth} ${level} Z`, "#267497", "#73CDED", at+step*0.84);
    if (!space) label(x, 356, String(i+1), 21, at+step*0.84);
  }
  label(450, 444, pair ? "4 + 4 = 8 glasses" : space ? "There is still room for more" : litre ? "About 1 litre" : "4 cups in this example", 33, 0.84);
}

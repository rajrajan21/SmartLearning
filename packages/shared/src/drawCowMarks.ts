import type { BoardObject, ClassAction } from "./classroom.js";

type Stage = "welcome" | "herd" | "leave" | "return" | "all" | "missing" | "found" | "match" | "groups";
const headings = {
  welcome: "What’s in a Name?",
  herd: "Deba and Deep look after cows",
  leave: "One mark for each cow that leaves",
  return: "Cross out one mark when a cow returns",
  all: "If every mark is crossed, every cow is home",
  missing: "Two marks are still open",
  found: "Deba and Deep find the two missing cows",
  match: "Match one cow to one mark",
  groups: "Groups make marks easier to count",
};

export function drawCowMarks(stage: Stage, objects: BoardObject[], actions: ClassAction[], id: (prefix: string) => string) {
  function add(object: BoardObject, at = 0, ms = 0) {
    objects.push(object);
    actions.push({ do: ms ? "draw" : "show", target: object.id, at, ms });
    return object.id;
  }
  function text(x: number, y: number, value: string, size: number, at = 0) {
    return add({ kind: "text", id: id("cowText"), x, y, text: value, size, anchor: "middle", color: "ink" }, at);
  }
  function line(x1: number, y1: number, x2: number, y2: number, stroke: string, at = 0, ms = 0) {
    add({ kind: "line", id: id("cowMark"), x1, y1, x2, y2, stroke, width: 6 }, at, ms);
  }
  function walk(from: number, to: number, y: number, start: number) {
    let previous: string | undefined;
    for (let frame = 0; frame < 15; frame++) {
      const at = start + frame * 0.012;
      if (previous) actions.push({ do: "hide", target: previous, at, ms: 0 });
      previous = text(from + (to - from) * frame / 14, y, "🐄", 50, at);
    }
  }

  text(450, 67, headings[stage], 34);
  if (stage === "welcome") {
    text(450, 260, "🐄", 92);
    text(450, 358, "Deba and Deep’s story", 28);
    return;
  }
  if (stage === "groups") {
    for (let i = 0; i < 4; i++) line(308 + i * 35, 180, 308 + i * 35, 276, "accent", 0.12 + i * 0.1, 220);
    line(292, 266, 434, 190, "warm", 0.56, 450);
    for (const x of [523, 558, 593]) line(x, 180, x, 276, "accent");
    text(450, 362, "A group of 5 and 3 more", 29);
    return;
  }
  line(300, 143, 300, 318, "earth");
  line(330, 143, 330, 318, "earth");
  line(278, 148, 350, 148, "earth");
  text(160, 124, "Home", 25);
  text(640, 124, "Outside the gate", 25);
  const home = (i: number) => 226 - i * 65;
  const field = (i: number) => 478 + i * 124;

  for (let i = 0; i < 3; i++) {
    const y = 225 + (i % 2) * 61;
    if (stage === "leave") walk(home(i), field(i), y, 0.1 + i * 0.21);
    else if (stage === "return" && i === 0) walk(field(i), home(i), y, 0.16);
    else if (stage === "found" && i > 0) walk(field(i), home(i), y, 0.22 + (i - 1) * 0.26);
    else {
      const inside = stage === "herd" || stage === "all" || ((stage === "missing" || stage === "found") && i === 0);
      if (stage !== "missing" || i === 0) text(inside ? home(i) : field(i), y, "🐄", 50);
    }
    if (stage === "herd") continue;
    const x = 390 + i * 70;
    line(x, 350, x, 405, "accent", stage === "leave" ? 0.23 + i * 0.21 : 0, stage === "leave" ? 210 : 0);
    const crossed = stage === "all" || stage === "found" || ((stage === "return" || stage === "missing") && i === 0);
    if (crossed) {
      const at = stage === "found" && i > 0 ? 0.38 + (i - 1) * 0.26 : stage === "return" ? 0.33 : 0;
      line(x - 15, 403, x + 15, 352, "warm", at, at ? 250 : 0);
    }
  }
}

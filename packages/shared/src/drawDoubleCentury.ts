import type { BoardObject, ClassAction } from "./classroom.js";

type Stage = "intro" | "centuries" | "old_marks" | "group_marks" | "pot" | "pot_42" | "pot_99" | "more" | "summary";
const titles = {
  intro: "Double Century",
  centuries: "From one hundred to two hundred",
  old_marks: "Counting with marks",
  group_marks: "Group marks to count faster",
  pot: "The talking pot game",
  pot_42: "The talking pot",
  pot_99: "The talking pot",
  more: "One more than 99",
  summary: "99 and one more makes 100",
};

export function drawDoubleCentury(stage: Stage, objects: BoardObject[], actions: ClassAction[], id: (prefix: string) => string) {
  function add(object: BoardObject, at = 0, ms = 0) {
    objects.push(object);
    actions.push({ do: ms ? "draw" : "show", target: object.id, at, ms });
  }
  function text(x: number, y: number, value: string, size: number, at = 0, color = "ink") {
    add({ kind: "text", id: id("centuryText"), x, y, text: value, size, anchor: "middle", color }, at);
  }
  function stroke(x1: number, y1: number, x2: number, y2: number, at = 0, ms = 0) {
    add({ kind: "line", id: id("centuryMark"), x1, y1, x2, y2, stroke: "accent", width: 6 }, at, ms);
  }
  function arrow(x1: number, x2: number, y: number, at: number) {
    add({ kind: "arrow", id: id("centuryArrow"), x1, y1: y, x2, y2: y, stroke: "good", width: 6 }, at, 330);
  }
  text(450, 67, titles[stage], 38);
  if (stage === "intro" || stage === "centuries") {
    text(248, 287, "100", 92, 0.14);
    arrow(347, 549, 260, 0.37);
    text(655, 287, "200", 92, 0.64);
    if (stage === "centuries") text(450, 401, "100 + 100 = 200", 36, 0.73);
    return;
  }
  if (stage === "old_marks" || stage === "group_marks") {
    if (stage === "old_marks") {
      add({ kind: "poly", id: id("oldStone"), points: [[209,184],[268,139],[686,144],[731,207],[703,323],[623,346],[250,332],[190,275]], fill: "#DFD0B9", stroke: "earth", width: 4 });
      for (let i = 0; i < 6; i++) stroke(302+i*61, 194+(i%2)*9, 307+i*61, 288, 0.12+i*0.11, 275);
      text(450, 410, "One mark for each thing counted", 27);
      return;
    }
    for (let g = 0; g < 2; g++) {
      const x = 250+g*252;
      for (let i = 0; i < 4; i++) stroke(x+i*39, 167, x+i*39, 275);
      stroke(x-14, 265, x+135, 175, 0.17+g*0.22, 480);
      text(x+59, 325, "5", 37, 0.35+g*0.22);
    }
    text(450, 422, "5 + 5 = 10", 36, 0.68);
    return;
  }
  if (stage === "more" || stage === "summary") {
    text(257, 268, "99", 105, 0.1);
    text(449, 259, "+ 1 =", 53, 0.31, "accent");
    text(647, 268, "100", 105, 0.58, "good");
    text(450, 393, "99 → 100", 38, 0.73);
    return;
  }

  add({ kind: "path", id: id("talkingPot"), d: "M 389 206 Q 410 225 390 256 Q 351 306 401 346 Q 450 372 499 346 Q 549 306 510 256 Q 490 225 511 206 Z", fill: "#CE9269", stroke: "earth", width: 5 });
  add({ kind: "path", id: id("potRim"), d: "M 389 206 C 391 188 509 188 511 206 C 509 223 391 223 389 206 Z", fill: "#765042", stroke: "earth", width: 4 });
  if (stage === "pot") {
    text(450, 414, "Say a number. The pot says the next one.", 30);
    return;
  }
  const [input, output] = stage === "pot_42" ? ["42", "43"] : ["99", "100"];
  text(218, 169, "You say", 27);
  text(683, 169, "The pot says", 27);
  text(218, 277, input, 75, 0.15);
  arrow(285, 359, 269, 0.24);
  arrow(550, 616, 269, 0.5);
  text(686, 278, output, 75, 0.63, "good");
}

import type { BoardObject, ClassAction } from "./classroom.js";

type Stage = "intro" | "sizes" | "tens" | "fives" | "line" | "back";
const examples = {
  intro: { caption: "Count in equal jumps", first: 0, last: 10, tick: 1, jump: 2 },
  sizes: { caption: "Choose a jump size and repeat it", first: 0, last: 10, tick: 1, jump: 0 },
  tens: { caption: "Count by 10 from 100 to 200", first: 100, last: 200, tick: 10, jump: 10 },
  fives: { caption: "Count by 5 from 100", first: 100, last: 130, tick: 5, jump: 5 },
  line: { caption: "Mark the jumps from 100 to 200", first: 100, last: 200, tick: 10, jump: 10 },
  back: { caption: "Count backwards to measure a slide", first: 14, last: 18, tick: 1, jump: -1 },
};

export function drawSkipCounting(stage: Stage, objects: BoardObject[], actions: ClassAction[], id: (prefix: string) => string) {
  function add(object: BoardObject, at = 0, ms = 0) {
    objects.push(object);
    actions.push({ do: ms ? "draw" : "show", target: object.id, at, ms });
  }
  function text(x: number, y: number, value: string, size: number, color = "ink", at = 0) {
    add({ kind: "text", id: id("jumpText"), x, y, text: value, size, anchor: "middle", color }, at);
  }
  const { caption, first, last, tick, jump } = examples[stage];
  text(450, 68, caption, 36);
  if (stage === "sizes") {
    [2, 5, 10].forEach((step, i) => {
      const at = 0.14+i*0.22;
      text(200+i*250, 226, `+${step}`, 70, "accent", at);
      text(200+i*250, 310, `Count by ${step}`, 30, "ink", at);
    });
    return;
  }
  const point = (n: number) => 74 + 752*(n-first)/(last-first);
  const y = 293;
  add({ kind: "line", id: id("numberLine"), x1: 74, x2: 826, y1: y, y2: y, stroke: "ink", width: 4 });
  for (let n = first; n <= last; n+=tick) {
    const x = point(n);
    add({ kind: "line", id: id("numberTick"), x1: x, x2: x, y1: y-8, y2: y+9, stroke: "ink", width: 3 });
    const at = stage === "tens" || stage === "fives" ? n === first ? 0 : 0.17 + (n-first-tick)/(last-first)*0.68 : 0;
    text(x, 341, String(n), 26, "ink", at);
  }
  const count = (last-first)/Math.abs(jump);
  const start = jump > 0 ? first : last;
  const colour = jump > 0 ? "accent" : "warm";
  for (let i = 0; i < count; i++) {
    const from = point(start+i*jump), to = point(start+(i+1)*jump);
    const centre = (from+to)/2, at = 0.1+0.69*i/count;
    const dx = Math.sign(to-from);
    add({ kind: "path", id: id("hopArc"), d: `M ${from} ${y-11} Q ${centre} 160 ${to} ${y-11}`, stroke: colour, width: 4 }, at, 230);
    add({ kind: "poly", id: id("hopTip"), points: [[to,y-11],[to-12*dx,y-30],[to-19*dx,y-18]], stroke: colour, fill: colour, width: 2 }, at+0.055);
    text(centre, 215, jump > 0 ? `+${jump}` : "−1", 19, colour, at+0.06);
  }
  if (stage === "back") text(450, 423, "Example: 18 to 14 is 4 steps back", 31, "ink", 0.83);
}

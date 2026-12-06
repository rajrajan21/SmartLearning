import type { BoardObject, ClassAction } from "./classroom.js";

type Stage = "estimate" | "objects" | "groups" | "hundred" | "places" | "145" | "sticks" | "bundles";
const titles = {
  estimate: "Estimate first",
  objects: "About how many objects are there?",
  groups: "Check by counting in groups of ten",
  hundred: "Ten tens make one hundred",
  places: "Hundreds, tens and ones",
  "145": "Build 145 with place value",
  sticks: "Build the same number with sticks",
  bundles: "Ten bundles make 100",
};

export function drawGroupsOfTen(stage: Stage, objects: BoardObject[], actions: ClassAction[], id: (prefix: string) => string) {
  function show(object: BoardObject, at = 0, ms = 0) {
    objects.push(object);
    actions.push({ do: ms ? "draw" : "show", target: object.id, at, ms });
  }
  function text(x: number, y: number, value: string, size = 27, at = 0) {
    show({ kind: "text", id: id("tensText"), x, y, text: value, size, anchor: "middle", color: "ink" }, at);
  }
  function box(x: number, y: number, w: number, h: number, color: string, at = 0, ms = 0) {
    show({ kind: "rect", id: id("tensBox"), x, y, w, h, rx: 6, stroke: color, width: 3 }, at, ms);
  }
  function bundle(x: number, y: number, at: number) {
    for (let i = 0; i < 10; i++) {
      const sx = x - 18 + i * 4;
      show({ kind: "line", id: id("stick"), x1: sx, y1: y-29, x2: sx, y2: y+29, stroke: "earth", width: 2 }, at);
    }
    box(x-22, y-5, 44, 10, "accent", at);
  }

  text(450, 63, titles[stage], 36);
  if (stage === "estimate") {
    text(450, 223, "Look at the collection", 48, 0.1);
    text(450, 327, "Make a close guess", 34, 0.52);
    return;
  }
  if (stage === "objects" || stage === "groups") {
    const symbols = ["🍊", "○", "🟠", "🍌"];
    const labels = ["Oranges", "Bangles", "Laddoos", "Bananas"];
    symbols.forEach((symbol, row) => {
      const y = 147 + row * 82;
      text(113, y+8, labels[row]!, 23);
      for (let column = 0; column < 10; column++) text(225 + column * 47, y+8, symbol, 28);
      if (stage === "groups") {
        const at = 0.11 + row * 0.18;
        box(199, y-31, 473, 52, "good", at, 320);
        text(742, y+8, String(10 * (row+1)), 30, at+0.06);
      }
    });
    return;
  }
  if (stage === "hundred" || stage === "bundles") {
    for (let i = 0; i < 10; i++) bundle(178 + (i%5)*136, 171 + Math.floor(i/5)*112, 0.1 + 0.055*i);
    text(450, 400, "10 groups of 10 = 100", 38, 0.72);
    return;
  }
  const columns = ["Hundreds", "Tens", "Ones"];
  const centres = [210, 450, 690];
  centres.forEach((x, i) => {
    box(x-103, 125, 206, 248, "soft");
    text(x, 167, columns[i]!, 28);
  });
  if (stage === "places") {
    ["100", "10", "1"].forEach((value, i) => text(centres[i]!, 275, value, 52, 0.18+i*0.2));
    return;
  }
  if (stage === "145") {
    ["1", "4", "5"].forEach((value, i) => text(centres[i]!, 280, value, 65, 0.15+i*0.18));
  } else {
    for (let i = 0; i < 10; i++) bundle(129 + (i%4)*52, 220+Math.floor(i/4)*59, 0.1);
    for (let i = 0; i < 4; i++) bundle(371+i*53, 254, 0.32+i*0.05);
    for (let i = 0; i < 5; i++) {
      const x = 637 + 26*i;
      show({ kind: "line", id: id("looseStick"), x1: x, y1: 222, x2: x, y2: 284, stroke: "earth", width: 4 }, 0.56+i*0.035);
    }
  }
  text(450, 436, "100 + 40 + 5 = 145", 36, 0.74);
}

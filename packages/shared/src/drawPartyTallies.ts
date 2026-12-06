import type { BoardObject, ClassAction } from "./classroom.js";

type Stage = "survey" | "tally" | "strokes" | "five" | "count" | "table" | "pictures" | "longest";
const votes = [{ item: "Laddoos", count: 8 }, { item: "Fruit", count: 5 }, { item: "Chips", count: 4 }];

export function drawPartyTallies(stage: Stage, objects: BoardObject[], actions: ClassAction[], id: (prefix: string) => string) {
  function add(object: BoardObject, at = 0, ms = 0) {
    objects.push(object);
    actions.push({ do: ms ? "draw" : "show", target: object.id, at, ms });
  }
  function text(x: number, y: number, value: string, size = 28) {
    add({ kind: "text", id: id("voteText"), x, y, text: value, size, anchor: "middle", color: "ink" });
  }
  function line(x1: number, y1: number, x2: number, y2: number, color: string, at = 0, ms = 0) {
    add({ kind: "line", id: id("tallyLine"), x1, y1, x2, y2, stroke: color, width: 5 }, at, ms);
  }
  const title = {
    survey: "What snack should we have at the party?",
    tally: "Record votes with tally marks",
    strokes: "One mark for each vote",
    five: "The fifth mark crosses the first four",
    count: "Count the group of five, then the extra marks",
    table: "Put the totals in a table",
    pictures: "Use the same totals in a picture graph",
    longest: "The longest row has the most votes",
  };
  text(450, 66, title[stage], 34);
  if (stage === "survey") {
    votes.forEach(({ item }, i) => text(210 + i * 240, 255, item, 38));
    return;
  }
  if (stage === "table" || stage === "pictures" || stage === "longest") {
    if (stage === "table") {
      text(273, 138, "Item");
      text(610, 138, "Number of votes");
      line(448, 110, 448, 414, "soft");
      line(140, 156, 760, 156, "soft");
    } else {
      text(510, 141, "●  =  one vote", 24);
    }
    votes.forEach(({ item, count }, i) => {
      const y = 218 + i * 75;
      text(273, y, item);
      if (stage === "table") {
        text(610, y, String(count));
        return;
      }
      for (let j = 0; j < count; j++) {
        add({ kind: "circle", id: id("vote"), cx: 404 + j * 40, cy: y - 8, r: 13, fill: stage === "longest" && i === 0 ? "good" : "accent", stroke: "ink", width: 2 },
          stage === "pictures" ? 0.12 + i * 0.19 + j * 0.025 : 0);
      }
    });
    return;
  }

  const count = stage === "tally" ? 1 : 4;
  for (let i = 0; i < count; i++) {
    const x = 299 + i * 43;
    line(x, 179, x, 308, "accent", stage === "strokes" ? 0.12 + i * 0.14 : 0, stage === "strokes" ? 320 : 0);
  }
  if (stage === "five" || stage === "count") {
    line(281, 292, 449, 195, "warm", stage === "five" ? 0.34 : 0, stage === "five" ? 520 : 0);
  }
  if (stage === "count") {
    for (let i = 0; i < 3; i++) {
      const x = 517 + i * 43;
      line(x, 179, x, 308, "accent", 0.24 + i * 0.11, 240);
    }
    text(450, 391, "5 + 3 = 8  (laddoo votes)", 34);
  }
}

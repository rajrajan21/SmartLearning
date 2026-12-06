import type { BoardObject, ClassAction } from "./classroom.js";

type Stage = "party" | "tools" | "door" | "choices" | "spans" | "compare" | "standard";

export function drawLengthComparison(stage: Stage, objects: BoardObject[], actions: ClassAction[], id: (prefix: string) => string) {
  function add(object: BoardObject, at = 0, ms = 0) {
    objects.push(object);
    actions.push({ do: ms ? "draw" : "show", target: object.id, at, ms });
  }
  function text(x: number, y: number, value: string, size = 26) {
    add({ kind: "text", id: id("measureText"), x, y, text: value, size, anchor: "middle", color: "ink" });
  }
  function line(x1: number, y1: number, x2: number, y2: number, stroke: string, width = 4, at = 0, ms = 0) {
    add({ kind: "line", id: id("measureLine"), x1, y1, x2, y2, stroke, width }, at, ms);
  }
  function box(x: number, y: number, w: number, h: number, fill: string) {
    add({ kind: "rect", id: id("measureBox"), x, y, w, h, fill, stroke: "ink", width: 3, rx: 6 });
  }

  if (stage === "party" || stage === "door") {
    text(450, 66, stage === "party" ? "Getting the classroom ready" : "Measure the height of the door", 34);
    box(350, 126, 186, 257, "#DCAC80");
    add({ kind: "circle", id: id("doorKnob"), cx: 512, cy: 260, r: 7, stroke: "ink", width: 2, fill: "sun" });
    if (stage === "door") {
      line(574, 126, 574, 383, "accent", 7, 0.2, 680);
      line(552, 126, 595, 126, "ink");
      line(552, 383, 595, 383, "ink");
      text(684, 265, "Paper string");
    } else {
      line(210, 126, 690, 126, "earth", 3);
      for (let i = 0; i < 7; i++) {
        const x = 218 + 68 * i;
        add({ kind: "poly", id: id("bunting"), points: [[x, 128], [x + 46, 128], [x + 23, 170]], fill: i % 2 ? "sun" : "#D77964", stroke: "earth", width: 2 });
      }
    }
    return;
  }

  if (stage === "tools" || stage === "choices") {
    text(450, 70, "Ways to measure length", 34);
    for (const [x, icon, caption] of [[180, "✋", "Hand span"], [450, "👣", "Footsteps"], [720, "📏", "Ruler"]] as const) {
      text(x, 265, icon, 72);
      text(x, 340, caption);
    }
    return;
  }

  const left = 224, length = 452;
  text(450, 66, stage === "standard" ? "Use a standard unit" : "The same table, different hand spans", 34);
  box(left, 116, length, 46, "#D4AE86");
  function spans(y: number, count: number, color: string, stagger: boolean) {
    for (let i = 0; i < count; i++) {
      const start = left + length * i / count;
      const end = left + length * (i + 1) / count;
      line(start + 4, y, end - 4, y, color, 8, stagger ? 0.12 + i * 0.115 : 0, stagger ? 220 : 0);
    }
  }
  if (stage === "standard") {
    box(left, 205, length, 56, "#F8D880");
    for (let i = 0; i <= 10; i++) {
      const x = left + length * i / 10;
      line(x, 205, x, 205 + (i % 5 ? 15 : 26), "ink", 2, 0.15 + i * 0.026);
    }
    text(450, 324, "Equal units work the same for everyone");
    text(450, 386, "Centimetres and metres");
    return;
  }
  spans(235, 4, "accent", stage === "spans");
  spans(353, 6, "good", stage === "spans");
  text(450, 281, stage === "compare" ? "Example: 4 larger hand spans" : "Larger hand spans");
  text(450, 399, stage === "compare" ? "Example: 6 smaller hand spans" : "Smaller hand spans");
}

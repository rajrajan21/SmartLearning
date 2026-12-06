import type { BoardObject, ClassAction } from "./classroom.js";
import type { z } from "zod";
import type { BoardAction } from "./lesson.js";

type Stage = Extract<z.infer<typeof BoardAction>, { op: "share_paratha" }>["stage"];

/** Project a semicircle turning about its vertical diameter. The signed width
 * passes through zero before the moving edge meets the stationary half. */
function halfOutline(width: number) {
  const x = 450, y = 248, radius = 118, kappa = 0.552285;
  const rim = Math.round(x + width), control = Math.round(x + width * kappa);
  const rise = Math.round(radius * kappa);
  return `M ${x} ${y-radius} C ${control} ${y-radius} ${rim} ${y-rise} ${rim} ${y} C ${rim} ${y+rise} ${control} ${y+radius} ${x} ${y+radius} Z`;
}

function toastedSpots(width: number) {
  return [[0.27, -67, 5], [0.65, -22, 7], [0.37, 41, 6], [0.17, 85, 4]].map(([offset, dy, r]) => {
    const x = Math.round(450 + width * offset!), y = 248 + dy!, rx = Math.round(width / 118 * r!);
    return `M ${x-rx} ${y} Q ${x} ${y-1.7*r!} ${x+rx} ${y} Q ${x} ${y+1.7*r!} ${x-rx} ${y} Z`;
  }).join(" ");
}
export function drawSharedParatha(stage: Stage, objects: BoardObject[], actions: ClassAction[], id: (prefix: string) => string) {
  const show = (object: BoardObject, at = 0) => {
    objects.push(object);
    actions.push({ do: "show", target: object.id, at, ms: 0 });
  };
  const circle = (cx: number, cy: number, r: number, fill: string, stroke: string, width: number) =>
    show({ kind: "circle", id: id("bread"), cx, cy, r, fill, stroke, width });
  circle(450, 248, 142, "#D9EBEA", "#479195", 4);
  circle(450, 248, 131, "#FFF8E8", "#A4C9C5", 2);
  if (stage === "fold" || stage === "matched") {
    show({ kind: "path", id: id("base"), d: halfOutline(118), fill: "#EAB96E", stroke: "#854C24", width: 3 });
    show({ kind: "path", id: id("spots"), d: toastedSpots(118), fill: "#B17A3F", stroke: "#B17A3F", width: 1 });
    const frames = stage === "fold" ? 32 : 0;
    let previous: string[] = [];
    for (let i = 0; i <= frames; i++) {
      const progress = frames ? i / frames : 1;
      const width = -118 * Math.cos(Math.PI * progress);
      const at = frames && i ? 0.28 + 0.51 * progress : 0;
      for (const target of previous) actions.push({ do: "hide", target, at, ms: 0 });
      previous = [id("fold"), id("spots")];
      show({ kind: "path", id: previous[0]!, d: halfOutline(width), fill: progress <= 0.5 ? "#EAB96E" : "#DAA45B", stroke: "#854C24", width: 3 }, at);
      show({ kind: "path", id: previous[1]!, d: toastedSpots(width), fill: "#B17A3F", stroke: "#B17A3F", width: 1 }, at);
    }
  } else {
    circle(450, 248, 118, "#EAB96E", "#854C24", 3);
    for (const [x, y, r] of [[392, 210, 5], [421, 275, 4], [507, 209, 6], [476, 313, 4]]) {
      circle(x!, y!, r!, "#BF8849", "#BF8849", 1);
    }
    if (stage !== "whole") {
      const x = stage === "unequal" ? 490 : 450;
      const halfHeight = Math.sqrt(118 ** 2 - (x - 450) ** 2);
      const cut = id("cut");
      objects.push({ kind: "line", id: cut, x1: x, y1: 248-halfHeight, x2: x, y2: 248+halfHeight, stroke: "#59351F", width: 4 });
      actions.push({ do: "draw", target: cut, at: 0.12, ms: 520 });
    }
  }
  const captions = { whole: "One paratha to share", equal: "Two equal shares", unequal: "Two unequal shares", fold: "Fold along the middle", matched: "The edges match" };
  show({ kind: "text", id: id("caption"), x: 450, y: 438, text: captions[stage], anchor: "middle", size: 32, color: "ink" });
}

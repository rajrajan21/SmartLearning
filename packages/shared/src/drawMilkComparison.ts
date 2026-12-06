import type { z } from "zod";
import type { BoardAction } from "./lesson.js";
import type { BoardObject, ClassAction } from "./classroom.js";

type Stage = Extract<z.infer<typeof BoardAction>, { op: "compare_milk" }>["stage"];
const GLASS = "#32808C";
const MILK = "#FFF5D5";
const MILK_EDGE = "#A28554";

export function drawMilkComparison(stage: Stage, objects: BoardObject[], actions: ClassAction[], id: (prefix: string) => string) {
  function show(object: BoardObject, at = 0) {
    objects.push(object);
    actions.push({ do: "show", target: object.id, at, ms: 0 });
    return object.id;
  }
  const path = (d: string, stroke: string, fill?: string, at = 0) =>
    show({ kind: "path", id: id("glass"), d, stroke, width: 4, ...(fill ? { fill } : {}) }, at);
  const label = (x: number, y: number, text: string, size: number) =>
    show({ kind: "text", id: id("milkLabel"), x, y, text, size, anchor: "middle", color: "ink" });

  const captions = {
    visit: "Milk at Ritu’s house",
    different: "Glasses of different shapes",
    wonder: "Who got the most milk?",
    compare: "Shape alone cannot tell us",
    pour: "Pour into matching glasses",
    method: "Compare using the same size of glass",
  };
  label(450, 76, captions[stage], 34);
  if (stage === "visit") {
    path("M 320 245 L 450 130 L 580 245 M 347 225 L 347 404 L 553 404 L 553 225", GLASS);
    path("M 426 404 L 426 310 L 474 310 L 474 404", GLASS);
    return;
  }
  if (stage === "different" || stage === "wonder" || stage === "compare") {
    path("M 233 234 L 247 365 L 319 365 L 331 234 Z", MILK_EDGE, MILK);
    path("M 224 155 L 246 371 L 321 371 L 341 155", GLASS);
    path("M 558 282 L 571 365 L 712 365 L 731 282 Z", MILK_EDGE, MILK);
    path("M 546 233 L 568 371 L 714 371 L 743 233", GLASS);
    label(283, 423, "Tall, narrow glass", 26);
    label(645, 423, "Short, wide glass", 26);
    return;
  }

  const left = "M 256 252 L 271 382 L 349 382 L 364 252";
  const right = "M 536 252 L 551 382 L 629 382 L 644 252";
  path(left, GLASS);
  path(right, GLASS);
  if (stage === "pour") {
    // One demonstration pour. The other glass is ready for the other sample.
    path("M 217 135 L 231 213 L 312 215 L 326 173 L 296 125", GLASS);
    const milk = path("M 229 177 L 236 207 L 310 209 L 324 181 Z", MILK_EDGE, MILK);
    const stream = show({ kind: "flow", id: id("pour"), x: 325, y: 176, len: 190, spread: 10, count: 13, size: 4, speed: 2, color: MILK_EDGE }, 0.15);
    let previous: string | undefined;
    for (let i = 1; i <= 16; i++) {
      const at = 0.24 + i * 0.035;
      const y = 377 - i * 4;
      const x = Math.round(271 - (382 - y) * 15 / 130) + 4;
      if (previous) actions.push({ do: "hide", target: previous, at, ms: 0 });
      previous = path(`M ${x} ${y} L 275 377 L 345 377 L ${620-x} ${y} Z`, MILK_EDGE, MILK, at);
    }
    actions.push({ do: "hide", target: milk, at: 0.72, ms: 150 });
    actions.push({ do: "hide", target: stream, at: 0.8, ms: 100 });
  }
  if (stage === "method") {
    path("M 263 316 L 284 316 M 543 316 L 564 316", GLASS);
  }
  label(450, 435, "Same-sized glasses", 26);
}

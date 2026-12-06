import type { BoardObject, ClassAction } from "./classroom.js";

/** The same quantity is represented by two wide or four narrow glasses.
 * All glass interiors have the same height and the wide kind has twice the filled interior width. */
export function drawJuiceChallenge(stage: "intro" | "large" | "two" | "four", objects: BoardObject[], actions: ClassAction[], id: (prefix: string) => string) {
  function show(object: BoardObject, at = 0) {
    objects.push(object);
    actions.push({ do: "show", target: object.id, at, ms: 0 });
    return object.id;
  }
  function text(y: number, label: string, size: number) {
    show({ kind: "text", id: id("juiceText"), x: 450, y, text: label, size, anchor: "middle", color: "ink" });
  }
  function glass(x: number, y: number, width: number, start: number) {
    const bottom = y + 88;
    show({ kind: "path", id: id("juiceCup"), d: `M ${x} ${y} L ${x} ${bottom} L ${x+width} ${bottom} L ${x+width} ${y}`, stroke: "ink", width: 3 });
    let previous: string | undefined;
    const frames = start ? 7 : 1;
    for (let i = 1; i <= frames; i++) {
      const at = start ? start + (i-1) * 0.019 : 0;
      const height = 70 * i / frames;
      if (previous) actions.push({ do: "hide", target: previous, at, ms: 0 });
      previous = show({ kind: "rect", id: id("juice"), x: x+2, y: bottom-height-2, w: width-4, h: height, fill: "#F8A13D", stroke: "#A45117", width: 1 }, at);
    }
  }
  const captions = { intro: "Filling and Lifting", large: "Chintu’s juice challenge", two: "Fewer large glasses", four: "The same juice in more small glasses" };
  text(65, captions[stage], 38);
  if (stage === "intro" || stage === "large") {
    glass(370, 178, 160, stage === "large" ? 0.28 : 0);
    text(344, stage === "large" ? "A large glass" : "How much can a glass hold?", 28);
    return;
  }
  for (let i = 0; i < 2; i++) glass(290 + i * 180, 112, 140, stage === "two" ? 0.18 + i * 0.27 : 0);
  text(235, "2 large glasses", 27);
  if (stage === "four") {
    for (let i = 0; i < 4; i++) glass(263 + i * 101, 290, 72, 0.22 + i * 0.15);
    text(426, "4 small glasses", 27);
  }
}

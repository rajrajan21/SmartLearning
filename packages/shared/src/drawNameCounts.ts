import type { BoardObject, ClassAction } from "./classroom.js";

const names = ["Asha", "Amit", "Meena", "Om"];
const headings = ["The name activity", "List some names", "Count the letters in each name", "Compare name lengths", "Find the first letter", "Group names by first letter", "Which first letter is used most?", "Count the names in that group", "Which names end with the same letter?", "Which letters did not start a name?"] as const;

export function drawNameCounts(stage: number, objects: BoardObject[], actions: ClassAction[], id: (prefix: string) => string) {
  function text(x: number, y: number, value: string, color = "ink", at = 0, size = 32) {
    const target = id("nameText");
    objects.push({ kind: "text", id: target, x, y, text: value, anchor: "middle", color, size });
    actions.push({ do: "show", target, at, ms: 0 });
  }
  text(450, 68, headings[stage]!, "ink", 0, 36);
  if (stage === 0) {
    text(450, 252, "Read a name · Count its letters", "accent");
    return;
  }
  if (stage === 9) {
    text(450, 211, "First letters in our list: A, M, O", "accent");
    text(450, 290, "B, C, D and many others are absent", "ink", 0.24);
    return;
  }
  if (stage === 8) {
    names.forEach((name, i) => text(230 + i * 146, 230, name, name.endsWith("a") ? "good" : "ink"));
    text(450, 345, "Asha and Meena both end in a", "good", 0.3);
    return;
  }
  if (stage >= 5) {
    const groups = ["A", "M", "O"].map(letter => ({ letter, names: names.filter(name => name.startsWith(letter)) }));
    groups.forEach(({ letter, names: items }, i) => {
      const x = 205 + i * 240;
      const color = stage >= 6 && i === 0 ? "good" : "ink";
      text(x, 170, letter, color, 0, 50);
      items.forEach((name, j) => text(x, 255 + j * 46, name, color, stage === 5 ? 0.15 + i * 0.17 + j * 0.1 : 0));
      text(x, 385, items.length === 1 ? "1 name" : "2 names", color, stage === 5 ? 0.6 + i * 0.08 : 0.2);
    });
    return;
  }
  names.forEach((name, row) => {
    const y = 155 + row * 77;
    if (stage === 1) {
      text(450, y, name, "ink", 0.12 + row * 0.16);
      return;
    }
    Array.from(name).forEach((letter, i) => {
      const at = stage === 2 ? 0.08 + row * 0.15 + i * 0.024 : 0;
      const color = stage === 4 && i === 0 ? "accent" : "ink";
      text(298 + i * 52, y, letter, color, at, stage === 4 && i === 0 ? 46 : 36);
    });
    if (stage === 2 || stage === 3) {
      text(610, y, `${name.length} letters`, stage === 3 && row === 2 ? "good" : "ink", stage === 2 ? 0.2 + row * 0.15 : 0);
    }
    if (stage === 3 && row === 2) text(755, y, "✓ Longest", "good", 0.26, 24);
    if (stage === 3 && row === 3) text(755, y, "× Shortest", "warm", 0.52, 24);
  });
}

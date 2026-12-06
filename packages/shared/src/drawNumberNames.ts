import type { BoardObject, ClassAction } from "./classroom.js";

type Stage = "intro" | "pair" | "build43" | "count43" | "build17" | "count17" | "try" | "show56" | "count56";

export function drawNumberNames(stage: Stage, objects: BoardObject[], actions: ClassAction[], id: (prefix: string) => string) {
  function show(object: BoardObject, at = 0) {
    objects.push(object);
    actions.push({ do: "show", target: object.id, at, ms: 0 });
  }
  function text(x: number, y: number, value: string, size = 32, color = "ink", at = 0) {
    show({ kind: "text", id: id("numberNameText"), x, y, text: value, size, anchor: "middle", color }, at);
  }
  function card(x: number, word: string, at: number) {
    show({ kind: "rect", id: id("wordCard"), x: x-105, y: 239, w: 210, h: 82, rx: 12, fill: "#D9EBEA", stroke: "good", width: 3 }, at);
    text(x, 290, word, 34, "#153F3A", at);
  }
  function countLetters(words: string[], total?: number) {
    const letters = words.join("");
    const width = 52 * letters.length + (words.length > 1 ? 22 : 0);
    let x = 450 - width / 2 + 26;
    let index = 0;
    words.forEach((word, wordIndex) => {
      if (wordIndex) x += 22;
      for (const letter of word) {
        const at = 0.12 + index * 0.047;
        text(x, 278, letter, 36, wordIndex ? "good" : "accent", at);
        if (total !== undefined) text(x, 321, String(index + 1), 19, "ink", at);
        x += 52;
        index++;
      }
    });
    if (total !== undefined) text(450, 407, `${total} letters · space skipped`, 30, "ink", 0.7);
  }

  if (stage === "intro" || stage === "pair") {
    text(450, 75, "Numbers have names", 38);
    text(270, 216, "43", 75, "accent");
    text(630, 216, "17", 75, "good", stage === "pair" ? 0.35 : 0);
    if (stage === "pair") {
      text(270, 310, "Forty Three", 35, "ink", 0.16);
      text(630, 310, "Seventeen", 35, "ink", 0.45);
    }
    return;
  }
  if (stage === "try") {
    text(450, 75, "Try your roll number", 40);
    text(450, 214, "Choose the number cards", 34);
    text(450, 329, "Count the letters in the name", 34, "accent", 0.48);
    return;
  }
  const number = stage === "build43" || stage === "count43" ? "43" : stage === "build17" || stage === "count17" ? "17" : "56";
  text(450, 143, number, 83, "accent");
  if (stage === "build43") {
    card(315, "Forty", 0.18);
    card(585, "Three", 0.45);
  } else if (stage === "build17") {
    card(450, "Seventeen", 0.26);
  } else if (stage === "count43") {
    countLetters(["Forty", "Three"], 10);
  } else if (stage === "count17") {
    countLetters(["Seventeen"]);
  } else if (stage === "count56") {
    countLetters(["Fifty", "Six"], 8);
  }
}

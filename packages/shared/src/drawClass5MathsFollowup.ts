import type { evsDrawing } from "./drawEvsNature.js";

type Board = ReturnType<typeof evsDrawing>;

export const class5MathsFollowupScenes = [
  "number_machine", "fact_family", "fact_equations", "seven_groups", "five_groups",
  "equal_groups", "digit_count", "travel_intro", "travel_scale", "travel_walk",
  "travel_land", "travel_water_air", "travel_space",
] as const;

const blue = "#B8DFF0", gold = "#F6D18B", green = "#ADD39C";

export function drawClass5MathsFollowup(scene: typeof class5MathsFollowupScenes[number], d: Board) {
  const {text, rect, circle, path} = d;
  if (scene === "number_machine") {
    text(450, 68, "The multiplication box game", 35);
    rect(377, 158, 146, 180, blue, "accent", .14);
    text(450, 256, "×", 65, .22, "#243043");
    for (const [index, n] of [28, 36, 48, 72].entries()) {
      const y = 155 + index * 61, at = .3 + index * .13;
      path(`M 540 244 Q 569 ${y} 635 ${y} l -12 -8 m 12 8 l -12 8`, "good", undefined, at, 230, 4);
      text(704, y + 8, String(n), 28, at + .055);
    }
    return;
  }
  if (scene === "fact_family" || scene === "fact_equations") {
    text(450, 65, "One multiplication fact gives two division facts", 32);
    const equations = scene === "fact_equations" ? ["5 × 7 = 35", "35 ÷ 7 = 5", "35 ÷ 5 = 7"] : ["groups × size = total", "total ÷ size = groups", "total ÷ groups = size"];
    for (const [i, equation] of equations.entries()) {
      const x = 160 + i * 290, at = .18 + i * .23;
      rect(x - 129, 188, 258, 102, i === 0 ? gold : blue, "earth", at);
      text(x, 249, equation, i === 0 ? 25 : 23, at + .1, "#243043");
    }
    return;
  }
  if (scene === "seven_groups" || scene === "five_groups" || scene === "equal_groups") {
    const groups = scene === "seven_groups" ? 7 : scene === "five_groups" ? 5 : 4;
    const size = groups === 7 ? 5 : groups === 5 ? 7 : 3;
    text(450, 70, groups === 4 ? "Equal groups have the same number of items" : `${groups} groups of ${size}`, 34);
    const columns = groups === 7 ? 4 : groups === 5 ? 3 : 4;
    for (let i = 0; i < groups; i++) {
      const x = 450 - (columns - 1) * 95 + (i % columns) * 190;
      const y = 190 + Math.floor(i / columns) * 117;
      const at = .17 + i * .085;
      rect(x - 78, y - 39, 156, 85, "#FAF2DC", "earth", at);
      for (let j = 0; j < size; j++) {
        circle(x - 55 + (j % 4) * 35, y - 11 + Math.floor(j / 4) * 26, 8, gold, "earth", at + .05 + j * .008);
      }
    }
    text(450, 448, groups === 4 ? "Example: 3 items in each of 4 groups" : `35 ÷ ${groups} = ${size}`, 28, .84);
    return;
  }
  if (scene === "digit_count") {
    text(450, 68, "Compare the number of digits first", 35);
    for (const [row, digits] of ["987", "1024"].entries()) {
      const y = 175 + row * 130;
      for (const [i, digit] of [...digits].entries()) {
        const x = 263 + i * 69, at = .17 + row * .25 + i * .075;
        rect(x - 30, y - 39, 59, 64, row ? blue : gold, "earth", at);
        text(x, y + 5, digit, 30, at + .06, "#243043");
      }
      text(620, y + 5, `${digits.length} digits`, 29, .42 + row * .25);
    }
    text(450, 440, "1,024 > 987", 34, .83);
    return;
  }
  const travel = {
    travel_intro: ["We the Travellers", [["On foot", "walk"], ["Bicycle", "bike"], ["Train", "train"]]],
    travel_scale: ["Compare travel distances in one hour", [["Start", "clock"], ["After 1 hour", "clock"]]],
    travel_walk: ["In one hour on foot", [["3–5 km", "walk"]]],
    travel_land: ["In one hour on land", [["Bicycle · 12–20 km", "bike"], ["Motorbike · 40–60 km", "motorbike"], ["Train · 40–160 km", "train"]]],
    travel_water_air: ["In one hour on water or in the air", [["Ship · 25–45 km", "ship"], ["Aeroplane · 750–920 km", "plane"]]],
    travel_space: ["In one hour in space", [["At least 28,000 km", "rocket"]]],
  } as const;
  const [title, rows] = travel[scene];
  text(450, 64, title, 35);
  for (const [i, [label, type]] of rows.entries()) {
    const y = 176 + i * 114;
    const at = .17 + i * .16;
    path(`M 145 ${y + 28} H 748 l -14 -9 m 14 9 l -14 9`, "earth", undefined, at, 530, 4);
    if (type === "walk") {
      circle(215, y - 35, 9, gold, "earth", at + .07);
      path(`M 215 ${y - 24} l -5 23 -15 19 m 15 -19 l 23 15 m -20 -28 l 24 2`, "good", undefined, at + .09, 420, 6);
    } else if (type === "bike" || type === "motorbike") {
      circle(194, y + 11, 16, blue, "accent", at + .07);
      circle(252, y + 11, 16, blue, "accent", at + .09);
      path(`M 194 ${y + 11} l 22 -31 15 31 h -37 m 37 0 l 15 -37 6 37 m -10 -37 h 14 m -44 6 h 14`, "good", undefined, at + .11, 340, type === "bike" ? 4 : 7);
    } else if (type === "train") {
      rect(175, y - 29, 98, 45, blue, "accent", at + .08);
      for (const x of [193, 252]) circle(x, y + 16, 8, gold, "earth", at + .13);
    } else if (type === "ship") {
      path(`M 176 ${y + 4} h 95 l -20 20 h -55 z m 25 -8 v -26 h 41 v 26`, "accent", blue, at + .09, 350, 4);
    } else if (type === "plane" || type === "rocket") {
      const dShape = type === "plane" ? "l 36 4 -11 -19 h 11 l 18 21 28 8 -2 6 -26 -3 -22 16 h -9 l 11 -18 -31 -4 z" : "l 31 -12 q 25 -9 59 13 -30 19 -59 11 z";
      path(`M 178 ${y - 12} ${dShape}`, "accent", blue, at + .08, 330, 4);
    } else {
      circle(220, y - 5, 24, gold, "earth", at + .05);
      path(`M 220 ${y - 20} v 15 l 9 5`, "accent", undefined, at + .14, 310, 3);
    }
    text(524, y + 9, label, 27, at + .16);
  }
}

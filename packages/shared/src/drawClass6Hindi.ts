import type { evsDrawing } from "./drawEvsNature.js";

type Board = ReturnType<typeof evsDrawing>;
export const class6HindiScenes = ["rain", "knot", "lamps", "seed"] as const;
type Scene = typeof class6HindiScenes[number];

const sky = "#DCF0F7";
const soil = "#D4A182";
const leaf = "#ABD196";
const glow = "#F9D483";

export function drawClass6Hindi(scene: Scene, d: Board) {
  const { circle, hide, path, rect, text } = d;
  switch (scene) {
    case "rain": {
      text(450, 55, "पहली बूँद और मिट्टी की सोंधी सुगंध", 34);
      rect(110, 104, 680, 282, sky, "accent", .14);
      path("M 110 312 H 790 V 386 H 110 Z", "earth", soil, .23, 640, 4);
      path("M 189 314 L 209 332 L 194 348 M 209 332 L 237 330 M 625 314 L 650 336 L 633 362 M 650 336 L 680 338", "earth", undefined, .31, 520, 5);
      for (let i = 0; i < 9; i++) {
        const at = .34 + i * .04;
        const y = 156 + i * 17;
        const drop = path(`M 450 ${y-18} Q 420 ${y+14} 450 ${y+19} Q 480 ${y+14} 450 ${y-18} Z`, "accent", "#92CDE9", at, 0, 4);
        hide(drop, at + .04);
      }
      path("M 414 315 Q 450 295 486 315 M 426 318 Q 450 333 474 318", "accent", undefined, .71, 340, 4);
      path("M 425 301 Q 390 287 423 256 T 413 213 M 473 301 Q 514 281 477 252 T 487 211", "earth", undefined, .74, 520, 4);
      text(450, 444, "सूखी मिट्टी पर पानी पड़ते ही सुगंध उठती है।", 27, .84);
      break;
    }
    case "knot": {
      text(450, 55, "रहिमन धागा प्रेम का, मत तोड़ो चटकाय", 34);
      const whole = path("M 155 225 Q 285 125 450 219 Q 582 300 740 205", "accent", undefined, .16, 540, 12);
      hide(whole, .40);
      const left = path("M 155 225 Q 285 125 405 206", "accent", undefined, .40, 0, 12);
      const right = path("M 500 237 Q 630 293 740 205", "earth", undefined, .40, 0, 12);
      hide(left, .64);
      hide(right, .64);
      path("M 155 225 Q 285 125 458 236 Q 503 251 479 204 Q 460 177 438 205", "accent", undefined, .64, 470, 12);
      path("M 740 205 Q 587 297 444 218 Q 414 198 443 187 Q 468 181 478 214", "earth", undefined, .64, 470, 12);
      text(450, 341, "टूटा धागा जुड़ जाए, तो भी गाँठ रह जाती है।", 27, .82);
      break;
    }
    case "lamps": {
      text(450, 55, "एक दीप से अनेक दीप जलते हैं", 35);
      path("M 107 323 H 793", "earth", undefined, .18, 530, 4);
      for (let i = 0; i < 5; i++) {
        const x = 175 + i * 138;
        const at = .33 + i * .105;
        path(`M ${x-51} 262 H ${x+51} Q ${x+35} 322 ${x} 320 Q ${x-40} 322 ${x-51} 262 Z`, "earth", soil, .24, 490, 4);
        path(`M ${x} 263 l 4 -18`, "earth", undefined, .28, 250, 4);
        circle(x, 230, 35, "#FFF1BD", "earth", at);
        path(`M ${x} 251 Q ${x-29} 238 ${x+4} 208 Q ${x+27} 240 ${x} 251 Z`, "earth", glow, at, 300, 4);
      }
      text(450, 433, "एक जलता दीप अपने पास के दीप को उजाला देता है।", 26, .87);
      break;
    }
    case "seed": {
      text(450, 55, "बीज से अंकुर", 35);
      rect(123, 116, 654, 288, sky, "accent", .14);
      path("M 123 264 H 777 V 404 H 123 Z", "earth", soil, .21, 540, 4);
      circle(450, 292, 15, glow, "earth", .30);
      path("M 450 304 Q 419 338 449 385 M 435 337 L 405 352 M 440 353 L 471 360", "earth", undefined, .43, 670, 6);
      path("M 450 280 Q 424 236 454 176", "good", undefined, .56, 710, 7);
      path("M 453 197 Q 409 187 390 155 Q 437 148 453 197 Z M 449 222 Q 470 184 515 181 Q 509 223 449 222 Z", "good", leaf, .70, 650, 5);
      text(450, 447, "नमी, हवा और गरमी मिलने पर जड़ नीचे और अंकुर ऊपर बढ़ता है।", 25, .87);
      break;
    }
  }
}

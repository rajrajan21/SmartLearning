import type { evsDrawing } from "./drawEvsNature.js";

type Board = ReturnType<typeof evsDrawing>;
export const class6TamilScenes = ["sparrows", "migration", "barter", "balance"] as const;
type Scene = typeof class6TamilScenes[number];

const sky = "#DCEFF7";
const grass = "#B5D39A";
const wheat = "#F5D38B";
const salt = "#FDF4E1";

function flock(d: Board, fly: (index: number) => [number, number], twigs: boolean) {
  let previous: string[] = [];
  for (let i = 0; i < 12; i++) {
    const at = .32 + i * .047;
    for (const item of previous) d.hide(item, at);
    const [x,y] = fly(i);
    const wing = i % 2 ? 24 : 8;
    previous = [];
    for (const [dx,dy] of [[0,0],[-45,27],[-87,3]] as const) {
      const a = x+dx;
      const b = y+dy;
      previous.push(d.path(`M ${a-16} ${b+8} Q ${a-7} ${b-wing} ${a+1} ${b+2} Q ${a+10} ${b-wing-3} ${a+19} ${b+1} Q ${a+9} ${b+14} ${a-16} ${b+8} Z`, "earth", wheat, at, 0, 3));
      if (twigs) previous.push(d.path(`M ${a+15} ${b+6} l 19 -7 m -12 5 l 4 7`, "earth", undefined, at, 0, 3));
    }
  }
}

export function drawClass6Tamil(scene: Scene, d: Board) {
  const { circle, hide, path, rect, text } = d;
  switch (scene) {
    case "sparrows":
      text(450, 55, "கிளைகளைத் தேடும் குருவிகள்", 35);
      rect(104, 111, 692, 287, sky, "accent", .14);
      path("M 105 354 Q 329 321 520 356 Q 674 338 795 364 V 398 H 105 Z", "good", grass, .20, 640, 5);
      path("M 598 363 L 614 319 L 636 315 L 652 323 L 673 313 L 677 361 Q 644 381 598 363 Z", "earth", "#CCA082", .26, 630, 5);
      flock(d, i => [242+i*40, 257-i*9+(i>8?(i-8)*22:0)], true);
      text(450, 450, "கூடு கட்டக் குச்சிகளோடு திரும்பிய குருவிகளுக்குக் கிளைகள் இல்லை.", 23, .86);
      break;
    case "migration":
      text(450, 54, "வலசை போதல் — பறவைகளின் இடப்பெயர்ச்சி", 32);
      rect(104, 113, 692, 284, sky, "accent", .14);
      path("M 105 396 V 225 L 173 209 L 213 238 L 292 285 L 270 317 L 236 321 L 223 366 L 264 396 Z M 668 396 L 670 341 L 636 320 L 644 295 L 702 285 L 727 242 L 796 214 V 396 Z", "good", grass, .21, 680, 5);
      path("M 318 336 q 30 -12 60 0 m 57 35 q 30 -12 60 0 m 52 -54 q 30 -12 60 0", "accent", undefined, .24, 520, 3);
      flock(d, i => [252+i*42, 269-i*11], false);
      text(450, 451, "உணவு, இருப்பிடம், தட்பவெப்பநிலை, இனப்பெருக்கம்", 25, .86);
      break;
    case "balance": {
      text(450, 57, "சமன்செய்து சீர்தூக்கும் கோல்போல்", 32);
      text(450, 99, "கோடாமை சான்றோர்க்கு அணி", 30, .13);
      path("M 450 210 V 382 M 373 382 H 527","earth",undefined,.22,580,8);
      let prior: string | undefined;
      for (const [i, tilt] of [0,0,5,14,20,17,12,6,2,0].entries()) {
        const at = .34 + i * .055;
        if (prior) hide(prior,at);
        prior = path(`M 235 ${223-tilt} L 665 ${223+tilt} M 235 ${224-tilt} l -47 95 h 94 z M 665 ${224+tilt} l -47 95 h 94 z`,"earth",wheat,at,0,5);
      }
      text(450, 449, "நடுநிலைமை — தராசைப் போலச் சமமாக நிற்பது.", 25, .88);
      break;
    }
    case "barter": {
      text(450, 55, "பண்டமாற்று — நெல்லுக்கு உப்பு", 35);
      rect(121, 115, 270, 247, salt, "earth", .16);
      rect(509, 115, 270, 247, salt, "earth", .16);
      text(256, 165, "முதல் நபர்", 28, .23, "#283E56");
      text(644, 165, "இரண்டாம் நபர்", 28, .23, "#283E56");
      let previous: string[] = [];
      for (let i=0;i<11;i++) {
        const at=.30+i*.049;
        const offset=i*39;
        for (const id of previous) hide(id,at);
        previous = [];
        for (const [dx,dy] of [[-20,4],[0,12],[17,2],[6,-8],[-10,-9]] as const) {
          previous.push(circle(248+offset+dx,220+dy,6,wheat,"earth",at));
        }
        const x=638-offset;
        previous.push(path(`M ${x-27} 301 Q ${x-16} 289 ${x-10} 279 Q ${x} 270 ${x+10} 283 L ${x+29} 301 Z`,"ink","#FFFFFF",at,0,4));
      }
      text(450, 411, "விற்பவர் — வணிகர் · வாங்குபவர் — நுகர்வோர்", 25, .84);
      text(450, 452, "பின்னர் நாணயங்கள் பயன்பாட்டிற்கு வந்தன.", 24, .89);
      break;
    }
  }
}

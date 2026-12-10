import type { evsDrawing } from "./drawEvsNature.js";
export const class8EnglishScenes=["kindness","root_bridge","moss"] as const;
type Scene=typeof class8EnglishScenes[number];

export function drawClass8English(scene:Scene,d:ReturnType<typeof evsDrawing>){
  const {path,text,rect,circle,hide}=d;
  const sky="#CDE5F1",green="#AFCF99",gold="#ECCA87",paper="#F9ECD4";
  switch(scene){
    case "kindness":{
      text(450,57,"One boy stops to help her cross",35);
      rect(107,111,686,293,sky,"accent",.15);
      path("M 111 225 H 789 V 350 H 111 Z","earth","#A3AAAF",.24,530,4);
      for(let i=0;i<5;i++)rect(348+i*47,224,24,126,paper,"earth",.25);
      let previous:string[]=[];
      for(let i=0;i<14;i++){
        const at=.30+i*.039,y=179+i*13,stride=11*Math.sin(i*1.2);
        previous.forEach(id=>hide(id,at));
        previous=[circle(431,y-41,13,paper,"earth",at),circle(472,y-37,10,gold,"earth",at)];
        previous.push(path(`M 431 ${y-29} V ${y} l ${-13+stride} 22 M 431 ${y} l ${14-stride} 20 M 472 ${y-26} V ${y} l ${12+stride} 19 M 472 ${y} l ${-14-stride} 22 M 431 ${y-18} L 450 ${y-10} L 472 ${y-17}`,"ink",undefined,at,0,5));
      }
      text(450,449,"He takes her hand and walks with her to the other side.",26,.87);
      break;
    }
    case "root_bridge":
      text(450,57,"Living roots grow into a bridge in Meghalaya",34);
      rect(103,107,694,291,sky,"accent",.13);
      path("M 105 390 V 274 L 310 248 L 354 303 L 324 398 H 105 Z M 795 398 H 589 L 544 309 L 592 248 L 795 270 Z","good",green,.20,620,5);
      path("M 341 376 Q 450 343 587 374 L 591 398 H 322 Z","accent","#8ECBEB",.28);
      path("M 291 250 V 135 M 292 169 Q 245 117 203 164 M 292 169 Q 329 121 368 158 M 612 254 V 145 M 612 182 Q 663 138 692 176","earth",undefined,.24,760,12);
      for(let i=0;i<5;i++){
        const y=256+i*10;
        path(`M 294 ${y} Q 399 ${y+70} 451 ${y+43} Q 510 ${y+20} 613 ${y-2}`,"earth",undefined,.37+i*.071,740,5);
      }
      path("M 324 282 L 381 309 L 428 318 L 490 310 L 559 286 L 592 269","good",undefined,.71,590,6);
      text(450,449,"As the roots grow, people guide them and weave them together.",25,.87);
      break;
    case "moss":{
      text(450,58,"Through the glass, moss becomes a tiny forest",34);
      path("M 110 334 Q 222 292 333 338 Q 506 308 786 352 V 402 H 110 Z","good",green,.17);
      for(let i=0;i<9;i++)path(`M ${242+i*16} 329 l -7 -16 m 7 16 l 8 -20`,"good",undefined,.25,260,3);
      circle(569,229,127,sky,"accent",.38);
      path("M 660 319 L 760 403","earth",undefined,.44,630,14);
      for(let i=0;i<6;i++){
        const x=483+i*34,y=[206,234,182,223,187,223][i]!;
        path(`M ${x} 311 Q ${x+12} 271 ${x} ${y}`,"good",undefined,.51+i*.035,430,5);
        circle(x,y,12,i%2?gold:"#D89ABD","earth",.59+i*.035);
      }
      text(450,455,"Magnification makes the small details look much larger.",25,.87);
      break;
    }
  }
}

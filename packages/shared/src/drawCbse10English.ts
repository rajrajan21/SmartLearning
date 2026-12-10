import type { evsDrawing } from "./drawEvsNature.js";
export const cbse10EnglishScenes=["hail","harbour","flight","fog"] as const;
type Scene=typeof cbse10EnglishScenes[number];
type Board=ReturnType<typeof evsDrawing>;
const sky="#D9EEF7",blue="#88CBEA",green="#A9CF91",gold="#EFCB87",cream="#F8EDDC";

function move(d:Board,n:number,draw:(i:number,at:number)=>string[]){
  let before:string[]=[];
  for(let i=0;i<n;i++){
    const at=.29+i*.52/(n-1);
    before.forEach(id=>d.hide(id,at));
    before=draw(i,at);
  }
}
export function drawCbse10English(scene:Scene,d:Board){
  const {text,rect,path,circle}=d;
  switch(scene){
    case "hail":
      text(450,58,"Rain becomes hail over Lencho’s field",34);
      rect(108,111,684,288,sky,"accent",.14);
      path("M 109 332 Q 370 300 790 327 V 398 H 109 Z","good",green,.18);
      path("M 331 195 Q 301 178 356 166 Q 369 143 412 151 Q 429 123 474 146 Q 517 134 551 168 Q 587 172 568 193 Z","accent","#9AAFC4",.25);
      move(d,12,(i,at)=>Array.from({length:8},(_,j)=>{
        const x=232+j*53-(i%5)*8,y=197+(i%5)*26+(j%3)*19;
        return i<5?path(`M ${x} ${y} l -11 32`,"accent",undefined,at,0,4):circle(x,y,9,cream,"accent",at);
      }));
      for(let i=0;i<8;i++){
        const x=215+i*68,at=.74+i*.014;
        path(`M ${x} 362 l 14 -16 l 28 5 m -26 -2 l 13 -22`,"earth",undefined,at,380,5);
      }
      text(450,449,"The hail flattens the ripe crop instead of watering it.",26,.88);
      break;
    case "harbour":
      text(450,58,"The ball bounces into the harbour",34);
      rect(112,110,675,289,sky,"accent",.14);
      path("M 112 312 H 465 V 396 H 112 Z","earth","#D1B49F",.19);
      path("M 465 335 H 787 V 397 H 465 Z","accent",blue,.23);
      move(d,16,(i,at)=>{
        const x=197+i*28,y=i<=10?302-65*Math.abs(Math.sin(i*Math.PI/5)):302+(i-10)*12;
        return i<15?[circle(x,y,13,gold,"earth",at)]:[];
      });
      path("M 554 340 Q 612 313 669 340 M 574 365 Q 621 387 668 363","accent",undefined,.82,370,5);
      text(450,451,"It disappears into water the boy cannot reach.",27,.86);
      break;
    case "flight":
      text(450,58,"The young seagull discovers it can fly",34);
      rect(105,109,689,290,sky,"accent",.13);
      path("M 106 210 H 289 L 262 396 H 106 Z","earth","#C59D83",.20);
      path("M 263 359 Q 498 325 793 355 V 397 H 258 Z","accent",blue,.23);
      move(d,17,(i,at)=>{
        const x=251+i*29,y=196+75*Math.sin(i*Math.PI/16)-i*2;
        const wing=i<3?8:i%2?49:25;
        return [path(`M ${x-37} ${y+8} Q ${x-21} ${y-wing} ${x} ${y+1} Q ${x+24} ${y-wing} ${x+40} ${y+6} Q ${x+18} ${y+28} ${x-37} ${y+8} Z`,"accent",cream,at,0,5)];
      });
      text(450,445,"After the dive, the seagull’s wings catch the air.",26,.86);
      break;
    case "fog":
      text(450,57,"The fog settles over the harbour and city",34);
      rect(107,111,687,285,sky,"accent",.15);
      for(let i=0;i<6;i++)rect(171+i*95,236-(i%3)*34,61,101+(i%3)*34,"#9EAABB","ink",.23+i*.025);
      path("M 109 336 H 793 V 396 H 109 Z","accent",blue,.25);
      path("M 280 352 H 403 L 374 376 H 300 Z M 316 351 V 328 H 357 V 351","earth",cream,.32,650,5);
      move(d,15,(i,at)=>{
        const x=138+i*19;
        return [path(`M ${x} 252 Q ${x-28} 233 ${x+43} 224 Q ${x+26} 207 ${x+113} 208 Q ${x+162} 187 ${x+217} 210 Q ${x+260} 190 ${x+292} 212 Q ${x+343} 217 ${x+362} 244 Q ${x+327} 277 ${x+277} 272 H ${x+50} Q ${x+4} 271 ${x} 252 Z`,"accent","#C5D5E5",at,0,3)];
      });
      text(450,445,"The poet imagines it pausing quietly like a cat.",27,.86);
      break;
  }
}

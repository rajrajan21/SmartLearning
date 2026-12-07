import type { evsDrawing } from "./drawEvsNature.js";
type Board=ReturnType<typeof evsDrawing>;
export const class9TamilScenes=[
  "barrage","word_parts","library","sculpture","coconut","chariot","fan","butterfly","suitcase",
] as const;
type Scene=typeof class9TamilScenes[number];
const blue="#D8ECF2",water="#90CBE2",earth="#BA9170",soil="#AD7E63",leaf="#AED096",gold="#F2CC7E",cream="#FAEDD4",pink="#D69E90",ink="#233649";
function frames(d:Board,n:number,f:(i:number,at:number)=>string[]){
 let last:string[]=[];
 for(let i=0;i<n;i++){
  const at=.23+.55*i/(n-1);
  last.forEach(item=>d.hide(item,at));
  last=f(i,at);
 }
}
function arrow(d:Board,x1:number,y1:number,x2:number,y2:number,at:number,stroke="accent"){
 d.add({kind:"arrow",id:d.id("evsTamilArrow"),x1,y1,x2,y2,stroke,width:5},at,630);
}
export function drawClass9Tamil(scene:Scene,d:Board){
 const {path,circle,rect,text}=d;
 switch(scene){
  case "barrage":
   text(450,60,"காவிரியின் குறுக்கே கல்லணை",36);
   rect(85,115,731,282,blue,"accent",.14);
   path("M 361 117 Q 279 198 328 256 Q 440 337 465 395 H 724 Q 673 286 649 228 Q 615 166 678 117 Z","accent",water,.24,760);
   for(let i=0;i<10;i++){
    const x=334+i*32,y=254-i*.89;
    rect(x,y,30,25,i%2?earth:cream,"earth",.31+i*.046);
   }
   arrow(d,494,151,492,218,.60);
   arrow(d,554,300,598,356,.68);
   text(450,451,"குறுக்கே அமைந்த கல் அணை",28,.85);
   return;
  case "word_parts":{
   text(450,59,"பகுபதத்தின் பொருள் தரும் உறுப்புகள்",35);
   const words=[["வேலன்",["வேல்","அன்"]],["செய்தான்",["செய்","த்","ஆன்"]]] as const;
   for(const [row,[whole,parts]] of words.entries()){
    const y=143+row*130,at=.18+row*.26;
    rect(110,y,199,79,blue,"accent",at);
    text(208,y+53,whole,37,at+.06,ink);
    arrow(d,327,y+40,411,y+40,at+.11,"earth");
    for(const [i,part] of parts.entries()){
     const x=438+i*110;
     rect(x,y+4,90,72,cream,"earth",at+.15+i*.034);
     text(x+45,y+51,part,29,at+.20+i*.034,ink);
    }
   }
   text(450,449,"பெயர்ப் பகுபதமும் வினைப் பகுபதமும்",28,.84);
   return;
  }
  case "library":
   text(450,60,"வீட்டில் ஒரு சிறிய நூலகம்",36);
   path("M 150 388 V 125 H 751 V 388 M 152 242 H 749 M 151 382 H 750","earth",undefined,.14,850,10);
   for(let i=0;i<14;i++){
    const x=212+(i%7)*76, row=i<7?0:1, h=60+i%4*15;
    rect(x,240+row*139-h,48,h,[blue,leaf,pink,cream][i%4]!,"earth",.26+i*.035);
    path(`M ${x+11} ${218+row*139-h+42} h 24`,"earth",undefined,.31+i*.035,410,4);
   }
   text(450,447,"நாம் படிக்கும் நூல்கள் வீட்டின் செல்வம்.",28,.84);
   return;
  case "sculpture":
   text(450,60,"முழு உருவமும் புடைப்புச் சிற்பமும்",35);
   rect(493,133,283,248,cream,"earth",.19);
   path("M 177 348 H 368 M 222 345 V 274 Q 220 250 250 231 Q 203 205 241 169 Q 275 140 310 165 Q 354 201 308 235 Q 337 250 340 277 V 345 Z","earth",soil,.26,730,6);
   path("M 543 358 V 270 Q 538 233 578 228 V 199 Q 578 166 609 153 Q 635 145 656 167 Q 682 182 668 209 L 670 229 Q 713 242 713 277 V 358 Z","earth",gold,.48,850,6);
   text(273,437,"தனித்து நிற்கும் உருவம்",25,.72);
   text(639,437,"பின்புலத்துடன் இணைந்த உருவம்",24,.84);
   return;
  case "coconut":
   text(450,60,"தென்னையிலிருந்து விழும் தேங்காய்",35);
   rect(82,111,736,287,blue,"accent",.13);
   path("M 85 354 Q 409 311 814 348 V 396 H 85 Z","good",leaf,.21,640);
   path("M 371 363 Q 402 242 452 143 M 453 144 Q 350 94 296 158 M 452 145 Q 501 84 602 140 M 452 144 Q 517 134 558 199","earth",undefined,.26,830,7);
   circle(454,163,14,soil,"earth",.34);
   frames(d,10,(i,at)=>[circle(487+i*8,173+i*19,15,soil,"earth",at)]);
   text(450,451,"நாட்டின் வளத்தைக் காட்டும் ஓர் இயற்கைக் காட்சி",27,.84);
   return;
  case "chariot":
   text(450,60,"ஒரு தேரைத் தாங்கும் இரண்டு சக்கரங்கள்",34);
   path("M 160 370 H 744 M 321 274 L 374 197 H 541 L 610 274 Z M 390 199 V 151 H 534 V 199 M 366 148 H 554","earth",gold,.20,760,5);
   for(const [i,x] of [356,574].entries()){
    circle(x,318,52,earth,"earth",.37+i*.12);
    path(`M ${x-43} 318 H ${x+43} M ${x} 275 V 361`,"earth",undefined,.42+i*.12,610,5);
   }
   text(273,448,"நல்லாட்சி",29,.67);
   text(626,448,"நேர்மையான குடிமக்கள்",27,.81);
   return;
  case "fan":
   text(450,60,"பனை ஓலை விசிறியின் தென்றல்",35);
   rect(95,126,708,262,blue,"accent",.14);
   frames(d,10,(i,at)=>{
    const x=294+i%5*20,y=212+(i%5)*8;
    return [
       path(`M ${x} ${y} q -48 -32 -20 -65 q 61 -56 115 -4 q 19 48 -80 69 z M ${x} ${y} l -18 79`,"earth",gold,at,0,5),
       path(`M ${x+138} ${y-29} q 61 -32 114 0 M ${x+177} ${y+15} q 71 -36 132 0`,"accent",undefined,at,0,4),
    ];
   });
   text(450,449,"அப்பாவின் அன்பை நினைவூட்டும் விசிறி",26,.85);
   return;
  case "butterfly":
   text(450,60,"கூட்டுப்புழுவிலிருந்து வண்ணத்துப்பூச்சி",34);
   path("M 172 136 Q 382 121 609 138 M 303 137 V 178","earth",undefined,.15,670,6);
   const chrysalis=path("M 302 172 Q 248 225 300 288 Q 351 224 302 172 Z","good",leaf,.23,730);
   d.hide(chrysalis,.53);
   for(let i=0;i<6;i++){
    const x=305+i*71,y=251-i*12,at=.52+i*.05;
    const w=i%2?48:30;
    const body=path(`M ${x} ${y-18} v 38 M ${x} ${y} q ${-w} -57 ${-w} 1 q 2 38 ${w} 2 q ${w} -63 ${w} -6 q -4 44 ${-w} 3 z`,"earth",pink,at,0,4);
    if(i!==5)d.hide(body,at+.05);
   }
   text(450,449,"மாற்றத்துக்கு நேரமும் பொறுமையும் தேவை.",27,.85);
   return;
  case "suitcase":
   text(450,60,"புகலிடத்தின் இரண்டு நினைவுகள்",35);
   rect(193,150,255,216,earth,"earth",.15);
   path("M 268 151 V 118 H 367 V 151 M 202 186 H 438","earth",undefined,.21,650,6);
   rect(250,214,173,107,blue,"accent",.37);
   text(336,257,"ராபின்சன்",22,.44,ink);
   text(336,287,"குரூசோ",22,.48,ink);
   path("M 486 217 L 522 202 Q 545 223 565 202 L 600 217 L 622 246 L 594 261 L 587 324 H 495 L 492 261 L 463 246 Z","earth",cream,.62,830,4);
   text(450,445,"எடுத்துச் சென்ற புத்தகமும் முகாமில் கிடைத்த சட்டையும்",28,.85);
   return;
 }
}

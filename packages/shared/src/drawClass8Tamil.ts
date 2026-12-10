import type { evsDrawing } from "./drawEvsNature.js";
export const class8TamilScenes=["stream","tree","pottery"] as const;
type Scene=typeof class8TamilScenes[number];

export function drawClass8Tamil(scene:Scene,d:ReturnType<typeof evsDrawing>){
  const {path,text,rect,circle,hide}=d;
  const sky="#DBEEF6",green="#B4D199",blue="#8BC7E9",clay="#DCAB8E",gold="#ECC984";
  switch(scene){
    case "stream":{
      text(450,58,"கற்களைத் தாண்டி ஓடும் ஓடை",35);
      rect(103,112,694,285,green,"good",.16);
      path("M 115 319 Q 253 236 342 278 Q 449 316 518 236 Q 604 157 786 188 L 787 238 Q 614 209 555 284 Q 468 377 347 332 Q 244 292 115 371 Z","accent",blue,.25,790,5);
      for(const [i,[x,y]]of ([[247,283],[328,296],[420,316],[548,256],[669,208]] as const).entries())circle(x,y,10,clay,"earth",.39+i*.057);
      let previous:string[]=[];
      for(const [i,[x,y]] of ([[713,205],[660,204],[609,217],[568,241],[522,277],[481,313],[435,324],[383,322],[336,304],[284,292],[227,299],[176,317]] as const).entries()){
        const at=.38+i*.039;
        previous.forEach(id=>hide(id,at));
        previous=[path(`M ${x-16} ${y} Q ${x-3} ${y-10} ${x+15} ${y} M ${x-10} ${y+13} h 23`,"ink",undefined,at,0,3)];
      }
      text(450,447,"கற்களின் மீது ஓடும் நீர் பாடுவது போல் ஒலிக்கிறது.",27,.87);
      break;
    }
    case "tree":{
      text(450,58,"பட்டமரத்தை அசைக்கும் காற்று",34);
      rect(107,112,686,285,sky,"accent",.15);
      path("M 108 362 Q 420 332 792 362 V 397 H 108 Z","good",green,.20);
      path("M 374 365 Q 410 297 412 162 M 408 258 L 348 198 L 292 177 M 416 230 L 498 183 L 558 165 M 486 188 L 508 136","earth",undefined,.28,780,8);
      let last:string[]=[];
      for(let i=0;i<12;i++){
        const at=.34+i*.044;
        last.forEach(id=>hide(id,at));
        const x=432+i*21,y=239+i*9;
        last=[path(`M ${x} ${y} q 22 -27 35 -11 q -9 29 -35 11 z M ${x-79} ${y+19} q 22 -26 35 -10 q -9 26 -35 10 z`,"earth",gold,at,0,4)];
      }
      text(450,447,"இலைகள் உதிர்ந்ததும் பசுமை மறைந்தது.",27,.86);
      break;
    }
    case "pottery":{
      text(450,57,"திருவையில் களிமண்ணுக்குப் பானை வடிவம்",34);
      path("M 316 353 C 315 318 585 318 584 353 C 585 380 315 380 316 353 Z","earth",gold,.20,650,5);
      path("M 450 375 V 398 M 395 398 H 505","earth",undefined,.26,440,8);
      let prior:string|undefined;
      for(let i=0;i<15;i++){
        const at=.31+i*.037,w=38+i*4,top=303-i*9;
        if(prior)hide(prior,at);
        prior=path(`M ${450-w*.57} 345 Q ${450-w-18} 324 ${450-w*.45} ${top+34} L ${450-w*.60} ${top} H ${450+w*.60} L ${450+w*.45} ${top+34} Q ${450+w+18} 324 ${450+w*.57} 345 Z`,"earth",clay,at,0,5);
      }
      text(450,448,"குயவர் வடிவமைத்த பானையைப் பின்னர் சுடுகிறார்.",27,.86);
      break;
    }
  }
}

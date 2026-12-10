import type { evsDrawing } from "./drawEvsNature.js";
export const class8HindiScenes=["nest","date_palm"] as const;
type Scene=typeof class8HindiScenes[number];

export function drawClass8Hindi(scene:Scene,d:ReturnType<typeof evsDrawing>){
  const {circle,rect,path,text,hide}=d;
  if(scene==="nest"){
    text(450,59,"दो गौरैयाँ पंखे के कटोरे पर घोंसला बनाती हैं",33);
    rect(103,111,694,282,"#F8EDDA","earth",.14);
    path("M 106 131 H 794 M 454 131 V 244","earth",undefined,.21,590,8);
    path("M 426 173 H 483 L 472 201 H 436 Z M 431 255 H 473 M 431 255 L 291 267 M 472 255 L 625 267","earth","#B6C7CE",.27,780,6);
    let previous:string[]=[];
    for(let i=0;i<11;i++){
      const at=.32+i*.043,x=195+i*22,y=301-i*12;
      previous.forEach(id=>hide(id,at));
      previous=[];
      for(const [dx,dy] of ([[0,0],[93,32]] as const)){
        const a=x+dx,b=y+dy,wing=i%2?28:20;
        previous.push(path(`M ${a-31} ${b+2} Q ${a-21} ${b-wing} ${a} ${b-5} Q ${a+15} ${b-24} ${a+32} ${b-6} Q ${a+12} ${b+17} ${a-31} ${b+2} Z M ${a+25} ${b-5} l 26 4`,"earth","#F0CF8D",at,0,4));
      }
    }
    path("M 426 162 Q 452 143 486 160 L 478 174 H 432 Z M 429 165 L 482 158","earth","#C69272",.79,370,4);
    text(450,447,"दोनों गौरैयाँ तिनके लाकर घोंसला बनाती हैं।",27,.88);
  }else{
    text(450,59,"खजूर ऊँचा है, पर छाया कम है",35);
    rect(106,111,688,285,"#F9EDCF","earth",.14);
    path("M 110 352 H 789 M 405 351 Q 425 251 435 183","earth",undefined,.23,730,10);
    for(let i=0;i<6;i++){
      const x=296+i*57,y=205+(i%3)*16;
      path(`M 435 183 Q ${x} 139 ${x} ${y}`,"good",undefined,.32+i*.055,380,7);
    }
    for(let i=0;i<5;i++)circle(425+i*7,198+(i%2)*9,5,"#E0A67A","earth",.57+i*.035);
    path("M 390 350 H 458","good",undefined,.74,400,9);
    circle(554,288,15,"#F0CA89","earth",.70);
    path("M 554 306 V 334 L 537 350 M 554 334 l 16 17 M 554 314 l -23 10","ink",undefined,.74,460,5);
    text(450,449,"फल बहुत ऊपर हैं और राहगीर को छाया नहीं मिलती।",26,.87);
  }
}

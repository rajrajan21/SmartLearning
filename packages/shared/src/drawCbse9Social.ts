import type { evsDrawing } from "./drawEvsNature.js";
export const cbse9SocialScenes=["market","ocean_floor"] as const;
type Scene=typeof cbse9SocialScenes[number];

export function drawCbse9Social(scene:Scene,d:ReturnType<typeof evsDrawing>){
  const {text,path,rect,circle}=d;
  const blue="#B8DEEE",earth="#D7AE91",gold="#EFCE86";
  if(scene==="market"){
    text(450,58,"Market equilibrium is where demand and supply meet",32);
    path("M 204 130 V 374 H 746 M 195 144 L 204 130 L 213 144 M 731 365 L 746 374 L 731 383","ink",undefined,.18,620,5);
    text(139,159,"Price",27,.26);
    text(708,411,"Quantity",25,.26);
    path("M 246 162 L 682 340","accent",undefined,.35,800,6);
    text(693,321,"Demand",24,.50);
    path("M 246 340 L 682 162","good",undefined,.53,820,6);
    text(699,156,"Supply",24,.65);
    circle(464,251,9,gold,"earth",.72);
    path("M 465 263 V 372 M 214 251 H 453","earth",undefined,.73,480,3);
    text(450,454,"At that price, buyers and sellers agree on the same quantity.",25,.87);
  }else{
    text(450,59,"The ocean floor has shallow areas, slopes and trenches",31);
    rect(98,112,711,290,blue,"accent",.14);
    path("M 98 145 H 179 L 203 214 H 310 L 371 314 H 572 L 623 372 L 648 314 H 809 V 403 H 98 Z","earth",earth,.24,860,5);
    for(const [x,y,x2,y2,label] of ([[239,186,254,213,"Shelf"],[355,207,338,260,"Slope"],[482,257,485,313,"Deep-sea plain"],[695,272,633,336,"Trench"]] as const)){
      const at=.54+(x-239)*.00054;
      text(x,y,label,21,at,"#253B4E");
      path(`M ${x} ${y+9} L ${x2} ${y2}`,"ink",undefined,at+.04,380,3);
    }
  }
}

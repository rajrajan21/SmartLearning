import type { evsDrawing } from "./drawEvsNature.js";
export const cbse10MathsScenes=["segment","sector","dice_grid"] as const;
type Scene=typeof cbse10MathsScenes[number];

export function drawCbse10Maths(scene:Scene,d:ReturnType<typeof evsDrawing>){
  const {text,path,circle,rect,hide}=d;
  const blue="#BADDED",gold="#F3D28E",green="#B3D29A";
  if(scene==="dice_grid"){
    text(450,57,"Two dice have 36 ordered outcomes",35);
    for(let row=0;row<6;row++){
      const at=.23+row*.095,y=137+row*49;
      text(265,y+26,String(row+1),21,at);
      for(let col=0;col<6;col++){
        const x=292+col*53;
        if(row===0)text(x+24,118,String(col+1),21,.18+col*.018);
        rect(x,y,48,44,row===col?green:blue,"accent",at);
        text(x+24,y+28,`${row+1},${col+1}`,17,at+.07,"#22394E");
      }
    }
    text(450,454,"Six choices on the first die × six on the second.",26,.87);
    return;
  }
  const isSegment=scene==="segment",cx=450,cy=257,r=126;
  const boundary="M 450 131 C 497 131 536 157 559 194";
  text(450,59,isSegment?"Subtract the triangle to find the minor segment":"A sector is part of a circle",34);
  circle(cx,cy,r,blue,"accent",.17);
  const wedge=path(boundary+" L 450 257 Z","earth",gold,.31,740,5);
  if(isSegment){
    const triangle=path("M 450 131 L 559 194 L 450 257 Z","good",green,.48,650,5);
    hide(wedge,.72);
    hide(triangle,.72);
    path(boundary+" Z","earth",gold,.72,440,5);
    text(450,446,"Minor segment = sector area − triangle area",29,.86);
  }else{
    text(480,213,"60°",27,.65,"#263A4C");
    text(559,286,"Radius = 6 cm",25,.73,"#263A4C");
    text(450,446,"60/360 × π × 6² = 6π cm²",30,.86);
  }
}

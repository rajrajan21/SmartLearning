import type { evsDrawing } from "./drawEvsNature.js";
export const cbse10PeScenes=["relay","basketball"] as const;
type Scene=typeof cbse10PeScenes[number];

export function drawCbse10Pe(scene:Scene,d:ReturnType<typeof evsDrawing>){
  const {text,rect,path,circle,hide}=d;
  const green="#BDD69B",blue="#A6D3E8",gold="#EDCB88",paper="#FBEDD0";
  if(scene==="relay"){
    text(450,60,"Pass the baton inside the exchange zone",34);
    rect(110,117,680,267,"#DDC29E","earth",.15);
    rect(345,118,233,266,green,"good",.23);
    path("M 112 193 H 789 M 112 305 H 789","earth",undefined,.25,530,4);
    text(462,162,"Exchange zone",23,.34,"#27384A");
    let prior:string[]=[];
    for(let i=0;i<15;i++){
      const at=.32+i*.035,a=218+i*23,b=414+Math.max(i-7,0)*39;
      prior.forEach(id=>hide(id,at));
      prior=[circle(a,237,17,blue,"accent",at),circle(b,267,17,paper,"earth",at)];
      const x=i<8?a+14:b-12,y=i<8?247:258;
      prior.push(path(`M ${x} ${y} l 20 7`,"warm",undefined,at,0,8));
    }
    text(450,449,"The next runner takes the baton before leaving the zone.",25,.86);
  }else{
    text(450,58,"Where a basketball shot is taken changes its value",32);
    rect(113,108,675,268,paper,"earth",.15);
    path("M 447 127 H 471 M 458 129 V 144 M 289 111 V 194 Q 449 377 613 194 V 111","ink",undefined,.27,780,5);
    circle(368,225,10,blue,"accent",.45);
    circle(634,267,10,green,"good",.56);
    circle(450,216,10,gold,"earth",.65);
    path("M 375 214 Q 401 167 450 145 M 629 257 Q 549 173 472 146","accent",undefined,.69,620,3);
    text(264,248,"2 points",23,.67,"#27394A");
    text(669,302,"3 points",23,.76,"#27394A");
    text(493,244,"Free throw: 1 point",22,.83,"#27394A");
    text(450,446,"Three-point shots are taken beyond the arc.",26,.87);
  }
}

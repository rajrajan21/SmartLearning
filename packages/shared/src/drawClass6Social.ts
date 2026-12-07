import type { evsDrawing } from "./drawEvsNature.js";

type Board=ReturnType<typeof evsDrawing>;
export const class6SocialScenes=["wards","terraces","equator","drains","flour","timeline"] as const;
type Scene=typeof class6SocialScenes[number];
const blue="#D5EDF4",water="#88CCE4",green="#ABD29A",gold="#ECC77B",sand="#FAECCE",clay="#CC917B",ink="#273849";

function arrow(d:Board,x1:number,y1:number,x2:number,y2:number,at:number){
  d.add({kind:"arrow",id:d.id("evsCivicsArrow"),x1,y1,x2,y2,stroke:"accent",width:5},at,670);
}

export function drawClass6Social(scene:Scene,d:Board){
  const {text,path,circle,rect}=d;
  switch(scene){
    case "wards":
      text(450,58,"Each ward elects its own councillor",35);
      rect(138,122,464,268,sand,"earth",.19);
      for(const [i,x] of [160,386,160,386].entries()){
        const y=i<2?139:261,at=.24+i*.091;
        rect(x,y,199,104,i%2?blue:green,"good",at);
        text(x+99,y+43,"Ward "+(i+1),26,at+.055,ink);
        for(let j=0;j<3;j++)circle(x+65+j*34,y+73,7,gold,"earth",at+.08+j*.018);
      }
      arrow(d,589,309,649,309,.68);
      circle(706,279,22,gold,"earth",.72);
      path("M 668 341 Q 704 286 744 341 Z","earth",clay,.77,660,5);
      text(709,383,"Ward 4 councillor",25,.83);
      text(450,452,"People vote for a representative in the ward where they live.",26,.87);
      return;
    case "terraces":
      text(450,58,"Terraces make flat plots on a steep slope",35);
      path("M 128 383 L 665 135 L 809 384 Z","earth",clay,.18,810,6);
      for(let i=0;i<5;i++){
        const x=194+i*100,y=354-i*47,at=.27+i*.099;
        path(`M ${x} ${y} H ${x+112} L ${x+124} ${y-19} H ${x+40} Z`,"good",green,at,710,4);
        for(let j=0;j<3;j++)path(`M ${x+49+j*20} ${y-13} v -18 m 0 11 l 7 -5`,"good",undefined,at+.048,440,3);
      }
      text(450,454,"Farmers grow crops on the level steps cut into the hillside.",27,.86);
      return;
    case "equator":
      text(450,58,"The equator divides the globe into two halves",34);
      circle(448,241,134,blue,"accent",.19);
      path("M 428 117 Q 359 153 387 198 Q 357 229 391 270 L 416 253 Q 458 276 455 226 L 471 191 Q 458 139 428 117 Z M 486 245 Q 554 245 559 289 Q 534 313 489 307 Q 482 293 468 286 Z","good",green,.27,880,5);
      path("M 314 242 C 359 286 536 286 582 242 M 314 242 C 359 201 536 201 582 242","earth",undefined,.47,910,6);
      text(685,178,"Northern Hemisphere",24,.66);
      text(690,260,"Equator (0° latitude)",25,.73);
      text(688,330,"Southern Hemisphere",24,.79);
      text(450,451,"The equator is halfway between the two poles.",27,.86);
      return;
    case "drains":
      text(450,59,"Harappan streets had covered drains",35);
      rect(106,119,689,284,sand,"earth",.15);
      path("M 377 120 H 510 V 401 H 377 Z M 107 219 H 794 V 297 H 107 Z","earth","#E1C4AA",.23,830,5);
      for(const [i,[x,y]] of ([[153,149],[566,148],[153,330],[566,330]] as const).entries()){
        const at=.33+i*.076;
        rect(x,y,174,53,clay,"earth",at);
        path(`M ${x+6} ${y+22} h 161 m -113 -20 v 20 m 57 0 v 24`,"earth",undefined,at+.05,510,4);
      }
      path("M 242 330 V 282 H 442 V 397 M 654 202 V 249 H 442","accent",undefined,.59,1150,7);
      for(const [i,y] of [245,279,313,347,381].entries())rect(428,y,29,18,blue,"accent",.67+i*.029);
      text(450,450,"Covered street drains carried water away from buildings.",26,.87);
      return;
    case "flour":
      text(450,58,"A mill turns grain into flour",35);
      rect(122,200,177,123,sand,"earth",.20);
      for(let i=0;i<15;i++)circle(150+(i%5)*31,232+Math.floor(i/5)*30,7,gold,"earth",.23+i*.019);
      arrow(d,306,260,387,260,.45);
      circle(453,263,61,clay,"earth",.49);
      path("M 453 200 V 325 M 393 261 H 513 M 410 222 L 497 305","earth",undefined,.55,740,5);
      arrow(d,520,260,599,260,.62);
      path("M 627 220 H 749 L 771 337 H 601 Z","earth",sand,.70,720,5);
      text(689,290,"Flour",26,.78,ink);
      text(450,451,"Changing a raw material into a product is a secondary activity.",26,.86);
      return;
    case "timeline":
      text(450,58,"A timeline puts events in order",36);
      arrow(d,142,263,762,263,.20);
      const points=[[182,"300 BCE"],[296,"200 BCE"],[410,"100 BCE"],[524,"1 CE"],[638,"100 CE"],[735,"200 CE"]] as const;
      for(const [i,[x,label]] of points.entries()){
        const at=.26+i*.077;
        circle(x,263,8,i<3?gold:green,"earth",at);
        text(x,310,label,23,at+.05);
      }
      text(285,166,"Earlier events",28,.75);
      text(644,166,"Later events",28,.79);
      text(450,444,"Read from left to right, from earlier to later.",27,.86);
      return;
  }
}

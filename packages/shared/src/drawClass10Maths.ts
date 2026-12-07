import type { evsDrawing } from "./drawEvsNature.js";
type Board=ReturnType<typeof evsDrawing>;
export const class10MathsScenes=[
  "linear_system","matrix_product","matrix_shape","roots","touch_root","no_root",
  "slope","split_quad","thales","bisector","tangents","ladder","joined_solid","frustum",
  "euclid","ap","gp","cartesian","composition","vertical_test","spread","union","tower","viewing_angles",
] as const;
type Scene=typeof class10MathsScenes[number];
const blue="#D7EBF3",green="#B0D098",gold="#EEC87A",cream="#F9EBD0",coral="#DE9F91",ink="#243649";
function arrow(d:Board,x1:number,y1:number,x2:number,y2:number,at:number,stroke="accent"){
 d.add({kind:"arrow",id:d.id("evsMathArrow"),x1,y1,x2,y2,stroke,width:5},at,640);
}
function chart(d:Board,x:number,y:number,w:number,h:number){
 const originX=x+w/2,originY=y+h*.74;
 d.path(`M ${x} ${originY} H ${x+w} M ${originX} ${y} V ${y+h}`,"earth",undefined,.16,680,3);
 return {x:originX,y:originY};
}
function triangle(d:Board,a:[number,number],b:[number,number],c:[number,number],at:number,fill=blue){
 d.path(`M ${a.join(" ")} L ${b.join(" ")} L ${c.join(" ")} Z`,"accent",fill,at,760,5);
}
function angle(d:Board,x:number,y:number,r:number,start:number,end:number,at:number,colour="warm"){
 const from=start*Math.PI/180,to=end*Math.PI/180,k=4/3*Math.tan((to-from)/4);
 const ax=x+r*Math.cos(from),ay=y+r*Math.sin(from),bx=x+r*Math.cos(to),by=y+r*Math.sin(to);
 const c1x=ax-k*r*Math.sin(from),c1y=ay+k*r*Math.cos(from),c2x=bx+k*r*Math.sin(to),c2y=by-k*r*Math.cos(to);
 d.path(`M ${ax} ${ay} C ${c1x} ${c1y} ${c2x} ${c2y} ${bx} ${by}`,colour,undefined,at,630,5);
}
function grid(d:Board,x:number,y:number,values:string[][],at:number,highlight:(row:number,col:number)=>boolean=()=>false){
 for(const [row,items] of values.entries())for(const [col,v] of items.entries()){
  const xx=x+col*77,yy=y+row*64,delay=at+(2*row+col)*.038;
  d.rect(xx,yy,70,57,highlight(row,col)?gold:blue,"accent",delay);
  d.text(xx+35,yy+40,v,28,delay+.029,ink);
 }
}
export function drawClass10Maths(scene:Scene,d:Board){
 const {text,rect,path,circle}=d;
 switch(scene){
  case "linear_system":
   text(450,58,"Check where the two lines meet",35);
   for(const [i,label] of ["One solution","No solution","Infinitely many solutions"].entries()){
    const x=92+i*250,at=.22+i*.16;
    chart(d,x,137,205,215);
    path(`M ${x+20} 315 L ${x+182} 161`,"accent",undefined,at,730,5);
    if(i===0){path(`M ${x+20} 161 L ${x+182} 315`,"good",undefined,at+.10,680,5);circle(x+101,238,8,gold,"earth",at+.17);}
    if(i===1)path(`M ${x+42} 331 L ${x+204} 177`,"good",undefined,at+.10,680,5);
    if(i===2)path(`M ${x+20} 315 L ${x+182} 161`,"good",undefined,at+.11,650,2);
    text(x+106,422,label,22,at+.18);
   }
   return;
  case "matrix_shape":
   text(450,59,"Read rows first, then columns",35);
   grid(d,335,152,[["1","2","3"],["4","5","6"]],.19);
   arrow(d,315,150,315,272,.54,"earth");
   arrow(d,334,306,564,306,.63,"good");
   text(226,228,"2 rows",28,.67);
   text(451,343,"3 columns",27,.73);
   text(450,453,"Order = 2 × 3",31,.86);
   return;
  case "matrix_product":
   text(450,59,"Multiply row 1 by column 1",35);
   grid(d,154,143,[["1","2"],["3","4"]],.17,row=>row===0);
   grid(d,429,143,[["2","1"],["3","4"]],.31,(_,col)=>col===0);
   text(362,219,"×",36,.42);
   rect(695,145,74,62,green,"good",.67);
   text(732,187,"8",31,.75,ink);
   text(450,405,"1 × 2 + 2 × 3 = 8",32,.70);
   text(450,455,"The result goes in row 1, column 1.",27,.85);
   return;
  case "roots":
  case "touch_root":
  case "no_root":{
   const title={roots:"The parabola crosses the x-axis twice",touch_root:"The parabola touches the x-axis once",no_root:"The parabola stays above the x-axis"}[scene];
   text(450,58,title,34);
   const {x,y}=chart(d,175,110,550,328);
   const dy=scene==="roots"?42:scene==="touch_root"?0:-52;
   const yv=y+dy;
   path(`M ${x-174} ${yv-215} Q ${x} ${yv+215} ${x+174} ${yv-215}`,"accent",undefined,.31,1230,6);
   if(scene==="roots"){
    const off=174*Math.sqrt(42/215);
    circle(x-off,y,8,gold,"earth",.66);circle(x+off,y,8,gold,"earth",.73);
   }
   if(scene==="touch_root")circle(x,y,9,gold,"earth",.70);
   text(450,470,scene==="roots"?"D > 0: two different real roots":scene==="touch_root"?"D = 0: one repeated real root":"D < 0: no real roots",27,.86);
   return;
  }
  case "slope":
   text(450,59,"Read the slope as rise over run",35);
   chart(d,119,103,663,322);
   path("M 136 373 L 744 141","accent",undefined,.28,840,6);
   circle(267,323,8,gold,"earth",.36);
   circle(641,180,8,gold,"earth",.44);
   arrow(d,267,323,641,323,.55,"earth");
   arrow(d,641,321,641,184,.65,"good");
   text(452,364,"Run",26,.68);text(681,259,"Rise",26,.75);
   text(450,465,"Slope = change in y ÷ change in x",28,.86);
   return;
  case "split_quad":
   text(450,60,"Split the quadrilateral along one diagonal",34);
   path("M 235 334 L 302 137 L 608 164 L 693 349 Z","accent",blue,.18,740,5);
   triangle(d,[235,334],[302,137],[608,164],.37,green);
   triangle(d,[235,334],[608,164],[693,349],.58,gold);
   path("M 235 334 L 608 164","earth",undefined,.67,760,5);
   text(450,449,"Add the areas of the two triangles.",27,.84);
   return;
  case "thales":
   text(450,60,"A parallel line divides both sides in the same ratio",30);
   triangle(d,[452,120],[224,377],[692,377],.16);
   path("M 349 236 H 560","good",undefined,.37,760,7);
   for(const [x,y,label] of [[451,103,"A"],[211,402,"B"],[706,402,"C"],[326,243,"D"],[583,243,"E"]] as const)text(x,y,label,28,.49);
   text(450,451,"DE is parallel to BC, so AD / DB = AE / EC.",28,.84);
   return;
  case "bisector":
   text(450,60,"The angle bisector sets a ratio on the opposite side",30);
   triangle(d,[405,121],[208,372],[718,372],.17);
   const AB=Math.hypot(197,251),AC=Math.hypot(313,251),x=208+510*AB/(AB+AC);
   path(`M 405 121 L ${x} 372`,"good",undefined,.39,760,6);
   const left=Math.atan2(251,-197)*180/Math.PI,right=Math.atan2(251,313)*180/Math.PI;
   const mid=(left+right)/2;
   angle(d,405,121,58,right,mid,.55);
   angle(d,405,121,58,mid,left,.62);
   text(405,105,"A",25,.35);text(204,402,"B",25,.42);text(721,402,"C",25,.48);text(x,405,"D",25,.70);
   text(450,462,"BD / DC = AB / AC",30,.84);
   return;
  case "tangents":{
   text(450,60,"Two tangents from the same point have equal lengths",30);
   const x=330,y=248,r=131,px=695,xTouch=x+r*r/(px-x),dy=Math.sqrt(r*r-(xTouch-x)**2);
   circle(x,y,r,blue,"accent",.18);
   circle(px,y,8,gold,"earth",.29);
   for(const [i,yy] of [y-dy,y+dy].entries()){
    path(`M ${px} ${y} L ${xTouch} ${yy}`,"good",undefined,.39+i*.10,770,6);
    path(`M ${x} ${y} L ${xTouch} ${yy}`,"earth",undefined,.53+i*.09,700,5);
    circle(xTouch,yy,7,gold,"earth",.52+i*.10);
    text(xTouch+8,yy+(i?33:-18),i?"B":"A",25,.60+i*.09);
    const tangentLength=Math.hypot(px-xTouch,y-yy);
    const a=[(x-xTouch)*17/r,(y-yy)*17/r] as const;
    const b=[(px-xTouch)*17/tangentLength,(y-yy)*17/tangentLength] as const;
    path(`M ${xTouch+a[0]} ${yy+a[1]} L ${xTouch+a[0]+b[0]} ${yy+a[1]+b[1]} L ${xTouch+b[0]} ${yy+b[1]}`,"earth",undefined,.68+i*.075,615,3);
   }
   text(x-17,y+9,"O",25,.66,ink);text(px+27,y+12,"P",25,.68);
   text(450,453,"PA = PB",31,.84);
   return;
  }
  case "ladder":
   text(450,60,"The ladder makes a 3–4–5 triangle",35);
   path("M 136 368 H 773 M 611 367 V 106","earth",undefined,.16,750,8);
   triangle(d,[431,367],[611,367],[611,127],.30);
   path("M 431 367 L 611 127 M 435 360 L 618 128","good",undefined,.42,880,5);
   path("M 588 367 V 344 H 611","earth",undefined,.55,680,4);
   text(526,397,"3 m",29,.60);text(658,243,"4 m",29,.69);text(495,231,"5 m",27,.71);
   text(450,455,"Height² = 5² − 3² = 16, so the height is 4 m.",26,.84);
   return;
  case "joined_solid":
   text(450,60,"Count the surfaces exposed outside the solid",33);
   path("M 308 234 V 348 C 308 415 592 415 592 348 V 234 C 592 181 308 181 308 234 Z","accent",blue,.15,780);
   path("M 308 233 C 309 146 365 103 450 103 C 534 103 591 146 592 233 C 590 275 310 275 308 233 Z","good",green,.47,840);
   path("M 314 237 Q 449 274 585 237","earth",undefined,.64,680,4);
   text(701,173,"Hemisphere",27,.63);
   text(674,333,"Cylinder",27,.75);
   text(450,452,"The circle where they meet is inside.",27,.84);
   return;
  case "frustum":{
   text(450,59,"Slice the cone parallel to its base",35);
   const tip=path("M 450 104 L 284 350 C 284 403 616 403 616 350 Z","accent",blue,.17,780);
   path("M 284 351 C 284 301 616 301 616 351","earth",undefined,.24,660,4);
   path("M 358 239 C 358 204 542 204 542 239 C 542 266 358 266 358 239 Z","warm",undefined,.38,750,5);
   d.hide(tip,.56);
   path("M 359 237 L 284 350 C 284 403 616 403 616 350 L 541 237 Z","accent",blue,.57,680);
   path("M 358 239 C 358 204 542 204 542 239 C 542 266 358 266 358 239 Z","warm",undefined,.62,720,5);
   text(450,449,"The piece below the cut is the frustum.",26,.84);
   return;
  }
  case "euclid":{
   text(450,61,"Use each remainder in the next division",34);
   const equations=["455 = 42 × 10 + 35","42 = 35 × 1 + 7","35 = 7 × 5 + 0"];
   for(const [i,line] of equations.entries()){
    const y=127+i*92,at=.20+i*.20;
    rect(202,y,496,69,i===1?gold:blue,"accent",at);
    text(448,y+47,line,34,at+.06,ink);
   }
   text(450,444,"The last nonzero remainder is 7, the HCF.",27,.83);
   return;
  }
  case "ap":
  case "gp":{
   const geometric=scene==="gp",values=geometric?[1,2,4,8]:[5,8,11,14];
   text(450,60,geometric?"A geometric progression uses a fixed multiplier":"An arithmetic progression adds a fixed amount",32);
   for(const [i,n] of values.entries()){
    const x=140+i*170,at=.20+i*.135;
    circle(x,244,37,i%2?gold:blue,"accent",at);
    text(x,255,String(n),32,at+.055,ink);
    if(i<3){arrow(d,x+45,243,x+126,243,at+.075,"good");text(x+86,205,geometric?"×2":"+3",26,at+.103);}
   }
   text(450,385,geometric?"Example with common ratio 2":"Example with common difference 3",27,.78);
   if(!geometric)text(450,450,"tₙ = a + (n − 1)d     Sₙ = n/2 [2a + (n − 1)d]",27,.86);
   return;
  }
  case "cartesian":{
   text(450,59,"Make every ordered pair from A × B",35);
   const letters=["x","y","z"];
   for(let i=0;i<2;i++)for(const [j,letter] of letters.entries()){
    const x=203+j*172,y=162+i*105,at=.20+(.10*(i*3+j));
    rect(x,y,143,73,i===0?blue:cream,"accent",at);
    text(x+71,y+48,`(${i+1}, ${letter})`,32,at+.08,ink);
   }
   text(450,441,"2 choices from A × 3 choices from B = 6 pairs",27,.84);
   return;
  }
  case "composition":
   text(450,59,"Composition runs the rightmost function first",32);
   for(const [i,word] of ["x","2x","2x + 3"].entries()){
    const x=111+i*253,at=.20+i*.19;
    rect(x,201,172,99,i%2?gold:blue,"accent",at);
    text(x+86,264,word,35,at+.07,ink);
    if(i<2){arrow(d,x+181,251,x+240,251,at+.11,"good");text(x+210,211,i===0?"f":"g",28,at+.13);}
   }
   text(450,445,"g(f(x)) = g(2x) = 2x + 3",30,.83);
   return;
  case "vertical_test":
   text(450,59,"A vertical line can meet a function at most once",33);
   chart(d,105,136,280,222);chart(d,516,136,280,222);
   path("M 126 331 L 363 160","accent",undefined,.31,690,5);
   circle(655,238,85,blue,"accent",.40);
   path("M 263 136 V 343 M 685 136 V 343","good",undefined,.51,650,5);
   circle(263,232,8,gold,"earth",.68);
   circle(685,158.47,8,gold,"earth",.71);circle(685,317.53,8,gold,"earth",.73);
   text(251,429,"One point at this x",24,.78);
   text(651,429,"Two points at this x",24,.84);
   return;
  case "spread":{
   text(450,60,"Same mean, different spread",36);
   const datasets=[[3,4,5],[1,4,7]];
   for(const [i,values] of datasets.entries()){
    const y=220+i*124,at=.20+i*.21;
    path(`M 145 ${y} H 758`,"earth",undefined,at,680,4);
    for(const v of values)circle(208+81*(v-1),y,11,i===0?gold:green,"earth",at+.12);
    for(let j=1;j<=7;j++)text(208+81*(j-1),y+40,String(j),24,at+.06);
   }
   path("M 451 153 V 365","accent",undefined,.72,740,4);
   text(450,449,"Both means are 4. The lower row is more spread out.",27,.85);
   return;
  }
  case "union":
   text(450,60,"Count the overlap just once",36);
   rect(170,122,560,269,cream,"earth",.15);
   circle(362,252,120,blue,"accent",.29);
   circle(538,252,120,green,"good",.42);
   path("M 450 170 C 492 217 492 286 450 334 C 408 286 408 217 450 170 Z","earth",gold,.62);
   text(323,249,"A only",28,.51,ink);text(577,249,"B only",28,.54,ink);
   text(450,274,"A and B",24,.67,ink);
   text(450,453,"P(A or B) = P(A) + P(B) − P(A and B)",27,.84);
   return;
  case "tower":
   text(450,60,"Find the height of the tower",35);
   triangle(d,[316,373],[449,373],[449,143],.19);
   path("M 449 143 V 371 H 478 V 144 Z","earth",gold,.31,730);
   angle(d,316,373,58,300,360,.49);
   text(370,344,"60°",26,.60,ink);
   text(378,413,"30 m",28,.65);text(541,259,"Height",29,.74);
   text(450,465,"Height = 30 × tan 60°, about 51.96 m",29,.85);
   return;
  case "viewing_angles":
   text(450,60,"Elevation and depression use the same line of sight",31);
   path("M 149 338 H 757 M 151 150 H 758","earth",undefined,.20,750,5);
   path("M 237 338 L 642 150","accent",undefined,.35,930,6);
   circle(237,338,8,gold,"earth",.47);circle(642,150,8,gold,"earth",.47);
   const degrees=Math.atan2(188,405)*180/Math.PI;
   angle(d,237,338,95,360-degrees,360,.56);
   angle(d,642,150,95,180-degrees,180,.65);
   text(364,377,"Elevation",26,.69);text(517,122,"Depression",26,.76);
   text(450,449,"The two horizontal lines are parallel, so the angles are equal.",25,.85);
   return;
 }
}

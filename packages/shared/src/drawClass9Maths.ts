import type { evsDrawing } from "./drawEvsNature.js";
type Board=ReturnType<typeof evsDrawing>;
export const class9MathsScenes=[
  "expanded_square","difference_squares","plot_three_two","plot_two_three","graph_line","right_distance",
  "triangle_sum","chord_bisector","parallelogram","cone","cylinder","heron","die_four","die_even","root_two",
  "venn","median","trig","similar_trig",
] as const;
type Scene=typeof class9MathsScenes[number];
const blue="#DDEBF4",gold="#F3D797",green="#BAD8A6",red="#EBAFA4",cream="#FAEFD4",ink="#25384A";
function arrow(d:Board,x1:number,y1:number,x2:number,y2:number,at:number,stroke="accent"){
  const angle=Math.atan2(y2-y1,x2-x1);
  const end=(sign:number)=>[x2-17*Math.cos(angle+sign*.46),y2-17*Math.sin(angle+sign*.46)];
  d.path(`M ${x1} ${y1} L ${x2} ${y2} M ${end(-1).join(" ")} L ${x2} ${y2} L ${end(1).join(" ")}`,stroke,undefined,at,680,5);
}
function axes(d:Board){
  for(let i=-5;i<=5;i++){
    if(i===0)continue;
    d.path(`M ${450+i*53} 94 V 410`,"#9EB4BD",undefined,.13,0,1.7);
    if(Math.abs(i)<4)d.path(`M 155 ${251+i*53} H 745`,"#9EB4BD",undefined,.13,0,1.7);
  }
  arrow(d,151,251,760,251,.20);
  arrow(d,450,418,450,80,.24);
  d.text(777,259,"x",25,.30);d.text(450,74,"y",25,.31);
  d.text(433,276,"0",21,.31);
}
function triangle(d:Board,a:[number,number],b:[number,number],c:[number,number],at:number,fill=blue){
  d.path(`M ${a.join(" ")} L ${b.join(" ")} L ${c.join(" ")} Z`,"accent",fill,at,680,5);
}
function arc(d:Board,x:number,y:number,r:number,from:number,to:number,at:number,color:string){
  const a=from*Math.PI/180,b=to*Math.PI/180,k=4/3*Math.tan((b-a)/4);
  const ax=x+r*Math.cos(a),ay=y+r*Math.sin(a),bx=x+r*Math.cos(b),by=y+r*Math.sin(b);
  const c1x=ax-k*r*Math.sin(a),c1y=ay+k*r*Math.cos(a),c2x=bx+k*r*Math.sin(b),c2y=by-k*r*Math.cos(b);
  d.path(`M ${ax} ${ay} C ${c1x} ${c1y} ${c2x} ${c2y} ${bx} ${by}`,color,undefined,at,600,6);
}
export function drawClass9Maths(scene:Scene,d:Board){
  const {text,path,rect,circle}=d;
  switch(scene){
    case "expanded_square":
      text(450,60,"Build the area of (a + b)²",36);
      rect(280,106,200,200,blue,"accent",.15);text(380,217,"a²",38,.29,ink);
      rect(480,106,100,200,gold,"earth",.30);text(530,217,"ab",32,.45,ink);
      rect(280,306,200,100,gold,"earth",.46);text(380,368,"ab",32,.58,ink);
      rect(480,306,100,100,green,"good",.60);text(530,369,"b²",32,.69,ink);
      text(450,459,"(a + b)² = a² + 2ab + b²",30,.84);
      return;
    case "difference_squares":{
      text(450,60,"Rearrange the difference of two squares",34);
      rect(164,130,218,218,blue,"accent",.17);
      rect(308,274,74,74,red,"earth",.30);
      text(340,321,"b²",31,.40,ink);
      path("M 164 274 H 308","accent",undefined,.43,720,4);
      arrow(d,401,247,482,247,.52,"good");
      rect(527,179,218,144,blue,"accent",.60);
      rect(745,179,74,144,gold,"earth",.70);
      text(670,155,"a + b",30,.74);text(671,359,"Height = a − b",25,.80);
      text(450,455,"a² − b² = (a + b)(a − b)",30,.86);
      return;
    }
    case "plot_three_two":
    case "plot_two_three":{
      const [x,y]=scene==="plot_three_two"?[3,2]:[2,3];
      text(450,50,`Plot the point (${x}, ${y})`,34);
      axes(d);
      arrow(d,450,251,450+x*53,251,.36,"warm");
      arrow(d,450+x*53,251,450+x*53,251-y*53,.53,"good");
      circle(450+x*53,251-y*53,9,gold,"earth",.71);
      text(491+x*53,244-y*53,`(${x}, ${y})`,25,.76);
      text(450,463,`${x} units right, then ${y} units up`,27,.86);
      return;
    }
    case "graph_line":
      text(450,49,"Plot solutions of x + y = 2",34);
      axes(d);
      for(const [i,[x,y]] of [[0,2],[1,1],[2,0]].entries()){
        const px=450+x!*53,py=251-y!*53;
        circle(px,py,8,gold,"earth",.31+i*.13);
        text(px+40,py-12,`(${x}, ${y})`,23,.36+i*.13);
      }
      path("M 399 94 L 716 410","good",undefined,.72,770,5);
      text(450,465,"The solution points lie on one straight line.",25,.85);
      return;
    case "right_distance":
      text(450,61,"The distance is the hypotenuse",36);
      triangle(d,[236,345],[658,345],[658,130],.19);
      path("M 632 345 V 319 H 658","earth",undefined,.40,480,5);
      text(448,388,"Horizontal difference",28,.43);
      text(770,248,"Vertical difference",25,.55);
      path("M 236 345 L 658 130","good",undefined,.62,870,7);
      text(415,203,"Distance",28,.78);
      return;
    case "triangle_sum":
      text(450,59,"Three angles form a straight angle",35);
      triangle(d,[245,369],[700,369],[417,145],.15);
      path("M 121 145 H 790","earth",undefined,.31,860,4);
      arc(d,245,369,77,307,360,.37,"warm");arc(d,417,145,60,128,180,.51,"warm");
      arc(d,700,369,78,180,219,.46,"good");arc(d,417,145,58,0,38,.58,"good");
      arc(d,417,145,82,38,128,.64,"accent");
      text(450,448,"The equal alternate angles line up to make 180°.",26,.84);
      return;
    case "chord_bisector":
      text(450,60,"A perpendicular through the centre bisects the chord",30);
      circle(450,252,136,blue,"accent",.16);
      circle(450,252,7,ink,"earth",.26);
      path("M 336 326 H 564","earth",undefined,.35,720,6);
      path("M 450 253 V 326 M 450 305 H 472 V 326","good",undefined,.50,760,6);
      path("M 393 312 V 339 M 506 312 V 339","warm",undefined,.69,580,5);
      text(450,448,"The two chord segments are equal.",27,.85);
      return;
    case "parallelogram":
      text(450,60,"The diagonals bisect each other",35);
      path("M 258 329 L 666 329 L 752 150 H 344 Z","accent",blue,.16,640,6);
      path("M 258 329 L 752 150","warm",undefined,.34,740,6);
      path("M 344 150 L 666 329","good",undefined,.53,740,6);
      circle(505,239.5,9,gold,"earth",.69);
      text(505,280,"Midpoint of both",23,.78,ink);
      return;
    case "cone":
      text(450,59,"Radius, height and slant height of a cone",35);
      path("M 263 336 L 450 110 L 637 336 C 637 410 263 410 263 336 Z","accent",blue,.15,750);
      path("M 263 336 C 263 271 637 271 637 336","accent",undefined,.26,690,4);
      path("M 450 110 V 336 H 637 Z M 450 313 H 474 V 336","good",undefined,.43,930,6);
      text(420,229,"h",31,.57,ink);text(547,323,"r",29,.65,ink);text(581,234,"l",32,.74);
      text(450,449,"l² = r² + h²",31,.85);
      return;
    case "cylinder":
      text(450,61,"Unroll the cylinder's curved surface",35);
      path("M 191 153 C 191 96 368 96 368 153 V 348 C 368 404 191 404 191 348 Z M 191 153 C 191 211 368 211 368 153","accent",blue,.15,820);
      arrow(d,402,260,479,260,.36,"good");
      rect(494,168,277,198,gold,"earth",.54);
      text(632,147,"2πr",31,.66);text(793,276,"h",31,.73);
      text(450,450,"Curved surface area = circumference × height",26,.84);
      return;
    case "heron":
      text(450,60,"Find the semiperimeter first",35);
      triangle(d,[305,350],[585,350],[405,110],.16);
      text(321,226,"13",29,.32);text(526,223,"15",29,.46);text(450,337,"14",29,.53,ink);
      text(450,392,"s = (13 + 14 + 15) ÷ 2 = 21",31,.66);
      text(450,452,"Area = square root of (21 × 8 × 7 × 6) = 84",28,.83);
      return;
    case "die_four":
    case "die_even":{
      const even=scene==="die_even";
      const marks=even?[2,4,6]:[4];
      const dots=[[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[1,-1],[-1,1],[1,1]],[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]];
      text(450,60,even?"Which outcomes are even?":"Which face shows a four?",36);
      for(let i=0;i<6;i++){
        const x=134+i*127,at=.17+i*.068,chosen=marks.includes(i+1);
        rect(x-50,156,100,105,blue,"accent",at);
        for(const [dx,dy] of dots[i]!)circle(x+dx!*23,208+dy!*24,7,ink,"earth",at+.08);
        if(chosen)path(`M ${x-48} 291 h 96`,"good",undefined,.68+i*.018,450,8);
        text(x,331,String(i+1),26,at+.14);
      }
      text(450,443,even?"P(even) = 3/6 = 1/2":"P(4) = 1/6",32,.89);
      return;
    }
    case "root_two":
      text(450,61,"Mark the square root of 2 on the number line",34);
      arrow(d,176,367,762,367,.17);
      triangle(d,[275,367],[490,367],[490,152],.29);
      text(490,405,"1",27,.38);text(516,254,"1",29,.40);
      path("M 275 367 L 490 152","good",undefined,.45,740,6);
      arc(d,275,367,215*Math.SQRT2,-45,0,.55,"warm");
      circle(579,367,8,gold,"earth",.78);
      text(640,414,"Square root of 2",26,.85);text(275,405,"0",24,.42);
      return;
    case "venn":
      text(450,60,"The intersection contains shared elements",34);
      rect(163,105,574,280,cream,"earth",.17);
      circle(358,245,135,blue,"accent",.26);circle(538,245,135,gold,"earth",.36);
      path("M 448 144 C 509 198 509 292 448 346 C 387 292 387 198 448 144 Z","good",green,.51);
      text(308,175,"A",29,.39,ink);text(583,175,"B",29,.40,ink);
      text(324,254,"1   2",31,.51,ink);text(449,254,"3   4",31,.68,ink);text(581,254,"5",31,.61,ink);
      text(450,451,"A ∩ B = {3, 4}",31,.84);
      return;
    case "median":
      text(450,60,"Read the middle value in order",35);
      for(const [i,n] of [12,15,15,18,20].entries()){
        const x=174+i*138,at=.18+i*.105;
        rect(x-50,180,100,113,i===2?gold:blue,i===2?"earth":"accent",at);
        text(x,251,String(n),40,at+.06,ink);
      }
      arrow(d,450,394,450,303,.72,"good");
      text(450,444,"Median = 15",31,.84);
      return;
    case "trig":
      text(450,59,"Label the sides from the angle θ",35);
      triangle(d,[237,368],[636,368],[636,126],.17);
      path("M 609 368 V 341 H 635","earth",undefined,.35,600,4);
      arc(d,237,368,73,329,360,.42,"warm");
      text(331,342,"θ",30,.48,ink);
      text(484,409,"Adjacent",27,.58);
      text(720,253,"Opposite",26,.68);
      text(401,211,"Hypotenuse",27,.77);
      return;
    case "similar_trig":
      text(450,59,"Same angle, same ratio",35);
      triangle(d,[98,373],[336,373],[336,215],.18);
      triangle(d,[429,372],[810,372],[810,119],.38);
      arc(d,98,373,62,326,360,.34,"warm");
      arc(d,429,372,62,326,360,.54,"warm");
      text(184,344,"θ",28,.39,ink);text(515,344,"θ",28,.60,ink);
      text(450,447,"Scaling both legs preserves their ratio.",27,.84);
      return;
  }
}

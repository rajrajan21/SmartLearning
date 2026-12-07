import type { evsDrawing } from "./drawEvsNature.js";
type Board=ReturnType<typeof evsDrawing>;
export const class9EnglishScenes=["snow","cricket","treasure","apple","flood","mechanical_teacher","river","nile","lunar_tunnel"] as const;
type Scene=typeof class9EnglishScenes[number];
const sky="#D9EDF3",water="#95CDE3",soil="#BA9270",gold="#F2CB7E",leaf="#ACCE95",pink="#D89E90",cream="#FAEED5",ink="#24364A";
function tree(d:Board,x:number,y:number,at:number,scale=1){
 d.path(`M ${x} ${y} v ${-114*scale} m 0 ${52*scale} l ${-41*scale} ${-31*scale}`,"earth",undefined,at,750,10*scale);
 for(const [dx,dy,r] of [[-21,-101,31],[26,-106,33],[0,-130,34]]){
   d.circle(x+dx!*scale,y+dy!*scale,r!*scale,leaf,"good",at+.09);
 }
}
function frames(d:Board,n:number,f:(i:number,at:number)=>string[]){
 let last:string[]=[];
 for(let i=0;i<n;i++){
  const at=.23+.55*i/(n-1);
  last.forEach(item=>d.hide(item,at));
  last=f(i,at);
 }
}
export function drawClass9English(scene:Scene,d:Board){
 const {rect,path,circle,text,add,id}=d;
 switch(scene){
  case "snow":
   text(450,60,"The traveller stops to watch snow fall",35);
   rect(81,110,738,293,"#354D63","accent",.13);
   path("M 82 345 Q 228 318 418 347 Q 630 299 818 334 V 401 H 82 Z","accent",cream,.21,710);
   for(let i=0;i<7;i++){
    const x=129+i*95,h=86+i%3*21;
    path(`M ${x-37} 341 L ${x} ${341-h} L ${x+38} 341 Z`,"good","#497F72",.27+i*.035);
   }
   path("M 413 365 H 515 Q 543 373 553 352 M 434 365 L 446 339 H 511 L 518 365 M 520 346 H 586","earth",gold,.49,700,5);
   path("M 590 357 L 596 324 Q 625 313 653 331 L 664 293 L 685 298 L 691 316 L 674 324 L 674 359 M 621 328 V 359","earth",soil,.56,760,6);
   for(const x of [276,630])add({kind:"flow",id:id("evsSnow"),x,y:138,len:211,spread:174,count:12,size:4,speed:.7,color:"#ECF4FA"},.30);
   return;
  case "cricket":
   text(450,60,"Sachin gets another chance to bat",35);
   rect(85,125,731,274,sky,"accent",.13);
   path("M 86 303 Q 314 251 506 293 Q 642 313 814 284 V 397 H 86 Z","good",leaf,.20,690);
   path("M 269 371 L 378 293 H 585 L 709 371 Z","earth",soil,.29,720);
   path("M 580 338 V 259 M 597 338 V 259 M 614 338 V 259 M 576 258 H 617","earth",undefined,.37,540,5);
   circle(520,229,20,cream,"earth",.34);
   path("M 501 250 h 36 l 21 63 h -72 z M 503 309 l -29 51 m 54 -51 l 27 52","earth","#B6D1EA",.41,620);
   frames(d,9,(i,at)=>{
    const batX=495-i*8,batY=270+i*4;
    const ballX=i<=4?288+i*42:456-(i-4)*59,ballY=i<=4?295+i*3:307-(i-4)*24;
    return [path(`M 504 263 L ${batX} ${batY} L ${batX-40} ${batY+26}`,"earth",undefined,at,0,11),circle(ballX,ballY,6,pink,"earth",at)];
   });
   return;
  case "treasure":
   text(450,60,"The couple digs where the dog barked",35);
   rect(90,116,721,274,sky,"accent",.13);
   path("M 90 298 Q 302 232 443 290 Q 677 243 810 297 V 389 H 90 Z","good",leaf,.21,650);
   tree(d,200,316,.23,1.07);
   path("M 467 298 Q 548 344 651 298 Q 641 363 559 363 Q 490 347 467 298 Z","earth",soil,.36,740);
   path("M 460 275 L 576 161 M 450 279 Q 421 285 431 310 Q 458 314 473 281","earth",undefined,.35,750,8);
   for(let i=0;i<8;i++){
    const x=497+i*17,y=298+i%3*11;
    circle(x,y,7,i%3===0?"#C6D1D7":gold,"earth",.47+i*.045);
   }
   text(450,453,"They find precious things buried in the garden.",26,.83);
   return;
  case "apple":
   text(450,60,"Hidden anger grows like the tree",35);
   path("M 102 357 H 800","earth",undefined,.13,650,5);
   path("M 447 357 C 479 284 414 202 452 141 M 452 217 Q 381 216 353 184 M 452 234 Q 515 197 552 175","earth",undefined,.22,1250,8);
   for(const [i,x] of [345,401,455,518,560].entries())circle(x,151+i%2*21,38,leaf,"good",.39+i*.054);
   path("M 565 198 v 25","earth",undefined,.63,560,4);
   circle(565,242,23,"#C85349","earth",.71);
   text(450,441,"The bright apple represents the anger the speaker feeds.",25,.83);
   return;
  case "flood":
   text(450,60,"Rising water threatens the homes",35);
   rect(84,117,732,280,sky,"accent",.14);
   for(const [i,x] of [267,544].entries()){
    rect(x,226,115,132,cream,"earth",.23+i*.05);
    path(`M ${x-25} 233 L ${x+57} 172 L ${x+141} 233 Z`,"earth",pink,.29+i*.05,650);
    rect(x+42,281,30,76,soil,"earth",.37);
   }
   frames(d,9,(i,at)=>{
    const y=374-i*9;
    return [path(`M 86 ${y} q 112 -13 199 2 t 257 3 t 271 -5 V 396 H 86 Z`,"accent",water,at)];
   });
   return;
  case "mechanical_teacher":
   text(450,60,"Margie's teacher is a machine",35);
   rect(187,122,531,267,soil,"earth",.15);
   rect(214,146,478,171,sky,"accent",.23);
   text(450,240,"Lesson screen",40,.38,ink);
   path("M 381 350 H 520","earth",undefined,.42,550,7);
   frames(d,8,(i,at)=>[
     rect(404,404-i*8,91,39-i*3,cream,"earth",at),
   ]);
   text(450,465,"Her homework goes into a slot.",25,.84);
   return;
  case "river":
   text(450,60,"The river dances over yellow pebbles",35);
   rect(79,119,741,281,sky,"accent",.14);
   path("M 81 310 Q 267 202 447 285 Q 670 267 818 316 V 398 H 81 Z","good",leaf,.23,720);
   path("M 81 331 Q 273 271 458 323 Q 689 329 818 296 V 398 H 81 Z","accent",water,.31,690);
   for(let i=0;i<6;i++)circle(168+i*108,343+(i%2)*15,10,gold,"earth",.35+i*.054);
   frames(d,11,(i,at)=>[
     path(`M ${124+i*57} ${365+i%2*6} q 23 -17 59 2`,"accent",undefined,at,0,5),
   ]);
   return;
  case "nile":
   text(450,60,"Water changes the landscape along the Nile",34);
   rect(79,115,740,283,sky,"accent",.14);
   path("M 81 291 Q 223 223 397 280 L 497 395 H 81 Z","earth",gold,.22,680);
   path("M 429 296 Q 575 201 817 281 V 396 H 445 Z","good",leaf,.33,690);
   path("M 431 261 C 377 300 508 346 464 396 L 530 396 Q 580 341 474 267 Z","accent",water,.42,680);
   for(let i=0;i<5;i++){
     const x=552+i*48;
     path(`M ${x} 306 l 15 57`,"good",undefined,.54+i*.041,520,6);
   }
   text(245,450,"Desert",27,.73);text(665,450,"Fertile fields",27,.84);
   return;
  case "lunar_tunnel":
   text(450,60,"Mother and son walk beneath the tunnel roof",33);
   rect(82,117,736,284,"#3C5166","accent",.14);
   for(let i=0;i<12;i++)circle(155+i*54,166+(i*37)%67,3,gold,"earth",.18+i*.02);
   path("M 139 361 Q 163 149 451 124 Q 739 149 762 361 M 222 361 Q 243 182 451 157 Q 660 182 681 361 M 87 359 H 815","earth",undefined,.31,900,5);
   frames(d,10,(i,at)=>[0,1].flatMap((_,j)=>{
    const x=281+i*31+j*58,y=306-j*8;
    return [circle(x,y-25,12,cream,"earth",at),path(`M ${x-10} ${y-11} h 20 l 9 37 h -38 z M ${x-8} ${y+27} l -13 22 m 30 -22 l 14 22`,"earth",j?pink:water,at,0,5)];
   }));
   return;
 }
}

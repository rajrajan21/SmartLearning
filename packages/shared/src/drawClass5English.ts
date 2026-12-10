import type { evsDrawing } from "./drawEvsNature.js";

type Board=ReturnType<typeof evsDrawing>;
export const class5EnglishScenes=["frog","rainbow","ball","parrot","watchman"] as const;
type Scene=typeof class5EnglishScenes[number];
const sky="#DBEFF7",green="#B8D297",paper="#F9EDD4",gold="#F6D182";

function animate(d:Board,n:number,frame:(i:number,at:number)=>string[]){
  let previous:string[]=[];
  for(let i=0;i<n;i++){
    const at=.27+i*.54/(n-1);
    previous.forEach(id=>d.hide(id,at));
    previous=frame(i,at);
  }
}
export function drawClass5English(scene:Scene,d:Board){
  const {text,path,circle,rect}=d;
  switch(scene){
    case "frog":
      text(450,58,"The frog hops from the bank into the pond",34);
      rect(112,113,675,290,sky,"accent",.13);
      path("M 113 340 Q 287 281 449 343 L 507 403 H 113 Z","good",green,.18);
      path("M 455 353 Q 598 324 786 351 V 402 H 500 Z","accent","#9ED1EC",.20);
      animate(d,13,(i,at)=>{
        const x=268+i*29;
        const y=320-104*Math.sin(Math.PI*Math.min(i/10,1))+(i>=10?9*(i-10):0);
        return [path(`M ${x-42} ${y+11} Q ${x-30} ${y-18} ${x+3} ${y-9} Q ${x+43} ${y-26} ${x+35} ${y+9} Q ${x+2} ${y+31} ${x-42} ${y+11} Z M ${x-11} ${y+14} l -33 10 l -11 -7`,"good",green,at,0,4),circle(x+26,y-9,5,paper,"ink",at)];
      });
      path("M 555 359 Q 621 338 681 358 M 563 377 Q 623 395 688 376","accent",undefined,.83,350,4);
      text(450,453,"The frog can jump on land and swim with webbed feet.",26,.88);
      break;
    case "rainbow": {
      text(450,57,"The rainbow looks like a bridge between earth and sky",32);
      rect(106,111,688,290,sky,"accent",.14);
      for(const [i,color] of ["#763A80","#534789","#276C9E","#3A813D","#B08023","#CD762C","#B64649"].entries()){
        const y=348-i*9, left=235-i*9, right=665+i*9, peak=122-i*7;
        d.add({kind:"path",id:d.id("evsRainbow"), d:`M ${left} ${y} C ${left} ${peak} ${right} ${peak} ${right} ${y}`,stroke:color,width:8}, .30+i*.065,450);
      }
      path("M 107 369 Q 247 327 402 374 Q 603 324 794 360 V 402 H 107 Z","good",green,.22);
      text(450,451,"The poet imagines a bridge that nobody built.",26,.85);
      break;
    }
    case "ball":
      text(450,58,"A white hockey ball was hidden by dry leaves",34);
      rect(108,109,683,292,green,"good",.15);
      path("M 112 157 H 788 M 112 174 H 788 M 133 129 V 191 M 274 129 V 191 M 415 129 V 191 M 556 129 V 191 M 697 129 V 191","earth",undefined,.23,680,5);
      path("M 248 364 Q 332 270 453 310 Q 504 266 594 303 Q 647 322 672 365 Z","earth","#D8A281",.30,630,4);
      const leaves=path("M 434 327 Q 450 270 495 287 Q 549 268 558 322 Q 503 343 434 327 Z","earth",gold,.36,430,4);
      d.hide(leaves,.61);
      circle(496,320,22,"#FFFFFF","ink",.62);
      path("M 551 345 Q 576 295 624 314 Q 610 349 551 345 Z","earth",gold,.65,410,4);
      text(450,450,"Look closely under the heap beside the fence.",27,.86);
      break;
    case "parrot":
      text(450,59,"The parrot asks for the joy of flying free",34);
      rect(110,111,680,289,sky,"accent",.14);
      path("M 214 322 V 190 Q 276 123 337 190 V 322 Z M 244 171 V 319 M 275 154 V 319 M 306 171 V 319","earth",undefined,.21,730,5);
      path("M 339 195 L 375 180 V 309 L 339 322","earth",undefined,.35,430,5);
      animate(d,12,(i,at)=>{
        const x=268+i*38,y=241-i*7,wing=i%2?39:14;
        return [path(`M ${x-31} ${y+16} Q ${x-22} ${y-17} ${x} ${y-4} Q ${x+9} ${y-wing} ${x+31} ${y-10} Q ${x+28} ${y+18} ${x-12} ${y+19} L ${x-49} ${y+29} Z`,"good",green,at,0,4),circle(x+21,y-9,3,paper,"ink",at)];
      });
      text(450,451,"Flying matters to the parrot more than staying in the cage.",25,.87);
      break;
    case "watchman":
      text(450,58,"In the quiet lane, the watchman swings his lantern",33);
      rect(111,112,678,285,"#89A0B4","accent",.13);
      path("M 202 361 V 152 H 248","earth",undefined,.20,680,5);
      path("M 242 151 l 18 25 h -39 z","earth",gold,.22,400,5);
      path("M 405 359 L 456 341 L 495 341 L 486 350 L 477 357 Z","earth","#667C8B",.34,510,4);
      circle(447,196,27,paper,"ink",.22);
      path("M 445 222 V 304 L 407 357 M 445 304 L 476 357 M 445 230 L 508 258 H 552","ink",undefined,.3,650,8);
      animate(d,13,(i,at)=>{
        const x=552+40*Math.sin(i*Math.PI/6), y=306-10*Math.abs(Math.sin(i*Math.PI/6));
        return [path(`M 552 258 L ${x} ${y-15}`,"earth",undefined,at,0,5),circle(x,y+4,33,"#FFE9A7","earth",at),rect(x-13,y-15,26,34,gold,"ink",at)];
      });
      text(450,451,"The child watches the lantern and the shadow in the dark.",26,.86);
      break;
  }
}

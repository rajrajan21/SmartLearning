import type { evsDrawing } from "./drawEvsNature.js";
type Board = ReturnType<typeof evsDrawing>;
export const class5EvsScenes = ["turbine","delta","tribu","daylight","water_share","stitch"] as const;
type Scene = typeof class5EvsScenes[number];
const sky="#D7ECF5", blue="#98CEEA", green="#BCD39C", clay="#E4B087", gold="#F5D485", paper="#FAEED4";

function move(d: Board,n:number,frame:(i:number, at:number)=>string[]){
  let previous:string[]=[];
  for(let i=0;i<n;i++){
    const at=.26+i*.55/(n-1);
    previous.forEach(id=>d.hide(id,at));
    previous=frame(i,at);
  }
}
export function drawClass5Evs(scene:Scene,d:Board){
  const {text,path,circle,rect}=d;
  switch(scene){
    case "turbine":
      text(450,58,"Moving air turns a wind turbine",35);
      rect(110,113,680,288,sky,"accent",.12);
      path("M 111 359 Q 278 312 470 361 Q 638 325 789 355 V 401 H 111 Z","good",green,.18);
      path("M 487 360 L 503 227 H 523 L 538 360 Z","earth",paper,.22);
      move(d,19,(i,at)=>{
        const point=(r:number,a:number)=>`${513+r*Math.cos(a)} ${226+r*Math.sin(a)}`;
        const a=i*Math.PI/12;
        const blades=[a,a+2*Math.PI/3,a+4*Math.PI/3].map(r=>path(`M 513 226 Q ${point(54,r-.29)} ${point(89,r)} Q ${point(43,r+.16)} 513 226 Z`,"accent",paper,at,0,4));
        const x=174+(i%9)*21;
        blades.push(path(`M ${x} 189 h 76 m -88 33 h 76 m -68 33 h 77`,"accent",undefined,at,0,3));
        return blades;
      });
      circle(513,226,11,gold,"earth",.83);
      text(450,451,"Wind transfers energy to the spinning blades.",27,.88);
      break;
    case "delta":
    case "tribu": {
      const delta=scene==="delta";
      text(450,57,delta?"A river branches near the sea":"Tributaries join a larger river",34);
      rect(105,106,690,291,green,"good",.14);
      if(delta)path("M 648 107 Q 587 185 658 225 Q 702 296 629 397 H 795 V 107 Z","accent",sky,.19);
      path(delta?"M 110 223 Q 247 153 414 252":"M 110 223 Q 247 153 414 252 Q 535 295 648 253","accent",undefined,.25,720,16);
      if(delta){
        path("M 414 252 Q 520 219 620 160 M 414 253 Q 536 257 661 274 M 414 255 Q 540 339 654 342","accent",undefined,.45,710,9);
        text(710,382,"Sea",26,.8,"#20344A");
      }else{
        path("M 225 120 Q 258 145 292 200 M 330 376 Q 382 308 430 255 M 640 139 Q 576 177 528 272","accent",undefined,.46,720,7);
        text(432,373,"Tributary",23,.79,"#223649");
      }
      text(450,451,delta?"Several smaller channels carry water into the sea.":"A tributary adds its water to the main river.",27,.88);
      break;
    }
    case "daylight":
      text(450,57,"A place rotates from daylight into darkness",33);
      circle(172,245,53,gold,"warm",.14);
      path("M 230 202 H 399 M 230 245 H 399 M 230 288 H 399","warm",undefined,.22,470,5);
      circle(524,245,116,"#7898AD","accent",.24);
      path("M 524 129 C 369 129 369 361 524 361 Z","accent",blue,.26,590,5);
      move(d,15,(i,at)=>{
        const x=524+100*Math.sin((i-7)*Math.PI/16);
        const y=244-40*Math.cos((i-7)*Math.PI/16);
        return [circle(x,y,10,gold,"earth",at)];
      });
      text(460,389,"Day",26,.8);
      text(588,389,"Night",26,.8);
      text(450,456,"The Sun stays to one side as Earth turns.",28,.86);
      break;
    case "water_share":
      text(450,58,"Compare 200 mL of water with just 5 mL",34);
      path("M 191 132 H 398 L 381 370 H 207 Z","accent",sky,.16,520,5);
      path("M 196 199 H 393 L 381 367 H 207 Z","accent",blue,.30,540,3);
      path("M 534 314 H 694 Q 727 321 688 347 H 552 Q 506 337 534 314 Z M 694 314 L 763 293","earth",paper,.44,650,5);
      path("M 534 323 Q 590 304 689 325 Q 660 343 551 340 Z","accent",blue,.64,570,4);
      text(291,411,"200 mL",27,.49);
      text(619,411,"5 mL",27,.77);
      text(450,462,"The teaspoon illustrates the much smaller amount of freshwater.",24,.9);
      break;
    case "stitch":
      text(450,59,"A running stitch goes up and down",35);
      rect(122,158,654,199,clay,"earth",.15);
      for (const [i,label] of ["A","B","C","D","E","F"].entries()){
        const x=205+i*98,at=.28+i*.09;
        circle(x,259,5,paper,"earth",.20);
        text(x,221,label,24,.24,"#20344A");
        if(i===5)continue;
        if(i%2===0)path(`M ${x} 259 Q ${x+49} 213 ${x+98} 259`,"accent",undefined,at,420,7);
        else for(let j=0;j<5;j++)path(`M ${x+8+j*17} 268 l 9 0`,"earth",undefined,at,390,4);
      }


      text(450,443,"The visible stitches alternate with the thread underneath.",25,.86);
      break;
  }
}

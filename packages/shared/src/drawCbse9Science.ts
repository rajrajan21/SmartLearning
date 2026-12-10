import type { evsDrawing } from "./drawEvsNature.js";
export const cbse9ScienceScenes=["up_and_back","pendulum","water_cycle"] as const;
type Scene=typeof cbse9ScienceScenes[number];

export function drawCbse9Science(scene:Scene,d:ReturnType<typeof evsDrawing>){
  const {text,path,rect,circle,hide}=d;
  const gold="#EDD08E",blue="#A4D4EC",green="#B5D199";
  switch(scene){
    case "up_and_back":{
      text(450,60,"A ball returns to the point it started from",34);
      path("M 222 346 H 670","earth",undefined,.16,610,6);
      path("M 449 345 V 157","accent",undefined,.25,700,4);
      text(396,363,"O",25,.26);
      text(400,165,"B",25,.29);
      let prior:string|undefined;
      for(let i=0;i<17;i++){
        const at=.28+i*.032,n=i/8-1,y=326-(1-n*n)*163;
        if(prior)hide(prior,at);
        prior=circle(450,y,17,gold,"earth",at);
      }
      text(450,414,"Distance = up path + down path",27,.83);
      text(450,459,"Displacement = 0 because the final position is O.",27,.88);
      break;
    }
    case "pendulum":{
      text(450,58,"Energy changes as the pendulum swings",35);
      path("M 344 125 H 549","earth",undefined,.15,470,6);
      const px=450,py=127;
      path("M 322 285 Q 450 401 578 285","accent",undefined,.2,560,3);
      let prior:string[]=[];
      for(let i=0;i<19;i++){
        const at=.26+i*.028,angle=.66*Math.cos(i*Math.PI/9);
        const x=px+205*Math.sin(angle), y=py+205*Math.cos(angle);
        prior.forEach(id=>hide(id,at));
        prior=[path(`M ${px} ${py} L ${x} ${y}`,"earth",undefined,at,0,6),circle(x,y,15,gold,"earth",at)];
      }
      text(204,264,"Potential energy",25,.36);
      text(697,264,"Potential energy",25,.61);
      text(450,395,"Kinetic energy is greatest here",26,.77);
      text(450,447,"The bob is fastest at the bottom of its path.",25,.86);
      break;
    }
    case "water_cycle":
      text(450,59,"Water cycles between the surface and the atmosphere",32);
      rect(110,111,680,283,"#DDEFF7","accent",.15);
      path("M 111 332 Q 270 293 445 344 Q 528 369 616 330 H 789 V 392 H 111 Z","accent",blue,.20);
      circle(192,170,26,gold,"earth",.23);
      path("M 558 390 L 649 251 L 756 389 Z","good",green,.30);
      path("M 269 314 Q 323 244 394 197 l -21 4 m 21 -4 l -9 21","accent",undefined,.40,690,5);
      path("M 391 187 Q 358 172 400 155 Q 408 120 459 153 Q 483 133 518 158 Q 552 156 554 187 Z","accent","#B6CADD",.49,670,5);
      for(let i=0;i<7;i++)path(`M ${487+i*20} 205 l -10 30 m 10 13 l -10 28`,"accent",undefined,.61+i*.02,450,5);
      text(302,282,"Evaporation",22,.56,"#22364C");
      text(465,174,"Condensation",19,.62,"#22364C");
      text(652,223,"Precipitation",23,.77,"#22364C");
      text(450,447,"Water changes form and returns to Earth.",27,.86);
      break;
  }
}

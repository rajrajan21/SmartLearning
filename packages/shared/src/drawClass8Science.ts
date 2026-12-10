import type { evsDrawing } from "./drawEvsNature.js";

export const class8ScienceScenes=["compass","particles","moon_phases","corridor"] as const;
type Scene=typeof class8ScienceScenes[number];

export function drawClass8Science(scene:Scene,d:ReturnType<typeof evsDrawing>){
  const {path,rect,circle,text,hide}=d;
  switch(scene){
    case "compass":{
      text(450,57,"A current deflects the compass needle",34);
      path("M 445 120 V 397","earth",undefined,.17,550,8);
      circle(537,261,84,"#F7E9D5","accent",.21);
      text(537,208,"N",24,.23,"#243748");
      let prior:string|undefined;
      for(let i=0;i<11;i++){
        const at=.28+i*.049, theta=Math.min(Math.max(i-2,0),6)*.14;
        if(prior)hide(prior,at);
        const dx=47*Math.sin(theta),dy=47*Math.cos(theta);
        prior=path(`M ${537-dx} ${261+dy} L ${537+dx} ${261-dy} l -14 3 m 14 -3 l -1 14`,"warm",undefined,at,0,7);
      }
      path("M 445 279 V 174 l -12 16 m 12 -16 l 12 16","accent",undefined,.44,430,6);
      text(317,235,"Current switches on",23,.46);
      text(450,448,"The magnetic field around the wire changes the needle’s direction.",24,.87);
      break;
    }
    case "particles":{
      text(450,58,"Gas particles move throughout the container",34);
      rect(155,110,590,285,"#E6F1F5","accent",.17);
      let prior:string[]=[];
      for(let i=0;i<12;i++){
        const at=.24+i*.052;
        prior.forEach(id=>hide(id,at));
        prior=[];
        for(let j=0;j<8;j++){
          const x=188+519*Math.abs(Math.sin(j*1.68+i*(.10+(j%3)*.035))),y=139+221*Math.abs(Math.cos(j*1.94+i*(.13+(j%4)*.016)));
          prior.push(circle(x,y,9,"#ECCB8A","earth",at));
        }
      }
      text(450,448,"The spaces are large, and the particles move in many directions.",25,.88);
      break;
    }
    case "moon_phases":
      text(450,56,"How much of the lit Moon can we see?",34);
      rect(101,112,698,282,"#384D6A","accent",.14);
      for(const [i,label] of ["New","Crescent","First quarter","Full","Last quarter"].entries()){
        const x=175+i*138,at=.24+i*.13,s="#F7D788";
        circle(x,243,47,"#203755","#9EB9D4",at);
        const edge=`M ${x} 196 C ${x+63} 196 ${x+63} 290 ${x} 290`;
        if(i===1)path(edge+` C ${x+37} 268 ${x+37} 218 ${x} 196 Z`,s,s,at+.03);
        if(i===2)path(edge+" Z",s,s,at+.03);
        if(i===3)circle(x,243,47,s,s,at+.03);
        if(i===4)path(`M ${x} 196 C ${x-63} 196 ${x-63} 290 ${x} 290 Z`,s,s,at+.03);
        text(x,337,label,21,at+.06,"#FFFFFF");
      }
      text(450,449,"The visible lit portion grows and then shrinks.",27,.88);
      break;
    case "corridor":{
      text(450,57,"A wildlife corridor connects two forests",34);
      rect(111,111,676,287,"#F6E9D0","earth",.15);
      rect(132,136,209,234,"#BAD494","good",.20);
      rect(557,136,209,234,"#BAD494","good",.20);
      for(const x of [171,229,289,595,655,712]){
        path(`M ${x} 159 l -20 50 h 40 Z`,"good","#89B77B",.27,400,4);
      }
      path("M 338 255 C 410 239 487 247 559 258 V 296 C 487 281 410 279 338 296 Z","good","#BAD494",.33,570,4);
      let prior:string|undefined;
      for(let i=0;i<14;i++){
        const x=215+i*35,at=.38+i*.034;
        if(prior)hide(prior,at);
        prior=path(`M ${x-30} 279 Q ${x-44} 246 ${x+5} 244 Q ${x+39} 239 ${x+37} 269 Q ${x+33} 285 ${x+49} 279 L ${x+46} 289 Q ${x+21} 296 ${x+23} 274 L ${x+11} 286 V 297 H ${x} V 283 H ${x-13} V 297 H ${x-26} V 281 Z`,"earth","#A7B3BF",at,0,4);
      }
      text(450,445,"Elephants can move between habitats without crossing villages.",25,.89);
      break;
    }
  }
}

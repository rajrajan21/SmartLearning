import type { evsDrawing } from "./drawEvsNature.js";
export const class5PeScenes=["kick","relay","groups"] as const;
type Scene=typeof class5PeScenes[number];
export function drawClass5Pe(scene:Scene,d:ReturnType<typeof evsDrawing>){
  const {text,path,circle,rect,hide}=d;
  switch(scene){
    case "kick":{
      text(450,57,"Plant the supporting foot beside the ball",34);
      path("M 159 361 H 747","good",undefined,.15,440,5);
      circle(367,145,25,"#F4D39F","earth",.18);
      path("M 362 174 L 341 241 L 384 301 L 385 353 H 413 M 350 206 L 296 235 L 265 221 M 350 206 L 401 235 L 430 221","ink",undefined,.21,770,8);
      let previous:string[]=[];
      for(let i=0;i<13;i++){
        const at=.30+i*.041;
        previous.forEach(id=>hide(id,at));
        const angle=-.75+i*.13;
        const x=341+141*Math.sin(angle),y=242+115*Math.cos(angle);
        previous=[path(`M 341 241 Q ${(341+x)/2} 286 ${x} ${y} h 19`,"accent",undefined,at,0,8)];
        const bx=447+Math.max(i-9,0)*62;
        previous.push(circle(bx,342,15,"#FAEDCF","earth",at));
      }
      text(450,445,"The other foot swings through and sends the ball forward.",26,.85);
      break;
    }
    case "relay":{
      text(450,56,"Damru Relay: run out, circle, and return",34);
      rect(124,110,652,286,"#D8E7BC","good",.13);
      for(const x of [211,679]){
        path(`M ${x} 134 V 372`,"earth",undefined,.20,540,5);
        for(let j=0;j<4;j++)circle(x,148+j*23,8,"#F4D397","earth",.22+j*.03);
      }
      path("M 226 255 H 649 M 665 255 C 768 255 768 346 658 346 H 234","accent",undefined,.30,760,4);
      let previous:string|undefined;
      for(let i=0;i<=24;i++){
        const at=.32+i*.019;
        const x=i<=10?225+i*43:i<=14?655+55*Math.sin((i-10)*Math.PI/4):655-(i-14)*43;
        const y=i<=10?255:i<=14?301-46*Math.cos((i-10)*Math.PI/4):347;
        if(previous)hide(previous,at);
        previous=circle(x,y,12,"#E6A889","ink",at);
      }
      text(450,451,"The next runner starts when the first returns.",27,.87);
      break;
    }
    case "groups":{
      text(450,58,"Jodi Baki: the leader calls three",34);
      for(let i=0;i<6;i++){
        const x=199+(i%3)*200,y=122+Math.floor(i/3)*121,at=.23+i*.082;
        rect(x-75,y,150,95,"#EBE7D7","earth",.17);
        for(let j=0;j<3;j++)circle(x-37+j*37,y+47,13,"#B9DCEA","accent",at+.06);
      }
      circle(369,380,13,"#F4CF88","earth",.78);
      circle(414,380,13,"#F4CF88","earth",.80);
      text(524,387,"2 left over",22,.83);
      text(450,452,"20 players make six groups of three, with two left over.",26,.87);
      break;
    }
  }
}

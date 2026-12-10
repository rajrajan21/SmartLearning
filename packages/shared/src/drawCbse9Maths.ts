import type { evsDrawing } from "./drawEvsNature.js";
export const cbse9MathsScenes=["tiles","midpoints","coins"] as const;
type Scene=typeof cbse9MathsScenes[number];

export function drawCbse9Maths(scene:Scene,d:ReturnType<typeof evsDrawing>){
  const {text,path,rect,circle}=d;
  const blue="#B2DDF1",green="#B4D39F",gold="#F4D394";
  switch(scene){
    case "tiles":
      text(450,58,"This tile pattern adds two squares each time",33);
      for(let i=0;i<5;i++){
        const x=158+i*146,at=.19+i*.13;
        for(let j=0;j<2*i+1;j++)rect(x-59+(j%3)*36,139+Math.floor(j/3)*39,31,31,j<2*i-1?blue:gold,"accent",at+j*.013);
        text(x-8,301,`Stage ${i+1}`,22,at+.12);
        text(x-8,341,String(2*i+1),27,at+.15);
      }
      text(450,449,"The tile count at stage n is 2n − 1. Stage 5 has nine.",26,.88);
      break;
    case "midpoints":
      text(450,57,"Join the midpoints of two sides of a triangle",33);
      path("M 418 122 L 208 355 H 692 Z","accent",blue,.16,640,5);
      circle(313,238.5,8,gold,"earth",.40);
      circle(555,238.5,8,gold,"earth",.49);
      path("M 313 238.5 H 555","warm",undefined,.59,680,6);
      path("M 208 355 H 692","good",undefined,.69,660,6);
      text(450,270,"Half the base length",24,.8,"#263A50");
      text(450,450,"The midpoint segment is parallel to the base.",26,.87);
      break;
    case "coins":{
      text(450,59,"List all outcomes of two coin tosses",35);
      const nodes=[[144,252,"Start"],[390,166,"H"],[390,347,"T"],[664,116,"HH"],[664,217,"HT"],[664,298,"TH"],[664,397,"TT"]] as const;
      for(const [i,[x,y,label]] of nodes.entries()){
        const at=.17+(i<1?0:i<3?.20:.43)+i*.025;
        if(i>0){
          const origin=nodes[i<3?0:i<5?1:2]!;
          path(`M ${origin[0]+55} ${origin[1]} L ${x-52} ${y}`,"accent",undefined,at-.04,390,5);
        }
        rect(x-51,y-26,102,52,i<3?blue:green,"earth",at);
        text(x,y+8,label,25,at+.05,"#26384B");
      }
      break;
    }
  }
}

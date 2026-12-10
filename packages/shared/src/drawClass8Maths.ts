import type { evsDrawing } from "./drawEvsNature.js";

export const class8MathsScenes=["locker","fold","pair","diagonal","percent","carpet","balance"] as const;
type Scene=typeof class8MathsScenes[number];
type Board=ReturnType<typeof evsDrawing>;
const blue="#ACD8ED",green="#ADD39E",gold="#F3D092",cream="#FAEED5";

export function drawClass8Maths(scene:Scene,d:Board) {
  const {rect,path,text,circle}=d;
  switch(scene){
    case "locker": {
      text(450,62,"Locker 6 changes state at each factor of 6",34);
      const factors=[1,2,3,6];
      for(const [i,factor] of factors.entries()){
        const x=177+182*i,at=.19+i*.16,open=i%2===0;
        rect(x-52,156,104,160,blue,"accent",at);
        if(open)path(`M ${x-52} 156 l -50 26 v 130 l 50 4 z`,"earth",gold,at+.05,440,4);
        else circle(x+29,231,5,cream,"earth",at+.05);
        text(x,138,"Person "+factor,23,at);
        text(x,358,open?"Open":"Closed",24,at+.08);
      }
      text(450,449,"Four toggles take the locker back to closed.",27,.87);
      break;
    }
    case "fold": {
      text(450,57,"Each fold doubles the number of layers",35);
      for(const [i,layers] of [1,2,4,8].entries()){
        const x=111+i*177,at=.20+i*.15;
        for(let j=0;j<layers;j++)rect(x,321-j*16,143,12,blue,"accent",at+j*.012);
        text(x+71,369,[ "Start","1 fold","2 folds","3 folds" ][i]!,23,at);
        text(x+71,402,["0.001 cm","0.002 cm","0.004 cm","0.008 cm"][i]!,21,at+.07);
      }
      text(450,459,"Layer thicknesses are exaggerated to show the doubling.",22,.88);
      break;
    }
    case "pair": {
      text(450,62,"Match exactly one pebble to each animal",33);
      for(let i=0;i<5;i++){
        const x=153+i*148,at=.19+i*.12;
        path(`M ${x-34} 216 Q ${x-41} 177 ${x+7} 183 L ${x+30} 163 L ${x+46} 179 L ${x+31} 200 L ${x+20} 199 L ${x+16} 229 H ${x+6} V 211 H ${x-15} L ${x-19} 229 H ${x-28} V 211 Z`,"earth",gold,.18,460,4);
        path(`M ${x} 251 v 65`,"accent",undefined,at,570,4);
        circle(x,335,15,green,"earth",at+.18);
      }
      text(450,448,"Each animal gets a different pebble. None shares a pebble.",25,.86);
      break;
    }
    case "diagonal":
      text(450,58,"A diagonal splits a quadrilateral into two triangles",32);
      path("M 224 156 L 671 124 L 596 375 L 309 366 Z","ink",cream,.16,710,5);
      path("M 224 156 L 671 124 L 596 375 Z","accent",blue,.40,520,4);
      path("M 224 156 L 596 375 L 309 366 Z","good",green,.51,520,4);
      path("M 224 156 L 596 375","earth",undefined,.63,460,6);
      text(513,203,"180°",28,.73,"#23394D");
      text(378,319,"180°",28,.77,"#23394D");
      text(450,441,"180° + 180° = 360°",31,.86);
      break;
    case "percent":
      text(450,57,"Three quarters can also be read as 75 of 100",34);
      for(let i=0;i<4;i++){
        rect(121+i*165,138,165,114,i<3?blue:cream,"earth",.19+i*.07);
      }
      for(let i=1;i<100;i++)if(i%25!==0){
        const x=121+i*6.6;
        path(`M ${x} 139 V 251`,"earth",undefined,.48+Math.floor(i/25)*.064,240,1);
      }
      path("M 121 288 v 24 h 495 v -24","accent",undefined,.77,450,5);
      text(368,360,"75 shaded parts",29,.82);
      text(450,442,"¾ = 75/100 = 75%",32,.89);
      break;
    case "carpet":{
      text(450,58,"Repeat the same cut in each remaining square",33);
      const side=270,left=315,top=117;
      rect(left,top,side,side,blue,"accent",.16);
      let squares:[number,number,number][]=[[left,top,side]];
      for(let level=0;level<2;level++){
        const next:[number,number,number][]=[];
        for(const [x,y,size] of squares){
          const edge=size/3, at=.30+level*.27;
          for(let j=1;j<=2;j++){
            path(`M ${x+j*edge} ${y} v ${size} M ${x} ${y+j*edge} h ${size}`,"accent",undefined,at,430,2);
          }
          for(let row=0;row<3;row++)for(let col=0;col<3;col++){
            if(row===1&&col===1)rect(x+edge,y+edge,edge,edge,cream,"earth",at+.14);
            else next.push([x+col*edge,y+row*edge,edge]);
          }
        }
        squares=next;
      }
      text(450,446,"Remove the centre of every block of nine.",27,.88);
      break;
    }
    case "balance":{
      text(450,59,"The mean balances 10, 10, 11 and 17",34);
      const x=(n:number)=>166+(n-9)*65;
      path("M 150 295 H 746","earth",undefined,.17,530,5);
      for(let n=9;n<=17;n++){
        path(`M ${x(n)} 287 v 17`,"earth",undefined,.22,260,3);
        text(x(n),330,String(n),23,.23);
      }
      for(const [i,[n,y]] of ([[10,270],[10,240],[11,270],[17,270]] as const).entries())circle(x(n),y,9,blue,"accent",.28+i*.075);
      path(`M ${x(12)} 299 l -21 61 h 42 z`,"accent",gold,.60,500,5);
      path(`M ${x(10)} 193 H ${x(12)} M ${x(12)} 193 H ${x(17)}`,"accent",undefined,.71,560,5);
      text(275,163,"2 + 2 + 1",25,.78);
      text(525,163,"5",25,.79);
      text(450,445,"Total distance below 12 equals total distance above 12.",26,.87);
      break;
    }
  }
}

import type { evsDrawing } from "./drawEvsNature.js";

type Board = ReturnType<typeof evsDrawing>;
export const class5MathsScenes = ["paper_fan", "quarter_turn", "three_eighths", "rhombus", "equal_packets", "jumps", "pictograph", "pinwheel", "jug"] as const;
type Scene = typeof class5MathsScenes[number];
const blue = "#B8DFF0", gold = "#F6D18B", green = "#ADD39C";

function animate(d: Board, count: number, frame: (i: number, at: number) => string[]) {
  let previous: string[] = [];
  for (let i=0; i<count; i++){
    const at=.27+i*.52/(count-1);
    previous.forEach(id=>d.hide(id,at));
    previous=frame(i,at);
  }
}

export function drawClass5Maths(scene: Scene, d: Board) {
  const {text, path, rect, circle} = d;
  if (scene==="paper_fan" || scene==="quarter_turn" || scene==="three_eighths"){
    const fan=scene!=="three_eighths";
    const angle=(scene==="paper_fan" ? 45 : fan ? 90 : 135)*Math.PI/180;
    text(450,61,scene==="paper_fan" ? "Keep one edge of the paper fan fixed" : fan ? "A quarter turn opens a right angle" : "Draw three eighths of a full turn",34);
    circle(445,255,127,"#F8EDD7","earth",.15);
    if (!fan) for(let i=0;i<8;i++){
      const r=i*Math.PI/4;
      path(`M ${445+109*Math.cos(r)} ${255-109*Math.sin(r)} L ${445+127*Math.cos(r)} ${255-127*Math.sin(r)}`,"earth",undefined,.18,230,4);
    }
    path("M 445 255 H 570","good",undefined,.22,360,8);
    animate(d,12,(i,at)=>{
      const turn=angle*i/11;
      const endX=445+111*Math.cos(turn),endY=255-111*Math.sin(turn);
      if (!fan || !i)return [path(`M 445 255 L ${endX} ${endY}`,"accent",undefined,at,0,7)];
      const points=Array.from({length:i+1},(_,j)=>{
        const a=turn*j/i;
        return `${445+111*Math.cos(a)} ${255-111*Math.sin(a)}`;
      });
      return [path(`M 445 255 L ${points.join(" L ")} Z`,"accent",blue,at,0,5)];
    });
    if(scene==="quarter_turn")path("M 445 228 H 472 V 255","good",undefined,.83,340,5);
    text(450,447,scene==="paper_fan" ? "Turn the other edge around the hinge." : fan ? "A quarter turn is 90°." : "Three eighth-turns are 135°.",29,.88);
    return;
  }
  switch(scene){
    case "rhombus":
      text(450,61,"A rhombus has four equal sides",34);
      path("M 450 119 L 638 248 L 450 377 L 262 248 Z","accent",blue,.19,780,6);
      for(const [i,[x,y,dx]] of ([[544,184,-7],[544,313,7],[356,313,-7],[356,184,7]] as const).entries()){
        path(`M ${x+dx} ${y-12} l ${-2*dx} 24`,"earth",undefined,.31+i*.12,320,6);
      }
      text(450,448,"Matching marks indicate equal side lengths.",26,.86);
      break;
    case "equal_packets":
      text(450,61,"Put the same number of packets in each group",33);
      for(let i=0;i<6;i++){
        const x=216+(i%3)*235,y=123+Math.floor(i/3)*143;
        rect(x-91,y,182,121,"#F9ECD3","earth",.17+i*.025);
        for(let j=0;j<10;j++)rect(x-66+(j%5)*31,y+26+Math.floor(j/5)*41,20,24,gold,"earth",.36+i*.064);
      }
      text(450,449,"6 equal groups of 10 packets make 60 packets.",26,.86);
      break;
    case "jumps": {
      text(450,60,"Jumps of 3 and 4 meet at 12",35);
      const mark=(n:number)=>126+n*54;
      path("M 120 278 H 789","earth",undefined,.15,570,4);
      for(let i=0;i<=12;i++){
        path(`M ${mark(i)} 268 v 20`,"earth",undefined,.22,260,3);
        text(mark(i),313,String(i),21,.23);
      }
      text(240,128,"Jumps of 3",24,.23);
      text(240,426,"Jumps of 4",24,.23);
      for(let i=0;i<4;i++)path(`M ${mark(i*3)} 265 Q ${mark(i*3+1.5)} 165 ${mark((i+1)*3)} 265`,"accent",undefined,.28+i*.13,560,5);
      for(let i=0;i<3;i++)path(`M ${mark(i*4)} 325 Q ${mark(i*4+2)} 435 ${mark((i+1)*4)} 325`,"good",undefined,.31+i*.18,560,5);
      path("M 774 271 V 325","warm",undefined,.81,380,5);
      text(450,466,"12 is the first common multiple of 3 and 4.",27,.86);
      break;
    }
    case "pictograph":
      text(450,59,"Four icons with a key of five",34);
      for(let i=0;i<4;i++){
        const x=175+i*183,at=.24+i*.13;
        rect(x-68,127,136,224,"#F9EDD6","earth",.15);
        path(`M ${x-27} 174 h 54 v 43 h -54 z m 3 0 l 10 -14 h 28 l 10 14`,"accent",blue,at,440,4);
        for(let j=0;j<5;j++)circle(x-44+j*22,269,7,gold,"earth",at+.09);
        text(x,321,"5 items",21,at+.14,"#23384B");
      }
      text(450,438,"4 × 5 = 20 items",30,.85);
      break;
    case "pinwheel": {
      text(450,60,"A firki matches itself after each quarter turn",33);
      const cx=450,cy=249;
      animate(d,17,(i,at)=>{
        const angle=i*Math.PI/32;
        const point=(x:number,y:number,r:number)=>`${cx+x*Math.cos(r)-y*Math.sin(r)} ${cy+x*Math.sin(r)+y*Math.cos(r)}`;
        return [0,1,2,3].map(q=>{
          const a=angle+q*Math.PI/2;
          return path(`M ${cx} ${cy} Q ${point(130,-12,a)} ${point(111,-112,a)} L ${point(44,-25,a)} Z`,"accent",blue,at,0,4);
        }).concat(circle(cx+91*Math.cos(angle-.53),cy+91*Math.sin(angle-.53),7,gold,"earth",at));
      });
      circle(cx,cy,9,gold,"earth",.85);
      text(450,442,"After 90°, the dot moves to the next blade position.",25,.86);
      break;
    }
    case "jug":
      text(450,63,"Read the scale on a measuring jug",34);
      path("M 322 141 H 544 L 523 398 H 342 Z M 542 177 H 608 Q 643 225 600 289 H 534","accent","#E8F4F9",.15,650,5);
      animate(d,9,(i,at)=>{
        const y=391-15*i, dx=(398-y)*.078;
        return [path(`M ${342-dx} ${y} H ${523+dx} L 523 397 H 342 Z`,"accent",blue,at,0,3)];
      });
      for(let i=1;i<=4;i++){
        const y=396-62.5*i;
        path(`M 438 ${y} H 521`,"earth",undefined,.82,160,4);
        text(260,y+7,["250 mL","500 mL","750 mL","1 L"][i-1]!,26,.82);
        path(`M 306 ${y} H 406`,"earth",undefined,.83,140,3);
      }
      path("M 350 271 H 527","good",undefined,.83,210,5);
      text(450,453,"500 mL is half a litre.",30,.87);
      break;
  }
}

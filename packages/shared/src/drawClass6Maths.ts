import type { evsDrawing } from "./drawEvsNature.js";

type Board = ReturnType<typeof evsDrawing>;
export const class6MathsScenes = [
  "fraction_bars","quarter_walk","tile_area","compass","lift","magic_square","mirror_fold",
  "matchsticks","door","tallies","factor_tree","square_turn","token_pair",
] as const;
type Scene=typeof class6MathsScenes[number];
const pale="#D8EEF4",mint="#ABD39D",gold="#EDCA83",sand="#FCF0D7",slate="#223750",brick="#DFA89C";

function arrow(d:Board,x1:number,y1:number,x2:number,y2:number,at:number,stroke="accent"){
  d.add({kind:"arrow",id:d.id("evsMathArrow"),x1,y1,x2,y2,stroke,width:6},at,710);
}
function frames(d:Board,length:number,make:(index:number,at:number)=>string[]){
  let old:string[]=[];
  for(let index=0;index<length;index++){
    const at=.29+.50*index/(length-1);
    old.forEach(item=>d.hide(item,at));
    old=make(index,at);
  }
}

export function drawClass6Maths(scene:Scene,d:Board){
  const {path,text,rect,circle}=d;
  switch(scene){
    case "fraction_bars":
      text(450,59,"Three ways to shade half of the same whole",34);
      for(const [row,parts] of [2,4,6].entries()){
        const y=113+row*101,at=.19+row*.18;
        const width=480/parts;
        for(let segment=0;segment<parts;segment++){
          const x=209+segment*width;
          rect(x,y,width-2,62,segment<parts/2?mint:pale,"accent",at+segment*.023);
        }
        text(143,y+41,`${parts/2}/${parts}`,31,at+.08);
      }
      path("M 448 102 V 392","earth",undefined,.76,810,3);
      text(450,449,"The number of pieces changes. The shaded amount stays the same.",26,.86);
      return;
    case "quarter_walk": {
      text(450,57,"Three jumps of one quarter land on three quarters",33);
      const ticks=["0","¼","½","¾","1"];
      path("M 140 287 H 762","earth",undefined,.19,880,5);
      for(const [i,label] of ticks.entries()){
        const x=150+i*150,at=.25+i*.035;
        path(`M ${x} 269 V 306`,"earth",undefined,at,620,5);
        text(x,350,label,31,at+.07);
      }
      for(let i=0;i<3;i++){
        const x=150+i*150,at=.47+i*.10;
        path(`M ${x+4} 276 Q ${x+75} 133 ${x+146} 276`,"accent",undefined,at,735,6);
        text(x+75,185,"+¼",25,at+.034);
      }
      circle(600,287,10,gold,"earth",.79);
      text(450,453,"¼ + ¼ + ¼ = ¾",34,.87);
      return;
    }
    case "tile_area":
      text(450,59,"Tile a rectangle that is 5 cm by 3 cm",35);
      rect(275,129,350,210,sand,"earth",.20);
      for(let row=0;row<3;row++)for(let col=0;col<5;col++){
        const at=.29+row*.147+col*.027;
        rect(276+col*70,130+row*70,69,69,row===1?mint:pale,"accent",at);
      }
      text(450,377,"5 cm",27,.72);
      text(210,244,"3 cm",27,.76);
      text(450,453,"3 rows of 5 squares give 15 cm².",32,.86);
      return;
    case "compass": {
      text(450,58,"A compass keeps the radius the same",35);
      const x=450,y=250,r=127,k=.5522847498*r;
      const arcs=[
        `M ${x+r} ${y} C ${x+r} ${y+k} ${x+k} ${y+r} ${x} ${y+r}`,
        `M ${x} ${y+r} C ${x-k} ${y+r} ${x-r} ${y+k} ${x-r} ${y}`,
        `M ${x-r} ${y} C ${x-r} ${y-k} ${x-k} ${y-r} ${x} ${y-r}`,
        `M ${x} ${y-r} C ${x+k} ${y-r} ${x+r} ${y-k} ${x+r} ${y}`,
      ];
      for(const [i,arc] of arcs.entries())path(arc,"accent",undefined,.29+i*.125,620,6);
      circle(x,y,9,gold,"earth",.21);
      frames(d,13,(i,at)=>{
        const a=i*Math.PI/6,tx=x+r*Math.cos(a),ty=y+r*Math.sin(a);
        return [
          path(`M ${x} ${y} L ${tx} ${ty}`,"good",undefined,at,0,5),
          circle(tx,ty,8,brick,"earth",at),
        ];
      });
      text(421,282,"Centre",26,.74);
      text(518,282,"Radius",26,.78);
      text(450,450,"The fixed point stays still while the pencil goes around it.",26,.87);
      return;
    }
    case "lift":
      text(450,59,"The lift can go above and below zero",35);
      rect(324,104,241,317,pale,"accent",.18);
      for(const [i,label] of ["+3","+2","+1","0","−1","−2"].entries()){
        const y=129+i*52,at=.22+i*.024;
        path(`M 325 ${y+29} H 564`,"earth",undefined,at,550,3);
        text(608,y+8,label,27,at+.07);
      }
      text(230,292,"Ground floor",24,.35);
      frames(d,9,(i,at)=>{
        const y=[129,129,181,181,233,285,285,337,389][i]!;
        return [rect(390,y-16,104,35,gold,"earth",at),path(`M 443 ${y-14} v 31`,"earth",undefined,at,0,4)];
      });
      text(450,454,"Positive floors are above ground. Negative floors are below.",26,.86);
      return;
    case "magic_square": {
      text(450,60,"The Lo Shu square uses each number from 1 to 9",33);
      const numbers=[4,9,2,3,5,7,8,1,6];
      for(const [i,number] of numbers.entries()){
        const x=313+i%3*90,y=106+Math.floor(i/3)*89,at=.19+i*.041;
        rect(x,y,84,83,i===4?gold:pale,"accent",at);
        text(x+42,y+55,String(number),32,at+.048,slate);
      }
      arrow(d,601,148,689,148,.64,"good");
      arrow(d,448,377,448,409,.70,"good");
      text(730,157,"15",30,.73);
      text(448,440,"15",30,.81);
      text(450,481,"Each row, column and diagonal has sum 15.",25,.86);
      return;
    }
    case "mirror_fold": {
      text(450,58,"Fold along a line of symmetry",35);
      const x=450,y=251;
      path("M 450 161 L 363 123 L 268 216 L 324 320 L 450 351 Z","accent",pale,.20,760,5);
      path("M 450 105 V 395","earth",undefined,.25,760,5);
      frames(d,12,(i,at)=>{
        const turn=Math.cos(i*Math.PI/11);
        return [path(`M ${x} 161 L ${x+87*turn} 123 L ${x+182*turn} 216 L ${x+126*turn} 320 L ${x} 351 Z`,"good",mint,at,0,5)];
      });
      circle(450,y,8,gold,"earth",.72);
      text(566,392,"Fold line",26,.78);
      text(450,452,"Both halves coincide exactly after folding.",28,.86);
      return;
    }
    case "matchsticks":
      text(450,58,"Each extra square needs three more matchsticks",34);
      path("M 213 163 H 321 V 271 H 213 Z","earth",undefined,.22,950,10);
      text(269,318,"4",32,.36);
      for(let i=1;i<4;i++){
        const x=213+i*108,at=.35+i*.12;
        path(`M ${x} 163 H ${x+108} V 271 H ${x}`,"good",undefined,at,830,10);
        text(x+54,318,String(4+i*3),32,at+.08);
      }
      text(450,447,"The joined side is already in the row, so add only three sticks.",26,.86);
      return;
    case "door": {
      text(450,58,"The angle grows as the door opens",36);
      const x=463,y=268,r=170;
      path(`M ${x} ${y} H ${x+r}`,"earth",undefined,.20,690,8);
      circle(x,y,10,gold,"earth",.25);
      frames(d,13,(i,at)=>{
        const degrees=25+8*i,theta=degrees*Math.PI/180;
        const tx=x+r*Math.cos(theta),ty=y-r*Math.sin(theta);
        const kind=degrees<90?"Acute":"Obtuse";
        return [
          path(`M ${x} ${y} L ${tx} ${ty}`,"accent",undefined,at,0,12),
          text(450,366,`${kind} · ${degrees}°`,32,at),
        ];
      });
      text(450,451,"The opening changes. The hinge stays at the vertex.",27,.86);
      return;
    }
    case "tallies":
      text(450,59,"The fifth tally crosses the first four",35);
      for(let i=0;i<4;i++){
        const x=315+i*87,at=.23+i*.115;
        path(`M ${x} 162 V 321`,"accent",undefined,at,690,9);
        text(x,374,String(i+1),28,at+.08);
      }
      path("M 289 301 L 601 180","earth",undefined,.71,850,10);
      text(450,453,"One bundle represents five responses.",30,.86);
      return;
    case "factor_tree":
      text(450,59,"Break 12 into prime factors",36);
      circle(450,150,38,pale,"accent",.19);
      text(450,162,"12",32,.24,slate);
      path("M 427 183 L 310 234 M 473 183 L 590 234","earth",undefined,.34,690,5);
      circle(298,258,33,mint,"good",.42);
      circle(602,258,33,pale,"accent",.46);
      text(298,271,"2",32,.47,slate);
      text(602,271,"6",32,.50,slate);
      path("M 591 288 L 542 331 M 616 288 L 670 331","earth",undefined,.57,760,5);
      circle(522,357,31,mint,"good",.68);
      circle(687,357,31,mint,"good",.71);
      text(522,369,"2",31,.73,slate);
      text(687,369,"3",31,.77,slate);
      text(450,456,"12 = 2 × 2 × 3",32,.87);
      return;
    case "square_turn":{
      text(450,59,"A square matches again at each quarter turn",35);
      const x=450,y=247,r=119;
      path("M 366 163 H 534 V 331 H 366 Z","earth",undefined,.19,720,5);
      frames(d,17,(i,at)=>{
        const points=Array.from({length:4},(_,j)=>{
          const a=Math.PI*(.25+j*.5+i*.125);
          return `${x+r*Math.cos(a)} ${y+r*Math.sin(a)}`;
        });
        const mark=Math.PI*(.25+i*.125);
        return [
          path(`M ${points[0]} L ${points[1]} L ${points[2]} L ${points[3]} Z`,"good",undefined,at,0,7),
          circle(x+r*Math.cos(mark),y+r*Math.sin(mark),10,gold,"earth",at),
          text(450,402,`${i*22.5}°`,29,at),
        ];
      });
      text(450,454,"Square: 4 matches. Non-square rectangle: 2 matches.",27,.86);
      return;
    }
    case "token_pair":{
      text(450,59,"A positive and a negative token cancel",35);
      frames(d,11,(i,at)=>{
        if(i===10)return [text(450,289,"0",60,at)];
        const left=255+i*17,right=645-i*17;
        return [
          circle(left,251,42,gold,"earth",at),text(left,263,"+1",32,at,slate),
          circle(right,251,42,brick,"earth",at),text(right,263,"−1",32,at,slate),
        ];
      });
      text(450,450,"(+1) + (−1) = 0",34,.86);
      return;
    }
  }
}

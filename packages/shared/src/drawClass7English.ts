import type { evsDrawing } from "./drawEvsNature.js";
type Board = ReturnType<typeof evsDrawing>;
export const class7EnglishScenes = [
  "funny_clothes","parrot","paper_boats","tunnel","touch","spider","letter","clauses",
  "passive","determiner","door_alarm","river","summit","mangroves",
] as const;
type Scene = typeof class7EnglishScenes[number];
const sky="#D6E8F0", lake="#8FCADD", leaf="#ABCF8D", gold="#F2CC7F", cream="#FBF0D4", rose="#D48D86";
function frames(d:Board,total:number,draw:(i:number,at:number)=>string[]){
  let last:string[]=[];
  for(let i=0;i<total;i++){
    const at=.24+.53*i/(total-1);
    last.forEach(item=>d.hide(item,at));
    last=draw(i,at);
  }
}
function tree(d:Board,x:number,y:number,scale:number,at:number){
  d.path(`M ${x} ${y} v ${-87*scale} m 0 ${30*scale} l ${-29*scale} ${-29*scale}`,"earth",undefined,at,480,9*scale);
  for(const [dx,dy,r] of [[-21,-76,32],[21,-79,31],[0,-107,29]] as const)
    d.circle(x+dx*scale,y+dy*scale,r*scale,leaf,"good",at+.07);
}
function parrot(d:Board,x:number,y:number,at:number,wing:number){
  return [
    d.path(`M ${x-55} ${y+41} Q ${x-32} ${y+9} ${x-20} ${y-17} Q ${x-8} ${y-50} ${x+19} ${y-38} Q ${x+47} ${y-30} ${x+35} ${y-3} Q ${x+28} ${y+25} ${x-55} ${y+41} Z`,"good",leaf,at),
    d.path(`M ${x+29} ${y-30} Q ${x+57} ${y-30} ${x+45} ${y-5} L ${x+34} ${y-15} Z`,"earth",rose,at),
    d.path(`M ${x-31} ${y+21} Q ${x-12} ${y-22+wing} ${x+17} ${y+7}`,"good",undefined,at,0,4),
    d.circle(x+23,y-25,3,"#26384A","earth",at),
  ];
}
export function drawClass7English(scene:Scene,d:Board) {
  const {rect,path,circle,text,add,id}=d;
  switch(scene){
    case "funny_clothes":
      text(450,59,"A shoe on his head, hats on his feet",34);
      path("M 100 369 H 805 M 121 369 L 220 326 H 698 L 791 369","earth",undefined,.12,600,5);
      frames(d,8,(i,at)=>{
        const x=270+i*48, y=i%2*9;
        return [
          circle(x,183+y,25,cream,"earth",at),
          path(`M ${x-30} ${150+y} l 45 -4 l 10 -17 l 20 9 v 24 h -75 z`,"earth",rose,at),
          path(`M ${x-34} ${213+y} h 68 l 20 79 h -108 z`,"accent",sky,at),
          path(`M ${x-24} ${286+y} l -30 49 m 78 -49 l 31 49`,"earth",undefined,at,0,10),
          path(`M ${x-91} 349 h 72 l -13 -8 v -14 h -39 v 14 z M ${x+19} 349 h 76 l -15 -8 v -14 h -43 v 14 z`,"warm",gold,at),
        ];
      });
      return;
    case "parrot":
      text(450,61,"Polynesia flies from the window to the table",32);
      rect(120,123,251,174,sky,"accent",.13);
      path("M 244 123 V 297 M 120 210 H 371 M 434 333 H 760 M 457 333 V 411 M 731 333 V 411","earth",undefined,.19,700,8);
      frames(d,12,(i,at)=>parrot(d,205+i*40,258-65*Math.sin(i*Math.PI/11)+i*3,at,i%2?14:-17));
      return;
    case "paper_boats":
      text(450,61,"A paper boat carries a name downstream",34);
      rect(79,126,743,270,sky,"accent",.14);
      path("M 80 285 Q 282 211 461 272 Q 653 331 820 243 V 394 H 80 Z","accent",lake,.19,680);
      frames(d,11,(i,at)=>{
        const x=159+i*58,y=308+Math.sin(i*.6)*13;
        return [
          path(`M ${x-54} ${y} h 108 l -22 31 h -63 z M ${x-39} ${y} l 27 -43 l 43 43 z`,"earth",cream,at),
          path(`M ${x-18} ${y+10} h 35 m -31 7 h 27`,"earth",undefined,at,0,3),
          path(`M ${x-79} ${y+34} h 30 m 98 -10 h 20`,"accent",undefined,at,0,4),
        ];
      });
      text(450,452,"The child writes his name and his village on it.",27,.85);
      return;
    case "tunnel":
      text(450,59,"A steam engine bursts out of the tunnel",35);
      path("M 66 379 Q 134 97 413 103 Q 542 141 580 369 L 824 390 H 65 Z","good",leaf,.13,650);
      path("M 208 354 V 254 Q 208 165 299 165 Q 390 165 390 254 V 354 Z","earth","#384754",.17,680);
      path("M 215 349 H 805 M 210 379 H 805","earth",undefined,.23,650,7);
      frames(d,11,(i,at)=>{
        const x=239+i*44;
        return [
          d.rect(x,274,79,64,"#3B7F60","earth",at),
          d.rect(x+64,294,93,45,"#3D4A56","earth",at),
          path(`M ${x+131} 294 v -29 h 15 v 29 m -89 -20 v -16`,"earth",undefined,at,0,8),
          circle(x+27,351,14,gold,"earth",at),circle(x+103,351,14,gold,"earth",at),circle(x+142,351,11,gold,"earth",at),
          circle(x+128-i%3*11,229,12,"#EFF2EC","accent",at),circle(x+105-i%2*13,208,15,"#EFF2EC","accent",at),
        ];
      });
      return;
    case "touch":
      text(450,59,"Helen Keller describes what she feels",35);
      rect(90,124,216,266,"#E7EFCF","good",.16);
      rect(342,124,216,266,"#EFE8D8","earth",.22);
      rect(594,124,216,266,"#D6AE89","earth",.27);
      path("M 122 324 Q 135 169 269 171 Q 264 306 122 324 Z M 125 322 L 252 187 M 158 286 l -3 -51 m 34 23 l 45 -3 m -18 -28 l 0 -29","good",leaf,.35,890);
      for(let i=0;i<5;i++){
        path(`M ${362+i*16} ${172+i*33} h ${62+(i%2)*28}`,"earth",undefined,.43+i*.045,420,3);
        path(`M ${620+i*33} 146 q -16 63 5 107 t -2 107`,"earth",undefined,.51+i*.043,650,8);
      }
      text(198,446,"Leaf veins",26,.67);text(450,446,"Smooth birch",26,.75);text(702,446,"Rough pine",26,.82);
      return;
    case "spider":
      text(450,60,"The spider falls, then climbs again",35);
      path("M 112 107 H 791 M 458 109 L 395 167 M 458 109 L 519 167 M 458 109 V 179 M 424 143 Q 458 157 492 143 M 402 161 Q 458 188 514 161","earth",undefined,.14,710,4);
      frames(d,15,(i,at)=>{
        const y=[369,321,269,354,315,258,213,329,289,252,302,259,216,186,155][i]!;
        return [
          path(`M 458 109 V ${y}`,"accent",undefined,at,0,2),
          path(`M 451 ${y} l -24 -12 l -12 9 m 36 6 l -26 7 l -10 16 m 52 -26 l 24 -12 l 12 9 m -36 6 l 26 7 l 10 16`,"earth",undefined,at,0,4),
          circle(458,y,10,rose,"earth",at),circle(458,y-12,6,gold,"earth",at),
        ];
      });
      text(450,448,"At last it reaches its web.",28,.84);
      return;
    case "letter":
      text(450,59,"Put the parts of a formal letter in order",34);
      rect(198,99,506,344,cream,"earth",.12);
      ["Sender’s address and date","Receiver’s address","Subject","Greeting","Body","Closing and signature"].forEach((label,i)=>{
        const y=130+i*50,at=.24+i*.098;
        rect(228,y,444,37,i%2?sky:"#FAE2AF","earth",at);
        text(450,y+26,label,25,at+.04,"#233547");
      });
      return;
    case "clauses":
      text(450,62,"Hear the difference between the two clauses",34);
      rect(103,171,290,117,sky,"accent",.20);
      text(248,240,"I play",39,.28,"#203749");
      text(248,343,"Can stand alone",27,.53);
      rect(424,171,372,117,cream,"earth",.42);
      text(610,240,"when she reads",38,.47,"#203749");
      text(610,343,"Depends on the main clause",25,.71);
      path("M 245 302 v 16 m 367 -16 v 16","good",undefined,.70,410,4);
      return;
    case "passive":
      text(450,61,"Who acts? What receives the action?",34);
      rect(144,130,612,112,sky,"accent",.15);
      text(450,184,"The boy broke the window.",37,.28,"#243849");
      text(450,224,"Active voice",22,.35,"#243849");
      rect(144,288,612,112,cream,"earth",.53);
      text(450,342,"The window was broken by the boy.",31,.64,"#243849");
      text(450,384,"Passive voice",22,.76,"#243849");
      return;
    case "determiner":
      text(450,60,"A determiner comes before a noun",35);
      for(const [i,word] of ["a","the","my"].entries()){
        const y=120+i*104,at=.17+i*.18;
        rect(220,y,199,71,cream,"earth",at);
        text(320,y+48,word,36,at+.06,"#273649");
        rect(446,y,230,71,sky,"accent",at+.09);
        text(561,y+48,"book",36,at+.13,"#273649");
      }
      return;
    case "door_alarm":
      text(450,56,"What happens when Anand’s door opens?",35);
      rect(233,121,320,271,cream,"earth",.15);
      path("M 265 378 V 139 H 505 V 378","earth",undefined,.19,510,8);
      frames(d,9,(i,at)=>{
        const top=165+(i>3?(i-3)*40:0);
        return [
          path(`M 270 148 L ${482-i*19} ${146+i*11} V ${376-i*8} L 270 371 Z`,"good",leaf,at),
          path(`M 448 ${top} q 35 -16 48 10 q 4 31 -27 36 q -31 -3 -21 -46 z`,"accent",lake,at),
        ];
      });
      path("M 532 160 H 654 V 202 M 620 226 L 632 218 M 676 218 L 693 226","earth",undefined,.37,490,5);
      path("M 637 244 Q 642 208 654 208 Q 670 208 675 244 Z","earth",gold,.55,410);
      text(450,451,"The bell rings and the bag falls.",27,.85);
      return;
    case "river":
      text(450,60,"Jahnavi stops beside the river",35);
      rect(75,115,746,292,sky,"accent",.12);
      path("M 76 332 Q 260 207 420 300 Q 587 233 820 322 V 405 H 76 Z","good",leaf,.18,650);
      path("M 76 348 Q 311 282 454 334 Q 628 385 820 322 V 405 H 76 Z","accent",lake,.28,700);
      for(let i=0;i<6;i++)path(`M ${689+i*13} 309 q -14 -72 -3 -135`,"good",undefined,.29+i*.025,770,4);
      circle(351,256,22,cream,"earth",.32);
      path("M 332 278 h 34 l 17 46 h -67 z M 320 322 l -24 16 h 60","earth",rose,.38,650);
      frames(d,10,(i,at)=>[path(`M ${132+i*51} ${354+i%2*13} q 41 -11 85 -3`,"accent",undefined,at,0,5)]);
      text(450,452,"Then she hears a quiet voice.",27,.83);
      return;
    case "summit":
      text(450,60,"Arunima Sinha reaches the summit",35);
      path("M 80 383 L 251 226 L 327 279 L 513 115 L 819 383 Z","accent",sky,.16,800);
      path("M 397 214 L 513 115 L 623 209 L 552 181 L 529 211 L 488 169 Z","accent","#F7F1D9",.29,690);
      frames(d,12,(i,at)=>{
        const x=242+i*24, y=344-i*18;
        return [circle(x,y-20,9,rose,"earth",at),path(`M ${x} ${y-10} v 21 m 0 -15 l 15 4 m -15 11 l -11 14 m 11 -14 l 12 10`,"earth",undefined,at,0,6)];
      });
      text(450,449,"Mount Everest, 2013",28,.84);
      return;
    case "mangroves":
      text(450,60,"A small boat in the Sundarbans",35);
      rect(83,125,734,272,sky,"accent",.14);
      path("M 84 287 H 817 V 395 H 84 Z","accent",lake,.23,690);
      for(const [i,x] of [153,227,647,736].entries()){
        tree(d,x,303,.85,.24+i*.053);
        path(`M ${x-23} 331 q 1 -31 23 -51 q 25 20 31 51 M ${x-3} 278 l -32 33`,"earth",undefined,.36+i*.051,700,5);
      }
      frames(d,10,(i,at)=>{
        const x=311+i*29,y=330-i%2*5;
        return [path(`M ${x-45} ${y} h 92 q -11 24 -45 24 q -35 0 -47 -24 Z`,"earth",gold,at),
          circle(x,y-20,8,rose,"earth",at),path(`M ${x-4} ${y-11} l 18 17 l 22 10`,"earth",undefined,at,0,5)];
      });
      text(450,448,"Mangroves grow along the waterways.",27,.83);
      return;
  }
}

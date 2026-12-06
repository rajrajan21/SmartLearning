import type { BoardObject, ClassAction } from "./classroom.js";

type Stage = "fair" | "look" | "match" | "symmetry" | "tiles" | "repeat" | "examples";
const titles = {
 fair:"At the Surajkund fair", look:"What can you spot at the fair?", match:"Which parts match on both sides?",
 symmetry:"The gate has a line of symmetry", tiles:"Patterns on the floor and gate",
 repeat:"A pattern repeats in the same order",examples:"Repeating shapes, colours and numbers",
};

export function drawFairPatterns(stage:Stage,objects:BoardObject[],actions:ClassAction[],id:(prefix:string)=>string){
  function add(object:BoardObject,at=0,ms=0){
    objects.push(object);actions.push({do:ms?"draw":"show",target:object.id,at,ms});
  }
  function text(x:number,y:number,value:string,size=26,at=0){
    add({kind:"text",id:id("fairText"),x,y,text:value,size,color:"ink",anchor:"middle"},at);
  }
  function box(x:number,y:number,w:number,h:number,fill:string,at=0){
    add({kind:"rect",id:id("fairTile"),x,y,w,h,rx:4,fill,stroke:"accent",width:3},at);
  }
  function circle(x:number,y:number,r:number,fill:string,at=0){
    add({kind:"circle",id:id("fairCircle"),cx:x,cy:y,r,fill,stroke:"good",width:3},at);
  }
  const green="#9CCEB3",gold="#F4CB7C",rose="#E6AB96",blue="#AEC8F1";
  text(450,63,titles[stage],37);
  if(stage==="fair"||stage==="look"||stage==="match"||stage==="symmetry"){
    add({kind:"path",id:id("fairArch"),d:"M 310 350 L 310 214 C 310 87 590 87 590 214 L 590 350",stroke:"earth",width:13});
    for(const [i,x] of [310,590].entries()){
      const at=stage==="match"||stage==="symmetry"?0.16+i*0.18:0.12;
      box(x-31,211,62,138,rose,at);
      circle(x,173,20,gold,at);
      box(x-47,342,94,23,green,at);
    }
    if(stage==="fair"||stage==="look"){
      for(const [i,x] of [159,741].entries()){
        const at=0.25+i*0.14;
        box(x-52,258,104,82,blue,at);
        add({kind:"poly",id:id("fairRoof"),points:[[x-62,260],[x,195],[x+62,260]],fill:gold,stroke:"warm",width:4},at);
      }
      for(let i=0;i<8;i++)box(301+38*i,375,38,18,i%2?gold:green,0.38+i*0.02);
      text(450,452,stage==="look"?"Look for the gate, stalls and coloured tiles.":"Soni and Avi visit a mela.",29,0.56);
    }else{
      add({kind:"line",id:id("mirrorLine"),x1:450,y1:117,x2:450,y2:370,stroke:"warm",width:5},0.46,450);
      text(450,432,stage==="match"?"Compare the left and right halves.":"Each half is a mirror image of the other.",30,0.68);
    }
    return;
  }
  const repeated=stage==="repeat";
  const rowCount=stage==="examples"?3:2;
  for(let row=0;row<rowCount;row++)for(let col=0;col<8;col++){
    const x=175+76*col,y=151+101*row,at=0.12+0.23*row+0.044*col;
    if(stage==="examples"&&row===2){text(x,y+38,col%2?"5":"2",37,at);continue;}
    if(stage==="examples"&&row===0&&col%2){circle(x,y+24,22,gold,at);continue;}
    box(x-23,y,46,46,(row+col)%2?gold:green,at);
  }
  if(repeated)text(450,419,"Green, gold, green, gold…",34,0.75);
}

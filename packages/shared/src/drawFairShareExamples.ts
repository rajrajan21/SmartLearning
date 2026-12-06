import type { BoardObject, ClassAction } from "./classroom.js";

function board(objects: BoardObject[],actions: ClassAction[],id:(prefix:string)=>string){
  function add(object:BoardObject,at=0,ms=0){
    objects.push(object);actions.push({do:ms?"draw":"show",target:object.id,at,ms});
  }
  return {
    text(x:number,y:number,value:string,size=28,at=0,color="ink"){add({kind:"text",id:id("fractionText"),x,y,text:value,size,color,anchor:"middle"},at);},
    rect(x:number,y:number,w:number,h:number,fill:string|undefined,at=0){add({kind:"rect",id:id("shareBox"),x,y,w,h,rx:8,stroke:"accent",fill,width:3},at);},
    circle(x:number,y:number,r:number,at=0){add({kind:"circle",id:id("shareCounter"),cx:x,cy:y,r,stroke:"earth",fill:"#ECA966",width:2},at);},
    fold(x1:number,y1:number,x2:number,y2:number,at=0){add({kind:"line",id:id("foldLine"),x1,y1,x2,y2,stroke:"warm",width:5},at,480);},
  };
}

export function drawFractionGroups(groups:2|4,groupSize:number,objects:BoardObject[],actions:ClassAction[],id:(prefix:string)=>string){
  const {text,rect,circle}=board(objects,actions,id);
  const total=groups*groupSize;
  const groupWord=groups===2?"Half":"A quarter";
  text(450,66,`${groupWord} of ${total}`,41);
  const pitch=groups===2?333:192, width=pitch-28, left=(900-groups*pitch)/2;
  for(let g=0;g<groups;g++){
    const x=left+g*pitch, y=145, at=0.10+g*0.14;
    rect(x,y,width,169,g===0?"#E7F2E2":"#EEF4FC",at);
    for(let i=0;i<groupSize;i++){
      const rows=groupSize>4?2:1, cols=Math.ceil(groupSize/rows);
      const spacing=Math.min(48,width/(cols+1));
      const cx=x+width/2+(i%cols-(cols-1)/2)*spacing;
      const cy=y+66+(Math.floor(i/cols)-(rows-1)/2)*47;
      circle(cx,cy,15,at+0.04+i*0.026);
    }
    text(x+width/2,284,`${groupSize} in each group`,23,at+0.28);
  }
  text(450,432,`${total} ÷ ${groups} = ${groupSize}`,48,0.81,"good");
}

type FoldStage="whole"|"middle"|"square"|"diagonal"|"quarters";
export function drawPaperFolds(stage:FoldStage,objects:BoardObject[],actions:ClassAction[],id:(prefix:string)=>string){
  const {text,rect,fold}=board(objects,actions,id);
  const square=stage==="square"||stage==="diagonal"||stage==="quarters";
  const w=square?226:338,h=square?226:164,x=450-w/2,y=246-h/2;
  const headings={whole:"Start with a rectangular sheet",middle:"Fold into two equal halves",square:"Start with a square sheet",diagonal:"A square can fold along a diagonal",quarters:"Two folds make four equal parts"};
  text(450,64,headings[stage],38);rect(x,y,w,h,"#DCE8F6",0.12);
  if(stage==="middle"||stage==="quarters")fold(450,y,450,y+h,0.26);
  if(stage==="quarters")fold(x,246,x+w,246,0.56);
  if(stage==="diagonal")fold(x,y+h,x+w,y,0.32);
  if(stage==="middle"||stage==="diagonal")text(450,430,"Both halves match",33,0.68,"good");
  if(stage==="quarters")text(450,430,"4 equal parts · each part is a quarter",31,0.80,"good");
}

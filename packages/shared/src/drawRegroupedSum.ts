import type { BoardObject, ClassAction } from "./classroom.js";

type Stage = "order" | "regroup" | "ones" | "tens" | "hundreds" | "answer";
const titles = {
  order:"Add ones, then tens, then hundreds",
  regroup:"Ten ones can be regrouped as one ten",
  ones:"Add the ones",
  tens:"Add the tens and the carried ten",
  hundreds:"Add the hundreds and the carried hundred",
  answer:"The exact sum",
};

export function drawRegroupedSum(stage: Stage, objects: BoardObject[], actions: ClassAction[], id: (prefix: string) => string) {
  function show(object: BoardObject, at = 0, ms = 0) {
    objects.push(object);
    actions.push({do:ms?"draw":"show",target:object.id,at,ms});
  }
  function text(x: number,y: number,value: string,size: number,at=0,color="ink"){
    show({kind:"text",id:id("sumText"),x,y,text:value,size,color,anchor:"middle"},at);
  }
  text(450,58,titles[stage],34);
  if(stage==="regroup"){
    for(let i=0;i<10;i++){
      show({kind:"circle",id:id("sumOne"),cx:180+(i%5)*43,cy:209+56*Math.floor(i/5),r:13,stroke:"accent",fill:"#AFCCF7",width:3},0.1+i*0.028);
    }
    show({kind:"arrow",id:id("regroupArrow"),x1:418,y1:236,x2:575,y2:236,stroke:"good",width:5},0.41,440);
    show({kind:"rect",id:id("sumTen"),x:628,y:151,w:31,h:168,rx:4,stroke:"good",fill:"#A8D8B8",width:3},0.64);
    text(266,365,"10 ones",32);
    text(643,365,"1 ten",32,0.64);
    return;
  }
  const columns = [321,450,579];
  const labels=["Hundreds","Tens","Ones"];
  labels.forEach((label,i)=>text(columns[i]!,112,label,25));
  const active=stage==="ones"?2:stage==="tens"?1:stage==="hundreds"?0:-1;
  if(active>=0)show({kind:"rect",id:id("sumColumn"),x:columns[active]!-53,y:133,w:106,h:264,rx:13,stroke:"accent",width:3});
  const left=["3","4","5"],right=["2","8","9"];
  for(let i=0;i<3;i++){
    text(columns[i]!,225,left[i]!,52);
    text(columns[i]!,300,right[i]!,52);
  }
  text(230,300,"+",46);
  show({kind:"line",id:id("sumRule"),x1:254,y1:324,x2:643,y2:324,stroke:"ink",width:4});
  if(stage==="order"){text(450,418,"Start at the right",31,0.4,"accent");return;}
  text(579,382,"4",53,stage==="ones"?0.54:0,"good");
  if(stage!=="ones")text(450,382,"3",53,stage==="tens"?0.52:0,"good");
  if(stage==="hundreds"||stage==="answer")text(321,382,"6",53,stage==="hundreds"?0.5:0,"good");
  text(450,171,"1",31,stage==="ones"?0.72:0,"accent");
  if(stage!=="ones")text(321,171,"1",31,stage==="tens"?0.72:0,"accent");
  const notes={ones:"14 ones = 1 ten + 4 ones",tens:"13 tens = 1 hundred + 3 tens",hundreds:"6 hundreds",answer:"345 + 289 = 634"};
  text(450,465,notes[stage],29,0.76);
}

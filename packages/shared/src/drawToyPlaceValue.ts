import type { BoardObject, ClassAction } from "./classroom.js";

type Stage = "collection" | "one_ten" | "bundle" | "34" | "compare" | "45" | "54_45" | "63_61";
const titles = {
  collection: "Count a large toy collection in groups",
  one_ten: "Ten ones make one ten",
  bundle: "Bundle ten toys into one group",
  "34": "Three bundles and four loose toys",
  compare: "Compare two-digit numbers",
  "45": "45 is four tens and five ones",
  "54_45": "Compare the tens first",
  "63_61": "When the tens match, compare the ones",
};
export function drawToyPlaceValue(stage:Stage,objects:BoardObject[],actions:ClassAction[],id:(prefix:string)=>string){
  function add(object:BoardObject,at=0,ms=0){
    objects.push(object);actions.push({do:ms?"draw":"show",target:object.id,at,ms});
  }
  function text(x:number,y:number,value:string,size=29,at=0,color="ink"){
    add({kind:"text",id:id("toyCountText"),x,y,text:value,size,color,anchor:"middle"},at);
  }
  function rect(x:number,y:number,w:number,h:number,fill:string|undefined,at=0,ms=0){
    add({kind:"rect",id:id("toyCountBox"),x,y,w,h,rx:5,fill,stroke:"accent",width:3},at,ms);
  }
  function car(x:number,y:number,at:number){
    add({kind:"path",id:id("toyCar"),d:`M ${x-20} ${y+7} L ${x-17} ${y-6} L ${x-9} ${y-6} L ${x-5} ${y-15} L ${x+10} ${y-15} L ${x+16} ${y-6} L ${x+21} ${y-4} L ${x+21} ${y+7} Z`,stroke:"earth",fill:"#E5AB6D",width:2},at);
    for(const side of [-1,1])add({kind:"circle",id:id("toyWheel"),cx:x+side*12,cy:y+8,r:5,fill:"ink",stroke:"ink",width:1},at);
  }
  function tokens(x:number,y:number,tens:number,ones:number,at:number){
    for(let i=0;i<tens;i++)rect(x+i*26,y,17,55,"#A7D6BF",at+0.026*i);
    for(let i=0;i<ones;i++)rect(x+201+i*21,y+21,13,13,"#E6BB83",at+0.16+0.021*i);
  }
  text(450,62,titles[stage],36);
  if(stage==="collection"||stage==="one_ten"||stage==="bundle"){
    const count=stage==="collection"?14:10;
    for(let i=0;i<count;i++)car(214+(i%7)*77,170+Math.floor(i/7)*94,0.09+i*0.033);
    if(stage==="collection"){text(450,410,"Which toys could we count together?",28,0.62);return;}
    rect(172,127,546,173,undefined,0.53,440);
    text(450,405,"10 ones = 1 ten",36,0.76,"good");
    return;
  }
  if(stage==="34"){
    for(let i=0;i<3;i++){
      const x=90+i*169,at=0.12+i*0.13;
      rect(x,157,123,98,"#D9EDE2",at);text(x+62,216,"10",39,at);
    }
    for(let i=0;i<4;i++)car(661+i*47,210,0.54+i*0.037);
    text(320,338,"3 bundles",29,0.47);
    text(731,338,"4 loose toys",29,0.67);
    text(450,431,"30 + 4 = 34",44,0.76,"good");
    return;
  }
  if(stage==="compare"){
    text(450,200,"Tens first",54,0.14,"accent");
    text(450,307,"If the tens match, compare the ones.",34,0.53);
    return;
  }
  text(360,133,"Tens",27);
  text(570,133,"Ones",27);
  const rows=stage==="45"?[45]:stage==="54_45"?[54,45]:[63,61];
  rows.forEach((value,i)=>{
    const y=175+i*101,at=0.14+i*0.28;
    text(158,y+43,String(value),49,at,"accent");
    tokens(292,y,Math.floor(value/10),value%10,at);
  });
  const equation=stage==="45"?"40 + 5 = 45":stage==="54_45"?"54 > 45":"63 > 61";
  text(450,431,equation,45,0.76,"good");
}

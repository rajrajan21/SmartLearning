import type { BoardObject, ClassAction } from "./classroom.js";

type Stage = "visit" | "marbles" | "hidden" | "sweet_parts" | "sweet_total" | "sweet_left" | "cards" | "card_fact" | "word_story" | "read_twice";
const headings = {
  visit: "At Nani Maa’s house", marbles: "The hidden-marbles trick", hidden: "Find the hidden marbles",
  sweet_parts: "Nandini and Chirag share their sweets", sweet_total: "Put both groups together",
  sweet_left: "How many sweets are left?", cards: "The number-card game",
  card_fact: "Three cards can make a number fact", word_story: "A story with numbers", read_twice: "Read the problem twice",
};

export function drawNaniNumberStories(stage: Stage, objects: BoardObject[], actions: ClassAction[], id: (prefix:string)=>string) {
  function add(object:BoardObject,at=0,ms=0){
    objects.push(object);actions.push({do:ms?"draw":"show",target:object.id,at,ms});
  }
  function text(x:number,y:number,value:string,size=28,at=0,color="ink"){
    add({kind:"text",id:id("naniText"),x,y,text:value,size,color,anchor:"middle"},at);
  }
  function box(x:number,y:number,w:number,h:number,fill:string,at=0){
    add({kind:"rect",id:id("naniCard"),x,y,w,h,rx:9,stroke:"accent",fill,width:3},at);
  }
  function dot(x:number,y:number,at:number,fill="#E4AE6A"){
    add({kind:"circle",id:id("naniDot"),cx:x,cy:y,r:17,stroke:"earth",fill,width:3},at);
  }
  function strike(x:number,y:number,at:number){
    add({kind:"line",id:id("naniStrike"),x1:x-14,y1:y+14,x2:x+14,y2:y-14,stroke:"warm",width:4},at,240);
  }
  text(450,64,headings[stage],35);
  if(stage==="visit"){
    add({kind:"path",id:id("naniHouse"),d:"M 326 235 L 450 125 L 574 235 M 351 213 L 351 359 L 549 359 L 549 213",stroke:"earth",width:8},0.14,580);
    box(416,264,68,95,"#D6B591",0.41);
    text(450,431,"Chirag and Nandini visit Nani Maa.",31,0.55);
    return;
  }
  if(stage==="cards"||stage==="card_fact"){
    for(let i=0;i<3;i++){
      const x=218+i*185,at=0.12+i*0.21;
      box(x,153,94,128,stage==="cards"?"#CADAF2":"#F8E0AF",at);
      text(x+47,231,stage==="cards"?"?":["2","4","6"][i]!,54,at);
    }
    if(stage==="card_fact")text(450,418,"2 + 4 = 6",48,0.7,"good");
    return;
  }
  if(stage==="word_story"||stage==="read_twice"){
    box(175,131,550,235,"#E9E3D6");
    text(450,208,"First, picture what happens.",34,0.14);
    text(450,295,"Then check what the question asks.",34,0.49);
    return;
  }
  if(stage==="marbles"||stage==="hidden"){
    for(let i=0;i<(stage==="hidden"?12:6);i++)dot(219+i%6*60,155+Math.floor(i/6)*86,0.13+i*0.025,"#A7C9DE");
    box(633,116,135,160,"#BF9871",0.49);
    text(700,204,stage==="hidden"?"3 hidden":"Hidden?",27,0.59);
    text(380,345,stage==="hidden"?"12 on the table":"Marbles on the table",30,0.47);
    if(stage==="hidden")text(450,428,"15 − 12 = 3",45,0.75,"good");
    return;
  }
  const left=stage==="sweet_left";
  for(let i=0;i<7;i++)dot(180+i*89,176,0.1+i*0.028);
  for(let i=0;i<5;i++)dot(268+i*89,283,0.36+i*0.036,"#E5C58E");
  if(left)for(let i=0;i<5;i++)strike(268+i*89,283,0.54+i*0.056);
  text(450,427,stage==="sweet_parts"?"Nandini has 7 · Chirag has 5":left?"12 − 5 = 7 left":"7 + 5 = 12 altogether",35,0.81,"good");
}

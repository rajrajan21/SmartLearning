import type { BoardObject, ClassAction } from "./classroom.js";

type Stage = "intro" | "saplings" | "parts" | "jump" | "money" | "exchange";

export function drawRupeePlaceValue(stage: Stage, objects: BoardObject[], actions: ClassAction[], id: (prefix: string)=>string) {
  function add(object:BoardObject,at=0,ms=0) {
    objects.push(object);
    actions.push({do:ms?"draw":"show",target:object.id,at,ms});
  }
  function text(x:number,y:number,value:string,size:number,at=0,color="ink") {
    add({kind:"text",id:id("rupeeText"),x,y,text:value,size,color,anchor:"middle"},at);
  }
  function box(x:number,y:number,w:number,h:number,fill:string,at=0) {
    add({kind:"rect",id:id("rupeeBox"),x,y,w,h,rx:5,fill,stroke:"good",width:3},at);
  }
  function line(x1:number,y1:number,x2:number,y2:number,at=0) {
    add({kind:"line",id:id("rupeeLine"),x1,y1,x2,y2,stroke:"ink",width:3},at);
  }
  const headings={intro:"Give and Take",saplings:"Kishan’s saplings",parts:"Show the parts and the total",jump:"Add 52 on the number line",money:"The places have values in money too",exchange:"Exchange ten ₹10 notes for one ₹100 note"};
  text(450,67,headings[stage],36);
  if(stage==="intro"){
    text(450,256,"Add and subtract in real stories",41,0.22,"accent");
    return;
  }
  if(stage==="saplings"||stage==="parts"){
    const y=223;
    box(98,y,612,83,"#DEF0E6",0.1);
    box(710,y,87,83,"#FBE3AD",0.41);
    text(404,275,"364",47,0.17);
    text(754,275,"52",42,0.46);
    text(404,183,"Saplings already there",27);
    text(754,183,"More",26,0.39);
    if(stage==="parts"){
      line(98,346,797,346,0.49);
      line(98,333,98,355,0.49);
      line(797,333,797,355,0.49);
      text(450,415,"416 saplings in all",36,0.67,"good");
    }
    return;
  }
  if(stage==="jump"){
    const x=(n:number)=>100+(n-364)*700/52,y=300;
    line(x(364),y,x(416),y);
    text(x(364),351,"364",28);
    text(x(404),351,"404",28,0.59);
    text(x(416),351,"416",28,0.83);
    for(let i=0;i<6;i++){
      const a=364+10*i,b=i===5?416:a+10,c=(x(a)+x(b))/2,at=0.12+i*0.105;
      add({kind:"path",id:id("saplingHop"),d:`M ${x(a)} 291 Q ${c} ${i===5?251:170} ${x(b)} 291`,stroke:i===5?"warm":"accent",width:4},at,310);
      text(c,i===5?260:218,i===5?"+2":"+10",22,at+0.04,"accent");
    }
    return;
  }
  if(stage==="money"){
    box(113,196,171,90,"#D0E6DE",0.13);text(198,252,"₹100",39,0.13);text(198,350,"One hundred",27,0.15);
    box(365,196,171,90,"#F6E4BE",0.34);text(450,252,"₹10",39,0.34);text(450,350,"One ten",27,0.36);
    add({kind:"circle",id:id("oneRupee"),cx:702,cy:242,r:47,stroke:"earth",fill:"#F6D47A",width:3},0.58);
    text(702,253,"₹1",39,0.58);text(702,350,"One unit",27,0.60);
    return;
  }
  for(let i=0;i<10;i++){
    const x=95+(i%5)*75,y=157+Math.floor(i/5)*77,at=0.07+i*0.036;
    box(x,y,64,48,"#F6E4BE",at);text(x+32,y+31,"₹10",23,at);
  }
  add({kind:"arrow",id:id("exchangeArrow"),x1:495,y1:217,x2:599,y2:217,stroke:"accent",width:5},0.51,420);
  box(624,165,165,97,"#D0E6DE",0.70);text(706,225,"₹100",38,0.70);
  text(450,406,"10 × ₹10 = ₹100",36,0.82,"good");
}

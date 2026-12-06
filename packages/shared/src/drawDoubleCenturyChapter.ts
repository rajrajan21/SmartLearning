import type { BoardObject, ClassAction } from "./classroom.js";

type Stage = "37" | "pot" | "pairs" | "35_more" | "place_values" | "to_200" | "neighbours";

export function drawDoubleCenturyChapter(stage: Stage, objects: BoardObject[], actions: ClassAction[], id: (prefix: string) => string) {
  function add(object: BoardObject, at = 0, ms = 0) {
    objects.push(object);
    actions.push({ do: ms ? "draw" : "show", target: object.id, at, ms });
  }
  function text(x: number, y: number, value: string, size: number, at = 0, color = "ink") {
    add({ kind: "text", id: id("chapterText"), x, y, text: value, size, anchor: "middle", color }, at);
  }
  function line(x1: number, y1: number, x2: number, y2: number, width: number, at = 0, color = "ink") {
    add({ kind: "line", id: id("chapterLine"), x1, y1, x2, y2, stroke: color, width }, at);
  }
  function bundle(x: number, y: number, at: number) {
    for (let i = 0; i < 10; i++) line(x+i*3, y, x+i*3, y+45, 2, at, "earth");
    add({ kind: "rect", id: id("chapterBundle"), x:x-3,y:y+19,w:33,h:7,stroke:"accent",width:2 }, at);
  }
  function sticks(x: number, y: number, count: number, at: number) {
    for (let i = 0; i < count; i++) line(x+i*15, y, x+i*15, y+45, 4, at+i*0.018, "earth");
  }
  function hundred(x: number, y: number, at: number) {
    add({ kind: "rect", id: id("chapterHundred"), x,y,w:102,h:44,rx:9,stroke:"earth",fill:"#E5BD91",width:3 }, at);
    text(x+51,y+30,"100",24,at);
  }
  function jump(from: number, to: number, min: number, max: number, y: number, at: number) {
    const point = (n: number) => 116+(n-min)*668/(max-min);
    const a = point(from), b = point(to);
    line(116,y,784,y,3);
    for (const n of [...new Set([min,from,to,max])].sort((a,b)=>a-b)) {
      const x=point(n);
      line(x,y-9,x,y+9,3);
      text(x,y+40,String(n),25);
    }
    add({ kind:"path",id:id("chapterJump"),d:`M ${a} ${y-10} Q ${(a+b)/2} ${y-102} ${b} ${y-10}`,stroke:"accent",width:5 },at,500);
    add({ kind:"poly",id:id("chapterJumpTip"),points:[[b,y-10],[b-12,y-33],[b-19,y-17]],stroke:"accent",fill:"accent",width:2 },at+0.14);
    text((a+b)/2,y-73,`+${to-from}`,27,at+0.14,"accent");
  }

  if (stage === "37" || stage === "place_values") {
    const examples = stage === "37" ? [{ value:37,h:0,t:3,o:7 }] : [{ value:123,h:1,t:2,o:3 },{ value:104,h:1,t:0,o:4 }];
    text(450,62,"Bundles and loose sticks",36);
    text(245,132,"Hundreds",25);
    text(467,132,"Tens",25);
    text(706,132,"Ones",25);
    examples.forEach(({value,h,t,o},i)=>{
      const y=186+i*121,at=0.12+i*0.43;
      text(83,y+32,String(value),39,at,"accent");
      if(h)hundred(194,y,at+0.04);
      else text(245,y+31,"0",26,at+0.04);
      if(t)for(let j=0;j<t;j++)bundle(401+j*48,y,at+0.12+j*0.03);
      else text(467,y+31,"0",26,at+0.12);
      sticks(661,y,o,at+0.24);
    });
    if(stage==="37")text(450,350,"30 + 7 = 37",40,0.70);
    return;
  }
  if (stage === "pot") {
    text(450,64,"The talking pot says the next number",34);
    add({kind:"path",id:id("chapterPot"),d:"M 391 199 Q 417 229 382 279 Q 366 332 424 350 L 476 350 Q 534 332 518 279 Q 483 229 509 199 Z",fill:"#CF9069",stroke:"earth",width:5});
    add({kind:"path",id:id("chapterPotRim"),d:"M 391 199 C 391 179 509 179 509 199 C 509 215 391 215 391 199 Z",fill:"#785340",stroke:"earth",width:4});
    text(228,167,"You say",26);
    text(671,167,"The pot says",26);
    text(228,243,"39",53,0.29);
    text(671,243,"40",53,0.43,"good");
    text(228,338,"63",53,0.57);
    text(671,338,"64",53,0.74,"good");
    return;
  }
  if (stage === "pairs" || stage === "neighbours") {
    text(450,65,stage==="pairs"?"Different ways to make 100":"One less and one more",36);
    const rows=stage==="pairs"?["70 + 30 = 100","60 + 40 = 100","45 + 55 = 100"]:["159  ←  160  →  161","128  ←  129  →  130"];
    rows.forEach((row,i)=>text(450,180+92*i,row,44,0.13+i*0.26,"accent"));
    return;
  }
  if (stage === "35_more") {
    text(450,67,"Jump 35 more from 65",36);
    jump(65,100,0,100,292,0.39);
    text(450,415,"65 + 35 = 100",36,0.69);
    return;
  }
  text(450,65,"Two ways to jump to 200",36);
  jump(150,200,140,200,220,0.16);
  jump(140,200,140,200,383,0.55);
}

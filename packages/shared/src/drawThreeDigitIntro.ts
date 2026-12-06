import type { BoardObject, ClassAction } from "./classroom.js";

type Stage = "intro" | "garden" | "claim" | "places" | "tiles";

export function drawThreeDigitIntro(stage: Stage, objects: BoardObject[], actions: ClassAction[], id: (prefix: string) => string) {
  function add(object: BoardObject, at = 0, ms = 0) {
    objects.push(object);
    actions.push({ do: ms ? "draw" : "show", target: object.id, at, ms });
  }
  function text(x: number,y: number,value: string,size: number,at = 0,color = "ink") {
    add({kind:"text",id:id("placeText"),x,y,text:value,size,anchor:"middle",color},at);
  }
  function tile(x: number,y: number,w: number,h: number,fill: string,at: number) {
    add({kind:"rect",id:id("placeTile"),x,y,w,h,rx:3,stroke:"ink",fill,width:1.5},at);
  }
  if (stage === "intro") {
    text(450,95,"House of Hundreds Two",45);
    text(450,250,"Hundreds · Tens · Ones",42,0.36,"accent");
    return;
  }

  if (stage === "garden" || stage === "claim") {
    text(450,65,stage==="garden"?"Akbar and Birbal watch the crows":"Birbal says there are 963 crows",37);
    add({kind:"path",id:id("garden"),d:"M 76 373 Q 244 343 413 369 Q 585 345 824 366",stroke:"good",width:5});
    add({kind:"path",id:id("tree"),d:"M 662 367 L 672 216 L 626 162 M 672 236 L 710 165",stroke:"earth",width:12});
    for (const [cx,cy] of [[603,147],[657,114],[704,140],[744,162]]) {
      add({kind:"circle",id:id("treeCrown"),cx:cx!,cy:cy!,r:48,stroke:"good",fill:"#75B99F",width:3});
    }
    if(stage==="garden") {
      text(249,290,"Akbar",29);
      text(401,290,"Birbal",29);
      for(const x of [249,401]) {
        add({kind:"circle",id:id("walkerHead"),cx:x,cy:211,r:16,stroke:"earth",fill:"#E5B385",width:2});
        add({kind:"path",id:id("walker"),d:`M ${x} 228 L ${x} 258 M ${x-15} 244 L ${x} 231 L ${x+16} 238 M ${x-14} 275 L ${x} 258 L ${x+14} 275`,stroke:"accent",width:5});
      }
    }
    for(let i=0;i<4;i++){
      const x=161+110*i,y=118+i%2*35;
      add({kind:"path",id:id("crowWing"),d:`M ${x-18} ${y+8} Q ${x-7} ${y-8} ${x} ${y+9} Q ${x+10} ${y-8} ${x+19} ${y+5}`,stroke:"ink",width:4},0.17+i*0.13,250);
    }
    if(stage==="claim"){
      text(318,272,"963",96,0.33,"accent");
      text(318,327,"Birbal’s answer",29,0.47);
    }
    return;
  }

  const legend = ["Hundreds","Tens","Ones"];
  const palette = ["#B6D8D0","#F4CE8E","#C5D6F9"];
  const value = stage==="places"?[9,6,3]:[8,3,2];
  text(450,62,stage==="places"?"The places in 963":"Example: build 832 with tiles",36);
  legend.forEach((name,i)=>{
    const centre=201+i*249, at=0.14+i*0.23, count=value[i]!;
    text(centre,129,name,27);
    for(let j=0;j<count;j++){
      const col=j%3,row=Math.floor(j/3);
      const w=[40,11,13][i]!,h=[40,40,13][i]!;
      tile(centre-62+col*51+(40-w)/2,159+row*53,w,h,palette[i]!,at+j*0.014);
    }
    text(centre,389,String(count),39,at+0.14,"accent");
  });
  text(450,452,stage==="places"?"900 + 60 + 3 = 963":"800 + 30 + 2 = 832",33,0.84);
}

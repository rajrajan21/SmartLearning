import type { evsDrawing } from "./drawEvsNature.js";

export const class5HindiScenes=["moon","fish"] as const;
type Scene=typeof class5HindiScenes[number];

export function drawClass5Hindi(scene:Scene,d:ReturnType<typeof evsDrawing>){
  const {text,path,rect,circle,hide}=d;
  if(scene==="moon"){
    text(450,63,"चाँद हमेशा एक ही नाप का नहीं दिखता",35);
    rect(115,121,670,263,"#344A69","accent",.14);
    for(const [i,x] of [230,450,670].entries()){
      const at=.30+i*.19;
      circle(x,244,60,"#293E61","#ABC9E8",.20);
      if(i===0)path("M 230 184 C 150 184 150 304 230 304 C 178 278 178 210 230 184 Z","#F5D38C","#F5D38C",at);
      if(i===1)path("M 450 184 C 370 184 370 304 450 304 Z","#F5D38C","#F5D38C",at);
      if(i===2)circle(x,244,60,"#F5D38C","#F5D38C",at);
    }
    text(450,445,"माँ सोचती है कि कुरते के लिए किस दिन नाप लें।",27,.86);
  }else{
    text(450,63,"सरोवर में तीन मित्र मछलियाँ",35);
    rect(115,121,670,263,"#D6EFF7","accent",.14);
    const palette=["#F2CB80","#A9D694","#D5BDE9"] as const;
    let previous:string[]=[];
    for(let i=0;i<13;i++){
      const at=.26+i*.047;
      previous.forEach(id=>hide(id,at));
      previous=[];
      for(const [j,color] of palette.entries()){
        const x=212+i*26+j*77, y=195+j*61+11*Math.sin(i*.7+j);
        previous.push(path(`M ${x-27} ${y} Q ${x-5} ${y-24} ${x+27} ${y} Q ${x} ${y+25} ${x-27} ${y} L ${x-46} ${y-14} V ${y+13} Z`,"earth",color,at,0,4));
        previous.push(circle(x+15,y-3,4,"#FDF2DC","ink",at));
      }
    }
    text(450,446,"तीनों मछलियों की सोच अलग-अलग थी।",27,.86);
  }
}

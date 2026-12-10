import type { evsDrawing } from "./drawEvsNature.js";
export const cbse9EnglishScenes=["pot","garden"] as const;
type Scene=typeof cbse9EnglishScenes[number];

export function drawCbse9English(scene:Scene,d:ReturnType<typeof evsDrawing>){
  const {text,rect,path,circle,hide}=d;
  const gold="#ECC984",blue="#D8ECF4",green="#AACF93",clay="#C99276";
  if(scene==="pot"){
    text(450,61,"Sentila learns to shape the clay",35);
    rect(114,108,672,290,"#F9ECD4","earth",.15);
    path("M 304 351 H 598","earth",undefined,.22,460,8);
    let prior:string|undefined;
    for(let i=0;i<14;i++){
      const at=.28+i*.041,w=32+i*4,h=28+i*11;
      if(prior)hide(prior,at);
      prior=path(`M ${450-w*.70} 344 Q ${450-w*1.33} 326 ${450-w*.60} ${350-h*.68} L ${450-w*.75} ${350-h} H ${450+w*.75} L ${450+w*.60} ${350-h*.68} Q ${450+w*1.33} 326 ${450+w*.70} 344 Z`,"earth",clay,at,0,5);
    }
    text(450,447,"Onula shows her how to guide the clay into shape.",26,.87);
  }else{
    text(450,60,"The garden is the poet’s canvas",35);
    rect(107,109,686,289,blue,"accent",.15);
    path("M 108 296 Q 445 246 792 296 V 396 H 108 Z","earth",clay,.20);
    const colours=["#D28CA1",gold,"#D29085","#9EA6D4",gold,"#D28CA1"];
    for(const [i,color] of colours.entries()){
      const x=193+i*103,y=213+17*Math.cos(i),at=.28+i*.071;
      path(`M ${x} 335 Q ${x-17} 278 ${x} ${y}`,"good",undefined,at,510,6);
      const small=circle(x,y,9,color,"earth",at+.13);
      hide(small,at+.21);
      for(const [dx,dy] of [[0,-9],[-10,0],[0,9],[10,0]] as const)circle(x+dx,y+dy,12,color,"earth",at+.21);
      circle(x,y,7,gold,"earth",at+.24);
      path(`M ${x-5} 299 q -27 -1 -33 -20 q 23 -6 33 20 z`,"good",green,at+.15,400,3);
    }
    text(450,450,"Opening flowers create the colours and movement the poem describes.",24,.88);
  }
}

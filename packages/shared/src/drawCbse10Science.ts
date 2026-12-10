import type { evsDrawing } from "./drawEvsNature.js";
export const cbse10ScienceScenes=["ph","voltmeter","methane"] as const;
type Scene=typeof cbse10ScienceScenes[number];

export function drawCbse10Science(scene:Scene,d:ReturnType<typeof evsDrawing>){
  const {circle,rect,path,text}=d;
  const blue="#A9D7ED",green="#AFD098",gold="#F4D38B";
  switch(scene){
    case "ph":{
      text(450,57,"Read the pH scale from 0 to 14",35);
      const colors=["#D88577","#E19B71","#E9B46D","#E8CF79","#E9D87C","#CDD786","#ADD08D","#A2D19A","#95CCB5","#8FC6CF","#9CBADC","#AAAEDF","#B2A4DB","#B5A0D5","#B499CC"];
      for(const [i,color] of colors.entries()){
        const x=124+i*44,at=.20+i*.032;
        rect(x,194,42,88,color,"earth",at);
        text(x+21,247,String(i),21,at+.045,"#27384B");
      }
      text(253,329,"Acidic",27,.70);
      text(452,329,"Neutral",27,.75);
      text(650,329,"Basic",27,.80);
      text(450,444,"Below 7 is acidic. Above 7 is basic.",29,.86);
      break;
    }
    case "voltmeter":
      text(450,58,"A voltmeter connects across the component",35);
      path("M 215 169 H 371 M 538 169 H 685 V 381 H 486 M 415 381 H 215 V 169","ink",undefined,.19,750,6);
      path("M 428 347 V 414 M 473 363 V 401 M 415 381 H 428 M 473 381 H 486","earth",undefined,.30,550,5);
      path("M 371 169 h 15 l 11 -14 l 20 27 l 18 -27 l 19 27 l 18 -27 l 18 27 l 18 -13 h 30","warm",undefined,.40,640,6);
      path("M 335 169 V 276 H 409 M 565 169 V 276 H 491","accent",undefined,.53,730,6);
      circle(450,276,41,blue,"accent",.65);
      text(450,288,"V",33,.73,"#25374B");
      text(450,452,"Potential difference is measured between these two points.",26,.88);
      break;
    case "methane":
      text(450,59,"In methane, carbon shares electrons with four hydrogens",32);
      circle(450,255,42,green,"good",.20);
      text(450,267,"C",35,.23,"#25374B");
      for(const [i,[x,y]] of ([[450,128],[278,255],[622,255],[450,382]] as const).entries()){
        const at=.32+i*.115;
        const dx=x-450,dy=y-255;
        const r=Math.hypot(dx,dy),nx=dx/r,ny=dy/r;
        path(`M ${450+42*nx} ${255+42*ny} L ${x-32*nx} ${y-32*ny}`,"accent",undefined,at,390,5);
        circle(x,y,29,blue,"accent",at+.02);
        text(x,y+11,"H",29,at+.07,"#25374B");
        circle(450+dx*.57-ny*9,255+dy*.57+nx*9,5,gold,"earth",at+.10);
        circle(450+dx*.57+ny*9,255+dy*.57-nx*9,5,gold,"earth",at+.10);
      }
      text(450,455,"CH₄ has four shared electron pairs. The drawing is schematic.",24,.87);
      break;
  }
}

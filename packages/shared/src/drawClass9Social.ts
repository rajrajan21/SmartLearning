import type { evsDrawing } from "./drawEvsNature.js";
type Board=ReturnType<typeof evsDrawing>;
export const class9SocialScenes=[
  "layers","earth_section","erosion","sangam","movable_type","barter","local_tiers",
] as const;
type Scene=typeof class9SocialScenes[number];
const blue="#D6EAF2",water="#86C8E4",green="#AED091",soil="#B98E6C",gold="#F4D18A",cream="#FAEDD6",dark="#273447";
function arrow(d:Board,x1:number,y1:number,x2:number,y2:number,at:number,stroke="accent"){
  d.add({kind:"arrow",id:d.id("evsSocialArrow"),x1,y1,x2,y2,stroke,width:5},at,670);
}
export function drawClass9Social(scene:Scene,d:Board){
 const {text,rect,path,circle}=d;
 switch(scene){
  case "layers":{
   text(450,58,"The layers of Earth's atmosphere",36);
   const names=["Troposphere","Stratosphere","Mesosphere","Thermosphere","Exosphere"];
   const colours=["#91CEE4","#AFD5E3","#C3D7E7","#D9D9E9","#F0E0DF"];
   for(let i=0;i<names.length;i++){
     const y=331-i*50,at=.16+i*.126;
     rect(160,y,580,46,colours[i]!,"accent",at);
     text(450,y+31,names[i]!,27,at+.055,dark);
   }
   path("M 160 397 Q 451 333 740 397","good",undefined,.22,730,6);
   text(450,444,"Layers are arranged from Earth's surface upward. Heights are schematic.",22,.84);
   return;
  }
  case "earth_section":
   text(450,58,"A cross-section through Earth",35);
   circle(379,258,144,soil,"earth",.16);
   circle(379,258,134,"#E6AD78","earth",.26);
   circle(379,258,76,"#D78767","earth",.44);
   circle(379,258,42,gold,"earth",.59);
   path("M 498 179 H 601 M 475 220 H 601 M 443 255 H 601 M 414 285 H 601","earth",undefined,.64,840,4);
   text(679,187,"Crust",27,.67);text(679,226,"Mantle",27,.71);
   text(692,266,"Outer core",25,.75);text(690,299,"Inner core",25,.78);
   text(450,449,"The crust is drawn thicker so it can be seen.",26,.85);
   return;
  case "erosion":
   text(450,57,"A river removes, carries and deposits sediment",32);
   rect(85,116,730,278,blue,"accent",.14);
   path("M 85 217 Q 184 164 256 262 Q 409 337 559 297 Q 728 322 814 287 V 394 H 85 Z","earth",soil,.24,680);
   path("M 86 218 Q 177 174 252 269 Q 412 340 567 307 Q 726 333 814 298 L 814 319 Q 720 350 570 328 Q 414 363 239 290 Q 181 220 86 242 Z","accent",water,.32,830);
   const sediment=[[185,228],[229,261],[289,303],[345,324],[407,334],[469,333],[529,322],[593,321],[678,328],[744,320]];
   for(const [i,[x,y]] of sediment.entries()){
     const at=.36+i*.043;
     const grain=circle(x!,y!,8,gold,"earth",at);
     if(i!==9)d.hide(grain,at+.043);
   }
   path("M 698 319 Q 741 301 779 319 Q 746 346 698 319 Z","earth",gold,.78,530,4);
   text(450,450,"Sediment settles where the flow can no longer carry it.",25,.86);
   return;
  case "sangam":{
   text(450,59,"Five landscapes in Sangam poetry",35);
   const names=["Kurinji","Mullai","Marutham","Neithal","Palai"];
   const subtitles=["Hills","Wooded pasture","Cultivated land","Coast","Dry country"];
   names.forEach((name,i)=>{
    const x=70+i*153,at=.14+i*.13;
    rect(x,143,143,204,i===4?cream:blue,"accent",at);
    text(x+71,180,name,23,at+.045,dark);
    if(i===0)path(`M ${x+13} 306 l 38 -70 l 29 36 l 20 -52 l 27 86 z`,"good",green,at+.10,650);
    if(i===1){
      path(`M ${x+65} 306 v -61 M ${x+104} 306 v -48`,"earth",undefined,at+.09,550,6);
      circle(x+65,244,24,green,"good",at+.12);
      circle(x+104,252,20,green,"good",at+.14);
    }
    if(i===2)for(let j=0;j<4;j++)path(`M ${x+19+j*26} 306 v -54 m 0 22 l -12 -10 m 12 10 l 12 -12`,"good",undefined,at+.10,520,4);
    if(i===3)path(`M ${x+10} 273 q 26 -18 58 0 t 65 0 v 31 h -123 z`,"accent",water,at+.11,650);
    if(i===4){
      circle(x+98,235,16,gold,"earth",at+.08);
      path(`M ${x+10} 305 q 42 -49 76 -8 t 48 -6 v 20 h -124 z`,"earth",gold,at+.12,650);
    }
    text(x+71,385,subtitles[i]!,17,at+.14);
   });
   return;
  }
  case "movable_type":
   text(450,59,"Movable type makes a line of print",34);
   const reversedLetters=[
     "M 292 164 H 319 V 192 H 292 M 300 178 H 319",
     "M 402 193 V 164 H 385 Q 373 164 373 173 Q 373 181 385 181 H 402",
     "M 459 162 L 468 175 L 478 162 M 468 175 V 193",
     "M 538 163 H 569 M 554 163 V 192",
   ];
   for(const [i,letter] of reversedLetters.entries()){
     const at=.19+i*.082;
     rect(276+i*82,146,64,65,blue,"accent",at);
     path(letter,"earth",undefined,at+.06,410,4);
   }
   arrow(d,450,221,450,271,.51,"earth");
   rect(262,288,376,105,cream,"earth",.62);
   text(450,359,"T Y P E",43,.75,dark);
   text(450,449,"Individual pieces can be rearranged and used again.",26,.84);
   return;
  case "barter":
   text(450,59,"Both people have to want the exchange",35);
   rect(105,154,287,218,cream,"earth",.16);
   rect(508,154,287,218,blue,"accent",.22);
   text(249,197,"Has rice",31,.25,dark);
   text(653,197,"Has cloth",31,.29,dark);
   for(let i=0;i<8;i++)circle(194+i*16,250+i%3*11,7,gold,"earth",.32+i*.022);
   path("M 579 231 H 695 V 275 H 579 Z M 594 240 v 26 M 613 240 v 26 M 633 240 v 26 M 657 240 v 26","earth",green,.43,710,4);
   arrow(d,402,242,495,242,.53,"good");
   arrow(d,494,282,400,282,.66,"earth");
   text(249,343,"Wants cloth",25,.63,dark);text(653,343,"Wants rice",25,.71,dark);
   text(450,446,"Goods change hands when both sides agree.",27,.83);
   return;
  case "local_tiers":{
   text(450,60,"Three levels of rural local government",34);
   const rows=[["District panchayat","District"],["Panchayat union","Block"],["Gram panchayat","Village"]];
   rows.forEach(([label,place],i)=>{
    const y=129+i*98,at=.19+i*.21;
    rect(167+i*50,y,566-i*100,73,i%2?cream:blue,"accent",at);
    text(414,y+46,label!,28,at+.05,dark);
    text(640-i*40,y+46,place!,22,at+.09,dark);
   });
   return;
   }
 }
}

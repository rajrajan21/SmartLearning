import type { evsDrawing } from "./drawEvsNature.js";
export const class8SocialScenes=["population","kitchen","coordinates","city"] as const;
type Scene=typeof class8SocialScenes[number];

export function drawClass8Social(scene:Scene,d:ReturnType<typeof evsDrawing>){
  const {text,path,rect,circle}=d;
  const paper="#FAEED4",sky="#BADEEF",green="#AFD198",gold="#F2D297";
  switch(scene){
    case "population":
      text(450,58,"Read a population pyramid by age group",35);
      text(270,109,"Males",24,.14);
      text(632,109,"Females",24,.14);
      path("M 406 128 V 384 M 493 128 V 384","earth",undefined,.17,500,4);
      for(const [i,[age,left,right]] of ([["80+",32,48],["60–79",75,91],["40–59",138,134],["20–39",173,170],["0–19",221,215]] as const).entries()){
        const y=141+i*48,at=.25+i*.112;
        rect(406-left,y,left,31,sky,"accent",at);
        rect(493,y,right,31,green,"good",at+.04);
        text(450,y+22,age,19,at+.055);
      }
      text(450,448,"Longer bars mean more people. These bars use example data.",25,.87);
      break;
    case "kitchen":{
      text(450,58,"Four factors in Ratna’s business",35);
      const entries=[["Land","Shop space"],["Labour","Seven helpers"],["Capital","Stove and tables"],["Entrepreneurship","Ratna organises the business"]] as const;
      for(const [i,[title,label]] of entries.entries()){
        const x=130+(i%2)*327,y=112+Math.floor(i/2)*142,at=.18+i*.16;
        rect(x,y,307,119,i%2?sky:paper,"earth",at);
        text(x+153,y+37,title,23,at+.048,"#263A4A");
        text(x+153,y+83,label,22,at+.10,"#263A4A");
      }
      path("M 451 181 V 335 M 410 252 h 81","earth",undefined,.77,330,5);
      text(450,448,"The shop brings space, effort, equipment and organisation together.",25,.87);
      break;
    }
    case "coordinates":
      text(450,57,"Find a place where latitude and longitude meet",33);
      circle(450,251,125,sky,"accent",.16);
      path("M 326 251 H 574 M 354 176 Q 450 204 546 176 M 354 327 Q 450 299 546 327","accent",undefined,.25,650,4);
      path("M 450 126 V 376 M 450 126 Q 292 252 450 376 M 450 126 Q 608 252 450 376","earth",undefined,.43,650,4);
      path("M 354 176 Q 450 204 546 176","good",undefined,.63,590,6);
      path("M 450 126 Q 608 252 450 376","warm",undefined,.67,600,6);
      circle(509,184,10,gold,"ink",.80);
      text(450,447,"The two coordinates identify one location on the globe.",26,.87);
      break;
    case "city":{
      text(450,58,"Urban planning connects daily destinations",34);
      rect(102,109,696,292,paper,"earth",.14);
      path("M 104 249 H 796 M 435 111 V 398","earth",undefined,.21,640,17);
      rect(123,130,272,95,sky,"accent",.29);
      rect(472,130,306,95,green,"good",.38);
      rect(123,277,272,102,green,"good",.46);
      rect(472,277,306,102,gold,"earth",.54);
      text(259,186,"Housing",25,.39,"#22384E");
      text(620,186,"Park",25,.49,"#22384E");
      text(259,336,"School",25,.58,"#22384E");
      text(620,336,"Shops",25,.65,"#22384E");
      path("M 174 248 H 701","accent",undefined,.72,770,7);
      circle(427,248,11,gold,"earth",.81);
      text(450,448,"A bus route links homes, schools, shops and a public park.",26,.87);
      break;
    }
  }
}

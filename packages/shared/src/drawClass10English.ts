import type { evsDrawing } from "./drawEvsNature.js";

type Board = ReturnType<typeof evsDrawing>;
export const class10EnglishScenes = [
  "seagull","tempest","mountain_road","cricket_winter","video_call","dike","last_lesson","elm_house",
] as const;
type Scene = typeof class10EnglishScenes[number];
const sky="#D7EAF3",water="#8BCBDF",green="#B3D298",darkGreen="#375C53";
const gold="#EDC67B",sand="#F6E8CD",stone="#879BA9",red="#D69E8B",dark="#243749";

function frames(d:Board,count:number,draw:(index:number,at:number)=>string[]){
  let prior:string[]=[];
  for(let index=0;index<count;index++){
    const at=.27+.53*index/(count-1);
    prior.forEach(id=>d.hide(id,at));
    prior=draw(index,at);
  }
}
function cover(d:Board,fill:string=sky){
  d.rect(79,112,742,289,fill,"accent",.14);
}

export function drawClass10English(scene:Scene,d:Board){
  const {circle,path,text,rect,add,id}=d;
  switch(scene){
    case "seagull": {
      text(450,59,"The young seagull opens his wings",36);
      cover(d);
      path("M 81 344 Q 221 315 353 347 Q 533 383 819 327 V 401 H 81 Z","accent",water,.22);
      path("M 83 209 H 241 L 211 249 L 181 262 L 166 401 H 83 Z","earth",stone,.24);
      const flight=[[231,206],[269,233],[310,269],[350,298],[400,309],[454,297],[514,268],[579,237],[654,197],[732,182]] as const;
      frames(d,flight.length,(i,at)=>{
        const [x,y]=flight[i]!;
        const wing=i<3?15:i%2?41:28;
        return [
          path(`M ${x-25} ${y+4} Q ${x-11} ${y-wing} ${x} ${y-3} Q ${x+11} ${y-wing} ${x+24} ${y+3} Q ${x+7} ${y-10} ${x} ${y+8} Q ${x-8} ${y-8} ${x-25} ${y+4} Z`,"earth",sand,at,0,3),
          circle(x+12,y+3,3,gold,"earth",at),
        ];
      });
      text(450,452,"He drops from the ledge, spreads his wings and rises.",27,.86);
      return;
    }
    case "tempest":
      text(450,59,"Miranda sees the ship caught in the storm",35);
      cover(d,"#304B65");
      path("M 80 325 Q 143 297 217 332 T 355 326 T 495 326 T 637 323 T 820 324 V 401 H 80 Z","accent",water,.22,790,5);
      path("M 80 356 Q 159 320 234 362 T 378 350 M 559 359 Q 651 324 731 349 T 817 345","accent",undefined,.32,920,5);
      path("M 280 120 L 237 178 H 284 L 257 226 L 330 160 H 289 L 322 120 Z","warm",gold,.26,780,3);
      add({kind:"flow",id:id("evsStoryRain"),x:443,y:135,len:170,spread:183,count:19,speed:1.7,size:5,color:"#B2DDF5"},.31);
      frames(d,9,(i,at)=>{
        const x=497+i*19,y=310+Math.sin(i*.95)*13;
        return [path(`M ${x-62} ${y-9} L ${x+63} ${y+9} L ${x+34} ${y+34} L ${x-41} ${y+24} Z M ${x-6} ${y} L ${x+3} ${y-76} M ${x+4} ${y-70} L ${x+56} ${y-8} L ${x+8} ${y-12} Z`,"earth",sand,at,0,5)];
      });
      text(450,452,"She asks Prospero to pity the people on board.",27,.86);
      return;
    case "mountain_road":
      text(450,59,"The journey goes uphill and downhill",35);
      cover(d);
      path("M 81 355 Q 245 317 332 239 Q 445 117 516 214 Q 612 342 818 297 V 400 H 81 Z","good",green,.23,860,5);
      path("M 100 375 Q 295 318 354 267 Q 454 180 524 253 Q 619 365 782 321","earth",undefined,.38,1550,14);
      frames(d,9,(i,at)=>{
        const x=143+i*75,y=[365,345,320,282,233,236,286,324,332][i]!;
        return [circle(x,y-28,9,gold,"earth",at),path(`M ${x} ${y-20} v 13 m 0 -3 l -9 6 m 9 -6 l 9 4 m -9 -1 l -7 11 m 7 -11 l 9 11`,"earth",undefined,at,0,4)];
      });
      text(450,451,"The road changes. The traveller keeps going with courage.",26,.85);
      return;
    case "cricket_winter":
      text(450,58,"Winter leaves the cricket without food",36);
      cover(d,"#33516C");
      path("M 81 343 Q 277 315 423 357 Q 575 325 818 336 V 400 H 81 Z","accent",sand,.20,790,5);
      path("M 232 322 V 172 M 231 221 L 194 195 M 233 244 L 283 212 M 701 328 V 146 M 700 207 L 655 175 M 702 221 L 744 196","earth",undefined,.27,900,8);
      add({kind:"flow",id:id("evsStorySnow"),x:455,y:133,len:164,spread:199,count:18,speed:1.3,size:5,color:"#EDF8FE"},.30);
      frames(d,7,(i,at)=>{
        const x=345+i*29,y=349-(i%2)*8;
        return [
          path(`M ${x-28} ${y} Q ${x-17} ${y-24} ${x+23} ${y-13} Q ${x+29} ${y+13} ${x-28} ${y} Z`,"earth",green,at,0,4),
          circle(x+24,y-15,9,green,"earth",at),
          path(`M ${x+25} ${y-22} l 12 -13 M ${x-10} ${y+2} l -15 10 M ${x+7} ${y} l 8 9`,"earth",undefined,at,0,3),
        ];
      });
      text(450,452,"No crumbs, flowers or leaves are left on the snowy ground.",26,.85);
      return;
    case "video_call":
      text(450,59,"A device carries both voice and picture",35);
      cover(d);
      rect(152,158,223,157,dark,"earth",.25);
      rect(530,158,223,157,dark,"earth",.34);
      rect(166,174,194,109,"#A8D5E5","accent",.37);
      rect(544,174,194,109,"#A8D5E5","accent",.42);
      circle(264,215,22,sand,"earth",.48);
      circle(643,215,22,sand,"earth",.53);
      path("M 218 263 Q 264 225 309 263 Z M 596 263 Q 642 225 687 263 Z","earth",green,.56,730,5);
      path("M 376 230 Q 394 183 402 230 T 427 230 T 452 230 T 477 230 T 502 230 T 530 230","earth",undefined,.66,1120,5);
      text(450,360,"Phonotelephote",32,.81,dark);
      text(450,451,"The imagined device works like a video call.",27,.86);
      return;
    case "dike":
      text(450,58,"Peter stays to plug the leaking dike",35);
      cover(d);
      path("M 80 380 V 244 Q 184 216 365 242 V 400 H 80 Z","accent",water,.23,830,5);
      path("M 259 400 L 391 177 H 495 L 638 400 Z","earth",stone,.30,930,6);
      path("M 313 311 H 562 L 623 324","accent",undefined,.43,760,8);
      const leak=add({kind:"flow",id:id("evsDikeLeak"),x:621,y:323,len:66,spread:24,count:8,speed:1.7,size:5,color:water},.48);
      d.hide(leak,.74);
      circle(698,282,21,gold,"earth",.56);
      path("M 679 303 L 667 359 H 710 L 715 303 Z M 680 324 L 629 323 M 674 357 L 655 394 M 702 357 L 716 394","earth",red,.66,740,6);
      text(450,452,"He blocks the leak to protect the land behind the wall.",27,.85);
      return;
    case "last_lesson":
      text(450,59,"The last French lesson",36);
      cover(d,sand);
      rect(167,141,565,138,darkGreen,"earth",.21);
      text(449,207,"Dernière leçon de français",36,.42,"#F7F2DF");
      path("M 169 278 H 732 M 230 314 H 671 M 188 365 H 713","earth",undefined,.50,740,6);
      for(const [i,x] of [218,351,487,625].entries())circle(x,348,19,gold,"earth",.58+i*.045);
      text(450,451,"An order says that only German will be taught.",27,.85);
      return;
    case "elm_house":
      text(450,59,"The light flickers at the house on Elm Street",34);
      cover(d,"#304A66");
      path("M 81 347 Q 266 322 459 349 Q 648 325 818 346 V 400 H 81 Z","accent",stone,.20,800,5);
      path("M 472 356 V 240 L 602 166 L 735 235 V 357 Z M 456 240 L 602 153 L 747 233","earth",red,.30,830,6);
      path("M 254 349 V 149 M 253 206 L 198 167 M 252 233 L 314 181 M 251 251 L 205 222","earth",undefined,.37,860,10);
      frames(d,8,(i,at)=>[rect(584,263,56,56,i%3?"#F1C779":"#50667B","earth",at)]);
      text(450,452,"The speaker notices the changing light while passing the house.",25,.85);
      return;
  }
}

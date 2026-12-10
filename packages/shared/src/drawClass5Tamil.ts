import type { evsDrawing } from "./drawEvsNature.js";
export const class5TamilScenes=["waves","pond","pongal"] as const;
type Scene=typeof class5TamilScenes[number];

export function drawClass5Tamil(scene:Scene,d:ReturnType<typeof evsDrawing>){
  const {path,text,rect,circle,hide}=d;
  const sky="#DBEEF7",water="#98D0EC",green="#ACCC98",gold="#F3D18C";
  switch(scene){
    case "waves":{
      text(450,57,"அல்லும் பகலும் ஓயாத கடல் அலைகள்",34);
      rect(123,111,654,287,sky,"accent",.13);
      const sun=circle(230,186,33,gold,"earth",.23);
      hide(sun,.58);
      path("M 681 151 Q 647 163 669 192 Q 681 205 704 191 Q 692 217 670 214 Q 634 210 635 179 Q 637 152 681 151 Z","earth",gold,.58,470,4);
      let previous:string[]=[];
      for(let i=0;i<13;i++){
        const at=.28+i*.045;
        previous.forEach(id=>hide(id,at));
        const peak=267+18*Math.sin(i*.6);
        previous=[path(`M 124 298 Q 178 ${peak} 239 298 T 353 298 T 467 298 T 581 298 T 695 298 Q 743 ${peak} 776 298 V 398 H 124 Z`,"accent",water,at,0,5)];
        previous.push(path(`M ${186+i*22} 348 q 28 -13 57 0 m 105 21 q 28 -13 57 0`,"accent",undefined,at,0,3));
      }
      text(450,444,"பகலிலும் இரவிலும் அலைகள் தொடர்ந்து எழுகின்றன.",28,.87);
      break;
    }
    case "pond":
      text(450,57,"மழை பெய்தது; அதனால் ஏரி நிரம்பியது.",34);
      rect(109,110,682,282,sky,"accent",.13);
      path("M 110 313 Q 258 266 390 320 Q 542 347 790 303 V 392 H 110 Z","good",green,.21);
      path("M 289 185 Q 277 163 311 159 Q 306 127 359 130 Q 387 125 400 148 Q 452 135 477 165 Q 481 183 462 191 H 297 Z","accent","#A3BCD1",.24);
      for(let i=0;i<12;i++){
        const x=294+i*15, at=.33+i*.027;
        path(`M ${x} 211 l -13 35 m 29 6 l -13 35`,"accent",undefined,at,440,4);
      }
      path("M 310 339 Q 475 353 649 329 Q 616 388 483 387 Q 369 379 310 339 Z","accent",water,.67,560,5);
      text(450,447,"அதனால் — காரணத்தையும் விளைவையும் இணைக்கிறது.",27,.87);
      break;
    case "pongal":
      text(450,57,"புதுப்பானையில் தைப் பொங்கல்",35);
      rect(113,111,674,285,"#FAECD3","earth",.13);
      path("M 243 364 L 265 152 M 660 368 L 637 151 M 248 317 Q 220 290 212 245 Q 242 257 251 290 M 652 298 Q 685 258 700 246 Q 696 287 652 313","good",green,.21,740,6);
      path("M 356 230 H 545 Q 566 243 554 254 L 527 264 Q 574 314 532 361 Q 451 393 366 360 Q 326 316 374 265 L 342 254 Q 333 242 356 230 Z","earth","#D39871",.26,750,5);
      path("M 355 255 H 544 M 378 291 Q 451 321 528 291","earth",undefined,.35,460,5);
      for(let i=0;i<7;i++){
        const at=.39+i*.066,x=363+i*28;
        circle(x,226-10*Math.sin(i),14,"#FFF8E7","earth",at);
      }
      path("M 522 229 Q 552 257 534 288 Q 524 307 537 332","earth","#FFF8E7",.75,470,5);
      text(450,448,"புது அரிசி, பால், வெல்லம் கொண்டு தைப் பொங்கல் செய்கிறோம்.",24,.86);
      break;
  }
}

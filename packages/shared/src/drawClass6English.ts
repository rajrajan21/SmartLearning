import type { evsDrawing } from "./drawEvsNature.js";
type Board=ReturnType<typeof evsDrawing>;
export const class6EnglishScenes=["dew","raven","bird","sharing","threading"] as const;
type Scene=typeof class6EnglishScenes[number];
const sky="#D9EDF5",green="#ABD196",earth="#C18D70",gold="#ECC780",paper="#F9E9D0",ink="#283E56";
function frames(d:Board,n:number,draw:(i:number,at:number)=>string[]){
 let before:string[]=[];
 for(let i=0;i<n;i++){
   const at=.31+.48*i/(n-1);
   before.forEach(id=>d.hide(id,at));
   before=draw(i,at);
 }
}
export function drawClass6English(scene:Scene,d:Board){
 const {path,rect,circle,text}=d;
 switch(scene){
  case "dew":
   text(450,59,"Rama Natha collects dew from banana leaves",34);
   rect(83,111,734,289,sky,"accent",.14);
   path("M 87 350 Q 327 289 490 348 Q 718 311 811 341 V 397 H 87 Z","good",green,.19,780,5);
   path("M 278 347 Q 273 245 344 161 M 340 169 Q 228 126 160 199 Q 250 216 340 169 Z M 340 169 Q 429 108 563 176 Q 452 218 340 169 Z M 318 211 Q 393 178 499 234 Q 415 265 318 211 Z","good",green,.25,930,5);
   path("M 550 307 V 255 L 538 242 V 223 H 607 V 242 L 595 255 V 307 L 617 329 V 379 H 527 V 329 Z","accent",paper,.40,760,4);
   frames(d,9,(i,at)=>{
    const x=475+Math.min(i,5)*19,y=i<5?218-i*2:210+(i-5)*34;
    return [path(`M ${x} ${y-12} q -12 16 -7 23 q 8 9 15 -2 q 4 -9 -8 -21 Z`,"accent","#90CFE8",at,0,3)];
   });
   text(450,450,"His family also gathers the bananas and sells them at market.",26,.87);
   return;
  case "raven":
   text(450,59,"The food falls when the raven opens its beak",34);
   rect(82,109,735,290,sky,"accent",.15);
   path("M 85 369 Q 327 329 495 361 T 813 354 V 396 H 85 Z","good",green,.20,760,5);
   path("M 202 357 V 151 M 202 235 L 356 209","earth",undefined,.25,850,13);
   path("M 310 203 Q 277 171 302 143 Q 330 118 355 148 Q 369 144 372 162 Q 349 203 310 203 Z","earth",ink,.30,700,5);
   circle(353,149,3,paper,"ink",.37);
   path("M 361 153 L 383 160 L 362 166 Z M 362 169 L 377 178 L 361 174 Z","earth",gold,.42,620,4);
   path("M 397 342 Q 410 306 475 315 L 500 288 L 512 300 L 534 297 L 548 320 L 520 330 Q 512 357 450 361 L 430 370 H 405 L 423 349 Q 397 361 370 350 Z","earth","#D7A080",.31,820,5);
   frames(d,9,(i,at)=>[circle(383+i*19,171+i*i*2.3,7,gold,"earth",at)]);
   text(450,451,"The fox's flattery made the raven forget the food.",27,.86);
   return;
  case "bird":
   text(450,59,"The young bird flutters out of the nest",35);
   rect(82,109,735,291,sky,"accent",.15);
   path("M 171 394 V 170 M 172 300 Q 200 250 374 267","earth",undefined,.22,860,14);
   path("M 239 259 Q 311 217 375 259 Q 346 309 303 300 Q 254 300 239 259 Z","earth",earth,.28,760,6);
   frames(d,10,(i,at)=>{
    const x=307+46*i,y=250-i*10,wing=i%2?30:19;
    return [path(`M ${x-31} ${y+9} Q ${x-13} ${y-15} ${x} ${y} Q ${x+13} ${y-wing} ${x+26} ${y-3} Q ${x+18} ${y+18} ${x-15} ${y+14} Z`,"earth",gold,at,0,4)];
   });
   text(450,451,"Leaving the nest lets the bird see more of the world.",27,.86);
   return;
  case "sharing":
   text(450,59,"Gajaraj shares his food with the hungry dog",34);
   rect(82,109,735,290,paper,"earth",.15);
   path("M 159 351 H 744 M 182 161 V 351 M 727 161 V 351 M 182 161 H 727","earth",undefined,.22,730,7);
   path("M 225 313 Q 205 224 300 223 Q 339 207 388 237 Q 419 214 444 247 Q 468 276 449 309 Q 437 334 491 318 L 485 342 Q 427 356 415 307 L 397 286 L 382 354 H 353 L 352 311 H 291 L 279 354 H 251 L 245 313 Z","earth","#9DAEB8",.33,810,6);
   circle(427,257,4,ink,"earth",.45);
   path("M 586 329 Q 596 294 628 312 L 644 285 L 662 300 L 687 309 L 673 324 L 657 323 L 653 351 H 631 L 630 334 H 613 L 610 351 H 587 L 590 328 Z M 590 319 Q 573 314 566 301","earth",gold,.46,810,5);
   frames(d,7,(i,at)=>{
    const x=463+i*19;
    return [path(`M ${x-31} 351 H ${x+31} L ${x+19} 369 H ${x-17} Z`,"earth",green,at,0,4),circle(x,345,10,gold,"earth",at)];
   });
   text(450,451,"Sharing is how the two animals begin their friendship.",27,.86);
   return;
  case "threading":
   text(450,59,"A thread must pass through the eye of the needle",33);
   path("M 467 226 Q 427 186 434 233 Q 442 259 467 226 H 691","earth",undefined,.20,890,7);
   frames(d,9,(i,at)=>{
    const end=286+i*23;
    return [path(`M 152 320 Q 222 350 276 265 Q 325 191 ${end} 225`,"accent",undefined,at,0,7)];
   });
   text(450,447,"Threading took practice. Ila learned to embroider with her feet.",26,.86);
   return;
 }
}

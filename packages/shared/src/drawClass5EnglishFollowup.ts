import type { evsDrawing } from "./drawEvsNature.js";

type Board = ReturnType<typeof evsDrawing>;
export const class5EnglishFollowupScenes = [
  "game_prompt","game_motion","bangles_town","bangles_workshop","bangles_shape","summer",
  "garden_thud","mango_guess","honest","father_words","father_list","farmer","frog_prompt",
  "frog_discuss","joining_words","frog_because","word_order","rhymes","sound",
  "parrot_prompt","parrot_discuss","jobs_prompt","jobs_discuss","vocabulary","grammar",
  "jobs_scene","tanks_prompt","tanks_discuss","tank_art","tank_identity",
] as const;
type Scene = typeof class5EnglishFollowupScenes[number];
const blue="#A5D6EF", gold="#F3CE82", green="#AED39E", tan="#D99D72", paper="#FAEED6";

function person(d:Board,x:number,y:number,at:number){
  d.circle(x,y-62,15,tan,"earth",at);
  d.path(`M ${x} ${y-46} v 50 m 0 -34 l -26 18 m 26 -18 l 29 10 m -29 24 l -21 31 m 21 -31 l 22 31`,"good",undefined,at+.04,390,8);
}

function ring(x:number,y:number,r:number){
  const k=r*.5523;
  return `M ${x+r} ${y} C ${x+r} ${y+k} ${x+k} ${y+r} ${x} ${y+r} S ${x-r} ${y+k} ${x-r} ${y} S ${x-k} ${y-r} ${x} ${y-r} S ${x+r} ${y-k} ${x+r} ${y} Z`;
}

function words(d:Board, labels:readonly string[],y:number,at:number,size=26){
  const width=Math.min(245,748/labels.length-16);
  for(const [i,label] of labels.entries()){
    const x=450+(i-(labels.length-1)/2)*(width+20);
    d.rect(x-width/2,y-41,width,70,i%2===0?paper:blue,"earth",at+i*.09);
    d.text(x,y+2,label,size,at+i*.09+.05,"#253344");
  }
}

export function drawClass5EnglishFollowup(scene:Scene,d:Board){
  const {text,rect,circle,path}=d;
  if(scene==="game_prompt" || scene==="game_motion"){
    text(450,63,scene==="game_prompt"?"Picture the game described in the poem":"The players gather for a game of gilli-danda",33);
    path("M 145 331 Q 460 280 759 339","good",undefined,.16,540,5);
    person(d,258,285,.22);person(d,606,271,.34);
    path("M 286 250 L 401 321","earth",undefined,.4,420,10);
    const gilli=path("M 407 310 l 43 -7","earth",undefined,.43,280,9);
    if(scene==="game_motion"){
      d.hide(gilli,.57);
      path("M 428 304 Q 489 148 537 229","accent",undefined,.58,580,4);
      path("M 522 219 l 26 13","earth",undefined,.69,280,8);
    }else text(450,426,"Which line describes what happens next?",27,.81);
    return;
  }
  if(scene==="bangles_town" || scene==="bangles_workshop" || scene==="bangles_shape"){
    const headings={bangles_town:"Firozabad, Uttar Pradesh",bangles_workshop:"Listen for the sound of glass in Ravi’s workshop",bangles_shape:"Making a glass bangle takes skill"};
    text(450,62,headings[scene],33);
    if(scene==="bangles_shape"){
      path("M 147 250 Q 236 197 340 250","warm",undefined,.2,500,15);
      path("M 481 249 h 91 l -14 -9 m 14 9 l -14 9","good",undefined,.44,380,4);
      path(ring(673,249,69),"warm",undefined,.6,780,15);
      text(450,432,"Illustration: the curved glass closes into a ring",26,.85);
    }else{
      rect(235,278,430,69,paper,"earth",.17);
      for(const [i,color] of ["#A05F9B","#37758C","#BD6338","#487953"].entries()){
        path(ring(345+i*70,237-(i%2)*45,40),color,undefined,.23+i*.13,460,9);
      }
      if(scene==="bangles_workshop")path("M 582 136 q 26 11 26 34 m -4 -49 q 45 17 42 51","accent",undefined,.79,360,5);
      text(450,430,scene==="bangles_town"?"Look at the glass bangles the town is known for":"Several bangles touch and make a clinking sound",25,.85);
    }
    return;
  }
  if(scene==="summer" || scene==="garden_thud" || scene==="mango_guess" || scene==="farmer" || scene==="honest"){
    const headings={
      summer:"A summer afternoon",garden_thud:"A thud interrupts Gopi’s reading",
      mango_guess:"Gopi thinks a mango fell",farmer:"A farmer works in a small village",
      honest:"What did Gopi do that showed honesty?",
    };
    text(450,63,headings[scene],34);
    circle(704,127,42,gold,"warm",.15);
    path("M 100 355 Q 450 294 800 352","good",undefined,.21,440,5);
    rect(171,175,204,141,paper,"earth",.25);
    path("M 141 181 L 271 115 L 405 181 Z","warm",tan,.28,470);
    if(scene==="farmer"){
      person(d,548,278,.37);
      path("M 606 224 l -56 98 M 528 309 l 45 26","earth",undefined,.52,300,6);
      for(const x of [588,628,668,708,748])path(`M ${x} 332 v -26 l -12 -10 m 12 10 l 11 -9`,"good",undefined,.67,400,4);
    }else{
      person(d,316,279,.39);
      path("M 331 241 q 22 -9 49 3 v 34 q -28 -10 -49 -1 z","accent",blue,.47,480);
      if(scene==="garden_thud"){
        path("M 632 175 Q 620 245 631 312","warm",undefined,.58,520,5);
        text(635,355,"THUD",32,.78);
      }
      if(scene==="mango_guess"){
        path("M 630 232 C 688 219 707 294 660 317 C 616 331 591 269 630 232 Z","warm",gold,.51,550);
        text(655,367,"A guess",27,.84);
      }
      if(scene==="honest")text(590,384,"Recall the choice he made",27,.84);
    }
    return;
  }
  if(scene==="frog_prompt" || scene==="frog_discuss"){
    text(450,63,scene==="frog_prompt"?"Talk about the frog in the poem":"Compare life in water and on land",34);
    path("M 95 293 Q 267 215 450 310 T 780 314 V 399 H 95 Z","good",green,.16,420);
    path("M 95 323 Q 300 280 501 340 L 551 398 H 95 Z","accent",blue,.29,580);
    path("M 369 335 q 22 -34 54 -6 q 18 -7 29 12 q -27 28 -89 9 z","good",green,.46,450);
    circle(425,321,8,gold,"earth",.58);
    if(scene==="frog_discuss")path("M 432 323 Q 507 171 619 296","accent",undefined,.66,580);
    text(450,454,scene==="frog_prompt"?"Where does it spend time? How does it move?":"What helps an animal move in each place?",26,.84);
    return;
  }
  if(scene==="parrot_prompt" || scene==="parrot_discuss"){
    text(450,65,scene==="parrot_prompt"?"Think about the merchant and his parrot":"What makes a parrot wise?",34);
    path("M 264 360 V 205 C 264 76 510 76 510 205 V 360 Z","earth",undefined,.17,550,6);
    for(const [i,x] of [310,355,420,465].entries())path(`M ${x} 183 V 357`,"earth",undefined,.26+i*.08,330,4);
    path("M 369 289 q -56 -40 4 -97 q 68 8 24 55 l -20 62 z","good",green,.51,490,6);
    circle(389,205,4,gold,"earth",.62);
    path("M 394 211 l 22 7 -22 11 z","warm",gold,.67,240,3);
    text(450,446,scene==="parrot_prompt"?"Recall the message and the merchant’s choices":"Explain your choice using a moment from the story",26,.85);
    return;
  }
  if(scene==="tanks_prompt" || scene==="tanks_discuss" || scene==="tank_art" || scene==="tank_identity"){
    const headings={tanks_prompt:"Think about the water tanks in the chapter",tanks_discuss:"Imagine a shape for a water tank",tank_art:"A water tank can be useful and creative",tank_identity:"A water-tank shape can tell a family’s story"};
    text(450,60,headings[scene],33);
    const decorative=scene==="tank_art"||scene==="tank_identity";
    for(const [i,x] of [247,639].entries()){
      const at=.17+i*.25;
      path(`M ${x-85} 371 v -111 l 85 -72 85 72 v 111 z`,"earth",paper,at,660,4);
      if(decorative&&i===0){
        rect(x-64,132,122,39,green,"good",at+.14);
        rect(x-54,104,43,34,green,"good",at+.17);
        circle(x-45,166,17,blue,"earth",at+.23);circle(x+40,169,12,blue,"earth",at+.23);
      }else if(decorative){
        circle(x,139,46,paper,"earth",at+.16);
        path(`M ${x} 117 l 20 14 -7 24 h -26 l -7 -24 z m 0 0 v -22 m 20 36 l 24 -8 m -31 32 l 12 21 m -38 -21 l -12 21 m 5 -45 l -24 -8`,"earth",undefined,at+.22,400,3);
      }else if(i===0){
        rect(x-36,126,72,56,blue,"accent",at+.12);
      }else text(x,158,"?",44,at+.17);
    }
    text(450,448,decorative?"Different shapes can reflect different interests":"What would you put on this roof, and why?",27,.85);
    return;
  }
  if(scene==="jobs_scene"){
    text(450,63,"Three vocations the child notices",34);
    for(const [i,label] of ["Hawker","Gardener","Watchman"].entries()){
      const x=208+i*242, at=.17+i*.17;
      person(d,x-28,270,at);
      if(i===0){
        rect(x+11,234,76,44,paper,"earth",at+.13);
        circle(x+26,282,10,blue,"earth",at+.21);circle(x+71,282,10,blue,"earth",at+.21);
      }else if(i===1){
        rect(x+22,260,52,30,tan,"earth",at+.13);
        path(`M ${x+49} 259 v -63 m 0 29 q -17 -25 -29 -15 q 9 19 29 19 m 0 0 q 18 -21 36 -13 q -8 17 -36 19`,"good",green,at+.19,480,4);
      }else{
        path(`M ${x+41} 267 v -51 l 16 -19 16 19 v 51 z`,"warm",gold,at+.13,420,4);
        path(`M ${x+74} 231 l 28 -11 m -28 24 h 35 m -35 12 l 27 12`,"warm",undefined,at+.2,440,4);
      }
      text(x,357,label,26,at+.27);
    }
    text(450,448,"A vocation can be a type of work",27,.86);
    return;
  }
  const prompts = {
    father_words:["Different words for the same family relationship",["Papa","Father"],["A word you use: …"]],
    father_list:["Say a word for father in your language",["Say it","List it","Share it"],["What other words does your class use?"]],
    joining_words:["Choose a word to join the ideas",["and","or","but","because","so"],["Read the sentence aloud to check your choice"]],
    frog_because:["Because tells us the reason",["Frogs swim easily","because"],["they have webbed feet"]],
    word_order:["Put the words into a sentence",["hunts","night","the tiger","at","silently"],["The tiger hunts silently at night."]],
    rhymes:["Find words that end with the same sound",["ship","tree","rain","sun"],["Say each word aloud and listen to its ending"]],
    sound:["Listen to the ending sound",["sea","tree"],["The same ending sound can have different spellings"]],
    jobs_prompt:["Think about the jobs in the poem",["Hawker","Gardener","Watchman"],["What does the child notice about them?"]],
    jobs_discuss:["Notice the work people do around you",["On the street","In the garden","After dark"],["Share something you see on your way to school"]],
    vocabulary:["Connect a word with its meaning",["gong","spade","lane","giant","lantern"],["Which word names something that gives light?"]],
    grammar:["Check that the subject and verb agree",["he","goes"],["the birds are flying"]],
  } as const;
  const [title,labels,after] = prompts[scene];
  text(450,63,title,32);
  words(d,labels,225,.22,labels.length>=5?22:25);
  text(450,397,after[0],labels.length>4?26:27,.78);
}

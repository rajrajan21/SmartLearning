import type { evsDrawing } from "./drawEvsNature.js";

type Drawing = ReturnType<typeof evsDrawing>;
export const class4EnglishScenes = [
  "himalayas", "walk", "snowman", "mountain_words", "landscape_words", "faster",
  "crossing", "signal", "braille", "braille_groups", "healthy", "sports",
  "tiger", "teams", "circle_game", "fort", "saree", "plurals", "pronoun",
  "focus", "tenses", "comma", "quotes", "stones", "knock", "rebuild",
  "stag_hill", "stag_grass", "stag_pool", "stag_antlers", "swing_rise", "swing_fall",
  "swing_rhythm", "bell", "change", "goat_bells", "team", "groups",
] as const;

type Scene = typeof class4EnglishScenes[number];
const blue="#9CCCEB", green="#A9CE8B", gold="#F4C87B", clay="#DE987E";
const paper="#F8EDCC", purple="#C5B3DE", pale="#DBE9F0", dark="#273840";
const ground="#D9E9B7", rock="#8494A8", red="#B84440", teal="#357B71";

function animate(d: Drawing, count: number, frame: (index: number, at: number) => string[]) {
  let previous: string[] = [];
  for (let index=0; index<count; index++) {
    const at=.19+.59*index/(count-1);
    previous.forEach(target=>d.hide(target,at));
    previous=frame(index,at);
  }
}

function person(d: Drawing,x:number,y:number,at:number,shirt=blue,scale=1,stride=0) {
  const point=(a:number,b:number)=>`${x+a*scale} ${y+b*scale}`;
  return [
    d.circle(x,y-47*scale,14*scale,"#D8AA86","earth",at),
    d.path(`M ${point(-13,-29)} H ${x+13*scale} L ${point(17,9)} H ${x-17*scale} Z`,"earth",shirt,at),
    d.path(`M ${point(-11,8)} L ${point(-16-stride,37)} M ${point(11,8)} L ${point(16+stride,37)} M ${point(-12,-23)} L ${point(-26+stride,-5)} M ${point(11,-23)} L ${point(26-stride,-4)}`,"earth",undefined,at,0,5),
  ];
}

function tree(d:Drawing,x:number,y:number,at:number) {
  d.path(`M ${x} ${y} v -87 m 0 52 l -27 -21 m 27 13 l 26 -25`,"earth",undefined,at,400,7);
  for (const [dx,dy] of [[-29,-63],[4,-88],[30,-62]] as const) d.circle(x+dx,y+dy,28,green,"good",at+.07);
}

function landscape(d:Drawing) {
  d.rect(55,108,790,294,"#E1EFF7","accent",.12);
  d.circle(726,158,35,gold,"warm",.15);
  d.path("M 57 346 L 214 223 L 275 256 L 450 130 L 565 233 L 647 186 L 845 347 V 399 H 57 Z","accent",rock,.19,760);
  d.path("M 354 201 L 450 130 L 522 195 L 490 184 L 479 201 L 449 173 L 419 190 L 395 184 Z","accent","#F9FAFF",.27,510);
  d.path("M 59 370 Q 186 300 337 351 Q 571 390 843 340 V 398 H 59 Z","good",ground,.29,780);
}

function animal(d:Drawing,x:number,y:number,at:number,kind:"stag"|"tiger"|"goat",s=1) {
  const p=(a:number,b:number)=>`${x+a*s} ${y+b*s}`;
  const fill=kind==="goat"?"#FCF4E6":kind==="tiger"?"#E7A658":"#C89C6D";
  const parts=[
    d.path(`M ${p(-72,-10)} Q ${p(-85,-50)} ${p(-6,-40)} L ${p(23,-38)} L ${p(49,-78)} L ${p(77,-74)} L ${p(87,-55)} L ${p(61,-47)} L ${p(42,-17)} Q ${p(-3,5)} ${p(-72,-10)} Z`,"earth",fill,at),
    d.path(`M ${p(-58,-10)} l ${-8*s} ${37*s} m ${20*s} ${-35*s} l ${8*s} ${33*s} M ${p(16,-14)} l ${-5*s} ${40*s} m ${18*s} ${-41*s} l ${10*s} ${41*s}`,"earth",undefined,at,0,5),
    d.circle(x+72*s,y-65*s,3*s,dark,"earth",at),
  ];
  if (kind==="stag") parts.push(d.path(`M ${p(55,-77)} L ${p(45,-116)} L ${p(26,-128)} M ${p(46,-112)} L ${p(50,-134)} M ${p(70,-76)} L ${p(79,-117)} L ${p(94,-128)} M ${p(78,-112)} L ${p(68,-133)}`,"earth",undefined,at,0,5));
  if (kind==="tiger") parts.push(d.path(`M ${p(-68,-25)} Q ${p(-106,-30)} ${p(-110,-61)} M ${p(-58,-39)} l ${8*s} ${15*s} M ${p(-31,-42)} l ${6*s} ${18*s} M ${p(-6,-41)} l ${4*s} ${18*s} M ${p(29,-47)} l ${9*s} ${14*s}`,dark,undefined,at,0,5));
  if (kind==="goat") parts.push(d.path(`M ${p(47,-73)} l ${-15*s} ${-21*s} l ${22*s} ${6*s} M ${p(59,-76)} l ${-8*s} ${-27*s}`,"earth",undefined,at,0,4));
  return parts;
}

function panels(d:Drawing, labels:readonly string[], draw:(x:number,i:number,at:number)=>void) {
  for (const [i,label] of labels.entries()) {
    const x=labels.length===2?248+i*404:180+i*270,at=.17+i*.17;
    d.rect(x-114,143,228,222,"#E2ECD6","good",at);
    draw(x,i,at+.06);
    d.text(x,409,label,24,at+.15);
  }
}

function brailleCell(d:Drawing,x:number,y:number,dots:readonly number[],at:number,label:string,numbered=false) {
  d.rect(x-64,y-27,128,169,paper,"earth",at);
  for (let dot=1; dot<=6; dot++) {
    const px=x+(dot<=3?-26:26), py=y+(dot-1)%3*45;
    const on=dots.includes(dot);
    d.circle(px,py,12,on?teal:"#E1DBC8",on?dark:"#9D947C",at+.022*dot);
    if(numbered)d.text(px,py+5,String(dot),13,at+.14,on?"#FFFFFF":dark);
  }
  d.text(x,y+183,label,23,at+.16);
}

function letterPanels(d:Drawing,title:string, labels:readonly string[], examples:readonly string[], readout:string) {
  d.text(450,63,title,36);
  panels(d,labels,(x,i,at)=>{
    d.rect(x-94,207,188,88,paper,"earth",at);
    d.path(`M ${x-76} 279 h 152`,teal,undefined,at+.04,650,4);
    d.text(x,264,examples[i]!,22,at+.12,dark);
  });
  if(readout)d.text(450,472,readout,22,.8);
}

export function drawClass4English(scene:Scene,d:Drawing) {
  const {text,path,rect,circle}=d;
  switch(scene) {
    case "himalayas": case "walk": case "snowman": case "mountain_words": case "landscape_words": {
      const title={himalayas:"Minam’s village in the Himalayas",walk:"Minam and Grandfather set out",snowman:"Minam’s snowman",mountain_words:"Summit, slope and foot",landscape_words:"Describing a mountain journey"};
      text(450,62,title[scene],36);
      landscape(d);
      if(scene==="himalayas"||scene==="walk"){
        for(const [i,x] of [142,262,359].entries()){
          rect(x-35,337-i*6,70,39,paper,"earth",.38+i*.06);
          path(`M ${x-45} ${337-i*6} l 45 -33 l 45 33 Z`,"earth",clay,.43+i*.06);
        }
        if(scene==="walk"){
          animate(d,12,(i,at)=>{
            if(i<3)return [];
            const x=390+i*25,y=366-i*4;
            return [...person(d,x,y,at,purple,.60,i%2?6:-3),...person(d,x+50,y-6,at,gold,.76,i%2?-3:6)];
          });
        }
      }else if(scene==="snowman"){
        path("M 66 337 Q 285 293 444 328 Q 662 295 834 336 V 395 H 66 Z","accent","#F2F7FA",.38,620);
        person(d,283,299,.41,purple,.76);
        person(d,624,297,.45,gold,.88);
        circle(450,337,44,"#F8FBFD",rock,.46);
        circle(450,276,35,"#F8FBFD",rock,.59);
        circle(450,228,26,"#F8FBFD",rock,.68);
        path("M 456 230 l 31 4 l -26 5 Z","warm",clay,.76);
        for(const x of [441,457])circle(x,219,3,dark,"earth",.76);
      }else if(scene==="landscape_words"){
        path("M 172 254 q 83 -32 196 -8 m -83 25 q 69 -27 149 -8","#EEF6F9",undefined,.45,760,12);
        text(252,277,"Misty",24,.67,dark);
        text(541,161,"Snowy, cold peak",22,.64,dark);
        text(560,318,"Tall mountains",24,.78,dark);
      }else{
        const words=[["Summit",523,121,450,132],["Slope",641,161,529,193],["Foot",745,327,620,322]] as const;
        for(const [i,[name,x,y,tx,ty]] of words.entries()){
          const at=.46+i*.13;
          path(`M ${x-15} ${y+11} L ${tx} ${ty}`,red,undefined,at,450,4);
          rect(x-47,y-22,94,30,paper,"earth",at);
          text(x,y,name,21,at+.07,dark);
        }
      }
      return;
    }
    case "faster":
      text(450,62,"A quick runner runs quickly",36);
      path("M 92 315 H 808 M 92 381 H 808","earth",undefined,.14,720,6);
      for(let i=0;i<8;i++)path(`M ${115+i*91} 348 h 49`,"accent",undefined,.21+i*.034,360,3);
      animate(d,15,(i,at)=>person(d,119+47*i,285,at,purple,1.27,i%2?12:-7));
      text(236,435,"quick → runner",26,.48);
      text(656,435,"quickly → runs",26,.77);
      return;
    case "crossing": case "signal": {
      text(450,62,scene==="crossing"?"At the zebra crossing":"Wait for the green pedestrian signal",36);
      rect(82,161,735,181,rock,"accent",.14);
      for(let j=0;j<6;j++)rect(398,175+j*27,116,15,"#FEFAEC","earth",.19+j*.033);
      if(scene==="crossing"){
        person(d,454,385,.36,blue,.63);
        const positions=[586,316,586];
        for(const [i,x] of positions.entries()){
          const at=.43+i*.126;
          const arrow=path(`M 454 373 H ${x} l ${x>454?-15:15} -10 M ${x} 373 l ${x>454?-15:15} 10`,"accent",undefined,at,380,5);
          d.hide(arrow,at+.12);
          text(191+i*258,472,["1 · Look right","2 · Look left","3 · Look right again"][i]!,23,at);
        }
      }else{
        rect(644,101,71,147,"#3E4D60","earth",.19);
        const stop=circle(680,140,21,"#D14D48","earth",.22);
        d.hide(stop,.52);
        circle(680,140,21,"#647586","earth",.52);
        circle(680,205,21,"#7ECC88","good",.54);
        animate(d,14,(i,at)=>person(d,454,i<8?386:386-(i-7)*35,at,gold,.63,i<8?0:i%2?8:-4));
        text(450,470,"Walk calmly when the signal is green",24,.81);
      }
      return;
    }
    case "braille": case "braille_groups":
      text(450,62,scene==="braille"?"Braille is read by touch":"How Braille patterns change",36);
      if(scene==="braille"){
        brailleCell(d,125,188,[1,2,3,4,5,6],.17,"Six dot positions",true);
        brailleCell(d,342,188,[1],.30,"a");
        brailleCell(d,558,188,[1,2],.44,"b");
        brailleCell(d,777,188,[1,4],.58,"c");
        animate(d,11,(i,at)=>{
          if(i<5)return [];
          const x=335+(i-5)*86;
          return [path(`M ${x-18} 127 q -6 -16 8 -22 q 12 -3 17 13 l 14 40 q 3 14 -10 17 q -12 2 -17 -10 Z`,"earth","#D8AA86",at)];
        });
        text(450,448,"A reader feels the raised dots with a fingertip",25,.77);
      }else{
        brailleCell(d,197,188,[1],.2,"a · dot 1");
        brailleCell(d,450,188,[1,3],.39,"k · add dot 3");
        brailleCell(d,703,188,[1,3,6],.57,"u · add dot 6");
        text(450,448,"One example of the pattern across the three groups",24,.81);
      }
      return;
    case "healthy": case "sports":
      text(450,62,scene==="healthy"?"Move, eat well and rest":"Active Anant and Graceful Geeta",36);
      panels(d,scene==="healthy"?["Exercise","Healthy food","Sleep"]:["Anant plays hockey","Geeta skates"],(x,i,at)=>{
        if(scene==="sports"){
          path(`M ${x-101} 322 h 202`,"earth",undefined,at,495,5);
          animate(d,12,(frame,frameAt)=>{
            if(frameAt<at)return [];
            const px=x-71+12*frame;
            const visible=person(d,px,270,frameAt,i===0?gold:purple,.86,frame%2?8:-4);
            if(i===0)visible.push(path(`M ${px+20} 267 l 18 45 h 13`,"earth",undefined,frameAt,0,5),circle(px+45,317,5,paper,"earth",frameAt));
            else visible.push(path(`M ${px-21} 307 h 16 m 13 0 h 16`,"accent",undefined,frameAt,0,5));
            return visible;
          });
        }else if(i===0)person(d,x,262,at,blue,1.2,13);
        else if(i===1){
          circle(x,250,68,paper,"earth",at);
          for(let j=0;j<5;j++)circle(x-35+(j%3)*32,232+Math.floor(j/3)*35,16,[gold,green,clay][j%3]!,"good",at+.05*j);
        }else{
          rect(x-80,241,163,56,purple,"accent",at);
          rect(x-78,228,47,23,blue,"accent",at+.05);
          path(`M ${x+42} 180 q -45 20 -5 55 q -57 -7 -44 -42 q 12 -18 49 -13 Z`,"warm",gold,at+.08);
        }
      });
      return;
    case "tiger": case "teams": case "circle_game":
      text(450,62,scene==="tiger"?"Aami and Aakho":scene==="teams"?"Two teams of eleven":"Hekko’s circle and human chain",36);
      if(scene==="tiger"){
        path("M 70 364 Q 288 235 468 355 Q 641 254 832 347 V 405 H 70 Z","good",ground,.16,650);
        tree(d,138,310,.22);tree(d,791,320,.36);
        person(d,304,290,.40,blue,1.17);
        animal(d,616,304,.53,"tiger",1.22);
        text(304,446,"Aami",27,.62);text(616,446,"Aakho",27,.73);
      }else if(scene==="teams"){
        for(const [i,x] of [218,667].entries()){
          rect(x-151,159,302,207,"#DFE9DA","good",.16+i*.19);
          for(let j=0;j<11;j++)circle(x-91+j%6*36,228+Math.floor(j/6)*61,12,i?gold:blue,"earth",.22+i*.19+j*.025);
          text(x,413,i?"Aakho · 11":"Aami · 11",25,.67+i*.10);
        }
      }else{
        circle(450,248,155,"#DFE9CC","good",.12);
        path("M 350 244 H 550","accent",undefined,.22,640,7);
        for(let i=0;i<11;i++)circle(350+20*i,244,7,blue,teal,.27+i*.018);
        for(let i=0;i<11;i++){
          const a=-Math.PI*.44+i*Math.PI*.088;
          circle(450+190*Math.sin(a),247+190*Math.cos(a),8,gold,"earth",.36+i*.022);
        }
        text(145,214,"Aami chain",25,.59);text(754,285,"Aakho outside",24,.70);
        text(450,481,"View from above",20,.81);
      }
      return;
    case "fort": case "saree":
      text(450,62,scene==="fort"?"Maheshwar Fort by the Narmada":"A Maheshwari saree",36);
      if(scene==="fort"){
        path("M 52 310 Q 242 234 423 311 Q 612 330 851 256 V 394 H 52 Z","good",ground,.17,670);
        path("M 54 369 Q 304 313 537 367 T 847 341 V 423 H 54 Z","accent",blue,.27,760);
        path("M 229 298 V 179 H 298 V 144 H 363 V 184 H 564 V 137 H 632 V 179 H 692 V 299 Z","earth",clay,.35,780);
        for(let i=0;i<4;i++){
          const x=322+i*79;
          path(`M ${x-23} 206 h 47 v 43 h -47 Z m -9 38 h 65 v 12 h -65 Z m 11 13 l 11 20 m 27 -20 l -11 20`,"earth",gold,.49+i*.05,550);
        }
        for(let i=0;i<6;i++)path(`M ${410-i*11} ${300+i*10} h ${78+i*22}`,"earth",undefined,.61+i*.024,400,4);
        text(450,459,"Overhanging balconies and steps above the river",25,.82);
      }else{
        rect(181,147,537,243,purple,"earth",.18);
        const borderColors=[teal,"#D7A52F","#44815C",red];
        for(let i=0;i<4;i++){
          rect(190,153+i*19,518,14,borderColors[i]!,"earth",.28+i*.065);
          rect(190,308+i*18,518,13,borderColors[i]!,"earth",.40+i*.055);
        }
        rect(567,154,135,224,blue,"accent",.44);
        for(let i=0;i<6;i++)path(`M ${575+i*20} 158 V 371`,"earth",undefined,.52+i*.036,410,5);
        text(450,452,"Woven borders and a patterned pallu",26,.82);
      }
      return;
    case "plurals":
      text(450,62,"Some plurals change the whole word",36);
      panels(d,["one child","two children"],(x,i,at)=>{
        person(d,x-(i?37:0),266,at,blue,1.10);
        if(i)person(d,x+38,266,at+.13,purple,1.10);
      });
      text(450,468,"child → children   •   man → men",24,.83);
      return;
    case "pronoun":
      text(450,62,"A pronoun can replace a name",36);
      person(d,170,242,.21,blue,1.17);
      rect(340,154,433,224,paper,"earth",.23);
      text(544,211,"Ravi went to the shop.",28,.33,dark);
      text(544,288,"He bought milk.",28,.50,dark);
      path("M 398 304 H 437 M 397 224 H 461","accent",undefined,.64,650,5);
      text(450,452,"He means Ravi",26,.79);
      return;
    case "focus":
      text(450,62,"Give one task your full attention",36);
      panels(d,["First: begin","Next: work steadily","Last: finish"],(x,i,at)=>{
        rect(x-67,174,133,152,paper,"earth",at);
        for(let j=0;j<3;j++)path(`M ${x-43} ${211+j*36} h 85`,"earth",undefined,at+.03*j,390,3);
        for(let j=0;j<=i;j++)path(`M ${x-54} ${207+j*37} l 7 8 l 18 -22`,teal,undefined,at+.12+j*.04,480,4);
      });
      return;
    case "tenses":
      letterPanels(d,"When does the action happen?",["Earlier","Now","Later"],["She walked.","She plays.","She will go."],"Past • present • future");
      return;
    case "comma": case "quotes":
      text(450,62,scene==="comma"?"A comma separates items":"Quotation marks enclose spoken words",36);
      rect(105,170,690,153,paper,"earth",.2);
      if(scene==="comma"){
        text(450,247,"I like mangoes, grapes and apples.",31,.35,dark);
        path("M 415 265 H 431",red,undefined,.56,550,5);
        text(450,414,"mangoes  •  grapes  •  apples",27,.77);
      }else{
        text(349,247,"Ravi said,",31,.31,dark);
        text(539,247,"“I am hungry.”",31,.46,dark);
        path("M 433 271 v 10 h 212 v -10",teal,undefined,.58,690,5);
        text(539,414,"Ravi’s exact words",27,.77);
      }
      return;
    case "stones": case "knock": case "rebuild": {
      text(450,62,scene==="stones"?"Lagori begins with seven flat stones":scene==="knock"?"The ball knocks down the stack":"The team rebuilds the stack",36);
      rect(85,129,730,273,"#DAE8C6","good",.13);
      path("M 117 365 H 785 M 117 163 H 785","earth",undefined,.18,680,3);
      const stone=(x:number,y:number,i:number,at:number)=>rect(x-(42-i*3),y,84-i*6,17,[greyForStone(i),gold,clay][i%3]!,"earth",at);
      if(scene==="knock"){
        const stack=Array.from({length:7},(_,i)=>stone(526,339-i*19,i,.23+i*.024));
        stack.forEach(target=>d.hide(target,.59));
        animate(d,14,(i,at)=>{
          if(at<.38)return [];
          const items=[circle(134+i*40,327-(i<9?Math.sin(i/9*Math.PI)*40:0),13,red,"earth",at)];
          if(at>=.59)for(let j=0;j<7;j++){
            const spread=(i-7)*5;
            items.push(stone(514+(j-3)*(12+spread),338+(j%3)*13,j,at));
          }
          return items;
        });
      }else{
        for(let i=0;i<7;i++){
          const at=scene==="rebuild"?i<3?.20:.41+(i-3)*.11:.20+i*.074;
          stone(487,340-i*19,i,at);
          text(572,354-i*19,String(i+1),18,at+.03,dark);
          if(scene==="rebuild"&&i>2)text(677,354-i*19,i<5?"Nidhi":i===5?"Ravi":"Prakash",18,at+.04,dark);
        }
        if(scene==="stones")circle(238,332,15,red,"earth",.73);
      }
      text(451,447,scene==="rebuild"?"One stone at a time":scene==="knock"?"Ball meets the stack":"Count from the bottom to the top",25,.83);
      return;
    }
    case "stag_hill": case "stag_grass": case "stag_pool": case "stag_antlers": {
      const titles={stag_hill:"The old stag on the hillock",stag_grass:"Rain brings the grass back",stag_pool:"The stag looks at his reflection",stag_antlers:"Swift legs and tangled antlers"};
      text(450,62,titles[scene],36);
      path("M 61 377 Q 254 306 423 285 Q 612 253 837 360 V 408 H 61 Z","good",ground,.16,620);
      tree(d,147,299,.21);tree(d,751,281,.28);
      if(scene==="stag_pool"){
        path("M 410 335 Q 652 270 826 336 Q 634 437 410 335 Z","accent",blue,.29,620);
        animal(d,351,289,.42,"stag",1.19);
        path("M 503 324 h 105 m -134 28 h 163 m -117 23 h 108","accent",undefined,.47,510,3);
        path("M 509 325 q 48 35 101 8 m -65 4 l -11 27 l -23 -4 m 50 -19 l 17 23 l 22 -10","earth",undefined,.60,620,4);
        text(448,450,"He sees his antlers in the pool",25,.81);
      }else if(scene==="stag_antlers"){
        animate(d,14,(i,at)=>animal(d,205+i*34,322-i*2,at,"stag",.84));
        path("M 756 205 Q 713 168 636 172 M 687 184 L 642 161 M 696 188 L 652 213","earth",undefined,.44,700,8);
        text(450,451,"The stag runs, then his antlers catch on a branch",24,.82);
      }else{
        animal(d,498,288,.32,"stag",1.13);
        if(scene==="stag_grass"){
          d.add({kind:"flow",id:d.id("englishRain"),x:496,y:138,len:137,spread:196,count:17,size:4,speed:2.3,color:"#4C9AC9"},.28);
        }
        for(let i=0;i<12;i++){
          const x=249+i*35;
          const y=355-Math.sin(i/12*Math.PI)*31;
          path(`M ${x} ${y} q -2 -15 -13 -23 m 13 23 q 2 -21 10 -34 m -10 34 q 10 -12 19 -13`,"good",undefined,(scene==="stag_grass"?.49:.25)+i*.025,495,4);
        }
      }
      return;
    }
    case "swing_rise": case "swing_fall": case "swing_rhythm": {
      const title=scene==="swing_rise"?"Up above the wall":scene==="swing_fall"?"Down toward the garden":"The poem moves like a swing";
      text(450,62,title,36);
      rect(75,104,750,305,"#DBEDF8","accent",.12);
      path("M 77 364 Q 230 212 396 316 Q 590 214 823 346 V 407 H 77 Z","good",ground,.17,720);
      path("M 510 344 q 90 -55 305 -49 l 7 41 q -150 -14 -292 54 Z","accent",blue,.24,660);
      rect(527,329,272,63,clay,"earth",.32);
      for(let j=0;j<4;j++)path(`M 530 ${341+j*13} H 796`,"earth",undefined,.34+j*.04,420,2);
      if(scene==="swing_fall"){
        rect(148,331,84,54,paper,"earth",.31);
        path("M 129 332 l 64 -48 l 58 48 Z","earth","#936245",.39);
        for(let i=0;i<7;i++)circle(252+(i%4)*24,364+Math.floor(i/4)*14,6+i%2*2,i%2?gold:purple,"good",.43+i*.03);
      }
      path("M 256 394 L 357 154 H 502 L 604 397 M 358 154 H 502","earth",undefined,.17,650,10);
      animate(d,18,(i,at)=>{
        const ratio=i/17;
        const a=scene==="swing_rise"?-.62+1.56*ratio:scene==="swing_fall"?.91-1.36*ratio:.80*Math.sin(ratio*Math.PI*3);
        const x=430+175*Math.sin(a),y=155+175*Math.cos(a);
        return [
          path(`M 409 155 L ${x-21} ${y} M 450 155 L ${x+21} ${y}`,"earth",undefined,at,0,4),
          path(`M ${x-29} ${y} h 58`,"earth",undefined,at,0,9),
          ...person(d,x,y-9,at,purple,.76,4),
        ];
      });
      text(450,452,scene==="swing_rhythm"?"Up, down, up again":scene==="swing_rise"?"The child can see far across the countryside":"A green garden and a brown roof",25,.82);
      return;
    }
    case "bell": case "goat_bells": case "change":
      text(450,62,scene==="bell"?"Two tinkling bells":scene==="goat_bells"?"Tara’s new bells":"Chinna returns the extra ₹10",36);
      if(scene==="change"){
        person(d,174,279,.19,purple,1.07);person(d,724,272,.23,gold,1.17);
        rect(470,317,331,47,clay,"earth",.27);
        for(let i=0;i<2;i++) {
          const x=559+i*84;
          path(`M ${x-17} 306 q -23 -47 17 -56 q 40 10 16 56 Z m 17 -57 l -13 -20 m 13 20 l 14 -26`,"earth",gold,.32+i*.06);
        }
        animate(d,12,(i,at)=>{
          const x=236+36*i;
          return [rect(x-32,228,65,34,green,"good",at),text(x,252,"₹10",18,at,dark)];
        });
        text(450,451,"₹100 paid − ₹90 cost = ₹10 due in change",26,.82);
      }else{
        if(scene==="goat_bells"){
          path("M 92 366 Q 431 284 799 350 V 405 H 92 Z","good",ground,.15,680);
          animate(d,16,(i,at)=>{
            const x=166+34*i,y=321-(i%2)*4;
            return [...animal(d,x,y,at,"goat",.96),circle(x+55,y-40,11,gold,"warm",at),
              path(`M ${x+67} ${y-42} q 15 9 0 16`,"warm",undefined,at,0,4)];
          });
        }else{
          animate(d,16,(i,at)=>[345,551].flatMap((base,j)=>{
            const x=base+(j?1:-1)*Math.sin(i*.83)*22;
            return [path(`M ${base} 142 L ${x} 211 M ${x-64} 341 Q ${x-34} 314 ${x-33} 260 Q ${x} 211 ${x+33} 260 Q ${x+34} 314 ${x+64} 341 Z`,"earth",gold,at),
              circle(x,348,10,clay,"earth",at)];
          }));
        }
        text(450,451,"Tinkle, tinkle",27,.82);
      }
      return;
    case "team": case "groups":
      text(450,62,scene==="team"?"Hands joined, we work together":"A collective noun names a group",36);
      if(scene==="team"){
        for(let i=0;i<4;i++)person(d,186+175*i,254,.19+i*.08,[purple,gold,blue,green][i]!,1.25);
        for(let i=0;i<3;i++)path(`M ${218+175*i} 250 Q ${272+175*i} 219 ${327+175*i} 250`,"earth",undefined,.50+i*.10,640,7);
        text(450,432,"Each hand brings the team together",26,.8);
      }else{
        panels(d,["A bunch of flowers","A herd of cows","A choir of singers"],(x,i,at)=>{
          if(i===0){
            for(let j=0;j<5;j++){
              const px=x-64+j*33,py=238-(j%2)*22;
              path(`M ${px} ${py} L ${x} 321`,"good",undefined,at+j*.036,450,4);
              circle(px,py,14,[gold,clay,purple][j%3]!,"earth",at+.065+j*.036);
            }
          }else if(i===1){
            for(let j=0;j<3;j++){
              const cx=x-57+j*57;
              rect(cx-24,241+(j%2)*19,41,32,paper,"earth",at+j*.06);
              circle(cx+20,249+(j%2)*19,10,clay,"earth",at+j*.06);
              path(`M ${cx-16} ${269+(j%2)*19} v 23 m 22 -23 v 23`,"earth",undefined,at+.04+j*.06,390,4);
            }
          }else for(let j=0;j<3;j++)person(d,x-56+j*56,278,at+j*.065,[gold,blue,purple][j]!,.56);
        });
      }
      return;
  }
}

function greyForStone(index:number) {
  return index%2?"#8C9DAD":"#A7AFBC";
}

function creamColour() {
  return paper;
}

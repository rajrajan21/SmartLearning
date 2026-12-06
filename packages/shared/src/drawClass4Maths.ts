import type { evsDrawing } from "./drawEvsNature.js";

type Board=ReturnType<typeof evsDrawing>;
export const class4MathsScenes=["survey","survey_bars","favourite_maths","tally","picture_key","nim","reverse","round","order","leopard_total","leopard_difference","tiger_total","elephant_total","remainder","ink_fold","plane","turn","views","directions","map","hide","hide_above","tree_views","perimeter","fraction_line","fraction_add","fraction_equal","one_sheet","place","hundreds","six_hundreds","seven_tens","chairs","chair_turn","split15","round348","estimate500","money_change","tickets","bus_dist","trip","am_pm","bus_time","time","calendar","units","capacity","weight","building","school","langar","birthday","whole_day","symbols","join_items","remove_items","zero_groups","one_group","matrix"] as const;
type Scene=typeof class4MathsScenes[number];

export function drawClass4Maths(scene:Scene,d:Board){
  const {text,path,rect,circle,hide,add,id}=d;
  switch(scene){
    case "survey": case "survey_bars": case "favourite_maths":{
      const bars=scene!=="survey", small=scene==="favourite_maths";
      const labels=small?["Languages","Maths","Arts"]:["P.E.","Maths","Arts","Languages","World Around Us"];
      const counts=small?[4,8,6]:[11,10,9,8,7];
      text(450,62,small?"Example: which subject is most liked?":bars?"Bar graph of the class survey":"Anjali and Rohan’s class survey",36);
      if(bars){
        const left=122,unit=22, bottom=386;
        for(let tick=0;tick<=12;tick+=2){
          const y=bottom-tick*unit;
          path(`M ${left} ${y} H 854`,"accent",undefined,0.12,320,2);
          text(91,y+6,String(tick),20,0.20);
        }
        for(const [i,label] of labels.entries()){
          const at=.24+i*.093,x=small?250+i*229:186+i*146;
          const height=counts[i]!*unit;
          text(x,420,label,20,at);
          rect(x-38,bottom-height,76,height,i===(small?1:0)?"#F5C87C":"#98C9E8","accent",at);
        }
        text(500,463,"Scale: each marked interval is 2 children",25,.78);
      }else{
        text(305,128,"Subject",26,0.12);text(650,128,"Children",26,0.12);
        path("M 123 147 H 776 M 487 96 V 402","accent",undefined,0.16,550,3);
        for(const [i,label] of labels.entries()){
          const y=187+i*44,at=.23+i*.10;
          text(305,y,label,24,at);text(650,y,String(counts[i]),26,at+.06);
          path(`M 123 ${y+15} H 776`,"accent",undefined,at,320,2);
        }
        text(450,457,"45 responses • one answer per child",26,0.81);
      }
      return;
    }
    case "tally":{
      text(450,65,"Four strokes, then a fifth across",37);
      for(let i=0;i<4;i++)path(`M ${292+i*93} 144 v 188`,"accent",undefined,.16+i*.12,550,8);
      path("M 263 305 L 615 167","warm",undefined,.66,780,9);
      text(450,430,"One bundle represents five answers",31,.83);
      return;
    }
    case "picture_key":{
      text(450,63,"Read the pictograph key first",38);
      for(let i=0;i<3;i++){
        const x=256+i*194,at=.17+i*.19;
        circle(x,204,25,"#DBA986","earth",at);
        path(`M ${x-49} 302 Q ${x-40} 236 ${x} 241 Q ${x+40} 237 ${x+49} 302 Z`,"accent","#A7C9EA",at+.06);
        text(x,357,String((i+1)*2),27,at+.13);
      }
      text(450,450,"1 picture = 2 children   •   3 pictures = 6 children",28,0.79);
      return;
    }
    case "nim":{
      text(450,60,"Reach 10 in the NIM game",37);
      const xx=(n:number)=>85+n*73;
      for(let n=0;n<=10;n++){
        rect(xx(n)-28,239,56,72,n===10?"#F2CF92":"#DCEBF5","accent",0.11+n*.014);
        text(xx(n),283,String(n),25,0.14+n*.014,"#213247");
      }
      path(`M ${xx(7)} 225 Q ${xx(8)} 149 ${xx(9)} 225`,"good",undefined,.39,750,6);
      text(xx(8),171,"+2",25,.49);
      path(`M ${xx(9)} 228 Q ${xx(9.5)} 170 ${xx(10)} 228`,"warm",undefined,.58,600,6);
      text(xx(9.5),184,"+1",23,.66);
      text(450,433,"One possible finish: 7 → 9 → 10",29,.78);
      return;
    }
    case "reverse":{
      text(450,64,"Reverse the order of the digits",37);
      const previous=[];
      for(let i=0;i<3;i++){
        const at=.14+i*.09,x=313+i*139;
        const box=rect(x-52,174,104,113,"#E0EBF8","accent",at);
        const digit=text(x,247,String(i+1),60,at+.05,"#243A5A");
        previous.push(box,digit);
      }
      previous.forEach(target=>hide(target,.51));
      for(let i=0;i<3;i++){
        const at=.51+i*.062,x=313+i*139;
        rect(x-52,174,104,113,"#EBDEEF","accent",at);
        text(x,247,String(3-i),60,at+.05,"#48345C");
      }
      text(450,417,"123 becomes 321",37,.77);
      return;
    }
    case "round":{
      text(450,61,"Which hundred is nearer?",38);
      path("M 120 278 H 780","ink",undefined,.19,650,5);
      for(const [i,[x,label]] of [[120,"1,300"],[450,"1,350"],[780,"1,400"]].entries()){
        path(`M ${x} 250 V 305`,"accent",undefined,.23+i*.068,330,5);
        text(Number(x),353,String(label),28,.30+i*.06);
      }
      circle(483,278,10,"#ECAF63","warm",.51);
      text(483,230,"1,355",29,.59);
      path("M 483 207 Q 644 102 780 225","good",undefined,.63,790,5);
      text(450,445,"1,355 rounds to 1,400",32,.79);
      return;
    }
    case "order":{
      text(450,65,"Order the counts from smallest to largest",35);
      for(const [i,v] of [1131,1355,1817].entries()){
        const x=180+i*270,at=.19+i*.19;
        rect(x-101,173,202,132,"#DBECF8","accent",at);
        text(x,254,v.toLocaleString("en-US"),52,at+.09,"#233E59");
        if(i>0)text(x-135,249,"<",42,at+.15,"warm");
      }
      return;
    }
    case "leopard_total": case "leopard_difference": case "tiger_total": case "elephant_total":{
      const cases={
        leopard_total:{name:"Add the leopard counts",values:[1355,1131,1817],total:4303,sign:"+"},
        leopard_difference:{name:"Work back to the earlier leopard count",values:[8820,749],total:8071,sign:"−"},
        tiger_total:{name:"Add the tiger counts",values:[444,785,560],total:1789,sign:"+"},
        elephant_total:{name:"Add both elephant counts",values:[6049,3054],total:9103,sign:"+"},
      };
      const {name,values,total,sign}=cases[scene];
      text(450,63,name,36);
      ["Thousands","Hundreds","Tens","Ones"].forEach((label,i)=>text(247+i*155,128,label,23,.13));
      for(const [i,n] of values.entries()){
        const y=183+i*56,at=.21+i*.15;
        const digits=String(n).padStart(4," ").split("");
        digits.forEach((digit,j)=>{if(digit!==" ")text(247+j*155,y,digit,38,at+j*.027)});
        if(i>0)text(136,y,sign,35,at);
      }
      path("M 171 357 H 788","accent",undefined,.69,640,5);
      String(total).split("").forEach((digit,j)=>text(247+j*155,417,digit,43,.78+j*.027,"good"));
      return;
    }
    case "remainder":{
      text(450,61,"Share 13 counters among 4 groups",36);
      for(let j=0;j<4;j++){
        const x=100+j*187;
        rect(x,135,149,187,"#E5EEF9","accent",.16);
        for(let i=0;i<3;i++)circle(x+39+i*32,222,12,"#E9AE61","earth",.27+(i*4+j)*.033);
      }
      circle(450,374,13,"#E9AE61","earth",.72);
      text(450,449,"13 ÷ 4 = 3, remainder 1",37,.8);
      return;
    }
    case "ink_fold": case "plane":{
      text(450,61,scene==="plane"?"Both halves of a paper plane match":"Open the paper to reveal matching halves",36);
      if(scene==="plane"){
        path("M 450 129 L 220 379 L 450 325 Z","accent","#BED7EE",.18);
        path("M 450 129 L 680 379 L 450 325 Z","accent","#BED7EE",.45);
        path("M 450 123 V 382","warm",undefined,.62,870,6);
      }else{
        rect(220,128,460,244,"#F4E7CC","earth",.16);
        path("M 450 128 V 372","accent",undefined,.27,730,5);
        for(const [i,[x,y]] of [[352,188],[400,252],[316,301]].entries()){
          circle(x!,y!,26,["#CE7F81","#8DBDF0","#9ABF70"][i]!,"warm",.36+i*.07);
          circle(900-x!,y!,26,["#CE7F81","#8DBDF0","#9ABF70"][i]!,"warm",.62+i*.065);
        }
      }
      text(450,447,"Line of symmetry",29,.81);
      return;
    }
    case "turn":{
      text(450,62,"A full clockwise turn",38);
      circle(450,246,122,"#E5EFF9","accent",.12);
      let previous:string|undefined;
      for(let i=0;i<=8;i++){
        const at=.18+i*.073,angle=i*Math.PI/4;
        if(previous)hide(previous,at);
        previous=add({kind:"arrow",id:id("c4Turn"),x1:450,y1:246,x2:450+97*Math.sin(angle),y2:246-97*Math.cos(angle),stroke:"warm",width:8},at);
      }
      text(450,460,"360° brings the arrow back to its start",28,.81);
      return;
    }
    case "views":{
      text(450,61,"One brick, three views",37);
      add({kind:"solid",id:id("c4Solid"),shape:"cuboid",x:450,y:180,size:141,color:"accent"},.13);
      for(const [i,[w,h,label]] of [[162,68,"Top"],[162,48,"Front"],[68,48,"Side"]].entries()){
        const x=203+i*246,at=.34+i*.17;
        rect(x-Number(w)/2,329-Number(h)/2,Number(w),Number(h),"#C8E0EF","earth",at);
        text(x,431,String(label),29,at+.08);
      }
      return;
    }
    case "hide": case "hide_above": case "tree_views":{
      if(scene==="tree_views"){
        text(450,61,"The tree from above and from the front",36);
        circle(255,247,86,"#A7C88A","good",.18);
        rect(590,236,34,118,"#BA987A","earth",.29);
        for(let i=0;i<3;i++)circle(560+i*50,202+(i%2)*14,57,"#9ABB87","good",.38+i*.083);
        text(255,431,"Top view",28,.72);text(622,431,"Front view",28,.81);
        return;
      }
      const above=scene==="hide_above";
      text(450,62,above?"Mini can see more from above":"Who can Jagat see from here?",37);
      rect(79,143,739,231,"#DDE8B8","good",.13);
      if(above)rect(489,202,157,112,"#DFA680","earth",.18);
      else{
        rect(514,208,110,118,"#E3BD96","earth",.19);
        path("M 478 208 L 568 145 L 660 208 Z","earth","#D79A78",.25);
      }
      circle(364,239,42,"#9EBF7D","good",.27);
      circle(187,270,17,"#E6B16E","warm",.36);
      circle(336,325,15,"#80AFCF","accent",.50);
      if(above){
        circle(631,189,15,"#80AFCF","accent",.59);
        circle(697,266,15,"#80AFCF","accent",.68);
      }else path("M 209 277 L 314 316","warm",undefined,.62,620,5);
      text(190,422,above?"Above the play area":"View from the ground",27,.73);
      text(628,422,above?"Hiding places are visible":"The hut can block the view",26,.81);
      return;
    }
    case "directions": case "map":{
      text(450,61,scene==="map"?"Read a school map from above":"Go two steps, turn left, then go three",35);
      for(let i=0;i<=8;i++)path(`M ${212+i*59} 114 V 409`,"accent",undefined,.11,260,2);
      for(let j=0;j<=5;j++)path(`M 212 ${114+j*59} H 684`,"accent",undefined,.14,260,2);
      circle(507,350,11,"#EDBE75","earth",.29);
      path("M 507 350 V 232 H 330","good",undefined,.35,1180,7);
      circle(330,232,12,"#E89571","warm",.68);
      text(510,441,scene==="map"?"Gate":"Start facing up",25,.43);
      text(330,192,scene==="map"?"Classroom":"Finish",25,.78);
      return;
    }
    case "perimeter":{
      text(450,60,"Measure all the way around",37);
      const corners=[[244,141],[656,141],[656,384],[244,384]];
      for(const [i,[x,y]] of corners.entries()){
        const [x2,y2]=corners[(i+1)%4]!;
        path(`M ${x} ${y} L ${x2} ${y2}`,"accent",undefined,.16+i*.15,580,6);
      }
      text(450,120,"5 cm",26,.28);text(708,267,"3 cm",26,.43);
      text(450,421,"5 cm",26,.59);text(191,267,"3 cm",26,.72);
      text(450,475,"5 + 3 + 5 + 3 = 16 cm",31,.81);
      return;
    }
    case "fraction_line": case "fraction_add": case "fraction_equal":{
      text(450,61,scene==="fraction_line"?"Fractions between zero and one":scene==="fraction_add"?"Add quarters of the same whole":"One half equals two quarters",36);
      if(scene==="fraction_line"){
        path("M 110 266 H 790","ink",undefined,.15,740,5);
        for(let i=0;i<5;i++){
          const x=110+i*170,at=.25+i*.09;
          path(`M ${x} 238 V 292`,"accent",undefined,at,430,5);
          text(x,351,["0","¼","²⁄₄","¾","1"][i]!,33,at+.10);
        }
        text(450,183,"½",41,.78,"warm");
      }else{
        for(let i=0;i<4;i++){
          const x=114+i*168;
          const filled=i<(scene==="fraction_add"?3:2);
          rect(x,185,168,104,filled?(scene==="fraction_add"&&i===0?"#F0C886":"#A9D6EB"):"#F3EEE3","accent",.16+i*.13);
        }
        if(scene==="fraction_equal")path("M 114 318 V 352 H 450 V 318","warm",undefined,.70,680,5);
        text(450,430,scene==="fraction_add"?"¼ + ²⁄₄ = ¾":"½ = ²⁄₄",38,.81);
      }
      return;
    }
    case "one_sheet":{
      text(450,63,"Ikra and Samina have one sheet to share",35);
      rect(260,151,380,237,"#F7E9CF","earth",.17);
      path("M 304 280 Q 417 172 431 302 M 483 255 Q 548 166 596 253","accent",undefined,.40,960,7);
      text(450,451,"How can both get the same amount?",28,.77);
      return;
    }
    case "place": case "hundreds": case "round348":{
      const values=scene==="place"?["3","4","2","5"]:scene==="hundreds"?["1","0","0","0"]:["","3","4","8"];
      text(450,61,scene==="place"?"Build the value of 3,425":scene==="hundreds"?"Ten hundreds make one thousand":"Round 348 to the nearest ten",36);
      for(const [i,value] of values.entries()){
        const x=151+199*i,at=.17+i*.12;
        rect(x-82,153,164,143,"#DCEBF8","accent",at);
        text(x,201,["Thousands","Hundreds","Tens","Ones"][i]!,21,at+.03,"#273D59");
        if(value)text(x,268,value,45,at+.10,"#273D59");
      }
      text(450,435,scene==="place"?"3,000 + 400 + 20 + 5":scene==="hundreds"?"1,000 = 10 × 100":"348 is nearer 350 than 340",31,.76);
      return;
    }
    case "split15":{
      text(450,61,"Split 5 × 15 into 5 × 10 and 5 × 5",36);
      for(let row=0;row<5;row++)for(let col=0;col<15;col++){
        circle(168+col*39+(col>=10?29:0),152+row*46,11,col>=10?"#F0C379":"#A9D2A7","earth",.15+row*.082+col*.020);
      }
      path("M 553 125 V 355","warm",undefined,.68,540,5);
      text(450,440,"50 + 25 = 75",37,.81);
      return;
    }
    case "chairs": case "chair_turn": {
      const rows=scene==="chairs"?6:8, cols=48/rows;
      text(450,61,`${rows} rows of ${cols} chairs`,37);
      for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
        const at=.16+row*.057+col*.021,x=450+(col-(cols-1)/2)*70,y=132+row*34;
        rect(x-12,y,24,21,"#D9C69B","earth",at);
        path(`M ${x-15} ${y+17} v 10 h 30 v -10`,"accent",undefined,at+.026,260,3);
      }
      text(450,445,`${rows} × ${cols} = 48`,38,.81);
      return;
    }
    case "six_hundreds": case "seven_tens":{
      const hundreds=scene==="six_hundreds";
      text(450,62,hundreds?"Three groups of two hundreds":"Seven groups of ten",37);
      if(hundreds){
        for(let i=0;i<3;i++){
          const x=150+i*225,at=.17+i*.17;
          rect(x,141,159,211,"#E5EFF5","accent",at);
          for(let n=0;n<2;n++)rect(x+52,164+n*91,55,55,"#AFCB96","good",at+.08+n*.08);
          text(x+80,406,"200",29,at+.24);
        }
      }else{
        for(let i=0;i<7;i++){
          const x=243+i*69,at=.16+i*.082;
          rect(x-15,146,30,188,"#E8CC91","earth",at);
          for(let n=1;n<10;n++)path(`M ${x-15} ${146+n*18.8} h 30`,"earth",undefined,at+.04,260,2);
        }
      }
      text(450,465,hundreds?"3 × 200 = 600":"7 × 10 = 70",33,.8);
      return;
    }
    case "estimate500": case "money_change": case "tickets": case "bus_dist": case "trip": case "am_pm": case "bus_time":{
      const detail={
        estimate500:["Round each number before adding","198 → 200","305 → 300","About 500"],
        money_change:["Count up from the bill to the amount paid","₹475 bill","+ ₹25 change","₹500 paid"],
        tickets:["Five tickets at ₹15 each","₹15 × 5","₹75 total",""],
        bus_dist:["Distance at 60 km each hour","60 km after 1 hour","120 km after 2 hours","180 km after 3 hours"],
        trip:["Three children pay for the field trip","₹500 for each child","₹500 + ₹500 + ₹500","₹1,500 total"],
        am_pm:["Read evening time on a 24-hour clock","7:00 p.m.","7 + 12 = 19","19:00"],
        bus_time:["Follow the two-hour bus journey","7:00 departure","8:00 after one hour","9:00 arrival"],
      }[scene];
      text(450,61,detail[0]!,35);
      for(const [i,part] of detail.slice(1).filter(Boolean).entries()){
        const y=179+i*103,at=.18+i*.22;
        rect(151,y-49,599,70,"#DCEAF7","accent",at);
        text(450,y,part,32,at+.10,"#233A58");
      }
      return;
    }
    case "time":{
      text(450,61,"From 4:00 to 6:30",38);
      for(const [i,[x,h,m,time]] of [[211,4,0,"4:00"],[450,6,0,"6:00"],[689,6,30,"6:30"]].entries()){
        const at=.16+i*.23;
        circle(Number(x),239,83,"#E8F0F6","accent",at);
        for(let n=0;n<12;n++){
          const angle=n*Math.PI/6;
          path(`M ${Number(x)+68*Math.sin(angle)} ${239-68*Math.cos(angle)} L ${Number(x)+78*Math.sin(angle)} ${239-78*Math.cos(angle)}`,"#273D59",undefined,at);
        }
        d.add({kind:"text",id:id("c4Time"),x:Number(x),y:384,text:String(time),size:26,anchor:"middle",color:"ink"},at+.11);
        // Clock hands are drawn here so the hour offsets include the half hour.
        const hand=(angle:number,r:number,color:string)=>path(`M ${x} 239 L ${Number(x)+r*Math.sin(angle)} ${239-r*Math.cos(angle)}`,color,undefined,at+.07,440,6);
        hand((Number(h)+Number(m)/60)*Math.PI/6,43,"#A04432");
        hand(Number(m)*Math.PI/30,61,"#285080");
      }
      text(450,459,"2 hours and 30 minutes",30,.81);
      return;
    }
    case "calendar":{
      text(450,63,"Look for 29 February",38);
      for(let i=0;i<2;i++){
        const x=135+i*379,at=.17+i*.23;
        rect(x,124,254,252,"#DDECF7","accent",at);
        text(x+127,171,i?"February 2025":"February 2024",24,at+.09,"#273D59");
        ["Su","Mo","Tu","We","Th","Fr","Sa"].forEach((day,j)=>text(x+31+j*32,199,day,13,at+.12,"#273D59"));
        for(let day=1;day<=(i?28:29);day++){
          const key=day===29;
          const slot=day-1+(i?6:4);
          const xx=x+31+slot%7*32,y=230+Math.floor(slot/7)*28;
          if(key)circle(xx,y-6,14,"#E9B86E","earth",.71);
          text(xx,y,String(day),16,key?.76:at+.12,"#273D59");
        }
      }
      text(450,446,"2024 has one extra day in February",27,.82);
      return;
    }
    case "units": case "capacity": case "weight":{
      text(450,62,scene==="units"?"Compare weights in the same unit":scene==="capacity"?"One litre is 1,000 millilitres":"A market balance",36);
      if(scene==="capacity"){
        path("M 282 162 H 539 L 516 378 H 303 Z M 538 200 Q 650 194 620 293 Q 604 316 525 324","accent","#D1E8F1",.17);
        path("M 292 212 H 532 L 516 377 H 304 Z","accent","#87C9ED",.46);
        for(let i=0;i<4;i++)path(`M 303 ${231+i*41} h 42`,"warm",undefined,.48+i*.075,370,4);
        text(450,454,"1 L = 1,000 mL",36,.8);
      }else if(scene==="weight"){
        path("M 367 383 L 450 238 L 532 383 Z","accent","#BFDBEA",.15);
        path("M 205 222 L 691 254 M 205 222 L 159 306 H 251 Z M 691 254 L 649 337 H 733 Z","ink",undefined,.30,730,5);
        for(let i=0;i<3;i++)circle(178+i*29,299,12,"#E99D64","earth",.52+i*.066);
        rect(666,290,52,45,"#B1C9E3","accent",.74);
      }else{
        for(const [i,[value,label]] of [["2 kg","2,000 g"],["1,500 g","1,500 g"]].entries()){
          const x=253+i*389,at=.2+i*.21;
          rect(x-131,148,262,184,"#DCEBF7","accent",at);
          text(x,220,value!,37,at+.10,"#233A58");text(x,282,label!,30,at+.19,"#233A58");
        }
        text(450,442,"2,000 g > 1,500 g",33,.80);
      }
      return;
    }
    case "building":{
      text(450,63,"Build a model with solid blocks",36);
      rect(251,366,398,48,"#B7CFE3","accent",.18);
      rect(286,211,100,156,"#E6BB8C","earth",.37);
      rect(514,211,100,156,"#E6BB8C","earth",.48);
      rect(265,149,370,64,"#DAB6A0","earth",.66);
      text(450,471,"Roof, pillars and base",28,.82);
      return;
    }
    case "school": case "langar": case "birthday":{
      const name={school:"Daisy and Lou’s school in Shillong",langar:"Prepare for the community lunch",birthday:"Parv’s birthday"}[scene];
      text(450,62,name,37);
      if(scene==="school"){
        path("M 87 347 L 221 183 L 368 348 M 493 345 L 627 158 L 811 345","good","#C4DDB0",.16);
        rect(328,202,250,173,"#E2C39C","earth",.31);
        path("M 301 209 L 452 120 L 610 209 Z","earth","#D69675",.43);
        rect(418,287,62,88,"#BE9572","earth",.64);
      }else{
        rect(208,264,482,113,"#DEB993","earth",.17);
        if(scene==="birthday"){
          rect(341,197,219,75,"#E4AEA9","warm",.37);
          for(let i=0;i<5;i++){
            const x=373+i*38,at=.48+i*.059;
            path(`M ${x} 195 v -43`,"accent",undefined,at,340,6);
            circle(x,143,6,"#F2C976","warm",at+.12);
          }
        }else{
          for(let i=0;i<5;i++){
            circle(274+i*87,285,26,"#F5EAD2","accent",.32+i*.092);
            circle(274+i*87,285,12,"#D7B071","earth",.43+i*.092);
          }
        }
      }
      text(450,449,scene==="school"?"Shillong, Meghalaya":scene==="langar"?"How many people will come?":"What date is Parv’s birthday?",27,.84);
      return;
    }
    case "whole_day": case "symbols":{
      const isDay=scene==="whole_day";
      text(450,62,isDay?"A day has 24 hours":"What does the story ask us to find?",36);
      for(const [i,word] of (isDay?["00:00 midnight","12:00 noon","24:00 next midnight"]:["What is given?","What must we find?","Which operation fits?"]).entries()){
        const x=217+i*235,at=.18+i*.22;
        rect(x-106,211,212,70,"#DCEBF6","accent",at);
        text(x,253,word,20,at+.1,"#253B59");
      }
      return;
    }
    case "zero_groups": case "one_group": case "join_items": case "remove_items":{
      const group=scene==="zero_groups"||scene==="one_group";
      const subtract=scene==="remove_items",zero=scene==="zero_groups";
      text(450,62,group?(zero?"No groups of four":"One group of four"):(subtract?"Take away three counters":"Join two groups"),37);
      if(group){
        if(!zero){
          rect(308,154,284,192,"#E4EDF6","accent",.22);
          for(let i=0;i<4;i++)circle(358+i*61,242,17,"#EABB76","earth",.33+i*.1);
        }else rect(308,154,284,192,"#E4EDF6","accent",.28);
        text(450,438,zero?"0 × 4 = 0":"1 × 4 = 4",36,.80);
      }else{
        for(let i=0;i<8;i++){
          const x=204+i*70,at=.18+i*.059;
          const target=circle(x,249,19,i<5?"#F0C481":"#A8CAE7","earth",at);
          if(subtract&&i>=5)hide(target,.63+(i-5)*.063);
        }
        text(450,430,subtract?"8 − 3 = 5":"5 + 3 = 8",38,.82);
      }
      return;
    }
    case "matrix":{
      text(450,64,"Find the factors in a mystery matrix",36);
      for(let row=0;row<2;row++)for(let col=0;col<2;col++){
        const x=271+col*161,y=141+row*123;
        rect(x,y,131,103,"#DFEDF7","accent",.15+row*.10+col*.045);
      }
      text(697,207,"Product: 10",27,.39);text(697,328,"Product: 24",27,.48);
      text(337,207,"2",31,.61,"#243858");text(497,207,"5",31,.71,"#243858");
      text(450,452,"One row can be 2 × 5 = 10",27,.81);
      return;
    }
  }
}

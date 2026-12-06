import type { BoardObject, ClassAction } from "./classroom.js";

const clockStages = {
 hands: ["The two hands of a clock",3,0,0,"Short hand: hours","Long hand: minutes"],
 analogue: ["An analogue clock shows time with hands",3,0,0,"",""],
 digital: ["The same time in digits",3,0,0,"3:00",""],
 three: ["3 o’clock",3,0,0,"Minute hand at 12",""],
 five: ["Each step around the dial is five minutes",3,0,5,"3:00 → 3:05","5 minutes have passed"],
 sixty: ["Twelve steps of five minutes make one hour",3,0,60,"12 × 5 = 60 minutes",""],
 half: ["Half past four",4,0,30,"4:30","30 minutes past 4"],
 quarter: ["Quarter past four",4,0,15,"4:15","15 minutes past 4"],
 before: ["Quarter to five",4,0,45,"4:45","15 minutes until 5"],
 breakfast: ["Hetal’s breakfast",7,0,15,"7:00 → 7:15","15 minutes"],
 halfEight: ["Half past eight",8,0,30,"8:30","The hour hand is halfway to 9"],
 game: ["Follow the minute hand through 9 o’clock",8,45,30,"8:45 → 9:15","30 minutes"],
} as const;

type Stage = keyof typeof clockStages | "week" | "year" | "july" | "july_walk" | "july_reopens";
const weekdays = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];

export function drawTimeLesson(stage: Stage,objects:BoardObject[],actions:ClassAction[],id:(prefix:string)=>string){
  function show(object:BoardObject,at=0){
    objects.push(object);actions.push({do:"show",target:object.id,at,ms:0});
  }
  function text(x:number,y:number,value:string,size=28,at=0,color="ink"){
    show({kind:"text",id:id("timeText"),x,y,text:value,size,color,anchor:"middle"},at);
  }
  function cell(x:number,y:number,w:number,h:number,fill:string,at=0){
    show({kind:"rect",id:id("timeCell"),x,y,w,h,rx:8,stroke:"accent",fill,width:2},at);
  }
  if(stage in clockStages){
    const [heading,hour,minute,elapsed,digits,note]=clockStages[stage as keyof typeof clockStages];
    text(450,64,heading,36);
    const clock=id("lessonClock");
    show({kind:"clock",id:clock,cx:digits||note?283:450,cy:260,r:148});
    actions.push({do:"time",target:clock,hour,minute,at:0,ms:0});
    if(elapsed){
      const end=minute+elapsed;
      if(elapsed===60){
        actions.push({do:"time",target:clock,hour,minute:30,at:0.22,ms:430});
      }
      actions.push({do:"time",target:clock,hour:hour+Math.floor(end/60),minute:end%60,at:elapsed===60?0.50:0.27,ms:elapsed===60?430:820});
    }
    if(digits) text(648,246,digits,digits.length>6?46:63,elapsed?0.63:0.27,"accent");
    if(note)text(647,330,note,note.length>27?23:29,elapsed?0.73:0.51);
    return;
  }
  if(stage==="week"||stage==="year"){
    const labels=stage==="week"?weekdays:months;
    const cols=stage==="week"?7:4;
    const spacing=stage==="week"?111:181;
    const left=(900-cols*spacing)/2;
    text(450,66,stage==="week"?"Seven days make a week":"Twelve months make a year",38);
    labels.forEach((label,i)=>{
      const x=left+(i%cols)*spacing,y=stage==="week"?206:135+Math.floor(i/cols)*101;
      const at=0.10+i*(stage==="week"?0.095:0.056);
      cell(x,y,spacing-12,62,i%2?"#E1EEDF":"#DCE9F9",at);
      text(x+(spacing-12)/2,y+40,label,27,at);
    });
    return;
  }
  text(450,66,stage==="july_walk"?"Three days after Monday 22 July":stage==="july_reopens"?"15 days after Sunday 7 July":"July 2024",38);
  weekdays.forEach((day,i)=>text(171+i*93,126,day,24));
  for(let day=1;day<=31;day++){
    const x=131+((day-1)%7)*93,y=146+Math.floor((day-1)/7)*57;
    const walking=stage==="july_walk"&&day>=22&&day<=25;
    const reopening=stage==="july_reopens"&&(day===7||day===22);
    cell(x,y,79,47,walking||reopening?"#F3D38E":"#E1EAF4",walking?0.12+(day-22)*0.16:reopening?(day===7?0.14:0.62):0);
    text(x+39,y+33,String(day),23,walking?0.12+(day-22)*0.16:reopening?(day===7?0.14:0.62):0);
  }
  if(stage==="july_walk")text(450,464,"Monday 22 → Tuesday 23 → Wednesday 24 → Thursday 25",24,0.77);
  if(stage==="july_reopens")text(450,464,"Sunday 7 + 15 days = Monday 22",28,0.76);
}

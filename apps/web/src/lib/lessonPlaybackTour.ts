import { store } from "./storage";
import type { TourStep } from "./spotlightTour";

const viewed = new Map<string, {day:string; count:number}>();
export function claimPlaybackTour(profile:string, limit:number, date=new Date(), feature = "tour") {
  const key="ss.lesson.playback."+feature+"."+profile;
  const day=[date.getFullYear(),date.getMonth()+1,date.getDate()].join("-");
  const saved=store.getJson<{day:string;count:number}>(key);
  const previous=viewed.get(key);
  const count=Math.max(saved?.day===day ? Number(saved.count)||0 : 0, previous?.day===day ? previous.count : 0);
  if(!Number.isFinite(limit)||limit<=count) return false;
  const next={day,count:count+1};
  viewed.set(key,next);
  store.setJson(key,next);
  return true;
}
const controls=[
  ["play","Play and pause","Start the teacher’s explanation, or pause here to work through a step.","பாடத்தை இயக்கவும் நிறுத்தவும்","விளக்கத்தைக் கேட்க இயக்கவும். சிந்திக்க நேரம் தேவைப்பட்டால் இடைநிறுத்தவும்."],
  ["expand","Expand the board","Expand gives the drawing more space. Restore returns to the usual view.","பலகையை விரிவாக்கு","வரைபடத்தைப் பெரிதாகப் பார்க்க விரிவாக்கவும். மீண்டும் அழுத்தி வழக்கமான அளவுக்குத் திரும்பலாம்."],
  ["speed","Playback speed","Choose a comfortable pace. Set as default saves it for later lessons.","பேச்சின் வேகம்","உங்களுக்கு ஏற்ற வேகத்தைத் தேர்ந்தெடுத்து அடுத்த பாடங்களுக்கும் சேமிக்கலாம்."],
  ["teacher","Teacher voice","This shows the teacher for this lesson. Use the menu when another recording is available.","ஆசிரியர் குரல்","இந்தப் பாடத்தின் குரலை இங்கே காணலாம். வேறு பதிவு இருந்தால் பட்டியலில் தேர்ந்தெடுக்கலாம்."],
  ["model","Learning model","Choose Foundation for concept basics or Textbook for chapter sections and worked examples.","கற்றல் முறை","அடிப்படைக் கருத்துகளுக்கு Foundation, பாடப்பகுதிகளுக்கும் எடுத்துக்காட்டுகளுக்கும் Textbook முறையைத் தேர்ந்தெடுக்கவும்."],
  ["theme","Board appearance","Switch between a light board and a dark chalkboard.","பலகையின் தோற்றம்","வெளிர் பலகைக்கும் கரும்பலகைக்கும் இடையில் மாறலாம்."],
];
export const playbackSteps:TourStep[]=controls.map(([id,en,body,ta,tamil])=>({
  id:"playback-"+id,selector:'[data-playback-tour="'+id+'"]',title:{en:en!,ta},body:{en:body!,ta:tamil}
}));

import type { useSettings } from "./settings";

type Settings = ReturnType<typeof useSettings>;
export type Result = { href: string; label: string; detail?: string };
type Section = Result & { keywords: RegExp };

export function sections(s: Settings, board: string): Section[] {
  const ta = s.lang === "ta";
  const cls = s.get<number[]>("catalog.openClasses")[0] ?? 3;
  const mastery = s.get("feature.mastery") === true;
  const links: Section[] = [];
  const add = (enabled: boolean, href: string, label: string, detail: string, keywords: RegExp) => {
    if (enabled) links.push({ href, label, detail, keywords });
  };
  add(s.get("feature.classroom") === true, "/classroom", "Sharp Classroom", ta ? "ஆசிரியர் விளக்கத்துடன் பாடங்களைக் கற்கலாம்." : "Watch guided lessons and follow the teacher’s explanation.", /classroom|teacher voice|lesson videos|வகுப்பறை/i);
  add(s.get("feature.virtualLab") === true, "/virtual-lab", ta ? "மெய்நிகர் ஆய்வகம்" : "Virtual Lab", ta ? "ஊடாடும் ஆய்வுகளை முயலுங்கள்." : "Try simulations, maths activities and the 2-Player Arena.", /^(?:virtual )?labs?$|^experiments?$|ஆய்வகம்|^arena$/i);
  add(s.get("feature.papers") === true, "/papers", ta ? "வினாத்தாள்கள்" : "Question Papers", ta ? "வினாத்தாள்களைத் தேர்ந்தெடுத்துப் பயிற்சி செய்யுங்கள்." : "Browse sample and previous-year papers by board, class and subject.", /^(?:(?:question|sample|previous year|exam) )?papers?$|^வினாத்தாள்(?:கள்)?$/i);
  add(mastery && s.get("mastery.revision.enabled") === true, "/revise", ta ? "மீள்பார்வை" : "Revise", ta ? "முன்பு பயின்ற வினாக்களை மீண்டும் முயலுங்கள்." : "Practise questions you’ve already attempted.", /revis(e|ion)|மீள்பார்வை/i);
  add(mastery && s.get("mastery.progressPage") === true, "/progress", ta ? "என் முன்னேற்றம்" : "My Progress", ta ? "கற்றல் முன்னேற்றத்தைப் பாருங்கள்." : "See completed work and learning progress.", /\bprogress\b|முன்னேற்றம்/i);
  add(s.get("notebook.enabled") === true && s.get("feature.lessons") === true, "/notebook", ta ? "என் குறிப்பேடு" : "My Notebook", ta ? "சேமித்த பாடங்களையும் குறிப்புகளையும் பாருங்கள்." : "Find saved lessons and notes.", /notebook|saved (?:lessons|notes)|குறிப்பேடு/i);
  add(s.get("feature.parentDashboard") === true, "/parent", ta ? "பெற்றோர் அறிக்கை" : "Parent reports", ta ? "மாணவர் அறிக்கைகளைப் பார்க்கலாம்." : "Sign in as a parent to view and print learning reports.", /\breport cards?\b|parent (?:reports?|dashboard)|பெற்றோர் அறிக்கை/i);
  add(s.get("feature.textbooks") === true, "/books", ta ? "பாடப்புத்தகங்கள்" : "Textbooks", ta ? "வகுப்பு வாரியாகப் பாடப்புத்தகங்களைத் திறக்கலாம்." : "Find textbooks by class and subject.", /^textbooks?$|^பாடப்புத்தகம்(?:கள்)?$/i);
  add(s.get("feature.library") === true, "/library", ta ? "மின்நூலகம்" : "E-Library", ta ? "கதை மற்றும் கற்றல் நூல்களைப் படிக்கலாம்." : "Read story and learning books.", /^(?:e.library|library|story ?books?)$|^மின்நூலகம்$/i);
  add(s.get("feature.gk") === true, "/gk", ta ? "பொது அறிவு" : "General Knowledge", ta ? "பொது அறிவுப் பாடங்களையும் புதிர்களையும் காணலாம்." : "Explore GK lessons and puzzles.", /^(?:general knowledge|gk|பொது அறிவு)$/i);
  add(s.get("feature.lessons") === true, `/${board.toLowerCase()}/${cls}`, ta ? "பாடங்கள்" : "Subjects", ta ? "வகுப்பையும் பாடத்தையும் தேர்ந்தெடுக்கவும்." : "Choose a class, then browse its subjects and chapters.", /^(?:subjects?|lessons?|பாடங்கள்)$/i);
  add(s.get("browse.explore.enabled") === true, "/explore", ta ? "ஆராயுங்கள்" : "Explore", ta ? "செயல்பாடுகளைக் காணலாம்." : "Browse activities and learning resources.", /\bexplore\b/i);
  add(true, "/faq", ta ? "அடிக்கடி கேட்கும் கேள்விகள்" : "FAQ", ta ? "தளத்தைப் பயன்படுத்துவது பற்றிய பதில்கள்." : "Find answers about using SharpStudy.", /\bfaq\b|frequently asked questions/i);
  add(true, "/account", ta ? "கணக்கு" : "Account", ta ? "உள்நுழையவும் அல்லது கணக்கைப் பார்க்கவும்." : "Sign in or manage your account.", /\b(?:sign in|log in|account|profile)\b|உள்நுழை/i);
  return links;
}


import { useId, useState, type FormEvent } from "react";
import { Link } from "wouter";
import { type SearchHit, type TopicDetail } from "@studysmart/shared";
import { useSettings } from "../lib/settings";
import { readPublicJson } from "../lib/publicResource";
import { requestTopic } from "../lib/curriculum";
import { AskTeacher } from "./AskTeacher";

type Destination = { href: string; label: string; terms: RegExp };
type Answer = { text: string; links: { href: string; label: string }[] };

export default function SharpAiPanel({ board, page, close }: { board: string; page: string; close: () => void }) {
  const s = useSettings();
  const id = useId();
  const ta = s.lang === "ta";
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [answer, setAnswer] = useState<Answer>();
  const [topic, setTopic] = useState<TopicDetail>();
  const [mode, setMode] = useState<"find" | "ask">("find");
  const parts = page.split("/").filter(Boolean);
  const academic = parts[0] === "classroom" ? parts.slice(1) : parts;
  const tutorPlacement = /\/(practice|quiz)$/.test(page) ? "tutor.inPractice" : "tutor.inLessons";
  const hasTopic = academic.length >= 5 && /^\d+$/.test(academic[1] ?? "") && s.get(tutorPlacement) === true;
  const links: Destination[] = [
    ...(s.get("feature.classroom") === true ? [{ href: "/classroom", label: "Sharp Classroom", terms: /classroom|lesson videos|teacher voice|வகுப்பறை/i }] : []),
    ...(s.get("feature.virtualLab") === true ? [{ href: "/virtual-lab", label: "Virtual Lab", terms: /virtual lab|experiments?|arena|ஆய்வகம்/i }] : []),
    ...(s.get("feature.papers") === true && s.get("papers.nav.show") !== false ? [{ href: "/papers", label: "Question Papers", terms: /question papers?|sample papers?|previous year|வினாத்தாள்/i }] : []),
    ...(s.get("feature.mastery") === true && s.get("mastery.revision.enabled") === true ? [{ href: "/revise", label: "Revise", terms: /revis(e|ion)|review mistakes|மீள்பார்வை/i }] : []),
    ...(s.get("feature.library") === true ? [{ href: "/library", label: "E-Library", terms: /e.library|story\s?books?|e.books?|நூலகம்/i }] : []),
    ...(s.get("feature.gk") === true ? [{ href: "/gk", label: "General Knowledge", terms: /general knowledge|\bgk\b|பொது அறிவு/i }] : []),
  ];

  async function openTutor() {
    setMode("ask");
    if (topic) return;
    const [code, grade, subject, chapter, slug] = academic;
    setBusy(true);
    setAnswer(undefined);
    try {
      setTopic(await requestTopic(code!, Number(grade), subject!, chapter!, slug!));
    } catch {
      setAnswer({ text: ta ? "பாடத்தை இப்போது திறக்க இயலவில்லை." : "The lesson couldn’t be opened. Try again.", links: [] });
    } finally { setBusy(false); }
  }

  async function find(event: FormEvent) {
    event.preventDefault();
    if (busy || !query.trim()) return;
    const q = query.trim();
    const matches = links.filter(destination => destination.terms.test(q));
    if (matches.length) {
      setAnswer({ text: ta ? "இங்கே தொடங்கலாம்." : "Start here.", links: matches });
      return;
    }
    const words = q.replace(/^(?:can you |please )?(?:where (?:can|do) i (?:find|study)|show me|help me (?:find|with)|find|what is|tell me about)\s+/i, "").trim().replace(/[?!]+$/g, "").slice(0, 80);
    if (!words) return;
    setBusy(true);
    try {
      let hits: SearchHit[] = [];
      if (s.get("feature.search") === true) {
        const result = await readPublicJson<{ hits: SearchHit[] }>(`/api/v1/curriculum/boards/${encodeURIComponent(board)}/search?q=${encodeURIComponent(words)}&limit=5`);
        hits = result.hits;
      }
      const matched = hits.map(hit => ({
        href: ["", board.toLowerCase(), hit.classLevel, hit.subjectSlug, hit.chapterSlug, hit.topicSlug].filter(part => part !== undefined).join("/"),
        label: s.name(hit.name) + " · " + (ta ? "வகுப்பு " : "Class ") + hit.classLevel,
      }));
      setAnswer({ text: matched.length ? (ta ? "பொருந்தும் பாடங்கள்." : "Here are the closest matches.") : (ta ? "ஒரு பாடத் தலைப்பைத் தேடுங்கள்." : "Try a chapter name or a topic such as fractions."), links: matched });
    } catch {
      setAnswer({ text: ta ? "இப்போது தேட இயலவில்லை." : "Search couldn’t finish. Try again.", links: [] });
    } finally { setBusy(false); }
  }

  return <section className="help-hub-menu sharp-ai-panel" role="dialog" aria-labelledby={id}>
    <div className="help-hub-head"><strong id={id}>Sharp AI</strong><button type="button" className="help-hub-close" aria-label={ta ? "மூடு" : "Close Sharp AI"} onClick={close}>×</button></div>
    {hasTopic && <div className="sharp-ai-modes" role="group" aria-label="Sharp AI tools">
      <button type="button" className="btn ghost sm" aria-pressed={mode === "find"} disabled={busy} onClick={() => { setMode("find"); setAnswer(undefined); }}>{ta ? "தேடு" : "Find on SharpStudy"}</button>
      <button type="button" className="btn ghost sm" aria-pressed={mode === "ask"} disabled={busy} onClick={() => void openTutor()}>{ta ? "இந்தப் பாடம் பற்றி கேள்" : "Ask about this topic"}</button>
    </div>}
    {mode === "ask" && topic ? <AskTeacher topicId={topic.topic.id} about={s.name(topic.topic.name)} initialOpen embedded /> :
      mode === "find" && <>
        <form className="sharp-ai-form" onSubmit={find}>
          <label className="sr" htmlFor={id + "-query"}>{ta ? "தலைப்பைத் தேடு" : "Ask where to find something"}</label>
          <input id={id + "-query"} type="search" autoFocus value={query} maxLength={140} autoComplete="off" onChange={event => setQuery(event.target.value)} placeholder={ta ? "தலைப்பு அல்லது பக்கம்" : "Try fractions or question papers"} />
          <button type="submit" className="btn" disabled={busy || !query.trim()}>{ta ? "தேடு" : "Find"}</button>
        </form>
        {!answer && !busy && <ul className="sharp-ai-links">{links.slice(0, 3).map(link => <li key={link.href}><Link href={link.href} onClick={close}>{link.label}</Link></li>)}</ul>}
      </>}
    {busy && <p role="status">{ta ? "தேடுகிறது…" : "Looking that up…"}</p>}
    {answer && <div aria-live="polite"><p>{answer.text}</p>
      {answer.links.length > 0 && <ul className="sharp-ai-links">{answer.links.map(link => <li key={link.href}><Link href={link.href} onClick={close}>{link.label}</Link></li>)}</ul>}
    </div>}
  </section>;
}

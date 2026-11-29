import { useId, useState, type FormEvent } from "react";
import { Link } from "wouter";
import { type TopicDetail } from "@studysmart/shared";
import { useSettings } from "../lib/settings";
import { useVisibleBoards } from "../lib/boards";
import { sections, type Result } from "../lib/sharpAiSections";
import { requestTopic } from "../lib/curriculum";
import { AskTeacher } from "./AskTeacher";

type Answer = { text: string; links: Result[] };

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
  const { ready } = useVisibleBoards();
  const links = sections(s, board);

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
    setBusy(true);
    setAnswer(undefined);
    try {
      const { findOnSite } = await import("../lib/sharpAiSiteSearch");
      const { results, partial } = await findOnSite(query, board, ready, s);
      setAnswer({
        text: partial
          ? (ta ? "சில பட்டியல்களைத் தேட முடியவில்லை." : "Some catalogues didn’t respond. Try again for more results.")
          : results.length
            ? (ta ? "பொருந்தும் முடிவுகள்." : "Here’s what I found on SharpStudy.")
            : (ta ? "பொருத்தம் இல்லை. ஒரு தலைப்பு அல்லது பக்கத்தின் பெயரை முயலுங்கள்." : "I couldn’t find a match. Try a title, a subject or a shorter keyword."),
        links: results,
      });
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
          <input id={id + "-query"} type="search" autoFocus value={query} maxLength={140} autoComplete="off" onChange={event => setQuery(event.target.value)} placeholder={ta ? "தலைப்பு அல்லது கேள்வியை உள்ளிடுங்கள்" : "Try a keyword or a question"} />
          <button type="submit" className="btn" disabled={busy || !query.trim()}>{ta ? "தேடு" : "Find"}</button>
        </form>
        {!answer && !busy && <ul className="sharp-ai-links">{links.slice(0, 3).map(link => <li key={link.href}><Link href={link.href} onClick={close}>{link.label}</Link></li>)}</ul>}
      </>}
    {busy && <p role="status">{ta ? "தேடுகிறது…" : "Looking that up…"}</p>}
    {answer && <div aria-live="polite"><p>{answer.text}</p>
      {answer.links.length > 0 && <ul className="sharp-ai-links">{answer.links.map(link => <li key={link.href}><Link href={link.href} onClick={close}>{link.label}</Link>{link.detail && <div className="small">{link.detail}</div>}</li>)}</ul>}
    </div>}
  </section>;
}

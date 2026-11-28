import { useState, type ReactNode } from "react";
import { Link } from "wouter";
import { matches as matchSearch } from "../components/SearchBox";
import { VoiceSearchInput } from "../components/VoiceSearchInput";
import { ErrorBox, Loading, NotFound } from "../components/bits";
import { useSettings } from "../lib/settings";
import { ui } from "../lib/i18n";
import { useRetry } from "../lib/curriculum";
import { readClassroomIndex, useClassroomIndex } from "../lib/classroom";

export const preloadClassroomHub = () => readClassroomIndex();

function ClassroomGroup({ label, count, initiallyOpen, children }: { label: string; count: number; initiallyOpen: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(initiallyOpen);
  return <details className="classroom-group" open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
    <summary>{label}<span className="small">({count})</span></summary>
    {open && children}
  </details>;
}

function classroomGroups<T, K>(items: T[], key: (item: T) => K) {
  const result = new Map<K, T[]>();
  for (const item of items) {
    const name = key(item);
    const group = result.get(name);
    if (group) group.push(item);
    else result.set(name, [item]);
  }
  return [...result.entries()];
}
const classroomLabel = (slug: string) => slug.replace(/-/g, " ").replace(/(^|\s)\p{L}/gu, (letter) => letter.toUpperCase());

export function ClassroomHub() {
  const s = useSettings();
  const on = s.get("feature.classroom") === true;
  const [attempt, retry] = useRetry();
  const idx = useClassroomIndex(on, attempt);
  const [query, setQuery] = useState("");
  const [board, setBoard] = useState("");
  const [grade, setGrade] = useState("");
  const [subject, setSubject] = useState("");
  if (!on) return <NotFound />;
  const ta = s.lang === "ta";
  const items = idx.status === "ready" ? idx.data.items : [];
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = items.filter((item) => {
    const text = [item.title.en, item.title.ta, item.chapter, item.topic, item.board, item.classLevel, item.subject].join(" ");
    return (!board || item.board === board) && (!grade || String(item.classLevel) === grade)
      && (!subject || item.subject === subject) && matchSearch(query, text);
  });
  const classes = classroomGroups(matches, (item) => item.classLevel).sort(([a], [b]) => a - b);
  const openMatches = words.length > 0 || Boolean(grade);
  const filterKey = [query, board, grade, subject].join("|");
  const boards = [...new Set(items.map((item) => item.board))].sort();
  const grades = [...new Set(items.map((item) => item.classLevel))].sort((a, b) => a - b);
  const subjects = [...new Set(items.map((item) => item.subject))].sort();
  return (
    <div className="paper">
      <h1>{ui("classroomTitle", s.lang)}</h1>
      <p className="lead">{ui("classroomIntro", s.lang)}</p>
      {items.length > 0 && <>
        <div className="classroom-filters" role="group" aria-label={ta ? "பாட வடிகட்டிகள்" : "Lesson filters"}>
          <label className="classroom-query">{ta ? "வகுப்பறைப் பாடத்தைத் தேடுங்கள்" : "Find a Classroom lesson"}<VoiceSearchInput onVoice={setQuery} value={query} onChange={(event) => setQuery(event.target.value)} placeholder={ta ? "பாடம் அல்லது தலைப்பு" : "Try magnets, fractions, or English"} /></label>
          <label>{ta ? "பாடத்திட்டம்" : "Board"}<select value={board} onChange={(event) => setBoard(event.target.value)}><option value="">{ta ? "அனைத்தும்" : "All boards"}</option>{boards.map((value) => <option key={value}>{value}</option>)}</select></label>
          <label>{ta ? "வகுப்பு" : "Class"}<select value={grade} onChange={(event) => setGrade(event.target.value)}><option value="">{ta ? "அனைத்தும்" : "All classes"}</option>{grades.map((value) => <option key={value} value={value}>{ui("classWord", s.lang)} {value}</option>)}</select></label>
          <label>{ta ? "பாடம்" : "Subject"}<select value={subject} onChange={(event) => setSubject(event.target.value)}><option value="">{ta ? "அனைத்தும்" : "All subjects"}</option>{subjects.map((value) => <option key={value} value={value}>{value.replace(/-/g, " ")}</option>)}</select></label>
          <button type="button" className="btn ghost" onClick={() => { setQuery(""); setBoard(""); setGrade(""); setSubject(""); }}>{ta ? "அழி" : "Clear filters"}</button>
        </div>
        <p className="small" role="status">{matches.length} {ta ? "பாடங்கள்" : matches.length === 1 ? "lesson" : "lessons"}</p>
      </>}
      {idx.status === "loading" ? <Loading /> : idx.status === "error" ? <ErrorBox onRetry={retry} /> : items.length === 0 ? <p>{ui("classroomNone", s.lang)}</p> : matches.length === 0 ? <p>{ta ? "பொருந்தும் பாடங்கள் இல்லை." : "No matching lessons. Try another search or clear the filters."}</p> : (
        <div className="classroom-groups" key={filterKey}>
          {classes.map(([level, lessons]) => {
            const groups = classroomGroups(lessons, (item) => item.subject).sort(([a], [b]) => a.localeCompare(b));
            return <ClassroomGroup key={level} label={ui("classWord", s.lang) + " " + level} count={lessons.length} initiallyOpen={openMatches || classes.length === 1}>
              <div className="classroom-groups">
                {groups.map(([name, subjectLessons]) => {
                  const chapters = classroomGroups(subjectLessons, (item) => item.chapter).sort(([a], [b]) => a.localeCompare(b));
                  return <ClassroomGroup key={name} label={classroomLabel(name)} count={subjectLessons.length} initiallyOpen={words.length > 0 || groups.length === 1}>
                    <div className="classroom-groups">
                      {chapters.map(([chapter, chapterLessons]) => (
                        <ClassroomGroup key={chapter} label={classroomLabel(chapter)} count={chapterLessons.length} initiallyOpen={words.length > 0 || chapters.length === 1}>
                          <ul className="class-list">
                            {[...chapterLessons].sort((a, b) => s.name(a.title).localeCompare(s.name(b.title), s.lang)).map((i) => (
                              <li key={[i.board, i.classLevel, i.subject, i.chapter, i.topic].join("/")}>
                                <Link className="class-card" href={["", "classroom", i.board.toLowerCase(), i.classLevel, i.subject, i.chapter, i.topic].join("/")}>
                                  <b>{s.name(i.title)}</b><span>{i.board} · {i.steps} {ui("classroomSteps", s.lang)}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </ClassroomGroup>
                      ))}
                    </div>
                  </ClassroomGroup>;
                })}
              </div>
            </ClassroomGroup>;
          })}
        </div>
      )}
    </div>
  );
}

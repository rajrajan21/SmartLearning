import { useState, type ReactNode } from "react";
import { Link } from "wouter";
import { matches as matchSearch } from "../components/SearchBox";
import { VoiceSearchInput } from "../components/VoiceSearchInput";
import { ErrorBox, Loading, NotFound } from "../components/bits";
import { useSettings } from "../lib/settings";
import { ui } from "../lib/i18n";
import { useRetry } from "../lib/curriculum";
import { useClassroomIndex } from "../lib/classroom";
import "./classroomHub.css";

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
  const items = idx.status === "ready" ? idx.data.items.filter(item => s.openClasses(item.board).includes(item.classLevel)) : [];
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
  const boardLabel = (code: string) => {
    const u = code.toUpperCase();
    if (u === "CBSE") return "CBSE";
    if (u === "TNMATRIC" || u === "MATRIC") return "TN Matriculation / State Board";
    if (u === "TNSTATE" || u === "STATE-TAMIL") return "State Board Tamil Medium";
    return code;
  };
  const allGrades = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const gradeSet = new Set(grades);
  const hasTamilMedium = boards.some((b) => /state-tamil|tnstate/i.test(b));
  const hasFilters = Boolean(query.trim() || board || grade || subject);
  const clearFilters = () => { setQuery(""); setBoard(""); setGrade(""); setSubject(""); };
  return (
    <div className="ch-hub">
      <header className="ch-topbar">
        <h1>{ui("classroomTitle", s.lang)}</h1>
        <div className="ch-topbar-search">
          <label className="sr" htmlFor="ch-search">{ta ? "வகுப்பறைப் பாடத்தைத் தேடுங்கள்" : "Find a Classroom lesson"}</label>
          <VoiceSearchInput id="ch-search" onVoice={setQuery} value={query} onChange={(event) => setQuery(event.target.value)} placeholder={ta ? "வகுப்பறைப் பாடத்தைத் தேடுங்கள்..." : "Find a Classroom lesson (e.g. magnets, fractions)..."} />
        </div>
        <p>{ui("classroomIntro", s.lang)}</p>
      </header>

      <div className="ch-layout">
        <aside className="ch-sidebar" aria-label={ta ? "பாட வடிகட்டிகள்" : "Classroom lesson filters"}>
          <div className="ch-side-group">
            <div className="ch-side-headrow">
              <div className="ch-side-heading">{ta ? "பாடத்திட்டம்" : "Board"}</div>
              <button type="button" className="ch-all-link" aria-pressed={board === ""} onClick={() => setBoard("")}>{ta ? "அனைத்தும்" : "All boards"}</button>
            </div>
            <div className="ch-board-list" role="group" aria-label={ta ? "பாடத்திட்டம்" : "Board"}>
              {boards.map((value) => (
                <button type="button" key={value} className="ch-board-pill" aria-pressed={board === value} onClick={() => setBoard(board === value ? "" : value)}>
                  <span>{boardLabel(value)}</span>
                </button>
              ))}
              {!hasTamilMedium && (
                <button type="button" className="ch-board-pill soon" disabled>
                  <span>State Board Tamil Medium</span>
                  <span className="ch-soon-tag">soon</span>
                </button>
              )}
            </div>
          </div>

          <div className="ch-side-group">
            <div className="ch-side-headrow">
              <div className="ch-side-heading">{ta ? "வகுப்பு" : "Class"}</div>
              <button type="button" className="ch-all-link" aria-pressed={grade === ""} onClick={() => setGrade("")}>{ta ? "அனைத்தும்" : "All classes"}</button>
            </div>
            <div className="ch-class-grid" role="group" aria-label={ta ? "வகுப்பு" : "Class"}>
              {allGrades.map((value) => {
                const avail = gradeSet.has(value);
                if (!avail) {
                  return (
                    <button type="button" key={value} className="ch-class-tile soon" disabled>
                      <span>{value}</span>
                      <span className="ch-soon-sub">soon</span>
                    </button>
                  );
                }
                return (
                  <button type="button" key={value} className="ch-class-tile" aria-pressed={grade === String(value)} onClick={() => setGrade(grade === String(value) ? "" : String(value))}>
                    <span>{value}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {subjects.length > 0 && (
            <div className="ch-side-group">
              <label className="ch-side-heading" htmlFor="ch-subject">{ta ? "பாடம்" : "Subject"}</label>
              <select id="ch-subject" value={subject} onChange={(event) => setSubject(event.target.value)}>
                <option value="">{ta ? "அனைத்தும்" : "All subjects"}</option>
                {subjects.map((value) => <option key={value} value={value}>{classroomLabel(value)}</option>)}
              </select>
            </div>
          )}

          <div className="ch-side-footer">
            <span className="ch-count" role="status">{matches.length} {ta ? "பாடங்கள்" : matches.length === 1 ? "lesson" : "lessons"}</span>
            {hasFilters && <button type="button" className="btn ghost ch-clear" onClick={clearFilters}>{ta ? "அழி" : "Clear filters"}</button>}
          </div>
        </aside>

        <div className="ch-main">
          {idx.status === "loading" ? <Loading /> : idx.status === "error" ? <ErrorBox onRetry={retry} /> : items.length === 0 ? <p className="ch-empty">{ui("classroomNone", s.lang)}</p> : matches.length === 0 ? <p className="ch-empty">{ta ? "பொருந்தும் பாடங்கள் இல்லை." : "No matching lessons. Try another search or clear the filters."}</p> : (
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
      </div>
    </div>
  );
}

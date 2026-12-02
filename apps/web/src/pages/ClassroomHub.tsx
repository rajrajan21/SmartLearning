import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "wouter";
import { matches as matchSearch } from "../components/SearchBox";
import { VoiceSearchInput } from "../components/VoiceSearchInput";
import { ErrorBox, Loading, NotFound } from "../components/bits";
import { useSettings } from "../lib/settings";
import { ui } from "../lib/i18n";
import { useRetry } from "../lib/curriculum";
import { useClassroomIndex } from "../lib/classroom";
import "./classroomHub.css";

interface ClassMeta {
  tagEn: string;
  tagTa: string;
  accent: string;
  soft: string;
  featured?: boolean;
}

const CLASS_META: Record<number, ClassMeta> = {
  1: { tagEn: "First Steps", tagTa: "முதல் அடிகள்", accent: "#b05e36", soft: "#fdf3ee" },
  2: { tagEn: "Early Builders", tagTa: "தொடக்கக் கற்றல்", accent: "#4c7c44", soft: "#eff7ee" },
  3: { tagEn: "Foundations", tagTa: "அடித்தளம்", accent: "#a85a34", soft: "#fdf3ee" },
  4: { tagEn: "Explorers", tagTa: "ஆய்வாளர்கள்", accent: "#3b764e", soft: "#eff7f1" },
  5: { tagEn: "Discoverers", tagTa: "கண்டறிவாளர்கள்", accent: "#395294", soft: "#eef2fb" },
  6: { tagEn: "Innovators", tagTa: "புதுமையாளர்கள்", accent: "#1f6a6f", soft: "#ebf6f6", featured: true },
  7: { tagEn: "Scholars", tagTa: "அறிஞர்கள்", accent: "#6f4787", soft: "#f6effa" },
  8: { tagEn: "Achievers", tagTa: "சாதனையாளர்கள்", accent: "#9a631b", soft: "#fcf6eb" },
  9: { tagEn: "High School", tagTa: "உயர்நிலைப் பள்ளி", accent: "#325772", soft: "#edf4f8" },
  10: { tagEn: "Board Exam Ready", tagTa: "பொதுத்தேர்வு தயார்", accent: "#85334a", soft: "#fbeef2" },
  11: { tagEn: "Senior Scholars", tagTa: "மேல்நிலை", accent: "#3f5b43", soft: "#eff5f0" },
  12: { tagEn: "Board Finals", tagTa: "இறுதித் தேர்வு", accent: "#6e364f", soft: "#f9eef3" },
};

function getClassMeta(level: number): ClassMeta {
  return CLASS_META[level] ?? { tagEn: "Learners", tagTa: "கற்பவர்கள்", accent: "#355e3b", soft: "#eef5ef" };
}

function lessonsCountText(count: number, ta: boolean): string {
  if (ta) return `${count} பாடங்கள்`;
  return `${count} ${count === 1 ? "lesson" : "lessons"}`;
}

function ClassroomGroup({ label, count, ta, initiallyOpen, dataKey, children }: { label: string; count: number; ta: boolean; initiallyOpen: boolean; dataKey?: string; children: ReactNode }) {
  const [open, setOpen] = useState(initiallyOpen);
  return (
    <details className="classroom-group" data-ch-key={dataKey} open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>
        <span>{label}</span>
        <span className="ch-sub-pill">{lessonsCountText(count, ta)}</span>
      </summary>
      {open && children}
    </details>
  );
}

function ClassBannerGroup({
  level,
  label,
  count,
  subjectPreview,
  ta,
  initiallyOpen,
  children,
}: {
  level: number;
  label: string;
  count: number;
  subjectPreview: string[];
  ta: boolean;
  initiallyOpen: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(initiallyOpen);
  const meta = getClassMeta(level);
  const style = {
    "--ch-accent": meta.accent,
    "--ch-soft": meta.soft,
  } as CSSProperties;

  return (
    <details
      className={`ch-class-banner ch-grade-${level}`}
      style={style}
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary className="ch-banner-summary">
        <span className="ch-banner-stripe" aria-hidden="true" />
        <span className="ch-banner-num" aria-hidden="true">{level}</span>
        <span className="ch-banner-body">
          <span className="ch-banner-title-row">
            <span className="ch-banner-title">{label}</span>
            <span className="ch-banner-stage">{ta ? meta.tagTa : meta.tagEn}</span>
            <span className="ch-banner-lessons">{lessonsCountText(count, ta)}</span>
            {meta.featured && (
              <span className="ch-banner-featured">{ta ? "★ ஆழமான 2.0" : "★ Deep 2.0 Ready"}</span>
            )}
          </span>
          {subjectPreview.length > 0 && (
            <span className="ch-banner-subjects">{subjectPreview.join(" · ")}</span>
          )}
        </span>
        <span className="ch-banner-cta" aria-hidden="true">
          {open ? (ta ? "மூடு ▴" : "Hide ▴") : (ta ? "பார் ▾" : "Explore ▾")}
        </span>
      </summary>
      {open && <div className="ch-banner-content">{children}</div>}
    </details>
  );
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
  const initialParams = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : new URLSearchParams();
  const [query, setQuery] = useState(() => initialParams.get("q") ?? "");
  const [board, setBoard] = useState(() => initialParams.get("board") ?? "");
  const [grade, setGrade] = useState(() => initialParams.get("grade") ?? "");
  const [subject, setSubject] = useState(() => initialParams.get("sub") ?? "");
  const [returnTarget] = useState(() => ({
    cls: initialParams.get("class") ?? "",
    subject: initialParams.get("subject") ?? "",
    chapter: initialParams.get("chapter") ?? "",
  }));
  const scrolledRef = useRef(false);
  useEffect(() => {
    if (scrolledRef.current || idx.status !== "ready" || !returnTarget.cls) return;
    scrolledRef.current = true;
    const key = returnTarget.chapter
      ? `${returnTarget.cls}/${returnTarget.subject}/${returnTarget.chapter}`
      : returnTarget.subject
        ? `${returnTarget.cls}/${returnTarget.subject}`
        : "";
    if (!key) return;
    requestAnimationFrame(() => {
      const el = document.querySelector(`[data-ch-key="${CSS.escape(key)}"]`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }, [idx.status, returnTarget]);
  if (!on) return <NotFound />;
  const ta = s.lang === "ta";
  const practiceOn = s.get("feature.practice") === true;
  const worksheetsOn = practiceOn && s.get("feature.worksheets") === true;
  const examsOn = practiceOn && s.get("feature.exams") === true;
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
  const buildLessonHref = (
    item: { board: string; classLevel: number; subject: string; chapter: string; topic: string },
    tab?: "practice" | "worksheet" | "exam",
  ) => {
    const base = ["", "classroom", item.board.toLowerCase(), item.classLevel, item.subject, item.chapter, item.topic].join("/");
    const p = new URLSearchParams();
    if (tab) p.set("tab", tab);
    p.set("from", "classroom");
    p.set("c_class", String(item.classLevel));
    p.set("c_subject", item.subject);
    p.set("c_chapter", item.chapter);
    if (board) p.set("c_board", board);
    if (grade) p.set("c_grade", grade);
    if (subject) p.set("c_sub", subject);
    if (query.trim()) p.set("c_q", query.trim());
    return `${base}?${p.toString()}`;
  };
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
  const class6Count = items.filter((item) => item.classLevel === 6).length;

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
            <span className="ch-count" role="status">{lessonsCountText(matches.length, ta)}</span>
            {hasFilters && <button type="button" className="btn ghost ch-clear" onClick={clearFilters}>{ta ? "அழி" : "Clear filters"}</button>}
          </div>
        </aside>

        <div className="ch-main">
          {idx.status === "ready" && items.length > 0 && (
            <section className="ch-studio-bar" aria-label={ta ? "கரும்பலகை வகுப்பறை" : "Chalkboard Studio"}>
              <div className="ch-studio-copy">
                <div className="ch-studio-eyebrow">
                  {ta
                    ? `கரும்பலகை வகுப்பறை · மொத்தம் ${matches.length.toLocaleString()} பாடங்கள்`
                    : `CHALKBOARD STUDIO · ${matches.length.toLocaleString()} ${matches.length === 1 ? "LESSON" : "LESSONS"} READY`}
                </div>
                <div className="ch-studio-headline">
                  {ta
                    ? "உங்கள் வகுப்பைத் தேர்ந்தெடுத்து நேரடி கரும்பலகை விளக்கங்களுடன் கற்கத் தொடங்குங்கள்"
                    : "Pick your class & learn with live step-by-step chalkboard drawings"}
                </div>
              </div>
              {grade ? (
                <button type="button" className="ch-studio-cta" onClick={() => setGrade("")}>
                  {ta ? "அனைத்து வகுப்புகளும் →" : "Show all classes →"}
                </button>
              ) : class6Count > 0 ? (
                <button type="button" className="ch-studio-cta" onClick={() => setGrade("6")}>
                  {ta
                    ? `வகுப்பு 6 (${class6Count} பாடங்கள்) →`
                    : `Jump to Class 6 (${class6Count} lessons) →`}
                </button>
              ) : null}
            </section>
          )}

          {idx.status === "loading" ? <Loading /> : idx.status === "error" ? <ErrorBox onRetry={retry} /> : items.length === 0 ? <p className="ch-empty">{ui("classroomNone", s.lang)}</p> : matches.length === 0 ? <p className="ch-empty">{ta ? "பொருந்தும் பாடங்கள் இல்லை." : "No matching lessons. Try another search or clear the filters."}</p> : (
            <div className="ch-banner-list" key={filterKey}>
              {classes.map(([level, lessons]) => {
                const groups = classroomGroups(lessons, (item) => item.subject).sort(([a], [b]) => a.localeCompare(b));
                const subjectPreview = groups.map(([name]) => classroomLabel(name));
                return (
                  <ClassBannerGroup
                    key={level}
                    level={level}
                    label={`${ui("classWord", s.lang)} ${level}`}
                    count={lessons.length}
                    subjectPreview={subjectPreview}
                    ta={ta}
                    initiallyOpen={openMatches || classes.length === 1 || returnTarget.cls === String(level)}
                  >
                    <div className="classroom-groups">
                      {groups.map(([name, subjectLessons]) => {
                        const chapters = classroomGroups(subjectLessons, (item) => item.chapter).sort(([a], [b]) => a.localeCompare(b));
                        const openSubject = words.length > 0 || groups.length === 1
                          || (returnTarget.cls === String(level) && returnTarget.subject === name);
                        return (
                          <ClassroomGroup key={name} dataKey={`${level}/${name}`} label={classroomLabel(name)} count={subjectLessons.length} ta={ta} initiallyOpen={openSubject}>
                            <div className="classroom-groups">
                              {chapters.map(([chapter, chapterLessons]) => {
                                const sortedLessons = [...chapterLessons].sort((a, b) => s.name(a.title).localeCompare(s.name(b.title), s.lang));
                                const firstLesson = sortedLessons[0];
                                const openChapter = words.length > 0 || chapters.length === 1
                                  || (returnTarget.cls === String(level) && returnTarget.subject === name && returnTarget.chapter === chapter);
                                return (
                                  <ClassroomGroup key={chapter} dataKey={`${level}/${name}/${chapter}`} label={classroomLabel(chapter)} count={chapterLessons.length} ta={ta} initiallyOpen={openChapter}>
                                    {practiceOn && firstLesson && (
                                      <div className="ch-chapter-actions" role="group" aria-label={ta ? "பாடப் பயிற்சி மற்றும் தேர்வுகள்" : "Chapter practice, worksheet and test"}>
                                        <Link className="ch-chapter-pill" href={buildLessonHref(firstLesson, "practice")}>
                                          <span aria-hidden="true">📝</span> {ta ? "பயிற்சி" : "Practice"}
                                        </Link>
                                        {worksheetsOn && (
                                          <Link className="ch-chapter-pill" href={buildLessonHref(firstLesson, "worksheet")}>
                                            <span aria-hidden="true">📄</span> {ta ? "பயிற்சித் தாள்" : "Worksheet"}
                                          </Link>
                                        )}
                                        {examsOn && (
                                          <Link className="ch-chapter-pill" href={buildLessonHref(firstLesson, "exam")}>
                                            <span aria-hidden="true">🏆</span> {ta ? "பாடத் தேர்வு" : "Chapter Test"}
                                          </Link>
                                        )}
                                      </div>
                                    )}
                                    <ul className="class-list">
                                      {sortedLessons.map((i) => (
                                        <li key={[i.board, i.classLevel, i.subject, i.chapter, i.topic].join("/")}>
                                          <Link className="class-card" href={buildLessonHref(i)}>
                                            <b>{s.name(i.title)}</b><span>{i.board} · {i.steps} {ui("classroomSteps", s.lang)}</span>
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </ClassroomGroup>
                                );
                              })}
                            </div>
                          </ClassroomGroup>
                        );
                      })}
                    </div>
                  </ClassBannerGroup>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

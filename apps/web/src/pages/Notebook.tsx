import { useActiveBoard } from "../lib/activeBoard";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "wouter";
import { matches } from "../components/SearchBox";
import { VoiceSearchInput } from "../components/VoiceSearchInput";
import { useSettings } from "../lib/settings";
import { ui } from "../lib/i18n";
import { useBoard, useRetry } from "../lib/curriculum";
import { useAllProgress } from "../lib/progress";
import { useAllResults } from "../lib/practice";
import { totalStars } from "../lib/streak";
import { flatTopics } from "../lib/round2";
import { levelOf, toggleNote, useNotebook } from "../lib/tier2";
import { useAccountOptional } from "../lib/account";
import { NotFound, Title } from "../components/bits";
import { RevisePage } from "./Revise";
import "../components/hubLayout.css";
import "./notebook.css";

type StudyNote = { id: string; title: string; body: string; subject: string; color: string; pinned?: boolean; updatedAt: number };
type Flashcard = { id: string; front: string; back: string; subject: string; mastered: boolean };
type TodoItem = { id: string; text: string; done: boolean };
type ScoresheetRow = {
  kind: string; title: string; marks: number; total: number;
  answered: number; questions: number;
  peekedBeforeSubmit: boolean; answeredBeforePeek: number; at: string;
};

const SUBJECTS = ["General", "Mathematics", "Science", "Social Science", "English", "Tamil", "Hindi"] as const;
const NOTE_COLORS = [
  { id: "#4f46e5", label: "Indigo" },
  { id: "#15803d", label: "Green" },
  { id: "#d97706", label: "Amber" },
  { id: "#0284c7", label: "Sky" },
  { id: "#db2777", label: "Pink" },
];
const PAD_COLORS = ["#0f172a", "#1d4ed8", "#15803d", "#dc2626", "#7c3aed"];

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch { return fallback; }
}
function saveJson(key: string, val: unknown) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* ignore */ }
}

/** Enhanced My Notebook: Study Notes (with Malar Read Aloud), Flashcards, Rough Work Scratchpad, Study Checklist + Focus Timer, Saved Lessons, What I Learned, and Test Scoresheets. */
export function NotebookPage() {
  const s = useSettings();
  const board = useActiveBoard();
  const [attempt] = useRetry();
  const state = useBoard(board, attempt);
  const savedMap = useNotebook();
  const progress = useAllProgress(), results = useAllResults();
  const acct = useAccountOptional();

  const notesOn = s.get("notebook.notes.enabled") !== false;
  const fcOn = s.get("notebook.flashcards.enabled") !== false;
  const padOn = s.get("notebook.scratchpad.enabled") !== false;
  const checkOn = s.get("notebook.checklist.enabled") !== false;
  const scoresOn = s.get("notebook.scoresheet.enabled") !== false;
  const reviseEmbedded = s.get("notebook.embedRevise") === true && s.get("feature.mastery") === true && s.get("mastery.revision.enabled") === true;

  const profileKey = acct?.active?.id || "guest";
  const [tab, setTab] = useState<"notes" | "flashcards" | "scratchpad" | "checklist" | "saved" | "scores" | "revise">("notes");
  const [search, setSearch] = useState("");
  const [subjFilter, setSubjFilter] = useState("All");

  // 1. Study Notes
  const [studyNotes, setStudyNotes] = useState<StudyNote[]>(() => loadJson(`ss_nb_notes_${profileKey}`, []));
  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");
  const [noteSubj, setNoteSubj] = useState<string>("Mathematics");
  const [noteColor, setNoteColor] = useState<string>(NOTE_COLORS[0]!.id);
  const malarRef = useRef<HTMLAudioElement | null>(null);

  // 2. Flashcards
  const [cards, setCards] = useState<Flashcard[]>(() => loadJson(`ss_nb_cards_${profileKey}`, []));
  const [fcFront, setFcFront] = useState("");
  const [fcBack, setFcBack] = useState("");
  const [fcSubj, setFcSubj] = useState<string>("Science");
  const [fcIdx, setFcIdx] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);

  // 3. Checklist + Pomodoro Timer
  const [todos, setTodos] = useState<TodoItem[]>(() => loadJson(`ss_nb_todos_${profileKey}`, []));
  const [todoText, setTodoText] = useState("");
  const [timerSec, setTimerSec] = useState(15 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // 4. Scratchpad Canvas
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const [padColor, setPadColor] = useState(PAD_COLORS[0]!);
  const [padEraser, setPadEraser] = useState(false);
  const [padBg, setPadBg] = useState<"grid" | "ruled" | "blank">("grid");

  // Reload per-student data when switching child profiles
  useEffect(() => {
    setStudyNotes(loadJson(`ss_nb_notes_${profileKey}`, []));
    setCards(loadJson(`ss_nb_cards_${profileKey}`, []));
    setTodos(loadJson(`ss_nb_todos_${profileKey}`, []));
  }, [profileKey]);

  useEffect(() => { saveJson(`ss_nb_notes_${profileKey}`, studyNotes); }, [profileKey, studyNotes]);
  useEffect(() => { saveJson(`ss_nb_cards_${profileKey}`, cards); }, [profileKey, cards]);
  useEffect(() => { saveJson(`ss_nb_todos_${profileKey}`, todos); }, [profileKey, todos]);

  // Pomodoro tick
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerSec((prev) => {
        if (prev <= 1) { setTimerRunning(false); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // Scratchpad background renderer
  const drawPadBackground = (bg: "grid" | "ruled" | "blank") => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, c.width, c.height);
    if (bg === "grid") {
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1;
      for (let x = 24; x < c.width; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, c.height); ctx.stroke(); }
      for (let y = 24; y < c.height; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(c.width, y); ctx.stroke(); }
    } else if (bg === "ruled") {
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1;
      for (let y = 32; y < c.height; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(c.width, y); ctx.stroke(); }
      ctx.strokeStyle = "#fca5a5";
      ctx.beginPath(); ctx.moveTo(56, 0); ctx.lineTo(56, c.height); ctx.stroke();
    }
  };

  useEffect(() => {
    if (tab !== "scratchpad") return;
    const c = canvasRef.current;
    if (!c) return;
    c.width = 920;
    c.height = 360;
    drawPadBackground(padBg);
  }, [tab, padBg]);

  const speakNote = (text: string) => {
    if (malarRef.current) { try { malarRef.current.pause(); } catch { /* ignore */ } }
    const clean = text.trim().slice(0, 480);
    if (!clean) return;
    const audio = new Audio(`/api/v1/audio/speak-malar?text=${encodeURIComponent(clean)}`);
    malarRef.current = audio;
    audio.play().catch(() => {
      if ("speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(clean);
          u.lang = "en-IN";
          window.speechSynthesis.speak(u);
        } catch { /* ignore */ }
      }
    });
  };

  const scoresheets = useMemo(() => loadJson<ScoresheetRow[]>("ss_paper_scoresheets", []), [tab]);

  if (s.get("notebook.enabled") !== true || s.get("feature.lessons") !== true) return <NotFound />;

  const savedAll = Object.values(savedMap).sort((a, b) => b.savedAt - a.savedAt);
  const saved = savedAll.filter((n) => matches(search, s.name(n.title), s.name(n.subject)));
  const finished = state.status === "ready" ? flatTopics(state.data as never, board).filter((f) => progress[f.id]?.done) : [];
  const stars = totalStars(results as never);
  const lv = levelOf(Object.values(progress).filter((p) => p.done).length, stars);

  const filteredNotes = studyNotes
    .filter((n) => (subjFilter === "All" || n.subject === subjFilter) && (!search.trim() || `${n.title} ${n.body} ${n.subject}`.toLowerCase().includes(search.toLowerCase())))
    .sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned) || b.updatedAt - a.updatedAt);

  const filteredCards = cards.filter((c) => (subjFilter === "All" || c.subject === subjFilter) && (!search.trim() || `${c.front} ${c.back}`.toLowerCase().includes(search.toLowerCase())));
  const activeCard = filteredCards.length ? filteredCards[fcIdx % filteredCards.length] : null;
  const doneTodos = todos.filter((t) => t.done).length;
  const mm = String(Math.floor(timerSec / 60)).padStart(2, "0");
  const ss = String(timerSec % 60).padStart(2, "0");

  const addNote = () => {
    if (!noteTitle.trim() && !noteBody.trim()) return;
    setStudyNotes((prev) => [{ id: String(Date.now()), title: noteTitle.trim() || "Untitled Note", body: noteBody.trim(), subject: noteSubj, color: noteColor, updatedAt: Date.now() }, ...prev]);
    setNoteTitle(""); setNoteBody("");
  };

  const addCard = () => {
    if (!fcFront.trim() || !fcBack.trim()) return;
    setCards((prev) => [{ id: String(Date.now()), front: fcFront.trim(), back: fcBack.trim(), subject: fcSubj, mastered: false }, ...prev]);
    setFcFront(""); setFcBack(""); setFcIdx(0); setFcFlipped(false);
  };

  const addTodo = () => {
    if (!todoText.trim()) return;
    setTodos((prev) => [{ id: String(Date.now()), text: todoText.trim(), done: false }, ...prev]);
    setTodoText("");
  };

  const padPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current!;
    const rect = c.getBoundingClientRect();
    return { x: ((e.clientX - rect.left) / rect.width) * c.width, y: ((e.clientY - rect.top) / rect.height) * c.height };
  };

  const onPadDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current; if (!c) return;
    c.setPointerCapture(e.pointerId);
    const ctx = c.getContext("2d"); if (!ctx) return;
    const { x, y } = padPos(e);
    drawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const onPadMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const c = canvasRef.current; if (!c) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    const { x, y } = padPos(e);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = padEraser ? "#ffffff" : padColor;
    ctx.lineWidth = padEraser ? 18 : 3;
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const onPadUp = () => { drawingRef.current = false; };

  const downloadPad = () => {
    const c = canvasRef.current; if (!c) return;
    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = `sharpstudy-rough-work-${new Date().toISOString().slice(0, 10)}.png`;
    a.click();
  };

  return (
    <main className="hub-page notebook-page">
      <header className="hub-topbar">
        <div className="hub-topbar-left">
          <h1>📓 {ui("nbTitle", s.lang)}{acct?.active ? ` · ${acct.active.nickname}` : ""}</h1>
        </div>
        <div className="hub-topbar-search">
          <VoiceSearchInput onVoice={setSearch} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search notes, flashcards, saved lessons..." aria-label="Search notebook" />
        </div>
        <div className="hub-topbar-actions noprint">
          <span className="nb-tag">⭐ {stars} · {ui("levelWord", s.lang)} {lv.level}</span>
          <button type="button" className="btn ghost" onClick={() => window.print()}>{ui("printSheet", s.lang)}</button>
        </div>
        <p className="hub-topbar-sub">Your personal study workspace: write notes, quiz yourself with flashcards, work out Maths on the scratchpad, track study tasks, and review test scoresheets.</p>
      </header>

      <div className="hub-layout">
        <aside className="hub-sidebar noprint" aria-label="Notebook sections">
          <div className="hub-side-group">
            <div className="hub-side-heading">Workspace</div>
            <div className="hub-pill-list" role="tablist">
              {notesOn && (
                <button type="button" role="tab" aria-selected={tab === "notes"} className="hub-pill" onClick={() => setTab("notes")}>
                  <span>📝 Study Notes</span><span>{studyNotes.length}</span>
                </button>
              )}
              {fcOn && (
                <button type="button" role="tab" aria-selected={tab === "flashcards"} className="hub-pill" onClick={() => setTab("flashcards")}>
                  <span>🃏 Flashcards</span><span>{cards.length}</span>
                </button>
              )}
              {padOn && (
                <button type="button" role="tab" aria-selected={tab === "scratchpad"} className="hub-pill" onClick={() => setTab("scratchpad")}>
                  <span>🎨 Rough Work Pad</span><span>Draw</span>
                </button>
              )}
              {checkOn && (
                <button type="button" role="tab" aria-selected={tab === "checklist"} className="hub-pill" onClick={() => setTab("checklist")}>
                  <span>✅ Checklist & Timer</span><span>{doneTodos}/{todos.length}</span>
                </button>
              )}
              <button type="button" role="tab" aria-selected={tab === "saved"} className="hub-pill" onClick={() => setTab("saved")}>
                <span>❤️ Saved & Learned</span><span>{savedAll.length}</span>
              </button>
              {scoresOn && (
                <button type="button" role="tab" aria-selected={tab === "scores"} className="hub-pill" onClick={() => setTab("scores")}>
                  <span>📊 Test Scoresheets</span><span>{scoresheets.length}</span>
                </button>
              )}
              {reviseEmbedded && (
                <button type="button" role="tab" aria-selected={tab === "revise"} className="hub-pill" onClick={() => setTab("revise")}>
                  <span>🔁 {ui("navRevise", s.lang)}</span><span>Due</span>
                </button>
              )}
            </div>
          </div>

          {(tab === "notes" || tab === "flashcards") && (
            <div className="hub-side-group">
              <label className="hub-side-heading" htmlFor="nb-subj-filter">Subject</label>
              <select id="nb-subj-filter" value={subjFilter} onChange={(e) => setSubjFilter(e.target.value)}>
                <option value="All">All subjects</option>
                {SUBJECTS.map((sub) => <option key={sub} value={sub}>{sub}</option>)}
              </select>
            </div>
          )}
        </aside>

        <div className="hub-main nb-workspace">
          {tab === "notes" && notesOn && (
            <>
              <section className="nb-card noprint">
                <h2>📝 Add a Study Note</h2>
                <div className="nb-form">
                  <div className="nb-row">
                    <input className="nb-input" placeholder="Note title (e.g., Area & Perimeter Formulas)" value={noteTitle} onChange={(e) => setNoteTitle(e.target.value)} />
                    <select className="nb-select" value={noteSubj} onChange={(e) => setNoteSubj(e.target.value)} aria-label="Note subject">
                      {SUBJECTS.map((sub) => <option key={sub} value={sub}>{sub}</option>)}
                    </select>
                    <div className="nb-row" aria-label="Note colour">
                      {NOTE_COLORS.map((c) => (
                        <button key={c.id} type="button" className={`nb-swatch${noteColor === c.id ? " active" : ""}`} style={{ background: c.id }} title={c.label} onClick={() => setNoteColor(c.id)} />
                      ))}
                    </div>
                  </div>
                  <textarea className="nb-textarea" placeholder="Write key definitions, formulas, shortcuts, or doubts to ask later..." value={noteBody} onChange={(e) => setNoteBody(e.target.value)} />
                  <div className="nb-row">
                    <button type="button" className="btn" onClick={addNote}>+ Save Note</button>
                  </div>
                </div>
              </section>

              {filteredNotes.length === 0 ? (
                <p className="soon-note">No study notes yet. Add your first formula, key point, or chapter summary above — and click 🔊 Listen to hear Malar read it back!</p>
              ) : (
                <div className="nb-notes-grid">
                  {filteredNotes.map((n) => (
                    <article key={n.id} className="nb-note" style={{ "--note-accent": n.color } as React.CSSProperties}>
                      <div className="nb-note-head">
                        <h3 className="nb-note-title">{n.pinned ? "📌 " : ""}{n.title}</h3>
                        <span className="nb-tag">{n.subject}</span>
                      </div>
                      <p className="nb-note-body">{n.body}</p>
                      <div className="nb-note-meta">
                        <span>{new Date(n.updatedAt).toLocaleDateString()}</span>
                        <div className="nb-note-actions noprint">
                          <button type="button" className="btn ghost" onClick={() => speakNote(`${n.title}. ${n.body}`)}>🔊 Listen</button>
                          <button type="button" className="btn ghost" onClick={() => setStudyNotes((prev) => prev.map((x) => x.id === n.id ? { ...x, pinned: !x.pinned } : x))}>{n.pinned ? "Unpin" : "Pin"}</button>
                          <button type="button" className="btn ghost" onClick={() => setStudyNotes((prev) => prev.filter((x) => x.id !== n.id))}>Delete</button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}

          {tab === "flashcards" && fcOn && (
            <>
              <section className="nb-card noprint">
                <h2>🃏 Create a Flashcard</h2>
                <div className="nb-form">
                  <div className="nb-row">
                    <input className="nb-input" placeholder="Question / Term / Formula name (Front)" value={fcFront} onChange={(e) => setFcFront(e.target.value)} />
                    <select className="nb-select" value={fcSubj} onChange={(e) => setFcSubj(e.target.value)} aria-label="Flashcard subject">
                      {SUBJECTS.map((sub) => <option key={sub} value={sub}>{sub}</option>)}
                    </select>
                  </div>
                  <input className="nb-input" placeholder="Answer / Formula / Meaning (Back)" value={fcBack} onChange={(e) => setFcBack(e.target.value)} />
                  <div className="nb-row">
                    <button type="button" className="btn" onClick={addCard}>+ Add Flashcard</button>
                    {cards.length === 0 && (
                      <button type="button" className="btn ghost" onClick={() => setCards([
                        { id: "sample-1", front: "What is the formula for the Perimeter of a Rectangle?", back: "Perimeter = 2 × (Length + Breadth)", subject: "Mathematics", mastered: false },
                        { id: "sample-2", front: "Which is the ONLY even prime number?", back: "2 (its only factors are 1 and 2)", subject: "Mathematics", mastered: false },
                      ])}>✨ Try 2 Sample Flashcards</button>
                    )}
                  </div>
                </div>
              </section>

              {activeCard ? (
                <section className="nb-card">
                  <div className="nb-score-head">
                    <h2>Quiz Deck ({(fcIdx % filteredCards.length) + 1} of {filteredCards.length}) · {cards.filter((c) => c.mastered).length} Mastered</h2>
                    <span className="nb-tag">{activeCard.subject}</span>
                  </div>
                  <div className="nb-fc-stage" role="button" tabIndex={0} onClick={() => setFcFlipped((f) => !f)} onKeyDown={(e) => { if (e.key === " " || e.key === "Enter") setFcFlipped((f) => !f); }}>
                    <span className="nb-fc-side">{fcFlipped ? "Answer (Tap to flip back)" : "Question (Tap to reveal answer)"}</span>
                    <div className="nb-fc-text">{fcFlipped ? activeCard.back : activeCard.front}</div>
                  </div>
                  <div className="nb-row noprint">
                    <button type="button" className="btn" onClick={() => { setCards((prev) => prev.map((c) => c.id === activeCard.id ? { ...c, mastered: true } : c)); setFcFlipped(false); setFcIdx((i) => i + 1); }}>✓ I knew it!</button>
                    <button type="button" className="btn ghost" onClick={() => { setCards((prev) => prev.map((c) => c.id === activeCard.id ? { ...c, mastered: false } : c)); setFcFlipped(false); setFcIdx((i) => i + 1); }}>↺ Study again</button>
                    <button type="button" className="btn ghost" onClick={() => speakNote(fcFlipped ? activeCard.back : activeCard.front)}>🔊 Read Aloud</button>
                    <button type="button" className="btn ghost" onClick={() => { setCards((prev) => prev.filter((c) => c.id !== activeCard.id)); setFcFlipped(false); }}>Delete</button>
                  </div>
                </section>
              ) : (
                <p className="soon-note">No flashcards yet. Create your own Q&A cards above or click "Try 2 Sample Flashcards" to test yourself!</p>
              )}
            </>
          )}

          {tab === "scratchpad" && padOn && (
            <section className="nb-card">
              <h2>🎨 Rough Work Scratchpad (Maths & Diagrams)</h2>
              <div className="nb-pad-toolbar noprint">
                {PAD_COLORS.map((col) => (
                  <button key={col} type="button" className={`nb-swatch${!padEraser && padColor === col ? " active" : ""}`} style={{ background: col }} onClick={() => { setPadColor(col); setPadEraser(false); }} aria-label={`Pen color ${col}`} />
                ))}
                <button type="button" className={`btn ${padEraser ? "" : "ghost"}`} onClick={() => setPadEraser((e) => !e)}>🧽 Eraser</button>
                <select className="nb-select" value={padBg} onChange={(e) => setPadBg(e.target.value as "grid" | "ruled" | "blank")} aria-label="Paper style">
                  <option value="grid">Maths Grid Paper</option>
                  <option value="ruled">Ruled Notebook</option>
                  <option value="blank">Blank White</option>
                </select>
                <button type="button" className="btn ghost" onClick={() => drawPadBackground(padBg)}>🗑️ Clear</button>
                <button type="button" className="btn" onClick={downloadPad}>⬇️ Save PNG</button>
              </div>
              <div className="nb-canvas-wrap">
                <canvas ref={canvasRef} className="nb-canvas" onPointerDown={onPadDown} onPointerMove={onPadMove} onPointerUp={onPadUp} onPointerLeave={onPadUp} />
              </div>
            </section>
          )}

          {tab === "checklist" && checkOn && (
            <>
              <section className="nb-card">
                <h2>⏱️ Calm Study Focus Timer</h2>
                <div className="nb-timer-box">
                  <div className="nb-timer-clock">{mm}:{ss}</div>
                  <div className="nb-row noprint">
                    <button type="button" className="btn" onClick={() => setTimerRunning((r) => !r)}>{timerRunning ? "⏸ Pause" : "▶ Start Focus"}</button>
                    <button type="button" className="btn ghost" onClick={() => { setTimerRunning(false); setTimerSec(15 * 60); }}>15 min</button>
                    <button type="button" className="btn ghost" onClick={() => { setTimerRunning(false); setTimerSec(25 * 60); }}>25 min</button>
                    <button type="button" className="btn ghost" onClick={() => { setTimerRunning(false); setTimerSec(5 * 60); }}>5 min Break</button>
                  </div>
                </div>
              </section>

              <section className="nb-card">
                <h2>✅ Today's Study Checklist ({doneTodos}/{todos.length} done)</h2>
                {todos.length > 0 && (
                  <div className="nb-progress-bar"><div className="nb-progress-fill" style={{ width: `${Math.round((doneTodos / todos.length) * 100)}%` }} /></div>
                )}
                <div className="nb-row noprint">
                  <input className="nb-input" placeholder="Add a study task (e.g., Finish Ch. 6 Perimeter practice)" value={todoText} onChange={(e) => setTodoText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") addTodo(); }} />
                  <button type="button" className="btn" onClick={addTodo}>+ Add Task</button>
                </div>
                {todos.length === 0 ? (
                  <p className="small">Plan 2–3 small study goals for today and tick them off as you finish!</p>
                ) : (
                  <ul className="nb-todo-list">
                    {todos.map((t) => (
                      <li key={t.id} className={`nb-todo-item${t.done ? " done" : ""}`}>
                        <label>
                          <input type="checkbox" checked={t.done} onChange={() => setTodos((prev) => prev.map((x) => x.id === t.id ? { ...x, done: !x.done } : x))} />
                          <span>{t.text}</span>
                        </label>
                        <button type="button" className="btn ghost sm noprint" onClick={() => setTodos((prev) => prev.filter((x) => x.id !== t.id))}>✕</button>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </>
          )}

          {tab === "saved" && (
            <>
              <section className="nb-card">
                <h2>❤️ Saved Favourite Lessons</h2>
                {savedAll.length === 0 ? <p className="soon-note">{ui("nbEmpty", s.lang)}</p> : saved.length === 0 ? <p className="filter-none" role="status">{ui("filterNone", s.lang)}</p> : (
                  <ul className="nb-list noprint">
                    {saved.map((n) => (
                      <li key={n.id}>
                        <Link href={n.href} className="nb-link"><span aria-hidden="true">❤️</span> <b><Title name={n.title} /></b> <span className="small"><Title name={n.subject} /></span></Link>
                        <button type="button" className="btn ghost sm" onClick={() => toggleNote(n)} aria-label={`${ui("nbRemove", s.lang)}: ${s.name(n.title)}`}>✕</button>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              <section className="nb-card learned-sheet" aria-label={ui("learnedTitle", s.lang)}>
                <h2>⭐ {ui("learnedTitle", s.lang)}{acct?.active ? ` - ${acct.active.nickname}` : ""}</h2>
                <p className="small">{ui("levelWord", s.lang)} {lv.level} · ⭐ {stars}</p>
                {finished.length === 0 ? <p className="small">{ui("learnedNone", s.lang)}</p> : (
                  <ul>{finished.map((f) => <li key={f.id}>✔ <Title name={f.topic} /> <span className="small">(<Title name={f.subject} />)</span></li>)}</ul>
                )}
              </section>
            </>
          )}

          {tab === "scores" && scoresOn && (
            <section className="nb-card">
              <h2>📊 Test Scoresheet History (For Students & Parents)</h2>
              {scoresheets.length === 0 ? (
                <p className="soon-note">No submitted Term Paper scoresheets yet. Open any Term Paper, fill in your answers, and click "Submit & Check Answers" to record your score here!</p>
              ) : (
                <div className="nb-scores-list">
                  {scoresheets.map((row, idx) => {
                    const pct = row.total > 0 ? Math.round((row.marks / row.total) * 100) : 0;
                    return (
                      <article key={idx} className="nb-score-card">
                        <div className="nb-score-head">
                          <strong>{row.title}</strong>
                          <span><b>{row.marks} / {row.total}</b> ({pct}%) · {new Date(row.at).toLocaleDateString()}</span>
                        </div>
                        <div className="nb-score-head">
                          <span className="small">Answered {row.answered} of {row.questions} questions</span>
                          {row.peekedBeforeSubmit ? (
                            <span className="ak-badge-peek">⚠️ Answer Key viewed before submitting ({row.answeredBeforePeek}/{row.questions} answered before peeking)</span>
                          ) : (
                            <span className="ak-badge-ok">✓ Completed before viewing Answer Key</span>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {tab === "revise" && reviseEmbedded && (
            <section className="nb-card">
              <RevisePage />
            </section>
          )}
        </div>
      </div>
    </main>
  );
}

import { useEffect, useMemo, useState } from "react";
import { catalogIsHidden, catalogKey, hiddenCatalogKeys, teachingModels, type BoardCurriculum, type TeachingModel } from "@studysmart/shared";
import { admin } from "./api";

const types = ["Board", "Class", "Subject", "Chapter", "Lesson"] as const;
const names = { "1": "Model 1.0 · Foundation", "2": "Model 2.0 · Textbook", "3": "Model 3.0 · Sharp" };
type Kind = typeof types[number] | "Model";
type Row = { key: string; name: string; context: string; board: string; grade?: number; kind: Kind };

function catalogueRows(boards: BoardCurriculum[]): Row[] {
  const rows: Row[] = teachingModels.map(model => ({ key: "model:" + model, name: names[model], context: "All lessons", board: "", kind: "Model" }));
  for (const board of boards) {
    const code = board.boardCode;
    rows.push({ key: catalogKey(code), name: board.boardName, context: code, board: code, kind: "Board" });
    for (const cls of board.classes) {
      const grade = cls.classLevel;
      const school = { board: code, grade };
      const context = board.boardName + " · Class " + grade;
      rows.push({ ...school, key: catalogKey(code, grade), name: "Class " + grade, context: board.boardName, kind: "Class" });
      for (const subject of cls.subjects) {
        const subjectPath = catalogKey(code, grade, subject.slug);
        const subjectContext = context + " · " + subject.name.en;
        rows.push({ ...school, key: subjectPath, name: subject.name.en, context, kind: "Subject" });
        for (const chapter of subject.chapters) {
          const chapterPath = catalogKey(subjectPath, chapter.slug);
          rows.push({ ...school, key: chapterPath, name: chapter.name.en, context: subjectContext, kind: "Chapter" });
          for (const topic of chapter.topics) {
            rows.push({ ...school, key: catalogKey(chapterPath, topic.slug), name: topic.name.en, context: subjectContext + " · " + chapter.name.en, kind: "Lesson" });
          }
        }
      }
    }
  }
  return rows;
}

export function CatalogVisibilityAdmin({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const [boards, setBoards] = useState<BoardCurriculum[]>();
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState("");
  const [kind, setKind] = useState<Kind>("Board");
  const [board, setBoard] = useState("");
  const [grade, setGrade] = useState("");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [model, setModel] = useState<TeachingModel | "">("");
  const [selected, setSelected] = useState<Set<string>>(() => new Set());
  const [page, setPage] = useState(0);
  useEffect(() => {
    let live = true;
    setError("");
    admin.catalogContent().then(result => { if (live) setBoards(result.boards); }, (err: Error) => { if (live) setError(err.message); });
    return () => { live = false; };
  }, [attempt]);
  const rows = useMemo(() => catalogueRows(boards ?? []), [boards]);
  const hidden = hiddenCatalogKeys(value);
  const selectedModel = kind === "Model" ? "" : model;
  const rule = (row: Row) => selectedModel ? "model:" + selectedModel + ":" + row.key : row.key;
  const state = (row: Row) => hidden.has(rule(row)) ? "Hidden" :
    catalogIsHidden(hidden, row.key, selectedModel || undefined) ? "Hidden by a broader rule" : "Shown";
  const matching = rows.filter(row => row.kind === kind && (!board || kind === "Model" || row.board === board)
    && (!grade || kind === "Board" || kind === "Model" || String(row.grade) === grade)
    && (row.name + " " + row.context + " " + row.key).toLowerCase().includes(query.trim().toLowerCase())
    && (status === "all" || (status === "shown" ? state(row) === "Shown" : state(row) !== "Shown")));
  const pages = Math.max(1, Math.ceil(matching.length / 40));
  const current = Math.min(page, pages - 1);
  const visible = matching.slice(current * 40, (current + 1) * 40);
  const resetSelection = () => { setSelected(new Set()); setPage(0); };
  function change(keys: Iterable<string>, hide: boolean) {
    const next = new Set(hidden);
    for (const key of keys) hide ? next.add(key) : next.delete(key);
    const saved = [...next].sort().join(",");
    if (saved.length > 140_000) { setError("This selection exceeds the saved limit. Hide an entire class or subject to cover more lessons."); return; }
    onChange(saved);
    setError("");
    resetSelection();
  }
  return <section className="group" aria-label="Curriculum visibility">
    <h3>Curriculum visibility</h3>
    <p>Choose what students can see, then save your changes. A hidden board, class, subject or chapter hides its lessons too. The board and open-class settings also apply.</p>
    <div className="actions">
      <label>Manage <select value={kind} onChange={event => { setKind(event.target.value as Kind); resetSelection(); }}>
        {[...types, "Model"].map(type => <option key={type}>{type}</option>)}
      </select></label>{" "}
      {kind !== "Model" && <>
        <label>Board <select value={board} onChange={event => { setBoard(event.target.value); resetSelection(); }}><option value="">All boards</option>{boards?.map(b => <option key={b.boardCode} value={b.boardCode}>{b.boardName}</option>)}</select></label>{" "}
        {kind !== "Board" && <label>Class <select value={grade} onChange={event => { setGrade(event.target.value); resetSelection(); }}><option value="">All classes</option>{Array.from({ length: 12 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}</select></label>}{" "}
        <label>Apply to <select value={model} onChange={event => { setModel(event.target.value as TeachingModel | ""); resetSelection(); }}>
          <option value="">Whole curriculum entry</option>{teachingModels.map(id => <option key={id} value={id}>{names[id]}</option>)}
        </select></label>
      </>}{" "}
      <label>Status <select value={status} onChange={event => { setStatus(event.target.value); resetSelection(); }}><option value="all">All</option><option value="shown">Shown</option><option value="hidden">Hidden</option></select></label>{" "}
      <label>Search <input type="search" value={query} onChange={event => { setQuery(event.target.value); resetSelection(); }} /></label>
    </div>
    {!boards && !error && <p role="status">Loading the curriculum…</p>}
    {error && <p role="alert">{error}{!boards && <button type="button" onClick={() => setAttempt(n => n + 1)}>Retry</button>}</p>}
    {boards && <>
      <p role="status">{matching.length} matching · {selected.size} selected</p>
      <p className="actions">
        <button type="button" disabled={!matching.length} onClick={() => setSelected(new Set(matching.map(rule)))}>Select all matching</button>{" "}
        <button type="button" disabled={!selected.size} onClick={() => setSelected(new Set())}>Clear selection</button>{" "}
        <button type="button" disabled={!selected.size} onClick={() => change(selected, true)}>Hide selected</button>{" "}
        <button type="button" disabled={!selected.size} onClick={() => change(selected, false)}>Show selected</button>
      </p>
      <table className="lib-table"><thead><tr><th>Select</th><th>{kind}</th><th>Location</th><th>Visibility</th><th>Action</th></tr></thead><tbody>
        {visible.map(row => {
          const key = rule(row);
          const explicit = hidden.has(key);
          return <tr key={key}>
            <td><input type="checkbox" aria-label={"Select " + row.name + " · " + row.context} checked={selected.has(key)} onChange={event => {
              const next = new Set(selected);
              event.target.checked ? next.add(key) : next.delete(key);
              setSelected(next);
            }} /></td>
            <td>{row.name}</td><td>{row.context}</td><td>{state(row)}</td>
            <td><button type="button" onClick={() => change([key], !explicit)}>{explicit ? "Show" : "Hide"}</button></td>
          </tr>;
        })}
      </tbody></table>
      {pages > 1 && <p className="actions"><button type="button" disabled={current === 0} onClick={() => setPage(current - 1)}>Previous</button>{" "}{current + 1} / {pages}{" "}<button type="button" disabled={current + 1 === pages} onClick={() => setPage(current + 1)}>Next</button></p>}
    </>}
  </section>;
}

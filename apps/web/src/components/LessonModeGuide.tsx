import { useState } from "react";
import { store } from "../lib/storage";
import "./lesson-mode-guide.css";

const DISMISS_KEY = "ss_lesson_mode_guide_dismissed";

export interface LessonModeGuideProps {
  activeModel: "1" | "2";
  hasModel1?: boolean;
  hasModel2?: boolean;
  activeLevel?: "1" | "2";
  onSelectModel1?: () => void;
  onSelectModel2?: () => void;
  onSelectLevel?: (level: "1" | "2") => void;
  tamil?: boolean;
}

export function LessonModeGuide({
  activeModel,
  hasModel1 = false,
  hasModel2 = true,
  activeLevel,
  onSelectModel1,
  onSelectModel2,
  onSelectLevel,
  tamil = false,
}: LessonModeGuideProps) {
  const [open, setOpen] = useState(() => store.get(DISMISS_KEY) !== "1");

  const dismiss = () => {
    store.set(DISMISS_KEY, "1");
    setOpen(false);
  };

  const reopen = () => {
    store.set(DISMISS_KEY, "0");
    setOpen(true);
  };

  if (!open) {
    return (
      <div className="lmg-reopen-wrap no-print">
        <button type="button" className="lmg-reopen-btn" onClick={reopen}>
          {tamil ? "? மாதிரி & நிலை வழிகாட்டி" : "? Model & Level Guide"}
        </button>
      </div>
    );
  }

  return (
    <aside className="lmg-guide no-print" aria-label={tamil ? "பாட மாதிரி மற்றும் நிலை வழிகாட்டி" : "Lesson model and level guide"}>
      <div className="lmg-bubble">
        <div className="lmg-header">
          <span className="lmg-title">
            {tamil ? "💡 கற்கும் முறையைத் தேர்ந்தெடுக்கவும்" : "💡 Quick Guide — Pick Your Learning Mode & Level"}
          </span>
          <button
            type="button"
            className="lmg-close"
            aria-label={tamil ? "வழிகாட்டியை மூடு" : "Dismiss lesson mode guide"}
            onClick={dismiss}
          >
            ×
          </button>
        </div>

        <div className="lmg-rows">
          {(hasModel1 || hasModel2) && (
            <div className="lmg-group" role="group" aria-label={tamil ? "பாட மாதிரி" : "Teaching model"}>
              <span className="lmg-label">{tamil ? "மாதிரி:" : "Model:"}</span>
              {hasModel1 && (
                <button
                  type="button"
                  className={`lmg-chip${activeModel === "1" ? " active" : ""}`}
                  aria-pressed={activeModel === "1"}
                  onClick={() => { onSelectModel1?.(); }}
                >
                  <b>📚 {tamil ? "மாதிரி 1 · அடிப்படை" : "Model 1 · Foundation"}</b>
                  <span>{tamil ? "எளிய அடிப்படைக் கருத்துகள்" : "Gentle concept basics"}</span>
                </button>
              )}
              {hasModel2 && (
                <button
                  type="button"
                  className={`lmg-chip${activeModel === "2" ? " active" : ""}`}
                  aria-pressed={activeModel === "2"}
                  onClick={() => { onSelectModel2?.(); }}
                >
                  <b>📖 {tamil ? "மாதிரி 2 · பாடப்புத்தகம்" : "Model 2 · Textbook"}</b>
                  <span>{tamil ? "முழு பாடப்பிரிவுகள் & எடுத்துக்காட்டுகள்" : "Full textbook sections & examples"}</span>
                </button>
              )}
            </div>
          )}

          {activeModel === "2" && activeLevel && onSelectLevel && (
            <div className="lmg-group" role="group" aria-label={tamil ? "நிலை" : "Difficulty level"}>
              <span className="lmg-label">{tamil ? "நிலை:" : "Level:"}</span>
              <button
                type="button"
                className={`lmg-chip l1${activeLevel === "1" ? " active" : ""}`}
                aria-pressed={activeLevel === "1"}
                onClick={() => onSelectLevel("1")}
              >
                <b>🟢 {tamil ? "நிலை 1 · முக்கியக் கருத்துகள்" : "Level 1 · Core Concepts"}</b>
                <span>{tamil ? "அடிப்படை விளக்கம்" : "Step-by-step fundamentals"}</span>
              </button>
              <button
                type="button"
                className={`lmg-chip l2${activeLevel === "2" ? " active" : ""}`}
                aria-pressed={activeLevel === "2"}
                onClick={() => onSelectLevel("2")}
              >
                <b>🔵 {tamil ? "நிலை 2 · ஆழமான பயிற்சி" : "Level 2 · Advanced"}</b>
                <span>{tamil ? "தேர்வுப் பயிற்சி & ஆழமான கேள்விகள்" : "Deep dive & exam practice"}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

import { useState } from "react";
import type { Model3Step } from "@studysmart/shared";

const simulations = new Set(["circle-radius-slider", "area-perimeter-grid", "fraction-explorer", "circuit-builder"]);
const hasAuthoredCheck = (step: Model3Step) => "check" in step && Boolean(step.check);

export function isLessonReview(step: Model3Step) {
  return step.kind === "interactive-lab" && !hasAuthoredCheck(step) && !simulations.has(step.labType ?? "");
}

export function prepareLessonReview(step: Model3Step): Model3Step {
  if (!isLessonReview(step) || step.labType === "magnet-prediction") return step;
  const pill = step.pill.replace(/Interactive Lab|Level 2 Lab/g, "Lesson Review");
  const instruction = "Think back to the lesson. Say the main idea in your own words, then reveal the recap.";
  return {
    ...step,
    pill,
    confirmPrompt: "Ready to continue after reviewing the lesson?",
    beats: step.beats.map(beat => /^Now try the Interactive Chalkboard Lab|^Test your mastery in this Level 2 Sandbox/.test(beat.en)
      ? { ...beat, en: instruction, speakEn: instruction }
      : beat),
  };
}

export function ClassroomReview({ step, previous }: { step: Model3Step; previous?: Model3Step["textbookBox"] }) {
  const [choice, setChoice] = useState<number | null>(null);
  if (step.labType === "magnet-prediction") {
    const options = [step.labParams?.choiceA, step.labParams?.choiceB, step.labParams?.choiceC];
    return <section className="m3-lab-calc" aria-label="Magnetism prediction">
      <p className="m3-chalk-cyan">{step.labTitle}</p>
      <div className="m3-lab-bar">
        {options.map((label, index) => <button type="button" className="btn ghost" key={index} aria-pressed={choice === index} onClick={() => setChoice(index)}>{label}</button>)}
      </div>
      {choice !== null && <p role="status">{choice === step.labParams?.correct ? "Correct. " : "Think it through. "}{step.labParams?.explanation}</p>}
    </section>;
  }
  return <section className="m3-lab-calc" aria-label="Lesson review">
    <p className="m3-chalk-cyan">What is the main idea you learned? Explain it in your own words.</p>
    <details>
      <summary>Reveal lesson recap</summary>
      <p>{previous?.concept ?? "Return to the previous chalkboard step to review the explanation."}</p>
    </details>
  </section>;
}

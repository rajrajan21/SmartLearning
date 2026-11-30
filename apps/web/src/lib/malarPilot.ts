import type { AudioRef, PublicClassroom } from "@studysmart/shared";
import clips from "./malarPilotClips.json";

const recordings: Readonly<Record<string, { id: string; durationMs: number }>> = clips;

function recorded(text: string, previous?: AudioRef) {
  if (!Object.hasOwn(recordings, text)) return previous;
  const clip = recordings[text]!;
  const scale = previous ? clip.durationMs / previous.durationMs : 1;
  return {
    url: `/classroom-pilot/malar/${clip.id}.mp3`,
    durationMs: clip.durationMs,
    words: previous?.words.map(({ w, t, d }) => ({ w, t: t * scale, d: d * scale })) ?? [],
  };
}

export function withMalarPilot(lesson: PublicClassroom): PublicClassroom {
  return {
    ...lesson,
    steps: lesson.steps.map(step => {
      const audio = recorded(step.narration.en, step.audio?.en);
      const stem = step.check && recorded(step.check.stem.en, step.checkAudio?.stem?.en);
      const explanation = step.check && recorded(step.check.explanation.en, step.checkAudio?.explanation?.en);
      return {
        ...step,
        audio: audio ? { ...step.audio, en: audio } : step.audio,
        checkAudio: step.check ? {
          stem: stem ? { ...step.checkAudio?.stem, en: stem } : step.checkAudio?.stem,
          explanation: explanation ? { ...step.checkAudio?.explanation, en: explanation } : step.checkAudio?.explanation,
        } : step.checkAudio,
      };
    }),
  };
}

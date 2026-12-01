import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Router } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { Model3Lesson } from "@studysmart/shared";
import { TextbookPlayer } from "./Model3Player";
import { SettingsProvider } from "../lib/settings";
import magnets from "../../../../content/model3/cbse-6-science-exploring-magnets.json";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

it("shows prose whole, finishes formulas on narration end, and keeps future lines hidden", async () => {
  let utterance: { onend?: () => void } | undefined;
  vi.stubGlobal("SpeechSynthesisUtterance", class {});
  vi.stubGlobal("speechSynthesis", {
    getVoices: () => [],
    speak: (u: typeof utterance) => { utterance = u; },
    cancel: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
  });
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ values: {} })));
  const scroll = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "scrollIntoView");
  Object.defineProperty(HTMLElement.prototype, "scrollIntoView", { configurable: true, value: vi.fn() });
  const clock = vi.spyOn(performance, "now").mockReturnValue(100);
  let frame: FrameRequestCallback | undefined;
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => { frame = callback; return 1; });
  vi.stubGlobal("cancelAnimationFrame", () => { frame = undefined; });
  const lesson = Model3Lesson.parse(magnets);
  lesson.levels["1"][0]!.cues = [
    { b: 0, at: 0.8, type: ["prose", "This is a two-part explanation.", 1200] },
    { b: 0, at: 0, type: ["math", "Area = 6 × 8 = 48", 1200] },
    { b: 1, at: 0, type: ["after", "This belongs to the next beat.", 1200] },
  ];
  const { hook } = memoryLocation({ path: "/", static: true });
  try {
    const { container } = render(<Router hook={hook}><SettingsProvider override={{}}>
      <TextbookPlayer lesson={lesson} back="/" review={{ questions: null }} />
    </SettingsProvider></Router>);
    fireEvent.click(screen.getByRole("button", { name: /play$/i }));
    expect(screen.getByText("This is a two-part explanation.")).toBeTruthy();
    act(() => { frame?.(130); });
    expect(container.querySelector(".m3-cursor")).toBeTruthy();
    expect(screen.queryByText("Area = 6 × 8 = 48")).toBeNull();
    await act(async () => { utterance?.onend?.(); });
    expect(screen.getByText("Area = 6 × 8 = 48")).toBeTruthy();
    expect(container.querySelector(".m3-cursor")).toBeNull();
    expect(screen.queryByText("This belongs to the next beat.")).toBeNull();
  } finally {
    clock.mockRestore();
    if (scroll) Object.defineProperty(HTMLElement.prototype, "scrollIntoView", scroll);
    else Reflect.deleteProperty(HTMLElement.prototype, "scrollIntoView");
  }
});

it("uses magnetic visuals or the magnet exercise throughout Exploring Magnets", () => {
  for (const step of Object.values(Model3Lesson.parse(magnets).levels).flat()) {
    expect(step.visual?.kind).not.toBe("circuit");
    if (step.kind === "interactive-lab") expect(step.labType).toBe("magnet-prediction");
  }
});

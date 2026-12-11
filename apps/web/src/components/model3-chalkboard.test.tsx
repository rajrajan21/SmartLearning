import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { Router } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { Model3Lesson } from "@studysmart/shared";
import { TextbookPlayer } from "./Model3Player";
import { SettingsProvider } from "../lib/settings";
import magnets from "../../../../content/model3/cbse-6-science-exploring-magnets.json";

const originalScroll = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "scrollIntoView");
beforeEach(() => {
  Object.defineProperty(HTMLElement.prototype, "scrollIntoView", { configurable: true, value: vi.fn() });
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
  if (originalScroll) Object.defineProperty(HTMLElement.prototype, "scrollIntoView", originalScroll);
  else Reflect.deleteProperty(HTMLElement.prototype, "scrollIntoView");
});

it("switches Class 3 Tamil recordings and resumes a paused beat", async () => {
  const played: FakeAudio[] = [];
  class FakeAudio {
    currentTime = 0;
    duration = 10;
    ended = false;
    paused = false;
    constructor(public src: string) { played.push(this); }
    async play() { this.paused = false; }
    pause() { this.paused = true; }
  }
  vi.stubGlobal("Audio", FakeAudio);
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ values: {} })));
  const valluvar = { url: "/api/v1/audio/1111111111111111.mp3", teacher: "valluvar" as const };
  const pallavi = { url: "/api/v1/audio/2222222222222222.mp3", teacher: "pallavi" as const };
  const lesson = Model3Lesson.parse(magnets);
  lesson.classLevel = 3;
  lesson.subject = "tamil";
  for (const step of Object.values(lesson.levels).flat()) {
    for (const beat of step.beats) beat.audio = { en: valluvar, ta: valluvar, bilingual: { valluvar, pallavi } };
  }
  const { hook } = memoryLocation({ path: "/", static: true });
  render(<Router hook={hook}><SettingsProvider override={{"classroom.model3.navigation": "menus"}}>
    <TextbookPlayer lesson={lesson} back="/" />
  </SettingsProvider></Router>);
  expect(screen.queryByRole("combobox", { name: "Mode" })).toBeNull();
  await act(async () => fireEvent.click(screen.getByRole("button", { name: /play$/i })));
  expect(played.at(-1)?.src).toBe(valluvar.url);
  await act(async () => fireEvent.change(screen.getByRole("combobox", { name: "Bilingual teacher" }), { target: { value: "pallavi" } }));
  expect(played.at(-1)?.src).toBe(pallavi.url);
  played.at(-1)!.currentTime = 3;
  fireEvent.click(screen.getByRole("button", { name: /pause$/i }));
  await act(async () => fireEvent.click(screen.getByRole("button", { name: /play$/i })));
  expect(played.at(-1)?.src).toBe(pallavi.url);
  expect(played.at(-1)?.currentTime).toBe(3);
});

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
    const { container } = render(<Router hook={hook}><SettingsProvider override={{"classroom.model3.navigation": "menus"}}>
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

it("opens Contents on the first playback each local day across lessons", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 11, 5, 10));
  const showModal = vi.fn(function (this: HTMLDialogElement) { this.open = true; });
  const close = vi.fn(function (this: HTMLDialogElement) {
    if (!this.open) return;
    this.open = false;
    this.dispatchEvent(new Event("close"));
  });
  function visit() {
    const lesson = Model3Lesson.parse(magnets);
    const { hook } = memoryLocation({ path: "/", static: true });
    const { container } = render(<Router hook={hook}><SettingsProvider override={{}}>
      <TextbookPlayer lesson={lesson} back="/" review={{ questions: null }} />
    </SettingsProvider></Router>);
    const drawer = container.querySelector("dialog")!;
    drawer.showModal = showModal;
    drawer.close = close;
    return drawer;
  }

  const first = visit();
  expect(first.open).toBe(false);
  fireEvent.click(screen.getByRole("button", { name: /play$/i }));
  expect(screen.getByRole("dialog", { name: "Lesson contents" })).toBe(first);
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  expect(first.open).toBe(false);
  expect(screen.getByRole("button", { name: /pause$/i })).toBeTruthy();
  cleanup();

  const sameDay = visit();
  fireEvent.click(screen.getByRole("button", { name: /play$/i }));
  expect(sameDay.open).toBe(false);
  cleanup();

  vi.setSystemTime(new Date(2026, 11, 6, 10));
  const nextDay = visit();
  fireEvent.click(screen.getByRole("button", { name: /replay chalk/i }));
  expect(nextDay.open).toBe(true);
  expect(showModal).toHaveBeenCalledTimes(2);
});
it("uses the section and step menus when selected in Admin", () => {
  const lesson = Model3Lesson.parse(magnets);
  lesson.levels["1"][0]!.section = "example";
  lesson.levels["1"][0]!.sectionTitle = "Example section";
  const { hook } = memoryLocation({ path: "/", static: true });
  render(<Router hook={hook}><SettingsProvider override={{"classroom.model3.navigation": "menus"}}>
    <TextbookPlayer lesson={lesson} back="/" review={{ questions: null }} />
  </SettingsProvider></Router>);
  expect(screen.getByRole("combobox", { name: "Section" })).toBeTruthy();
  const steps = screen.getByRole("combobox", { name: "Step" }) as HTMLSelectElement;
  fireEvent.change(steps, { target: { value: "1" } });
  expect(steps.value).toBe("1");
});

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import SharpAiPanel from "./components/SharpAiPanel";
import { SettingsProvider } from "./lib/settings";

const mount = (override: Record<string, unknown> = {}) => {
  vi.stubGlobal("fetch", vi.fn(async (input: RequestInfo | URL) => {
    const url = String(input);
    if (url.endsWith("/api/v1/papers")) return Response.json({ papers: [
      { id: "science-10-sample", title: "Class 10 Science Sample Paper", cls: 10, subject: "Science", board: "cbse", kind: "sample", chapters: [] },
      { id: "science-6-sample", title: "Class 6 Science Sample Paper", cls: 6, subject: "Science", board: "cbse", kind: "sample", chapters: [] },
    ] });
    if (url.endsWith("/api/v1/gk/index")) return Response.json({ items: [
      { id: "saturn-visible", title: "Saturn and its rings", summary: "An introduction to Saturn.", category: "space", tags: [] },
      { id: "saturn-hidden", title: "Saturn draft", summary: "A lesson hidden by the admin.", category: "space", tags: [] },
    ] });
    if (url.includes("/curriculum/boards/") && url.includes("/search")) return Response.json({ hits: [
      { kind: "topic", classLevel: 6, subjectSlug: "maths", chapterSlug: "fractions", topicSlug: "equivalent-fractions", name: { en: "Equivalent fractions" }, context: "Class 6 · Mathematics" },
      { kind: "topic", classLevel: 7, subjectSlug: "maths", chapterSlug: "fractions", topicSlug: "add", name: { en: "Adding fractions" }, context: "Class 7 · Mathematics" },
    ] });
    return Response.json({ values: {}, boards: [] });
  }));
  render(<SettingsProvider override={{ "catalog.openClasses": [6, 7, 10], ...override }}><SharpAiPanel board="CBSE" page="/" close={() => undefined} /></SettingsProvider>);
};

function ask(text: string) {
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: text } });
  fireEvent.click(screen.getByRole("button", { name: "Find" }));
}

afterEach(() => { cleanup(); vi.unstubAllGlobals(); localStorage.clear(); });

it("finds a specific simulation from a question about a lab", async () => {
  mount({ "feature.virtualLab": true });
  ask("Where can I find the prism lab?");
  const result = await screen.findByRole("link", { name: "Prism and Light Dispersion" });
  expect(result.getAttribute("href")).toBe("/virtual-lab/prism");
});

it("links to the requested class's question papers", async () => {
  mount({ "feature.papers": true });
  ask("Find CBSE Class 10 science question papers");
  expect((await screen.findByRole("link", { name: "Class 10 Science Sample Paper" })).getAttribute("href")).toBe("/papers/science-10-sample");
  expect(screen.queryByRole("link", { name: "Class 6 Science Sample Paper" })).toBeNull();
});

it("searches GK titles and summaries without exposing an admin-hidden lesson", async () => {
  mount({ "feature.gk": true, "gk.lessonsHidden": "saturn-hidden" });
  ask("Saturn GK");
  expect((await screen.findByRole("link", { name: "Saturn and its rings" })).getAttribute("href")).toBe("/gk/saturn-visible");
  expect(screen.queryByRole("link", { name: "Saturn draft" })).toBeNull();
});

it("applies the requested class to curriculum results", async () => {
  mount({ "feature.search": true });
  ask("Show me a class 6 lesson on fractions");
  expect((await screen.findByRole("link", { name: "Equivalent fractions" })).getAttribute("href")).toBe("/cbse/6/maths/fractions/equivalent-fractions");
  expect(screen.queryByRole("link", { name: "Adding fractions" })).toBeNull();
});

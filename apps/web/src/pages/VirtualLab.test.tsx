import { cleanup, render, screen, fireEvent, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Router, Route } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { SettingsProvider } from "../lib/settings";
import { CompactVirtualLabPage, VirtualLabHub, VirtualLabPage } from "./VirtualLab";
import { nominalPh, transformer } from "./virtualLabData";

vi.mock("./virtualLabScene", () => ({ LabScene: () => null }));
function mount(path: string, compact = false, override?: Record<string, boolean>) {
  const { hook } = memoryLocation({ path });
  return render(<SettingsProvider override={override}><Router hook={hook}>
    <Route path="/virtual-lab" component={VirtualLabHub} />
    <Route path="/virtual-lab/:id" component={compact ? CompactVirtualLabPage : VirtualLabPage} />
  </Router></SettingsProvider>);
}
beforeEach(() => {
  localStorage.clear();
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ values: {} }))));
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});
describe("Virtual Lab pilot", () => {
  it("models an ideal turns ratio, zero sustained DC output, and dilution towards neutral", () => {
    expect(transformer(true, 10, 4, 8)).toBe(20);
    expect(transformer(true, 10, 4, 2)).toBe(5);
    expect(transformer(false, 10, 4, 8)).toBe(0);
    expect(nominalPh(2, 90)).toBeCloseTo(3);
    expect(nominalPh(10, 90)).toBeCloseTo(9);
    expect(nominalPh(7, 90)).toBe(7);
  });
  it("links to each lab and changes the catalogue with the subject filter", async () => {
    mount("/virtual-lab");
    expect((await screen.findByRole("link", { name: /Transformer playground/i })).getAttribute("href")).toBe("/virtual-lab/transformer");
    fireEvent.click(screen.getByRole("button", { name: /Chemistry/ }));
    expect(screen.queryByRole("link", { name: /Transformer playground/i })).toBeNull();
    expect(screen.getByRole("link", { name: /Colour and pH/i }).getAttribute("href")).toBe("/virtual-lab/indicator");
  });
  it("shows maths labs and narrows them by topic", async () => {
    mount("/virtual-lab");
    fireEvent.click(await screen.findByRole("button", { name: /Maths/ }));
    expect(screen.getByRole("status").textContent).toBe("21 labs");
    fireEvent.change(screen.getByLabelText("Topic"), { target: { value: "numbers" } });
    expect(screen.getByRole("status").textContent).toBe("6 labs");
    expect(screen.getByRole("link", { name: /Maths Playground.*Fraction Pizza Chef/ }).getAttribute("href")).toBe("/virtual-lab/fraction-pizza");
  });
  it("hides the offline pack section by default and reveals it when enabled", async () => {
    mount("/virtual-lab");
    expect(await screen.findByRole("link", { name: /Maths Playground.*Fraction Pizza Chef/ })).toBeTruthy();
    expect(screen.queryByText("Download a pack for offline use")).toBeNull();
    cleanup();

    mount("/virtual-lab", false, { "virtualLab.showPackDownloads": true });
    const downloads = (await screen.findByText("Download a pack for offline use")).closest("details")!;
    downloads.open = true;
    const links = within(downloads).getAllByRole("link");
    expect(links).toHaveLength(11);
    expect(within(downloads).getByRole("link", { name: "Discovery Labs HTML" }).getAttribute("href")).toBe("/virtual-lab-files/sharpstudy-discovery-labs.html");
    expect(links.every(link => link.hasAttribute("download"))).toBe(true);
  });
  it("lists twelve distinct bot arena workbenches and filters them by subject", async () => {
    mount("/virtual-lab");
    const pack = await screen.findByLabelText("Pack");
    expect(within(pack).getByRole("option", { name: "vs Bot Arena" })).toBeTruthy();
    fireEvent.change(pack, { target: { value: "arena" } });
    const links = screen.getAllByRole("link");
    expect(new Set(links.map(link => link.getAttribute("href"))).size).toBe(12);
    expect(links.every(link => link.getAttribute("href")?.startsWith("/virtual-lab/arena-"))).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: /Maths/ }));
    expect(screen.getByRole("status").textContent).toBe("3 labs shown");
  });
  it("filters board-exam practicals by class across both senior packs", async () => {
    mount("/virtual-lab");
    fireEvent.change(await screen.findByLabelText("Class"), { target: { value: "10" } });
    expect(screen.getByRole("status").textContent).toBe("4 labs");
    expect(screen.getByRole("link", { name: /Find an Exoplanet/ }).getAttribute("href")).toBe("/virtual-lab/discovery-transit?grade=10");
    expect(screen.getByRole("link", { name: /AC Generator/i }).getAttribute("href")).toBe("/virtual-lab/ac-generator?grade=10");
    expect(screen.queryByRole("link", { name: /Meter Bridge/i })).toBeNull();
    fireEvent.change(screen.getByLabelText("Class"), { target: { value: "12" } });
    expect(screen.getByRole("link", { name: /Meter Bridge/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Potentiometer/i })).toBeTruthy();
  });
  it("lists both gaming packs and filters the junior pack by grade", async () => {
    mount("/virtual-lab");
    fireEvent.change(await screen.findByLabelText("Pack"), { target: { value: "juniorGaming" } });
    expect(screen.getByRole("status").textContent).toBe("21 labs");
    fireEvent.change(screen.getByLabelText("Class"), { target: { value: "3" } });
    expect(screen.getByRole("status").textContent).toBe("3 labs");
    expect(screen.getByRole("link", { name: /Seed Germination/ })).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Class"), { target: { value: "all" } });
    fireEvent.change(screen.getByLabelText("Pack"), { target: { value: "seniorGaming" } });
    expect(screen.getByRole("status").textContent).toBe("20 labs");
  });
  it("groups all six Discovery Labs under the catalogue shortcut", async () => {
    mount("/virtual-lab");
    fireEvent.click(await screen.findByRole("button", { name: "Discovery Labs" }));
    const links = screen.getAllByRole("link", { name: /Discovery Labs/ });
    expect(links).toHaveLength(6);
    expect(links.every(link => link.getAttribute("href")?.startsWith("/virtual-lab/discovery-"))).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: /Maths/ }));
    fireEvent.change(screen.getByLabelText("Topic"), { target: { value: "data" } });
    expect(screen.getByRole("status").textContent).toBe("1 lab");
    expect(screen.getByRole("link", { name: /Catch a Biased Survey/ })).toBeTruthy();
  });
  it("can dismiss or reopen the walkthrough and test the transformer controls", async () => {
    mount("/virtual-lab/transformer", true);
    const guide = await screen.findByRole("complementary", { name: "Lab walkthrough" });
    fireEvent.click(within(guide).getByRole("button", { name: "Dismiss walkthrough" }));
    expect(screen.queryByRole("complementary", { name: "Lab walkthrough" })).toBeNull();
    fireEvent.input(screen.getByRole("slider", { name: "Secondary coil turns" }), { target: { value: "2" } });
    expect(screen.getByText(/Challenge complete/)).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: /Steady direct current/ }));
    expect(within(screen.getByRole("region", { name: "Transformer simulation" })).getByText("0.0 V")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "How to use" }));
    expect(screen.getByRole("complementary", { name: "Lab walkthrough" })).toBeTruthy();
  });
});

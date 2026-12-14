// Pre-normalizes AI Studio Class 4 lessons: maps unsupported "step-list" visuals to "flow-diagram".
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const dir = process.argv[2];
const prefix = process.argv[3] || "cbse-4-";
let fixed = 0;
for (const f of readdirSync(dir).filter((x) => x.startsWith(prefix) && x.endsWith(".json"))) {
  const p = join(dir, f);
  const doc = JSON.parse(readFileSync(p, "utf8"));
  let changed = false;
  if (doc.levels && !doc.levels["2"] && Array.isArray(doc.levels["1"]) && doc.levels["1"].length >= 9) {
    doc.levels["2"] = doc.levels["1"].slice(8);
    doc.levels["1"] = doc.levels["1"].slice(0, 8);
    changed = true; fixed++;
  }
  for (const lvl of ["1", "2"]) (doc.levels?.[lvl] ?? []).forEach((st, idx) => {
    if (!st.pill && (st.title || st.sectionTitle)) { st.pill = String(st.title || st.sectionTitle); changed = true; fixed++; }
    if (!st.kind) { st.kind = "chalkboard"; changed = true; fixed++; }
    const v = st.visual;
    if (v && !Array.isArray(v.marks) && Array.isArray(v.elements)) { v.marks = v.elements; delete v.elements; changed = true; fixed++; }
    if (v && !v.kind && !v.type && Array.isArray(v.marks)) { v.kind = "board-scene"; changed = true; fixed++; }
    const vk = v && (v.kind || v.type);
    if (v && vk === "step-list") { v.kind = "flow-diagram"; delete v.type; v.items = (v.items ?? v.steps ?? []).map(String); delete v.steps; changed = true; fixed++; }
    if (v && vk === "flow-diagram" && Array.isArray(v.marks) && v.marks.length > 0 && !Array.isArray(v.items)) {
      v.kind = "board-scene"; delete v.type; changed = true; fixed++;
    }
    if (v && (vk === "board-scene" || v.kind === "board-scene") && (!Array.isArray(v.marks) || v.marks.length === 0)) {
      v.kind = "concept-map";
      delete v.type;
      v.items = Array.isArray(v.items) && v.items.length > 0 ? v.items : [st.sectionTitle || st.pill || v.title || "Key Concept"];
      changed = true; fixed++;
    }
    if (v && vk === "interactive-lab") {
      delete v.type;
      if (Array.isArray(v.marks) && v.marks.length > 0) {
        v.kind = "board-scene";
      } else {
        v.kind = "concept-map";
        v.items = Array.isArray(v.items) && v.items.length > 0 ? v.items : [st.sectionTitle || st.pill || v.title || "Interactive Practice"];
      }
      changed = true; fixed++;
    }
    if (v && v.kind === "board-scene" && Array.isArray(v.marks)) {
      for (const m of v.marks) {
        if (!m.shape && m.type) { m.shape = m.type; delete m.type; changed = true; fixed++; }
      }
    }
  });
  if (changed) writeFileSync(p, JSON.stringify(doc, null, 1) + "\n", "utf8");
}
console.log("step-list -> flow-diagram:", fixed);

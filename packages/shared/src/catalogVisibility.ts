export const catalogVisibilityKey = "catalog.hiddenContent";
export const teachingModels = ["1", "2", "3"] as const;
export type TeachingModel = typeof teachingModels[number];

export function catalogKey(...parts: (string | number | undefined)[]): string {
  return parts.filter(part => part !== undefined && part !== "").join("/").toLowerCase();
}

let previous: unknown;
let parsed = new Set<string>();
export function hiddenCatalogKeys(value: unknown): ReadonlySet<string> {
  if (value !== previous) {
    previous = value;
    parsed = new Set(typeof value === "string" ? value.split(",").map(key => key.trim().toLowerCase()).filter(Boolean) : []);
  }
  return parsed;
}

/** An ancestor can hide an entire branch. Model rules apply separately to each teaching mode. */
export function catalogIsHidden(hidden: ReadonlySet<string>, key: string, model?: TeachingModel): boolean {
  if (model && hidden.has(`model:${model}`)) return true;
  while (key) {
    if (hidden.has(key) || (model && hidden.has(`model:${model}:${key}`))) return true;
    const split = key.lastIndexOf("/");
    if (split < 0) break;
    key = key.slice(0, split);
  }
  return false;
}

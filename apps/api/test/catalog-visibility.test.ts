import request from "supertest";
import { expect, it } from "vitest";
import { catalogIsHidden, catalogKey, hiddenCatalogKeys } from "@studysmart/shared";
import { createApp } from "../src/app.js";
import { makeRepo } from "./helpers.js";

it("hides curriculum branches from public browsing and search while keeping the full admin inventory", async () => {
  const { repo, settings, lessons, practice } = await makeRepo();
  const adminKey = "a".repeat(40);
  const app = createApp({ curriculum: repo, settings, lessons, practice, adminKey });
  const admin = (r: request.Test) => r.set("x-admin-key", adminKey);
  await request(app).get("/api/v1/admin/catalog-content").expect(401);
  await admin(request(app).put("/api/v1/admin/settings")).send({ changes: { "catalog.hiddenContent": "cbse/3/maths" } }).expect(200);
  const tree = await request(app).get("/api/v1/curriculum/boards/cbse").expect(200);
  expect(tree.body.classes.find((c: { classLevel: number }) => c.classLevel === 3).subjects.some((s: { slug: string }) => s.slug === "maths")).toBe(false);
  const search = await request(app).get("/api/v1/curriculum/boards/cbse/search?q=toy").expect(200);
  expect(search.body.hits.some((h: { classLevel: number; subjectSlug: string }) => h.classLevel === 3 && h.subjectSlug === "maths")).toBe(false);
  await request(app).get("/api/v1/curriculum/boards/cbse/topics/3/maths/toy-joy/counting-toys").expect(404);
  const inventory = await admin(request(app).get("/api/v1/admin/catalog-content")).expect(200);
  expect(inventory.body.boards[0].classes.find((c: { classLevel: number }) => c.classLevel === 3).subjects.some((s: { slug: string }) => s.slug === "maths")).toBe(true);
  await admin(request(app).put("/api/v1/admin/settings")).send({ changes: { "catalog.hiddenContent": "" } }).expect(200);
  await request(app).get("/api/v1/curriculum/boards/cbse/topics/3/maths/toy-joy/counting-toys").expect(200);
}, 30_000);

it("supports global and inherited model visibility independently of curriculum routes", () => {
  const hidden = hiddenCatalogKeys("model:3,model:1:cbse/3/maths,cbse/3/tamil");
  const lesson = catalogKey("CBSE", 3, "maths", "toy-joy", "counting-toys");
  expect(catalogIsHidden(hidden, lesson)).toBe(false);
  expect(catalogIsHidden(hidden, lesson, "1")).toBe(true);
  expect(catalogIsHidden(hidden, lesson, "2")).toBe(false);
  expect(catalogIsHidden(hidden, lesson, "3")).toBe(true);
  expect(catalogIsHidden(hidden, catalogKey("CBSE", 4, "maths"), "1")).toBe(false);
  expect(catalogIsHidden(hidden, catalogKey("CBSE", 3, "tamil", "unit-1"), "2")).toBe(true);
});

import request from "supertest";
import { expect, it } from "vitest";
import { catalogIsHidden, catalogKey, hiddenCatalogKeys, teachingModels } from "@studysmart/shared";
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
  expect(teachingModels).toEqual(["1", "2"]);
  const hidden = hiddenCatalogKeys("model:3,model:1:cbse/3/maths,cbse/3/tamil");
  const lesson = catalogKey("CBSE", 3, "maths", "toy-joy", "counting-toys");
  expect(catalogIsHidden(hidden, lesson)).toBe(false);
  expect(catalogIsHidden(hidden, lesson, "1")).toBe(true);
  expect(catalogIsHidden(hidden, lesson, "2")).toBe(false);
  expect(catalogIsHidden(hidden, catalogKey("CBSE", 4, "maths"), "1")).toBe(false);
  expect(catalogIsHidden(hidden, catalogKey("CBSE", 3, "tamil", "unit-1"), "2")).toBe(true);
});

it("serves one Textbook edition and enforces Model 2.0 rules on both URLs", async () => {
  const { repo, settings, lessons, practice } = await makeRepo();
  const adminKey = "a".repeat(40);
  const classroom = { index: () => ({ items: [], voices: [], defaultVoice: "malar" }), get: () => null };
  const app = createApp({ curriculum: repo, settings, lessons, practice, adminKey, classroom });
  const admin = (changes: Record<string, unknown>) => request(app).put("/api/v1/admin/settings").set("x-admin-key", adminKey).send({ changes });
  const suffix = "/cbse/6/science/exploring-magnets?topic=magnetic-and-non-magnetic";
  const textbook = "/api/v1/classroom/textbook" + suffix;
  const old = "/api/v1/classroom/model3" + suffix;

  await admin({ "catalog.hiddenContent": "model:3" }).expect(200);
  const response = await request(app).get(textbook).expect(200);
  expect(response.body.title).toBe("Exploring Magnets");
  expect((await request(app).get(old).expect(200)).body).toEqual(response.body);
  await admin({ "catalog.hiddenContent": "model:2" }).expect(200);
  await request(app).get(textbook).expect(404);
  await request(app).get(old).expect(404);
  await admin({ "catalog.hiddenContent": "", "classroom.model3.enabled": false }).expect(200);
  await request(app).get(textbook).expect(404);
  await request(app).get(old).expect(404);
}, 30_000);

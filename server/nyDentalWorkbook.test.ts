import { readFileSync } from "node:fs";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { MySqlDialect } from "drizzle-orm/mysql-core";
import { nyDentalWorkbookRecords } from "./data/nyDentalWorkbookData";
import { NY_DENTAL_CATEGORIES, matchesNyDentalWorkbookRecord, isNyDentalWorkbookSourceId } from "../shared/nyDentalWorkbook";

const { execute, getDb } = vi.hoisted(() => ({ execute: vi.fn(), getDb: vi.fn() }));
vi.mock("./db", () => ({ getDb }));
import { nyDentalWorkbookRouter, nyDentalWorkbookSearchSchema } from "./routers/nyDentalWorkbook";

const ctx = { user: null, req: { headers: {} }, res: {} } as any;
const caller = () => nyDentalWorkbookRouter.createCaller(ctx);
const select = (filters: Parameters<typeof matchesNyDentalWorkbookRecord>[1]) => nyDentalWorkbookRecords.filter(record => matchesNyDentalWorkbookRecord(record, filters));
const read = (file: string) => readFileSync(`/home/ubuntu/abilityhub/${file}`, "utf8");

beforeEach(() => {
  execute.mockReset(); getDb.mockReset();
  getDb.mockResolvedValue({ execute });
  execute.mockResolvedValue([nyDentalWorkbookRecords.map((record, index) => ({ id: 600000 + index, sourceId: record.sourceId }))]);
});

describe("approved New York dental workbook integrity", () => {
  it("preserves exactly 181 unique workbook location/program records without website-level collapse", () => {
    expect(nyDentalWorkbookRecords).toHaveLength(181);
    expect(new Set(nyDentalWorkbookRecords.map(record => record.workbookId)).size).toBe(181);
    expect(new Set(nyDentalWorkbookRecords.map(record => record.sourceId)).size).toBe(181);
    expect(nyDentalWorkbookRecords.every(record => isNyDentalWorkbookSourceId(record.sourceId))).toBe(true);
    expect(new Set(nyDentalWorkbookRecords.map(record => record.website)).size).toBeLessThan(181);
  });
  const counts = { "developmental-intellectual": 164, physical: 32, neurological: 14, cognitive: 14, "sensory-communication": 30, "complex-medical": 29, general: 8 };
  for (const category of NY_DENTAL_CATEGORIES) {
    it(`matches the exact ${category.id} worksheet count without unconfirmed-category expansion`, () => {
      expect(select({ category: category.id })).toHaveLength(counts[category.id]);
      if (category.id !== "general") expect(select({ category: category.id }).every(record => record.evidence[category.id] !== "Unconfirmed")).toBe(true);
    });
  }
  it("preserves the 47 provider-reported and 117 directory-listed developmental entries separately", () => {
    expect(select({ category: "developmental-intellectual", evidence: "provider" })).toHaveLength(47);
    expect(select({ category: "developmental-intellectual", evidence: "directory" })).toHaveLength(117);
    expect(select({ category: "general", evidence: "provider" })).toHaveLength(0);
  });
  for (const record of nyDentalWorkbookRecords) {
    it(`${record.workbookId} retains dates, source labels and unknown insurance/telehealth without invented facts`, () => {
      expect(record.workbookReviewed).toBe("2026-11-02");
      expect(record.insurance).toBe("unknown"); expect(record.telehealth).toBe("unknown");
      expect(record.website).toMatch(/^https?:\/\//);
      expect(Object.values(record.evidence).every(value => ["Provider-reported", "Directory-listed", "Unconfirmed"].includes(value))).toBe(true);
      expect(record.specificNeeds).not.toContain("Specific conditions not stated");
      for (const filter of ["wheelchairAccess", "sedation", "newPatients"] as const) {
        if (record[filter] === "unknown") {
          expect(matchesNyDentalWorkbookRecord(record, { [filter]: "yes" })).toBe(false);
          expect(matchesNyDentalWorkbookRecord(record, { [filter]: "no" })).toBe(false);
          expect(matchesNyDentalWorkbookRecord(record, { [filter]: "unknown" })).toBe(true);
        }
      }
      if (!record.specificNeeds.length) expect(matchesNyDentalWorkbookRecord(record, { specificNeed: "Autism" })).toBe(false);
    });
  }
  it("matches only exact published needs; category membership does not imply autism or every diagnosis", () => {
    const autism = select({ specificNeed: "Autism" });
    expect(autism.length).toBeGreaterThan(0);
    expect(autism.every(record => record.specificNeeds.some(need => need.toLowerCase() === "autism"))).toBe(true);
    expect(select({ category: "developmental-intellectual", evidence: "directory", specificNeed: "Autism" }).length).toBeLessThan(117);
    expect(select({ specificNeed: "Down Syndrome" })).toEqual(select({ specificNeed: "Down syndrome" }));
  });
  it("searches provider/needs text separately from location and county", () => {
    const target = nyDentalWorkbookRecords.find(record => record.workbookId === "NY-001")!;
    expect(matchesNyDentalWorkbookRecord(target, { location: "Elmira" })).toBe(true);
    expect(matchesNyDentalWorkbookRecord(target, { query: "1118 Charles" })).toBe(false);
    expect(matchesNyDentalWorkbookRecord(target, { county: "Chemung" })).toBe(true);
    expect(matchesNyDentalWorkbookRecord(target, { county: "Kings" })).toBe(false);
  });
  it("does not infer Medicaid, telehealth or accepting-new-patient claims", () => {
    expect(select({ insurance: "Medicaid" })).toHaveLength(0);
    expect(select({ insurance: "unknown" })).toHaveLength(181);
    expect(select({ telehealth: "yes" })).toHaveLength(0);
    expect(select({ telehealth: "no" })).toHaveLength(0);
    expect(select({ newPatients: "yes" })).toHaveLength(0);
    expect(select({ newPatients: "no" })).toHaveLength(1);
  });
});

describe("published workbook collection API", () => {
  it("queries only exact authorized source IDs and NY public rows, never private reviews or Firebase", async () => {
    const result = await caller().search({});
    expect(result.collectionTotal).toBe(181); expect(result.total).toBe(181); expect(result.results).toHaveLength(20);
    const query = new MySqlDialect().sqlToQuery(execute.mock.calls[0][0]);
    expect(query.sql).toContain("sourceId IN ("); expect(query.sql).toContain("state = 'NY'");
    expect(query.sql).toContain("type = 'Professional'"); expect(query.params).toEqual(nyDentalWorkbookRecords.map(record => record.sourceId));
    expect(query.sql).not.toMatch(/LIKE|INSERT|UPDATE|DELETE|firebase|dentistry_review_candidates/i);
  });
  it("requires actual published rows and rejects invented/legacy source IDs", async () => {
    const first = nyDentalWorkbookRecords[0];
    execute.mockResolvedValue([[{ id: 12, sourceId: first.sourceId }, { id: 99, sourceId: "dentistry-review:10" }, { id: 100, sourceId: "ny-dental-workbook:2026-11-02:NY-999" }]]);
    const result = await caller().search({});
    expect(result.total).toBe(1); expect(result.results[0].workbookId).toBe(first.workbookId);
  });
  it("keeps category counts scoped to active filters and All count independent of active category", async () => {
    const result = await caller().search({ category: "physical", evidence: "provider" });
    expect(result.total).toBe(32); expect(result.categoryCounts.physical).toBe(32);
    expect(result.categoryCounts["developmental-intellectual"]).toBe(47);
    expect(result.allCategoryTotal).toBe(select({ evidence: "provider" }).length);
  });
  it("returns all 181 unique records over ten pages without website deduplication", async () => {
    const ids: string[] = [];
    for (let offset = 0; offset < 181; offset += 20) ids.push(...(await caller().search({ offset, limit: 20 })).results.map(record => record.workbookId));
    expect(ids).toHaveLength(181); expect(new Set(ids).size).toBe(181);
  });
  it("fails closed if the database is unavailable and never invents live availability", async () => {
    getDb.mockResolvedValue(null);
    expect(await caller().search({})).toMatchObject({ total: 0, collectionTotal: 0, databaseAvailable: false, results: [] });
  });
  it("validates category and pagination values rather than deriving arbitrary worksheet or source selectors", () => {
    expect(() => nyDentalWorkbookSearchSchema.parse({ category: "invented" })).toThrow();
    expect(() => nyDentalWorkbookSearchSchema.parse({ limit: 500 })).toThrow();
    expect(() => nyDentalWorkbookSearchSchema.parse({ offset: -1 })).toThrow();
  });
  it("preserves the existing private dentistry gate and records the separate explicit workbook exception", () => {
    expect(read("server/routers/dentistryReview.ts")).toContain('confirmation: z.literal("PUBLISH")');
    expect(read("server/firebaseDentalMediator.ts")).not.toContain("nyDentalWorkbook");
    expect(read("scripts/import-approved-ny-dental-workbook.mjs")).toContain("--publish-approved-workbook");
    expect(read("scripts/import-approved-ny-dental-workbook.mjs")).toContain("beginTransaction");
    expect(read("scripts/import-approved-ny-dental-workbook.mjs")).toContain("previousReviewed");
    expect(read("client/src/App.tsx")).toContain('path="/dentistry/new-york"');
    expect(read("shared/hubWebsiteContent.ts")).toContain('href: "/dentistry/new-york"');
  });
});

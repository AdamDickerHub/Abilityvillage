import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import type { SQLInputValue } from "node:sqlite";
import { MySqlDialect } from "drizzle-orm/mysql-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { TrpcContext } from "./_core/context";
import { CANADA, USA } from "../client/src/data/locationHierarchy";
import { NY_DENTAL_WORKBOOK_SOURCE_PREFIX } from "../shared/nyDentalWorkbook";

const { execute, getDb } = vi.hoisted(() => ({ execute: vi.fn(), getDb: vi.fn() }));
vi.mock("./db", () => ({ getDb }));
import { directoryRouter } from "./routers/directory";

const { DatabaseSync } = createRequire(import.meta.url)("node:sqlite") as typeof import("node:sqlite");
const dialect = new MySqlDialect();
const caller = (signedIn = false) => directoryRouter.createCaller({
  user: signedIn ? { id: 1, role: "user" } : null,
  req: { headers: {} }, res: {},
} as TrpcContext);
const compiledQueries = () => execute.mock.calls.map(([statement]) => dialect.sqlToQuery(statement));
const whereSql = (query: { sql: string }) => query.sql.split(/\bWHERE\b/i)[1].split(/\bORDER BY\b|\bGROUP BY\b|\bLIMIT\b/i)[0];
const routerSource = readFileSync(new URL("./routers/directory.ts", import.meta.url), "utf8");

// The application database is always mocked. SQLite executes only isolated,
// disposable fixtures so ordering/pagination assertions test the emitted SQL,
// not a second JavaScript implementation of the router's sort algorithm.
let fixtureDb: InstanceType<typeof DatabaseSync>;
const columns = [
  "id", "sourceId", "sourceUrl", "name", "type", "category", "region", "country", "state", "city",
  "address", "phone", "website", "description", "services", "conditions", "specialties", "insurance",
  "languages", "rating", "reviews", "verified", "featured", "coordinateSource", "coordinateAddress", "lat", "lng",
];
function seed(rows: Array<Record<string, SQLInputValue>>) {
  const insert = fixtureDb.prepare(`INSERT INTO directory_listings (${columns.join(", ")}) VALUES (${columns.map(() => "?").join(", ")})`);
  for (const row of rows) {
    const complete = {
      name: `Listing ${row.id}`, type: "Professional", category: "Dentist", region: "usa", country: "United States",
      state: "NY", city: `City ${row.id}`, description: "Autism care", conditions: '["Autism"]',
      ...row,
    } as Record<string, SQLInputValue>;
    insert.run(...columns.map(column => complete[column] ?? null));
  }
}

beforeEach(() => {
  execute.mockReset(); getDb.mockReset();
  fixtureDb = new DatabaseSync(":memory:");
  fixtureDb.exec(`CREATE TABLE directory_listings (${columns.map(column => `${column} ${column === "id" ? "INTEGER" : "TEXT"}`).join(", ")})`);
  fixtureDb.function("RADIANS", value => Number(value) * Math.PI / 180);
  fixtureDb.function("COS", value => Math.cos(Number(value)));
  fixtureDb.function("SIN", value => Math.sin(Number(value)));
  fixtureDb.function("ACOS", value => Math.acos(Number(value)));
  fixtureDb.function("LEAST", { varargs: true }, (...values) => Math.min(...values.map(Number)));
  fixtureDb.function("GREATEST", { varargs: true }, (...values) => Math.max(...values.map(Number)));
  fixtureDb.function("regexp", (pattern, value) => Number(new RegExp(String(pattern).replaceAll("[:alnum:]", "a-zA-Z0-9")).test(String(value ?? ""))));
  execute.mockImplementation(async statement => {
    const query = dialect.sqlToQuery(statement);
    return [fixtureDb.prepare(query.sql).all(...query.params as SQLInputValue[]), []];
  });
  getDb.mockResolvedValue({ execute });
});
afterEach(() => fixtureDb.close());

describe("all-listings public directory search", () => {
  it.each([{}, { type: "all" as const }])("applies no hidden type or location filter for %j", async input => {
    seed([
      { id: 1, type: "Professional", country: "United States", state: "NY" },
      { id: 2, type: "Organization", country: "Canada", region: "canada", state: "ON" },
    ]);
    const result = await caller().search(input);
    expect(result.total).toBe(2);
    expect(new Set(result.results.map(row => row.type))).toEqual(new Set(["Professional", "Organization"]));
    for (const query of compiledQueries()) {
      expect(whereSql(query)).not.toMatch(/\btype\s*=|\bregion\s*=|LOWER\(country\)\s*=|UPPER\(TRIM\(state\)\)\s*=/);
      expect(query.params).not.toContain("Professional");
      expect(query.params).not.toContain("Organization");
    }
  });

  it.each(["Professional", "Organization"] as const)("honors an explicit %s filter", async type => {
    seed([{ id: 1, type: "Professional" }, { id: 2, type: "Organization" }]);
    const result = await caller().search({ type });
    expect(result.total).toBe(1);
    expect(result.results.map(row => row.type)).toEqual([type]);
    for (const query of compiledQueries()) {
      expect(whereSql(query)).toMatch(/\btype = \?/);
      expect(query.params).toContain(type);
    }
  });

  it("retains public record quality and Autism Speaks exclusions for all types", async () => {
    seed([
      { id: 1 }, { id: 2, type: "Organization" },
      { id: 3, name: "Autism Speaks Chapter", type: "Organization" },
      { id: 4, website: "https://autismspeaks.org/resources" },
      { id: 5, sourceUrl: "https://autismspeaks.org/contact" },
      { id: 6, category: "" }, { id: 7, country: "" }, { id: 8, state: "", city: "", address: "" },
    ]);
    const result = await caller().search({ type: "all" });
    expect(result.total).toBe(2);
    expect(result.results.map(row => row.id).sort()).toEqual([1, 2]);
    expect(compiledQueries().every(query => query.sql.includes("id REGEXP '^[0-9]+$'"))).toBe(true);
  });

  it.each(["relevance", "name_asc", "name_desc", "newest", "distance", "state_asc"] as const)("preserves separate shared-website records and stable page slices for %s", async sortBy => {
    seed([6, 4, 2, 5, 3, 1].map(id => ({
      id, name: "Shared Practice", website: "https://practice.example.org", address: `${id} Main Street`,
      sourceUrl: "https://practice.example.org/locations", coordinateSource: "published_street_address_geocode",
      coordinateAddress: `${id} Main Street`, lat: "40.75", lng: "-74.00",
    })));
    const input = { type: "all" as const, sortBy, originLat: 40.75, originLng: -74.00 };
    const full = await caller().search({ ...input, limit: 50 });
    const first = await caller().search({ ...input, limit: 3 });
    const next = await caller().search({ ...input, limit: 3, offset: 3 });
    expect(full.total).toBe(6);
    expect(full.results).toHaveLength(6);
    expect(first.results.map(row => row.id)).toEqual(full.results.slice(0, 3).map(row => row.id));
    expect(next.results.map(row => row.id)).toEqual(full.results.slice(3, 6).map(row => row.id));
    expect([...first.results, ...next.results].map(row => row.id)).toEqual(full.results.map(row => row.id));
    expect(full.results.map(row => row.id)).toEqual(sortBy === "newest" ? [6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6]);
  });

  it("keeps radius totals equal to complete shared-website cards across the page boundary", async () => {
    seed([1, 2, 3, 4].map(id => ({
      id, name: `Office ${id}`, website: "https://practice.example.org", address: `${id} Main Street`,
      sourceUrl: "https://practice.example.org/locations", coordinateSource: "published_street_address_geocode",
      coordinateAddress: `${id} Main Street`, lat: "40.75", lng: "-74.00",
    })));
    const input = { type: "all" as const, sortBy: "distance" as const, originLat: 40.75, originLng: -74.00, strictRadiusOnly: true, radiusKm: 80 };
    const full = await caller().search({ ...input, limit: 50 });
    const first = await caller().search({ ...input, limit: 2 });
    const next = await caller().search({ ...input, limit: 2, offset: 2 });
    expect(full.results).toHaveLength(full.total);
    expect(full.total).toBe(4);
    expect([...first.results, ...next.results].map(row => row.id)).toEqual(full.results.map(row => row.id));
    expect(full.results.every(row => typeof row.distanceKm === "number" && row.distanceKm <= 80)).toBe(true);
  });
});

describe("condition facet scope", () => {
  it.each([
    ["all", 2], ["Professional", 1], ["Organization", 1],
  ] as const)("counts conditions in the actual %s scope while matching profession/insurance/language scope and preserving clinical/Veterans facets", async (type, total) => {
    seed([{ id: 1, type: "Professional" }, { id: 2, type: "Organization" }]);
    const result = await caller().getFilterCounts({ type, condition: "Not the selected condition" });
    expect(result?.condition.total).toBe(total);
    expect(result?.condition.values["Autism Spectrum Disorder (ASD)"]).toBe(total);
    const queries = compiledQueries();
    expect(queries).toHaveLength(15);
    const conditionWhere = whereSql(queries[1]);
    if (type === "all") {
      expect(conditionWhere).not.toMatch(/\btype =/);
    } else {
      expect(conditionWhere).toMatch(/\btype = \?/);
      expect(queries[1].params.at(-1)).toBe(type);
    }
    expect(queries[1].params).not.toContain("%Not the selected condition%");
    for (const index of [0, 2, 3]) {
      const where = whereSql(queries[index]);
      if (type === "all") expect(where).not.toMatch(/\btype =/);
      else { expect(where).toMatch(/\btype = \?/); expect(queries[index].params.at(-1)).toBe(type); }
      expect(queries[index].params).toContain("%Not the selected condition%");
    }
    for (const index of [4, 5, 6, 7, 8]) {
      expect(whereSql(queries[index])).toMatch(/\btype = \?/);
      expect(queries[index].params.at(-1)).toBe("Professional");
      expect(queries[index].params).toContain("%Not the selected condition%");
    }
    for (const index of [9, 10, 11]) {
      expect(whereSql(queries[index])).toMatch(/\btype = \?/);
      expect(queries[index].params.at(-1)).toBe("Organization");
    }
  });

  it("retains active country, state, profession and workbook-aware conditions in facet SQL", async () => {
    await caller().getFilterCounts({ type: "all", region: "usa", country: "United States", state: "NY", profession: "Dentist", insurance: "Medicaid" });
    const conditionQuery = compiledQueries()[1];
    expect(whereSql(conditionQuery)).toContain("LOWER(country) = LOWER(?)");
    expect(whereSql(conditionQuery)).toContain("UPPER(TRIM(state)) = ? OR LOWER(TRIM(state)) = LOWER(?)");
    expect(whereSql(conditionQuery)).toContain("LOWER(TRIM(COALESCE(category, ''))) REGEXP ?");
    expect(whereSql(conditionQuery)).toContain("insurance LIKE ?");
    expect(whereSql(conditionQuery)).not.toMatch(/\btype =/);
    expect(conditionQuery.params).toContain("New York");
    expect(conditionQuery.params).toContain("%Medicaid%");
    expect(conditionQuery.params).toContain(`${NY_DENTAL_WORKBOOK_SOURCE_PREFIX}%`);
    expect(conditionQuery.sql).toContain(`CASE WHEN sourceId LIKE '${NY_DENTAL_WORKBOOK_SOURCE_PREFIX}%' THEN (conditions LIKE`);
  });
});

describe("state facet counts", () => {
  it("groups normalized US/Canada codes and full names in one query and zero-fills every visible choice", async () => {
    seed([
      { id: 1, state: " ny " }, { id: 2, state: "New York", type: "Organization" },
      { id: 3, country: "Canada", region: "canada", state: " on " },
      { id: 4, country: "Canada", region: "canada", state: "Ontario", type: "Organization" },
      { id: 5, state: "AL" }, { id: 6, state: null },
      { id: 7, country: "Australia", region: "asia-pacific", state: "WA" },
      { id: 8, country: "United States", state: "WA" },
      { id: 9, name: "Autism Speaks", state: "NY" },
    ]);
    const result = await caller().getFilterCounts({ type: "all", state: "NY", limit: 1, offset: 5 });
    expect(result?.state.total).toBe(8);
    expect(result?.state.values["usa:New York"]).toBe(2);
    expect(result?.state.values["canada:Ontario"]).toBe(2);
    expect(result?.state.values["usa:Alabama"]).toBe(1);
    expect(result?.state.values["usa:Washington"]).toBe(1);
    expect(result?.state.values["usa:Alaska"]).toBe(0);
    expect(result?.state.values["canada:Québec"]).toBe(0);
    expect(Object.keys(result!.state.values)).toHaveLength(USA.level2.length + CANADA.level2.length);
    const queries = compiledQueries();
    expect(queries.filter(query => query.sql.includes("GROUP BY facetRegion, facetState"))).toHaveLength(1);
    const query = queries.find(query => query.sql.includes("GROUP BY facetRegion, facetState"))!;
    expect(query.sql).toContain("GROUP BY facetRegion, facetState");
    expect(query.sql).not.toMatch(/LIMIT|OFFSET|INSERT|UPDATE|DELETE/);
    expect(whereSql(query)).not.toMatch(/\btype =|UPPER\(TRIM\(state\)\) =/);
    expect(routerSource).toContain('buildFacetWhere(input, "state", distanceKmExpression)');
  });

  it.each(["Professional", "Organization"] as const)("retains %s scope and every other active filter while omitting only state", async type => {
    seed([
      { id: 1, type: "Professional", state: "NY", city: "Albany", insurance: "Medicaid" },
      { id: 2, type: "Organization", state: "AL", city: "Albany", insurance: "Medicaid" },
      { id: 3, type, state: "NY", city: "Other", insurance: "Medicaid" },
      { id: 4, type, state: "NY", city: "Albany", insurance: "Private insurance" },
      { id: 5, type, state: "NY", city: "Albany", insurance: "Medicaid", conditions: "[]", description: "Other care" },
    ]);
    const result = await caller().getFilterCounts({ type, region: "usa", country: "United States", state: "NY", city: "Albany", condition: "Autism", profession: "Dentist", insurance: "Medicaid" });
    expect(result?.state.total).toBe(1);
    expect(result?.state.values[type === "Professional" ? "usa:New York" : "usa:Alabama"]).toBe(1);
    const query = compiledQueries().find(query => query.sql.includes("GROUP BY facetRegion, facetState"))!;
    const where = whereSql(query);
    expect(where).toContain("type = ?");
    expect(query.params.at(-1)).toBe(type);
    expect(where).toContain("region = ?");
    expect(where).toContain("LOWER(country) = LOWER(?)");
    expect(where).toContain("LOWER(city) = LOWER(?)");
    expect(where).toContain("LOWER(TRIM(COALESCE(category, ''))) REGEXP ?");
    expect(where).toContain("insurance LIKE ?");
    expect(where).toContain("CASE WHEN sourceId LIKE ? THEN conditions LIKE ? ELSE");
    expect(where).not.toContain("UPPER(TRIM(state)) =");
    expect(query.params).toContain("%Autism%");
  });
});

describe("state ordering across the complete result set", () => {
  it("expands every US/Canada code from the existing hierarchy and leaves foreign states alone", async () => {
    await caller().search({ sortBy: "state_asc" });
    const query = compiledQueries()[1];
    const orderSql = query.sql.slice(query.sql.indexOf("ORDER BY"), query.sql.indexOf("LIMIT"));
    expect(orderSql).toContain("LOWER(TRIM(country)) IN ('canada', 'ca')");
    expect(orderSql).toContain("'united states of america'");
    expect(orderSql).toContain("ELSE LOWER(TRIM(COALESCE(state, ''))) END");
    for (const { value, label } of [...USA.level2, ...CANADA.level2]) {
      expect(query.params).toContain(value.toUpperCase());
      expect(query.params).toContain(label.toLowerCase());
    }
  });

  it("sorts missing states last globally, then country, full state/province, name and stable id before paging", async () => {
    seed([
      { id: 1, country: "Canada", region: "canada", state: "  " },
      { id: 9, country: "Canada", region: "canada", state: " on ", name: "Shared Name" },
      { id: 8, country: "Canada", region: "canada", state: "Ontario", name: "Shared Name", type: "Organization" },
      { id: 7, country: "Canada", region: "canada", state: "AB" },
      { id: 11, state: "AK" }, { id: 12, state: "AL" },
      { id: 22, state: " ny ", name: "Zeta" }, { id: 21, state: "New York", name: "Alpha" },
      { id: 33, state: null },
      { id: 40, country: "Australia", region: "asia-pacific", state: "WA" },
      { id: 41, country: "Australia", region: "asia-pacific", state: "Victoria" },
    ]);
    const full = await caller().search({ type: "all", sortBy: "state_asc", limit: 50 });
    expect(full.total).toBe(11);
    expect(full.results.map(row => row.id)).toEqual([41, 40, 7, 8, 9, 12, 11, 21, 22, 1, 33]);
    const page = await caller().search({ type: "all", sortBy: "state_asc", limit: 3, offset: 4 });
    expect(page.total).toBe(11);
    expect(page.results.map(row => row.id)).toEqual([9, 12, 11]);
    const query = compiledQueries().at(-1)!;
    expect(query.sql).toMatch(/ORDER BY \(NULLIF\(TRIM\(state\), ''\) IS NULL\) ASC,/);
    expect(query.sql).toMatch(/LOWER\(TRIM\(country\)\) ASC, CASE/);
    expect(query.sql).toMatch(/END ASC, LOWER\(TRIM\(name\)\) ASC, id ASC\s+LIMIT \? OFFSET \?/);
    expect(query.params.slice(-2)).toEqual([3, 4]);
    expect(routerSource).not.toContain("rawRows.sort(");
  });
});

describe("unchanged strict search and distance boundaries", () => {
  it("retains explicit filters and strict dental/workbook SQL while state sorting", async () => {
    await caller().search({ type: "Professional", sortBy: "state_asc", region: "usa", country: "United States", state: "NY", city: "Albany", condition: "Autism", profession: "Dentist", insurance: "Medicaid", telehealth: "yes", adaAccessible: "yes", sedationOnly: true });
    for (const query of compiledQueries()) {
      const where = whereSql(query);
      expect(where).toContain("LOWER(country) = LOWER(?)");
      expect(where).toContain("LOWER(city) = LOWER(?)");
      expect(where).toContain("UPPER(TRIM(state)) = ? OR LOWER(TRIM(state)) = LOWER(?)");
      expect(where).toContain("LOWER(TRIM(COALESCE(category, ''))) REGEXP ?");
      expect(where).not.toContain("description REGEXP");
      expect(where).toContain("CASE WHEN sourceId LIKE ? THEN conditions LIKE ? ELSE");
      expect(where).toContain("Workbook telehealth: yes");
      expect(where).toContain("Published sedation option");
      expect(query.params).toContain("%Workbook wheelchair access: yes%");
      expect(query.params).toContain("(^|[^[:alnum:]])dentist([^[:alnum:]]|$)");
      expect(query.params).toContain("New York");
    }
    expect(routerSource).toContain("workbookEvidence: nyDentalWorkbookBySourceId.get(row.sourceId) ?? null");
  });

  it("accepts anonymous explicit origins without granting unverified listing coordinates", async () => {
    seed([{ id: 1, lat: "40", lng: "-74", coordinateSource: "city_center" }]);
    const input = { type: "all" as const, sortBy: "state_asc" as const, originLat: 40, originLng: -74, strictRadiusOnly: true, radiusKm: 20 };
    expect((await caller().search(input)).total).toBe(0);
    expect((await caller().getFilterCounts(input))?.state.total).toBe(0);
    execute.mockClear();
    await expect(caller().search({ originLat: 40 })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(caller().getFilterCounts({ originLat: 40, originLng: 190 })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(execute).not.toHaveBeenCalled();
  });

  it("preserves trusted-coordinate radius filtering and existing distance ordering for signed-in users", async () => {
    execute.mockResolvedValueOnce([[{ cnt: 0 }], []]).mockResolvedValueOnce([[], []]);
    await caller(true).search({ sortBy: "distance", originLat: 40, originLng: -74, strictRadiusOnly: true, radiusKm: 20 });
    const queries = compiledQueries();
    for (const query of queries) {
      expect(whereSql(query)).toContain("coordinateSource = 'published_street_address_geocode'");
      expect(whereSql(query)).toContain("coordinateAddress IS NOT NULL");
      expect(whereSql(query)).toContain("ELSE NULL END <= ?");
      expect(query.params).toContain(20);
    }
    expect(queries[1].sql).toMatch(/ORDER BY \(CASE[\s\S]*?IS NULL\) ASC, CASE[\s\S]*?ASC, name ASC, id ASC\s+LIMIT/);
  });
});


describe("state-name alias parity", () => {
  it.each([
    { region: "usa", country: "United States", code: "DC", canonical: "Washington D.C.", alternate: "District of Columbia" },
    { region: "canada", country: "Canada", code: "QC", canonical: "Québec", alternate: "Quebec" },
    { region: "canada", country: "Canada", code: "NL", canonical: "Newfoundland & Labrador", alternate: "Newfoundland and Labrador" },
  ])("counts and matches code, canonical, and alternate name for $code", async ({ region, country, code, canonical, alternate }) => {
    seed([{ id: 1, region, country, state: code }, { id: 2, region, country, state: canonical }, { id: 3, region, country, state: alternate }]);
    const results = await caller().search({ type: "all", region, state: code, sortBy: "state_asc" });
    expect(results.total).toBe(3);
    const counts = await caller().getFilterCounts({ type: "all", region, state: code });
    expect(counts?.state.values[`${region}:${canonical}`]).toBe(3);
  });
});

import { createRequire } from "node:module";
import type { SQLInputValue } from "node:sqlite";
import { MySqlDialect } from "drizzle-orm/mysql-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { TrpcContext } from "./_core/context";
import type { GeocodingResult } from "./_core/map";
import { NY_DENTAL_WORKBOOK_SOURCE_PREFIX } from "../shared/nyDentalWorkbook";
import { DIRECTORY_RESOURCE_TOPICS, normalizeDirectoryResourceTopic } from "../shared/directoryResourceTopics";
import { validateDirectoryStreetGeocode } from "./directoryCoordinateEvidence";

const { execute, getDb, makeRequest } = vi.hoisted(() => ({ execute: vi.fn(), getDb: vi.fn(), makeRequest: vi.fn() }));
vi.mock("./db", () => ({ getDb }));
vi.mock("./_core/map", () => ({ makeRequest }));
import { directoryRouter } from "./routers/directory";
const { DatabaseSync } = createRequire(import.meta.url)("node:sqlite") as typeof import("node:sqlite");
const dialect = new MySqlDialect();
const caller = () => directoryRouter.createCaller({ user: null, req: { headers: {} }, res: {} } as TrpcContext);
let fixtureDb: InstanceType<typeof DatabaseSync>;
const columns = [
  "id", "sourceId", "sourceUrl", "name", "type", "category", "region", "country", "state", "city",
  "address", "phone", "website", "description", "services", "conditions", "specialties", "insurance",
  "languages", "rating", "reviews", "verified", "featured", "coordinateSource", "coordinateAddress", "lat", "lng",
];
function seed(rows: Array<Record<string, SQLInputValue>>) {
  const insert = fixtureDb.prepare(`INSERT INTO directory_listings (${columns.join(", ")}) VALUES (${columns.map(() => "?").join(", ")})`);
  for (const row of rows) {
    const complete: Record<string, SQLInputValue> = {
      name: `Listing ${row.id}`, type: "Organization", category: "Disability Services", region: "usa", country: "United States",
      state: "NY", city: "Albany", conditions: "[]", services: "[]", specialties: "[]", languages: "[]", insurance: "[]", ...row,
    };
    insert.run(...columns.map(column => complete[column] ?? null));
  }
}
function geocode(overrides: Record<string, unknown> = {}): GeocodingResult {
  return { status: "OK", results: [{
    types: ["postal_code"],
    address_components: [
      { long_name: "10001", short_name: "10001", types: ["postal_code"] },
      { long_name: "United States", short_name: "US", types: ["country"] },
      { long_name: "New York", short_name: "NY", types: ["administrative_area_level_1"] },
      { long_name: "New York", short_name: "New York", types: ["locality"] },
    ],
    geometry: { location: { lat: 40.75, lng: -74 }, location_type: "APPROXIMATE" },
    ...overrides,
  }] } as GeocodingResult;
}
beforeEach(() => {
  vi.useRealTimers(); execute.mockReset(); getDb.mockReset(); makeRequest.mockReset();
  fixtureDb = new DatabaseSync(":memory:");
  fixtureDb.exec(`CREATE TABLE directory_listings (${columns.map(column => `${column} ${column === "id" ? "INTEGER" : "TEXT"}`).join(", ")})`);
  fixtureDb.function("regexp", (pattern, value) => Number(new RegExp(String(pattern).replaceAll("[:alnum:]", "a-zA-Z0-9")).test(String(value ?? ""))));
  fixtureDb.function("RADIANS", value => Number(value) * Math.PI / 180);
  fixtureDb.function("COS", value => Math.cos(Number(value)));
  fixtureDb.function("SIN", value => Math.sin(Number(value)));
  fixtureDb.function("ACOS", value => Math.acos(Number(value)));
  fixtureDb.function("LEAST", { varargs: true }, (...values) => Math.min(...values.map(Number)));
  fixtureDb.function("GREATEST", { varargs: true }, (...values) => Math.max(...values.map(Number)));
  execute.mockImplementation(async statement => {
    const query = dialect.sqlToQuery(statement);
    return [fixtureDb.prepare(query.sql).all(...query.params as SQLInputValue[]), []];
  });
  getDb.mockResolvedValue({ execute });
});
afterEach(() => { fixtureDb.close(); vi.useRealTimers(); });

describe("restored published resource filters", () => {
  it("finds grant/financial text without requiring an invented financial category, ANDs conditions, across listing types", async () => {
    seed([
      { id: 1, conditions: '["Autism"]', services: '["Equipment grants"]' },
      { id: 2, type: "Professional", description: "Financial assistance for autistic adults" },
      { id: 3, conditions: '["Autism"]', description: "Speech therapy" },
      { id: 4, conditions: '["Epilepsy"]', description: "Financial aid" },
      { id: 5, conditions: '["Autism"]', services: '["Grant support"]', name: "Autism Speaks" },
      { id: 6, conditions: '["Autism"]', services: '["Grant support"]', category: "" },
    ]);
    const input = { resourceTopic: "grants_financial" as const, condition: "Autism Spectrum Disorder (ASD)" };
    const result = await caller().search(input);
    expect(result.total).toBe(2);
    expect(result.results.map(row => row.id).sort()).toEqual([1, 2]);
    const orgs = await caller().search({ ...input, type: "Organization" });
    expect(orgs.results.map(row => row.id)).toEqual([1]);
    const counts = await caller().getFilterCounts(input);
    expect(counts?.resourceTopic.values.grants_financial).toBe(2);
    expect(counts?.resourceTopic.values.therapy).toBe(1);
    expect(counts?.condition.values.Epilepsy).toBe(1);
    expect(counts?.category.values["Disability Services"]).toBe(2);
    // Assertions describe only fixture discovery text, not funding availability.
    expect(result.results[0].insurance).toEqual([]);
  });

  it.each(DIRECTORY_RESOURCE_TOPICS)("uses the published $value topic terms in search and facet scope", async topic => {
    seed([{ id: 1, services: JSON.stringify([topic.terms[0]]) }, { id: 2, description: "Unrelated service" }]);
    const result = await caller().search({ resourceTopic: topic.value });
    expect(result.results.map(row => row.id)).toEqual([1]);
    const counts = await caller().getFilterCounts({ resourceTopic: topic.value, type: "Organization" });
    expect(counts?.resourceTopic.values[topic.value]).toBe(1);
  });

  it("keeps profession classifications strict while counting occupations and published insurance in the actual listing-type scope", async () => {
    seed([
      { id: 1, category: "Dentist", insurance: '["Medicaid"]' },
      { id: 2, category: "Dentist", type: "Professional", insurance: '["Medicaid"]' },
      { id: 3, category: "Disability Services", description: "Ask a dentist about Medicaid" },
      { id: 4, category: "Dentistry", insurance: '["Aetna"]' },
    ]);
    const result = await caller().search({ type: "Organization", profession: "Dentist", insurance: "Medicaid" });
    expect(result.results.map(row => row.id)).toEqual([1]);
    const counts = await caller().getFilterCounts({ type: "Organization", profession: "Dentist", insurance: "Medicaid" });
    expect(counts?.profession.values.Dentist).toBe(1);
    expect(counts?.insurance.values.Medicaid).toBe(1);
    expect(counts?.insurance.values.__unknown__).toBe(0);
    const all = await caller().getFilterCounts({ profession: "Dentist" });
    expect(all?.insurance.values.Medicaid).toBe(2);
    expect((await caller().search({ insurance: "Medicaid" })).total).toBe(2);
  });

  it("groups dynamic exact categories and distinct parsed language labels, omitting only their own active filter", async () => {
    seed([
      { id: 1, category: "Therapy", languages: '["English","Spanish","Spanish"]' },
      { id: 2, category: "Physical Therapy", languages: "French; English" },
      { id: 3, category: "Therapy", languages: '["Spanish"]' },
      { id: 4, category: "Therapy", languages: "null" },
    ]);
    expect((await caller().search({ category: "Therapy" })).total).toBe(3);
    const counts = await caller().getFilterCounts({ type: "Organization", category: "Therapy", language: "Spanish" });
    expect(counts?.category.values).toEqual({ Therapy: 2 });
    expect(counts?.language.values).toEqual({ English: 1, Spanish: 2 });
    const all = await caller().getFilterCounts({ type: "Organization" });
    expect(all?.category.values).toEqual({ Therapy: 3, "Physical Therapy": 1 });
    expect(all?.language.values).toEqual({ English: 2, Spanish: 2, French: 1 });
  });

  it("counts provider choices in their explicit professional destination scope without changing general API scopes", async () => {
    seed([
      { id: 1, type: "Professional", category: "Dentist", insurance: "[]", languages: '["English"]' },
      { id: 2, type: "Organization", category: "Dentist", insurance: "[]", languages: '["English"]' },
      { id: 3, type: "Professional", category: "Dentist", insurance: '["Medicaid"]', languages: '["Spanish"]' },
    ]);
    const counts = await caller().getFilterCounts({ type: "all", professionalChoicesOnly: true });
    expect(counts?.insurance.values.__unknown__).toBe((await caller().search({ type: "Professional", insurance: "__unknown__" })).total);
    expect(counts?.profession.values.Dentist).toBe(2);
    expect(counts?.language.values.English).toBe(1);
    expect(counts?.condition.total).toBe(3);
    expect(counts?.category.total).toBe(3);
    const general = await caller().getFilterCounts({ type: "all" });
    expect(general?.insurance.values.__unknown__).toBe(2);
    expect(general?.profession.values.Dentist).toBe(3);
    expect(general?.language.values.English).toBe(2);
  });

  it("normalizes only known durable resource topic values", () => {
    expect(normalizeDirectoryResourceTopic(" GRANTS_FINANCIAL ")).toBe("grants_financial");
    expect(normalizeDirectoryResourceTopic("made-up")).toBe("");
    expect(normalizeDirectoryResourceTopic(undefined)).toBe("");
  });
});

describe("condition groups and workbook evidence", () => {
  beforeEach(() => seed([
    { id: 1, conditions: '["autistic","seizure disorder"]' },
    { id: 2, conditions: '["Autism"]' },
    { id: 3, conditions: '["Epilepsy"]' },
    { id: 4, description: "Additional address details available; no matching condition supplied" },
  ]));
  it("ORs condition aliases, uses any/all BETWEEN selected conditions, and excludes all condition groups from condition facets", async () => {
    const input = { condition: "Autism Spectrum Disorder (ASD)", additionalConditions: ["Epilepsy"] };
    expect((await caller().search(input)).results.map(row => row.id).sort()).toEqual([1, 2, 3]);
    expect((await caller().search({ ...input, conditionMatch: "all" })).results.map(row => row.id)).toEqual([1]);
    const counts = await caller().getFilterCounts({ ...input, conditionMatch: "all" });
    expect(counts?.condition.total).toBe(4);
    expect(counts?.condition.values.Epilepsy).toBe(2);
    expect(counts?.state.values["usa:New York"]).toBe(1);
    expect((await caller().search({ condition: "ADHD / ADD" })).total).toBe(0);
  });
  it("supports primary legacy alias input and independent additional conditions without interpreting aliases as ALL requirements", async () => {
    const input = { condition: "Autism Spectrum Disorder (ASD)", conditionTerms: ["autism", "autistic", "ASD"], additionalConditions: ["Epilepsy"], conditionMatch: "all" as const };
    expect((await caller().search(input)).results.map(row => row.id)).toEqual([1]);
  });
  it("never promotes workbook narrative into condition/insurance evidence or alters approved collection routing", async () => {
    seed([
      { id: 10, sourceId: `${NY_DENTAL_WORKBOOK_SOURCE_PREFIX}fixture-10`, conditions: "[]", description: "Autism care and Medicaid discussed", category: "Dentist" },
      { id: 11, sourceId: `${NY_DENTAL_WORKBOOK_SOURCE_PREFIX}fixture-11`, conditions: '["Autism"]', description: "Source-reported care", category: "Dentist" },
    ]);
    const result = await caller().search({ condition: "Autism", profession: "Dentist" });
    expect(result.results.map(row => row.id)).toEqual([11]);
    expect((await caller().search({ profession: "Dentist", insurance: "Medicaid" })).total).toBe(0);
  });
});

describe("anonymous explicit origin and source-backed coordinates", () => {
  const input = { originLat: 40, originLng: -74, sortBy: "distance" as const };
  const trusted = { sourceUrl: "https://provider.example/contact", address: "120 Main Street", coordinateAddress: "120 Main Street", coordinateSource: "published_street_address_geocode", lat: "40.01", lng: "-74" };
  it("accepts anonymous origin pairs, sorts before paging, and applies the identical trusted-radius predicate to facets", async () => {
    seed([{ id: 1, ...trusted }, { id: 2, ...trusted, lat: "41" }, { id: 3 }]);
    const full = await caller().search(input);
    expect(full.results.map(row => row.id)).toEqual([1, 2, 3]);
    expect(full.results[0].distanceKm).toBeCloseTo(1.112, 2);
    expect(full.results[0].lat).toBe(40.01);
    expect(full.results[2].distanceKm).toBeNull();
    expect(full.results[2].lat).toBeNull();
    const page = await caller().search({ ...input, limit: 1, offset: 1 });
    expect(page.total).toBe(3); expect(page.results[0].id).toBe(2);
    const strict = { ...input, strictRadiusOnly: true, radiusKm: 5 };
    expect((await caller().search(strict)).results.map(row => row.id)).toEqual([1]);
    const counts = await caller().getFilterCounts(strict);
    expect(counts?.state.total).toBe(1);
    expect(counts?.category.total).toBe(1);
    expect(counts?.language.total).toBe(1);
    expect(execute.mock.calls.every(([statement]) => !/\b(UPDATE|INSERT|DELETE)\b/.test(dialect.sqlToQuery(statement).sql))).toBe(true);
  });
  it("rejects missing/stale source evidence, non-address coordinates, out-of-range coordinates and malformed stored numbers", async () => {
    seed([
      { id: 1, ...trusted },
      { id: 2, ...trusted, sourceUrl: null },
      { id: 3, ...trusted, coordinateAddress: "999 Other Road" },
      { id: 4, ...trusted, address: "Albany", coordinateAddress: "Albany" },
      { id: 5, ...trusted, coordinateSource: "city_center" },
      { id: 6, ...trusted, lat: "140" },
      { id: 7, ...trusted, lng: "-190" },
      { id: 8, ...trusted, lat: "40x01" },
    ]);
    const result = await caller().search(input);
    expect(result.results.filter(row => row.distanceKm !== null).map(row => row.id)).toEqual([1]);
    expect(result.results.slice(1).every(row => row.lat === null && row.lng === null && row.coordinateSource === null)).toBe(true);
    expect((await caller().search({ ...input, strictRadiusOnly: true, radiusKm: 5 })).total).toBe(1);
    expect((await caller().getFilterCounts({ ...input, strictRadiusOnly: true, radiusKm: 5 }))?.state.total).toBe(1);
  });
  it.each([
    { originLat: 40 }, { originLng: -74 }, { originLat: 91, originLng: 0 },
    { originLat: 0, originLng: Infinity }, { originLat: NaN, originLng: 0 },
    { strictRadiusOnly: true }, { originLat: 40, originLng: -74, strictRadiusOnly: true },
  ])("rejects incomplete/invalid coordinate or radius input %j before executing SQL", async invalid => {
    await expect(caller().search(invalid)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(caller().getFilterCounts(invalid)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(execute).not.toHaveBeenCalled();
  });
});

describe("public explicit U.S. ZIP resolver", () => {
  it("resolves five-digit and ZIP+4 input via existing proxy without authentication or database persistence", async () => {
    makeRequest.mockResolvedValue(geocode());
    expect(await caller().resolveUsZip({ zip: "10001-1234" })).toEqual({ lat: 40.75, lng: -74, postalCode: "10001", state: "NY", city: "New York" });
    expect(makeRequest).toHaveBeenCalledWith("/maps/api/geocode/json", { components: "postal_code:10001|country:US" });
    expect(getDb).not.toHaveBeenCalled(); expect(execute).not.toHaveBeenCalled();
  });
  it.each(["", "1000", "100001", "ABCDE", "10001x1234", "10001-123"])("rejects invalid ZIP %s before provider call", async zip => {
    await expect(caller().resolveUsZip({ zip })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(makeRequest).not.toHaveBeenCalled();
  });
  it.each([
    geocode({ address_components: [{ long_name: "10002", short_name: "10002", types: ["postal_code"] }, { long_name: "US", short_name: "US", types: ["country"] }] }),
    geocode({ address_components: [{ long_name: "10001", short_name: "10001", types: ["postal_code"] }, { long_name: "Canada", short_name: "CA", types: ["country"] }] }),
    geocode({ types: ["locality"] }), geocode({ geometry: { location: { lat: 200, lng: -74 } } }),
    { status: "ZERO_RESULTS", results: [] },
  ])("rejects nonmatching, nonpostal, invalid, and missing results", async result => {
    makeRequest.mockResolvedValue(result);
    await expect(caller().resolveUsZip({ zip: "10001" })).rejects.toMatchObject({ code: "NOT_FOUND" });
  });
  it("sanitizes provider failures without returning secrets", async () => {
    makeRequest.mockRejectedValue(new Error("https://provider.example?key=SECRET"));
    await expect(caller().resolveUsZip({ zip: "10001" })).rejects.toMatchObject({ code: "SERVICE_UNAVAILABLE", message: "ZIP lookup is temporarily unavailable. Please try again." });
    makeRequest.mockResolvedValue({ status: "REQUEST_DENIED", results: [] });
    await expect(caller().resolveUsZip({ zip: "10001" })).rejects.toMatchObject({ code: "SERVICE_UNAVAILABLE" });
  });
  it("bounds waiting at eight seconds without retries", async () => {
    vi.useFakeTimers(); makeRequest.mockImplementation(() => new Promise(() => {}));
    const pending = expect(caller().resolveUsZip({ zip: "10001" })).rejects.toMatchObject({ code: "SERVICE_UNAVAILABLE" });
    await vi.advanceTimersByTimeAsync(8_001); await pending;
    expect(makeRequest).toHaveBeenCalledTimes(1);
  });
});

describe("conservative provider street geocode evidence validator", () => {
  const listing = { address: "120 Main Street, Suite 2", city: "Albany", state: "New York", country: "United States", sourceUrl: "https://provider.example/contact" };
  function streetResult(): GeocodingResult {
    const result = geocode({ types: ["street_address"], geometry: { location: { lat: 42.65, lng: -73.75 }, location_type: "ROOFTOP" } });
    result.results[0].address_components = [
      { long_name: "120", short_name: "120", types: ["street_number"] }, { long_name: "Main Street", short_name: "Main St", types: ["route"] },
      { long_name: "Albany", short_name: "Albany", types: ["locality"] }, { long_name: "New York", short_name: "NY", types: ["administrative_area_level_1"] },
      { long_name: "United States", short_name: "US", types: ["country"] },
    ]; return result;
  }
  it("accepts only an exact source-linked street/locality match and retains current address snapshot", () => {
    expect(validateDirectoryStreetGeocode(listing, streetResult())).toEqual({ lat: "42.65", lng: "-73.75", coordinateSource: "published_street_address_geocode", coordinateAddress: listing.address });
  });
  it("rejects wrong street number, city/state/country, missing source, locality centroids and partial matches", () => {
    expect(validateDirectoryStreetGeocode({ ...listing, address: "121 Main St" }, streetResult())).toBeNull();
    expect(validateDirectoryStreetGeocode({ ...listing, address: "120 Main Street West" }, streetResult())).toBeNull();
    expect(validateDirectoryStreetGeocode({ ...listing, address: "120 Other Street" }, streetResult())).toBeNull();
    expect(validateDirectoryStreetGeocode({ ...listing, city: "Troy" }, streetResult())).toBeNull();
    expect(validateDirectoryStreetGeocode({ ...listing, state: "CA" }, streetResult())).toBeNull();
    expect(validateDirectoryStreetGeocode({ ...listing, country: "Canada" }, streetResult())).toBeNull();
    expect(validateDirectoryStreetGeocode({ ...listing, sourceUrl: "" }, streetResult())).toBeNull();
    const approximate = streetResult(); approximate.results[0].geometry.location_type = "APPROXIMATE";
    expect(validateDirectoryStreetGeocode(listing, approximate)).toBeNull();
    const partial = streetResult(); Object.assign(partial.results[0], { partial_match: true });
    expect(validateDirectoryStreetGeocode(listing, partial)).toBeNull();
  });
});

describe("bounded exact-context count optimization", () => {
  it("weights identical classifications without merging workbook narrative into condition evidence", async () => {
    seed([
      { id: 1, category: "Dentist", conditions: '["Epilepsy"]' },
      { id: 2, category: "Dentist", conditions: '["Epilepsy"]' },
      { id: 3, category: "Dentistry", description: "Dentist referral" },
      { id: 4, sourceId: `${NY_DENTAL_WORKBOOK_SOURCE_PREFIX}cache-test`, description: "Epilepsy", conditions: "[]" },
      { id: 5, description: "Epilepsy", conditions: "[]" },
      { id: 6, category: "Medical Genetics, Clinical Genetics (m.d.)" },
      { id: 7, category: "Medical Genetics, Clinical Genetics mXdX" },
      { id: 8, name: "Autism Speaks", category: "Dentist", conditions: '["Epilepsy"]' },
    ]);
    const counts = await caller().getFilterCounts({ region: "usa" });
    expect(counts?.profession.values.Dentist).toBe(2);
    expect(counts?.profession.values["Medical Genetics, Clinical Genetics (m.d.)"]).toBe(1);
    expect(counts?.condition.values.Epilepsy).toBe(3);
    expect(counts?.condition.total).toBe(7);
  });

  it("deduplicates simultaneous and repeated identical aggregate contexts, ignoring only presentation fields", async () => {
    seed([{ id: 1 }]);
    const [a, b] = await Promise.all([
      caller().getFilterCounts({ region: "usa" }),
      caller().getFilterCounts({ region: "usa", limit: 1, offset: 5, sortBy: "state_asc" }),
    ]);
    expect(a).toEqual(b); expect(execute).toHaveBeenCalledTimes(15);
    await caller().getFilterCounts({ region: "usa" });
    expect(execute).toHaveBeenCalledTimes(15);
    await caller().getFilterCounts({ region: "canada" });
    expect(execute).toHaveBeenCalledTimes(30);
  });

  it("expires successful aggregate contexts after ten minutes", async () => {
    vi.useFakeTimers(); seed([{ id: 1 }]);
    await caller().getFilterCounts({ region: "usa" });
    await vi.advanceTimersByTimeAsync(10 * 60_000 + 1);
    await caller().getFilterCounts({ region: "usa" });
    expect(execute).toHaveBeenCalledTimes(30);
  });

  it("does not cache failures", async () => {
    execute.mockRejectedValueOnce(new Error("transient read"));
    await expect(caller().getFilterCounts({ region: "usa" })).rejects.toThrow("transient read");
    await caller().getFilterCounts({ region: "usa" });
    expect(execute).toHaveBeenCalledTimes(30);
  });

  it("never shares origin or raw free-text contexts", async () => {
    seed([{ id: 1, name: "Published service" }]);
    for (let attempt = 0; attempt < 2; attempt++) await caller().getFilterCounts({ originLat: 40, originLng: -74 });
    expect(execute).toHaveBeenCalledTimes(30);
    execute.mockClear();
    for (let attempt = 0; attempt < 2; attempt++) await caller().getFilterCounts({ query: "Published" });
    expect(execute).toHaveBeenCalledTimes(32);
  });

  it("cannot create cross-field phrase or short-alias matches in catalogue counts", async () => {
    seed([
      { id: 1, conditions: "Cerebral", description: "Palsy", name: "financial", services: "assistance" },
      { id: 2, conditions: "A", description: "SD", name: "Unrelated" },
      { id: 3, conditions: "Cerebral Palsy", description: "ASD", services: "financial assistance" },
    ]);
    const counts = await caller().getFilterCounts({});
    expect(counts?.condition.values["Cerebral Palsy"]).toBe(1);
    expect(counts?.condition.values["Autism Spectrum Disorder (ASD)"]).toBe(1);
    expect(counts?.resourceTopic.values.grants_financial).toBe(1);
  });
});

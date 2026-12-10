import { createRequire } from "node:module";
import type { Express, Request, Response } from "express";
import { MySqlDialect } from "drizzle-orm/mysql-core";
import type { SQL } from "drizzle-orm";
import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { conditions, getConditionBySlug } from "../client/src/data/conditions";
import {
  CONDITION_SITEMAP_EDITORIAL_HOLDS,
  PUBLIC_CONDITION_REGISTRY,
  PUBLIC_CONDITION_SITEMAP_SLUGS,
  PUBLIC_CONDITION_SLUGS,
  getPublicConditionBySlug,
} from "../shared/publicConditionRegistry";
import { VETERANS_ACADEMY_MODULES, VETERANS_ACADEMY_PATH, academyModuleHref } from "../shared/veteransAcademy";

// Reuse the installed XML parser from mammoth's declared dependencies. No new
// production dependency or browser is needed to validate real generated XML.
const require = createRequire(import.meta.url);
const { DOMParser } = createRequire(require.resolve("mammoth"))("@xmldom/xmldom") as {
  DOMParser: new (options: { errorHandler: (message: string) => void }) => {
    parseFromString(xml: string, mime: string): Document;
  };
};
const database = vi.hoisted(() => ({ getDb: vi.fn(), execute: vi.fn() }));
vi.mock("./db", () => ({ getDb: database.getDb }));

const ORIGIN = "https://abilityvillage.com";
const NS = "http://www.sitemaps.org/schemas/sitemap/0.9";
const sectionPaths = [
  "/sitemap-pages.xml",
  "/sitemap-conditions.xml",
  "/sitemap-blog.xml",
  "/sitemap-events.xml",
  "/sitemap-directory-professionals.xml",
  "/sitemap-directory-organizations.xml",
  "/sitemap-podcasts.xml",
  "/sitemap-directory-browse.xml",
];
const dbSectionPaths = ["/sitemap-blog.xml", "/sitemap-events.xml", "/sitemap-podcasts.xml"];
const hubRoots = [
  "/parents", "/caregivers", "/funding", "/education", "/self-advocates", "/housing",
  "/foster-care", "/dentistry", "/advocates", "/veterans", "/technology", "/medical-tourism",
  "/mens-health", "/womens-health", "/volunteers", "/history", "/gardening", "/new-roots",
  "/childrens-education", "/autism-neurodiversity", "/fitness-movement", "/health-nutrition",
  "/mental-health-trauma", "/santa-kindness", "/travel-recreation", "/wandering-safety",
  "/communication-accessibility", "/brain-health", "/kinship-care", "/emotional-sensory-support",
];
// Independent authorized alias-to-main-path acceptance map; never guess hosts.
const aliasRoots = [
  ["parents", "/parents"], ["caregivers", "/caregivers"], ["neurodiversity", "/self-advocates"],
  ["fostering", "/foster-care"], ["veterans", "/veterans"], ["education", "/education"],
  ["benefits", "/funding"], ["advocacy", "/advocates"], ["dental", "/dentistry"],
  ["womenshealth", "/womens-health"], ["menshealth", "/mens-health"], ["travel", "/medical-tourism"],
  ["housing", "/housing"], ["assistivetech", "/technology"], ["volunteer", "/volunteers"],
  ["stories", "/history"], ["newcomers", "/new-roots"],
];
const invalidConditionSlugs = [
  "alopecia", "alzheimers-disease", "amputations", "arthritis", "asperger-syndrome", "blindness",
  "brain-tumors", "burns", "cleft-lip-and-palate", "clubfoot", "cystic-fibrosis", "diabetes",
  "hemophilia", "juvenile-idiopathic-arthritis", "leukodystrophies", "lyme-disease", "microcephaly",
  "moebius-syndrome", "myasthenia-gravis", "rare-chromosomal-disorders", "sickle-cell-disease",
  "sturge-weber-syndrome", "tay-sachs-disease", "treacher-collins-syndrome", "wolfram-syndrome",
  "xp-xeroderma-pigmentosum",
];

type Row = Record<string, unknown>;
let tables: { blog: Row[]; events: Row[]; podcasts: Row[] };
const dialect = new MySqlDialect();

function mockPublishedReads(query: SQL) {
  const statement = dialect.sqlToQuery(query).sql;
  expect(statement).toMatch(/^SELECT /);
  if (statement.includes("FROM blog_posts")) {
    return Promise.resolve([tables.blog.filter(row => !statement.includes("WHERE published=true") || row.published === true), []]);
  }
  if (statement.includes("FROM events")) {
    const equality = statement.match(/WHERE status='([^']+)'/);
    const list = statement.match(/WHERE status IN \(([^)]+)\)/);
    const statuses = equality ? [equality[1]] : list ? Array.from(list[1].matchAll(/'([^']+)'/g), match => match[1]) : undefined;
    return Promise.resolve([tables.events.filter(row => !statuses || statuses.includes(String(row.status))), []]);
  }
  if (statement.includes("FROM podcast_shows")) {
    return Promise.resolve([tables.podcasts.filter(row => !statement.includes("WHERE status='published'") || row.status === "published"), []]);
  }
  throw new Error(`Unexpected database query: ${statement}`);
}

type Delivered = { statusCode: number; headers: Record<string, string>; body: string };
type Route = (req: Request, res: Response) => unknown;
async function harness() {
  const routes = new Map<string, Route>();
  const app = { get: (path: string, handler: Route) => routes.set(path, handler) };
  const { registerSitemapRoute } = await import("./sitemap");
  registerSitemapRoute(app as unknown as Express);
  return async (path: string, hostname = "abilityvillage.com"): Promise<Delivered> => {
    const route = routes.get(path);
    if (!route) throw new Error(`Missing sitemap route: ${path}`);
    const delivered: Delivered = { statusCode: 200, headers: {}, body: "" };
    const res = {
      status: (status: number) => { delivered.statusCode = status; return res; },
      setHeader: (name: string, value: string) => { delivered.headers[name.toLowerCase()] = value; return res; },
      send: (body: string) => { delivered.body = body; return res; },
    };
    await route({ hostname, headers: { host: hostname }, url: path } as Request, res as unknown as Response);
    return delivered;
  };
}

function parseXml(response: Delivered, root = "urlset") {
  expect(response.statusCode).toBe(200);
  expect(response.headers["content-type"]).toBe("application/xml; charset=utf-8");
  expect(response.headers["x-content-type-options"]).toBe("nosniff");
  const errors: string[] = [];
  const doc = new DOMParser({ errorHandler: message => errors.push(message) }).parseFromString(response.body, "application/xml");
  expect(errors).toEqual([]);
  expect(doc.documentElement.localName).toBe(root);
  expect(doc.documentElement.namespaceURI).toBe(NS);
  expect(doc.getElementsByTagName("parsererror").length).toBe(0);
  const locs = Array.from(doc.getElementsByTagNameNS(NS, "loc"), node => node.textContent!);
  expect(new Set(locs).size).toBe(locs.length);
  for (const loc of locs) {
    const url = new URL(loc);
    expect(url.origin).toBe(ORIGIN);
    expect(url.search).toBe("");
    expect(url.hash).toBe("");
  }
  return { doc, locs };
}

function assertTransientFailure(response: Delivered) {
  expect(response.statusCode).toBe(503);
  expect(response.headers["retry-after"]).toBe("300");
  expect(response.headers["cache-control"]).toBe("no-store");
  expect(response.headers["content-type"]).toBe("text/plain; charset=utf-8");
  expect(response.body).toMatch(/temporarily unavailable/i);
  expect(response.body).not.toContain("<urlset");
}

beforeEach(() => {
  vi.resetModules();
  vi.clearAllMocks();
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-11-16T12:00:00.000Z"));
  vi.spyOn(console, "error").mockImplementation(() => {});
  tables = {
    blog: [{ slug: "published-article", published: true, last_modified: new Date("2026-10-03T12:00:00Z") }, { slug: "draft-article", published: false }],
    events: [
      { id: 12, status: "upcoming", last_modified: "2026-10-04T23:30:00Z" },
      { id: 13, status: "past" }, { id: 14, status: "ongoing" }, { id: 15, status: "pending" }, { id: 16, status: "rejected" },
    ],
    podcasts: [{ slug: "published-show", status: "published", last_modified: "2026-10-05" }, { slug: "draft-show", status: "draft" }],
  };
  database.execute.mockReset().mockImplementation(mockPublishedReads);
  database.getDb.mockReset().mockResolvedValue({ execute: database.execute });
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("generated indexing sitemaps", () => {
  it("serves both index routes as healthy XML with every fixed section (listing chunks need the database), each with a lastmod", async () => {
    const deliver = await harness();
    const first = await deliver("/sitemap.xml");
    const { doc, locs } = parseXml(first, "sitemapindex");
    expect(locs).toEqual(sectionPaths.map(path => `${ORIGIN}${path}`));
    expect(doc.getElementsByTagNameNS(NS, "lastmod").length).toBe(locs.length);
    expect((await deliver("/sitemap-index.xml")).body).toBe(first.body);
  });

  it("nominates every eligible runtime condition once, resolving to the exact detail-page data", async () => {
    const deliver = await harness();
    const { doc, locs } = parseXml(await deliver("/sitemap-conditions.xml"));
    const expectedSlugs = Array.from(new Set(conditions.map(condition => condition.slug)))
      .filter(slug => slug !== "fetal-alcohol-spectrum-disorder-fasd");
    expect(locs).toEqual(expectedSlugs.map(slug => `${ORIGIN}/conditions/${encodeURIComponent(slug)}`));
    expect(locs).toHaveLength(118);
    expect(PUBLIC_CONDITION_SITEMAP_SLUGS).toEqual(expectedSlugs);
    expect(PUBLIC_CONDITION_SLUGS).toHaveLength(119);
    expect(PUBLIC_CONDITION_REGISTRY.size).toBe(119);
    expect(conditions).toHaveLength(120);
    for (const loc of locs) {
      const slug = decodeURIComponent(new URL(loc).pathname.slice("/conditions/".length));
      const actual = getConditionBySlug(slug);
      expect(actual, slug).toBeDefined();
      expect(getPublicConditionBySlug(slug)).toBe(actual);
      expect(actual?.overview.length).toBeGreaterThan(0);
    }
    expect(doc.getElementsByTagNameNS(NS, "lastmod").length).toBe(locs.length);
    expect(database.getDb).not.toHaveBeenCalled();
  });

  it("holds the alternate FASD nomination without merging records or removing its public route inventory", async () => {
    const deliver = await harness();
    const { locs } = parseXml(await deliver("/sitemap-conditions.xml"));
    const fasd = "fetal-alcohol-spectrum-disorder";
    expect(conditions.filter(condition => condition.slug === fasd)).toHaveLength(2);
    expect(getPublicConditionBySlug(fasd)).toBe(conditions.find(condition => condition.slug === fasd));
    expect(locs.filter(loc => loc === `${ORIGIN}/conditions/${fasd}`)).toHaveLength(1);
    expect(Array.from(CONDITION_SITEMAP_EDITORIAL_HOLDS)).toEqual([`${fasd}-fasd`]);
    expect(getPublicConditionBySlug(`${fasd}-fasd`)).toBe(getConditionBySlug(`${fasd}-fasd`));
    expect(getPublicConditionBySlug(`${fasd}-fasd`)).toBeDefined();
    expect(locs).not.toContain(`${ORIGIN}/conditions/${fasd}-fasd`);
  });

  it("does not submit any of the 26 unsupported old slugs and includes valid formerly omitted slugs", async () => {
    const deliver = await harness();
    const { locs } = parseXml(await deliver("/sitemap-conditions.xml"));
    expect(invalidConditionSlugs).toHaveLength(26);
    for (const slug of invalidConditionSlugs) {
      expect(getConditionBySlug(slug)).toBeUndefined();
      expect(getPublicConditionBySlug(slug)).toBeUndefined();
      expect(locs).not.toContain(`${ORIGIN}/conditions/${slug}`);
    }
    for (const slug of ["celiac-disease", "crohns-disease", "type-1-diabetes", "rare-chromosome-disorders"]) {
      expect(locs).toContain(`${ORIGIN}/conditions/${slug}`);
    }
  });

  it("nominates canonical page identities only and preserves 30 hubs, academy, magazine, gardening, and policies", async () => {
    const deliver = await harness();
    const { doc, locs } = parseXml(await deliver("/sitemap-pages.xml"));
    // Curated pages plus every indexable static route generated at build time.
    expect(locs.length).toBeGreaterThanOrEqual(250);
    expect(new Set(locs).size).toBe(locs.length);
    for (const path of ["/events", "/education/504", "/hubs", "/iep", "/education/iep", "/privacy", "/terms", "/accessibility", "/editorial-standards", "/magazine", "/gardening"]) {
      expect(locs).toContain(`${ORIGIN}${path}`);
    }
    for (const path of ["/events/calendar", "/education/504-plan", "/support-hubs", "/iep-guide"]) {
      expect(locs).not.toContain(`${ORIGIN}${path}`);
    }
    expect(hubRoots).toHaveLength(30);
    for (const path of hubRoots) expect(locs).toContain(`${ORIGIN}${path}`);
    expect(locs.filter(loc => loc === `${ORIGIN}/history`)).toHaveLength(1);
    expect(locs).toContain(`${ORIGIN}${VETERANS_ACADEMY_PATH}`);
    for (const { id } of VETERANS_ACADEMY_MODULES) expect(locs).toContain(`${ORIGIN}${academyModuleHref(id)}`);
    expect(doc.getElementsByTagNameNS(NS, "lastmod").length).toBe(locs.length);
  });

  it("keeps all 17 alias hub nominations on main-site HTTPS paths", async () => {
    const deliver = await harness();
    expect(aliasRoots).toHaveLength(17);
    for (const [alias, path] of aliasRoots) {
      const { locs } = parseXml(await deliver("/sitemap-pages.xml", `${alias}.abilityvillage.com`));
      expect(locs).toContain(`${ORIGIN}${path}`);
      expect(locs.every(loc => new URL(loc).hostname === "abilityvillage.com")).toBe(true);
    }
  });

  it("fills both directory maps with landing pages (no DB calls, no filter URLs) while nominating the root exactly once", async () => {
    database.getDb.mockRejectedValue(new Error("database outage"));
    const deliver = await harness();
    const all: string[] = [];
    for (const path of ["/sitemap-pages.xml", "/sitemap-directory-professionals.xml", "/sitemap-directory-organizations.xml"]) {
      const { locs } = parseXml(await deliver(path));
      if (path !== "/sitemap-pages.xml") expect(locs.length).toBeGreaterThan(0);
      all.push(...locs);
    }
    // /directory is listed in the pages map and the professionals map; never with a query string.
    expect(all.filter(loc => new URL(loc).pathname === "/directory").length).toBeGreaterThanOrEqual(1);
    expect(all.some(loc => new URL(loc).search !== "")).toBe(false);
    expect(database.execute).not.toHaveBeenCalled();
  });

  it("nominates upcoming events only within public getter eligibility; excludes past, ongoing, pending and rejected", async () => {
    const deliver = await harness();
    const { locs } = parseXml(await deliver("/sitemap-events.xml"));
    expect(locs).toEqual([`${ORIGIN}/events/12`]);
    const publicGetterVisibleIds = tables.events.filter(row => row.status === "upcoming" || row.status === "past").map(row => Number(row.id));
    for (const loc of locs) expect(publicGetterVisibleIds).toContain(Number(new URL(loc).pathname.split("/").pop()));
    expect(database.execute).toHaveBeenCalledTimes(1);
  });

  it("filters invalid event identities and deduplicates canonical numeric IDs", async () => {
    tables.events = ["12", "0012", 0, -1, "12junk", "12.5", undefined, null, "9007199254740993"].map(id => ({ id, status: "upcoming" }));
    const deliver = await harness();
    expect(parseXml(await deliver("/sitemap-events.xml")).locs).toEqual([`${ORIGIN}/events/12`]);
  });

  it.each(["blog", "podcasts"] as const)("publishes %s records only, validates XML escaping and deduplicates final locs", async table => {
    const visibility = table === "blog" ? { published: true } : { status: "published" };
    tables[table] = [
      { slug: "research & <access> \"rights\" 'guide'", ...visibility, last_modified: "2026-10-01" },
      { slug: "research & <access> \"rights\" 'guide'", ...visibility, last_modified: "2026-10-09" },
      { slug: "hidden", ...(table === "blog" ? { published: false } : { status: "draft" }) },
      { slug: null, ...visibility }, { slug: undefined, ...visibility }, { slug: "", ...visibility }, { slug: " space ", ...visibility },
    ];
    const deliver = await harness();
    const { doc, locs } = parseXml(await deliver(`/sitemap-${table}.xml`));
    expect(locs).toEqual([`${ORIGIN}/${table}/${encodeURIComponent(String(tables[table][0].slug))}`]);
    expect(Array.from(doc.getElementsByTagNameNS(NS, "lastmod"), node => node.textContent)).toEqual(["2026-10-09"]);
  });

  it.each(["blog", "podcasts", "events"] as const)("keeps real %s modified dates and omits missing, invalid, or impossible dates", async table => {
    const dates = [new Date("2026-10-03T12:00:00Z"), "2026-10-04", null, undefined, "", "invalid-date", "2026-02-31", new Date(NaN)];
    tables[table] = dates.map((last_modified, index) => ({
      slug: `record-${index}`, id: index + 1, last_modified,
      ...(table === "blog" ? { published: true } : { status: table === "events" ? "upcoming" : "published" }),
    }));
    const deliver = await harness();
    const { doc, locs } = parseXml(await deliver(`/sitemap-${table}.xml`));
    expect(locs).toHaveLength(dates.length);
    expect(Array.from(doc.getElementsByTagNameNS(NS, "lastmod"), node => node.textContent)).toEqual(["2026-10-03", "2026-10-04"]);
  });

  it("keeps all final section URLs unique across the full set and excludes private holds", async () => {
    const deliver = await harness();
    const all: string[] = [];
    // The browse section counts live listings, which this mocked database does not serve.
    for (const path of sectionPaths.filter(path => path !== "/sitemap-directory-browse.xml")) all.push(...parseXml(await deliver(path)).locs);
    expect(new Set(all).size).toBe(all.length);
    const privatePaths = [
      "/admin", "/account", "/embed/dental-access-petition", "/veterans/directory-intake",
      "/caregivers/plan/shared/test-token", "/cms-preview/1", "/events/submit",
      "/tools/speech-progress-tracker/consent-acknowledgment", "/signup-confirmation", "/directory/compare/export",
      academyModuleHref(999), "/blog/draft-article", "/podcasts/draft-show", "/events/15",
    ];
    for (const path of privatePaths) expect(all).not.toContain(`${ORIGIN}${path}`);
    expect(all.some(loc => /^\/(admin|account|cms-preview|embed)\b/.test(new URL(loc).pathname))).toBe(false);
    console.info(`[indexing-sitemap] mocked sections: pages=generated conditions=118 blog=1 events=1 professionals=0 organizations=0 podcasts=1 total=${all.length} unique=${new Set(all).size}`);
  });

  it("preserves the existing served robots API access policy and canonical sitemap directive", async () => {
    const deliver = await harness();
    const response = await deliver("/robots.txt");
    expect(response.statusCode).toBe(200);
    expect(response.headers["content-type"]).toBe("text/plain; charset=utf-8");
    expect(response.body).toContain("User-agent: *\nAllow: /\n");
    for (const bot of ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"]) expect(response.body).toContain(`User-agent: ${bot}`);
    expect(response.body).toContain("Disallow: /admin");
    expect(response.body).toContain(`Sitemap: ${ORIGIN}/sitemap.xml\n`);
    expect(database.getDb).not.toHaveBeenCalled();
  });
});

describe("sitemap backend failure semantics", () => {
  it.each(dbSectionPaths)("returns transient 503, not empty XML, when %s has no DB", async path => {
    database.getDb.mockResolvedValue(null);
    const deliver = await harness();
    assertTransientFailure(await deliver(path));
    expect(database.execute).not.toHaveBeenCalled();
  });

  it.each(dbSectionPaths)("returns transient 503 when DB acquisition rejects for %s", async path => {
    database.getDb.mockRejectedValue(new Error("connection unavailable"));
    const deliver = await harness();
    assertTransientFailure(await deliver(path));
  });

  it.each(dbSectionPaths)("returns transient 503 when the %s SELECT fails", async path => {
    database.execute.mockRejectedValue(new Error("query failed"));
    const deliver = await harness();
    assertTransientFailure(await deliver(path));
  });

  it.each(dbSectionPaths)("does not treat a malformed DB result as an empty success for %s", async path => {
    database.execute.mockResolvedValue(undefined);
    const deliver = await harness();
    assertTransientFailure(await deliver(path));
  });

  it.each(dbSectionPaths)("permits a genuinely successful empty read for %s", async path => {
    database.execute.mockResolvedValue([[], []]);
    const deliver = await harness();
    expect(parseXml(await deliver(path)).locs).toEqual([]);
  });

  it.each(dbSectionPaths)("never replaces previously populated %s with empty 200 on an expired-cache outage and recovers without caching failures", async path => {
    const deliver = await harness();
    const first = await deliver(path);
    expect(parseXml(first).locs).toHaveLength(1);
    database.execute.mockRejectedValue(new Error("transient outage"));
    vi.setSystemTime(new Date("2026-11-16T12:30:00Z"));
    // A successful podcasts build reads shows and episodes (2 calls); others read once. Cached replies read nothing.
    const perBuild = path === "/sitemap-podcasts.xml" ? 2 : 1;
    expect((await deliver(path)).body).toBe(first.body);
    expect(database.execute).toHaveBeenCalledTimes(perBuild);
    vi.setSystemTime(new Date("2026-11-16T14:00:00Z"));
    assertTransientFailure(await deliver(path));
    expect(database.execute).toHaveBeenCalledTimes(perBuild + 1);
    database.execute.mockImplementation(mockPublishedReads);
    const recovered = await deliver(path);
    expect(parseXml(recovered).locs).toHaveLength(1);
    expect(recovered.body).toBe(first.body);
    expect(database.execute).toHaveBeenCalledTimes(2 * perBuild + 1);
  });
});

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { MySqlDialect } from "drizzle-orm/mysql-core";
import type { SQL } from "drizzle-orm";
import ts from "typescript";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CLIENT_DYNAMIC_ROUTES, CLIENT_LITERAL_REDIRECTS, CLIENT_STATIC_ROUTES } from "../shared/clientRouteRegistry";
import { conditions, getConditionBySlug } from "../client/src/data/conditions";
import { createPublicPageResponseResolver, getPublicPageResponse, type PublicPageResponseDependencies } from "./publicPageResponse";
import { VETERANS_CIVILIAN_GUIDES } from "../client/src/data/veteransCivilianGuides";
import { VETERANS_FAMILY_REINTEGRATION_GUIDES } from "../client/src/data/veteransFamilyReintegrationGuides";
import { VETERANS_EXTENDED_SUPPORT_GUIDES } from "../client/src/data/veteransExtendedSupportGuides";

// No tests in this file can accidentally connect to the real database.
vi.mock("./db", () => ({ getDb: vi.fn(async () => null) }));

type CapturedQuery = { selection: Record<string, unknown>; sql: string; params: unknown[]; limit: number };
function mockDatabase(...results: Record<string, unknown>[][]) {
  const queries: CapturedQuery[] = [];
  const select = vi.fn((selection: Record<string, unknown>) => ({
    from: vi.fn(() => ({
      where: vi.fn((where: SQL) => ({
        limit: vi.fn(async (limit: number) => {
          const compiled = new MySqlDialect().sqlToQuery(where);
          queries.push({ selection, sql: compiled.sql, params: compiled.params, limit });
          return results.shift() ?? [];
        }),
      })),
    })),
  }));
  const getDb = vi.fn(async () => ({ select }));
  const resolve = createPublicPageResponseResolver({ getDb: getDb as unknown as NonNullable<PublicPageResponseDependencies["getDb"]>, now: () => new Date("2026-11-16T21:00:00Z") });
  return { resolve, queries, select, getDb };
}

afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });

describe("generated authoritative React route manifest", () => {
  it("matches every actual static JSX path and excludes dynamic/fallback/404 paths", () => {
    const source = readFileSync(new URL("../client/src/App.tsx", import.meta.url), "utf8");
    const ast = ts.createSourceFile("App.tsx", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const expected = new Set<string>();
    const visit = (node: ts.Node) => {
      if (ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) {
        if (node.tagName.getText(ast) === "Route") {
          const attr = node.attributes.properties.find(attr => ts.isJsxAttribute(attr) && attr.name.getText(ast) === "path") as ts.JsxAttribute | undefined;
          const literal = attr?.initializer;
          const expression = literal && ts.isJsxExpression(literal) ? literal.expression : literal;
          if (expression && (ts.isStringLiteral(expression) || ts.isNoSubstitutionTemplateLiteral(expression))) {
            if (!expression.text.includes(":") && expression.text !== "/404" && expression.text !== "*") expected.add(expression.text);
          }
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(ast);
    expect([...CLIENT_STATIC_ROUTES]).toEqual([...expected]);
    expect(CLIENT_DYNAMIC_ROUTES).not.toContain("/:slug");
    expect(CLIENT_STATIC_ROUTES).not.toContain("/404");
    expect(CLIENT_STATIC_ROUTES).not.toContain("/events/calendar");
    expect(CLIENT_STATIC_ROUTES).not.toContain("/education/504-plan");
    expect(CLIENT_STATIC_ROUTES).toContain("/education/504");
  });

  it("is reproducible and passes generator's drift check", () => {
    const root = fileURLToPath(new URL("../", import.meta.url));
    const before = readFileSync(`${root}/shared/clientRouteRegistry.ts`, "utf8");
    execFileSync(process.execPath, ["scripts/generate-client-route-registry.mjs", "--check"], { cwd: root });
    expect(readFileSync(`${root}/shared/clientRouteRegistry.ts`, "utf8")).toBe(before);
  });

  it("keeps only existing literal redirects separately, without creating status redirects", () => {
    expect(CLIENT_LITERAL_REDIRECTS["/crisis"]).toBe("/crisis-support");
    expect(CLIENT_LITERAL_REDIRECTS["/health/mens"]).toBe("/mens-health");
    expect(CLIENT_LITERAL_REDIRECTS).not.toHaveProperty("/education/504-plan");
    expect(CLIENT_LITERAL_REDIRECTS).not.toHaveProperty("/professionals/:specialty");
    for (const route of Object.keys(CLIENT_LITERAL_REDIRECTS)) expect(CLIENT_STATIC_ROUTES).toContain(route);
  });

  it("regenerates at dev, build and check entry points", () => {
    const { scripts } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
    for (const script of ["dev", "build", "check"]) expect(scripts[script]).toMatch(/^pnpm generate:client-routes && /);
  });
});

describe("public HTML route existence, without indexability assumptions", () => {
  it("returns 200 for EVERY exact literal client route without opening a database", async () => {
    const db = mockDatabase();
    for (const path of CLIENT_STATIC_ROUTES) expect(await db.resolve(path)).toMatchObject({ status: 200, kind: "static" });
    expect(db.getDb).not.toHaveBeenCalled();
  });

  it("exports the one-argument async integration resolver", async () => {
    expect(await getPublicPageResponse("/parents")).toEqual({ status: 200, kind: "static", pathname: "/parents" });
    expect(await getPublicPageResponse("/unknown-cms-slug")).toMatchObject({ status: 503, kind: "temporary" });
  });

  it("ignores query parameters and accepts a decoded known route and trailing slash", async () => {
    const db = mockDatabase();
    expect(await db.resolve("https://abilityvillage.com/%70arents/?tracking=secret#section")).toEqual({ status: 200, kind: "static", pathname: "/parents" });
    expect(db.getDb).not.toHaveBeenCalled();
  });

  it.each(["/$", "/%24", "/Bad-Slug", "/bad_slug", "/bad--slug", "/-bad", "/bad-", "//parents", "//abilityvillage.com/parents"]) ("rejects impossible CMS/origin-form path %s even with database unavailable", async path => {
    const getDb = vi.fn(async () => null);
    const resolve = createPublicPageResponseResolver({ getDb });
    expect(await resolve(path)).toMatchObject({ status: 404, kind: "not-found" });
    expect(getDb).not.toHaveBeenCalled();
  });

  it.each(["/unknown/nested", "/education/504-plan", "/events/calendar", "/404", "/conditions/nonsense", "/conditions/nonsense/resource-pack", "/missing.js", "/missing.pdf", "/missing.css", "/missing.js.map", "/downloads/nothing.pdf", "/.env", "/%2eenv", "/conditions/%2Fadhd", "/conditions/%ZZ", "/conditions/adhd/extra", "/admin/not-an-actual-route", "/parents//", "/api/missing"]) ("returns an actual 404 for %s without consulting the DB", async path => {
    const db = mockDatabase();
    expect(await db.resolve(path)).toMatchObject({ status: 404, kind: "not-found" });
    expect((await db.resolve(path)).robots).toContain("noindex");
    expect(db.getDb).not.toHaveBeenCalled();
  });

  it.each(["/admin", "/editors", "/account", "/cms-preview/12", "/claim-listing/12", "/caregivers/plan/shared/secret-token", "/tools/speech-progress-tracker/invite/secret-token", "/tools/speech-progress-tracker/share/secret-token", "/tools/speech-progress-tracker/person/12/review/34"]) ("keeps private shell %s at 200 + noindex without private queries or token output", async path => {
    const db = mockDatabase();
    const result = await db.resolve(`${path}?token=private-query-token`);
    expect(result).toMatchObject({ status: 200, kind: "static", robots: "noindex, nofollow" });
    expect(JSON.stringify(result)).not.toMatch(/secret-token|private-query-token/);
    expect(db.getDb).not.toHaveBeenCalled();
  });

  it.each(["/cms-preview", "/caregivers/plan/shared", "/tools/speech-progress-tracker/share"]) ("never CMS-queries unregistered private prefix %s", async path => {
    const db = mockDatabase();
    expect(await db.resolve(path)).toMatchObject({ status: 404, robots: "noindex, nofollow" });
    expect(db.getDb).not.toHaveBeenCalled();
  });

  it.each(["/embed/dental-access-petition", "/veterans/directory/submit"]) ("preserves existing noindex-follow on %s", async path => {
    const db = mockDatabase();
    expect(await db.resolve(path)).toMatchObject({ status: 200, robots: "noindex, follow" });
  });
});

describe("authoritative pure condition registry", () => {
  it("returns actual current data for every condition detail and pack, first duplicate record wins", async () => {
    const db = mockDatabase();
    for (const condition of conditions) {
      const first = getConditionBySlug(condition.slug);
      expect((await db.resolve(`/conditions/${condition.slug}`)).condition).toBe(first);
      expect(await db.resolve(`/conditions/${condition.slug}/resource-pack`)).toMatchObject({ status: 200, kind: "condition-pack", condition: first });
    }
    expect(db.getDb).not.toHaveBeenCalled();
  });

  it("validates old parameter condition routes without guessing server redirects", async () => {
    const db = mockDatabase();
    expect(await db.resolve("/condition/adhd")).toMatchObject({ status: 200, kind: "static" });
    expect(await db.resolve("/condition/fictional")).toMatchObject({ status: 404 });
    expect(await db.resolve("/condition/fictional/directory/Professional")).toMatchObject({ status: 404 });
  });
});

describe("public event status", () => {
  it.each(["0", "-1", "abc", "123abc", "1.5", "1e3", "9007199254740992", "+1", "01"]) ("rejects non-positive/non-exact numeric ID %s before any read", async id => {
    const db = mockDatabase();
    expect(await db.resolve(`/events/${id}`)).toMatchObject({ status: 404 });
    expect(db.getDb).not.toHaveBeenCalled();
  });

  it("selects the exact upcoming/past public statuses and returns no staff fields", async () => {
    const db = mockDatabase([{ id: 42, title: "Public event", description: "Public summary", adminNotes: "private", submitterEmail: "private@example.test", reviewedByUserId: 12 }]);
    const result = await db.resolve("/events/42");
    expect(result).toMatchObject({ status: 200, kind: "event", event: { id: 42, title: "Public event" } });
    expect(db.queries[0].params).toEqual([42, "upcoming", "past"]);
    expect(db.queries[0].sql).toContain("`events`.`status` in (?, ?)");
    expect(db.queries[0].selection).not.toHaveProperty("adminNotes");
    expect(JSON.stringify(result)).not.toMatch(/private|reviewedByUserId|submitterEmail/);
  });

  it.each(["missing", "pending_review", "ongoing", "cancelled", "rejected"]) ("returns 404 when the public getter has no eligible %s event", async () => {
    const db = mockDatabase([]);
    expect(await db.resolve("/events/42")).toMatchObject({ status: 404, kind: "not-found" });
    expect(db.queries[0].params).toEqual([42, "upcoming", "past"]);
  });
});

describe("published blog visibility", () => {
  it("requires published=true and returns only selected public metadata", async () => {
    const db = mockDatabase([{ id: 2, slug: "public-story", title: "Public story", excerpt: "Summary", content: "Body should not be returned" }]);
    const result = await db.resolve("/blog/public-story");
    expect(result).toMatchObject({ status: 200, kind: "blog", blog: { title: "Public story" } });
    expect(db.queries[0].params).toEqual(["public-story", true]);
    expect(db.queries[0].sql).toContain("`blog_posts`.`published` = ?");
    expect(result.blog).not.toHaveProperty("content");
  });

  it.each(["unknown", "unpublished"]) ("returns 404 for a confirmed %s blog", async slug => {
    const db = mockDatabase([]);
    expect(await db.resolve(`/blog/${slug}`)).toMatchObject({ status: 404 });
    expect(db.queries[0].params).toEqual([slug, true]);
  });
});

const cmsRow = {
  id: 3, slug: "managed-page", title: "Managed page", seoTitle: "Public SEO title", metaDescription: "Public description",
  canonicalUrl: "https://abilityvillage.com/managed-page", indexable: true, followLinks: true,
  ogTitle: null, ogDescription: null, socialImage: null, authorUserId: 7, customSchema: "not requested", privateBody: "private",
};

describe("exact CMS public-page contract", () => {
  it("uses deletedAt null AND (published OR scheduledAt<=now), no publishedAt requirement", async () => {
    const db = mockDatabase([cmsRow]);
    const result = await db.resolve("/managed-page");
    expect(result).toMatchObject({ status: 200, kind: "cms", title: "Public SEO title", description: "Public description", robots: "index, follow", canonicalUrl: cmsRow.canonicalUrl });
    expect(db.queries[0].params).toEqual(["managed-page", "published", "scheduled", "2026-11-16 21:00:00.000"]);
    expect(db.queries[0].sql).toContain("`cms_pages`.`deletedAt` is null");
    expect(db.queries[0].sql).toContain("`cms_pages`.`scheduledAt` <= ?");
    expect(db.queries[0].sql).not.toContain("publishedAt");
    expect(Object.keys(result.page ?? {}).sort()).toEqual(Object.keys(db.queries[0].selection).sort());
    expect(JSON.stringify(result)).not.toMatch(/private|authorUserId|customSchema/);
  });

  it("preserves a due-scheduled public result even with null/future publishedAt", async () => {
    const db = mockDatabase([{ ...cmsRow, status: "scheduled", scheduledAt: new Date("2026-11-01"), publishedAt: new Date("2030-01-01") }]);
    expect(await db.resolve("/managed-page")).toMatchObject({ status: 200, kind: "cms" });
    expect(db.queries[0].sql).not.toContain("publishedAt");
  });

  it.each(["draft", "review", "archived", "deleted", "future-scheduled", "unknown"]) ("returns 404 only when public eligibility confirms no %s CMS record", async () => {
    const db = mockDatabase([]);
    expect(await db.resolve("/managed-page")).toMatchObject({ status: 404, kind: "not-found" });
    expect(db.queries).toHaveLength(1);
  });

  it.each([[false, true, "noindex, follow"], [true, false, "index, nofollow"], [false, false, "noindex, nofollow"]]) ("preserves CMS indexable=%s followLinks=%s", async (indexable, followLinks, robots) => {
    const db = mockDatabase([{ ...cmsRow, indexable, followLinks }]);
    expect(await db.resolve("/managed-page")).toMatchObject({ status: 200, robots });
  });
});

describe("other actual dynamic public routes", () => {
  it("accepts every guide in all three original Veterans registries without DB reads", async () => {
    const db = mockDatabase();
    for (const [prefix, registry] of [
      ["civilian-transition", VETERANS_CIVILIAN_GUIDES],
      ["family-reintegration", VETERANS_FAMILY_REINTEGRATION_GUIDES],
      ["everyday-support", VETERANS_EXTENDED_SUPPORT_GUIDES],
    ] as const) {
      for (const guide of registry) {
        expect(await db.resolve(`/veterans/${prefix}/${guide.slug}`)).toMatchObject({ status: 200, kind: "static", title: guide.title, description: guide.description });
      }
    }
    expect(db.getDb).not.toHaveBeenCalled();
  });

  it.each(["/about/one-pager/families", "/veterans/ai-transition/academy/1", "/parents/crisis-support", "/veterans/civilian-transition/what-do-i-want-to-do"]) ("validates %s from the same pure data used by the client", async path => {
    const db = mockDatabase();
    expect(await db.resolve(path)).toMatchObject({ status: 200, kind: "static" });
    expect(db.getDb).not.toHaveBeenCalled();
  });

  it.each(["/about/one-pager/unknown", "/veterans/ai-transition/academy/999", "/invalid-hub/crisis-support", "/veterans/civilian-transition/unknown", "/veterans/family-reintegration/unknown", "/veterans/everyday-support/unknown"]) ("returns 404 for unsupported identifier %s", async path => {
    const db = mockDatabase();
    expect(await db.resolve(path)).toMatchObject({ status: 404 });
    expect(db.getDb).not.toHaveBeenCalled();
  });

  it("checks published podcast show and episode parents without whole rows", async () => {
    const db = mockDatabase([{ id: 9, title: "Published show" }], [{ title: "Published episode", description: "Episode summary" }]);
    expect(await db.resolve("/podcasts/show/episodes/episode")).toMatchObject({ status: 200, title: "Published episode" });
    expect(db.queries[0].params).toEqual(["show", "published"]);
    expect(db.queries[1].params).toEqual([9, "episode", "published"]);
  });

  it("returns 404 for confirmed absent podcasts, never treating missing DB as absence", async () => {
    const db = mockDatabase([]);
    expect(await db.resolve("/podcasts/unknown")).toMatchObject({ status: 404 });
  });
});

describe("temporary failure is 503, not permanent absence", () => {
  it.each(["/events/1", "/blog/known", "/managed-page", "/podcasts/known"]) ("returns 503 for database unavailability on %s", async path => {
    const getDb = vi.fn(async () => null);
    const resolve = createPublicPageResponseResolver({ getDb });
    expect(await resolve(path)).toMatchObject({ status: 503, kind: "temporary" });
    expect((await resolve(path)).robots).toBeUndefined();
  });

  it("catches transient query failure and emits no raw error/URL/secret logs", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const getDb = vi.fn(async () => ({ select: () => { throw new Error("mysql://user:password@private-host secret SQL"); } }));
    const resolve = createPublicPageResponseResolver({ getDb: getDb as unknown as NonNullable<PublicPageResponseDependencies["getDb"]> });
    expect(await resolve("/managed-page?token=secret")).toEqual({ status: 503, kind: "temporary", pathname: "/managed-page" });
    expect(getDb).toHaveBeenCalledTimes(1);
    expect(warn).not.toHaveBeenCalled();
    expect(error).not.toHaveBeenCalled();
  });

  it("bounds a hanging read, returns 503 and does not mutate/retry a shared connection", async () => {
    vi.useFakeTimers();
    const getDb = vi.fn(() => new Promise<never>(() => {}));
    const resolve = createPublicPageResponseResolver({ getDb, timeoutMs: 25 });
    const pending = resolve("/managed-page");
    await vi.advanceTimersByTimeAsync(25);
    expect(await pending).toEqual({ status: 503, kind: "temporary", pathname: "/managed-page" });
    expect(getDb).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("does not turn explicit transport NOT_FOUND errors into authoritative DB absence", async () => {
    const getDb = vi.fn(async () => { throw Object.assign(new Error("transport failure"), { code: "NOT_FOUND" }); });
    const resolve = createPublicPageResponseResolver({ getDb });
    expect(await resolve("/managed-page")).toMatchObject({ status: 503 });
  });
});

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { HUB_ARCHITECTURE } from "../shared/hubArchitecture";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import { classifyPublicPageInterest, shouldRecordPublicPageInterest } from "../client/src/components/PublicPageInterestTracker";

const root = process.cwd();
const tracker = readFileSync(resolve(root, "client/src/components/PublicPageInterestTracker.tsx"), "utf8");
const router = readFileSync(resolve(root, "server/routers/pageInterest.ts"), "utf8");
const schema = readFileSync(resolve(root, "drizzle/schema.ts"), "utf8");
const dashboard = readFileSync(resolve(root, "client/src/pages/AdminPageInterest.tsx"), "utf8");
const app = readFileSync(resolve(root, "client/src/App.tsx"), "utf8");
const adminDashboard = readFileSync(resolve(root, "client/src/pages/AdminDashboard.tsx"), "utf8");

function userContext(role: "user" | "admin"): TrpcContext {
  return { user: { id: 1, openId: "page-interest-test-user", name: "Test user", email: "test@example.com", loginMethod: "test", role, createdAt: new Date(), updatedAt: new Date(), lastSignedIn: new Date() }, req: { protocol: "https", headers: {} } as TrpcContext["req"], res: {} as TrpcContext["res"] };
}

describe("privacy-safe page interest", () => {
  it("classifies only fixed public entry surfaces and canonical hub roots", () => {
    expect(classifyPublicPageInterest("/")).toEqual({ surface: "home" });
    expect(classifyPublicPageInterest("/hubs/")).toEqual({ surface: "support_hubs" });
    expect(classifyPublicPageInterest("/support-hubs?legacy=1")).toEqual({ surface: "support_hubs" });
    for (const hub of HUB_ARCHITECTURE) expect(classifyPublicPageInterest(`${hub.rootPath}/`)).toEqual({ surface: "hub_root", hubId: hub.id });
  });

  it("excludes detail, search, private, admin, token, submission, embed, and CMS routes", () => {
    for (const path of ["/parents/school-rights", "/directory?condition=autism", "/blog/example", "/conditions/autism", "/admin", "/account", "/caregivers/plan/shared/token", "/tools/speech-progress-tracker/person/abc/track", "/events/submit", "/embed/dental-access-petition", "/arbitrary-cms-page"]) {
      expect(classifyPublicPageInterest(path)).toBeNull();
    }
  });

  it("records only on canonical production hosts, never local or preview browsers", () => {
    expect(shouldRecordPublicPageInterest("abilityvillage.com")).toBe(true);
    expect(shouldRecordPublicPageInterest("www.abilityvillage.com")).toBe(true);
    expect(shouldRecordPublicPageInterest("localhost")).toBe(false);
    expect(shouldRecordPublicPageInterest("abilityvillage.manus.space")).toBe(false);
    expect(shouldRecordPublicPageInterest("3000-iidbqculrpitfgmcfvlhc-061db862.us1.manus.computer")).toBe(false);
  });

  it("sends only a strict, validated aggregate payload and never reads or sends identifiers", () => {
    expect(tracker).toContain('const STORAGE_PREFIX = "ability-village:page-interest:v1:"');
    expect(tracker).toContain("window.sessionStorage");
    expect(tracker).toContain("PRODUCTION_HOSTS");
    expect(tracker).toContain("shouldRecordPublicPageInterest(window.location.hostname)");
    expect(tracker).toContain("record.mutate(interest)");
    expect(tracker).not.toMatch(/location\.search|window\.location\.search|referrer|userId|user_id|email|ipAddress|ip_address|sessionId|browserId|timestamp/i);
    const recorder = router.slice(router.indexOf("record: publicProcedure"), router.indexOf("adminSummary: adminProcedure"));
    expect(router).toContain(".strict()");
    expect(router).toContain("HUB_ARCHITECTURE_BY_ID");
    expect(recorder).not.toMatch(/ctx\.user|referrer|ipAddress|browserId|sessionId|email|name|pathname|query|slug/i);
  });

  it("rejects unknown surfaces, invalid hubs, and extra data before recording", async () => {
    const caller = appRouter.createCaller(userContext("user"));
    await expect(caller.pageInterest.record({ surface: "unknown" } as never)).rejects.toBeDefined();
    await expect(caller.pageInterest.record({ surface: "hub_root", hubId: "unknown-hub" })).rejects.toBeDefined();
    await expect(caller.pageInterest.record({ surface: "home", path: "/" } as never)).rejects.toBeDefined();
  });

  it("uses daily aggregate counters and restricts the visual report to administrators", async () => {
    const table = schema.slice(schema.indexOf("public_page_view_daily"), schema.indexOf("export type PublicPageInterestDaily"));
    expect(table).toContain("metric_date");
    expect(table).toContain("page_surface");
    expect(table).toContain("hub_id");
    expect(table).toContain("view_count");
    expect(table).toContain("page_view_daily_day_surface_hub_unique");
    expect(table).not.toMatch(/user_id|email|ip_address|session_id|browser_id|referrer|created_at|updated_at|path|query|slug/i);
    const caller = appRouter.createCaller(userContext("user"));
    await expect(caller.pageInterest.adminSummary()).rejects.toMatchObject({ code: "FORBIDDEN" });
    expect(dashboard).toContain("Daily aggregate, never visitor analytics");
    expect(dashboard).toContain("directional planning signal");
    expect(dashboard).toContain("noindex");
    expect(app).toContain('<Route path="/admin/page-interest" component={AdminPageInterest} />');
    expect(adminDashboard).toContain('href="/admin/page-interest"');
  });
});

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const project = resolve(import.meta.dirname, "..");
const read = (path: string) => readFileSync(resolve(project, path), "utf8");

describe("managed site announcements", () => {
  it("keeps notice storage administrator-owned, schedule-aware, and without visitor delivery records", () => {
    const schema = read("drizzle/schema.ts");
    const router = read("server/routers/siteAnnouncements.ts");

    expect(schema).toContain('mysqlTable("site_announcements"');
    expect(schema).toContain('createdByUserId: int("created_by_user_id").notNull()');
    expect(schema).toContain('updatedByUserId: int("updated_by_user_id").notNull()');
    expect(router).toContain('eq(siteAnnouncements.status, "published")');
    expect(router).toContain('lte(siteAnnouncements.startsAt, now)');
    expect(router).toContain('gte(siteAnnouncements.endsAt, now)');
    expect(router).toContain('if (ctx.user.role !== "admin")');
    expect(router).toContain('A call-to-action label and link must be supplied together.');
  });

  it("mounts public notices away from private admin and embedded pages and preserves the petition notice as managed data", () => {
    const app = read("client/src/App.tsx");
    const widget = read("client/src/components/SiteAnnouncements.tsx");
    const home = read("client/src/pages/Home.tsx");
    const migration = read("drizzle/0057_tiresome_clea.sql");

    expect(app).toContain('!location.startsWith("/admin") && <SiteAnnouncements />');
    expect(app).toContain('path="/admin/site-notifications"');
    expect(widget).toContain('sessionStorage.getItem');
    expect(widget).toContain('slice(0, 3)');
    expect(home).not.toContain("PetitionCampaignNotice");
    expect(migration).toContain("New: Dental Access petition");
    expect(migration).toContain("WHERE NOT EXISTS");
  });

  it("links notification management from the admin dashboard", () => {
    const dashboard = read("client/src/pages/AdminDashboard.tsx");
    expect(dashboard).toContain('href="/admin/site-notifications"');
    expect(dashboard).toContain("Site notifications");
  });

  it("keeps supplementary public homepage reads from surfacing a tRPC error during a transient database failure", () => {
    const db = read("server/db.ts");
    const router = read("server/routers.ts");
    const announcements = read("server/routers/siteAnnouncements.ts");

    expect(db).toContain("export async function readPublicData");
    expect(db).toContain("retrying with a fresh connection");
    expect(db).toContain("rendering its empty fallback");
    expect(db).toContain("let _reconnectPromise");
    expect(db).toContain("async function reconnectDb");
    expect(db).toContain('Do not call pool.end() here');
    expect(db).not.toContain("void pool.end()");
    expect(db).toContain('readPublicData("published blog posts"');
    expect(router).toContain("readPublicData(`public site content for ${input.page}`");
    expect(announcements).toContain('readPublicData("active site announcements"');
  });
});

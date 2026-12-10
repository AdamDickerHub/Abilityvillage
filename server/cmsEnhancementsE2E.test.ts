import { chromium } from "playwright-core";
import { and, eq } from "drizzle-orm";
import { describe, expect, it } from "vitest";
import { cmsPages, cmsPageSections, cmsRevisions, events } from "../drizzle/schema";
import { getDb } from "./db";
import type { TrpcContext } from "./_core/context";
import { sdk } from "./_core/sdk";
import { appRouter } from "./routers";

// Needs a running dev server and Chromium: run with `pnpm test:browser`.
const RUN_BROWSER_TESTS = Boolean(process.env.RUN_BROWSER_TESTS);

const PHIL_OPEN_ID = "T8GMrLxQSCbYFRL6v7wZRJ";
const TEST_USER_ID = 8430001;

function adminContext(): TrpcContext {
  return {
    user: { id: TEST_USER_ID, openId: PHIL_OPEN_ID, email: "philvetrano13.1@gmail.com", name: "Phil Vetrano", loginMethod: "manus", role: "admin", createdAt: new Date(), updatedAt: new Date(), lastSignedIn: new Date() },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => undefined } as TrpcContext["res"],
  };
}

describe("CMS preview and recurring event enhancements", () => {
  it.skipIf(!RUN_BROWSER_TESTS)("renders an authenticated draft preview with its content and preview/noindex treatment", async () => {
    const caller = appRouter.createCaller(adminContext());
    const db = await getDb();
    if (!db) return;
    const suffix = Date.now().toString(36);
    const page = await caller.cms.pages.save({ title: `Preview verification ${suffix}`, slug: `preview-verification-${suffix}`, template: "standard", status: "draft", seoTitle: "Preview verification", metaDescription: "Draft preview verification", indexable: false, followLinks: false, schemaType: "WebPage", breadcrumbEnabled: true });
    await caller.cms.sections.replace({ pageId: page.id, sections: [{ sectionType: "text", data: JSON.stringify({ heading: "Preview verification content", body: "This draft must be visible only in the CMS preview." }), visible: true }] });
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const token = await sdk.createSessionToken(PHIL_OPEN_ID, { name: "Phil Vetrano" });
    await context.addCookies([{ name: "app_session_id", value: token, url: "http://localhost:3000", httpOnly: true, sameSite: "Lax" }]);
    const browserPage = await context.newPage();
    try {
      await browserPage.goto(`/cms-preview/${page.id}`, { waitUntil: "domcontentloaded" });
      await browserPage.getByText("Preview mode — this draft is not public", { exact: true }).waitFor();
      await browserPage.getByText("Preview verification content", { exact: true }).waitFor();
      expect(await browserPage.locator('meta[name="robots"]').getAttribute("content")).toContain("noindex");
    } finally {
      await browser.close();
      await db.delete(cmsPageSections).where(eq(cmsPageSections.pageId, page.id));
      await db.delete(cmsRevisions).where(and(eq(cmsRevisions.entityType, "page"), eq(cmsRevisions.entityId, String(page.id))));
      await db.delete(cmsPages).where(eq(cmsPages.id, page.id));
    }
  }, 60_000);

  it("creates a recurring online series with shared registration information and cleans it up", async () => {
    const caller = appRouter.createCaller(adminContext());
    const db = await getDb();
    if (!db) return;
    const result = await caller.cms.eventSeries.createOnline({ title: "E2E Online Event Series", description: "A cleanup-safe recurring online event series verification.", organizer: "Ability Village", firstDate: "2030-01-02", timeDisplay: "7:00 PM Central", occurrenceCount: 3, intervalWeeks: 1, registrationUrl: "https://example.com/e2e-event-series", tags: ["support"], conditions: ["Autism"], featured: false });
    try {
      const created = await db.select().from(events).where(eq(events.seriesId, result.seriesId));
      expect(created).toHaveLength(3);
      expect(created.every(event => event.location === "Online" && event.country === "Online" && event.isVirtual && event.eventType === "virtual" && event.registrationUrl === "https://example.com/e2e-event-series")).toBe(true);
      expect(created.map(event => event.dateStart)).toEqual(["2030-01-02", "2030-01-09", "2030-01-16"]);
    } finally {
      await db.delete(events).where(eq(events.seriesId, result.seriesId));
      await db.delete(cmsRevisions).where(and(eq(cmsRevisions.entityType, "event_series"), eq(cmsRevisions.entityId, result.seriesId)));
    }
  });
});

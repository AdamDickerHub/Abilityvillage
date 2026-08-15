import { chromium } from "playwright-core";
import { and, eq } from "drizzle-orm";
import { describe, expect, it } from "vitest";
import { cmsNavigationItems, cmsPages, cmsRevisions } from "../drizzle/schema";
import type { TrpcContext } from "./_core/context";
import { getDb } from "./db";
import { appRouter } from "./routers";

function adminContext(): TrpcContext {
  return {
    user: { id: 1, openId: "cms-public-browser-admin", email: "admin@example.com", name: "CMS Admin", loginMethod: "manus", role: "admin", createdAt: new Date(), updatedAt: new Date(), lastSignedIn: new Date() },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => undefined } as TrpcContext["res"],
  };
}

describe("public CMS rendering", () => {
  it("renders a CMS fallback page and CMS navigation item in desktop and mobile headers", async () => {
    const caller = appRouter.createCaller(adminContext());
    const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const slug = `cms-public-${suffix}`;
    const label = `CMS Link ${suffix}`;
    let pageId: number | undefined;
    let navId: number | undefined;
    let browser: Awaited<ReturnType<typeof chromium.launch>> | undefined;

    try {
      const created = await caller.cms.pages.save({ title: "CMS public browser page", slug, template: "standard", status: "published", scheduledAt: null, seoTitle: "CMS public browser page", metaDescription: "CMS fallback routing verification.", canonicalUrl: null, indexable: true, followLinks: true, ogTitle: null, ogDescription: null, socialImage: null, schemaType: "WebPage", customSchema: null, breadcrumbEnabled: true });
      pageId = created.id;
      const navigation = await caller.cms.navigation.save({ menu: "main", label, href: `/${slug}`, sortOrder: 9999, visible: true, external: false, parentId: null, pageId });
      navId = navigation.id;

      browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
      const desktop = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1280, height: 720 } });
      const desktopPage = await desktop.newPage();
      await desktopPage.goto(`/${slug}`, { waitUntil: "domcontentloaded" });
      await desktopPage.getByRole("heading", { name: "CMS public browser page" }).waitFor();
      await desktopPage.goto("/", { waitUntil: "domcontentloaded" });
      await desktopPage.getByText(label, { exact: true }).first().waitFor();
      await desktop.close();

      const mobile = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
      const mobilePage = await mobile.newPage();
      await mobilePage.goto("/", { waitUntil: "domcontentloaded" });
      const menuButton = mobilePage.getByRole("button", { name: /open navigation menu/i });
      const menuBox = await menuButton.boundingBox();
      if (!menuBox) throw new Error("Mobile navigation trigger has no touch target");
      await mobilePage.touchscreen.tap(menuBox.x + menuBox.width / 2, menuBox.y + menuBox.height / 2);
      await mobilePage.getByText("Browse all topics & hubs", { exact: true }).click();
      await mobilePage.locator("#mobile-navigation").getByRole("link", { name: label, exact: true }).waitFor();
      await mobile.close();
    } finally {
      if (browser) await browser.close();
      const db = await getDb();
      if (db) {
        if (navId) await db.delete(cmsNavigationItems).where(eq(cmsNavigationItems.id, navId));
        if (pageId) {
          await db.delete(cmsRevisions).where(and(eq(cmsRevisions.entityType, "page"), eq(cmsRevisions.entityId, String(pageId))));
          await db.delete(cmsPages).where(eq(cmsPages.id, pageId));
        }
      }
    }
  }, 60_000);
});

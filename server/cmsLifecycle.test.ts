import express from "express";
import { and, eq } from "drizzle-orm";
import { describe, expect, it } from "vitest";
import { cmsNavigationItems, cmsPages, cmsRedirects, cmsRevisions } from "../drizzle/schema";
import type { TrpcContext } from "./_core/context";
import { getDb } from "./db";
import { clearCmsRedirectCacheForTests, registerCmsRedirects } from "./cmsRedirects";
import { appRouter } from "./routers";

function adminContext(): TrpcContext {
  return {
    user: { id: 1, openId: "cms-lifecycle-admin", email: "admin@example.com", name: "CMS Admin", loginMethod: "manus", role: "admin", createdAt: new Date(), updatedAt: new Date(), lastSignedIn: new Date() },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => undefined } as TrpcContext["res"],
  };
}

// Integration test: it writes (and then deletes) real CMS rows, so it needs a live database.
// Skipped when DATABASE_URL is not configured (plain local/CI runs).
const HAS_DATABASE = Boolean(process.env.DATABASE_URL);

describe("CMS public lifecycle", () => {
  it.skipIf(!HAS_DATABASE)("publishes due scheduled pages, exposes CMS navigation, and serves active redirects", async () => {
    const caller = appRouter.createCaller(adminContext());
    const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const slug = `cms-lifecycle-${suffix}`;
    const redirectPath = `/cms-redirect-${suffix}`;
    let pageId: number | undefined;
    let navId: number | undefined;
    let redirectId: number | undefined;
    let server: ReturnType<express.Express["listen"]> | undefined;

    try {
      const customSchema = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [] });
      const page = await caller.cms.pages.save({ title: "CMS lifecycle verification", slug, template: "standard", status: "scheduled", scheduledAt: new Date(Date.now() - 60_000), seoTitle: null, metaDescription: null, canonicalUrl: null, indexable: true, followLinks: true, ogTitle: null, ogDescription: null, socialImage: null, schemaType: "FAQPage", customSchema, breadcrumbEnabled: true });
      pageId = page.id;
      const publicPage = await caller.cms.publicPage({ slug });
      expect(publicPage?.page.id).toBe(pageId);
      expect(publicPage?.page.schemaType).toBe("FAQPage");
      expect(publicPage?.page.customSchema).toBe(customSchema);

      const nav = await caller.cms.navigation.save({ menu: "main", label: "CMS lifecycle", href: `/${slug}`, sortOrder: 9999, visible: true, external: false, parentId: null, pageId });
      navId = nav.id;
      const publicNav = await caller.cms.navigation.listPublic({ menu: "main" });
      expect(publicNav.some(item => item.id === navId && item.href === `/${slug}`)).toBe(true);

      const redirect = await caller.cms.redirects.save({ sourcePath: redirectPath, destinationPath: `/${slug}`, statusCode: "301", active: true });
      redirectId = redirect.id;
      clearCmsRedirectCacheForTests();
      const app = express();
      registerCmsRedirects(app);
      app.use((_req, res) => res.status(200).send("fallback"));
      server = app.listen(0);
      await new Promise<void>(resolve => server!.once("listening", resolve));
      const address = server.address();
      if (!address || typeof address === "string") throw new Error("Test server did not expose a TCP port");
      const response = await fetch(`http://127.0.0.1:${address.port}${redirectPath}`, { redirect: "manual" });
      expect(response.status).toBe(301);
      expect(response.headers.get("location")).toBe(`/${slug}`);
    } finally {
      if (server) await new Promise<void>(resolve => server!.close(() => resolve()));
      clearCmsRedirectCacheForTests();
      const db = await getDb();
      if (db) {
        if (redirectId) await db.delete(cmsRedirects).where(eq(cmsRedirects.id, redirectId));
        if (navId) await db.delete(cmsNavigationItems).where(eq(cmsNavigationItems.id, navId));
        if (pageId) {
          await db.delete(cmsRevisions).where(and(eq(cmsRevisions.entityType, "page"), eq(cmsRevisions.entityId, String(pageId))));
          await db.delete(cmsPages).where(eq(cmsPages.id, pageId));
        }
      }
    }
  }, 30_000);
});

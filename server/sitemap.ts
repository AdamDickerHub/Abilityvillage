import type { Express } from "express";
import { and, eq } from "drizzle-orm";
import { conditions } from "../client/src/data/conditions";
import { getDb } from "./db";
import { blogPosts, cmsPages, events } from "../drizzle/schema";

const SITE_URL = "https://abilityvillage.com";
const TODAY = new Date().toISOString().slice(0, 10);

type SitemapPage = {
  url: string;
  priority: "1.0" | "0.9" | "0.8" | "0.7" | "0.6" | "0.5";
  changefreq: "daily" | "weekly" | "monthly";
  lastmod?: string;
};

export const SITEMAP_PATHS = [
  "/sitemap-general.xml",
  "/sitemap-hubs-guides.xml",
  "/sitemap-conditions.xml",
  "/sitemap-professionals.xml",
  "/sitemap-organizations.xml",
  "/sitemap-content.xml",
] as const;

const generalPages: SitemapPage[] = [
  { url: "/", priority: "1.0", changefreq: "weekly" },
  { url: "/about", priority: "0.6", changefreq: "monthly" },
  { url: "/contact", priority: "0.6", changefreq: "monthly" },
  { url: "/resources", priority: "0.8", changefreq: "monthly" },
  { url: "/find-help", priority: "0.8", changefreq: "monthly" },
  { url: "/sponsors", priority: "0.5", changefreq: "monthly" },
  { url: "/directory", priority: "0.9", changefreq: "daily" },
  { url: "/events", priority: "0.8", changefreq: "daily" },
  { url: "/blog", priority: "0.8", changefreq: "weekly" },
  { url: "/employment", priority: "0.8", changefreq: "weekly" },
  { url: "/support-groups", priority: "0.7", changefreq: "monthly" },
  { url: "/crisis", priority: "0.8", changefreq: "monthly" },
  { url: "/crisis-support", priority: "0.8", changefreq: "monthly" },
  { url: "/crisis-playbook", priority: "0.8", changefreq: "monthly" },
  { url: "/crisis/report-abuse-neglect", priority: "0.9", changefreq: "monthly" },
  { url: "/es", priority: "0.7", changefreq: "monthly" },
  { url: "/about/fact-sheet", priority: "0.7", changefreq: "monthly" },
];

const hubAndGuidePages: SitemapPage[] = [
  { url: "/parents", priority: "0.9", changefreq: "monthly" },
  { url: "/parents/newly-diagnosed", priority: "0.8", changefreq: "monthly" },
  { url: "/parents/school-rights", priority: "0.8", changefreq: "monthly" },
  { url: "/parents/therapy", priority: "0.8", changefreq: "monthly" },
  { url: "/parents/financial", priority: "0.8", changefreq: "monthly" },
  { url: "/parents/emotional", priority: "0.8", changefreq: "monthly" },
  { url: "/parents/single-parents", priority: "0.8", changefreq: "monthly" },
  { url: "/parents/resource-pack", priority: "0.7", changefreq: "monthly" },
  { url: "/parents/top-50-goals", priority: "0.8", changefreq: "monthly" },
  { url: "/parents/stories", priority: "0.7", changefreq: "weekly" },
  { url: "/caregivers", priority: "0.9", changefreq: "monthly" },
  { url: "/caregivers/family", priority: "0.7", changefreq: "monthly" },
  { url: "/caregivers/burnout", priority: "0.8", changefreq: "monthly" },
  { url: "/caregivers/respite", priority: "0.8", changefreq: "monthly" },
  { url: "/caregivers/benefits-guide", priority: "0.8", changefreq: "monthly" },
  { url: "/veterans", priority: "0.9", changefreq: "monthly" },
  { url: "/veterans/mental-health", priority: "0.8", changefreq: "monthly" },
  { url: "/veterans/benefits", priority: "0.8", changefreq: "monthly" },
  { url: "/veterans/benefits-guide", priority: "0.9", changefreq: "monthly" },
  { url: "/veterans/housing", priority: "0.8", changefreq: "monthly" },
  { url: "/veterans/employment", priority: "0.8", changefreq: "monthly" },
  { url: "/foster-care", priority: "0.9", changefreq: "monthly" },
  { url: "/foster-care/parents", priority: "0.8", changefreq: "monthly" },
  { url: "/foster-care/children-disabilities", priority: "0.8", changefreq: "monthly" },
  { url: "/foster-care/financial", priority: "0.8", changefreq: "monthly" },
  { url: "/foster-care/legal", priority: "0.8", changefreq: "monthly" },
  { url: "/foster-care/resource-pack", priority: "0.7", changefreq: "monthly" },
  { url: "/self-advocates", priority: "0.9", changefreq: "monthly" },
  { url: "/self-advocates/rights", priority: "0.8", changefreq: "monthly" },
  { url: "/self-advocates/healthcare", priority: "0.8", changefreq: "monthly" },
  { url: "/self-advocates/employment", priority: "0.8", changefreq: "monthly" },
  { url: "/advocates", priority: "0.9", changefreq: "monthly" },
  { url: "/advocates/iep", priority: "0.8", changefreq: "monthly" },
  { url: "/advocates/ada", priority: "0.8", changefreq: "monthly" },
  { url: "/advocates/legal-aid", priority: "0.8", changefreq: "monthly" },
  { url: "/advocates/legal-navigator", priority: "0.8", changefreq: "monthly" },
  { url: "/advocates/find-representatives", priority: "0.8", changefreq: "monthly" },
  { url: "/education", priority: "0.9", changefreq: "monthly" },
  { url: "/education/early-intervention", priority: "0.8", changefreq: "monthly" },
  { url: "/education/iep", priority: "0.8", changefreq: "monthly" },
  { url: "/education/504", priority: "0.8", changefreq: "monthly" },
  { url: "/education/evaluations-assessments", priority: "0.8", changefreq: "monthly" },
  { url: "/education/school-options-guide", priority: "0.8", changefreq: "monthly" },
  { url: "/education/school-questions-checklist", priority: "0.8", changefreq: "monthly" },
  { url: "/education/therapist-questions-checklist", priority: "0.8", changefreq: "monthly" },
  { url: "/funding", priority: "0.9", changefreq: "monthly" },
  { url: "/funding/federal", priority: "0.8", changefreq: "monthly" },
  { url: "/funding/states", priority: "0.8", changefreq: "monthly" },
  { url: "/funding/waivers", priority: "0.8", changefreq: "monthly" },
  { url: "/funding/able-trusts", priority: "0.8", changefreq: "monthly" },
  { url: "/funding/grants", priority: "0.8", changefreq: "monthly" },
  { url: "/housing", priority: "0.9", changefreq: "monthly" },
  { url: "/housing/section-8", priority: "0.8", changefreq: "monthly" },
  { url: "/housing/supported-living", priority: "0.8", changefreq: "monthly" },
  { url: "/housing/group-homes", priority: "0.8", changefreq: "monthly" },
  { url: "/housing/modifications", priority: "0.8", changefreq: "monthly" },
  { url: "/technology", priority: "0.9", changefreq: "monthly" },
  { url: "/technology/aac", priority: "0.8", changefreq: "monthly" },
  { url: "/technology/hearing", priority: "0.8", changefreq: "monthly" },
  { url: "/technology/vision", priority: "0.8", changefreq: "monthly" },
  { url: "/technology/mobility", priority: "0.8", changefreq: "monthly" },
  { url: "/dentistry", priority: "0.9", changefreq: "monthly" },
  { url: "/dentistry/sensory-friendly", priority: "0.8", changefreq: "monthly" },
  { url: "/dentistry/sedation", priority: "0.8", changefreq: "monthly" },
  { url: "/dentistry/oral-health", priority: "0.8", changefreq: "monthly" },
  { url: "/medical-tourism", priority: "0.9", changefreq: "monthly" },
  { url: "/mens-health", priority: "0.9", changefreq: "monthly" },
  { url: "/womens-health", priority: "0.9", changefreq: "monthly" },
  { url: "/womens-health/postpartum-support", priority: "0.9", changefreq: "monthly" },
  { url: "/womens-health/crisis-support", priority: "0.8", changefreq: "monthly" },
  { url: "/resources/parent-library", priority: "0.9", changefreq: "monthly" },
  { url: "/tools/appointment-preparation", priority: "0.8", changefreq: "monthly" },
  { url: "/benefits-guide", priority: "0.9", changefreq: "monthly" },
  { url: "/benefits/appeal-readiness", priority: "0.8", changefreq: "monthly" },
  { url: "/guides/getting-started", priority: "0.8", changefreq: "monthly" },
  { url: "/guides/using-ability-village", priority: "0.7", changefreq: "monthly" },
  { url: "/guides/medical-vs-educational-disability", priority: "0.8", changefreq: "monthly" },
  { url: "/advocates/legal-navigator", priority: "0.8", changefreq: "monthly" },
  { url: "/guides/taxes-credits-records", priority: "0.7", changefreq: "monthly" },
  { url: "/guides/communication-choices", priority: "0.7", changefreq: "monthly" },
  { url: "/guides/community-health-centers", priority: "0.7", changefreq: "monthly" },
  { url: "/employment/readiness", priority: "0.7", changefreq: "monthly" },
  { url: "/guides/international-rights", priority: "0.7", changefreq: "monthly" },
];

const professionalCollectionPages: SitemapPage[] = [
  { url: "/professionals", priority: "0.8", changefreq: "weekly" },
  { url: "/directory?type=Professional", priority: "0.9", changefreq: "daily" },
];

const organizationCollectionPages: SitemapPage[] = [
  { url: "/directory?type=Organization", priority: "0.9", changefreq: "daily" },
];

const escapeXml = (value: string) => value.replace(/[<>&'\"]/g, character => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[character] ?? character);
const isoDate = (value: Date | string | null | undefined) => value ? new Date(value).toISOString().slice(0, 10) : TODAY;

export function buildUrlset(pages: SitemapPage[]): string {
  const entries = pages.map(page => `  <url>\n    <loc>${escapeXml(`${SITE_URL}${page.url}`)}</loc>${page.lastmod ? `\n    <lastmod>${page.lastmod}</lastmod>` : ""}\n    <changefreq>${page.changefreq}</changefreq>\n    <priority>${page.priority}</priority>\n  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>`;
}

export function buildSitemapIndex(): string {
  const entries = SITEMAP_PATHS.map(path => `  <sitemap>\n    <loc>${SITE_URL}${path}</loc>\n  </sitemap>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</sitemapindex>`;
}

async function buildDynamicContentSitemap(): Promise<string> {
  const db = await getDb();
  if (!db) return buildUrlset([]);

  try {
    const [posts, upcomingEvents, publishedCmsPages] = await Promise.all([
      db.select({ slug: blogPosts.slug, updatedAt: blogPosts.updatedAt, publishedAt: blogPosts.publishedAt }).from(blogPosts).where(eq(blogPosts.published, true)),
      db.select({ id: events.id, updatedAt: events.updatedAt }).from(events).where(eq(events.status, "upcoming")),
      db.select({ slug: cmsPages.slug, updatedAt: cmsPages.updatedAt }).from(cmsPages).where(and(eq(cmsPages.status, "published"), eq(cmsPages.indexable, true))),
    ]);

    const pages: SitemapPage[] = [
      ...posts.map(post => ({ url: `/blog/${encodeURIComponent(post.slug)}`, priority: "0.7" as const, changefreq: "monthly" as const, lastmod: isoDate(post.updatedAt ?? post.publishedAt) })),
      ...upcomingEvents.map(event => ({ url: `/events/${event.id}`, priority: "0.7" as const, changefreq: "weekly" as const, lastmod: isoDate(event.updatedAt) })),
      ...publishedCmsPages.map(page => ({ url: `/${encodeURIComponent(page.slug)}`, priority: "0.6" as const, changefreq: "monthly" as const, lastmod: isoDate(page.updatedAt) })),
    ];
    return buildUrlset(pages);
  } catch (error) {
    console.error("[Sitemap] Dynamic content query failed", error);
    return buildUrlset([]);
  }
}

export function registerSitemapRoute(app: Express): void {
  const sendXml = (res: { setHeader: (name: string, value: string) => void; send: (body: string) => void }, xml: string) => {
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.send(xml);
  };

  app.get("/sitemap.xml", (_req, res) => sendXml(res, buildSitemapIndex()));
  app.get("/sitemap-general.xml", (_req, res) => sendXml(res, buildUrlset(generalPages)));
  app.get("/sitemap-hubs-guides.xml", (_req, res) => sendXml(res, buildUrlset(hubAndGuidePages)));
  app.get("/sitemap-conditions.xml", (_req, res) => sendXml(res, buildUrlset(conditions.map(condition => ({ url: `/conditions/${condition.slug}`, priority: "0.8" as const, changefreq: "monthly" as const })))));
  app.get("/sitemap-professionals.xml", (_req, res) => sendXml(res, buildUrlset(professionalCollectionPages)));
  app.get("/sitemap-organizations.xml", (_req, res) => sendXml(res, buildUrlset(organizationCollectionPages)));
  app.get("/sitemap-content.xml", async (_req, res) => sendXml(res, await buildDynamicContentSitemap()));

  app.get("/robots.txt", (_req, res) => {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.send(`User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
  });
}

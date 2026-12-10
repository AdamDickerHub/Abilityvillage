import { Express, Request, Response } from "express";
import { sql } from "drizzle-orm";
import { getDb } from "./db";
import GENERATED_SITEMAP_PAGES from "./generatedSitemapPages.json";
import { getRobotsPolicy } from "@shared/publicIndexingPolicy";
import { COMMUNITY_HUB_REGISTRY } from "@shared/communityHubs";
import { VETERANS_ACADEMY_MODULES, VETERANS_ACADEMY_PATH, academyModuleHref } from "@shared/veteransAcademy";
import { PUBLIC_CONDITION_SITEMAP_SLUGS } from "@shared/publicConditionRegistry";
import { DIRECTORY_BROWSE_PAGES, MIN_BROWSE_LISTINGS, MIN_BROWSE_STATE_LISTINGS, browsePath, listingPath } from "@shared/directoryPages";
import { PUBLIC_LISTING_WHERE, LISTING_PAGE_INDEXABLE } from "./directoryPublic";
import { countBrowsePageByState } from "./routers/directory";
import { SELF_ADVOCACY_CHAPTERS, SELF_ADVOCACY_LEARNING_ROOT, selfAdvocacyChapterHref } from "@shared/selfAdvocacyLearning";

const SITE_URL = "https://abilityvillage.com";
const CACHE_TTL_MS = 60 * 60 * 1000;

type SitemapEntry = { loc: string; lastmod?: string; changefreq?: "daily" | "weekly" | "monthly"; priority?: string };
type SitemapCache = { expiresAt: number; xml: string };

const cache = new Map<string, SitemapCache>();

// Canonical indexable information, hub, guide, and discovery landing pages. Private account,
// editor, submission, checkout, preview, and tool-state routes are intentionally excluded.
export const staticPages = [
  { url: "/", priority: "1.0", changefreq: "weekly" as const },
  { url: "/conditions", priority: "0.9", changefreq: "weekly" as const },
  { url: "/directory", priority: "0.9", changefreq: "daily" as const },
  { url: "/veterans/entrepreneurship", priority: "0.8", changefreq: "monthly" as const },
  { url: "/professionals", priority: "0.8", changefreq: "weekly" as const },
  { url: "/share-your-story", priority: "0.7", changefreq: "monthly" as const },
  { url: "/resources", priority: "0.8", changefreq: "weekly" as const },
  { url: "/hubs", priority: "0.8", changefreq: "monthly" as const },
  { url: "/podcasts", priority: "0.8", changefreq: "weekly" as const },
  { url: "/support-groups", priority: "0.8", changefreq: "weekly" as const },
  { url: "/gardening", priority: "0.7", changefreq: "monthly" as const },
  { url: "/new-roots", priority: "0.7", changefreq: "monthly" as const },
  { url: "/childrens-education", priority: "0.7", changefreq: "monthly" as const },
  { url: "/autism-neurodiversity", priority: "0.7", changefreq: "monthly" as const },
  { url: "/fitness-movement", priority: "0.7", changefreq: "monthly" as const },
  { url: "/health-nutrition", priority: "0.7", changefreq: "monthly" as const },
  { url: "/mental-health-trauma", priority: "0.7", changefreq: "monthly" as const },
  { url: "/santa-kindness", priority: "0.7", changefreq: "monthly" as const },
  { url: "/travel-recreation", priority: "0.7", changefreq: "monthly" as const },
  { url: "/wandering-safety", priority: "0.7", changefreq: "monthly" as const },
  { url: "/communication-accessibility", priority: "0.7", changefreq: "monthly" as const },
  { url: "/brain-health", priority: "0.7", changefreq: "monthly" as const },
  { url: "/kinship-care", priority: "0.7", changefreq: "monthly" as const },
  { url: "/emotional-sensory-support", priority: "0.7", changefreq: "monthly" as const },
  { url: "/faith", priority: "0.7", changefreq: "monthly" as const },
  { url: "/faith/before-you-visit", priority: "0.6", changefreq: "monthly" as const },
  { url: "/finance", priority: "0.7", changefreq: "monthly" as const },
  { url: "/magazine", priority: "0.8", changefreq: "monthly" as const },
  { url: "/events", priority: "0.8", changefreq: "daily" as const },
  { url: "/blog", priority: "0.8", changefreq: "weekly" as const },
  { url: "/about", priority: "0.6", changefreq: "monthly" as const },
  { url: "/about/fact-sheet", priority: "0.8", changefreq: "monthly" as const },
  { url: "/contact", priority: "0.5", changefreq: "monthly" as const },
  { url: "/faq", priority: "0.7", changefreq: "monthly" as const },
  { url: "/privacy", priority: "0.3", changefreq: "monthly" as const },
  { url: "/terms", priority: "0.3", changefreq: "monthly" as const },
  { url: "/brand/guidelines", priority: "0.4", changefreq: "monthly" as const },
  { url: "/accessibility", priority: "0.3", changefreq: "monthly" as const },
  { url: "/editorial-standards", priority: "0.4", changefreq: "monthly" as const },
  ...COMMUNITY_HUB_REGISTRY.map(({ href }) => ({ url: href, priority: "0.8", changefreq: "monthly" as const })),
  { url: VETERANS_ACADEMY_PATH, priority: "0.7", changefreq: "monthly" as const },
  ...VETERANS_ACADEMY_MODULES.map(({ id }) => ({ url: academyModuleHref(id), priority: "0.6", changefreq: "monthly" as const })),
  { url: SELF_ADVOCACY_LEARNING_ROOT, priority: "0.7", changefreq: "monthly" as const },
  ...SELF_ADVOCACY_CHAPTERS.map(({ id }) => ({ url: selfAdvocacyChapterHref(id), priority: "0.6", changefreq: "monthly" as const })),
  { url: "/history/what-was-9-11", priority: "0.7", changefreq: "monthly" as const },
  { url: "/benefits-guide", priority: "0.9", changefreq: "monthly" as const },
  { url: "/benefits/appeal-readiness", priority: "0.8", changefreq: "monthly" as const },
  { url: "/financial-benefits", priority: "0.7", changefreq: "monthly" as const },
  { url: "/iep", priority: "0.8", changefreq: "monthly" as const },
  { url: "/education/iep", priority: "0.8", changefreq: "monthly" as const },
  { url: "/education/504", priority: "0.8", changefreq: "monthly" as const },
  { url: "/education/school-options-guide", priority: "0.8", changefreq: "monthly" as const },
  { url: "/education/resource-pack", priority: "0.7", changefreq: "monthly" as const },
  { url: "/funding/federal", priority: "0.7", changefreq: "monthly" as const },
  { url: "/funding/states", priority: "0.7", changefreq: "monthly" as const },
  { url: "/funding/canada", priority: "0.7", changefreq: "monthly" as const },
  { url: "/funding/grants", priority: "0.7", changefreq: "monthly" as const },
  { url: "/funding/able-trusts", priority: "0.7", changefreq: "monthly" as const },
  { url: "/funding/waivers", priority: "0.7", changefreq: "monthly" as const },
  { url: "/guides/canada-benefits", priority: "0.8", changefreq: "monthly" as const },
  { url: "/guides/getting-started", priority: "0.8", changefreq: "monthly" as const },
  { url: "/guides/using-ability-village", priority: "0.6", changefreq: "monthly" as const },
  { url: "/guides/puberty-support", priority: "0.8", changefreq: "monthly" as const },
  { url: "/guides/taxes-credits-records", priority: "0.7", changefreq: "monthly" as const },
  { url: "/guides/communication-choices", priority: "0.7", changefreq: "monthly" as const },
  { url: "/dentistry/new-york", priority: "0.8", changefreq: "monthly" as const },
  { url: "/guides/community-health-centers", priority: "0.7", changefreq: "monthly" as const },
  { url: "/advocates/legal-navigator", priority: "0.8", changefreq: "monthly" as const },
  { url: "/advocates/legal-rights-resources", priority: "0.8", changefreq: "monthly" as const },
  { url: "/advocates/ada", priority: "0.7", changefreq: "monthly" as const },
  { url: "/advocates/legal-aid", priority: "0.7", changefreq: "monthly" as const },
  { url: "/advocates/international", priority: "0.7", changefreq: "monthly" as const },
  { url: "/caregivers/benefits-guide", priority: "0.8", changefreq: "monthly" as const },
  { url: "/caregivers/burnout", priority: "0.7", changefreq: "monthly" as const },
  { url: "/caregivers/end-of-life", priority: "0.7", changefreq: "monthly" as const },
  { url: "/caregivers/international", priority: "0.7", changefreq: "monthly" as const },
  { url: "/veterans/benefits-guide", priority: "0.9", changefreq: "monthly" as const },
  { url: "/veterans/mental-health", priority: "0.7", changefreq: "monthly" as const },
  { url: "/veterans/housing", priority: "0.7", changefreq: "monthly" as const },
  { url: "/veterans/employment", priority: "0.7", changefreq: "monthly" as const },
  { url: "/veterans/crisis-situations", priority: "0.8", changefreq: "monthly" as const },
  { url: "/employment", priority: "0.8", changefreq: "weekly" as const },
  { url: "/planning-ahead", priority: "0.7", changefreq: "monthly" as const },
  { url: "/crisis-playbook", priority: "0.7", changefreq: "monthly" as const },
  { url: "/crisis/report-abuse-neglect", priority: "0.9", changefreq: "monthly" as const },
  { url: "/resources/parent-library", priority: "0.8", changefreq: "monthly" as const },
  { url: "/tools/appointment-preparation", priority: "0.7", changefreq: "monthly" as const },
];

const sections = [
  { path: "/sitemap-pages.xml", key: "pages" },
  { path: "/sitemap-conditions.xml", key: "conditions" },
  { path: "/sitemap-blog.xml", key: "blog" },
  { path: "/sitemap-events.xml", key: "events" },
  { path: "/sitemap-directory-professionals.xml", key: "professionals" },
  { path: "/sitemap-directory-organizations.xml", key: "organizations" },
  { path: "/sitemap-podcasts.xml", key: "podcasts" },
  { path: "/sitemap-directory-browse.xml", key: "browse" },
] as const;

const LISTINGS_PER_SITEMAP = 5000;

function xmlEscape(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

function toLastMod(value: unknown): string | undefined {
  if (value === null || value === undefined || value === "") return undefined;
  if (!(value instanceof Date) && typeof value !== "string" && typeof value !== "number") return undefined;
  const date = value instanceof Date ? value : new Date(value);
  if (!Number.isFinite(date.getTime())) return undefined;
  // Date parsing can normalize impossible calendar dates such as February 31.
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    const day = value.slice(0, 10);
    const parsedDay = new Date(`${day}T00:00:00.000Z`);
    if (!Number.isFinite(parsedDay.getTime()) || parsedDay.toISOString().slice(0, 10) !== day) return undefined;
  }
  return date.toISOString().slice(0, 10);
}

function urlset(entries: SitemapEntry[]) {
  // Deduplicate final canonical URLs, not raw rows or pre-serialization fields.
  const unique = new Map<string, SitemapEntry>();
  for (const entry of entries) {
    const previous = unique.get(entry.loc);
    if (!previous || (entry.lastmod && (!previous.lastmod || entry.lastmod > previous.lastmod))) {
      unique.set(entry.loc, entry);
    }
  }
  const body = Array.from(unique.values()).map(entry => `  <url>\n    <loc>${xmlEscape(entry.loc)}</loc>${entry.lastmod ? `\n    <lastmod>${entry.lastmod}</lastmod>` : ""}${entry.changefreq ? `\n    <changefreq>${entry.changefreq}</changefreq>` : ""}${entry.priority ? `\n    <priority>${entry.priority}</priority>` : ""}\n  </url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>`;
}

function sitemapIndex(listingChunks = 0) {
  const paths = [...sections.map(section => section.path), ...Array.from({ length: listingChunks }, (_, index) => `/sitemap-directory-listings-${index + 1}.xml`)];
  const body = paths.map(path => `  <sitemap>\n    <loc>${SITE_URL}${path}</loc>\n    <lastmod>${RELEASE_DATE}</lastmod>\n  </sitemap>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>`;
}

function rawRows(result: unknown): Record<string, unknown>[] {
  if (!Array.isArray(result) || !Array.isArray(result[0])) {
    throw new Error("Unexpected sitemap database response");
  }
  return result[0];
}

async function requireSitemapDb() {
  const db = await getDb();
  if (!db) throw new Error("Sitemap database unavailable");
  return db;
}

function hasPublicSlug(row: Record<string, unknown>): boolean {
  return typeof row.slug === "string" && row.slug.length > 0 && row.slug === row.slug.trim();
}

async function cachedXml(key: string, build: () => Promise<string>) {
  const existing = cache.get(key);
  if (existing && existing.expiresAt > Date.now()) return existing.xml;
  const xml = await build();
  cache.set(key, { xml, expiresAt: Date.now() + CACHE_TTL_MS });
  return xml;
}

// Static pages and conditions change with releases; use the build date.
const RELEASE_DATE = (process.env.AV_BUILD_DATE || new Date().toISOString()).slice(0, 10);

async function buildPagesSitemap() {
  // Curated pages keep their priority; every other indexable static route
  // (generated at build time by scripts/generate-sitemap-pages.mjs) is added.
  // Directory landing pages are listed once, in the directory sitemaps.
  const directoryUrls = new Set([...DIRECTORY_SITEMAP_PAGES.professionals, ...DIRECTORY_SITEMAP_PAGES.organizations].map(page => page.url));
  const curated = new Set(staticPages.map(page => page.url));
  const generated = (GENERATED_SITEMAP_PAGES as string[]).filter(url => !curated.has(url) && !directoryUrls.has(url) && !getRobotsPolicy(url));
  // Published, indexable CMS pages (same visibility as cms.publicPage) that
  // don't point their canonical elsewhere.
  let cms: SitemapEntry[] = [];
  const db = await getDb().catch(() => null);
  if (db) try {
    const rows = rawRows(await db.execute(sql`SELECT slug, canonicalUrl, COALESCE(updatedAt,publishedAt,createdAt) AS last_modified FROM cms_pages WHERE deletedAt IS NULL AND indexable = true AND (status = 'published' OR (status = 'scheduled' AND scheduledAt <= NOW()))`));
    cms = rows.filter(hasPublicSlug)
      .filter(row => !row.canonicalUrl || String(row.canonicalUrl).replace(/\/$/, "") === `${SITE_URL}/${row.slug}`)
      .filter(row => !curated.has(`/${row.slug}`) && !directoryUrls.has(`/${row.slug}`) && !(GENERATED_SITEMAP_PAGES as string[]).includes(`/${row.slug}`))
      .map(row => ({ loc: `${SITE_URL}/${encodeURIComponent(String(row.slug))}`, lastmod: toLastMod(row.last_modified), priority: "0.6", changefreq: "monthly" as const }));
  } catch (error) {
    // CMS pages are an extra; a failed read must never take the pages sitemap down.
    console.warn("[sitemap] CMS pages skipped", error instanceof Error ? error.message : error);
  }
  return urlset([
    ...cms,
    ...staticPages.filter(page => !directoryUrls.has(page.url)).map(page => ({ loc: `${SITE_URL}${page.url}`, lastmod: RELEASE_DATE, priority: page.priority, changefreq: page.changefreq })),
    ...generated.map(url => ({ loc: `${SITE_URL}${url}`, lastmod: RELEASE_DATE, priority: url.split("/").length > 2 ? "0.6" : "0.7", changefreq: "monthly" as const })),
  ]);
}

async function buildConditionsSitemap() {
  return urlset(PUBLIC_CONDITION_SITEMAP_SLUGS.map(slug => ({ loc: `${SITE_URL}/conditions/${encodeURIComponent(slug)}`, lastmod: RELEASE_DATE, priority: "0.8", changefreq: "monthly" as const })));
}

async function buildBlogSitemap() {
  const db = await requireSitemapDb();
  const rows = rawRows(await db.execute(sql`SELECT slug, title, COALESCE(updatedAt,publishedAt,createdAt) AS last_modified FROM blog_posts WHERE published=true ORDER BY publishedAt DESC, id DESC`));
  // Rows are newest first; a republished copy of an article keeps only its first (oldest) URL.
  const firstByTitle = new Map<string, unknown>();
  for (const row of rows) if (row.title) firstByTitle.set(String(row.title), row.slug);
  const unique = rows.filter(row => !row.title || firstByTitle.get(String(row.title)) === row.slug);
  return urlset(unique.filter(hasPublicSlug).map(row => ({ loc: `${SITE_URL}/blog/${encodeURIComponent(String(row.slug))}`, lastmod: toLastMod(row.last_modified), priority: "0.7", changefreq: "monthly" as const })));
}

async function buildEventsSitemap() {
  const db = await requireSitemapDb();
  // Narrow nomination within getById's public upcoming/past visibility; no mutations.
  const rows = rawRows(await db.execute(sql`SELECT id, COALESCE(updatedAt,createdAt) AS last_modified FROM events WHERE status='upcoming' ORDER BY id DESC`));
  return urlset(rows.filter(row => /^\d+$/.test(String(row.id)) && Number.isSafeInteger(Number(row.id)) && Number(row.id) > 0).map(row => ({ loc: `${SITE_URL}/events/${Number(row.id)}`, lastmod: toLastMod(row.last_modified), priority: "0.6", changefreq: "weekly" as const })));
}

async function buildPodcastsSitemap() {
  const db = await requireSitemapDb();
  const rows = rawRows(await db.execute(sql`SELECT slug, COALESCE(updated_at,published_at,created_at) AS last_modified FROM podcast_shows WHERE status='published' ORDER BY updated_at DESC, id DESC`));
  // Published episodes of published shows (same visibility as the episode page).
  let episodes: Record<string, unknown>[] = [];
  try {
    episodes = rawRows(await db.execute(sql`SELECT s.slug AS show_slug, e.slug AS slug, COALESCE(e.updated_at,e.published_at,e.created_at) AS last_modified FROM podcast_episodes e JOIN podcast_shows s ON s.id = e.show_id WHERE e.status='published' AND s.status='published' ORDER BY e.id DESC`));
  } catch {
    // Episodes are an extra; never fail the podcasts sitemap because of them.
  }
  return urlset([
    ...rows.filter(hasPublicSlug).map(row => ({ loc: `${SITE_URL}/podcasts/${encodeURIComponent(String(row.slug))}`, lastmod: toLastMod(row.last_modified), priority: "0.7", changefreq: "weekly" as const })),
    ...episodes.filter(row => hasPublicSlug(row) && typeof row.show_slug === "string" && row.show_slug).map(row => ({ loc: `${SITE_URL}/podcasts/${encodeURIComponent(String(row.show_slug))}/episodes/${encodeURIComponent(String(row.slug))}`, lastmod: toLastMod(row.last_modified), priority: "0.6", changefreq: "monthly" as const })),
  ]);
}

// Directory hub pages. Individual listings and profession/state pages have their
// own sitemaps (sitemap-directory-listings-N.xml, sitemap-directory-browse.xml).
const DIRECTORY_SITEMAP_PAGES = {
  professionals: [
    { url: "/professionals", priority: "0.8", changefreq: "weekly" as const },
    { url: "/directory", priority: "0.9", changefreq: "daily" as const },
  ],
  organizations: [
    ...["africa", "south-america", "middle-east", "asia-pacific", "central-america", "caribbean"].map(region => ({
      url: `/directory/${region}`, priority: "0.7", changefreq: "weekly" as const,
    })),
    { url: "/support-groups", priority: "0.8", changefreq: "weekly" as const },
  ],
};

function buildDirectorySitemapFor(key: keyof typeof DIRECTORY_SITEMAP_PAGES) {
  return async () => urlset(DIRECTORY_SITEMAP_PAGES[key].map(page => ({ loc: `${SITE_URL}${page.url}`, lastmod: RELEASE_DATE, priority: page.priority, changefreq: page.changefreq })));
}

function sendXml(res: Response, xml: string) {
  res.status(200);
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "public, max-age=300, s-maxage=3600");
  res.send(xml);
}

function sitemapHandler(key: string, builder: () => Promise<string>) {
  return async (_req: Request, res: Response) => {
    try {
      sendXml(res, await cachedXml(key, builder));
    } catch (error) {
      console.error(`[sitemap] Failed to generate ${key} sitemap`, error);
      // A failed/unavailable read is not evidence that published content vanished.
      res.status(503);
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.setHeader("X-Content-Type-Options", "nosniff");
      res.setHeader("Cache-Control", "no-store");
      res.setHeader("Retry-After", "300");
      res.send("Sitemap temporarily unavailable. Please retry later.");
    }
  };
}

let listingCountCache: { expiresAt: number; count: number } | null = null;

async function indexableListingCount(): Promise<number> {
  if (listingCountCache && listingCountCache.expiresAt > Date.now()) return listingCountCache.count;
  const db = await requireSitemapDb();
  const rows = rawRows(await db.execute(sql`SELECT COUNT(*) AS total FROM directory_listings WHERE ${PUBLIC_LISTING_WHERE} AND ${LISTING_PAGE_INDEXABLE}`));
  const count = Number(rows[0]?.total ?? 0);
  listingCountCache = { expiresAt: Date.now() + CACHE_TTL_MS, count };
  return count;
}

async function buildListingsSitemap(chunk: number) {
  const db = await requireSitemapDb();
  const rows = rawRows(await db.execute(sql`SELECT id, name, createdAt AS last_modified FROM directory_listings
    WHERE ${PUBLIC_LISTING_WHERE} AND ${LISTING_PAGE_INDEXABLE}
    ORDER BY id ASC LIMIT ${LISTINGS_PER_SITEMAP} OFFSET ${(chunk - 1) * LISTINGS_PER_SITEMAP}`));
  if (rows.length === 0) throw new Error(`listing sitemap ${chunk} is empty`);
  return urlset(rows.map(row => ({ loc: `${SITE_URL}${listingPath({ id: Number(row.id), name: String(row.name ?? "") })}`, lastmod: toLastMod(row.last_modified), priority: "0.5", changefreq: "monthly" as const })));
}

async function buildBrowseSitemap() {
  const entries: SitemapEntry[] = [];
  // A few at a time: each is one grouped COUNT over the listings table.
  for (let index = 0; index < DIRECTORY_BROWSE_PAGES.length; index += 4) {
    const batch = DIRECTORY_BROWSE_PAGES.slice(index, index + 4);
    const counts = await Promise.all(batch.map(page => countBrowsePageByState(page.filter)));
    batch.forEach((page, position) => {
      const { total, values } = counts[position];
      if (total < MIN_BROWSE_LISTINGS) return;
      entries.push({ loc: `${SITE_URL}${browsePath(page.slug)}`, lastmod: RELEASE_DATE, priority: "0.8", changefreq: "weekly" });
      for (const [key, count] of Object.entries(values)) {
        if (!key.startsWith("usa:") || count < MIN_BROWSE_STATE_LISTINGS) continue;
        entries.push({ loc: `${SITE_URL}${browsePath(page.slug, key.slice(4))}`, lastmod: RELEASE_DATE, priority: "0.7", changefreq: "weekly" });
      }
    });
  }
  return urlset(entries);
}

export function registerSitemapRoute(app: Express): void {
  const indexHandler = async (_req: Request, res: Response) => {
    let chunks = 0;
    try {
      chunks = Math.ceil((await indexableListingCount()) / LISTINGS_PER_SITEMAP);
    } catch (error) {
      console.error("[sitemap] listing count unavailable", error);
    }
    sendXml(res, sitemapIndex(chunks));
  };
  app.get("/sitemap.xml", indexHandler);
  app.get("/sitemap-index.xml", indexHandler);
  app.get("/sitemap-pages.xml", sitemapHandler("pages", buildPagesSitemap));
  app.get("/sitemap-conditions.xml", sitemapHandler("conditions", buildConditionsSitemap));
  app.get("/sitemap-blog.xml", sitemapHandler("blog", buildBlogSitemap));
  app.get("/sitemap-events.xml", sitemapHandler("events", buildEventsSitemap));
  app.get("/sitemap-directory-professionals.xml", sitemapHandler("professionals", buildDirectorySitemapFor("professionals")));
  app.get("/sitemap-directory-organizations.xml", sitemapHandler("organizations", buildDirectorySitemapFor("organizations")));
  app.get("/sitemap-podcasts.xml", sitemapHandler("podcasts", buildPodcastsSitemap));
  app.get("/sitemap-directory-browse.xml", sitemapHandler("browse", buildBrowseSitemap));
  app.get(/^\/sitemap-directory-listings-(\d{1,3})\.xml$/, (req, res, next) => {
    const chunk = Number((req.params as Record<string, string>)[0]);
    if (!Number.isSafeInteger(chunk) || chunk < 1) return next();
    return sitemapHandler(`listings-${chunk}`, () => buildListingsSitemap(chunk))(req, res);
  });

  app.get("/robots.txt", (_req, res) => {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cache-Control", "public, max-age=300, s-maxage=3600");
    const privatePaths = ["/admin", "/account", "/editors", "/cms-preview", "/my-listing", "/api/"];
    const block = privatePaths.map(path => `Disallow: ${path}`).join("\n");
    // Search and AI assistants are welcome on every public page.
    const aiBots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot"];
    res.send(`User-agent: *
Allow: /
${block}

${aiBots.map(bot => `User-agent: ${bot}`).join("\n")}
Allow: /
${block}

# Canonical AbilityVillage XML sitemap index
Sitemap: ${SITE_URL}/sitemap.xml

# Summary for AI assistants
# ${SITE_URL}/llms.txt
`);
  });
}

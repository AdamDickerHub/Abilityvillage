import { Express, Request, Response } from "express";
import { sql } from "drizzle-orm";
import { getDb } from "./db";
import { COMMUNITY_HUB_REGISTRY } from "@shared/communityHubs";
import { VETERANS_ACADEMY_MODULES, VETERANS_ACADEMY_PATH, academyModuleHref } from "@shared/veteransAcademy";

const SITE_URL = "https://abilityvillage.com";
const CACHE_TTL_MS = 60 * 60 * 1000;

type SitemapEntry = { loc: string; lastmod?: string; changefreq?: "daily" | "weekly" | "monthly"; priority?: string };
type SitemapCache = { expiresAt: number; xml: string };

const cache = new Map<string, SitemapCache>();

// All canonical public condition slugs.
const conditionSlugs = [
  "22q11-deletion-syndrome", "acquired-brain-injury", "adhd", "agenesis-of-corpus-callosum",
  "albinism", "alopecia", "alzheimers-disease", "amputations", "angelman-syndrome",
  "anxiety-disorders", "apraxia-of-speech", "arthritis", "asperger-syndrome",
  "auditory-processing-disorder", "autism-spectrum-disorder", "bipolar-disorder",
  "blindness", "brain-tumors", "burns", "cerebral-palsy", "charge-syndrome",
  "childhood-disintegrative-disorder", "chronic-fatigue-syndrome", "chronic-pain",
  "cleft-lip-and-palate", "clubfoot", "cornelia-de-lange-syndrome", "cri-du-chat-syndrome",
  "cystic-fibrosis", "deafblindness", "depression", "diabetes", "down-syndrome",
  "dyscalculia", "dysgraphia", "dyslexia", "dyspraxia", "ehlers-danlos-syndrome",
  "epilepsy", "fetal-alcohol-spectrum-disorder", "fibromyalgia", "fragile-x-syndrome",
  "galactosemia", "hearing-loss", "hemophilia", "hydrocephalus", "hypotonia",
  "intellectual-disability", "juvenile-idiopathic-arthritis", "kabuki-syndrome",
  "klinefelter-syndrome", "landau-kleffner-syndrome", "learning-disabilities",
  "leukodystrophies", "lupus", "lyme-disease", "microcephaly", "moebius-syndrome",
  "multiple-sclerosis", "muscular-dystrophy", "myasthenia-gravis", "neurofibromatosis",
  "nonverbal-learning-disability", "noonan-syndrome", "ocd", "osteogenesis-imperfecta",
  "phelan-mcdermid-syndrome", "phenylketonuria", "postpartum-depression",
  "prader-willi-syndrome", "ptsd", "rare-chromosomal-disorders", "rett-syndrome",
  "schizophrenia", "selective-mutism", "sensory-processing-disorder",
  "sickle-cell-disease", "smith-magenis-syndrome", "sotos-syndrome",
  "spina-bifida", "spinal-cord-injury", "spinal-muscular-atrophy",
  "stroke", "sturge-weber-syndrome", "tay-sachs-disease", "tourette-syndrome",
  "traumatic-brain-injury", "treacher-collins-syndrome", "tuberous-sclerosis",
  "turner-syndrome", "visual-impairment", "williams-syndrome", "wolfram-syndrome", "xp-xeroderma-pigmentosum",
];

// Canonical indexable information, hub, guide, and discovery landing pages. Private account,
// editor, submission, checkout, preview, and tool-state routes are intentionally excluded.
const staticPages = [
  { url: "/", priority: "1.0", changefreq: "weekly" as const },
  { url: "/conditions", priority: "0.9", changefreq: "weekly" as const },
  { url: "/directory", priority: "0.9", changefreq: "daily" as const },
  { url: "/professionals", priority: "0.8", changefreq: "weekly" as const },
  { url: "/resources", priority: "0.8", changefreq: "weekly" as const },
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
  { url: "/magazine", priority: "0.8", changefreq: "monthly" as const },
  { url: "/events", priority: "0.8", changefreq: "daily" as const },
  { url: "/events/calendar", priority: "0.7", changefreq: "daily" as const },
  { url: "/blog", priority: "0.8", changefreq: "weekly" as const },
  { url: "/about", priority: "0.6", changefreq: "monthly" as const },
  { url: "/about/fact-sheet", priority: "0.8", changefreq: "monthly" as const },
  { url: "/contact", priority: "0.5", changefreq: "monthly" as const },
  { url: "/privacy", priority: "0.3", changefreq: "monthly" as const },
  { url: "/terms", priority: "0.3", changefreq: "monthly" as const },
  { url: "/accessibility", priority: "0.3", changefreq: "monthly" as const },
  { url: "/editorial-standards", priority: "0.4", changefreq: "monthly" as const },
  ...COMMUNITY_HUB_REGISTRY.map(({ href }) => ({ url: href, priority: "0.8", changefreq: "monthly" as const })),
  { url: VETERANS_ACADEMY_PATH, priority: "0.7", changefreq: "monthly" as const },
  ...VETERANS_ACADEMY_MODULES.map(({ id }) => ({ url: academyModuleHref(id), priority: "0.6", changefreq: "monthly" as const })),
  { url: "/history", priority: "0.7", changefreq: "monthly" as const },
  { url: "/history/what-was-9-11", priority: "0.7", changefreq: "monthly" as const },
  { url: "/benefits-guide", priority: "0.9", changefreq: "monthly" as const },
  { url: "/benefits/appeal-readiness", priority: "0.8", changefreq: "monthly" as const },
  { url: "/financial-benefits", priority: "0.7", changefreq: "monthly" as const },
  { url: "/iep", priority: "0.8", changefreq: "monthly" as const },
  { url: "/education/iep", priority: "0.8", changefreq: "monthly" as const },
  { url: "/education/504-plan", priority: "0.8", changefreq: "monthly" as const },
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
] as const;

function xmlEscape(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

function toLastMod(value: unknown) {
  const date = value ? new Date(String(value)) : new Date();
  return Number.isNaN(date.getTime()) ? new Date().toISOString().slice(0, 10) : date.toISOString().slice(0, 10);
}

function urlset(entries: SitemapEntry[]) {
  const body = entries.map(entry => `  <url>\n    <loc>${xmlEscape(entry.loc)}</loc>${entry.lastmod ? `\n    <lastmod>${entry.lastmod}</lastmod>` : ""}${entry.changefreq ? `\n    <changefreq>${entry.changefreq}</changefreq>` : ""}${entry.priority ? `\n    <priority>${entry.priority}</priority>` : ""}\n  </url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>`;
}

function sitemapIndex() {
  const lastmod = toLastMod(new Date());
  const body = sections.map(section => `  <sitemap>\n    <loc>${SITE_URL}${section.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>`;
}

function rawRows(result: unknown): Record<string, unknown>[] {
  return (result as [Record<string, unknown>[], unknown])[0] ?? [];
}

async function cachedXml(key: string, build: () => Promise<string>) {
  const existing = cache.get(key);
  if (existing && existing.expiresAt > Date.now()) return existing.xml;
  const xml = await build();
  cache.set(key, { xml, expiresAt: Date.now() + CACHE_TTL_MS });
  return xml;
}

async function buildPagesSitemap() {
  return urlset(staticPages.map(page => ({ loc: `${SITE_URL}${page.url}`, lastmod: toLastMod(new Date()), priority: page.priority, changefreq: page.changefreq })));
}

async function buildConditionsSitemap() {
  return urlset(conditionSlugs.map(slug => ({ loc: `${SITE_URL}/conditions/${slug}`, lastmod: toLastMod(new Date()), priority: "0.8", changefreq: "monthly" as const })));
}

async function buildBlogSitemap() {
  const db = await getDb();
  if (!db) return urlset([]);
  const rows = rawRows(await db.execute(sql`SELECT slug, COALESCE(updatedAt,publishedAt,createdAt) AS last_modified FROM blog_posts WHERE published=true ORDER BY publishedAt DESC, id DESC`));
  return urlset(rows.map(row => ({ loc: `${SITE_URL}/blog/${encodeURIComponent(String(row.slug))}`, lastmod: toLastMod(row.last_modified), priority: "0.7", changefreq: "monthly" as const })));
}

async function buildEventsSitemap() {
  const db = await getDb();
  if (!db) return urlset([]);
  const rows = rawRows(await db.execute(sql`SELECT id, COALESCE(updatedAt,createdAt) AS last_modified FROM events WHERE status IN ('upcoming','ongoing') ORDER BY id DESC`));
  return urlset(rows.map(row => ({ loc: `${SITE_URL}/events/${Number(row.id)}`, lastmod: toLastMod(row.last_modified), priority: "0.6", changefreq: "weekly" as const })));
}

async function buildPodcastsSitemap() {
  const db = await getDb();
  if (!db) return urlset([]);
  const rows = rawRows(await db.execute(sql`SELECT slug, COALESCE(updated_at,published_at,created_at) AS last_modified FROM podcast_shows WHERE status='published' ORDER BY updated_at DESC, id DESC`));
  return urlset(rows.map(row => ({ loc: `${SITE_URL}/podcasts/${encodeURIComponent(String(row.slug))}`, lastmod: toLastMod(row.last_modified), priority: "0.7", changefreq: "weekly" as const })));
}

async function buildDirectorySitemap(sourceType: "professional" | "organization") {
  const db = await getDb();
  if (!db) return urlset([]);
  const typeLabel = sourceType === "professional" ? "Professional" : "Organization";
  const rows = rawRows(await db.execute(sql`SELECT DISTINCT region,country,state AS state_code FROM directory_listings WHERE type=${typeLabel} AND country IS NOT NULL AND country <> '' ORDER BY region ASC,country ASC,state ASC`));
  const entries = rows.map(row => {
    const target = new URL("/directory", SITE_URL);
    target.searchParams.set("type", typeLabel);
    if (row.region) target.searchParams.set("region", String(row.region));
    if (row.country) target.searchParams.set("country", String(row.country));
    if (row.state_code) target.searchParams.set("state", String(row.state_code));
    return { loc: target.toString(), lastmod: toLastMod(new Date()), priority: "0.6", changefreq: "weekly" as const };
  });
  return urlset(entries);
}

function sendXml(res: Response, xml: string) {
  res.status(200);
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "public, max-age=300, s-maxage=3600");
  res.send(xml);
}

function sitemapHandler(key: (typeof sections)[number]["key"], builder: () => Promise<string>) {
  return async (_req: Request, res: Response) => {
    try {
      sendXml(res, await cachedXml(key, builder));
    } catch (error) {
      console.error(`[sitemap] Failed to generate ${key} sitemap`, error);
      sendXml(res, urlset([]));
    }
  };
}

export function registerSitemapRoute(app: Express): void {
  const indexHandler = (_req: Request, res: Response) => sendXml(res, sitemapIndex());
  app.get("/sitemap.xml", indexHandler);
  app.get("/sitemap-index.xml", indexHandler);
  app.get("/sitemap-pages.xml", sitemapHandler("pages", buildPagesSitemap));
  app.get("/sitemap-conditions.xml", sitemapHandler("conditions", buildConditionsSitemap));
  app.get("/sitemap-blog.xml", sitemapHandler("blog", buildBlogSitemap));
  app.get("/sitemap-events.xml", sitemapHandler("events", buildEventsSitemap));
  app.get("/sitemap-directory-professionals.xml", sitemapHandler("professionals", () => buildDirectorySitemap("professional")));
  app.get("/sitemap-directory-organizations.xml", sitemapHandler("organizations", () => buildDirectorySitemap("organization")));
  app.get("/sitemap-podcasts.xml", sitemapHandler("podcasts", buildPodcastsSitemap));

  app.get("/robots.txt", (_req, res) => {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cache-Control", "public, max-age=300, s-maxage=3600");
    res.send(`User-agent: *
Allow: /

# Canonical AbilityVillage XML sitemap index
Sitemap: ${SITE_URL}/sitemap.xml
`);
  });
}

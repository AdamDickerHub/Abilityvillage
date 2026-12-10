import { and, eq, inArray, isNull, lte, or, sql } from "drizzle-orm";
import { DIRECTORY_BROWSE_BY_SLUG, STATE_BY_SLUG, listingIdFromParam } from "../shared/directoryPages";
import { PUBLIC_LISTING_WHERE } from "./directoryPublic";
import { blogPosts, cmsPages, events, podcastEpisodes, podcastShows } from "../drizzle/schema";
import type { BlogPost, CmsPage, Event } from "../drizzle/schema";
import { getConditionBySlug, type Condition } from "../client/src/data/conditions";
import { getHubCrisisGuide } from "../client/src/data/hubCrisisGuides";
import { VETERANS_CIVILIAN_GUIDES } from "../client/src/data/veteransCivilianGuides";
import { VETERANS_FAMILY_REINTEGRATION_GUIDES } from "../client/src/data/veteransFamilyReintegrationGuides";
import { VETERANS_EXTENDED_SUPPORT_GUIDES } from "../client/src/data/veteransExtendedSupportGuides";
import { CLIENT_DYNAMIC_ROUTES, CLIENT_STATIC_ROUTES } from "../shared/clientRouteRegistry";
import { getOnePagerAudience } from "../shared/onePagerAudiences";
import { getRobotsPolicy } from "../shared/publicIndexingPolicy";
import { getVeteransAcademyMetadata } from "../shared/veteransAcademyMetadata";
import { getSelfAdvocacyLearningMetadata } from "../shared/selfAdvocacyLearning";
import { getDb } from "./db";

/** Selected public fields only: never include author IDs, preview data or sections. */
export type PublicCmsPage = Pick<CmsPage,
  "id" | "slug" | "title" | "seoTitle" | "metaDescription" | "canonicalUrl" |
  "indexable" | "followLinks" | "ogTitle" | "ogDescription" | "socialImage"
>;
export type PublicBlogPost = Pick<BlogPost,
  "id" | "slug" | "title" | "excerpt" | "coverImage" | "author" | "publishedAt"
>;
export type PublicEvent = Pick<Event,
  "id" | "title" | "description" | "organizer" | "dateStart" | "dateEnd" |
  "timeDisplay" | "dateDisplay" | "location" | "city" | "state" | "country" |
  "isVirtual" | "isHybrid" | "eventType" | "isFree" | "priceDisplay" |
  "website" | "registrationUrl"
>;

export type PublicPageResponse = {
  status: 200 | 404 | 503;
  kind: "static" | "condition" | "condition-pack" | "event" | "blog" | "cms" | "not-found" | "temporary";
  /** Normalized pathname only; request query strings/tokens are never returned. */
  pathname: string;
  robots?: string;
  condition?: Condition;
  event?: PublicEvent;
  blog?: PublicBlogPost;
  page?: PublicCmsPage;
  title?: string;
  description?: string;
  canonicalUrl?: string;
};

export type PublicPageResponseDependencies = {
  /** A null database is unavailable, NOT an authoritative absent record. */
  getDb?: typeof getDb;
  now?: () => Date;
  /** Bounds the HTML wait; timeout does not cancel the shared DB connection. */
  timeoutMs?: number;
};

const staticRoutes: ReadonlySet<string> = new Set(CLIENT_STATIC_ROUTES);
const parameterRoutes = CLIENT_DYNAMIC_ROUTES.map(route => route.split("/").slice(1));

function normalizePath(requestUrl: string): string | undefined {
  try {
    // Express origin-form requests begin with '/': '//foo' is a path, not a host.
    const url = requestUrl.startsWith("/")
      ? new URL(`https://abilityvillage.com${requestUrl}`)
      : new URL(requestUrl || "/", "https://abilityvillage.com");
    if (url.protocol !== "https:" && url.protocol !== "http:") return undefined;
    const segments = url.pathname.split("/").map(segment => decodeURIComponent(segment));
    // Encoded separators must not introduce a different route/record identifier.
    if (segments.some(segment => /[/\\\u0000-\u001f\u007f]/.test(segment))) return undefined;
    return segments.join("/").replace(/\/$/, "") || "/";
  } catch {
    return undefined;
  }
}

function matchParameterRoute(pathname: string): string | undefined {
  const parts = pathname.split("/").slice(1);
  for (const route of parameterRoutes) {
    if (parts.length === route.length && route.every((part, index) => part.startsWith(":") ? Boolean(parts[index]) : part === parts[index])) {
      return `/${route.join("/")}`;
    }
  }
  return undefined;
}

const eventSelection = {
  id: events.id, title: events.title, description: events.description, organizer: events.organizer,
  dateStart: events.dateStart, dateEnd: events.dateEnd, timeDisplay: events.timeDisplay,
  dateDisplay: events.dateDisplay, location: events.location, city: events.city,
  state: events.state, country: events.country, isVirtual: events.isVirtual, isHybrid: events.isHybrid,
  eventType: events.eventType, isFree: events.isFree, priceDisplay: events.priceDisplay,
  website: events.website, registrationUrl: events.registrationUrl,
};
const blogSelection = {
  id: blogPosts.id, slug: blogPosts.slug, title: blogPosts.title, excerpt: blogPosts.excerpt,
  coverImage: blogPosts.coverImage, author: blogPosts.author, publishedAt: blogPosts.publishedAt,
};
const cmsSelection = {
  id: cmsPages.id, slug: cmsPages.slug, title: cmsPages.title, seoTitle: cmsPages.seoTitle,
  metaDescription: cmsPages.metaDescription, canonicalUrl: cmsPages.canonicalUrl,
  indexable: cmsPages.indexable, followLinks: cmsPages.followLinks, ogTitle: cmsPages.ogTitle,
  ogDescription: cmsPages.ogDescription, socialImage: cmsPages.socialImage,
};

/** Re-project mock/adapter results as well, preventing an accidental full-row leak. */
function pickPublic<T extends object, K extends keyof T>(record: T, keys: readonly K[]): Pick<T, K> {
  return Object.fromEntries(keys.map(key => [key, record[key]])) as Pick<T, K>;
}

/**
 * Dependency-injected, read-only classifier. Intended to run AFTER existing
 * Express API/static/storage/approved-redirect handlers, before SPA HTML fallback.
 * Route existence never grants access and never implies indexability.
 */
export function createPublicPageResponseResolver(dependencies: PublicPageResponseDependencies = {}) {
  const database = dependencies.getDb ?? getDb;
  const now = dependencies.now ?? (() => new Date());
  const timeoutMs = dependencies.timeoutMs ?? 8_000;
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) throw new Error("Public HTML timeout must be positive and finite.");

  return async function resolvePublicPageResponse(requestUrl: string): Promise<PublicPageResponse> {
    const pathname = normalizePath(requestUrl);
    const responsePath = pathname && getRobotsPolicy(pathname) === "noindex, nofollow"
      ? matchParameterRoute(pathname) ?? `/${pathname.split("/")[1]}` : pathname ?? "/404";
    const notFound = (): PublicPageResponse => ({ status: 404, kind: "not-found", pathname: responsePath, robots: getRobotsPolicy(pathname ?? "/404") ?? "noindex, follow" });
    if (!pathname || pathname === "/404") return notFound();
    const robots = getRobotsPolicy(pathname);
    const staticPage = (): PublicPageResponse => ({ status: 200, kind: "static", pathname: responsePath, ...(robots ? { robots } : {}) });

    // Match every real literal route FIRST, including private shells and redirects.
    // No CMS, token, authentication, or private table query can precede this.
    if (staticRoutes.has(pathname)) return staticPage();
    // Missing asset-like paths must never enter the single-slug CMS fallback.
    if (/\.[a-z0-9]{1,12}$/i.test(pathname) || /(?:^|\/)\.[^/]+/.test(pathname)) return notFound();

    const route = matchParameterRoute(pathname);
    const parts = pathname.split("/").slice(1);
    const slug = parts[1];

    if (route === "/conditions/:slug" || route === "/conditions/:slug/resource-pack" || route === "/condition/:slug" || route === "/condition/:slug/directory/:type") {
      const condition = getConditionBySlug(slug);
      if (!condition) return notFound();
      // First runtime record wins for duplicate slugs, exactly as in the client.
      if (route.startsWith("/condition/")) return staticPage();
      return { status: 200, kind: route.endsWith("/resource-pack") ? "condition-pack" : "condition", pathname, condition, title: condition.name, description: condition.overview };
    }

    // Private parameter routes are existing client-only shells: do not look up a
    // bearer token, preview, person, claim or authenticated content on the server.
    if (robots === "noindex, nofollow") return route ? staticPage() : notFound();

    if (route === "/about/one-pager/:audience") {
      const audience = getOnePagerAudience(parts[2]);
      return audience ? { ...staticPage(), title: audience.title, description: audience.description } : notFound();
    }
    if (route === "/veterans/ai-transition/academy/:moduleId") {
      const academy = getVeteransAcademyMetadata(pathname);
      return academy && !academy.noindex ? { ...staticPage(), title: academy.title, description: academy.description } : notFound();
    }
    if (route === "/self-advocates/learning/:chapter") {
      const learning = getSelfAdvocacyLearningMetadata(pathname);
      return learning && !learning.noindex ? { ...staticPage(), title: learning.title, description: learning.description } : notFound();
    }
    if (route === "/:hub/crisis-support" || route === "/:hub/crisis-situations") {
      const guide = getHubCrisisGuide(parts[0]);
      return guide ? { ...staticPage(), title: `${guide.hubName}: Crisis Support & Safety Plan`, description: guide.description } : notFound();
    }
    const guideRegistry = route === "/veterans/civilian-transition/:slug" ? VETERANS_CIVILIAN_GUIDES
      : route === "/veterans/family-reintegration/:slug" ? VETERANS_FAMILY_REINTEGRATION_GUIDES
      : route === "/veterans/everyday-support/:slug" ? VETERANS_EXTENDED_SUPPORT_GUIDES : undefined;
    if (guideRegistry) {
      const guide = guideRegistry.find(item => item.slug === parts[2]);
      return guide ? { ...staticPage(), title: guide.title, description: guide.description } : notFound();
    }

    if (route === "/directory/:slug" || route === "/directory/:slug/:state") {
      const page = DIRECTORY_BROWSE_BY_SLUG.get(parts[1]);
      const state = route === "/directory/:slug/:state" ? STATE_BY_SLUG.get(parts[2]) : undefined;
      if (!page || (route === "/directory/:slug/:state" && !state)) return notFound();
      return { ...staticPage(), title: `${page.label}${state ? ` in ${state.name}` : ""}`, description: page.intro };
    }
    const listingId = route === "/directory/listing/:idSlug" ? listingIdFromParam(parts[2]) : undefined;
    if (route === "/directory/listing/:idSlug" && !listingId) return notFound();

    const isEvent = route === "/events/:id";
    const isBlog = route === "/blog/:slug";
    const isPodcast = route === "/podcasts/:slug" || route === "/podcasts/:showSlug/episodes/:episodeSlug";
    // cms.pageInput requires lowercase hyphen-delimited words; no such record
    // can exist for malformed slugs. Real legacy literal routes already won.
    const isCms = !route && parts.length === 1 && parts[0].length <= 256 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(parts[0]);
    if (isEvent && (!/^[1-9]\d*$/.test(slug) || !Number.isSafeInteger(Number(slug)))) return notFound();
    if ((isBlog || isPodcast) && (slug.length > 256 || (parts[3]?.length ?? 0) > 256)) return notFound();
    if (!isEvent && !isBlog && !isPodcast && !isCms && !listingId) return route ? staticPage() : notFound();

    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const read = async (): Promise<PublicPageResponse> => {
        const db = await database();
        if (!db) throw new Error("Public database unavailable");
        if (listingId) {
          const result = await db.execute(sql`SELECT name FROM directory_listings WHERE id = ${listingId} AND ${PUBLIC_LISTING_WHERE} LIMIT 1`) as unknown;
          const rows = Array.isArray(result) && Array.isArray(result[0]) ? result[0] as Array<{ name?: unknown }> : [];
          if (!rows[0]) return notFound();
          return { ...staticPage(), title: String(rows[0].name ?? "").trim() };
        }
        if (isEvent) {
          // Exact public getById statuses; never reuse list(), which writes lazy expiry.
          const [row] = await db.select(eventSelection).from(events)
            .where(and(eq(events.id, Number(slug)), inArray(events.status, ["upcoming", "past"]))).limit(1);
          if (!row) return notFound();
          const event = pickPublic(row, Object.keys(eventSelection) as (keyof PublicEvent)[]);
          return { status: 200, kind: "event", pathname, event, title: event.title, ...(event.description ? { description: event.description } : {}) };
        }
        if (isBlog) {
          const [row] = await db.select(blogSelection).from(blogPosts)
            .where(and(eq(blogPosts.slug, slug), eq(blogPosts.published, true))).limit(1);
          if (!row) return notFound();
          const blog = pickPublic(row, Object.keys(blogSelection) as (keyof PublicBlogPost)[]);
          return { status: 200, kind: "blog", pathname, blog, title: blog.title, ...(blog.excerpt ? { description: blog.excerpt } : {}) };
        }
        if (isPodcast) {
          const [show] = await db.select({ id: podcastShows.id, title: podcastShows.title, description: podcastShows.officialDescription })
            .from(podcastShows).where(and(eq(podcastShows.slug, slug), eq(podcastShows.status, "published"))).limit(1);
          if (!show) return notFound();
          if (route === "/podcasts/:showSlug/episodes/:episodeSlug") {
            const [episode] = await db.select({ title: podcastEpisodes.title, description: podcastEpisodes.publisherSummary })
              .from(podcastEpisodes).where(and(eq(podcastEpisodes.showId, show.id), eq(podcastEpisodes.slug, parts[3]), eq(podcastEpisodes.status, "published"))).limit(1);
            if (!episode) return notFound();
            return { ...staticPage(), title: episode.title, ...(episode.description ? { description: episode.description } : {}) };
          }
          return { ...staticPage(), title: show.title, ...(show.description ? { description: show.description } : {}) };
        }
        // EXACT cms.publicPage visibility: published OR due-scheduled, nondeleted.
        // No publishedAt cutoff exists in that query; adding one would hide live pages.
        const [row] = await db.select(cmsSelection).from(cmsPages).where(and(
          eq(cmsPages.slug, parts[0]), isNull(cmsPages.deletedAt),
          or(eq(cmsPages.status, "published"), and(eq(cmsPages.status, "scheduled"), lte(cmsPages.scheduledAt, now())))
        )).limit(1);
        if (!row) return notFound();
        const page = pickPublic(row, Object.keys(cmsSelection) as (keyof PublicCmsPage)[]);
        return {
          status: 200, kind: "cms", pathname, page,
          robots: robots ?? `${page.indexable ? "index" : "noindex"}, ${page.followLinks ? "follow" : "nofollow"}`,
          title: page.seoTitle || page.title,
          ...(page.metaDescription ? { description: page.metaDescription } : {}),
          ...(page.canonicalUrl ? { canonicalUrl: page.canonicalUrl } : {}),
        };
      };
      const timeout = new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error("Public HTML read timed out")), timeoutMs);
      });
      return await Promise.race([read(), timeout]);
    } catch {
      // Deliberately do not log URLs, DB errors, SQL, connection strings, or tokens.
      // No automatic retries or reconnect mutations; a later request may recover.
      return { status: 503, kind: "temporary", pathname };
    } finally {
      if (timer) clearTimeout(timer);
    }
  };
}

/**
 * Public integration contract:
 * getPublicPageResponse(requestUrl: string): Promise<PublicPageResponse>
 * 200 = existing route/authorized public record; 404 = confirmed miss;
 * 503 = unavailable/failed/timed-out public database read, never fabricated absence.
 */
export const getPublicPageResponse: (requestUrl: string) => Promise<PublicPageResponse> = createPublicPageResponseResolver();

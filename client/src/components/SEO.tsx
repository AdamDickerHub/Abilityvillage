import { SEO_KEYWORD_OVERRIDES } from "@shared/seoKeywordTitles";
import { useEffect } from "react";
import { getHubPageTitles } from "@shared/hubTitles";
import { getHubWebsiteSummaryForRoot as getHubWebsiteContentForRoot } from "@shared/hubWebsiteIndex";
import { CANONICAL_SITE_ORIGIN, getCanonicalUrl } from "@shared/canonicalUrl";
import { getRobotsPolicy } from "@shared/publicIndexingPolicy";
import { getHubShareCard } from "@shared/hubShareCards";

interface SEOProps {
  title?: string;
  /** Preserve a page's existing custom title branding when needed. */
  titleSuffix?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  url?: string;
  type?: "website" | "article";
  keywords?: string;
  breadcrumbs?: Array<{ name: string; url: string }>;
  jsonLd?: object | object[];
  /** Update a homepage preview without removing its own structured data. */
  preserveExistingJsonLd?: boolean;
  noindex?: boolean;
  /** Defaults to follow on public pages and nofollow when noindex is requested. */
  followLinks?: boolean;
}

const DEFAULT_TITLE = "Ability Village | Disability & Special Needs Support";
const DEFAULT_DESC = "Find verified professionals, organizations, and resources for disability and special needs support across 100+ countries. Covering 120+ conditions worldwide.";
const DEFAULT_IMAGE = "https://abilityvillage.com/manus-storage/ability-village-link-preview_aa85d366.jpg";
const SITE_URL = CANONICAL_SITE_ORIGIN;

// Search results show about 60 title and 155 description characters.
function cutAtWord(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:–—-]+$/, "")}…`;
}

export function fitTitle(title: string, suffix = "Ability Village") {
  if (title.length <= 60) return title;
  // Drop a trailing "| Ability Village…" brand tail first; Google shows the site name anyway.
  const bare = title.replace(/\s*[|·–—]\s*Ability Village.*$/i, "").replace(new RegExp(`\\s*[|·–—-]\\s*${suffix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`), "");
  return cutAtWord(bare, 60);
}

export function fitDescription(description: string) {
  // Very short descriptions read poorly in search results; add plain context.
  if (description.trim().length < 70) {
    const base = description.trim().replace(/[.\s]*$/, "");
    return `${base}. Plain-language guidance, resources and next steps from Ability Village.`;
  }
  if (description.length <= 155) return description;
  const sentences = description.match(/[^.!?]+[.!?]+/g) ?? [];
  let out = "";
  for (const sentence of sentences) {
    if ((out + sentence).trim().length > 155) break;
    out += sentence;
  }
  return out.trim().length >= 70 ? out.trim() : cutAtWord(description, 155);
}

const humanize = (segment: string) => decodeURIComponent(segment).replace(/[-_]+/g, " ").replace(/\b\w/g, c => c.toUpperCase());

function autoBreadcrumbs(pathname: string, pageTitle: string): Array<{ name: string; url: string }> {
  const parts = pathname.split("/").filter(Boolean);
  if (!parts.length) return [];
  return parts.map((part, index) => {
    const url = `/${parts.slice(0, index + 1).join("/")}`;
    const isLast = index === parts.length - 1;
    const hubName = getHubPageTitles(url)?.menuLabel as string | undefined;
    const name = isLast ? pageTitle.replace(/\s*[|·–—]\s*Ability Village.*$/i, "") : hubName ?? humanize(part);
    return { name, url };
  });
}

export default function SEO({ title, titleSuffix = "Ability Village", description, image, imageAlt, imageWidth = 1200, imageHeight = 630, url, type = "website", keywords, breadcrumbs, jsonLd, preserveExistingJsonLd = false, noindex = false, followLinks }: SEOProps) {
  const requestUrl = typeof window === "undefined" ? undefined : window.location.href;
  const fullUrl = getCanonicalUrl(url, requestUrl);
  const resolvedMetadataPath = new URL(fullUrl).pathname;
  const pageTitles = getHubPageTitles(resolvedMetadataPath);
  const hubWebsite = getHubWebsiteContentForRoot(resolvedMetadataPath);
  const keywordOverride = SEO_KEYWORD_OVERRIDES[resolvedMetadataPath];
  const fullTitle = fitTitle(keywordOverride?.title ?? pageTitles?.seoTitle ?? (title ? `${title} | ${titleSuffix}` : DEFAULT_TITLE), titleSuffix);
  const fullDesc = fitDescription(keywordOverride?.description ?? description ?? DEFAULT_DESC);
  // A hub with an ad series shares that series' 1200x628 card (shared/hubShareCards.ts).
  const shareCard = getHubShareCard(resolvedMetadataPath);
  const fullImage = shareCard?.src ?? hubWebsite?.image ?? image ?? DEFAULT_IMAGE;
  const fullImageAlt = shareCard?.alt ?? hubWebsite?.imageAlt ?? imageAlt ?? `${fullTitle} preview`;
  const effectiveImageWidth = shareCard?.width ?? (hubWebsite ? (hubWebsite.imageWidth ?? 1440) : imageWidth);
  const effectiveImageHeight = shareCard?.height ?? (hubWebsite ? (hubWebsite.imageHeight ?? 960) : imageHeight);
  const fullSiteName = hubWebsite ? `Ability Village · ${hubWebsite.name}` : "Ability Village";
  // Privacy follows the actual workspace URL, never a caller's public canonical.
  const requestPath = typeof window === "undefined"
    ? resolvedMetadataPath
    : `${window.location.pathname}${window.location.search}`;
  const pageRobots = `${noindex ? "noindex" : "index"}, ${(followLinks ?? !noindex) ? "follow" : "nofollow"}`;
  const robotsPolicy = getRobotsPolicy(requestPath) ?? pageRobots;

  const schemas: object[] = [];
  // BreadcrumbList
  // Every page gets a breadcrumb trail; pages that don't pass one get it from the URL.
  const effectiveBreadcrumbs = breadcrumbs && breadcrumbs.length > 0 ? breadcrumbs : autoBreadcrumbs(resolvedMetadataPath, fullTitle);
  if (effectiveBreadcrumbs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
        ...effectiveBreadcrumbs.map((crumb, i) => ({
          "@type": "ListItem",
          "position": i + 2,
          "name": crumb.name,
          "item": crumb.url.startsWith("http") ? crumb.url : `${SITE_URL}${crumb.url}`,
        })),
      ],
    });
  }

  // Additional custom JSON-LD
  if (jsonLd) {
    if (Array.isArray(jsonLd)) schemas.push(...jsonLd);
    else schemas.push(jsonLd);
  }


  // Server rendering: hand the page's head data to the renderer (see
  // client/src/entry-server.tsx) so crawlers get the real title and schema.
  const ssrHeadSink = typeof window === "undefined" ? (globalThis as { __avSsrHead?: (head: Record<string, unknown>) => void }).__avSsrHead : undefined;
  if (ssrHeadSink) ssrHeadSink({ title: fullTitle, description: fullDesc, canonical: fullUrl, image: fullImage, imageAlt: fullImageAlt, imageWidth: effectiveImageWidth, imageHeight: effectiveImageHeight, type, siteName: fullSiteName, robots: robotsPolicy, keywords, schemas });

  useEffect(() => { // eslint-disable-line react-hooks/exhaustive-deps
    // Title
    document.title = fullTitle;

    // Helper to set or create a meta tag
    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr.split("=")[0], attr.split("=")[1]?.replace(/"/g, "") ?? attr);
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
    };

    // Standard meta
    setMeta('meta[name="description"]', 'name=description', fullDesc);
    if (keywords) setMeta('meta[name="keywords"]', 'name=keywords', keywords);
    setMeta('meta[name="robots"]', 'name=robots', robotsPolicy);

    // Open Graph
    setMeta('meta[property="og:title"]', 'property=og:title', fullTitle);
    setMeta('meta[property="og:description"]', 'property=og:description', fullDesc);
    setMeta('meta[property="og:image"]', 'property=og:image', fullImage);
    setMeta('meta[property="og:url"]', 'property=og:url', fullUrl);
    setMeta('meta[property="og:type"]', 'property=og:type', type);
    setMeta('meta[property="og:site_name"]', 'property=og:site_name', fullSiteName);

    // Twitter Card
    setMeta('meta[name="twitter:card"]', 'name=twitter:card', "summary_large_image");
    setMeta('meta[name="twitter:title"]', 'name=twitter:title', fullTitle);
    setMeta('meta[name="twitter:description"]', 'name=twitter:description', fullDesc);
    setMeta('meta[name="twitter:image"]', 'name=twitter:image', fullImage);
    setMeta('meta[name="twitter:site"]', 'name=twitter:site', "@Ability Village");
    setMeta('meta[name="twitter:creator"]', 'name=twitter:creator', "@Ability Village");
    // Ensure og:image is absolute URL
    const absoluteImage = fullImage.startsWith("http") ? fullImage : `${SITE_URL}${fullImage}`;
    setMeta('meta[property="og:image"]', 'property=og:image', absoluteImage);
    setMeta('meta[property="og:image:alt"]', 'property=og:image:alt', fullImageAlt);
    setMeta('meta[property="og:image:width"]', 'property=og:image:width', String(effectiveImageWidth));
    setMeta('meta[property="og:image:height"]', 'property=og:image:height', String(effectiveImageHeight));
    setMeta('meta[property="og:locale"]', 'property=og:locale', "en_US");
    setMeta('meta[name="twitter:image"]', 'name=twitter:image', absoluteImage);
    setMeta('meta[name="twitter:image:alt"]', 'name=twitter:image:alt', fullImageAlt);

    // Canonical
    const canonicals = document.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]');
    let canonical = canonicals.item(0);
    canonicals.forEach(el => { if (el !== canonical) el.remove(); });
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", fullUrl);

    // Remove any previously injected JSON-LD scripts from this component
    if (!preserveExistingJsonLd) document.querySelectorAll('script[data-av-jsonld]').forEach(el => el.remove());

    // Inject all schemas
    schemas.forEach(schema => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-av-jsonld", "true");
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [fullTitle, fullDesc, fullImage, fullImageAlt, effectiveImageWidth, effectiveImageHeight, fullSiteName, fullUrl, type, keywords, robotsPolicy, preserveExistingJsonLd]);

  return null;
}

import { useEffect } from "react";
import { getHubPageTitles } from "@shared/hubTitles";
import { getHubWebsiteContentForRoot } from "@shared/hubWebsiteContent";
import { CANONICAL_SITE_ORIGIN, getCanonicalUrl } from "@shared/canonicalUrl";
import { getRobotsPolicy } from "@shared/publicIndexingPolicy";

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

export default function SEO({ title, titleSuffix = "Ability Village", description, image, imageAlt, imageWidth = 1200, imageHeight = 630, url, type = "website", keywords, breadcrumbs, jsonLd, preserveExistingJsonLd = false, noindex = false, followLinks }: SEOProps) {
  const requestUrl = typeof window === "undefined" ? undefined : window.location.href;
  const fullUrl = getCanonicalUrl(url, requestUrl);
  const resolvedMetadataPath = new URL(fullUrl).pathname;
  const pageTitles = getHubPageTitles(resolvedMetadataPath);
  const hubWebsite = getHubWebsiteContentForRoot(resolvedMetadataPath);
  const fullTitle = pageTitles?.seoTitle ?? (title ? `${title} | ${titleSuffix}` : DEFAULT_TITLE);
  const fullDesc = description ?? DEFAULT_DESC;
  const fullImage = hubWebsite?.image ?? image ?? DEFAULT_IMAGE;
  const fullImageAlt = hubWebsite?.imageAlt ?? imageAlt ?? `${fullTitle} preview`;
  const effectiveImageWidth = hubWebsite ? (hubWebsite.imageWidth ?? 1440) : imageWidth;
  const effectiveImageHeight = hubWebsite ? (hubWebsite.imageHeight ?? 960) : imageHeight;
  const fullSiteName = hubWebsite ? `Ability Village · ${hubWebsite.name}` : "Ability Village";
  // Privacy follows the actual workspace URL, never a caller's public canonical.
  const requestPath = typeof window === "undefined"
    ? resolvedMetadataPath
    : `${window.location.pathname}${window.location.search}`;
  const pageRobots = `${noindex ? "noindex" : "index"}, ${(followLinks ?? !noindex) ? "follow" : "nofollow"}`;
  const robotsPolicy = getRobotsPolicy(requestPath) ?? pageRobots;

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

    const schemas: object[] = [];

    // BreadcrumbList
    if (breadcrumbs && breadcrumbs.length > 0) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
          ...breadcrumbs.map((crumb, i) => ({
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

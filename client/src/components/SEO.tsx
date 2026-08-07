import { useEffect } from "react";

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: "website" | "article";
  keywords?: string;
}

const DEFAULT_TITLE = "Ability Village — Your Trusted Source for Disability & Special Needs Support";
const DEFAULT_DESC = "Find verified professionals, organizations, and resources for disability and special needs support across 100+ countries. Covering 120+ conditions worldwide.";
const DEFAULT_IMAGE = "https://abilityvillage.com/manus-storage/hero-main_4305d6b6.jpg";
const SITE_URL = "https://abilityvillage.com";

export default function SEO({ title, description, image, url, type = "website", keywords }: SEOProps) {
  const fullTitle = title ? `${title} | Ability Village` : DEFAULT_TITLE;
  const fullDesc = description ?? DEFAULT_DESC;
  const fullImage = image ?? DEFAULT_IMAGE;
  const fullUrl = url ? `${SITE_URL}${url}` : SITE_URL;

  useEffect(() => {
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

    // Open Graph
    setMeta('meta[property="og:title"]', 'property=og:title', fullTitle);
    setMeta('meta[property="og:description"]', 'property=og:description', fullDesc);
    setMeta('meta[property="og:image"]', 'property=og:image', fullImage);
    setMeta('meta[property="og:url"]', 'property=og:url', fullUrl);
    setMeta('meta[property="og:type"]', 'property=og:type', type);
    setMeta('meta[property="og:site_name"]', 'property=og:site_name', "Ability Village");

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
    setMeta('meta[property="og:image:width"]', 'property=og:image:width', "1200");
    setMeta('meta[property="og:image:height"]', 'property=og:image:height', "630");
    setMeta('meta[property="og:locale"]', 'property=og:locale', "en_US");
    setMeta('meta[name="twitter:image"]', 'name=twitter:image', absoluteImage);

    // Canonical
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", fullUrl);
  }, [fullTitle, fullDesc, fullImage, fullUrl, type, keywords]);

  return null;
}

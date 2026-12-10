import express, { type Express } from "express";
import fs from "fs";
import path from "path";
import { HUB_PARTNERSHIP_BY_PAGE } from "../../shared/hubPartnershipProfiles";
import { getOnePagerAudience } from "../../shared/onePagerAudiences";
import { getHubPageTitles } from "../../shared/hubTitles";
import { getHubWebsiteContentForRoot } from "../../shared/hubWebsiteContent";
import { getHubShareCard } from "../../shared/hubShareCards";
import { getHubWebsite } from "../../shared/hubWebsite";
import { getHubShareMetadataHostname } from "../hubShareMetadataHost";
import { LEGAL_RIGHTS_PATH, LEGAL_RIGHTS_TITLE, LEGAL_RIGHTS_DESCRIPTION } from "../../shared/legalRightsResources";
import { NY_DENTAL_WORKBOOK_PATH, NY_DENTAL_WORKBOOK_TITLE, NY_DENTAL_WORKBOOK_DESCRIPTION } from "../../shared/nyDentalWorkbook";
import { getVeteransAcademyMetadata } from "../../shared/veteransAcademyMetadata";
import { getSelfAdvocacyLearningMetadata } from "../../shared/selfAdvocacyLearning";
import { getVeteranBusinessMetadata } from "../../shared/veteranEntrepreneurship";
import { MAGAZINE_COVER, MAGAZINE_PREVIEW_TITLE, MAGAZINE_PREVIEW_DESCRIPTION, MAGAZINE_COVER_ALT, MAGAZINE_COVER_WIDTH, MAGAZINE_COVER_HEIGHT } from "../../shared/magazinePreview";
import { getCanonicalUrl } from "../../shared/canonicalUrl";
import { getIndexingPath, getRobotsPolicy } from "../../shared/publicIndexingPolicy";
import { getPublicConditionBySlug } from "../../shared/publicConditionRegistry";
import { getPublicPageResponse, type PublicPageResponse } from "../publicPageResponse";
import { applySsrHead, injectQueryState, renderPageBody } from "./ssr";
import { STORY_STUDIO_SHARE } from "../../shared/storyStudioMetadata";
import { getFaithGuideMetadata } from "../../shared/faithHub";
const CANONICAL_ORIGIN = "https://abilityvillage.com";
const DEFAULT_PREVIEW_IMAGE = `${CANONICAL_ORIGIN}/manus-storage/ability-village-link-preview_aa85d366.jpg`;
const SHOP_PREVIEW_IMAGE = `${CANONICAL_ORIGIN}/manus-storage/ability-village-shop-preview_92b590c7.jpg`;
const PETITION_PREVIEW_IMAGE = `${CANONICAL_ORIGIN}/manus-storage/pasted_file_vJxVZ1_image_d13d7d57.png`;

type RoutePreview = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  siteName?: string;
  robots?: string;
};

const DEFAULT_PREVIEW: RoutePreview = {
  title: "Ability Village — Global Disability & Special Needs Support",
  description: "Your global hub for disability and special needs support. Find professionals, organizations, and resources across 100+ countries covering 120+ conditions.",
  image: DEFAULT_PREVIEW_IMAGE,
  imageAlt: "Ability Village community support",
  imageWidth: 1200,
  imageHeight: 630,
};

const PETITION_PREVIEW: RoutePreview = {
  title: "Dental Access for Every Ability Petition — Special-Needs Dental Care | Ability Village",
  description: "Support Ability Village's Dental Access for Every Ability petition for more inclusive dental care for children and adults with disabilities and special healthcare needs.",
  image: PETITION_PREVIEW_IMAGE,
  imageAlt: "Sign the petition to help special-needs children and adults get the dental care they deserve",
  imageWidth: 1254,
  imageHeight: 1254,
};

const PETITION_EMBED_PREVIEW: RoutePreview = {
  title: "Embed the Dental Access for Every Ability Petition | Ability Village",
  description: "An embeddable Ability Village action card for the Dental Access for Every Ability petition.",
  image: PETITION_PREVIEW_IMAGE,
  imageAlt: "Sign the petition to help special-needs children and adults get the dental care they deserve",
  imageWidth: 1254,
  imageHeight: 1254,
  robots: "noindex, follow",
};

const VETERANS_DIRECTORY_SUBMISSION_PREVIEW: RoutePreview = {
  title: "Submit a Veterans Resource | Ability Village",
  description: "Submit an organization for private review in the Ability Village Veterans Resource Directory.",
  image: DEFAULT_PREVIEW_IMAGE,
  imageAlt: "Ability Village community support",
  imageWidth: 1200,
  imageHeight: 630,
  robots: "noindex, follow",
};

const VETERANS_PARTNER_PREVIEW: RoutePreview = {
  title: "Partner with the Veterans Resource Hub | Ability Village",
  description: "Learn how Veterans-serving organizations can partner with Ability Village through clear, review-first resource information that supports safer referrals and informed choices.",
  image: DEFAULT_PREVIEW_IMAGE,
  imageAlt: "Ability Village Veterans Resource Hub partnership and review standards",
  imageWidth: 1200,
  imageHeight: 630,
};

const SUPPORT_HUBS_PREVIEW: RoutePreview = {
  title: "Support Hubs — Find a Clear Next Step | Ability Village",
  description: "Browse Ability Village Support Hubs by family support, rights and planning, health and wellbeing, independent living, and community participation.",
  image: DEFAULT_PREVIEW_IMAGE,
  imageAlt: "Ability Village Support Hubs organized by life area",
  imageWidth: 1200,
  imageHeight: 630,
};

const COMMUNITY_PARTICIPATION_PREVIEW: RoutePreview = {
  title: "Community & Participation | Ability Village",
  description: "Explore inclusive volunteering, peer connection, civic participation, accessible activities, history learning, and community events through Ability Village.",
  image: DEFAULT_PREVIEW_IMAGE,
  imageAlt: "Ability Village community participation and connection",
  imageWidth: 1200,
  imageHeight: 630,
};

const SCHOOL_SAFETY_PREVIEW: RoutePreview = {
  title: "School Safety & Emergency Planning Guide | Ability Village",
  description: "Trauma-informed school safety and emergency planning for families, students, and disabled or neurodivergent learners with individual support needs.",
  image: DEFAULT_PREVIEW_IMAGE,
  imageAlt: "Ability Village school safety and emergency planning guide",
  imageWidth: 1200,
  imageHeight: 630,
};

const POSTPARTUM_SUPPORT_PREVIEW: RoutePreview = {
  title: "Postpartum & New Family Support Guide | Ability Village",
  description: "A practical, source-linked postpartum support guide covering urgent maternal warning signs, maternal mental health, recovery, feeding, newborn sleep safety, and family support.",
  image: DEFAULT_PREVIEW_IMAGE,
  imageAlt: "Ability Village postpartum and new family support guide",
  imageWidth: 1200,
  imageHeight: 630,
};

const POSTPARTUM_CHECKLIST_PREVIEW: RoutePreview = {
  title: "Postpartum Support & Emergency Contacts Checklist | Ability Village",
  description: "A private, one-page printable postpartum support and emergency-contact checklist for urgent options, care-team contacts, and practical help after birth.",
  image: DEFAULT_PREVIEW_IMAGE,
  imageAlt: "Ability Village postpartum support and emergency contacts checklist",
  imageWidth: 1200,
  imageHeight: 630,
};

const ABILITY_VILLAGE_ONE_PAGER_PREVIEW: RoutePreview = {
  title: "Ability Village Overview — A Clearer Path to Support",
  description: "A one-page overview of Ability Village: Resource Hubs, a searchable directory, practical guides, and next steps for disability and special-needs support.",
  image: DEFAULT_PREVIEW_IMAGE,
  imageAlt: "Ability Village community support overview",
  imageWidth: 1200,
  imageHeight: 630,
};

const PRIVATE_WORKSPACE_PREVIEW: RoutePreview = {
  title: "Private Workspace | Ability Village",
  description: "A private Ability Village staff workspace.",
  image: DEFAULT_PREVIEW_IMAGE,
  imageAlt: "Ability Village community support",
  imageWidth: 1200,
  imageHeight: 630,
  robots: "noindex, nofollow",
};

const SECTION_PREVIEWS: Array<{ match: (path: string) => boolean; title: string; description: string; imageAlt: string }> = [
  { match: (path) => path === "/shop", title: "Wear the Message — Ability Village Shirts", description: "Find Ability Village and community-support shirts with direct purchase links through Polar Magic Designs.", imageAlt: "Ability Village See the Ability shirt" },
  { match: (path) => path === "/directory" || path.startsWith("/directory/"), title: "Find Disability Support Near You", description: "Search Ability Village for professionals, organizations, and local support resources.", imageAlt: "Ability Village directory discovery" },
  { match: (path) => path === "/conditions" || path.startsWith("/conditions/"), title: "Conditions A–Z — Ability Village", description: "Explore condition information, practical resources, and local support pathways.", imageAlt: "Ability Village condition resources" },
  { match: (path) => path === "/resources" || path.startsWith("/resources/"), title: "Resources & Guides — Ability Village", description: "Explore free guides, printable tools, and practical support resources.", imageAlt: "Ability Village guides and resources" },
  { match: (path) => path === "/blog" || path.startsWith("/blog/"), title: "Blog & Articles — Ability Village", description: "Read practical disability and special needs support articles from Ability Village.", imageAlt: "Ability Village articles and guidance" },
];

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function previewForRoute(requestUrl: string): RoutePreview {
  const path = getIndexingPath(requestUrl);
  const privateRobots = getRobotsPolicy(path);
  if (path === "/brand") return { ...DEFAULT_PREVIEW, title: "Brand Resource Center | Ability Village", description: "Review your authorized Ability Village branding, usage agreement and revocable embed codes.", robots: "noindex, nofollow" };
  if (path === "/brand/guidelines") return { ...DEFAULT_PREVIEW, title: "Brand Usage Guidelines | Ability Village", description: "Rules for authorized Ability Village logos, hub badges and Ollie branding, with current usage terms and truthful relationship labels." };
  if (privateRobots === "noindex, nofollow") return PRIVATE_WORKSPACE_PREVIEW;
  if (path === "/share-your-story") return STORY_STUDIO_SHARE;
  const faithGuide = getFaithGuideMetadata(path);
  if (faithGuide) return faithGuide;
  const conditionMatch = path.match(/^\/conditions\/([^/]+)(\/resource-pack)?$/);
  const condition = conditionMatch ? getPublicConditionBySlug(conditionMatch[1]) : null;
  if (condition) return {
    ...DEFAULT_PREVIEW,
    title: `${condition.name}${conditionMatch?.[2] ? " Resource Pack — Printable Guide" : " — Symptoms, Support & Resources"} | Ability Village`,
    description: conditionMatch?.[2] ? `Free printable resource pack for ${condition.name}: symptoms, treatments, financial benefits checklist, school rights, and top resources.` : condition.overview.slice(0, 300),
    imageAlt: `${condition.name} information and support resources`,
  };
  if (path === "/events") return { ...DEFAULT_PREVIEW, title: "Events Calendar — Ability Village | Ability Village", description: "Browse disability and special needs events on the Ability Village community calendar." };
  if (path === "/iep") return { ...DEFAULT_PREVIEW, title: "IEP Guide — Ability Village | Ability Village", description: "Complete guide to Individualized Education Programs (IEP) — your rights, the process, and how to advocate for your child." };
  if (path === "/magazine") return {
    title: `${MAGAZINE_PREVIEW_TITLE} | Ability Village`, description: MAGAZINE_PREVIEW_DESCRIPTION,
    image: new URL(MAGAZINE_COVER, CANONICAL_ORIGIN).toString(), imageAlt: MAGAZINE_COVER_ALT,
    imageWidth: MAGAZINE_COVER_WIDTH, imageHeight: MAGAZINE_COVER_HEIGHT,
  };
  const hubTitles = getHubPageTitles(path);
  const hubWebsite = getHubWebsiteContentForRoot(path);
  const shareCard = getHubShareCard(path);
  if (hubTitles && hubWebsite) return {
    title: hubTitles.seoTitle,
    description: hubWebsite.description,
    // A hub with an ad series shares that series' 1200x628 card instead of its page artwork.
    image: new URL(shareCard?.src ?? hubWebsite.image, CANONICAL_ORIGIN).toString(),
    imageAlt: shareCard?.alt ?? hubWebsite.imageAlt,
    imageWidth: shareCard?.width ?? hubWebsite.imageWidth ?? (path === "/gardening" ? 936 : 1440),
    imageHeight: shareCard?.height ?? hubWebsite.imageHeight ?? (path === "/gardening" ? 781 : 960),
    siteName: `Ability Village · ${hubWebsite.name}`,
  };
  if (path === "/admin" || path.startsWith("/admin/") || path === "/editors" || path.startsWith("/editors/")) return PRIVATE_WORKSPACE_PREVIEW;
  const business = getVeteranBusinessMetadata(path);
  if (business) {
    const veteransHub = getHubWebsiteContentForRoot("/veterans")!;
    return { title: business.title, description: business.description,
      image: new URL(veteransHub.image, CANONICAL_ORIGIN).toString(), imageAlt: veteransHub.imageAlt,
      imageWidth: 1440, imageHeight: 960, siteName: `Ability Village · ${veteransHub.name}` };
  }
  const academy = getVeteransAcademyMetadata(path);
  if (academy) {
    const veteransHub = getHubWebsiteContentForRoot("/veterans")!;
    return { title: `${academy.title} | Ability Village`, description: academy.description,
      image: new URL(veteransHub.image, CANONICAL_ORIGIN).toString(), imageAlt: veteransHub.imageAlt,
      imageWidth: 1440, imageHeight: 960, ...(academy.noindex ? { robots: "noindex, nofollow" } : {}) };
  }
  const learning = getSelfAdvocacyLearningMetadata(path);
  if (learning) {
    const selfAdvocacyHub = getHubWebsiteContentForRoot("/self-advocates")!;
    return { title: learning.title, description: learning.description,
      image: new URL(selfAdvocacyHub.image, CANONICAL_ORIGIN).toString(), imageAlt: selfAdvocacyHub.imageAlt,
      imageWidth: 1440, imageHeight: 960, siteName: `Ability Village · ${selfAdvocacyHub.name}`,
      ...(learning.noindex ? { robots: "noindex, nofollow" } : {}) };
  }
  if (path === NY_DENTAL_WORKBOOK_PATH) {
    const dentalHub = getHubWebsiteContentForRoot("/dentistry")!;
    return { title: `${NY_DENTAL_WORKBOOK_TITLE} | Ability Village`, description: NY_DENTAL_WORKBOOK_DESCRIPTION,
      image: new URL(dentalHub.image, CANONICAL_ORIGIN).toString(), imageAlt: dentalHub.imageAlt,
      imageWidth: 1440, imageHeight: 960, siteName: `Ability Village · ${dentalHub.name}` };
  }
  if (path === LEGAL_RIGHTS_PATH) {
    const rightsHub = getHubWebsiteContentForRoot("/advocates")!;
    return { title: `${LEGAL_RIGHTS_TITLE} | Ability Village`, description: LEGAL_RIGHTS_DESCRIPTION,
      image: new URL(rightsHub.image, CANONICAL_ORIGIN).toString(), imageAlt: rightsHub.imageAlt,
      imageWidth: 1440, imageHeight: 960, siteName: `Ability Village · ${rightsHub.name}` };
  }
  if (path === "/petiton_for_dental_care") return PETITION_PREVIEW;
  if (path === "/embed/dental-access-petition") return PETITION_EMBED_PREVIEW;
  if (path === "/veterans/directory/submit") return VETERANS_DIRECTORY_SUBMISSION_PREVIEW;
  if (path === "/veterans/partner-with-us") return VETERANS_PARTNER_PREVIEW;
  const hubPartnership = HUB_PARTNERSHIP_BY_PAGE.get(path);
  if (hubPartnership) return {
    title: `Partner with the ${hubPartnership.hubLabel} | Ability Village`,
    description: `${hubPartnership.shortTagline} Learn how organizations and contributors can share clear public information for a thoughtful, review-first partnership.`,
    image: DEFAULT_PREVIEW_IMAGE,
    imageAlt: `${hubPartnership.hubLabel} partnership and review standards`,
    imageWidth: 1200,
    imageHeight: 630,
  };
  if (path === "/hubs" || path === "/support-hubs") return SUPPORT_HUBS_PREVIEW;
  if (path === "/community-participation") return COMMUNITY_PARTICIPATION_PREVIEW;
  if (path === "/education/school-safety-emergency-guide") return SCHOOL_SAFETY_PREVIEW;
  if (path === "/womens-health/postpartum-checklist") return POSTPARTUM_CHECKLIST_PREVIEW;
  if (path === "/womens-health/postpartum") return POSTPARTUM_SUPPORT_PREVIEW;
  const audienceOnePager = getOnePagerAudience(path.split("/").at(-1));
  if (path.startsWith("/about/one-pager/") && audienceOnePager) return {
    title: `${audienceOnePager.label} Overview — Ability Village`,
    description: audienceOnePager.description,
    image: DEFAULT_PREVIEW_IMAGE,
    imageAlt: `Ability Village overview for ${audienceOnePager.label.toLowerCase()}`,
    imageWidth: 1200,
    imageHeight: 630,
  };
  if (path === "/about/one-pager") return ABILITY_VILLAGE_ONE_PAGER_PREVIEW;
  const section = SECTION_PREVIEWS.find((entry) => entry.match(path));
  if (!section) return DEFAULT_PREVIEW;
  return {
    title: section.title,
    description: section.description,
    image: path === "/shop" ? SHOP_PREVIEW_IMAGE : DEFAULT_PREVIEW_IMAGE,
    imageAlt: section.imageAlt,
    imageWidth: 1200,
    imageHeight: 630,
  };
}

export function canonicalPath(requestUrl: string) {
  return getCanonicalUrl(requestUrl);
}

export function injectRouteCanonical(template: string, requestUrl: string, hostname?: string, response?: PublicPageResponse) {
  const hostWebsite = hostname ? getHubWebsite(hostname) : null;
  const requestPath = requestUrl.split(/[?#]/)[0];
  const metadataUrl = hostWebsite && requestPath === "/" ? hostWebsite.rootPath : requestUrl;
  const canonical = canonicalPath(metadataUrl);
  let preview = previewForRoute(metadataUrl);
  if (response?.status === 404) preview = { ...DEFAULT_PREVIEW, title: "Page not found | Ability Village", description: "This page is not available. Explore Ability Village's support hubs or search the directory.", robots: "noindex, follow" };
  else if (response?.status === 503) preview = { ...DEFAULT_PREVIEW, title: "Temporarily unavailable | Ability Village", description: "This page is temporarily unavailable. Please try again shortly." };
  else if (response?.title && response.kind !== "condition" && response.kind !== "condition-pack") {
    preview = { ...preview, title: /\| Ability Village$/.test(response.title) ? response.title : `${response.title} | Ability Village`, description: response.description || preview.description, robots: response.robots || preview.robots };
    const recordImage = response.blog?.coverImage || response.page?.socialImage;
    if (recordImage && /^(?:https:\/\/|\/manus-storage\/)/.test(recordImage)) preview.image = recordImage.startsWith("https://") ? recordImage : `${CANONICAL_ORIGIN}${recordImage}`;
  }
  const body = response?.status === 404 || response?.status === 503
    ? `<main class="container py-28" data-public-http-status="${response.status}"><h1>${response.status === 404 ? "Page not found" : "Temporarily unavailable"}</h1><p>${escapeHtml(preview.description)}</p><a href="/hubs">Explore our support hubs</a></main>` : "";
  return template
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(preview.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, () => `<meta name="description" content="${escapeHtml(preview.description)}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, () => `<meta property="og:title" content="${escapeHtml(preview.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, () => `<meta property="og:description" content="${escapeHtml(preview.description)}" />`)
    .replace(/<meta property="og:site_name" content="[^"]*" \/>/, () => `<meta property="og:site_name" content="${escapeHtml(preview.siteName ?? "Ability Village")}" />`)
    .replace(/<meta property="og:image" content="[^"]*" \/>/, () => `<meta property="og:image" content="${escapeHtml(preview.image)}" />`)
    .replace(/<meta property="og:image:alt" content="[^"]*" \/>/, () => `<meta property="og:image:alt" content="${escapeHtml(preview.imageAlt)}" />`)
    .replace(/<meta property="og:image:width" content="[^"]*" \/>/, () => `<meta property="og:image:width" content="${preview.imageWidth}" />`)
    .replace(/<meta property="og:image:height" content="[^"]*" \/>/, () => `<meta property="og:image:height" content="${preview.imageHeight}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, () => `<meta name="twitter:title" content="${escapeHtml(preview.title)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, () => `<meta name="twitter:description" content="${escapeHtml(preview.description)}" />`)
    .replace(/<meta name="twitter:image" content="[^"]*" \/>/, () => `<meta name="twitter:image" content="${escapeHtml(preview.image)}" />`)
    .replace(/<meta name="twitter:image:alt" content="[^"]*" \/>/, () => `<meta name="twitter:image:alt" content="${escapeHtml(preview.imageAlt)}" />`)
    .replace(/<meta name="robots" content="[^"]*" \/>/, () => `<meta name="robots" content="${getRobotsPolicy(requestUrl) ?? response?.robots ?? preview.robots ?? "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"}" />`)
    .replace(
      /<meta property="og:url" content="[^"]*" \/>/,
      () => `<meta property="og:url" content="${canonical}" />`,
    )
    .replace(
      /<link rel="canonical" href="[^"]*" \/>/,
      () => `<link rel="canonical" href="${canonical}" />`,
    );
}

let cachedTemplate: string | null = null;

function resolveTemplatePath(distPath: string) {
  const candidates = [
    process.env.APP_TEMPLATE_PATH,
    path.resolve(import.meta.dirname, "template", "index.html"),
    path.resolve(distPath, "index.html"),
    path.resolve(process.cwd(), "dist", "public", "index.html"),
  ].filter((value): value is string => Boolean(value));
  return candidates.find(candidate => fs.existsSync(candidate)) ?? candidates[candidates.length - 1];
}

export function serveStatic(app: Express) {
  const distPath =
    process.env.NODE_ENV === "development"
      ? path.resolve(import.meta.dirname, "../..", "dist", "public")
      : path.resolve(import.meta.dirname, "public");
  // On Vercel the CDN serves dist/public before the function is reached; this
  // only matters for `pnpm start` on a plain Node host.
  if (fs.existsSync(distPath)) app.use(express.static(distPath, { index: false }));
  const templatePath = resolveTemplatePath(distPath);

  // fall through to index.html if the file doesn't exist
  app.use("*", async (req, res, next) => {
    try {
      const template = cachedTemplate ?? (cachedTemplate = await fs.promises.readFile(templatePath, "utf-8"));
      const response = await getPublicPageResponse(req.originalUrl);
      let page = injectRouteCanonical(template, req.originalUrl, getHubShareMetadataHostname(req), response);
      // Indexable 200 pages get their real body server-rendered (SEO/AI crawlers).
      const indexable = response.status === 200 && !(response.robots ?? "").includes("noindex") && !getRobotsPolicy(req.originalUrl);
      const rendered = indexable ? await renderPageBody(req.originalUrl) : null;
      const body = rendered?.html ?? null;
      // A page's own noindex only counts when its data really loaded (never for a timeout or failed read).
      const head = rendered?.head && rendered.complete === false ? { ...rendered.head, robots: undefined } : rendered?.head ?? null;
      if (rendered) page = injectQueryState(applySsrHead(page.replace('<div id="root"></div>', `<div id="root">${rendered.html}</div>`), head), rendered.state);
      res.status(response.status).set({
        "Content-Type": "text/html",
        // Rendered public pages are cached at the edge briefly; private shells are not.
        // A render whose data was still loading is cached for a moment only, so a slow read is not kept for long.
        "Cache-Control": body ? (rendered?.complete === false ? "public, max-age=0, s-maxage=30" : "public, max-age=0, s-maxage=600, stale-while-revalidate=86400") : "no-cache",
      });
      if (response.status === 503) res.set({ "Retry-After": "300", "Cache-Control": "no-store" });
      if (response.robots) res.set("X-Robots-Tag", response.robots);
      res.end(page);
    } catch (error) {
      next(error);
    }
  });
}

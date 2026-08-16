const SITE_ORIGIN = "https://abilityvillage.com";
const SITE_NAME = "Ability Village";
const DEFAULT_IMAGE = `${SITE_ORIGIN}/manus-storage/hero-main_4305d6b6.jpg`;

type RouteMeta = {
  title: string;
  description: string;
  canonicalPath: string;
  noindex?: boolean;
  type?: "article" | "website";
};

const PUBLIC_META: Record<string, Omit<RouteMeta, "canonicalPath">> = {
  "/": { title: "Ability Village | Disability Support & Resources", description: "Find disability resources, condition guides, professionals, benefits support, and practical tools for families, caregivers, veterans, and self-advocates." },
  "/conditions": { title: "Disability Conditions A–Z | Ability Village", description: "Explore clear, practical guides for 120+ disability and special needs conditions, including support, school, benefits, therapy, and care-planning pathways." },
  "/directory": { title: "Disability Professionals & Organizations | Ability Village", description: "Search Ability Village’s global disability directory for professionals, organizations, and support resources by need and location." },
  "/benefits-guide": { title: "Disability Benefits Guide | Ability Village", description: "Understand SSI, SSDI, Medicaid, ABLE accounts, special needs trusts, and state funding with practical next steps and official resource links." },
  "/education": { title: "Special Education & IEP Resources | Ability Village", description: "Find IEP, 504, evaluation, school-choice, and transition-planning resources for students with disabilities and their families." },
  "/housing": { title: "Disability Housing Resources | Ability Village", description: "Explore supported living, affordable housing, home modifications, fair housing rights, waitlist planning, and housing-provider resources." },
  "/caregivers": { title: "Caregiver Support & Resources | Ability Village", description: "Find practical caregiver support, respite, planning tools, benefits guidance, and trusted pathways for caring for a person with a disability." },
  "/parents": { title: "Parent & Family Resources | Ability Village", description: "Find practical disability resources for parents and families, including school planning, benefits, care coordination, goals, and support tools." },
  "/dentistry": { title: "Inclusive Dentistry Resources | Ability Village", description: "Find sensory-friendly dental planning resources, questions to ask, oral-care guidance, and disability-inclusive dentist discovery pathways." },
  "/veterans": { title: "Veteran Disability Resources | Ability Village", description: "Explore VA benefits, crisis support, housing, family planning, health, and disability resources for veterans and military families." },
  "/womens-health": { title: "Women’s Health & Disability Support | Ability Village", description: "Explore accessible health planning, safety, support, postpartum resources, and disability-informed women’s health pathways." },
  "/mens-health": { title: "Men’s Health & Disability Support | Ability Village", description: "Explore accessible health planning, mental health, preventive care, and disability-informed men’s health support pathways." },
  "/technology": { title: "Assistive Technology Resources | Ability Village", description: "Explore AAC, mobility, hearing, vision, smart-home, school, and funding resources for assistive technology and daily living." },
  "/funding": { title: "Disability Funding & Grants | Ability Village", description: "Find disability benefits, grants, waiver guidance, financial planning resources, and practical steps for funding support needs." },
  "/medical-tourism": { title: "Accessible Medical Travel Resources | Ability Village", description: "Plan accessible medical travel with safety guidance, records organization, provider questions, and practical international care-planning resources." },
  "/foster-care": { title: "Foster Care & Disability Resources | Ability Village", description: "Find disability-informed foster care guidance, placement planning, legal resources, financial support, and family-centered next steps." },
  "/self-advocates": { title: "Self-Advocacy Resources | Ability Village", description: "Find practical self-advocacy tools, rights guidance, independent-living resources, healthcare planning, and community support pathways." },
  "/advocates": { title: "Disability Advocacy Resources | Ability Village", description: "Find disability-rights, IEP, legal, benefits, and family advocacy resources with practical preparation tools and official starting points." },
  "/volunteers": { title: "Disability Volunteering Resources | Ability Village", description: "Find inclusive volunteering guidance, disability-inclusion training resources, and practical ways to support disability communities." },
  "/tools/appointment-preparation": { title: "Appointment Preparation Worksheet | Ability Village", description: "Use this private, printable worksheet to organize questions, access needs, records, and follow-up steps before a care, school, benefits, or provider visit." },
  "/womens-health/postpartum-support": { title: "Postpartum Support Quick-Start | Ability Village", description: "Find a printable, general-information starting point for official U.S. postpartum support, crisis direction, and care-conversation questions." },
};

const NOINDEX_PREFIXES = ["/admin", "/editors", "/account", "/login", "/submit", "/cms", "/search"];

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function humanizeSlug(value: string): string {
  const abbreviations: Record<string, string> = { ada: "ADA", aac: "AAC", able: "ABLE", iep: "IEP", ssi: "SSI", ssdi: "SSDI", va: "VA", pt: "PT", ot: "OT", aba: "ABA", hcbs: "HCBS", idd: "IDD" };
  return value.split("-").filter(Boolean).map(word => abbreviations[word.toLowerCase()] ?? `${word.charAt(0).toUpperCase()}${word.slice(1)}`).join(" ");
}

function fallbackMeta(pathname: string): RouteMeta {
  if (pathname.startsWith("/conditions/")) {
    const condition = humanizeSlug(pathname.split("/").at(-1) ?? "Condition");
    return { title: `${condition} | Condition Guide | Ability Village`, description: `Explore practical ${condition} support information, related resources, and next steps from Ability Village.`, canonicalPath: pathname };
  }
  if (pathname.startsWith("/blog/")) {
    const article = humanizeSlug(pathname.split("/").at(-1) ?? "Disability Support Article");
    return { title: `${article} | Ability Village`, description: `Read an Ability Village article about ${article.toLowerCase()}, disability resources, and practical next steps.`, canonicalPath: pathname, type: "article" };
  }
  if (pathname.startsWith("/events/")) {
    const event = humanizeSlug(pathname.split("/").at(-1) ?? "Disability Community Event");
    return { title: `${event} | Ability Village`, description: "View a disability community event and related Ability Village resources.", canonicalPath: pathname };
  }
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 1 && !NOINDEX_PREFIXES.some(prefix => pathname === prefix || pathname.startsWith(`${prefix}/`))) {
    const guide = humanizeSlug(segments.at(-1) ?? "Resource Guide");
    const sectionLabels: Record<string, string> = { education: "Education", housing: "Housing", parents: "Parent", caregivers: "Caregiver", advocates: "Advocacy", veterans: "Veteran", funding: "Funding", technology: "Assistive Technology", guides: "Disability" };
    const section = sectionLabels[segments[0] ?? ""] ?? humanizeSlug(segments[0] ?? "Ability Village");
    return { title: `${section} ${guide} Guide | Ability Village`, description: `Explore the Ability Village ${guide.toLowerCase()} resource with practical information and next steps.`, canonicalPath: pathname };
  }
  const noindex = NOINDEX_PREFIXES.some(prefix => pathname === prefix || pathname.startsWith(`${prefix}/`));
  return { title: "Ability Village | Disability Support & Resources", description: "Find disability resources, condition guides, professionals, benefits support, and practical tools from Ability Village.", canonicalPath: pathname || "/", noindex };
}

export function getRouteMeta(originalUrl: string): RouteMeta {
  const url = new URL(originalUrl, SITE_ORIGIN);
  const pathname = url.pathname.replace(/\/+$/, "") || "/";
  const base = PUBLIC_META[pathname];
  const queryKeys = Array.from(url.searchParams.keys());
  const isDirectoryCollection = pathname === "/directory" && ["Professional", "Organization"].includes(url.searchParams.get("type") ?? "") && queryKeys.every(key => key === "type");
  const meta = base
    ? { ...base, canonicalPath: isDirectoryCollection ? `${pathname}?type=${url.searchParams.get("type")}` : pathname }
    : fallbackMeta(pathname);
  const directoryHasNonCanonicalFilters = pathname === "/directory" && !isDirectoryCollection && queryKeys.length > 0;
  return { ...meta, noindex: meta.noindex || directoryHasNonCanonicalFilters };
}

export function buildRouteHead(originalUrl: string): string {
  const meta = getRouteMeta(originalUrl);
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const canonical = escapeHtml(`${SITE_ORIGIN}${meta.canonicalPath}`);
  const robots = meta.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  const type = meta.type ?? "website";
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:image" content="${DEFAULT_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${DEFAULT_IMAGE}" />`,
    `<meta name="twitter:site" content="@AbilityVillage" />`,
    `<meta name="twitter:creator" content="@AbilityVillage" />`,
  ].join("\n    ");
}

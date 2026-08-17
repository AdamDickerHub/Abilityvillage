import { Express } from "express";

const SITE_URL = "https://abilityvillage.com";
const TODAY = new Date().toISOString().split("T")[0];

// All 120 condition slugs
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
  "turner-syndrome", "visual-impairment", "williams-syndrome",
  "wolfram-syndrome", "xp-xeroderma-pigmentosum",
];

// Static hub and key pages
const staticPages = [
  { url: "/", priority: "1.0", changefreq: "weekly" },
  { url: "/conditions", priority: "0.9", changefreq: "weekly" },
  { url: "/directory", priority: "0.9", changefreq: "daily" },
  { url: "/veterans", priority: "0.8", changefreq: "monthly" },
  { url: "/foster-care", priority: "0.8", changefreq: "monthly" },
  { url: "/parents", priority: "0.8", changefreq: "monthly" },
  { url: "/parents/single-parents", priority: "0.8", changefreq: "monthly" },
  { url: "/caregivers", priority: "0.8", changefreq: "monthly" },
  { url: "/advocates", priority: "0.8", changefreq: "monthly" },
  { url: "/self-advocates", priority: "0.8", changefreq: "monthly" },
  { url: "/technology", priority: "0.8", changefreq: "monthly" },
  { url: "/dentistry", priority: "0.8", changefreq: "monthly" },
  { url: "/housing", priority: "0.8", changefreq: "monthly" },
  { url: "/funding", priority: "0.8", changefreq: "monthly" },
  { url: "/funding/federal", priority: "0.7", changefreq: "monthly" },
  { url: "/funding/states", priority: "0.7", changefreq: "monthly" },
  { url: "/funding/canada", priority: "0.7", changefreq: "monthly" },
  { url: "/guides/canada-benefits", priority: "0.8", changefreq: "monthly" },
  { url: "/funding/uk-europe", priority: "0.7", changefreq: "monthly" },
  { url: "/funding/international", priority: "0.7", changefreq: "monthly" },
  { url: "/funding/grants", priority: "0.7", changefreq: "monthly" },
  { url: "/funding/able-trusts", priority: "0.7", changefreq: "monthly" },
  { url: "/funding/waivers", priority: "0.7", changefreq: "monthly" },
  { url: "/education", priority: "0.8", changefreq: "monthly" },
  { url: "/education/early-intervention", priority: "0.7", changefreq: "monthly" },
  { url: "/education/iep", priority: "0.7", changefreq: "monthly" },
  { url: "/education/504-plan", priority: "0.7", changefreq: "monthly" },
  { url: "/education/college", priority: "0.7", changefreq: "monthly" },
  { url: "/education/vocational", priority: "0.7", changefreq: "monthly" },
  { url: "/education/homeschooling", priority: "0.7", changefreq: "monthly" },
  { url: "/education/school-options-guide", priority: "0.8", changefreq: "monthly" },
  { url: "/education/school-questions-checklist", priority: "0.8", changefreq: "monthly" },
  { url: "/education/therapist-questions-checklist", priority: "0.8", changefreq: "monthly" },
  { url: "/housing/provider-checklist", priority: "0.8", changefreq: "monthly" },
  { url: "/education/resource-pack", priority: "0.7", changefreq: "monthly" },
  { url: "/resources/parent-library", priority: "0.8", changefreq: "monthly" },
  { url: "/guides/getting-started", priority: "0.8", changefreq: "monthly" },
  { url: "/guides/using-ability-village", priority: "0.6", changefreq: "monthly" },
  { url: "/advocates/legal-navigator", priority: "0.8", changefreq: "monthly" },
  { url: "/guides/taxes-credits-records", priority: "0.7", changefreq: "monthly" },
  { url: "/guides/communication-choices", priority: "0.7", changefreq: "monthly" },
  { url: "/guides/community-health-centers", priority: "0.7", changefreq: "monthly" },
  { url: "/employment/readiness", priority: "0.7", changefreq: "monthly" },
  { url: "/guides/international-rights", priority: "0.7", changefreq: "monthly" },
  { url: "/mens-health", priority: "0.8", changefreq: "monthly" },
  { url: "/mens-health/crisis-support", priority: "0.7", changefreq: "monthly" },
  { url: "/womens-health", priority: "0.8", changefreq: "monthly" },
  { url: "/womens-health/crisis-support", priority: "0.7", changefreq: "monthly" },
  { url: "/about/fact-sheet", priority: "0.9", changefreq: "monthly" },
  { url: "/benefits-guide", priority: "0.9", changefreq: "monthly" },
  { url: "/benefits/appeal-readiness", priority: "0.8", changefreq: "monthly" },
  { url: "/tools/appointment-preparation", priority: "0.8", changefreq: "monthly" },
  { url: "/caregivers/benefits-guide", priority: "0.8", changefreq: "monthly" },
  { url: "/veterans/benefits-guide", priority: "0.9", changefreq: "monthly" },
  { url: "/veterans/mental-health", priority: "0.7", changefreq: "monthly" },
  { url: "/veterans/benefits", priority: "0.7", changefreq: "monthly" },
  { url: "/veterans/housing", priority: "0.7", changefreq: "monthly" },
  { url: "/veterans/employment", priority: "0.7", changefreq: "monthly" },
  { url: "/planning-ahead", priority: "0.7", changefreq: "monthly" },
  { url: "/iep", priority: "0.7", changefreq: "monthly" },
  { url: "/financial-benefits", priority: "0.7", changefreq: "monthly" },
  { url: "/crisis-playbook", priority: "0.7", changefreq: "monthly" },
  { url: "/playbooks", priority: "0.7", changefreq: "monthly" },
  { url: "/support-groups", priority: "0.7", changefreq: "monthly" },
  { url: "/crisis/report-abuse-neglect", priority: "0.9", changefreq: "monthly" },
  { url: "/parents/top-50-goals", priority: "0.8", changefreq: "monthly" },
  { url: "/advocates/find-representatives", priority: "0.8", changefreq: "monthly" },
  { url: "/education/evaluations-assessments", priority: "0.8", changefreq: "monthly" },
  { url: "/events", priority: "0.8", changefreq: "daily" },
  { url: "/parents/stories", priority: "0.7", changefreq: "weekly" },
  { url: "/employment", priority: "0.8", changefreq: "weekly" },
  { url: "/blog", priority: "0.7", changefreq: "weekly" },
  { url: "/about", priority: "0.5", changefreq: "monthly" },
  { url: "/contact", priority: "0.5", changefreq: "monthly" },
];

function buildSitemap(): string {
  const urls: string[] = [];

  // Static pages
  for (const page of staticPages) {
    urls.push(`  <url>
    <loc>${SITE_URL}${page.url}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`);
  }

  // Condition detail pages
  for (const slug of conditionSlugs) {
    urls.push(`  <url>
    <loc>${SITE_URL}/conditions/${slug}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`;
}

export function registerSitemapRoute(app: Express): void {
  app.get("/sitemap.xml", (_req, res) => {
    res.setHeader("Content-Type", "application/xml");
    res.setHeader("Cache-Control", "public, max-age=86400"); // cache 24h
    res.send(buildSitemap());
  });

  // Also serve robots.txt pointing to sitemap
  app.get("/robots.txt", (_req, res) => {
    res.setHeader("Content-Type", "text/plain");
    res.send(`User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`);
  });
}

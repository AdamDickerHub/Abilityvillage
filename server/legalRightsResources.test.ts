import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { LEGAL_RIGHTS_PATH, LEGAL_RIGHTS_TITLE, LEGAL_RIGHTS_DESCRIPTION, LEGAL_RIGHTS_REVIEWED, LEGAL_RIGHTS_TOPICS, legalRightsPathways, legalHelpDirectories, filterLegalRightsResources } from "../shared/legalRightsResources";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";
import { getHubWebsite } from "../shared/hubWebsite";
import { injectRouteCanonical } from "./_core/vite";
const read = (p: string) => readFileSync(p, "utf8");
const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

describe("Six source-reviewed Legal Rights & Resources pathways", () => {
  it("covers exactly the six user-requested pathways", () => {
    expect(legalRightsPathways.map(p => p.id)).toEqual(LEGAL_RIGHTS_TOPICS.map(t => t.id));
    expect(legalRightsPathways).toHaveLength(6);
    expect(LEGAL_RIGHTS_REVIEWED).toBe("2026-11-05");
    expect(legalHelpDirectories).toHaveLength(2);
  });
  for (const pathway of legalRightsPathways) {
    it(`${pathway.id} includes practical preparation and jurisdiction cautions`, () => {
      expect(pathway.intro.length).toBeGreaterThan(60);
      expect(pathway.steps).toHaveLength(3);
      expect(pathway.cautions).toHaveLength(2);
      expect(pathway.resources.length).toBeGreaterThanOrEqual(2);
      expect(pathway.cautions.join(" ")).toMatch(/jurisdiction|location|deadlines|coverage/i);
    });
  }
  const resources = [...legalHelpDirectories, ...legalRightsPathways.flatMap(p => p.resources)];
  for (const [index, resource] of resources.entries()) {
    it(`${index + 1}: ${resource.name} has complete non-invented source disclosures`, () => {
      const url = new URL(resource.url);
      expect(url.protocol).toBe("https:");
      expect(["www.usa.gov", "www.ndrn.org", "www.ada.gov", "disabilityrightsnc.org", "sites.ed.gov", "legalaidnc.org", "www.ed.gov", "www.ssa.gov", "www.hud.gov", "www.eeoc.gov", "acl.gov", "www.healthcare.gov", "www.ncdoi.gov"]).toContain(url.hostname);
      for (const value of [resource.jurisdiction, resource.cost, resource.authorship, resource.commercial, resource.sourceEvidence]) expect(value.length).toBeGreaterThan(25);
      expect(resource.jurisdiction).toMatch(/United States|North Carolina/);
      expect(resource.cost).toMatch(/free|fee|cost/i);
      expect(resource.authorship).toMatch(/agency|government|nonprofit|USAGov|Department|Commission|Administration/i);
      expect(resource.sourceEvidence).toContain("https://");
      expect(JSON.stringify(resource)).not.toMatch(/justicecounts|Justice Counts/);
    });
  }
  it("labels NC personal-injury exclusion and limits regulator representation", () => {
    const injury = legalRightsPathways.find(p => p.id === "injury-insurance")!;
    expect(injury.intro).toContain("do not include personal-injury");
    expect(injury.resources.find(r => r.url === "https://legalaidnc.org/our-services/")?.summary).toContain("excludes personal-injury");
    expect(injury.resources.find(r => r.url.includes("ncdoi.gov"))?.summary).toContain("cannot determine fault");
    expect(injury.cautions.join(" ")).toContain("may not preserve legal rights");
  });
  it("preserves supported decision-making and rejects disability-as-incapacity assumptions", () => {
    const decision = legalRightsPathways.find(p => p.id === "decision-making")!;
    expect(decision.intro).toContain("Disability alone does not establish lack of capacity");
    expect(decision.cautions.join(" ")).toContain("less restrictive");
  });
});

describe("Jurisdiction-aware resource filtering", () => {
  it("filters only NC-specific resources", () => {
    for (const pathway of legalRightsPathways) for (const row of filterLegalRightsResources(pathway, "north-carolina", "")) expect(row.jurisdiction).toMatch(/North Carolina|\bNC\b/);
  });
  it("keeps NC-only providers out of national/federal results", () => {
    for (const pathway of legalRightsPathways) for (const row of filterLegalRightsResources(pathway, "us-national", "")) expect(row.jurisdiction).not.toMatch(/North Carolina|\bNC\b/);
  });
  it("uses case-insensitive text search and has a real no-match state", () => {
    const injury = legalRightsPathways.find(p => p.id === "injury-insurance")!;
    expect(filterLegalRightsResources(injury, "all", "  nORTH CAROLINA ").length).toBe(2);
    expect(filterLegalRightsResources(injury, "us-national", "North Carolina")).toHaveLength(0);
    expect(filterLegalRightsResources(injury, "all", "no-such-reviewed-source")).toHaveLength(0);
    expect(filterLegalRightsResources(injury, "all", "")).toHaveLength(3);
  });
});

describe("Hub integration and held-article safeguards", () => {
  it("uses the existing advocacy hub and exact domain with retained navigation", () => {
    expect(getHubWebsite("advocacy.abilityvillage.com")?.rootPath).toBe("/advocates");
    expect(hubWebsiteContent.advocates.name).toBe("Disability Rights & Advocacy");
    expect(hubWebsiteContent.advocates.actions[0].href).toBe(LEGAL_RIGHTS_PATH);
    expect(hubWebsiteContent.advocates.navigation[0].href).toBe("/advocates/legal-navigator");
    const app = read("client/src/App.tsx");
    expect(app).toContain(`<Route path="${LEGAL_RIGHTS_PATH}" component={LegalRightsResources} />`);
    for (const path of ["/advocates/iep", "/advocates/ada", "/advocates/employment", "/advocates/housing", "/advocates/legal-aid", "/advocates/international"]) expect(app).toContain(`path="${path}"`);
    expect(read("server/sitemap.ts")).toContain(`url: "${LEGAL_RIGHTS_PATH}"`);
  });
  it("retains visible cost/authorship/commercial disclosure and separate medical review", () => {
    const page = read("client/src/pages/advocates/LegalRightsResources.tsx");
    for (const label of ["Jurisdiction", "Cost", "Authorship", "Commercial connections", "Source checked"]) expect(page).toContain(label);
    expect(page).toContain("does not resolve missing medical review");
    expect(page).toContain("qualified medical review before publication");
    expect(page).toContain("No private provider is approved or endorsed");
    expect(page).not.toMatch(/Justice Counts|justicecounts/i);
    expect(page).not.toContain("useMutation");
    expect(page).not.toMatch(/localStorage|sessionStorage|type="file"|<form/);
    expect(page).toContain("Do not enter private legal or medical information");
    expect(read("audits/legal-rights/legal-rights-resources-2026-11-05.md")).toContain("Declined for the dementia page");
  });
  it("returns one route-specific crawler card on both main and alias hosts without disturbing alias roots or private metadata", () => {
    const template = read("client/index.html");
    for (const host of ["abilityvillage.com", "advocacy.abilityvillage.com"]) {
      const html = injectRouteCanonical(template, `${LEGAL_RIGHTS_PATH}?from=hub`, host);
      expect(html).toContain(`<title>${escape(LEGAL_RIGHTS_TITLE)} | Ability Village</title>`);
      expect(html).toContain(`<meta name="description" content="${escape(LEGAL_RIGHTS_DESCRIPTION)}" />`);
      expect(html).toContain(`<link rel="canonical" href="https://abilityvillage.com${LEGAL_RIGHTS_PATH}" />`);
      expect(html).toContain(`https://abilityvillage.com${hubWebsiteContent.advocates.image}`);
      expect(html.match(/<title>/g)).toHaveLength(1);
      expect(html.match(/rel="canonical"/g)).toHaveLength(1);
      expect(html).not.toContain('content="noindex');
    }
    expect(injectRouteCanonical(template, "/", "advocacy.abilityvillage.com")).toContain(`<title>${escape(hubWebsiteContent.advocates.seoTitle)}</title>`);
    expect(injectRouteCanonical(template, "/admin/dental-candidates/new-york", "advocacy.abilityvillage.com")).toContain('content="noindex, nofollow"');
  });
});

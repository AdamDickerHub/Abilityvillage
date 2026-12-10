import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { HUB_PAGE_TITLES, getHubPageTitles } from "../shared/hubTitles";
import { HUB_ARCHITECTURE } from "../shared/hubArchitecture";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";
import { ADDITIONAL_HUBS } from "../shared/additionalHubContent";
import { injectRouteCanonical } from "./_core/vite";
import { HUB_SUBDOMAIN_PREFIXES } from "../shared/hubWebsite";

const document = readFileSync("client/index.html", "utf8");
const seoSource = readFileSync("client/src/components/SEO.tsx", "utf8");
const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const requested = [
  ["parents", "Parents & Families", "Disability Resources for Parents & Families"],
  ["caregivers", "Caregiver Support", "Caregiver Support, Respite Care & Resources"],
  ["self-advocates", "Neurodivergent Adults & Self-Advocacy", "Self-Advocacy for Autistic Adults"],
  ["foster-care", "Foster & Adoptive Families", "Support for Foster & Adoptive Families of Children With Disabilities"],
  ["veterans", "Veterans & Military Families", "Disability Support for Veterans & Military Families"],
  ["education", "Special Education & School Support", "Special Education, IEPs & School Accommodations"],
  ["funding", "Disability Funding & Benefits", "Disability Benefits, Grants & Financial Assistance"],
  ["advocates", "Disability Rights & Advocacy", "Disability Rights, Accommodations & Advocacy"],
  ["dentistry", "Accessible Dental Care", "Accessible Dental Care for People With Disabilities"],
  ["womens-health", "Women’s Health & Pregnancy", "Women’s Health & Pregnancy Resources for People With Disabilities"],
  ["mens-health", "Men’s Health", "Health Resources for Men With Disabilities"],
  ["medical-tourism", "Accessible Travel & Medical Travel", "Accessible Travel & Travel for Medical Care"],
  ["housing", "Housing & Independent Living", "Accessible Housing & Independent Living Resources"],
  ["technology", "Assistive Technology & Communication", "Assistive Technology, AAC & Communication Supports"],
  ["volunteers", "Volunteer & Contribute", "Volunteer & Contribute to Ability Village"],
  ["history", "Disability History & Stories", "Disability History & Personal Stories"],
  ["new-roots", "New Roots — Newcomer Support", "Newcomer Support in Canada & the United States"],
] as const;

describe("Exact user-requested hub names and SEO titles", () => {
  it("covers the seventeen original hubs, Gardening, twelve newly reviewed hubs, and the Faith and Finance hubs", () => {
    expect(Object.keys(HUB_PAGE_TITLES).sort()).toEqual([...requested.map(([key]) => key), "gardening", ...ADDITIONAL_HUBS.map(hub => hub.id), "faith", "finance"].sort());
    expect(HUB_PAGE_TITLES.gardening).toEqual({ menuLabel: "Gardening", seoTitle: "Gardening & Gardens4Us Community" });
    expect(hubWebsiteContent.gardening.name).toBe(HUB_PAGE_TITLES.gardening.menuLabel);
    expect(getHubPageTitles("/gardening")).toEqual(HUB_PAGE_TITLES.gardening);
    const html = injectRouteCanonical(document, "/gardening");
    expect(html).toContain(`<title>${escape(HUB_PAGE_TITLES.gardening.seoTitle)}</title>`);
    expect(html).toContain('<link rel="canonical" href="https://abilityvillage.com/gardening" />');
  });

  for (const [key, menuLabel, seoTitle] of requested) {
    it(`${key} uses the requested menu label and exact title without a duplicate brand suffix`, () => {
      expect(HUB_PAGE_TITLES[key]).toEqual({ menuLabel, seoTitle });
      expect(hubWebsiteContent[key].name).toBe(menuLabel);
      expect(hubWebsiteContent[key].seoTitle).toBe(seoTitle);
      const existingMenu = HUB_ARCHITECTURE.find(hub => hub.rootPath === `/${key}`);
      if (existingMenu) expect(existingMenu.title).toBe(menuLabel);
      for (const path of [`/${key}`, `/${key}/`, `https://abilityvillage.com/${key}?source=menu#start`]) {
        expect(getHubPageTitles(path)?.seoTitle).toBe(seoTitle);
      }
    });

    it(`${key} delivers its own title and image in HTML, Open Graph and Twitter metadata`, () => {
      const html = injectRouteCanonical(document, `/${key}?source=menu`);
      expect(html).toContain(`<title>${escape(seoTitle)}</title>`);
      expect(html).toContain(`<meta property="og:title" content="${escape(seoTitle)}" />`);
      expect(html).toContain(`<meta name="twitter:title" content="${escape(seoTitle)}" />`);
      expect(html).toContain(`https://abilityvillage.com${hubWebsiteContent[key].image}`);
      expect(html).toContain(`<link rel="canonical" href="https://abilityvillage.com/${key}" />`);
    });
  }

  it("restricts homepage overrides to exact roots, leaving individual guides and unrelated pages unchanged", () => {
    for (const path of ["/", "/about", "/admin/dental-candidates/new-york", "/education/iep", "/constructor", "/toString", "/parents-evil"]) {
      expect(getHubPageTitles(path)).toBeUndefined();
    }
    expect(injectRouteCanonical(document, "/education/school-safety-emergency-guide")).toContain("School Safety &amp; Emergency Planning Guide | Ability Village");
    expect(injectRouteCanonical(document, "/admin/dental-candidates/new-york")).toContain('content="noindex, nofollow"');
    expect(seoSource).toContain("if (!preserveExistingJsonLd)");
  });

  it("maps all seventeen approved alias roots to their correct canonical metadata", () => {
    for (const [key] of requested) {
      const hostname = `${HUB_SUBDOMAIN_PREFIXES[key]}.abilityvillage.com`;
      const html = injectRouteCanonical(document, "/?from=alias", hostname);
      expect(html).toContain(`<title>${escape(HUB_PAGE_TITLES[key].seoTitle)}</title>`);
      expect(html).toContain(`<link rel="canonical" href="https://abilityvillage.com/${key}" />`);
      expect(html).toContain(`https://abilityvillage.com${hubWebsiteContent[key].image}`);
      const guideHtml = injectRouteCanonical(document, "/education/school-safety-emergency-guide", hostname);
      expect(guideHtml).toContain("School Safety &amp; Emergency Planning Guide | Ability Village");
      expect(injectRouteCanonical(document, "/admin/dental-candidates/new-york", hostname)).toContain('content="noindex, nofollow"');
      expect(injectRouteCanonical(document, "/", `${hostname}.evil.example`)).not.toContain(`<title>${escape(HUB_PAGE_TITLES[key].seoTitle)}</title>`);
    }
    expect(injectRouteCanonical(document, "/", "caregivers.abilityvillage.com.evil.example")).not.toContain(`<title>${escape(HUB_PAGE_TITLES.caregivers.seoTitle)}</title>`);
  });
});

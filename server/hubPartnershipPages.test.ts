import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { COMMUNITY_HUB_REGISTRY } from "../shared/communityHubs";
import { HUB_PARTNERSHIP_PROFILES } from "../shared/hubPartnershipProfiles";

const root = resolve(import.meta.dirname, "..");
const read = (relative: string) => readFileSync(resolve(root, relative), "utf8");

const expectedHubRoots = COMMUNITY_HUB_REGISTRY
  .filter((hub) => hub.href !== "/veterans")
  .map((hub) => hub.href)
  .sort();

describe("hub-specific partner-with-us pages", () => {
  it("covers every non-Veterans Resource Hub with its own public partnership path", () => {
    const profileRoots = HUB_PARTNERSHIP_PROFILES.map((profile) => profile.rootPath).sort();

    expect(profileRoots).toEqual(expectedHubRoots);
    expect(HUB_PARTNERSHIP_PROFILES).toHaveLength(15);
    for (const profile of HUB_PARTNERSHIP_PROFILES) {
      expect(profile.pagePath).toBe(`${profile.rootPath}/partner-with-us`);
      expect(profile.reviewAreas).toHaveLength(5);
      expect(profile.reviewAreas.every((area) => area.questions.length === 2)).toBe(true);
      expect(profile.sources.length).toBeGreaterThanOrEqual(2);
      expect(profile.urgentBoundary.length).toBeGreaterThan(40);
    }
  });

  it("keeps each hub's review themes distinct instead of reusing Veterans-specific questions", () => {
    const education = HUB_PARTNERSHIP_PROFILES.find((profile) => profile.id === "education");
    const parents = HUB_PARTNERSHIP_PROFILES.find((profile) => profile.id === "parents");
    const dentistry = HUB_PARTNERSHIP_PROFILES.find((profile) => profile.id === "dentistry");
    const medicalTourism = HUB_PARTNERSHIP_PROFILES.find((profile) => profile.id === "medical-tourism");

    expect(education?.reviewAreas.map((area) => area.title)).toContain("IEP, 504, and early-intervention accuracy");
    expect(parents?.reviewAreas.map((area) => area.title)).toContain("School navigation and educational access");
    expect(dentistry?.reviewAreas.map((area) => area.title)).toContain("Sedation and treatment-safety transparency");
    expect(medicalTourism?.reviewAreas.map((area) => area.title)).toContain("Care coordination and records");
    expect(education?.purpose).not.toContain("Veteran access");
    expect(parents?.purpose).not.toContain("Veteran access");
  });

  it("registers all partnership routes, reusable presentation, hub entry points, and crawler support", () => {
    const app = read("client/src/App.tsx");
    const heroNavigation = read("client/src/components/HubHeroTableOfContents.tsx");
    const page = read("client/src/pages/HubPartnerWithUs.tsx");
    const vite = read("server/_core/vite.ts");

    expect(app).toContain('const HubPartnerWithUs = lazy(() => import("./pages/HubPartnerWithUs"));');
    for (const profile of HUB_PARTNERSHIP_PROFILES) {
      expect(app).toContain(`<Route path="${profile.pagePath}" component={HubPartnerWithUs} />`);
    }
    expect(heroNavigation).toContain("HUB_PARTNERSHIP_BY_ROOT");
    expect(heroNavigation).toContain("Partner with the {partnershipProfile.hubLabel}");
    expect(page).toContain("Review-first partnership");
    expect(page).toContain("A listing shares general information and direct sources");
    expect(page).toContain("For partnership and resource information—not urgent support");
    expect(vite).toContain("HUB_PARTNERSHIP_BY_PAGE");
    expect(vite).toContain("partnership and review standards");
  });
});

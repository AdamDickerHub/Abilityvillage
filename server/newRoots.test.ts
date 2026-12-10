import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { getPrioritizedHubGroups } from "../shared/hubNavigation";
import { FOOTER_HUBS, FOOTER_TOPIC_GROUPS } from "../shared/footerHubs";

const root = resolve(import.meta.dirname, "..");
const source = (path: string) => readFileSync(resolve(root, path), "utf8");
const page = source("client/src/pages/NewRoots.tsx");
const library = source("client/src/data/newRootsResources.ts");
const app = source("client/src/App.tsx");

describe("New Roots country-specific newcomer hub", () => {
  it("registers a distinct public New Roots route and makes it discoverable", () => {
    expect(app).toContain('const NewRoots = lazy(() => import("./pages/NewRoots"));');
    expect(app).toContain('<Route path="/new-roots" component={NewRoots} />');
    // The main menu, the hubs page and the footer are all generated from the shared hub indexes.
    const menuHubs = getPrioritizedHubGroups().flatMap(group => group.hubs);
    expect(menuHubs).toContainEqual(expect.objectContaining({ rootPath: "/new-roots", title: "New Roots — Newcomer Support" }));
    expect(source("client/src/components/MainNavigation.tsx")).toContain("getPrioritizedHubGroups");
    expect(source("client/src/pages/SupportHubs.tsx")).toContain("getPrioritizedHubGroups");
    expect(FOOTER_HUBS.map(hub => hub.rootPath)).toContain("/new-roots");
    expect(FOOTER_TOPIC_GROUPS.flatMap(group => group.hubs.map(hub => hub.key))).toContain("new-roots");
  });

  it("asks for country first, retains only the country selection on-device, and never requires an account", () => {
    expect(page).toContain("Where are you building your future?");
    expect(page).toContain("Canada");
    expect(page).toContain("United States");
    expect(page).toContain('COUNTRY_STORAGE_KEY = "ability-village:new-roots:country"');
    expect(page).toContain("window.localStorage.getItem(COUNTRY_STORAGE_KEY)");
    expect(page).toContain("window.localStorage.setItem(COUNTRY_STORAGE_KEY, nextCountry)");
    expect(page).toContain("It is not sent to Ability Village.");
    expect(page).toContain("No account is required.");
    expect(page).not.toContain("trpc.");
  });

  it("provides all five requested country-aware next-step plans including planning a move", () => {
    [
      "Start my business",
      "Find financing",
      "Find a job",
      "Work while building a business",
      "Get settled and build my network",
      "I’m planning my move (not yet arrived)",
    ].forEach((label) => expect(label.startsWith("I’m") ? page : library).toContain(label));
    expect(page).toContain("No verified local resource has been selected from your city.");
    expect(page).toContain("national official source below is the accurate fallback");
  });

  it("keeps Canada and United States resource systems, geography, and currency visibly separate", () => {
    expect(library).toContain('canada: {\n    name: "Canada"');
    expect(library).toContain('usa: {\n    name: "United States"');
    expect(library).toContain('currency: "CAD"');
    expect(library).toContain('currency: "USD"');
    expect(library).toContain('locationLabel: "Province or territory"');
    expect(library).toContain('locationLabel: "State or territory"');
    expect(library).toContain("https://ircc.canada.ca/");
    expect(library).toContain("https://www.uscis.gov/");
    expect(library).toContain("https://www.sba.gov/");
    expect(library).toContain("https://www.canada.ca/");
  });

  it("includes the complete requested resource categories and an A–Z roadmap in both country libraries", () => {
    ["business", "financing", "employment", "settlement", "childcare", "network"].forEach((category) => {
      expect(library).toContain(`category: "${category}"`);
    });
    expect(page).toContain("A–Z business-start roadmap");
    expect(page).toContain("Build a business");
    expect(page).toContain("Financing, banking, and credit");
    expect(page).toContain("Employment and credentials");
    expect(page).toContain("Settlement and community");
    expect(page).toContain("Child care and family access");
    expect(page).toContain("Mentors, workshops, and networks");
  });

  it("preserves work-permission, local-verification, and non-stereotyping safeguards", () => {
    expect(page).toContain("Women and Men: Shared Challenges, Different Barriers");
    expect(page).toContain("It never defines you.");
    expect(page).toContain("Official-source navigation, not a personal determination");
    expect(page).toContain("It does not determine immigration status, work authorization, business-operating permission");
    expect(library).toContain("does not itself give permission to work for or operate a business");
    expect(library).toContain("A registration or business number does not answer this question.");
    expect(library).toContain("No card promises an account, correction, credit, or loan.");
    expect(library).toContain("No resource card promises account approval, membership, a loan, grant, or credit outcome.");
    expect(library).not.toContain("Start-up Visa Program");
    expect(library).not.toContain("Self-Employed Persons Program");
  });

  it("labels direct sources with a last-reviewed date and provides truthful local fallbacks", () => {
    expect(library).toContain('NEW_ROOTS_LAST_REVIEWED = "October 20, 2026"');
    expect(page).toContain("Official source reviewed {NEW_ROOTS_LAST_REVIEWED}");
    expect(page).toContain("specific provider confirms its service area, current status, eligibility, capacity, timing, and any CAD or USD cost");
    expect(page).toContain("National resource cards are used when no current local resource has been independently verified");
  });
});

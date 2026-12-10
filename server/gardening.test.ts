import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { HUB_ARCHITECTURE, HUB_ARCHITECTURE_BY_ID, getGroupedPublishedHubs } from "../shared/hubArchitecture";
import { FOOTER_HUBS } from "../shared/footerHubs";
import { getHubPageTitles } from "../shared/hubTitles";
import { PUBLIC_HUB_WEBSITE_KEYS, getHubWebsiteContentForPath, hubWebsiteContent } from "../shared/hubWebsiteContent";
import { getHubWebsite, getHubWebsiteCrisisHref, HUB_SUBDOMAIN_PREFIXES } from "../shared/hubWebsite";

const root = resolve(import.meta.dirname, "..");
// Source is prettier-formatted across lines; compare whitespace-normalized text.
const flatten = (text: string) =>
  text
    .replace(/([({>])\s*\n\s*/g, "$1")
    .replace(/\s*\n\s*([)}<])/g, "$1")
    .replace(/\s+/g, " ");
const page = flatten(readFileSync(resolve(root, "client/src/pages/Gardening.tsx"), "utf8"));
const app = readFileSync(resolve(root, "client/src/App.tsx"), "utf8");
const header = flatten(readFileSync(resolve(root, "client/src/components/MainNavigation.tsx"), "utf8"));
const home = readFileSync(resolve(root, "client/src/pages/Home.tsx"), "utf8");
const directory = readFileSync(resolve(root, "client/src/pages/SupportHubs.tsx"), "utf8");
const masthead = flatten(readFileSync(resolve(root, "client/src/components/HubWebsiteHeader.tsx"), "utf8"));

describe("Published Gardening hub", () => {
  it("preserves Gardening among all 32 public hubs without adding an alias", () => {
    expect(app).toContain('<Route path="/gardening" component={Gardening} />');
    expect(PUBLIC_HUB_WEBSITE_KEYS).toHaveLength(32);
    expect(HUB_ARCHITECTURE).toHaveLength(32);
    const hubs = getGroupedPublishedHubs().flatMap(group => group.hubs);
    expect(hubs).toHaveLength(32);
    expect(new Set(hubs.map(hub => hub.id)).size).toBe(32);
    expect(hubs.filter(hub => hub.id === "gardening")).toHaveLength(1);
    expect(hubs.filter(hub => hub.id === "new-roots")).toHaveLength(1);
    expect(FOOTER_HUBS.filter(hub => hub.key === "gardening")).toEqual([
      expect.objectContaining({ name: "Gardening", href: "https://abilityvillage.com/gardening", groupId: "community-participation" }),
    ]);
    expect(hubWebsiteContent.gardening.name).toBe("Gardening");
    expect(getHubPageTitles("/gardening")?.menuLabel).toBe("Gardening");
    expect(getHubWebsiteContentForPath("/gardening#pop-up-garden-checklist")?.key).toBe("gardening");
    expect(getHubWebsiteContentForPath("/gardening-evil")).toBeUndefined();
    expect(Object.keys(HUB_SUBDOMAIN_PREFIXES)).toHaveLength(17);
    expect(Object.hasOwn(HUB_SUBDOMAIN_PREFIXES, "gardening")).toBe(false);
    for (const hostname of ["gardening.abilityvillage.com", "garden.abilityvillage.com", "gardens4us.abilityvillage.com"]) expect(getHubWebsite(hostname)).toBeNull();
  });

  it("uses shared hub presentation and live directory/menu/home counts while preserving the menu brand", () => {
    expect(page).toContain('<Header hubWebsiteKey="gardening" />');
    expect(page).toContain('<Footer hubWebsiteKey="gardening" />');
    expect(header).toContain("getPrioritizedHubGroups()");
    expect(header).toContain("hubs: group.hubs.filter(hub => hub.id !== LEADING_HUB_KEY)");
    expect(header.match(/groupedMenuHubs\.map/g)).toHaveLength(2);
    expect(header).toContain('data-testid="header-neurodiversity-feature"');
    expect(header).toContain('data-testid="mobile-neurodiversity-feature"');
    expect(header.match(/Browse all \{totalHubCount\} hubs/g)).toHaveLength(2);
    // Redesigned home page: one hub grid with a live count link to /hubs.
    expect(home).toContain("All {HUB_ARCHITECTURE.length} hubs");
    expect(directory).toContain("{visibleHubCount} of {totalHubCount} hubs shown");
    expect(masthead).toContain('<span className="text-[#0d7377]">Ability</span><span className="text-[#ad4e20]"> Village</span>');
  });

  it("provides four real focusable section targets, checklist/community navigation, and shared urgent support", () => {
    const website = hubWebsiteContent.gardening;
    expect(website.navigation).toHaveLength(4);
    expect(website.navigation.map(item => item.href)).toEqual([
      "/gardening#gardening-start", "/gardening#pop-up-garden-checklist", "/gardening#watch-and-learn", "/gardening#gardening-community",
    ]);
    for (const item of [...website.navigation, ...website.actions]) {
      const id = new URL(item.href, "https://abilityvillage.com").hash.slice(1);
      expect(page).toContain(`id="${id}" tabIndex={-1} aria-labelledby=`);
    }
    expect(page.match(/scroll-mt-28/g)?.length).toBeGreaterThanOrEqual(4);
    expect(page).toContain("onClickCapture={navigateGardenSection}");
    expect(page).toContain("window.location.hash = destination.hash");
    expect(page).toContain('target.scrollIntoView({ block: "start" })');
    expect(page).toContain("target.focus({ preventScroll: true })");
    expect(website.crisisHref).toBe("/crisis-support");
    expect(getHubWebsiteCrisisHref("gardening")).toBe("/crisis-support");
    const gardening = HUB_ARCHITECTURE_BY_ID.get("gardening")!;
    expect(gardening.groupId).toBe("community-participation");
    expect(gardening.relatedHubIds).toEqual(["parents", "technology", "volunteers"]);
    expect(gardening.topics).toHaveLength(3);
    expect(new Set(gardening.topics.map(topic => topic.actionHref)).size).toBe(3);
    for (const topic of gardening.topics) expect(page).toContain(`id="${topic.actionHref.split("#")[1]}"`);
    expect(page).toContain('aria-label="Related gardening support hubs"');
  });

  it("positions Gardens4Us as the destination while crediting Patrice as a contributor", () => {
    expect(page).toContain('PATRICE_IMAGE = "/manus-storage/patrice_b89ac5c3.jpg"');
    expect(page).toContain('GARDENS4US_URL = "https://www.gardens4us.net/"');
    expect(page).toContain("Gardens4Us Community Hub is built for more than one gardener.");
    expect(page).toContain("Take your next growing step with Gardens4Us.");
    expect(page).toContain("Visit Gardens4Us Community Hub");
    expect(page).toContain("Featuring a Gardens4Us contributor");
    expect(page).toContain("The Gardening Grandma");
    expect(page).toContain('GARDENING_GRANDMA_URL = "https://thegardeninggrandma.com"');
    expect(page).toContain("Patrice, The Gardening Grandma and a Gardens4Us contributor, sitting in a garden");
    expect(page).toContain("imageWidth={936}");
    expect(page).toContain("imageHeight={781}");
  });

  it("retains local checklist persistence and both collaborative demonstrations unchanged", () => {
    expect(page).toContain("Your Pop-Up Garden Checklist");
    expect(page).toContain('CHECKLIST_STORAGE_KEY = "ability-village.gardening.pop-up-checklist.v1"');
    expect(page).toContain("saved only on this device");
    for (const method of ["getItem", "setItem", "removeItem"]) expect(page).toContain(`localStorage.${method}(CHECKLIST_STORAGE_KEY`);
    expect(page).toContain("aria-pressed={isChecked}");
    expect(page).toContain("Garden Climate &amp; Season Navigator");
    expect(page).toContain("AI Mentor: Pop-Up Garden Checklist");
    expect(page).toContain("Gardens4Us creator collaborative");
    expect(page).toContain("Gardens4Us creators collaborative efforts, not Patrice’s individual tools.");
    expect(page).toContain("https://drive.google.com/file/d/1GT2ThOc_Ol06eT6HxId29TW4y3X_f5e9/view?usp=sharing");
    expect(page).toContain("https://drive.google.com/file/d/16xckcdfg6q837NrIuf3HNM_pT5NPaq67/view?usp=sharing");
    expect(page).toContain('target="_blank"');
    expect(page).toContain('rel="noreferrer"');
  });

  it("uses the public hub identity H1 and preserves inclusive garden guidance and the original growing message", () => {
    expect(page).toMatch(/<h1[^>]*>Gardening<\/h1>/);
    expect(page).toContain("Grow something that feels possible—then grow with community.");
    expect(page).toContain("A windowsill herb, countertop sprout, container, flower, or shared food garden");
    expect(page).toContain("Make the garden fit the person—not the other way around.");
    expect(page).toContain("Make it a sensory fit");
    expect(page).toContain("Fresh food is only one part of the story.");
  });
});

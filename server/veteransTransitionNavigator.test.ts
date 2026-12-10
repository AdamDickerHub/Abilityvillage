import { describe, expect, it } from "vitest";
import { chromium } from "playwright-core";
import { VETERANS_STATE_NAVIGATOR } from "../client/src/data/veteransStateNavigator";
import { getVeteransHelpCategories, matchesVeteransStateSearch } from "../client/src/lib/veteransStateNavigator";
import { VETERANS_TRANSITION_GUIDES } from "../client/src/pages/veterans/VeteransTransitionGuide";
import { CIVILIAN_GUIDE_PATHWAYS, VETERANS_CIVILIAN_GUIDES } from "../client/src/data/veteransCivilianGuides";
import { FAMILY_REINTEGRATION_PATHWAYS, VETERANS_FAMILY_REINTEGRATION_GUIDES } from "../client/src/data/veteransFamilyReintegrationGuides";
import { VETERANS_EXTENDED_SUPPORT_GUIDES, VETERANS_EXTENDED_SUPPORT_PATHWAYS } from "../client/src/data/veteransExtendedSupportGuides";

// Needs a running dev server and Chromium: run with `pnpm test:browser`.
const RUN_BROWSER_TESTS = Boolean(process.env.RUN_BROWSER_TESTS);

describe("Veterans transition and state benefits navigator", () => {
  it("keeps every supplied transition guide and a complete source-linked 50-state navigator", () => {
    expect(VETERANS_TRANSITION_GUIDES.map((guide) => guide.slug)).toEqual([
      "before-discharge",
      "after-discharge",
      "dd214",
      "first-va-claim",
      "va-healthcare",
      "benefits-review",
    ]);
    expect(VETERANS_STATE_NAVIGATOR).toHaveLength(50);
    expect(new Set(VETERANS_STATE_NAVIGATOR.map((entry) => entry.state)).size).toBe(50);
    for (const entry of VETERANS_STATE_NAVIGATOR) {
      expect(entry.benefitsUrl).toMatch(/^https:\/\//);
      expect(entry.localHelpUrl).toMatch(/^https:\/\//);
      expect(entry.localModel.length).toBeGreaterThan(10);
    }
    expect(VETERANS_STATE_NAVIGATOR.find((entry) => entry.state === "New York")).toMatchObject({
      benefitsUrl: "https://veterans.ny.gov/",
      localHelpUrl: "https://veterans.ny.gov/office-locations",
    });
    const newYork = VETERANS_STATE_NAVIGATOR.find((entry) => entry.state === "New York");
    const alaska = VETERANS_STATE_NAVIGATOR.find((entry) => entry.state === "Alaska");
    expect(newYork && matchesVeteransStateSearch(newYork, "county")).toBe(true);
    expect(alaska && getVeteransHelpCategories(alaska)).toContain("Tribal Veteran support");
  });

  it("organizes the supplied civilian-transition materials into four distinct pathways", () => {
    expect(VETERANS_CIVILIAN_GUIDES).toHaveLength(18);
    expect(new Set(VETERANS_CIVILIAN_GUIDES.map((guide) => guide.slug)).size).toBe(18);
    expect(CIVILIAN_GUIDE_PATHWAYS.map((pathway) => pathway.id)).toEqual(["fit", "translate", "work", "training"]);
    for (const guide of VETERANS_CIVILIAN_GUIDES) {
      expect(CIVILIAN_GUIDE_PATHWAYS.some((pathway) => pathway.id === guide.pathway)).toBe(true);
      expect(guide.downloadUrl).toMatch(/^\/manus-storage\/Ability_Village_Veterans_Guide_6/);
      expect(guide.sourceLinks.length).toBeGreaterThan(0);
      expect(guide.sourceLinks.every((source) => source.href.startsWith("https://"))).toBe(true);
    }
    expect(VETERANS_CIVILIAN_GUIDES.filter((guide) => guide.slug === "fitting-in")).toHaveLength(1);
  });

  it("keeps the 21 unique supplied family-reintegration guides distinct, audience-labelled, downloadable, and source-bounded", () => {
    expect(VETERANS_FAMILY_REINTEGRATION_GUIDES).toHaveLength(21);
    expect(new Set(VETERANS_FAMILY_REINTEGRATION_GUIDES.map((guide) => guide.slug)).size).toBe(21);
    expect(FAMILY_REINTEGRATION_PATHWAYS.map((pathway) => pathway.id)).toEqual(["reconnect", "household", "coping", "safety"]);
    expect(new Set(VETERANS_FAMILY_REINTEGRATION_GUIDES.map((guide) => guide.audience))).toEqual(new Set(["Veteran", "Spouse or family"]));
    for (const guide of VETERANS_FAMILY_REINTEGRATION_GUIDES) {
      expect(FAMILY_REINTEGRATION_PATHWAYS.some((pathway) => pathway.id === guide.pathway)).toBe(true);
      expect(guide.downloadUrl).toMatch(/^\/manus-storage\/Ability_Village_Veterans_Guide_7/);
      expect(guide.sourceLinks.every((source) => source.href.startsWith("https://"))).toBe(true);
    }
    expect(VETERANS_FAMILY_REINTEGRATION_GUIDES.filter((guide) => guide.slug === "coming-home-changed-us-too")).toHaveLength(1);
    expect(VETERANS_FAMILY_REINTEGRATION_GUIDES.filter((guide) => guide.slug === "health-disability-changing-roles-at-home")).toHaveLength(1);
    expect(VETERANS_FAMILY_REINTEGRATION_GUIDES.filter((guide) => guide.slug === "crisis-suicide-risk-family-safety-veteran")).toHaveLength(1);
    expect(VETERANS_FAMILY_REINTEGRATION_GUIDES.filter((guide) => guide.pathway === "safety")).toHaveLength(4);
    expect(VETERANS_FAMILY_REINTEGRATION_GUIDES.filter((guide) => guide.hasImmediateHelp)).toHaveLength(11);
  });

  it("organizes the 49 new supplied health, stability, advocacy, orientation, and safety guides without duplicate originals", () => {
    expect(VETERANS_EXTENDED_SUPPORT_GUIDES).toHaveLength(49);
    expect(new Set(VETERANS_EXTENDED_SUPPORT_GUIDES.map((guide) => guide.slug)).size).toBe(49);
    expect(new Set(VETERANS_EXTENDED_SUPPORT_GUIDES.map((guide) => guide.downloadUrl)).size).toBe(49);
    expect(VETERANS_EXTENDED_SUPPORT_PATHWAYS.map((pathway) => pathway.id)).toEqual(["orientation", "health", "stability", "advocacy", "safety"]);
    expect(VETERANS_EXTENDED_SUPPORT_GUIDES.filter((guide) => guide.pathway === "health")).toHaveLength(26);
    expect(VETERANS_EXTENDED_SUPPORT_GUIDES.filter((guide) => guide.pathway === "stability")).toHaveLength(10);
    expect(VETERANS_EXTENDED_SUPPORT_GUIDES.filter((guide) => guide.pathway === "advocacy")).toHaveLength(9);
    expect(VETERANS_EXTENDED_SUPPORT_GUIDES.filter((guide) => guide.pathway === "orientation")).toHaveLength(3);
    expect(VETERANS_EXTENDED_SUPPORT_GUIDES.filter((guide) => guide.pathway === "safety")).toHaveLength(1);
    expect(VETERANS_EXTENDED_SUPPORT_GUIDES.filter((guide) => guide.audience === "Veteran")).toHaveLength(13);
    expect(VETERANS_EXTENDED_SUPPORT_GUIDES.filter((guide) => guide.audience === "Family")).toHaveLength(14);
    expect(VETERANS_EXTENDED_SUPPORT_GUIDES.filter((guide) => guide.hasImmediateHelp)).toHaveLength(6);
    for (const guide of VETERANS_EXTENDED_SUPPORT_GUIDES) {
      expect(VETERANS_EXTENDED_SUPPORT_PATHWAYS.some((pathway) => pathway.id === guide.pathway)).toBe(true);
      expect(guide.downloadUrl).toMatch(/^\/manus-storage\//);
      expect(guide.sourceLinks.every((source) => source.href.startsWith("https://"))).toBe(true);
    }
    expect(VETERANS_EXTENDED_SUPPORT_GUIDES.filter((guide) => guide.slug === "tbi-concussion-head-injury-veteran")).toHaveLength(1);
    expect(VETERANS_EXTENDED_SUPPORT_GUIDES.filter((guide) => guide.slug === "tbi-concussion-head-injury-family")).toHaveLength(1);
    expect(VETERANS_EXTENDED_SUPPORT_GUIDES.filter((guide) => guide.slug === "sexual-domestic-abuse-rebuilding-safety")).toHaveLength(1);
  });

  it.skipIf(!RUN_BROWSER_TESTS)("renders the hub pathway, source-boundary language, and selected state links", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const page = await context.newPage();
    try {
      await page.goto("/veterans", { waitUntil: "domcontentloaded" });
      await page.locator('[data-testid="veterans-transition-navigator"]').waitFor();
      await page.setViewportSize({ width: 390, height: 844 });
      const floatingAskAnything = page.locator('[data-testid="floating-ask-anything"]');
      // PageLayout now renders task pathways below the hero, not the legacy
      // hub-hero-start-paths navigation. The assistant remains available here.
      expect(await page.locator('[data-testid="hub-task-pathways-veterans"]').count()).toBe(1);
      await page.waitForFunction(() => document.querySelector<HTMLButtonElement>('[data-testid="floating-ask-anything"]')?.disabled === false);
      expect(await floatingAskAnything.isEnabled()).toBe(true);
      await page.locator('[data-testid="veterans-transition-navigator"]').scrollIntoViewIfNeeded();
      await page.waitForFunction(() => document.querySelector<HTMLButtonElement>('[data-testid="floating-ask-anything"]')?.disabled === false);
      expect(await floatingAskAnything.isEnabled()).toBe(true);
      await page.setViewportSize({ width: 1280, height: 720 });
      expect(await page.getByRole("heading", { name: "Start with the stage you are in" }).count()).toBe(1);

      const guideFinder = page.locator('[data-testid="veterans-hub-guide-finder"]');
      await guideFinder.waitFor();
      expect(await guideFinder.getByRole("heading", { name: "Start with your question, not a long list" }).count()).toBe(1);
      expect(await guideFinder.locator('[data-testid="veterans-hub-guide-finder-total"]').innerText()).toContain("There are 94 guides across the Veterans Resource Hub.");
      await guideFinder.getByLabel("Search all Veterans guides").fill("housing stability");
      expect(await guideFinder.getByText("1 matching guide", { exact: true }).count()).toBe(1);
      expect(await guideFinder.locator('a[href="/veterans/everyday-support/housing-stability"]').count()).toBe(1);
      await guideFinder.getByLabel("Clear Veterans guide search and category").click();
      await guideFinder.getByRole("button", { name: "Family & coming home", exact: true }).click();
      expect(await guideFinder.getByText("21 matching guides", { exact: true }).count()).toBe(1);
      expect(await guideFinder.locator('[data-testid="veterans-hub-guide-finder-urgent-results"]').count()).toBe(1);
      await guideFinder.getByRole("button", { name: "Urgent & safety", exact: true }).click();
      expect(await guideFinder.getByText("17 matching guides", { exact: true }).count()).toBe(1);
      expect(await guideFinder.locator('[data-testid="veterans-hub-guide-finder-standard-results"]').count()).toBe(0);
      await guideFinder.getByRole("button", { name: "All guide categories", exact: true }).click();
      await guideFinder.getByLabel("Search all Veterans guides").fill("not-a-real-guide-topic");
      expect(await guideFinder.getByRole("heading", { name: "No guides match that search" }).count()).toBe(1);
      await guideFinder.getByLabel("Clear Veterans guide search and category").click();

      expect(await page.locator('[data-testid="veterans-transition-navigator"] a[href^="/veterans/"]').count()).toBeGreaterThanOrEqual(7);
      expect(await page.getByText("official source links", { exact: false }).count()).toBe(1);
      const priorityActions = page.locator('[data-testid="veterans-priority-actions"]');
      await priorityActions.waitFor();
      expect(await priorityActions.locator('a[href="/veterans/state-benefits"]').count()).toBe(1);
      expect(await priorityActions.locator('a[href="/veterans/first-va-claim"]').count()).toBe(1);
      expect(await priorityActions.locator('a[href="/veterans/va-healthcare"]').count()).toBe(1);
      expect(await priorityActions.locator('a[href="/veterans/everyday-support/need-help-now"]').count()).toBe(1);
      expect(await page.getByText("use the official state navigator for state-administered benefits", { exact: false }).count()).toBe(1);
      expect(await page.locator('a[href="https://www.va.gov/get-help-from-accredited-representative/"]').count()).toBeGreaterThanOrEqual(2);

      const everydayPathway = page.locator('[data-testid="veterans-everyday-support-pathway"]');
      await everydayPathway.waitFor();
      expect(await everydayPathway.getByRole("heading", { name: "When the next question is about everyday life, care, money, housing, or a system problem" }).count()).toBe(1);
      expect(await everydayPathway.locator('a[href="/veterans/everyday-support"]').count()).toBe(1);
      expect(await everydayPathway.getByText("Immediate danger: call 911", { exact: false }).count()).toBe(1);

      const civilianPathway = page.locator('[data-testid="veterans-civilian-transition-pathway"]');
      await civilianPathway.waitFor();
      expect(await civilianPathway.getByRole("heading", { name: "What comes next outside the military?" }).count()).toBe(1);
      expect(await civilianPathway.locator('a[href="/veterans/civilian-transition"]').count()).toBe(1);

      const familyPathway = page.locator('[data-testid="veterans-family-reintegration-pathway"]');
      await familyPathway.waitFor();
      expect(await familyPathway.getByRole("heading", { name: "Find support for the changes that happen at home" }).count()).toBe(1);
      expect(await familyPathway.locator('a[href="/veterans/family-reintegration"]').count()).toBe(1);
      expect(await familyPathway.getByText("Immediate danger: call 911", { exact: false }).count()).toBe(1);

      await page.goto("/veterans/family-reintegration", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Find the right guide for coming home, together" }).waitFor();
      expect(await page.getByText("21 guides shown", { exact: true }).count()).toBe(1);
      expect(await page.locator('[data-testid="family-reintegration-immediate-help"]').count()).toBe(1);
      expect(await page.getByText("If someone is in immediate danger, call 911.", { exact: true }).count()).toBe(1);
      expect(await page.locator('a[href="https://www.veteranscrisisline.net/"]').count()).toBeGreaterThanOrEqual(1);
      await page.getByRole("button", { name: "Spouse or family", exact: true }).click();
      expect(await page.getByText("11 guides shown", { exact: true }).count()).toBe(1);
      await page.getByRole("button", { name: "Separation and urgent safety", exact: true }).click();
      expect(await page.getByText("2 guides shown", { exact: true }).count()).toBe(1);
      await page.getByRole("button", { name: "All situations", exact: true }).click();
      await page.getByRole("button", { name: "All perspectives", exact: true }).click();
      await page.getByLabel("Search family reintegration guides").fill("caregiving");
      expect(await page.getByText("1 guides shown", { exact: true }).count()).toBe(1);
      expect(await page.getByRole("heading", { name: "When Family Roles Become Caregiving Roles" }).count()).toBe(1);
      await page.getByLabel("Search family reintegration guides").fill("");
      await page.locator('a[href="/veterans/family-reintegration/when-family-roles-become-caregiving-roles"]').click();
      await page.getByRole("heading", { name: "When Family Roles Become Caregiving Roles" }).waitFor();
      expect(await page.getByRole("heading", { name: "Use it to organize one next conversation and next step" }).count()).toBe(1);
      expect(await page.locator('a[href*="Ability_Village_Veterans_Guide_7F_F_When_Family_Roles_Become_Caregiving_Roles"]').count()).toBe(1);
      expect(await page.locator('a[href="https://www.caregiver.va.gov/"]').count()).toBe(1);
      expect(await page.locator('[data-testid="family-guide-immediate-help"]').count()).toBe(0);

      await page.goto("/veterans/family-reintegration/crisis-suicide-risk-family-safety-family", { waitUntil: "domcontentloaded" });
      await page.locator('[data-testid="family-guide-immediate-help"]').waitFor();
      expect(await page.getByRole("heading", { name: "Crisis, Suicide Risk and Family Safety" }).count()).toBe(1);
      expect(await page.getByText("If someone is in immediate danger, call 911.", { exact: true }).count()).toBe(1);
      expect(await page.getByText("988, then press 1", { exact: false }).count()).toBeGreaterThanOrEqual(1);
      expect(await page.locator('a[href="https://www.veteranscrisisline.net/"]').count()).toBeGreaterThanOrEqual(2);
      expect(await page.locator("body").innerText()).not.toContain("lethal means");

      await page.goto("/veterans/everyday-support", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Health, stability and getting unstuck—one next question at a time" }).waitFor();
      expect(await page.getByText("49 guides shown", { exact: true }).count()).toBe(1);
      expect(await page.locator('[data-testid="extended-veterans-immediate-help"]').count()).toBe(1);
      expect(await page.locator('[data-testid="extended-veterans-urgent-guides"]').count()).toBe(1);
      await page.getByRole("button", { name: "Veteran", exact: true }).click();
      expect(await page.getByRole("heading", { name: "Sleep" }).count()).toBe(1);
      await page.getByRole("button", { name: "All perspectives", exact: true }).click();
      await page.getByLabel("Search Veterans everyday-support guides").fill("housing stability");
      expect(await page.getByText("1 guides shown", { exact: true }).count()).toBe(1);
      expect(await page.getByRole("heading", { name: "Housing Stability" }).count()).toBe(1);
      await page.getByLabel("Search Veterans everyday-support guides").fill("");
      await page.locator('a[href="/veterans/everyday-support/tbi-concussion-head-injury-veteran"]').click();
      await page.getByRole("heading", { name: "TBI, Concussion and Head Injury" }).waitFor();
      expect(await page.getByRole("heading", { name: "Prepare the next useful question" }).count()).toBe(1);
      expect(await page.locator('a[href*="Ability_Village_Veterans_Guide_8D_V_TBI_Concussion_and_Head_Injury"]').count()).toBe(1);
      expect(await page.locator('a[href="https://www.va.gov/health-care/"]').count()).toBe(1);
      await page.goto("/veterans/everyday-support/sexual-domestic-abuse-rebuilding-safety", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Sexual Abuse, Domestic Abuse and Rebuilding Safety" }).waitFor();
      expect(await page.getByText("If someone is in immediate danger, call 911.", { exact: true }).count()).toBe(1);
      expect(await page.locator('a[href="https://www.veteranscrisisline.net/"]').count()).toBeGreaterThanOrEqual(1);
      expect(await page.locator('a[href="https://www.thehotline.org/"]').count()).toBe(1);
      expect(await page.locator('a[href="https://rainn.org/"]').count()).toBe(1);
      expect(await page.locator('a[href="https://safehelpline.org/"]').count()).toBe(1);
      expect(await page.locator("body").innerText()).not.toContain("strangulation");

      await page.goto("/veterans/civilian-transition", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Build your next civilian chapter, one practical step at a time" }).waitFor();
      expect(await page.getByText("18 guides shown", { exact: true }).count()).toBe(1);
      await page.getByLabel("Search civilian transition guides").fill("résumé");
      expect(await page.getByText("1 guides shown", { exact: true }).count()).toBe(1);
      expect(await page.getByRole("heading", { name: "Turn Military Experience Into a Civilian Résumé" }).count()).toBe(1);
      await page.getByLabel("Search civilian transition guides").fill("");
      await page.getByRole("button", { name: "All guides", exact: true }).click();
      await page.getByRole("button", { name: "Build the next chapter", exact: true }).click();
      expect(await page.getByText("3 guides shown", { exact: true }).count()).toBe(1);
      expect(await page.locator('a[href*="Ability_Village_Veterans_Guide_6U_Working_for_Yourself"]').count()).toBe(1);
      await page.getByRole("button", { name: "All guides", exact: true }).click();
      await page.locator('a[href="/veterans/civilian-transition/civilian-resume"]').click();
      await page.getByRole("heading", { name: "Turn Military Experience Into a Civilian Résumé" }).waitFor();
      expect(await page.getByRole("heading", { name: "Use it to organize your next conversation and next step" }).count()).toBe(1);
      expect(await page.locator('a[href*="Ability_Village_Veterans_Guide_6E_Turn_Military_Experience"]').count()).toBe(1);
      expect(await page.getByText("do not determine individual job fit", { exact: false }).count()).toBe(1);

      await page.goto("/veterans/first-va-claim", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Filing Your First VA Disability Claim" }).waitFor();
      expect(await page.getByText("general information, not legal, medical, or individualized benefits advice", { exact: false }).count()).toBe(1);
      expect(await page.locator('a[href="https://www.va.gov/disability/how-to-file-claim/"]').count()).toBe(1);

      await page.goto("/veterans/state-benefits", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "50-State Veterans Benefits Navigator" }).waitFor();
      await page.locator("#veterans-state").selectOption("New York");
      const result = page.locator('[data-testid="veterans-state-navigator-result"]');
      await result.waitFor();
      expect(await result.locator('a[href="https://veterans.ny.gov/"]').count()).toBe(1);
      expect(await result.locator('a[href="https://veterans.ny.gov/office-locations"]').count()).toBe(1);

      await page.getByLabel("Search by state or help model").fill("new york");
      const matchingResults = page.getByLabel("Matching state results");
      expect(await matchingResults.getByRole("button", { name: /New York/ }).count()).toBe(1);
      expect(await matchingResults.getByRole("button", { name: /Texas/ }).count()).toBe(0);
      await page.getByLabel("Clear state navigator search").click();

      await page.getByRole("button", { name: "Tribal Veteran support", exact: true }).click();
      expect(await matchingResults.getByRole("button", { name: /Alaska/ }).count()).toBe(1);
      expect(await matchingResults.getByRole("button", { name: /New York/ }).count()).toBe(0);
      await page.getByRole("button", { name: "All help models" }).click();

      await page.getByLabel("First state").selectOption("New York");
      await page.getByLabel("Second state").selectOption("Texas");
      const comparison = page.locator('[data-testid="veterans-state-comparison"]');
      await comparison.waitFor();
      expect(await comparison.getByRole("columnheader", { name: "New York" }).count()).toBe(1);
      expect(await comparison.getByRole("columnheader", { name: "Texas" }).count()).toBe(1);
      expect(await comparison.locator('a[href="https://veterans.ny.gov/office-locations"]').count()).toBe(1);
      expect(await comparison.locator('a[href="https://tvc.texas.gov/claims/resources/"]').count()).toBe(1);
      expect(await page.getByText("does not compare benefit amounts, eligibility", { exact: false }).count()).toBe(1);
      expect(await page.getByText("Links in this navigator were reviewed in September 2026", { exact: false }).count()).toBe(1);
    } finally {
      await browser.close();
    }
  }, 60_000);
});

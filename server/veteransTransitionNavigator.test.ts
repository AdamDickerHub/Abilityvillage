import { describe, expect, it } from "vitest";
import { chromium } from "playwright-core";
import { VETERANS_STATE_NAVIGATOR } from "../client/src/data/veteransStateNavigator";
import { getVeteransHelpCategories, matchesVeteransStateSearch } from "../client/src/lib/veteransStateNavigator";
import { VETERANS_TRANSITION_GUIDES } from "../client/src/pages/veterans/VeteransTransitionGuide";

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

  it("renders the hub pathway, source-boundary language, and selected state links", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000" });
    const page = await context.newPage();
    try {
      await page.goto("/veterans", { waitUntil: "domcontentloaded" });
      await page.locator('[data-testid="veterans-transition-navigator"]').waitFor();
      expect(await page.getByRole("heading", { name: "Start with the stage you are in" }).count()).toBe(1);
      expect(await page.locator('[data-testid="veterans-transition-navigator"] a[href^="/veterans/"]').count()).toBeGreaterThanOrEqual(7);
      expect(await page.getByText("official source links", { exact: false }).count()).toBe(1);
      const priorityActions = page.locator('[data-testid="veterans-priority-actions"]');
      await priorityActions.waitFor();
      expect(await priorityActions.locator('a[href="/veterans/state-benefits"]').count()).toBe(1);
      expect(await priorityActions.locator('a[href="/veterans/first-va-claim"]').count()).toBe(1);
      expect(await priorityActions.locator('a[href="/veterans/va-healthcare"]').count()).toBe(1);
      expect(await priorityActions.locator('a[href="/veterans/crisis-situations#top-50-issues"]').count()).toBe(1);
      expect(await page.getByText("use the official state navigator for state-administered benefits", { exact: false }).count()).toBe(1);
      expect(await page.locator('a[href="https://www.va.gov/get-help-from-accredited-representative/"]').count()).toBeGreaterThanOrEqual(2);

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
  }, 45_000);
});

// Explicitly authorized live verification; no business submissions.
import { mkdir } from "node:fs/promises";
import { chromium, type Page, type BrowserContext } from "playwright-core";
import { expect, test as baseTest } from "vitest";
const test = process.env.LIVE_DIRECTORY_ACCEPTANCE === "1" ? baseTest : baseTest.skip;
import AxeBuilder from "@axe-core/playwright";
import { getConditionSearchTerms } from "../shared/conditionSearch";

const evidence = "/home/ubuntu/reports/directory-restoration/live/browser";
const condition = "Autism Spectrum Disorder (ASD)";
async function api(context: BrowserContext, input: Record<string, unknown>) {
  const response = await context.request.get(`/api/trpc/directory.search?input=${encodeURIComponent(JSON.stringify({ json: { type: "all", limit: 20, offset: 0, sortBy: "name_asc", ...input } }))}`);
  expect(response.ok()).toBe(true);
  const payload = await response.json();
  expect(payload.error).toBeUndefined();
  return payload.result.data.json;
}
async function ready(page: Page) {
  await page.waitForFunction(() => {
    const results = document.querySelector('[data-testid="directory-results"]');
    return results && results.getAttribute("aria-busy") === "false" && results.querySelectorAll("article").length > 0;
  }, undefined, { timeout: 45_000 });
}
async function ids(page: Page) {
  return page.locator('[data-testid="directory-results"] article').evaluateAll(elements => elements.map(element => element.getAttribute("data-listing-id")));
}
async function noOverflow(page: Page) {
  expect(await page.locator("main").evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
}

for (const width of [1280, 390, 320]) {
  test(`Search Directory exposes all records and durable state + condition filters at ${width}px`, async () => {
    await mkdir(evidence, { recursive: true });
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "https://abilityvillage.com", viewport: { width, height: 900 } });
    context.setDefaultTimeout(20_000);
    const page = await context.newPage();
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    try {
      console.log(`[${width}px] reading full public API counts`);
      const all = await api(context, {});
      const professionals = await api(context, { type: "Professional" });
      const organizations = await api(context, { type: "Organization" });
      expect(all.total).toBe(professionals.total + organizations.total);
      expect(all.total).toBeGreaterThan(39_000);
      await page.goto("/", { waitUntil: "domcontentloaded" });
      if (width < 1280) {
        await page.getByRole("button", { name: "Open main menu", exact: true }).click();
        await page.getByRole("dialog", { name: "Main menu" }).getByRole("link", { name: "Directory", exact: true }).click();
      } else await page.getByRole("link", { name: "Directory", exact: true }).first().click();
      await ready(page);
      console.log(`[${width}px] full directory loaded`);
      expect(new URL(page.url()).pathname).toBe("/directory");
      expect(new URL(page.url()).search).toBe("");
      const type = page.getByLabel("Listing type", { exact: true });
      const state = page.getByLabel("State / Province", { exact: true });
      const conditionSelect = page.getByLabel("Condition", { exact: true });
      const sort = page.getByLabel("Sort by:", { exact: true });
      expect(await type.inputValue()).toBe("all");
      expect(await state.isEnabled()).toBe(true);
      expect(await conditionSelect.isVisible()).toBe(true);
      expect(await page.getByText(`${all.total.toLocaleString()} Listings`, { exact: true }).count()).toBe(1);
      expect(await page.getByRole("button", { name: "Toggle directory filters" }).getAttribute("aria-expanded")).toBe("true");
      await sort.selectOption("name_asc");
      await ready(page);
      expect(await ids(page)).toEqual(all.results.map((record: any) => String(record.id)));
      expect(await page.locator('[data-testid="directory-results"] article[data-listing-type="Organization"]').count()).toBeGreaterThan(0);
      await noOverflow(page);
      await page.screenshot({ path: `${evidence}/full-${width}.png`, fullPage: false });

      console.log(`[${width}px] checking combined New York + condition filters`);
      await state.selectOption("usa:New York");
      await page.waitForFunction(() => {
        const label = [...document.querySelectorAll("label")].find(element => element.querySelector("span")?.textContent === "Condition");
        return [...(label?.querySelector("select")?.options ?? [])].some(option => option.value === "Autism Spectrum Disorder (ASD)");
      }, undefined, { timeout: 45_000 });
      await conditionSelect.selectOption(condition);
      await ready(page);
      const expected = await api(context, { region: "usa", state: "NY", condition, conditionTerms: getConditionSearchTerms(condition) });
      expect(expected.total).toBeGreaterThan(20);
      expect(await ids(page)).toEqual(expected.results.map((record: any) => String(record.id)));
      const url = new URL(page.url());
      expect(url.searchParams.get("type")).toBe("all");
      expect(url.searchParams.get("state")).toBe("New York");
      expect(url.searchParams.get("condition")).toBe(condition);
      expect(url.searchParams.get("sort")).toBe("name_asc");
      expect(await type.inputValue()).toBe("all");
      await page.reload({ waitUntil: "domcontentloaded" });
      await ready(page);
      expect(await state.inputValue()).toBe("New York");
      expect(await conditionSelect.inputValue()).toBe(condition);
      expect(await sort.inputValue()).toBe("name_asc");
      expect(await ids(page)).toEqual(expected.results.map((record: any) => String(record.id)));
      await page.getByRole("button", { name: "Next →", exact: true }).click();
      await ready(page);
      const next = await api(context, { region: "usa", state: "NY", condition, conditionTerms: getConditionSearchTerms(condition), offset: 20 });
      expect(await ids(page)).toEqual(next.results.map((record: any) => String(record.id)));
      await sort.selectOption("state_asc");
      await ready(page);
      expect(new URL(page.url()).searchParams.get("sort")).toBe("state_asc");
      expect(await page.getByRole("button", { name: "← Previous", exact: true }).count()).toBe(0);
      await noOverflow(page);
      await conditionSelect.scrollIntoViewIfNeeded();
      await page.screenshot({ path: `${evidence}/filtered-${width}.png`, fullPage: false });
      const axe = await new AxeBuilder({ page }).include('section[aria-labelledby="directory-browse-heading"]').withRules(["label", "select-name", "button-name", "color-contrast"]).analyze();
      expect(axe.violations).toEqual([]);
      await page.getByRole("button", { name: "Clear all", exact: true }).click();
      await ready(page);
      expect(new URL(page.url()).search).toBe("");
      expect(await type.inputValue()).toBe("all");
      expect(await state.inputValue()).toBe("");
      expect(await conditionSelect.inputValue()).toBe("");
      expect(await sort.inputValue()).toBe("relevance");
      await page.reload({ waitUntil: "domcontentloaded" });
      await ready(page);
      expect(new URL(page.url()).search).toBe("");
      console.log(`[${width}px] checking explicit organizations scope`);
      await type.selectOption("Organization");
      await ready(page);
      await sort.selectOption("name_asc");
      await ready(page);
      expect(await ids(page)).toEqual(organizations.results.map((record: any) => String(record.id)));
      expect(await page.locator('[data-testid="directory-results"] article[data-listing-type="Professional"]').count()).toBe(0);
      await noOverflow(page);
      expect(errors).toEqual([]);
    } finally { await context.close(); await browser.close(); }
  }, 180_000);
}

test("professional condition/healthcare paths remain scoped and NY Dental Hub still uses the approved workbook", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "https://abilityvillage.com", viewport: { width: 1280, height: 900 } });
  context.setDefaultTimeout(20_000);
    const page = await context.newPage();
  try {
    await page.goto(`/directory?condition=${encodeURIComponent(condition)}`, { waitUntil: "domcontentloaded" });
    await ready(page);
    expect(await page.getByLabel("Listing type", { exact: true }).inputValue()).toBe("Professional");
    expect(await page.locator('[data-testid="directory-results"] article[data-listing-type="Organization"]').count()).toBe(0);
    await page.goto("/directory?type=healthcare", { waitUntil: "domcontentloaded" });
    await ready(page);
    expect(await page.getByLabel("Listing type", { exact: true }).isDisabled()).toBe(true);
    await page.getByLabel("State / Province", { exact: true }).selectOption("usa:New York");
    await ready(page);
    expect(new URL(page.url()).searchParams.get("type")).toBe("healthcare");
    expect(await page.getByRole("heading", { name: "New York Healthcare Professional Directory", exact: true }).count()).toBe(1);
    await page.goto("/directory?via=dental-hub&type=Professional&region=usa&state=NY&profession=Dentist", { waitUntil: "domcontentloaded" });
    await page.waitForURL(/\/dentistry\/new-york/, { timeout: 30_000 });
  } finally { await context.close(); await browser.close(); }
}, 120_000);

test("a failed full-directory request preserves filters and offers a real retry", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "https://abilityvillage.com", viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  context.setDefaultTimeout(20_000);
  try {
    await context.route("**/api/trpc/**", async route => {
      if (route.request().url().includes("directory.search")) await route.abort("failed");
      else await route.continue();
    });
    await page.goto("/directory?type=all&region=usa&state=NY&sort=state_asc", { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Try loading directory again", exact: true }).waitFor({ timeout: 90_000 });
    expect(await page.getByLabel("Listing type", { exact: true }).inputValue()).toBe("all");
    expect(await page.getByLabel("State / Province", { exact: true }).inputValue()).toBe("New York");
    expect(await page.getByLabel("Sort by:", { exact: true }).inputValue()).toBe("state_asc");
    await context.unroute("**/api/trpc/**");
    await page.getByRole("button", { name: "Try loading directory again", exact: true }).click();
    await ready(page);
    expect(await page.getByRole("button", { name: "Try loading directory again", exact: true }).count()).toBe(0);
    expect(new URL(page.url()).searchParams.get("state")).toBe("NY");
    await noOverflow(page);
  } finally { await context.close(); await browser.close(); }
}, 150_000);

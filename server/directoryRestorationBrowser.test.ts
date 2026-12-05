import { mkdir } from "node:fs/promises";
import { chromium, type Page, type BrowserContext } from "playwright-core";
import { expect, test } from "vitest";
import AxeBuilder from "@axe-core/playwright";
import { getConditionSearchTerms } from "../shared/conditionSearch";

const evidence = "/home/ubuntu/reports/directory-restoration/browser";
async function setup(width = 1280) {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  // Real provider acceptance must use an authorized project origin. The SDK
  // intentionally rejects localhost; do not weaken the key's origin restriction.
  const context = await browser.newContext({ baseURL: process.env.TEST_BASE_URL || "http://localhost:3000", viewport: { width, height: 900 } });
  context.setDefaultTimeout(25000);
  await context.addInitScript(() => { if (window.top === window) localStorage.setItem("abilityhub_region", "usa"); });
  const page = await context.newPage();
  return { browser, context, page, close: async () => { await context.close(); await browser.close(); } };
}
async function api(context: BrowserContext, input: Record<string, unknown>) {
  const response = await context.request.get(`/api/trpc/directory.search?input=${encodeURIComponent(JSON.stringify({ json: { type: "all", region: "usa", limit: 20, offset: 0, sortBy: "name_asc", ...input } }))}`);
  expect(response.ok()).toBe(true);
  const payload = await response.json(); expect(payload.error).toBeUndefined(); return payload.result.data.json;
}
async function ready(page: Page) {
  const requests: string[] = [];
  const capture = (response: any) => { const url = new URL(response.url()); if (url.origin === new URL(page.url()).origin && url.pathname.startsWith("/api/trpc/")) requests.push(`${response.status()} ${url.pathname}`); };
  page.on("response", capture);
  try {
    await page.waitForFunction(() => document.querySelector('[data-testid="directory-results"]')?.getAttribute("aria-busy") === "false", undefined, { timeout: 60000 });
  } catch (error) {
    console.error("Directory initialization evidence", { url: page.url(), requests, body: (await page.locator("body").innerText()).slice(0, 5000) });
    await page.screenshot({ path: `${evidence}/initialization-failure.png`, fullPage: false });
    throw error;
  } finally { page.off("response", capture); }
}
async function expectIds(page: Page, rows: any[]) {
  await page.waitForFunction(expected => JSON.stringify([...document.querySelectorAll('[data-testid="directory-results"] article')].map(element => element.getAttribute("data-listing-id"))) === JSON.stringify(expected), rows.map(row => String(row.id)), { timeout: 45000 });
}
async function noOverflow(page: Page) {
  expect(await page.locator("main").evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
}

for (const width of [1280, 390, 320]) {
  test(`restored visible filters, counted choices and keyboard details work at ${width}px`, async () => {
    await mkdir(evidence, { recursive: true }); const { page, close } = await setup(width);
    const errors: string[] = []; page.on("pageerror", error => errors.push(error.message));
    try {
      await page.goto("/directory?region=usa", { waitUntil: "domcontentloaded" }); await ready(page);
      expect(await page.getByRole("button", { name: "Toggle directory filters" }).getAttribute("aria-expanded")).toBe("true");
      for (const label of ["What do you need?", "Profession / occupation", "Recorded category / specialty", "Insurance", "Language", "Age group", "Visit type", "Availability", "ADA accessible", "Specific service or support", "U.S. ZIP code"]) expect(await page.getByLabel(label, { exact: true }).isVisible()).toBe(true);
      await page.waitForFunction(() => [...document.querySelectorAll("select option")].some(option => /Occupational Therapy Assistant.*\([\d,]+\)/.test(option.textContent ?? "")), undefined, { timeout: 60000 });
      const categories = await page.getByLabel("Recorded category / specialty", { exact: true }).locator("option").allTextContents();
      expect(categories.length).toBeGreaterThan(10); expect(categories.some(text => /\([\d,]+\)/.test(text))).toBe(true);
      expect((await page.getByLabel("U.S. ZIP code", { exact: true }).boundingBox())!.width).toBeGreaterThanOrEqual(width < 640 ? 220 : 180);
      await noOverflow(page);
      await page.getByRole("heading", { name: "Browse the directory", exact: true }).scrollIntoViewIfNeeded();
      await page.screenshot({ path: `${evidence}/browse-${width}.png`, fullPage: false });
      const axe = await new AxeBuilder({ page }).include('section[aria-labelledby="directory-browse-heading"]').withRules(["label", "select-name", "button-name", "color-contrast"]).analyze(); expect(axe.violations).toEqual([]);
      const details = page.locator('[data-testid="directory-results"] article').first().getByRole("button", { name: /^View details for / });
      await details.scrollIntoViewIfNeeded(); await details.focus(); await page.keyboard.press("Enter");
      const dialog = page.getByRole("dialog", { name: /./ }); await dialog.waitFor();
      await page.keyboard.press("Tab"); expect(await dialog.evaluate(element => element.contains(document.activeElement))).toBe(true);
      await page.keyboard.press("Escape"); expect(await page.getByRole("dialog").count()).toBe(0);
      expect(await details.evaluate(element => element === document.activeElement)).toBe(true);
      expect(errors).toEqual([]);
    } finally { await close(); }
  }, 150000);
}

test("recorded occupations distinguish therapists from assistants using the real complete result set", async () => {
  const { page, context, close } = await setup();
  try {
    await page.goto("/directory?region=usa&type=Professional&sort=name_asc", { waitUntil: "domcontentloaded" }); await ready(page);
    const therapist = await api(context, { type: "Professional", profession: "Occupational Therapist" });
    const assistant = await api(context, { type: "Professional", profession: "Occupational Therapy Assistant" });
    expect(therapist.total).toBeGreaterThan(0); expect(assistant.total).toBeGreaterThan(therapist.total);
    await page.getByLabel("Profession / occupation", { exact: true }).selectOption("Occupational Therapist"); await expectIds(page, therapist.results);
    // Some historical records explicitly contain both classifications. A match
    // must be the published Therapist token, not an assumption about array order.
    expect(therapist.results.every((row: any) => [row.category, ...(row.specialties ?? [])].some(value => /(^|[^a-z0-9])occupational therapist([^a-z0-9]|$)/i.test(String(value))))).toBe(true);
    await page.reload({ waitUntil: "domcontentloaded" }); await expectIds(page, therapist.results);
    expect(await page.getByLabel("Profession / occupation", { exact: true }).inputValue()).toBe("Occupational Therapist");
    await page.getByLabel("Profession / occupation", { exact: true }).selectOption("Occupational Therapy Assistant"); await expectIds(page, assistant.results);
    await noOverflow(page);
  } finally { await close(); }
}, 150000);

test("provider-choice insurance counts equal the professional results selected from all listings", async () => {
  const { page, context, close } = await setup(320);
  try {
    await page.goto("/directory?region=usa&sort=name_asc", { waitUntil: "domcontentloaded" }); await ready(page);
    const expected = await api(context, { type: "Professional", insurance: "__unknown__" });
    await page.waitForFunction(() => /Not listed.*\([\d,]+\)/.test(document.querySelector('select[aria-label="Insurance"] option[value="__unknown__"]')?.textContent ?? ""), undefined, { timeout: 60000 });
    const option = await page.getByLabel("Insurance", { exact: true }).locator('option[value="__unknown__"]').innerText();
    expect(Number(option.match(/\(([\d,]+)\)$/)![1].replaceAll(",", ""))).toBe(expected.total);
    await page.getByLabel("Insurance", { exact: true }).selectOption("__unknown__"); await expectIds(page, expected.results);
    expect(await page.getByLabel("Listing type", { exact: true }).inputValue()).toBe("Professional");
    await page.reload({ waitUntil: "domcontentloaded" }); await expectIds(page, expected.results); await noOverflow(page);
  } finally { await close(); }
}, 150000);

test("expanded filters survive reload, typing, back navigation and clearing", async () => {
  const { page, close } = await setup(390);
  try {
    await page.goto("/directory?region=usa&type=Professional&insurance=Medicaid&language=English&ageGroup=children&visitType=telehealth&availability=waitlist&adaAccessible=yes&sort=name_desc", { waitUntil: "domcontentloaded" }); await ready(page);
    for (const [label, value] of [["Insurance", "Medicaid"], ["Language", "English"], ["Age group", "children"], ["Visit type", "telehealth"], ["Availability", "waitlist"], ["ADA accessible", "yes"]]) expect(await page.getByLabel(label, { exact: true }).inputValue()).toBe(value);
    const service = page.getByLabel("Specific service or support", { exact: true }); await service.pressSequentially("respite", { delay: 60 });
    await page.waitForURL(url => url.searchParams.get("service") === "respite"); expect(await service.inputValue()).toBe("respite");
    await page.reload({ waitUntil: "domcontentloaded" }); await ready(page); expect(await service.inputValue()).toBe("respite");
    await page.getByLabel("Insurance", { exact: true }).selectOption("Aetna"); await page.waitForURL(url => url.searchParams.get("insurance") === "Aetna");
    await page.goBack({ waitUntil: "domcontentloaded" }); await ready(page); expect(await page.getByLabel("Insurance", { exact: true }).inputValue()).toBe("Medicaid");
    await page.getByRole("button", { name: "Clear all", exact: true }).click(); await page.waitForURL(url => !url.search); await ready(page);
    expect(await service.inputValue()).toBe(""); expect(await page.getByLabel("Insurance", { exact: true }).inputValue()).toBe("");
    expect(await page.getByLabel("Listing type", { exact: true }).inputValue()).toBe("all"); await noOverflow(page);
  } finally { await close(); }
}, 150000);

test("multiple conditions use OR or AND against real data and condition-specific financial guidance remains separate", async () => {
  const { page, context, close } = await setup();
  const condition = "Autism Spectrum Disorder (ASD)"; const extra = "Cerebral Palsy";
  try {
    const common = { condition, conditionTerms: getConditionSearchTerms(condition), additionalConditions: [extra] };
    const any = await api(context, { ...common, conditionMatch: "any" }); const all = await api(context, { ...common, conditionMatch: "all" });
    expect(any.total).toBeGreaterThan(all.total);
    const query = new URLSearchParams({ region: "usa", type: "all", condition, conditions: JSON.stringify([extra]), sort: "name_asc" });
    await page.goto(`/directory?${query}`, { waitUntil: "domcontentloaded" }); await expectIds(page, any.results);
    await page.getByLabel("Match selected conditions", { exact: true }).selectOption("all"); await expectIds(page, all.results);
    await page.reload({ waitUntil: "domcontentloaded" }); await expectIds(page, all.results); expect(await page.getByLabel("Match selected conditions", { exact: true }).inputValue()).toBe("all");
    await page.getByRole("button", { name: `Additional condition: ${extra}`, exact: true }).click();
    await page.getByLabel("What do you need?", { exact: true }).selectOption("grants_financial");
    await page.waitForFunction(() => document.body.textContent?.includes("Financial-help guidance for Autism"), undefined, { timeout: 30000 });
    expect(await page.getByRole("link", { name: /condition.*guide|full.*guide/i }).count()).toBeGreaterThan(0);
    expect(await page.getByLabel("Listing type", { exact: true }).inputValue()).toBe("all");
    await noOverflow(page);
  } finally { await close(); }
}, 150000);

test("anonymous ZIP uses the real resolver, keeps origins out of URLs, restores radius, and recovers from lookup errors", async () => {
  const { page, close, context } = await setup(390);
  try {
    await page.goto("/directory?region=usa&sort=distance&radiusKm=80", { waitUntil: "domcontentloaded" }); await ready(page);
    const zip = page.getByLabel("U.S. ZIP code", { exact: true }); const submit = page.getByRole("button", { name: "Search near ZIP", exact: true });
    await zip.fill("12"); await submit.click(); expect(await page.getByText("Enter a five-digit U.S. ZIP code, such as 10001.", { exact: true }).isVisible()).toBe(true);
    await zip.fill("10001"); await submit.click();
    await page.getByText(/Using ZIP 10001\./).waitFor({ timeout: 45000 });
    expect(new URL(page.url()).searchParams.get("originLat")).toBeNull(); expect(new URL(page.url()).searchParams.get("zip")).toBeNull();
    expect(await page.getByRole("slider", { name: "Distance Radius", exact: true }).inputValue()).toBe("80");
    expect(await page.getByRole("button", { name: "Only show results within this radius On", exact: true }).getAttribute("aria-pressed")).toBe("true");
    await page.getByRole("button", { name: "Clear distance", exact: true }).click();
    await context.route("**/api/trpc/directory.resolveUsZip**", route => route.abort("failed"));
    await submit.click(); await page.getByText(/We could not look up that ZIP right now/).waitFor({ timeout: 30000 });
    expect(new URL(page.url()).pathname).toBe("/directory");
    await context.unroute("**/api/trpc/directory.resolveUsZip**"); await submit.click(); await page.getByText(/Using ZIP 10001\./).waitFor({ timeout: 45000 });
    await page.reload({ waitUntil: "domcontentloaded" }); await ready(page); expect(await zip.inputValue()).toBe("");
    expect(await page.getByRole("button", { name: "Clear distance", exact: true }).count()).toBe(0); await noOverflow(page);
  } finally { await close(); }
}, 180000);

test("an outstanding count request never blocks actual listing results", async () => {
  const { page, context, close } = await setup(390);
  let release: () => void = () => {};
  const gate = new Promise<void>(resolve => { release = resolve; });
  let countsRequested = false;
  try {
    await context.route("**/api/trpc/**", async route => {
      if (route.request().url().includes("directory.getFilterCounts")) { countsRequested = true; await gate; }
      await route.continue();
    });
    await page.goto("/directory?region=usa", { waitUntil: "domcontentloaded" });
    await ready(page);
    expect(countsRequested).toBe(true);
    expect(await page.locator('[data-testid="directory-results"] article').count()).toBeGreaterThan(0);
    expect(await page.getByLabel("Condition", { exact: true }).locator("option").first().innerText()).toContain("Loading");
    release();
  } finally { release(); await close(); }
}, 45000);

test("shared-website offices remain visible with count-consistent radius pages", async () => {
  const { page, context, close } = await setup(320);
  try {
    const common = { originLat: 40.7536854, originLng: -73.9991637, sortBy: "distance", strictRadiusOnly: true, radiusKm: 80 };
    const full = await api(context, { ...common, limit: 50 });
    const first = await api(context, common);
    const next = await api(context, { ...common, offset: 20 });
    expect(full.total).toBeGreaterThan(20);
    expect(full.total).toBeLessThanOrEqual(50);
    expect(full.results).toHaveLength(full.total);
    expect([...first.results, ...next.results].map((row: any) => row.id)).toEqual(full.results.map((row: any) => row.id));
    expect(full.results.some((row: any) => Number(row.id) === 534491)).toBe(true);
    expect(full.results.some((row: any) => Number(row.id) === 534489)).toBe(true);
    await page.goto("/directory?region=usa&sort=distance&radiusKm=80", { waitUntil: "domcontentloaded" }); await ready(page);
    await page.getByLabel("U.S. ZIP code", { exact: true }).fill("10001");
    await page.getByRole("button", { name: "Search near ZIP", exact: true }).click();
    await page.getByText(/Using ZIP 10001\./).waitFor({ timeout: 45000 }); await expectIds(page, first.results);
    expect(await page.locator('[data-testid="directory-results"] article').count()).toBe(20);
    await page.getByRole("button", { name: "Next →", exact: true }).click(); await expectIds(page, next.results);
    expect(await page.locator('[data-testid="directory-results"] article').count()).toBe(full.total - 20);
    await noOverflow(page);
  } finally { await close(); }
}, 150000);

for (const width of [1280, 390, 320]) test(`the actual map uses the real database page, keeps pagination, and opens record details at ${width}px`, async () => {
  const { page, context, close } = await setup(width);
  try {
    await page.goto("/directory?region=usa&sort=distance", { waitUntil: "domcontentloaded" }); await ready(page);
    await page.getByLabel("U.S. ZIP code", { exact: true }).fill("10001");
    await page.getByRole("button", { name: "Search near ZIP", exact: true }).click();
    await page.getByText(/Using ZIP 10001\./).waitFor({ timeout: 45000 }); await ready(page);
    const expected = await api(context, { originLat: 40.7536854, originLng: -73.9991637, sortBy: "distance" });
    expect(expected.results.some((row: any) => typeof row.distanceKm === "number")).toBe(true);
    await expectIds(page, expected.results);
    expect(await page.locator('[data-testid="directory-results"] article').first().innerText()).toMatch(/miles? away/);
    await page.getByRole("button", { name: "Near Me map view", exact: true }).click();
    const map = page.getByTestId("directory-map"); await map.waitFor();
    await map.getByText(`Current-page listing locations (${expected.results.length})`, { exact: true }).click();
    expect(await map.locator("details").last().locator("li strong").allTextContents()).toEqual(expected.results.map((row: any) => row.name));
    await page.waitForFunction(() => !!(window as any).google?.maps && !!document.querySelector('[data-testid="directory-map"] .gm-style'), undefined, { timeout: 40000 });
    await map.getByText(new RegExp(`${expected.results.length} street-address locations`)).waitFor({ timeout: 30000 });
    await map.getByRole("button", { name: /street-address location$/ }).first().waitFor({ state: "visible", timeout: 30000 });
    await map.locator('.gm-style').first().scrollIntoViewIfNeeded(); await page.screenshot({ path: `${evidence}/real-map-${width}.png`, fullPage: false });
    await page.getByRole("button", { name: "Next →", exact: true }).click();
    const next = await api(context, { originLat: 40.7536854, originLng: -73.9991637, sortBy: "distance", offset: 20 }); await expectIds(page, next.results);
    await page.waitForFunction(names => JSON.stringify([...document.querySelectorAll('[data-testid="directory-map"] details:last-child li strong')].map(node => node.textContent)) === JSON.stringify(names), next.results.map((row: any) => row.name));
    expect(await map.getByTestId("directory-map-page-label").innerText()).toContain("Results 21–");
    await map.getByRole("button", { name: `View details for ${next.results[0].name}`, exact: true }).click();
    await page.getByRole("dialog").waitFor(); await page.keyboard.press("Escape"); expect(await page.getByRole("dialog").count()).toBe(0);
    await noOverflow(page);
  } finally { await close(); }
}, 180000);

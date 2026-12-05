import { chromium, type Browser, type Page } from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const baseURL = process.env.TEST_BASE_URL || "http://localhost:3000";
let browser: Browser;
beforeAll(async () => {
  const host = new URL(baseURL).hostname;
  if (host === "abilityvillage.com" || host.endsWith(".abilityvillage.com")) throw new Error("Funding restoration acceptance must not target production.");
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
}, 30_000);
afterAll(async () => { await browser?.close(); });

async function expectValue(page: Page, label: string, value: string) {
  await page.waitForFunction(({ label, value }) => {
    const el = Array.from(document.querySelectorAll("label")).find(el => el.textContent === label);
    return (document.getElementById(el?.htmlFor || "") as HTMLInputElement | null)?.value === value;
  }, { label, value });
  expect(await page.getByLabel(label, { exact: true }).inputValue()).toBe(value);
}

async function pageFor(width = 1280) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce", serviceWorkers: "block" });
  await context.route("**/*", route => {
    const request = route.request();
    const url = new URL(request.url());
    if (!["GET", "HEAD"].includes(request.method()) || /pageInterest\.record|telemetry\.report|google-analytics|googletagmanager|doubleclick|\/umami/.test(url.href) || url.pathname.startsWith("/__manus__/")) return route.abort();
    if (url.hostname === "abilityvillage.com" || url.hostname.endsWith(".abilityvillage.com")) return route.abort();
    return route.continue();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(20_000);
  return { page, context };
}

describe("Funding grants restored URL behavior", () => {
  it("initializes aliases and preserves condition/type/query/region through reload, Back, Forward, and clear", async () => {
    const { page, context } = await pageFor();
    try {
      await page.goto(`${baseURL}/funding/grants?condition=ASD&region=usa&via=directory`, { waitUntil: "domcontentloaded" });
      await expectValue(page, "Condition", "Autism Spectrum Disorder (ASD)");
      await expectValue(page, "Resource region label", "usa");
      const specific = page.getByTestId("condition-grant-resources");
      const general = page.getByTestId("general-grant-resources");
      expect(await specific.locator("article").count()).toBe(3);
      expect(await general.locator("article").count()).toBe(3);
      await page.getByLabel("Grant type", { exact: true }).selectOption("Scholarship");
      await expectValue(page, "Grant type", "Scholarship");
      expect(await specific.locator("article").count()).toBe(0);
      expect(await general.locator("article").count()).toBe(1);
      await page.getByLabel("Search resources", { exact: true }).fill("STEM");
      await expectValue(page, "Search resources", "STEM");
      await page.getByLabel("Resource region label", { exact: true }).selectOption("usa-canada");
      await expectValue(page, "Resource region label", "usa-canada");
      expect(new URL(page.url()).searchParams.get("condition")).toBe("Autism Spectrum Disorder (ASD)");
      expect(new URL(page.url()).searchParams.get("q")).toBe("STEM");
      expect(new URL(page.url()).searchParams.get("type")).toBe("Scholarship");
      expect(await general.locator("article").count()).toBe(0);
      await page.reload({ waitUntil: "domcontentloaded" });
      for (const [label, value] of [["Condition", "Autism Spectrum Disorder (ASD)"], ["Grant type", "Scholarship"], ["Search resources", "STEM"], ["Resource region label", "usa-canada"]]) await expectValue(page, label, value);
      await page.goBack();
      await expectValue(page, "Resource region label", "usa");
      expect(await general.locator("article").count()).toBe(1);
      await page.goForward();
      await expectValue(page, "Resource region label", "usa-canada");
      await page.getByRole("button", { name: "Clear filters", exact: true }).click();
      for (const label of ["Condition", "Grant type", "Search resources"]) await expectValue(page, label, "");
      await expectValue(page, "Resource region label", "all");
      expect(new URL(page.url()).search).toBe("?via=directory");
      expect(await page.locator('[data-testid$="grant-resources"] article').count()).toBe(25);
    } finally { await context.close(); }
  }, 90_000);

  it("keeps regional results and static-data limitations clear on a narrow mobile screen", async () => {
    const { page, context } = await pageFor(320);
    try {
      await page.goto(`${baseURL}/funding/grants?condition=Down+Syndrome&region=USA+%28Regional%29&type=Emergency`, { waitUntil: "domcontentloaded" });
      await expectValue(page, "Resource region label", "usa-regional");
      expect(await page.getByTestId("condition-grant-resources").locator("article").count()).toBe(1);
      expect(await page.getByTestId("general-grant-resources").locator("article").count()).toBe(0);
      expect(await page.getByRole("status").filter({ hasText: "static resource" }).innerText()).toContain("not a count of open or eligible grants");
      expect(await page.getByText("This catalogue has no state-level eligibility data.", { exact: false }).count()).toBe(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    } finally { await context.close(); }
  }, 60_000);
});

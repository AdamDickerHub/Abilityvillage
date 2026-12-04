import { mkdir } from "node:fs/promises";
import { chromium, type Browser, type Locator, type Page } from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const baseURL = process.env.TEST_BASE_URL || "http://localhost:3000";
const output = "/home/ubuntu/reports/conditions-menu-2026-12-04/browser";
let browser: Browser;

beforeAll(async () => {
  const origin = new URL(baseURL);
  if (origin.hostname === "abilityvillage.com" || origin.hostname.endsWith(".abilityvillage.com")) {
    throw new Error("This suite is preview-only; it must not navigate or write to production.");
  }
  await mkdir(output, { recursive: true });
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
}, 30_000);

afterAll(async () => { await browser?.close(); });

async function journey(width: number, run: (page: Page) => Promise<void>) {
  const context = await browser.newContext({
    baseURL,
    viewport: { width, height: 900 },
    reducedMotion: "reduce",
    serviceWorkers: "block",
  });
  const errors: string[] = [];
  await context.route("**/*", async route => {
    const request = route.request();
    const url = new URL(request.url());
    const decoded = decodeURIComponent(url.pathname + url.search);
    if (!["GET", "HEAD"].includes(request.method()) ||
      /(?:pageInterest\.(?:record|recordView)|overview\.track)/.test(decoded) ||
      /(?:^|\/)(?:umami|collect|analytics|__manus__)(?:\/|$)/.test(url.pathname)) {
      return route.abort("blockedbyclient");
    }
    // Hub-mode links intentionally use the central URL. Keep this preview-only
    // journey local while exercising an actual same-tab navigation to Conditions.
    if (url.hostname === "abilityvillage.com") {
      const response = await route.fetch({
        url: new URL(url.pathname + url.search, baseURL).href,
        headers: { ...request.headers(), host: new URL(baseURL).host },
      });
      return route.fulfill({ response });
    }
    return route.continue();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(20_000);
  page.on("pageerror", error => errors.push(error.message));
  try {
    await run(page);
    expect(errors).toEqual([]);
  } finally { await context.close(); }
}

async function open(page: Page, path: string) {
  await page.goto(path, { waitUntil: "domcontentloaded" });
  await page.locator('[data-testid="main-logo-link"]').waitFor();
  await page.evaluate(() => document.fonts.ready);
}

async function assertHeaderControls(page: Page) {
  const header = page.locator('[data-testid="ability-main-header"], [data-testid="ability-main-menu"]');
  const boxes = await header.locator('nav a, nav button, [data-testid="main-logo-link"], a[title="Search Directory"], button[aria-label="Open saved resources"], button[aria-label="Open main menu"]').evaluateAll(elements =>
    elements.filter(element => element.getClientRects().length > 0).map(element => {
      const box = element.getBoundingClientRect();
      return { text: element.textContent?.trim() || element.getAttribute("aria-label"), x: box.x, right: box.right, y: box.y, bottom: box.bottom };
    })
  );
  const viewportWidth = page.viewportSize()!.width;
  for (const box of boxes) {
    expect(box.x, `${box.text} left`).toBeGreaterThanOrEqual(0);
    expect(box.right, `${box.text} right`).toBeLessThanOrEqual(viewportWidth);
    expect(box.y, `${box.text} top`).toBeGreaterThanOrEqual(0);
  }
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i], b = boxes[j];
      const intersection = Math.min(a.right, b.right) - Math.max(a.x, b.x);
      expect(intersection, `${a.text} / ${b.text} do not overlap`).toBeLessThanOrEqual(0.5);
    }
  }
}

async function conditionsLink(page: Page, width: number): Promise<Locator> {
  if (width >= 1280) {
    return page.getByRole("navigation", { name: "Primary navigation", exact: true })
      .getByRole("link", { name: "Conditions A–Z", exact: true });
  }
  await page.getByRole("button", { name: "Open main menu", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Main menu", exact: true });
  await dialog.waitFor();
  return dialog.getByRole("navigation", { name: "Mobile primary navigation", exact: true })
    .getByRole("link", { name: "Conditions A–Z", exact: true });
}

describe("Condition pages in the shared menu", () => {
  for (const width of [1280, 390, 320]) {
    it(`${width}px: menu opens Conditions A–Z, then a searchable condition guide`, async () => {
      await journey(width, async page => {
        await open(page, "/");
        await assertHeaderControls(page);
        const link = await conditionsLink(page, width);
        expect(await link.getAttribute("href")).toBe("/conditions");
        expect(await link.isVisible()).toBe(true);
        await link.focus();
        expect(await link.evaluate(element => element === document.activeElement)).toBe(true);
        await page.screenshot({ path: `${output}/home-menu-${width}.png` });
        await link.press("Enter");
        await page.getByRole("heading", { name: "Conditions A–Z", exact: true }).waitFor();
        expect(new URL(page.url()).pathname).toBe("/conditions");
        expect(await page.getByRole("dialog", { name: "Main menu", exact: true }).count()).toBe(0);
        expect(await page.evaluate(() => window.scrollY)).toBe(0);
        await page.getByPlaceholder("Search conditions, symptoms, or aliases...").fill("Spina Bifida");
        const guide = page.locator('a[href="/conditions/spina-bifida"]');
        expect(await guide.count()).toBe(1);
        await guide.click();
        await page.getByRole("heading", { name: "Spina Bifida", exact: true, level: 1 }).waitFor();
        expect(new URL(page.url()).pathname).toBe("/conditions/spina-bifida");
        await assertHeaderControls(page);
      });
    }, 60_000);
  }

  for (const width of [1280, 390]) {
    it(`${width}px: hub main menu provides a centralized same-tab conditions link`, async () => {
      await journey(width, async page => {
        await open(page, "/faith");
        await assertHeaderControls(page);
        const link = await conditionsLink(page, width);
        expect(await link.getAttribute("href")).toBe("https://abilityvillage.com/conditions");
        expect(await link.getAttribute("target")).not.toBe("_blank");
        await page.screenshot({ path: `${output}/faith-menu-${width}.png` });
        await link.click();
        await page.getByRole("heading", { name: "Conditions A–Z", exact: true }).waitFor();
        expect(page.url()).toBe("https://abilityvillage.com/conditions");
        expect(page.context().pages()).toHaveLength(1);
        expect(await page.evaluate(() => window.scrollY)).toBe(0);
      });
    }, 60_000);
  }

  it("tablet drawer remains usable and closes cleanly at the desktop breakpoint", async () => {
    await journey(1024, async page => {
      await open(page, "/faith");
      await assertHeaderControls(page);
      const link = await conditionsLink(page, 1024);
      expect(await link.isVisible()).toBe(true);
      await page.keyboard.press("Escape");
      expect(await page.getByRole("dialog", { name: "Main menu", exact: true }).count()).toBe(0);
      expect(await page.getByRole("button", { name: "Open main menu", exact: true }).evaluate(element => element === document.activeElement)).toBe(true);
      await conditionsLink(page, 1024);
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.waitForFunction(() => !document.querySelector('[role="dialog"][aria-label="Main menu"]'));
      expect(await page.evaluate(() => document.body.style.overflow)).not.toBe("hidden");
      await assertHeaderControls(page);
      await page.setViewportSize({ width: 1536, height: 900 });
      await assertHeaderControls(page);
      expect(await page.getByRole("link", { name: "Search Directory", exact: true }).isVisible()).toBe(true);
    });
  }, 60_000);
});

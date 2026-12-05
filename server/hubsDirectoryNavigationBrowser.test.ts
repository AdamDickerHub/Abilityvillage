import { chromium, type Browser, type Locator, type Page } from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { HUB_ARCHITECTURE } from "../shared/hubArchitecture";

const baseURL = process.env.TEST_BASE_URL || "http://localhost:3000";
let browser: Browser;

beforeAll(async () => {
  const host = new URL(baseURL).hostname;
  if (host === "abilityvillage.com" || host.endsWith(".abilityvillage.com")) {
    throw new Error("Navigation acceptance must run against local/preview, never production.");
  }
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
}, 30_000);
afterAll(async () => { await browser?.close(); });

async function inViewport(locator: Locator, width: number) {
  expect(await locator.isVisible()).toBe(true);
  const box = await locator.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(width + 1);
}

async function noHeaderOverlap(header: Locator) {
  const boxes = await header.evaluate(node => {
    return [...node.querySelectorAll('a[href], button')].filter(el => el.getClientRects().length > 0)
      .map(el => { const r = el.getBoundingClientRect(); return { name: el.textContent?.trim() || el.getAttribute("aria-label"), x: r.x, y: r.y, right: r.right, bottom: r.bottom }; });
  });
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i], b = boxes[j];
      expect(a.x < b.right - 1 && b.x < a.right - 1 && a.y < b.bottom - 1 && b.y < a.bottom - 1,
        `${a.name} and ${b.name} must not overlap`).toBe(false);
    }
  }
}

async function expectMenuMembership(menu: Locator, prefix: string) {
  for (const hub of HUB_ARCHITECTURE) {
    expect(await menu.locator(`a[href="${prefix}${hub.rootPath}"]`).count(), hub.id).toBe(1);
  }
}

async function menuJourney(page: Page, path: string, width: number) {
  await page.goto(`${baseURL}${path}`, { waitUntil: "domcontentloaded" });
  const hubMode = path === "/parents";
  const prefix = hubMode ? "https://abilityvillage.com" : "";
  const header = page.getByTestId(hubMode ? "ability-main-menu" : "ability-main-header");
  await header.waitFor();
  await inViewport(header.getByTestId("main-logo-link"), width);
  await noHeaderOverlap(header);
  let directory: Locator;
  if (width >= 1280) {
    const hubs = header.getByRole("button", { name: "Hubs", exact: true });
    directory = header.getByRole("link", { name: "Directory", exact: true });
    await inViewport(hubs, width);
    await inViewport(directory, width);
    expect(await directory.innerText()).toBe("Directory");
    expect(await directory.locator("span").evaluate(el => {
      const style = getComputedStyle(el), box = el.getBoundingClientRect();
      return style.position !== "absolute" && box.width > 20 && box.height > 10;
    })).toBe(true);
    await hubs.focus();
    await hubs.press("Enter");
    expect(await hubs.getAttribute("aria-expanded")).toBe("true");
    const menu = page.locator("#header-hubs-panel");
    await menu.waitFor();
    await expectMenuMembership(menu, prefix);
    expect(await menu.getByRole("link", { name: "Browse all 32 hubs", exact: true }).count()).toBe(1);
    await page.keyboard.press("Escape");
    expect(await menu.count()).toBe(0);
    expect(await hubs.evaluate(el => el === document.activeElement)).toBe(true);
  } else {
    const toggle = header.getByRole("button", { name: "Open main menu", exact: true });
    await inViewport(toggle, width);
    await toggle.click();
    const menu = page.getByRole("dialog", { name: "Main menu", exact: true });
    await menu.waitFor();
    const hubs = menu.getByRole("link", { name: "Hubs", exact: true });
    directory = menu.getByRole("link", { name: "Directory", exact: true });
    expect(await hubs.getAttribute("href")).toBe(`${prefix}/hubs`);
    await inViewport(hubs, width);
    await inViewport(directory, width);
    expect(await menu.getByRole("navigation", { name: "Mobile primary navigation", exact: true })
      .getByRole("link", { name: "Directory", exact: true }).count()).toBe(1);
    await menu.locator("summary").filter({ hasText: "Browse hubs by life area" }).click();
    await expectMenuMembership(menu, prefix);
    expect(await menu.getByRole("link", { name: "Conditions A–Z", exact: true }).getAttribute("href")).toBe(`${prefix}/conditions`);
    expect(await menu.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
  expect(await directory.getAttribute("href")).toBe(`${prefix}/directory`);
  expect(await directory.getAttribute("aria-controls")).toBeNull();
  expect(await directory.getAttribute("target")).toBeNull();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  if (!hubMode) {
    await directory.focus();
    await directory.press("Enter");
    await page.waitForURL(url => url.pathname === "/directory");
    expect(new URL(page.url()).search).toBe("");
    expect(await page.getByRole("dialog", { name: "Main menu", exact: true }).count()).toBe(0);
  }
}

describe("Exact Hubs and direct Directory navigation", () => {
  for (const path of ["/about", "/parents"]) {
    for (const width of [1280, 390, 320]) {
      it(`${path} at ${width}px: labeled controls, all hubs, direct anchor and no overlap`, async () => {
        const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce", serviceWorkers: "block" });
        await context.route("**/*", route => {
          const request = route.request(), url = new URL(request.url());
          if (!["GET", "HEAD"].includes(request.method()) || url.pathname.startsWith("/__manus__/") ||
            /pageInterest\.record|telemetry\.report|google-analytics|googletagmanager|doubleclick|\/umami/.test(url.href)) return route.abort();
          // The hub's central links are inspected, never followed to production.
          if (url.hostname === "abilityvillage.com" || url.hostname.endsWith(".abilityvillage.com")) return route.abort();
          return route.continue();
        });
        const page = await context.newPage();
        page.setDefaultTimeout(30_000);
        try { await menuJourney(page, path, width); }
        finally { await context.close(); }
      }, 90_000);
    }
  }
});

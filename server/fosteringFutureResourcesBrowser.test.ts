import { chromium, type Browser, type Page } from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { mkdir } from "node:fs/promises";

const upstream = new URL(process.env.TEST_BASE_URL || "http://localhost:3000");
const live = process.env.FOSTERING_FUTURE_LIVE === "1";
const aliasHost = "fostering.abilityvillage.com";
const reports = "/home/ubuntu/reports/fostering-future";
let browser: Browser;
beforeAll(async () => {
  if (!live && upstream.hostname.endsWith("abilityvillage.com")) throw new Error("Production checks require explicit FOSTERING_FUTURE_LIVE=1.");
  if (live && upstream.hostname !== "abilityvillage.com") throw new Error("Live checks must use the approved main-site origin.");
  await mkdir(reports, { recursive: true });
  browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
}, 30_000);
afterAll(async () => { await browser?.close(); }, 30_000);
async function journey(alias: boolean, width: number, run: (page: Page, origin: string) => Promise<void>) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce", serviceWorkers: "block" });
  const failures: string[] = [];
  await context.route("**/*", async route => {
    const request = route.request(); const url = new URL(request.url());
    if (request.resourceType() === "media" || url.pathname.startsWith("/__manus__/") ||
      (url.pathname.startsWith("/api/") && !["GET", "HEAD"].includes(request.method())) ||
      /pageInterest\.record|clientErrors\.report/.test(url.pathname) ||
      /google-analytics|googletagmanager|doubleclick|googlesyndication/.test(url.hostname) || /(?:^|\/)(?:umami|collect)(?:\/|$)/.test(url.pathname)) return route.abort();
    if (!live && url.hostname === aliasHost) {
      try {
        const response = await route.fetch({ url: new URL(url.pathname + url.search, upstream).href, headers: { ...request.headers(), host: upstream.host, ...(request.isNavigationRequest() ? { "x-original-host": aliasHost, "x-forwarded-host": aliasHost } : {}) }, timeout: 45_000 });
        return route.fulfill({ response });
      } catch (error) { failures.push(String(error)); return route.abort(); }
    }
    if (!live && (url.hostname === "abilityvillage.com" || url.hostname.endsWith(".abilityvillage.com"))) return route.abort();
    return route.continue();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(25_000); page.setDefaultNavigationTimeout(45_000);
  const origin = alias ? `https://${aliasHost}` : upstream.origin;
  try { await run(page, origin); expect(failures).toEqual([]); } finally { await context.unrouteAll({ behavior: "ignoreErrors" }); await context.close(); }
}
async function noOverflow(page: Page) {
  const box = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, width: document.documentElement.scrollWidth }));
  expect(box.width).toBeLessThanOrEqual(box.viewport + 1);
}

describe("Fostering the Future Foster Hub desktop/phone journeys", () => {
  for (const alias of [false, true]) for (const width of [1280, 390]) {
    it(`${alias ? "Foster alias" : "main site"} ${width}px: source resources, guide focus, privacy and retained tools`, async () => {
      await journey(alias, width, async (page, origin) => {
        const response = await page.goto(origin + (alias ? "/" : "/foster-care"), { waitUntil: "domcontentloaded" });
        expect(response?.ok()).toBe(true);
        const overview = page.getByTestId("fostering-future-overview"); await overview.waitFor();
        expect(await page.locator("h1").count()).toBe(1);
        expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toBe("https://abilityvillage.com/foster-care");
        expect(await overview.innerText()).toContain("November 9, 2026");
        expect(await overview.getByRole("link", { name: "Find local U.S. resources" }).getAttribute("href")).toBe("https://fosteringthefuture.gov/resources");
        await noOverflow(page);
        await overview.scrollIntoViewIfNeeded();
        const overviewPath = `${reports}/${live ? "production" : "preview"}-${alias ? "alias" : "main"}-${width}-overview.png`;
        if (width < 500) {
          await overview.locator("h2").evaluate(node => node.scrollIntoView({ block: "start", behavior: "instant" }));
          await page.screenshot({ path: overviewPath });
        } else await overview.screenshot({ path: overviewPath });
        const guideLink = overview.getByRole("link", { name: "Explore transition guidance", exact: true });
        await guideLink.focus(); await page.keyboard.press("Enter");
        const guide = page.getByTestId("fostering-future-guide"); await guide.waitFor();
        await page.waitForFunction(() => document.activeElement?.id === "fostering-future");
        expect(new URL(page.url()).origin).toBe(origin);
        expect(new URL(page.url()).pathname).toBe("/foster-care/transition");
        const headingY = await page.locator("#fostering-future").evaluate(node => node.getBoundingClientRect().top);
        expect(headingY).toBeGreaterThan(100); expect(headingY).toBeLessThan(350);
        expect(await guide.innerText()).toContain("within 180 days");
        expect(await guide.innerText()).toContain("not individual applicants");
        expect(await guide.innerText()).toContain("36 months");
        for (const path of ["fyi-vouchers", "medicaid", "social-security", "photo-id", "job-search", "credit", "personal-information"]) {
          const link = guide.locator(`a[href="https://fosteringthefuture.gov/learn/${path}"]`);
          expect(await link.count()).toBe(1); expect(await link.getAttribute("target")).toBe("_blank");
          expect(await link.getAttribute("rel")).toBe("noopener noreferrer");
        }
        expect(await guide.locator("input,textarea,form,iframe").count()).toBe(0);
        const summary = guide.locator("summary"); await summary.focus(); await page.keyboard.press("Enter");
        expect(await guide.locator("details").getAttribute("open")).not.toBeNull();
        expect(await guide.innerText()).toContain("not your Ability Village account");
        expect(await guide.innerText()).toContain("not directed to children under 13");
        expect(await guide.getByRole("link", { name: "Read the official site's privacy policy" }).getAttribute("href")).toBe("https://fosteringthefuture.gov/privacy");
        const bodySize = await guide.locator("p").first().evaluate(node => Number.parseFloat(getComputedStyle(node).fontSize));
        expect(bodySize).toBeGreaterThanOrEqual(16);
        await noOverflow(page);
        await page.reload({ waitUntil: "domcontentloaded" }); await guide.waitFor();
        await page.waitForFunction(() => document.activeElement?.id === "fostering-future");
        await page.screenshot({ path: `${reports}/${live ? "production" : "preview"}-${alias ? "alias" : "main"}-${width}-guide.png` });
        const planner = guide.getByRole("link", { name: "Use our private, printable planner", exact: true });
        await planner.focus(); await page.keyboard.press("Enter");
        await page.getByRole("heading", { name: "Life After Foster Care Plan", exact: true }).waitFor();
        expect(new URL(page.url()).origin).toBe(origin);
        expect(new URL(page.url()).pathname).toBe("/tools/foster-care-transition-plan");
        await noOverflow(page);
        await page.goto(origin + "/foster-care/transition#fostering-future", { waitUntil: "domcontentloaded" }); await guide.waitFor();
        expect(await guide.getByRole("link", { name: "international foster-care guidance", exact: true }).getAttribute("href")).toBe("/foster-care/international");
        await guide.locator("summary").click();
        const urgent = guide.getByRole("link", { name: "Ability Village's crisis and safety support", exact: true });
        await urgent.focus(); await page.keyboard.press("Enter");
        await page.getByRole("heading", { name: /Crisis.*[Ss]afety|[Cc]risis.*[Ss]upport/ }).first().waitFor();
        expect(new URL(page.url()).origin).toBe(origin); expect(new URL(page.url()).pathname).toBe("/crisis-support");
      });
    }, 210_000);
  }
});

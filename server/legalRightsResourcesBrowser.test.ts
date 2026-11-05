import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { chromium, type Browser } from "playwright-core";
import { LEGAL_RIGHTS_PATH, LEGAL_RIGHTS_TITLE, LEGAL_RIGHTS_TOPICS, legalRightsPathways } from "../shared/legalRightsResources";

let browser: Browser;
const production = process.env.LEGAL_TEST_MODE === "production";
const upstream = new URL(process.env.TEST_BASE_URL || "http://localhost:3000");
const sourceCount = legalRightsPathways.reduce((n, p) => n + p.resources.length, 0);
beforeAll(async () => { browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] }); });
afterAll(async () => { await browser?.close(); });

for (const host of ["main", "alias"] as const) for (const width of [1280, 390]) {
  describe(`${host} ${width}px legal-rights resource journey`, () => {
    it("discovers six pathways and filters public sources without private intake, overflow or hostname loss", async () => {
      const origin = production ? (host === "main" ? "https://abilityvillage.com" : "https://advocacy.abilityvillage.com") : (host === "main" ? upstream.origin : "https://advocacy.abilityvillage.com");
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce", serviceWorkers: "block" });
      let closing = false;
      await context.route("**/*", async route => {
        const request = route.request();
        const url = new URL(request.url());
        if (url.pathname.startsWith("/__manus__/") || /umami|collect/.test(url.pathname) || /google-analytics|googletagmanager|doubleclick|googlesyndication/.test(url.hostname) || /\.(mp4|webm)(?:$|\?)/.test(url.href)) return route.abort();
        if (url.pathname.startsWith("/api/") && (!['GET', 'HEAD'].includes(request.method()) || /pageInterest\.record/.test(url.pathname))) return route.abort();
        if (!production && host === "alias" && url.hostname === "advocacy.abilityvillage.com") {
          try {
            const target = new URL(`${url.pathname}${url.search}`, upstream);
            const headers = { ...request.headers(), host: upstream.host, "x-original-host": "advocacy.abilityvillage.com", "x-forwarded-host": "advocacy.abilityvillage.com" };
            const response = await route.fetch({ url: target.href, headers, timeout: 25000, maxRetries: 1 });
            return await route.fulfill({ response });
          } catch (error) { if (!closing) console.error("Alias proxy:", String(error)); return route.abort().catch(() => undefined); }
        }
        if (!production && url.hostname.endsWith("abilityvillage.com")) return route.abort();
        return route.continue();
      });
      const page = await context.newPage();
      page.setDefaultTimeout(20000);
      page.setDefaultNavigationTimeout(30000);
      try {
        const root = host === "alias" ? "/" : "/advocates";
        await page.goto(`${origin}${root}`, { waitUntil: "commit" });
        const entry = page.getByRole("link", { name: "Explore legal rights & resources", exact: true }).first();
        await entry.waitFor({ state: "visible" });
        expect(await entry.getAttribute("href")).toBe(LEGAL_RIGHTS_PATH);
        await entry.click();
        const heading = page.getByRole("heading", { name: LEGAL_RIGHTS_TITLE, level: 1, exact: true });
        await heading.waitFor({ state: "visible" });
        expect(new URL(page.url()).origin).toBe(origin);
        expect(new URL(page.url()).pathname).toBe(LEGAL_RIGHTS_PATH);
        expect(await page.locator("h1").count()).toBe(1);
        expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toBe(`https://abilityvillage.com${LEGAL_RIGHTS_PATH}`);
        expect(await page.title()).toContain(LEGAL_RIGHTS_TITLE);
        const content = page.getByTestId("legal-rights-resources");
        expect(await content.getByRole("heading", { name: "Start with free or low-cost help", exact: true }).count()).toBe(1);
        for (const topic of LEGAL_RIGHTS_TOPICS) {
          expect(await content.getByRole("heading", { name: topic.name, exact: true }).count()).toBe(1);
          expect(await content.getByRole("navigation", { name: "Six legal-rights pathways" }).getByRole("link", { name: topic.name, exact: true }).getAttribute("href")).toBe(`#${topic.id}`);
        }
        expect(await content.getByTestId("legal-resource-card").count()).toBe(sourceCount + 2);
        for (const card of await content.getByTestId("legal-resource-card").all()) {
          for (const label of ["Jurisdiction", "Cost", "Authorship", "Commercial connections", "Source checked"]) expect(await card.locator("dt").filter({ hasText: new RegExp(`^${label}$`) }).count()).toBe(1);
        }
        expect(await content.locator('input[type="file"], textarea, form').count()).toBe(0);
        expect(await content.innerText()).not.toMatch(/Justice Counts/);
        const scope = page.getByLabel("Jurisdiction", { exact: true });
        await scope.selectOption("north-carolina");
        const ncCount = legalRightsPathways.reduce((n, p) => n + p.resources.filter(r => /North Carolina|\bNC\b/.test(r.jurisdiction)).length, 0);
        await page.waitForFunction(n => document.querySelector('[role="status"]')?.textContent?.includes(`${n} source-reviewed`), ncCount);
        expect(await content.getByTestId("legal-resource-card").count()).toBe(ncCount + 2);
        await page.getByLabel("Search this resource list", { exact: true }).fill("no-such-reviewed-resource");
        await page.waitForFunction(() => document.querySelector('[role="status"]')?.textContent?.startsWith("0 "));
        expect(await content.getByText("No verified resource in this curated list matches those filters.", { exact: false }).count()).toBe(1);
        await page.getByRole("button", { name: "Reset filters", exact: true }).click();
        await page.waitForFunction(n => document.querySelector('[role="status"]')?.textContent?.startsWith(`${n} `), sourceCount);
        await scope.focus();
        await page.keyboard.press("Tab");
        expect(await page.getByLabel("Search this resource list", { exact: true }).evaluate(el => el === document.activeElement)).toBe(true);
        await page.keyboard.press("Tab");
        expect(await page.getByRole("button", { name: "Reset filters", exact: true }).evaluate(el => el === document.activeElement)).toBe(true);
        await page.keyboard.press("Tab");
        expect(await content.locator("#disability").getByRole("link").first().evaluate(el => el === document.activeElement)).toBe(true);
        const font = await content.locator('section[aria-labelledby="legal-help-first"] p').first().evaluate(el => parseFloat(getComputedStyle(el).fontSize));
        expect(font).toBeGreaterThanOrEqual(16);
        const image = content.locator("figure img");
        await page.waitForFunction(() => { const img = document.querySelector('figure img') as HTMLImageElement; return img?.complete && img.naturalWidth > 0; });
        expect(await image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
        const dims = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, document: document.documentElement.scrollWidth, body: document.body.scrollWidth }));
        expect(dims.document).toBeLessThanOrEqual(dims.viewport);
        expect(dims.body).toBeLessThanOrEqual(dims.viewport);
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({ path: `/home/ubuntu/reports/legal-rights/legal-rights-${production ? "production" : "preview"}-${host}-${width}.png` });
        await content.getByRole("navigation", { name: "Six legal-rights pathways" }).getByRole("link", { name: "Injury, insurance, and legal recourse", exact: true }).click();
        await page.waitForFunction(() => location.hash === "#injury-insurance");
        await page.waitForFunction(() => { const top = document.getElementById("injury-insurance")?.getBoundingClientRect().top; return top !== undefined && top >= 0 && top < 350; });
        expect(await content.locator("#injury-insurance").evaluate(el => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(0);
        expect(await content.locator("#injury-insurance").evaluate(el => el.getBoundingClientRect().top)).toBeLessThan(350);
        await page.getByRole("navigation", { name: "Breadcrumb", exact: true }).getByRole("link", { name: "Rights & Advocacy hub" }).click();
        await page.getByTestId("hub-image-header").waitFor({ state: "visible" });
        expect(new URL(page.url()).origin).toBe(origin);
        await page.goto(`${origin}${LEGAL_RIGHTS_PATH}#injury-insurance`, { waitUntil: "commit" });
        await heading.waitFor({ state: "visible" });
        const help = content.getByRole("link", { name: "Immediate danger? Go straight to urgent support", exact: true });
        expect(await help.getAttribute("href")).toBe("/crisis-support");
        await help.click();
        await page.waitForURL(`${origin}/crisis-support`, { waitUntil: "commit" });
        expect(new URL(page.url()).origin).toBe(origin);
        await page.getByRole("heading", { level: 1 }).waitFor({ state: "visible" });
      } finally { closing = true; await context.close(); }
    }, 120000);
  });
}

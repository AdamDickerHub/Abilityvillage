import { chromium, type Browser } from "playwright-core";
import { beforeAll, afterAll, describe, it, expect } from "vitest";
import fs from "node:fs";
import { FOOTER_HUBS, FOOTER_TOPIC_GROUPS } from "../shared/footerHubs";
const BASE = (process.env.TEST_BASE_URL || "http://localhost:3000").replace(/\/$/, "");
const OUTPUT = "/home/ubuntu/reports/footer-organization-2026-11-17";
let browser: Browser;
beforeAll(async () => { fs.mkdirSync(OUTPUT, { recursive: true }); browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] }); });
afterAll(async () => { await browser.close(); });

describe("Neurodiversity-first and regular New Roots navigation", () => {
  for (const width of [1280, 390]) it(`${width}px preserves all thirty hubs and requested priority`, async () => {
    const context = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: "block" });
    await context.route("**/*", route => {
      const r = route.request(), u = new URL(r.url());
      if (!["GET", "HEAD"].includes(r.method()) || r.resourceType() === "media" || u.pathname.startsWith("/__manus__/") || /(?:^|\.)(?:google-analytics\.com|googletagmanager\.com|googlesyndication\.com|doubleclick\.net)$/.test(u.hostname) || /(?:^|\/)(?:umami|collect)(?:\/|$)/.test(u.pathname) || u.pathname.includes("pageInterest.record")) return route.abort();
      return route.continue();
    });
    const page = await context.newPage(), errors: string[] = [];
    page.on("pageerror", e => errors.push(e.message));
    try {
      expect((await page.goto(`${BASE}/hubs`, { waitUntil: "commit", timeout: 90000 }))?.status()).toBe(200);
      await page.getByRole("textbox", { name: "Search hubs", exact: true }).waitFor({ timeout: 90000 });
      const mobile = width < 1024;
      if (mobile) await page.getByRole("button", { name: "Open main menu", exact: true }).click();
      else await page.getByRole("button", { name: "Open Explore Our Hubs menu", exact: true }).click();
      const menu = mobile ? page.getByRole("dialog", { name: "Main menu", exact: true }) : page.locator("#header-hubs-panel");
      if (mobile) await menu.locator("summary").filter({ hasText: "Browse hubs by life area" }).click();
      const entries = menu.locator("a").filter({ hasNotText: /^Browse all / });
      for (const hub of FOOTER_HUBS) expect(await entries.locator(`xpath=self::a[@href="${hub.rootPath}"]`).count(), hub.name).toBe(1);
      const firstHub = await menu.locator("a").evaluateAll(links => links.find(a => a.getAttribute("href") !== "/hubs" && ["/self-advocates", "/parents", "/new-roots"].includes(a.getAttribute("href") || ""))?.getAttribute("href"));
      expect(firstHub).toBe("/self-advocates");
      expect(await menu.locator('[data-testid*="new-roots-feature"]').count()).toBe(0);
      expect(await menu.locator('li a[href="/new-roots"]').count()).toBe(1);
      const lead = menu.getByTestId(mobile ? "mobile-neurodiversity-feature" : "header-neurodiversity-feature");
      expect(await lead.getAttribute("href")).toBe("/self-advocates");
      await lead.scrollIntoViewIfNeeded();
      await page.screenshot({ path: `${OUTPUT}/${BASE.includes("abilityvillage.com") ? "production" : "preview"}-menu-${width}.png` });
      if (mobile) await menu.getByRole("button", { name: "Close main menu", exact: true }).click();
      else { await page.mouse.move(0, 0); await expect.poll(() => menu.count()).toBe(0); }
      const maps = page.locator('main [data-testid^="hub-route-map-"]');
      expect(await maps.locator("a").count()).toBe(30);
      expect(await maps.locator("a").first().getAttribute("href")).toBe("/self-advocates");
      expect(await maps.locator('a[href="/new-roots"]').count()).toBe(1);
      expect(await page.getByTestId("hub-directory-neurodiversity-entry").getAttribute("href")).toBe("/self-advocates");
      const footer = page.getByTestId("footer-hub-navigation");
      expect(await footer.locator("h3").allTextContents()).toEqual(FOOTER_TOPIC_GROUPS.map(group => group.title));
      expect(await footer.locator("a").first().getAttribute("href")).toBe("https://abilityvillage.com/self-advocates");
      await page.getByRole("textbox", { name: "Search hubs", exact: true }).fill("New Roots");
      await expect.poll(() => maps.locator("a").count()).toBe(1);
      const newRoots = maps.locator("a").first();
      expect(await newRoots.getAttribute("href")).toBe("/new-roots");
      await newRoots.focus(); await page.keyboard.press("Enter");
      await page.getByRole("heading", { level: 1, name: "New Roots — Newcomer Support", exact: true }).waitFor({ timeout: 90000 });
      expect(new URL(page.url()).pathname).toBe("/new-roots");
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      expect(errors).toEqual([]);
    } finally { await context.unrouteAll({ behavior: "ignoreErrors" }); await context.close(); }
  }, 180000);
});

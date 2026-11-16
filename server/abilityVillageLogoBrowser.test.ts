import { mkdir } from "node:fs/promises";
import { chromium, type Browser } from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { ABILITY_VILLAGE_LOGO } from "../shared/abilityVillageBrand";
import { hubWebsiteContent, PUBLIC_HUB_WEBSITE_KEYS } from "../shared/hubWebsiteContent";

const baseURL = process.env.TEST_BASE_URL || "http://localhost:3000";
const live = new URL(baseURL).hostname === "abilityvillage.com";
let browser: Browser;
const cases = [
  { name: "home", path: "/", host: "", bodyLogo: true },
  { name: "about", path: "/about", host: "", bodyLogo: true },
  { name: "overview", path: "/about/one-pager", host: "", bodyLogo: true },
  { name: "families", path: "/about/one-pager/families", host: "", bodyLogo: true },
  { name: "veterans-root", path: "/", host: "veterans.abilityvillage.com", hub: "veterans", bodyLogo: false },
  { name: "veterans-guide", path: "/veterans/before-discharge", host: "veterans.abilityvillage.com", hub: "veterans", bodyLogo: false },
  { name: "dental-directory", path: "/dentistry/new-york", host: "dental.abilityvillage.com", hub: "dentistry", bodyLogo: false },
] as const;

beforeAll(async () => {
  await mkdir("/home/ubuntu/reports/brand-emblem", { recursive: true });
  browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
}, 30_000);
afterAll(async () => { await browser?.close(); }, 30_000);

describe("New logo public body/footer placements, never the menu bar", () => {
  for (const item of cases) for (const width of [1280, 390]) {
    it(`${item.name} ${width}px loads the full emblem and preserves menu/urgent/home navigation`, async () => {
      const origin = item.host ? `https://${item.host}` : baseURL;
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce", serviceWorkers: "block" });
      await ctx.route("**/*", async route => {
        const request = route.request(); const url = new URL(request.url());
        if (request.resourceType() === "media" || url.pathname.startsWith("/__manus__/") ||
          !["GET", "HEAD"].includes(request.method()) ||
          /(?:^|\.)(?:google-analytics\.com|googletagmanager\.com|googlesyndication\.com|doubleclick\.net)$/.test(url.hostname) ||
          /(?:^|\/)(?:umami|collect)(?:\/|$)/.test(url.pathname) ||
          (url.pathname.startsWith("/api/trpc/") && /(?:pageInterest\.record|overview\.track)/.test(url.pathname))) return route.abort();
        if (!live && item.host && url.hostname === item.host) {
          const headers = { ...request.headers(), "x-forwarded-host": item.host, "x-original-host": item.host };
          const response = await route.fetch({ url: new URL(`${url.pathname}${url.search}`, baseURL).href, headers, timeout: 40_000 });
          return route.fulfill({ response });
        }
        return route.continue();
      });
      const page = await ctx.newPage(); page.setDefaultTimeout(30_000);
      try {
        const response = await page.goto(origin + item.path, { waitUntil: "domcontentloaded", timeout: 60_000 });
        expect(response?.ok()).toBe(true);
        await page.getByRole("heading", { level: 1 }).first().waitFor();
        expect(new URL(page.url()).hostname).toBe(new URL(origin).hostname);
        expect(await page.locator("header [data-testid='ability-village-logo']").count()).toBe(0);
        expect(await page.locator("header img[src*='ability-village-emblem']").count()).toBe(0);
        if (item.bodyLogo) {
          const bodyLogo = page.locator("main [data-testid='ability-village-logo'] img").first();
          await bodyLogo.scrollIntoViewIfNeeded();
          await page.waitForFunction(() => [...document.querySelectorAll<HTMLImageElement>("main [data-testid='ability-village-logo'] img")].some(im => im.complete && im.naturalWidth > 0));
          await page.screenshot({ path: `/home/ubuntu/reports/brand-emblem/${live ? "production" : "preview"}-${item.name}-${width}-body.png` });
        }
        const footer = page.locator("footer").last();
        const logo = footer.getByTestId("ability-village-logo").locator("img");
        expect(await logo.count()).toBe(1);
        expect(await logo.getAttribute("alt")).toBe(ABILITY_VILLAGE_LOGO.alt);
        await logo.scrollIntoViewIfNeeded();
        await page.waitForFunction(() => {
          const im = document.querySelector<HTMLImageElement>("footer [data-testid='ability-village-logo'] img");
          return !!im?.complete && im.naturalWidth > 0;
        });
        const shape = await logo.evaluate(im => { const img = im as HTMLImageElement; const b = img.getBoundingClientRect(); return { width:b.width,height:b.height,x:b.x,naturalWidth:img.naturalWidth,naturalHeight:img.naturalHeight,fit:getComputedStyle(img).objectFit,src:img.currentSrc }; });
        expect(shape.fit).toBe("contain");
        expect(shape.width / shape.height).toBeCloseTo(ABILITY_VILLAGE_LOGO.width / ABILITY_VILLAGE_LOGO.height, 2);
        expect(shape.naturalWidth / shape.naturalHeight).toBeCloseTo(ABILITY_VILLAGE_LOGO.width / ABILITY_VILLAGE_LOGO.height, 2);
        expect(shape.x).toBeGreaterThanOrEqual(0);
        expect(shape.x + shape.width).toBeLessThanOrEqual(width + 1);
        expect(shape.src).toContain("ability-village-emblem-");
        const home = logo.locator("xpath=../..");
        expect(await home.getAttribute("href")).toBe(item.host ? "/" : "/");
        await home.focus();
        expect(await home.evaluate(el => el === document.activeElement)).toBe(true);
        expect(await footer.getByRole("link", { name: "Urgent support", exact: true }).getAttribute("href")).toBe("hub" in item ? hubWebsiteContent[item.hub].crisisHref : "/crisis-support");
        if ("hub" in item) {
          const header = page.getByTestId("hub-website-header");
          expect(await header.getByRole("link", { name: `${hubWebsiteContent[item.hub].name} home — Ability Village`, exact:true }).getAttribute("href")).toBe("/");
          expect(await header.getByRole("link", { name: "Home", exact:true }).getAttribute("href")).toBe("https://abilityvillage.com/");
        }
        const hubNav = footer.getByTestId("footer-hub-navigation");
        expect(await hubNav.getAttribute("aria-label")).toBe("All Ability Village hubs");
        expect(await hubNav.getByRole("link").count()).toBe(PUBLIC_HUB_WEBSITE_KEYS.length);
        for (const key of PUBLIC_HUB_WEBSITE_KEYS) {
          const hub = hubWebsiteContent[key];
          const link = hubNav.getByRole("link", { name: hub.name, exact:true });
          expect(await link.count()).toBe(1);
          expect(await link.getAttribute("href")).toBe("hub" in item && item.hub === key ? "/" : `https://abilityvillage.com${hub.rootPath}`);
          expect(await link.evaluate(el => parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(16);
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
        await page.screenshot({ path: `/home/ubuntu/reports/brand-emblem/${live ? "production" : "preview"}-${item.name}-${width}-footer.png` });
        await hubNav.scrollIntoViewIfNeeded();
        await hubNav.evaluate(el => {
          const headerBottom = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
          window.scrollTo({ top:window.scrollY + el.getBoundingClientRect().top - headerBottom - 16, behavior:"instant" });
        });
        await page.screenshot({ path: `/home/ubuntu/reports/brand-emblem/${live ? "production" : "preview"}-${item.name}-${width}-hub-links.png` });
      } finally { await ctx.unrouteAll({ behavior: "ignoreErrors" }); await ctx.close(); }
    }, 150_000);
  }
});

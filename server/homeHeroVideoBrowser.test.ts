import { mkdir } from "node:fs/promises";
import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";
import { ABILITY_VILLAGE_LOGO } from "../shared/abilityVillageBrand";

const baseURL = process.env.TEST_BASE_URL || "http://localhost:3000";
const live = new URL(baseURL).hostname === "abilityvillage.com";

describe("Homepage hero video logo thumbnail and retained playback", () => {
  for (const width of [1280, 390]) {
    it(`${width}px shows the uncropped new logo poster and retains keyboard playback without autoplay`, async () => {
      const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
      try {
        const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce", serviceWorkers: "block" });
        await ctx.route("**/*", route => {
          const req = route.request(); const url = new URL(req.url());
          if (!['GET','HEAD'].includes(req.method()) || url.pathname.startsWith('/__manus__/') ||
            /(?:^|\.)(?:google-analytics\.com|googletagmanager\.com|googlesyndication\.com|doubleclick\.net)$/.test(url.hostname) ||
            /(?:^|\/)(?:umami|collect)(?:\/|$)/.test(url.pathname) ||
            (url.pathname.startsWith('/api/trpc/') && /pageInterest\.record/.test(url.pathname))) return route.abort();
          return route.continue();
        });
        const page = await ctx.newPage(); page.setDefaultTimeout(45_000);
        await page.goto(baseURL + "/", { waitUntil: "domcontentloaded", timeout: 60_000 });
        const video = page.locator('video[aria-describedby="home-hero-video-summary"]');
        await video.waitFor({ state: "visible" });
        expect(await video.getAttribute("poster")).toBe(ABILITY_VILLAGE_LOGO.src);
        expect(await video.getAttribute("preload")).toBe("metadata");
        expect(await video.locator("source").getAttribute("src")).toBe("/manus-storage/ability-village-community-overview-854w_fd03e9c4.mp4");
        expect(await video.evaluate(element => ({ autoplay:(element as HTMLVideoElement).autoplay, controls:(element as HTMLVideoElement).controls, inline:(element as HTMLVideoElement).playsInline, paused:(element as HTMLVideoElement).paused, fit:getComputedStyle(element).objectFit }))).toMatchObject({ autoplay:false, controls:true, inline:true, paused:true, fit:"contain" });
        const poster = await video.evaluate(async element => {
          const im = new Image(); im.src = (element as HTMLVideoElement).poster; await im.decode();
          return { width:im.naturalWidth, height:im.naturalHeight };
        });
        expect(poster).toEqual({ width:ABILITY_VILLAGE_LOGO.width, height:ABILITY_VILLAGE_LOGO.height });
        const videoBox = await video.boundingBox(); const titleBox = await page.locator("main h1").first().boundingBox();
        expect(videoBox).not.toBeNull(); expect(titleBox).not.toBeNull();
        if (width === 1280) expect(videoBox!.x).toBeGreaterThan(titleBox!.x);
        else expect(videoBox!.y).toBeGreaterThanOrEqual(titleBox!.y + titleBox!.height);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
        expect(await page.locator("header [data-testid='ability-village-logo']").count()).toBe(0);
        await video.scrollIntoViewIfNeeded();
        await mkdir("/home/ubuntu/reports/brand-emblem", { recursive:true });
        await page.screenshot({ path:`/home/ubuntu/reports/brand-emblem/${live ? 'production' : 'preview'}-hero-thumbnail-${width}.png` });
        await video.focus();
        await page.keyboard.press("Space");
        await page.waitForFunction(() => { const v = document.querySelector<HTMLVideoElement>('video[aria-describedby="home-hero-video-summary"]'); return !!v && !v.paused && v.currentTime > 0; }, undefined, { timeout:45_000 });
        await page.keyboard.press("Space");
        expect(await video.evaluate(v => (v as HTMLVideoElement).paused)).toBe(true);
        expect(await page.getByRole("heading", { name:"A people-first approach to finding support" }).isVisible()).toBe(true);
        expect(await page.getByText("1:10 · overview video", { exact:true }).isVisible()).toBe(true);
        await ctx.unrouteAll({ behavior:"ignoreErrors" });
      } finally { await browser.close(); }
    }, 150_000);
  }
});

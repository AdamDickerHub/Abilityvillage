import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

describe("Homepage hero video browser presentation", () => {
  it("renders the supplied video as a user-controlled right-side feature on desktop", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox"] });
    try {
      const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
      await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
      const video = page.locator('video[aria-describedby="home-hero-video-summary"]');
      await video.waitFor({ state: "visible", timeout: 15_000 });
      expect(await video.getAttribute("poster")).toContain("ability-village-community-overview-poster");
      expect(await video.getAttribute("preload")).toBe("metadata");
      expect(await video.locator("source").getAttribute("src")).toContain("ability-village-community-overview-854w_fd03e9c4.mp4");
      expect(await video.evaluate(element => ({ autoplay: (element as HTMLVideoElement).autoplay, controls: (element as HTMLVideoElement).controls }))).toMatchObject({ autoplay: false, controls: true });
      expect(await page.getByRole("heading", { name: "A people-first approach to finding support" }).isVisible()).toBe(true);
      const videoBox = await video.boundingBox();
      const title = page.locator("main h1").first();
      await title.waitFor({ state: "visible", timeout: 15_000 });
      const titleBox = await title.boundingBox();
      expect(videoBox?.x ?? 0).toBeGreaterThan(titleBox?.x ?? 0);
    } finally {
      await browser.close();
    }
  }, 30_000);

  it("stacks the hero video cleanly without horizontal overflow at 390px", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox"] });
    try {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
      await page.locator('video[aria-describedby="home-hero-video-summary"]').waitFor({ state: "visible", timeout: 15_000 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      expect(await page.getByText("1:10 · overview video", { exact: true }).isVisible()).toBe(true);
    } finally {
      await browser.close();
    }
  }, 30_000);
});

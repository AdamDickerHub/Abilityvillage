import { expect, test } from "vitest";
import { chromium } from "playwright-core";

const launchOptions = {
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
};

const videoHubs = [
  { id: "parents", path: "/parents" },
  { id: "caregivers", path: "/caregivers" },
  { id: "self-advocates", path: "/self-advocates" },
  { id: "foster-care", path: "/foster-care" },
  { id: "veterans", path: "/veterans" },
  { id: "education", path: "/education" },
  { id: "funding", path: "/funding" },
  { id: "advocates", path: "/advocates" },
  { id: "dentistry", path: "/dentistry" },
  { id: "womens-health", path: "/womens-health" },
  { id: "mens-health", path: "/mens-health" },
  { id: "medical-tourism", path: "/medical-tourism" },
  { id: "housing", path: "/housing" },
  { id: "technology", path: "/technology" },
  { id: "volunteers", path: "/volunteers" },
  { id: "history", path: "/history" },
];

test("all canonical hubs provide optional captioned Start Here videos without mobile overflow", async () => {
  const browser = await chromium.launch(launchOptions);
  const context = await browser.newContext({
    baseURL: "http://localhost:3000",
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();

  try {
    for (const hub of videoHubs) {
      await page.goto(hub.path, { waitUntil: "domcontentloaded" });
      const guide = page.getByTestId(`hub-start-here-video-${hub.id}`);
      await guide.waitFor({ timeout: 30_000 });
      const player = guide.getByTestId(`hub-start-here-video-player-${hub.id}`);
      expect(await player.evaluate((element) => element.hasAttribute("controls"))).toBe(true);
      expect(await player.evaluate((element) => !element.hasAttribute("autoplay"))).toBe(true);
      expect(await player.getAttribute("src")).toBeNull();
      expect(await player.locator("source").getAttribute("src")).toMatch(/^\/manus-storage\/.+\.mp4$/);
      expect(await player.getAttribute("poster")).toMatch(/^\/manus-storage\/.+\.png$/);
      expect(await player.getAttribute("aria-label")).toContain("Start Here guide");
      expect(await guide.locator('track[kind="captions"]').count()).toBe(1);
      expect(await guide.locator('track[kind="captions"]').getAttribute("src")).toMatch(/^\/start-here-captions\/.+\.vtt$/);
      const captionsLoaded = await player.evaluate(async (element) => {
        const track = element.querySelector<HTMLTrackElement>('track[kind="captions"]');
        if (!track) return false;
        if (track.readyState === HTMLTrackElement.LOADED) return true;
        await new Promise<void>((resolve) => {
          track.addEventListener("load", () => resolve(), { once: true });
          setTimeout(resolve, 5_000);
        });
        return track.readyState === HTMLTrackElement.LOADED;
      });
      expect(captionsLoaded).toBe(true);
      await guide.getByText("Read the video transcript", { exact: true }).click();
      expect(await guide.getByText("Choose one next step.", { exact: true }).isVisible()).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    }
  } finally {
    await browser.close();
  }
}, 240_000);

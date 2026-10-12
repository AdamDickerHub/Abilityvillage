import { expect, test } from "vitest";
import { chromium } from "playwright-core";

const launchOptions = {
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
};

const approvedHubs = [
  { id: "parents", path: "/parents" },
  { id: "caregivers", path: "/caregivers" },
  { id: "education", path: "/education" },
  { id: "veterans", path: "/veterans" },
];

test("approved hubs provide optional captioned Start Here videos without mobile overflow", async () => {
  const browser = await chromium.launch(launchOptions);
  const context = await browser.newContext({
    baseURL: "http://localhost:3000",
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();

  try {
    for (const hub of approvedHubs) {
      await page.goto(hub.path, { waitUntil: "domcontentloaded" });
      const guide = page.getByTestId(`hub-start-here-video-${hub.id}`);
      await guide.waitFor();
      const player = guide.getByTestId(`hub-start-here-video-player-${hub.id}`);
      expect(await player.evaluate((element) => element.hasAttribute("controls"))).toBe(true);
      expect(await player.evaluate((element) => !element.hasAttribute("autoplay"))).toBe(true);
      expect(await player.getAttribute("poster")).toMatch(/^\/manus-storage\/.+\.png$/);
      expect(await player.getAttribute("aria-label")).toContain("Start Here guide");
      expect(await guide.locator('track[kind="captions"]').count()).toBe(1);
      await guide.getByText("Read the video transcript", { exact: true }).click();
      expect(await guide.getByText("Choose one next step.", { exact: true }).isVisible()).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    }
  } finally {
    await browser.close();
  }
}, 120_000);

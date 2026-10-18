import { expect, test } from "vitest";
import { chromium } from "playwright-core";
import { HUB_ARCHITECTURE } from "../shared/hubArchitecture";

const launchOptions = {
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
};

test("Explore Our Hubs, independent choices, and compact mobile navigation remain usable", async () => {
  const browser = await chromium.launch(launchOptions);
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();

  try {
    await page.goto("/hubs", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: /Find a hub that fits what matters to you right now/i }).waitFor();
    for (const heading of ["Family & Everyday Support", "Learning, Rights & Future Planning", "Health & Wellbeing", "Access & Independent Living", "Community & Participation"]) {
      expect(await page.getByRole("heading", { name: heading, exact: true }).count()).toBeGreaterThan(0);
    }
    expect(await page.locator("a[href='/parents']").count()).toBeGreaterThan(0);
    expect(await page.locator("a[href='/womens-health']").count()).toBeGreaterThan(0);

    const representativeHubs = HUB_ARCHITECTURE.filter((hub) => ["parents", "education", "womens-health", "medical-tourism", "dentistry", "history"].includes(hub.id));
    for (const hub of representativeHubs) {
      await page.goto(hub.rootPath, { waitUntil: "domcontentloaded" });
      const pathway = page.getByTestId(`hub-task-pathways-${hub.id}`);
      await pathway.waitFor();
      await pathway.getByRole("heading", { name: "What would help you today?" }).waitFor();
      expect(await pathway.locator("article").count()).toBe(3);
      expect(await pathway.getByText("Step 1:", { exact: false }).count()).toBe(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    }

    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Open main menu" }).click();
    const mobileMenu = page.getByRole("dialog", { name: "Main menu" });
    await mobileMenu.waitFor();
    await mobileMenu.getByText("Explore Our Hubs", { exact: true }).click();
    expect(await page.locator("a[href='/hubs']").count()).toBeGreaterThan(0);
    expect(await page.locator("a[href='/parents']").count()).toBeGreaterThan(0);

    const desktopContext = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1440, height: 900 } });
    const desktop = await desktopContext.newPage();
    try {
      await desktop.goto("/", { waitUntil: "domcontentloaded" });
      const exploreButton = desktop.getByRole("button", { name: "Explore Our Hubs" });
      await exploreButton.focus();
      expect(await exploreButton.evaluate((element) => document.activeElement === element)).toBe(true);
      await desktop.keyboard.press("Enter");
      await desktop.getByRole("heading", { name: "Choose a life area, then explore at your own pace." }).waitFor();
      expect(await desktop.locator("a[href='/hubs']").count()).toBeGreaterThan(0);
    } finally {
      await desktopContext.close();
    }
  } finally {
    await browser.close();
  }
}, 90_000);

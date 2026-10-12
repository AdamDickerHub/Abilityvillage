import { expect, test } from "vitest";
import { chromium } from "playwright-core";
import { HUB_ARCHITECTURE } from "../shared/hubArchitecture";

const launchOptions = {
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
};

test("Support Hubs, task pathways, community participation, and mobile navigation remain usable", async () => {
  const browser = await chromium.launch(launchOptions);
  const context = await browser.newContext({
    baseURL: "http://localhost:3000",
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();

  try {
    await page.goto("/hubs", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: /Support Hubs, organized around the next thing you need to do/i }).waitFor();
    for (const heading of [
      "Family & Everyday Support",
      "Learning, Rights & Future Planning",
      "Health & Wellbeing",
      "Access & Independent Living",
      "Community & Participation",
    ]) {
      expect(await page.getByRole("heading", { name: heading, exact: true }).count()).toBeGreaterThan(0);
    }
    expect(await page.locator("a[href='/parents/newly-diagnosed']").count()).toBeGreaterThan(0);
    expect(await page.locator("a[href='/womens-health/postpartum']").count()).toBeGreaterThan(0);

    await page.goto("/parents", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: /Choose the part of Parents.*fits today/i }).waitFor();
    expect(await page.getByText("Related Hubs", { exact: true }).count()).toBeGreaterThan(0);

    const representativeHubs = HUB_ARCHITECTURE.filter((hub) => [
      "parents",
      "education",
      "womens-health",
      "medical-tourism",
      "dentistry",
      "history",
    ].includes(hub.id));
    for (const hub of representativeHubs) {
      await page.goto(hub.rootPath, { waitUntil: "domcontentloaded" });
      await page.getByTestId(`hub-task-pathways-${hub.id}`).waitFor();
      await page.getByRole("navigation", { name: "Navigate on this hub" }).waitFor();
      expect(await page.getByTestId(`hub-task-pathways-${hub.id}`).locator("article").count()).toBe(3);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    }

    await page.goto("/community-participation", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: /Make room for connection, contribution, and everyday belonging/i }).waitFor();
    expect(await page.locator("a[href='/volunteers']").count()).toBeGreaterThan(0);
    expect(await page.locator("a[href='/history']").count()).toBeGreaterThan(0);
    const bodyWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(bodyWidth).toBeLessThanOrEqual(390);

    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.getByTestId("mobile-menu-toggle").click();
    await page.getByRole("dialog", { name: "Mobile navigation" }).waitFor();
    await page.getByText("Support Hubs by life area", { exact: true }).click();
    expect(await page.locator("a[href='/hubs']").count()).toBeGreaterThan(0);
    expect(await page.locator("a[href='/community-participation']").count()).toBeGreaterThan(0);

    const desktopContext = await browser.newContext({
      baseURL: "http://localhost:3000",
      viewport: { width: 1440, height: 900 },
    });
    const desktop = await desktopContext.newPage();
    try {
      await desktop.goto("/", { waitUntil: "domcontentloaded" });
      const supportHubsButton = desktop.getByRole("button", { name: "Support Hubs" });
      await supportHubsButton.focus();
      expect(await supportHubsButton.evaluate((element) => document.activeElement === element)).toBe(true);
      await desktop.keyboard.press("Enter");
      await desktop.getByText("Browse Support Hubs by life area", { exact: true }).waitFor();

      const communityLink = desktop.locator("a[href='/community-participation']").first();
      await communityLink.focus();
      expect(await communityLink.evaluate((element) => document.activeElement === element)).toBe(true);
      await desktop.keyboard.press("Enter");
      await desktop.getByRole("heading", { name: /Make room for connection, contribution, and everyday belonging/i }).waitFor();

      await desktop.goto("/hubs", { waitUntil: "domcontentloaded" });
      const familyChip = desktop.locator("a[href='#family-everyday']");
      await familyChip.focus();
      expect(await familyChip.evaluate((element) => document.activeElement === element)).toBe(true);
      await desktop.keyboard.press("Enter");
      expect(new URL(desktop.url()).hash).toBe("#family-everyday");
    } finally {
      await desktopContext.close();
    }
  } finally {
    await browser.close();
  }
}, 90_000);

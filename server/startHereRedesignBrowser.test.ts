import { expect, test } from "vitest";
import { chromium } from "playwright-core";

test("Start Here gives first-time visitors clear mobile and desktop paths without overflow", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const desktop = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1440, height: 980 } });
  const phone = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const desktopPage = await desktop.newPage();
  const phonePage = await phone.newPage();

  try {
    await desktopPage.goto("/start-with-your-situation", { waitUntil: "domcontentloaded" });
    await desktopPage.getByRole("heading", { name: "What would make today easier?", exact: true }).waitFor();
    expect(await desktopPage.getByRole("heading", { level: 1 }).count()).toBe(1);
    expect(await desktopPage.getByTestId("start-here-hero-sign").isVisible()).toBe(true);
    expect(await desktopPage.getByRole("link", { name: /Choose a starting point/ }).getAttribute("href")).toBe("#starting-points");
    await desktopPage.getByRole("link", { name: /Explore support for myself/ }).click();
    await desktopPage.getByRole("heading", { name: "Self-Advocacy & Adult Neurodiversity", exact: true }).waitFor();

    await phonePage.goto("/start-with-your-situation", { waitUntil: "domcontentloaded" });
    await phonePage.getByRole("heading", { name: "What would make today easier?", exact: true }).waitFor();
    expect(await phonePage.getByTestId("start-here-hero-sign").isVisible()).toBe(false);
    expect(await phonePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await phonePage.getByRole("link", { name: /Choose a starting point/ }).click();
    await phonePage.getByRole("heading", { name: "Choose the closest path.", exact: true }).waitFor();
    const startingPoints = phonePage.locator("#starting-points");
    const finderChoice = startingPoints.getByRole("button", { name: "I’m still not sure" });
    await finderChoice.scrollIntoViewIfNeeded();
    await finderChoice.click();
    expect(await finderChoice.getAttribute("aria-pressed")).toBe("true");
    const suggestion = startingPoints.getByRole("status");
    await suggestion.getByText("Try Explore Our Hubs", { exact: true }).waitFor();
    expect(await suggestion.getByRole("link", { name: "Browse all support hubs" }).getAttribute("href")).toBe("/hubs");
    await phonePage.waitForTimeout(500);
    const suggestionBounds = await suggestion.boundingBox();
    expect(suggestionBounds && suggestionBounds.y < 844 && suggestionBounds.y + suggestionBounds.height > 0).toBe(true);
    await startingPoints.getByRole("link", { name: "Funding & Benefits" }).waitFor();
    await startingPoints.getByRole("link", { name: "Housing" }).waitFor();
    await startingPoints.getByRole("link", { name: "Assistive Technology" }).waitFor();
    await phonePage.getByRole("link", { name: /Open crisis resources/ }).scrollIntoViewIfNeeded();
    await phonePage.getByRole("link", { name: /Preview the Magazine/ }).scrollIntoViewIfNeeded();
    const updateLocation = phonePage.getByRole("button", { name: "Update location" });
    await updateLocation.scrollIntoViewIfNeeded();
    await updateLocation.click();
    await phonePage.waitForTimeout(350);
    expect(await phonePage.getByRole("button", { name: / — Select your location$/ }).getAttribute("aria-expanded")).toBe("true");
    expect(await phonePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    const homePage = await phone.newPage();
    await homePage.goto("/", { waitUntil: "domcontentloaded" });
    const startHereEntry = homePage.getByRole("link", { name: "Start here", exact: true });
    await startHereEntry.waitFor();
    await startHereEntry.click();
    await homePage.getByRole("heading", { name: "What would make today easier?", exact: true }).waitFor();
    await homePage.close();
  } finally {
    await desktop.close();
    await phone.close();
    await browser.close();
  }
}, 90_000);

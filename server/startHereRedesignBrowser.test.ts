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
    await desktopPage.getByRole("heading", { name: "Welcome to Ability Village", exact: true }).waitFor();
    expect(await desktopPage.getByRole("heading", { level: 1 }).count()).toBe(1);
    expect(await desktopPage.getByRole("link", { name: /Find My Starting Point/ }).getAttribute("href")).toBe("#starting-points");
    await desktopPage.getByRole("link", { name: /Explore support for myself/ }).click();
    await desktopPage.getByRole("heading", { name: "Self-Advocacy & Adult Neurodiversity", exact: true }).waitFor();

    await phonePage.goto("/start-with-your-situation", { waitUntil: "domcontentloaded" });
    await phonePage.getByRole("heading", { name: "Welcome to Ability Village", exact: true }).waitFor();
    expect(await phonePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await phonePage.getByRole("link", { name: /Find My Starting Point/ }).click();
    await phonePage.getByRole("heading", { name: "What would help you today?", exact: true }).waitFor();
    await phonePage.getByRole("link", { name: /Explore Funding & Benefits/ }).waitFor();
    await phonePage.getByRole("link", { name: /Explore Housing/ }).waitFor();
    await phonePage.getByRole("link", { name: /Explore Assistive Technology/ }).waitFor();
    await phonePage.getByRole("link", { name: /Open crisis resources/ }).scrollIntoViewIfNeeded();
    await phonePage.getByRole("link", { name: /Preview the Magazine/ }).scrollIntoViewIfNeeded();
    const updateLocation = phonePage.getByRole("button", { name: "Update location" });
    await updateLocation.scrollIntoViewIfNeeded();
    await updateLocation.click();
    await phonePage.waitForTimeout(350);
    expect(await phonePage.getByRole("button", { name: "Select your location" }).getAttribute("aria-expanded")).toBe("true");
    expect(await phonePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    const homePage = await phone.newPage();
    await homePage.goto("/", { waitUntil: "domcontentloaded" });
    const startHereEntry = homePage.getByRole("link", { name: "Start here", exact: true });
    await startHereEntry.waitFor();
    await startHereEntry.click();
    await homePage.getByRole("heading", { name: "Welcome to Ability Village", exact: true }).waitFor();
    await homePage.close();
  } finally {
    await desktop.close();
    await phone.close();
    await browser.close();
  }
}, 90_000);

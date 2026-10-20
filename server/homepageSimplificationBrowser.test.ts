import { expect, test } from "vitest";
import { chromium } from "playwright-core";

const launchOptions = {
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
};

test("the simplified homepage keeps routes clear and account controls inside menus", async () => {
  const browser = await chromium.launch(launchOptions);
  const desktop = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1440, height: 980 } });
  const phone = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const desktopPage = await desktop.newPage();
  const phonePage = await phone.newPage();

  try {
    await desktopPage.goto("/", { waitUntil: "domcontentloaded" });
    await desktopPage.getByRole("heading", { name: "A clear starting place for disability support.", exact: true }).waitFor();
    expect(await desktopPage.getByRole("heading", { level: 1 }).count()).toBe(1);
    expect(await desktopPage.getByRole("link", { name: /Start here/ }).first().getAttribute("href")).toBe("/start-with-your-situation");
    expect(await desktopPage.getByRole("link", { name: /Find help nearby/ }).getAttribute("href")).toBe("/find-help");
    expect(await desktopPage.getByRole("link", { name: /Browse 16 hubs/ }).getAttribute("href")).toBe("/hubs");
    expect(await desktopPage.getByRole("button", { name: "Sign in", exact: true }).count()).toBe(0);
    expect(await desktopPage.locator('header a[href="/account"]:visible').count()).toBe(0);

    await desktopPage.getByRole("button", { name: "Explore Our Hubs" }).click();
    const hubsPanel = desktopPage.locator("#header-hubs-panel");
    await hubsPanel.getByRole("link", { name: "Parents & Families", exact: true }).waitFor();
    expect(await hubsPanel.locator('a[href="/veterans"]').count()).toBe(1);
    const newRootsFeature = hubsPanel.getByTestId("header-new-roots-feature");
    expect(await newRootsFeature.getAttribute("href")).toBe("/new-roots");
    expect(await newRootsFeature.getByText("Canada & United States newcomer support", { exact: true }).count()).toBe(1);

    await desktopPage.getByRole("button", { name: "About" }).click();
    const aboutPanel = desktopPage.locator("#header-about-panel");
    await aboutPanel.getByRole("heading", { name: "How we share trustworthy, practical information." }).waitFor();
    expect(
      await aboutPanel.getByRole("link", { name: "Join Ability Village", exact: true }).count(),
    ).toBe(1);
    expect(await aboutPanel.getByRole("button", { name: "Sign in to saved resources", exact: true }).count()).toBe(1);

    await phonePage.goto("/", { waitUntil: "domcontentloaded" });
    await phonePage.getByRole("heading", { name: "A clear starting place for disability support.", exact: true }).waitFor();
    expect(await phonePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await phonePage.getByRole("button", { name: "Open main menu" }).click();
    const mobileMenu = phonePage.getByRole("dialog", { name: "Main menu" });
    await mobileMenu.waitFor();
    const mobileNewRootsFeature = mobileMenu.getByTestId("mobile-new-roots-feature");
    expect(await mobileNewRootsFeature.getAttribute("href")).toBe("/new-roots");
    expect(await mobileNewRootsFeature.getByText("Newcomer support for work, business, and settlement", { exact: true }).count()).toBe(1);
    expect(
      await mobileMenu.getByRole("link", { name: "Join", exact: true }).count(),
    ).toBe(1);
    expect(await mobileMenu.getByRole("button", { name: "Sign in", exact: true }).count()).toBe(1);
    await mobileMenu.locator("details").first().locator("summary").click();
    await mobileMenu.getByRole("link", { name: /Browse all hubs/ }).waitFor();
    expect(await phonePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    const hubsPage = await desktop.newPage();
    await hubsPage.goto("/hubs", { waitUntil: "domcontentloaded" });
    const healthFilter = hubsPage.getByRole("button", { name: "Health & Wellbeing" });
    expect(await healthFilter.getAttribute("aria-pressed")).toBe("false");
    await healthFilter.click();
    expect(await healthFilter.getAttribute("aria-pressed")).toBe("true");
    await hubsPage.close();
  } finally {
    await desktop.close();
    await phone.close();
    await browser.close();
  }
}, 90_000);

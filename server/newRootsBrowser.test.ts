import { expect, test } from "vitest";
import { chromium } from "playwright-core";
import { HUB_PAGE_TITLES } from "../shared/hubTitles";

test("New Roots keeps Canada and U.S. plans separate, remembers a country, and remains usable on mobile", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const desktop = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1440, height: 980 } });
  const phone = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const desktopPage = await desktop.newPage();
  const phonePage = await phone.newPage();

  try {
    await desktopPage.goto("/new-roots", { waitUntil: "domcontentloaded" });
    await desktopPage.getByRole("heading", { name: HUB_PAGE_TITLES["new-roots"].menuLabel, level: 1 }).waitFor();
    expect(await desktopPage.getByRole("heading", { level: 1 }).count()).toBe(1);
    expect(await desktopPage.getByText(/No account is required\./).isVisible()).toBe(true);

    const canada = desktopPage.getByRole("button", { name: /Canada.*CAD/i });
    await canada.click();
    expect(await canada.getAttribute("aria-pressed")).toBe("true");
    await desktopPage.getByRole("heading", { name: "Where are you building your future?", exact: true }).last().waitFor();
    await desktopPage.getByLabel("Province or territory").selectOption("ON");
    await desktopPage.getByLabel("City or municipality").fill("Toronto");
    await desktopPage.getByRole("button", { name: "Start my business" }).click();
    const canadaPlan = desktopPage.getByRole("status");
    await canadaPlan.getByText("Start my business in Canada", { exact: true }).waitFor();
    expect(await canadaPlan.getByRole("link", { name: "Open the Canada business roadmap" }).getAttribute("href")).toBe("#canada-roadmap");
    expect(await desktopPage.getByText(/CAD/).count()).toBeGreaterThan(0);
    expect(await desktopPage.getByText("Business formation, permits, and operating checks", { exact: true }).count()).toBe(0);
    expect(await desktopPage.evaluate(() => localStorage.getItem("ability-village:new-roots:country"))).toBe("canada");

    const repeatVisit = await desktop.newPage();
    await repeatVisit.goto("/new-roots", { waitUntil: "domcontentloaded" });
    await repeatVisit.getByRole("heading", { name: "Where are you building your future?", exact: true }).last().waitFor();
    expect(await repeatVisit.getByRole("button", { name: /Canada.*CAD/i }).getAttribute("aria-pressed")).toBe("true");
    await repeatVisit.close();

    const usa = desktopPage.getByRole("button", { name: /United States.*USD/i });
    await usa.scrollIntoViewIfNeeded();
    await usa.click();
    expect(await usa.getAttribute("aria-pressed")).toBe("true");
    await desktopPage.getByLabel("State or territory").selectOption("NY");
    await desktopPage.getByRole("button", { name: "Work while building a business" }).click();
    const usaPlan = desktopPage.getByRole("status");
    await usaPlan.getByText("Work while building a business in the United States", { exact: true }).waitFor();
    expect(await usaPlan.getByRole("link", { name: "Read the U.S. permission boundary" }).getAttribute("href")).toBe("#usa-business");
    expect(await desktopPage.getByText("Business formation, permits, and operating checks", { exact: true }).isVisible()).toBe(true);
    expect(await desktopPage.getByText("Women and Men: Shared Challenges, Different Barriers", { exact: true }).isVisible()).toBe(true);

    await phonePage.goto("/new-roots", { waitUntil: "domcontentloaded" });
    await phonePage.getByRole("heading", { name: HUB_PAGE_TITLES["new-roots"].menuLabel, level: 1 }).waitFor();
    await phonePage.getByRole("button", { name: /Canada.*CAD/i }).click();
    await phonePage.getByRole("button", { name: "I’m planning my move (not yet arrived)" }).click();
    expect(await phonePage.getByText("Use these pages to prepare questions.", { exact: false }).isVisible()).toBe(true);
    await phonePage.getByRole("button", { name: "Get settled and build my network" }).click();
    await phonePage.getByRole("status").getByText("Get settled and build my network in Canada", { exact: true }).waitFor();
    expect(await phonePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  } finally {
    await desktop.close();
    await phone.close();
    await browser.close();
  }
}, 90_000);

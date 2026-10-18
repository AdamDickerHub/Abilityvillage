import { expect, test } from "vitest";
import { chromium } from "playwright-core";

const launchOptions = {
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
};

test("magazine preview and searchable hub directory remain usable without phone overflow", async () => {
  const browser = await chromium.launch(launchOptions);
  const desktop = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1440, height: 980 } });
  const phone = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const desktopPage = await desktop.newPage();
  const phonePage = await phone.newPage();

  try {
    await desktopPage.goto("/magazine", { waitUntil: "domcontentloaded" });
    await desktopPage.getByRole("heading", { name: "The Ability Village Magazine" }).waitFor();
    await desktopPage.getByText("Planned for November 2026", { exact: true }).waitFor();
    await desktopPage.getByText("Submitted supporter artwork — review required").first().waitFor();
    expect(await desktopPage.getByText("Open the existing hub").count()).toBe(6);
    expect(await desktopPage.getByText("Buy now", { exact: true }).count()).toBe(0);

    await desktopPage.goto("/hubs", { waitUntil: "domcontentloaded" });
    const search = desktopPage.getByRole("textbox", { name: "Search Support Hubs" });
    await search.fill("dental");
    await desktopPage.getByRole("heading", { name: "Accessible Dental Care" }).waitFor();
    expect(await desktopPage.getByRole("heading", { name: "Caregivers", exact: true }).count()).toBe(0);
    await desktopPage.getByRole("button", { name: "Clear hub search" }).click();
    await desktopPage.getByRole("button", { name: "Health & Wellbeing" }).click();
    await desktopPage.getByRole("heading", { name: "Health & Wellbeing" }).waitFor();
    expect(await desktopPage.getByRole("heading", { name: "Family & Everyday Support" }).count()).toBe(0);

    await phonePage.goto("/magazine", { waitUntil: "domcontentloaded" });
    await phonePage.getByText("Submitted supporter artwork — review required").first().scrollIntoViewIfNeeded();
    expect(await phonePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await phonePage.goto("/hubs", { waitUntil: "domcontentloaded" });
    await phonePage.getByRole("textbox", { name: "Search Support Hubs" }).fill("housing");
    await phonePage.getByRole("heading", { name: "Housing & Independent Living" }).waitFor();
    expect(await phonePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  } finally {
    await desktop.close();
    await phone.close();
    await browser.close();
  }
}, 90_000);

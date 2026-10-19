import { expect, test } from "vitest";
import { chromium } from "playwright-core";

const launchOptions = {
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
};

test("Magazine, the concise hub directory, and an approved hub badge remain usable on desktop and phone", async () => {
  const browser = await chromium.launch(launchOptions);
  const desktop = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1440, height: 980 } });
  const phone = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const desktopPage = await desktop.newPage();
  const phonePage = await phone.newPage();

  try {
    await desktopPage.goto("/magazine", { waitUntil: "domcontentloaded" });
    await desktopPage.getByRole("heading", { name: "Stories that lead to practical next steps." }).waitFor();
    const cover = desktopPage.getByRole("img", { name: "Ability Village Magazine cover artwork showing people with disabilities and community support" });
    await cover.waitFor();
    expect(await cover.getAttribute("src")).toBe("/manus-storage/magazine-concept-reference_0ee1dfa6.png");
    await desktopPage.getByRole("heading", { name: "A Season of Belonging" }).waitFor();
    expect(await desktopPage.getByText("We are not accepting public Magazine submissions yet.").count()).toBe(1);
    expect(await desktopPage.getByRole("heading", { name: "Published with care." }).count()).toBe(1);
    expect(await desktopPage.getByRole("button", { name: "Record internal intake" }).count()).toBe(0);
    expect(await desktopPage.getByText("Submitted supporter artwork — review required").count()).toBe(0);

    await desktopPage.goto("/hubs", { waitUntil: "domcontentloaded" });
    await desktopPage.getByRole("heading", { name: "One village. Many ways in." }).waitFor();
    expect(await desktopPage.getByTestId("hub-route-map-health-wellbeing").count()).toBe(1);
    const search = desktopPage.getByRole("textbox", { name: "Search hubs" });
    await search.fill("dental");
    await desktopPage.getByRole("heading", { name: "Accessible Dental Care" }).waitFor();
    expect(await desktopPage.getByRole("heading", { name: "Caregivers", exact: true }).count()).toBe(0);
    await desktopPage.getByRole("button", { name: "Clear hub search" }).click();
    await desktopPage.getByRole("button", { name: "Health & Wellbeing" }).click();
    await desktopPage.getByLabel("Health & Wellbeing").getByRole("heading", { name: "Health & Wellbeing" }).waitFor();
    expect(await desktopPage.locator("main").getByRole("heading", { name: "Family & Everyday Support" }).count()).toBe(0);

    await phonePage.goto("/", { waitUntil: "domcontentloaded" });
    const mobileMenu = phonePage.getByRole("button", { name: "Open main menu" });
    await mobileMenu.click();
    const mobileHubLink = phonePage.getByRole("link", { name: "Explore Our Hubs", exact: true });
    expect(await mobileHubLink.getAttribute("href")).toBe("/hubs");

    await phonePage.goto("/dentistry", { waitUntil: "domcontentloaded" });
    const badgeSection = phonePage.getByTestId("hub-supporter-badges-dentistry");
    await badgeSection.scrollIntoViewIfNeeded();
    await badgeSection.waitFor({ timeout: 15_000 });
    expect(await badgeSection.locator("img").count()).toBe(1);
    expect(await phonePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    await phonePage.goto("/magazine", { waitUntil: "domcontentloaded" });
    await phonePage.getByRole("heading", { name: "A Season of Belonging" }).waitFor();
    expect(await phonePage.getByText("Planning in progress").count()).toBe(1);
    expect(await phonePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  } finally {
    await desktop.close();
    await phone.close();
    await browser.close();
  }
}, 60_000);

import { expect, test } from "vitest";
import { chromium } from "playwright-core";

const launchOptions = {
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
};

const badgeHubs = [
  { id: "self-advocates", path: "/self-advocates", badges: 1 },
  { id: "veterans", path: "/veterans", badges: 1 },
  { id: "education", path: "/education", badges: 2 },
  { id: "dentistry", path: "/dentistry", badges: 1 },
  { id: "womens-health", path: "/womens-health", badges: 1 },
  { id: "mens-health", path: "/mens-health", badges: 1 },
  { id: "housing", path: "/housing", badges: 1 },
];

test("magazine cover and approved hub-specific badges remain usable without phone overflow", async () => {
  const browser = await chromium.launch(launchOptions);
  const desktop = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1440, height: 980 } });
  const phone = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const desktopPage = await desktop.newPage();
  const phonePage = await phone.newPage();

  try {
    await desktopPage.goto("/magazine", { waitUntil: "domcontentloaded" });
    await desktopPage.getByRole("heading", { name: "The Ability Village Magazine" }).waitFor();
    const cover = desktopPage.getByTestId("magazine-cover-artwork");
    await cover.waitFor();
    expect(await cover.getAttribute("src")).toBe("/manus-storage/magazine-concept-reference_0ee1dfa6.png");
    expect(await desktopPage.getByText("Submitted supporter artwork — review required").count()).toBe(0);
    expect(await desktopPage.getByText("This concept is held as campaign artwork for review.").count()).toBe(0);

    await desktopPage.goto("/hubs", { waitUntil: "domcontentloaded" });
    const search = desktopPage.getByRole("textbox", { name: "Search Support Hubs" });
    await search.fill("dental");
    await desktopPage.getByRole("heading", { name: "Accessible Dental Care" }).waitFor();
    expect(await desktopPage.getByRole("heading", { name: "Caregivers", exact: true }).count()).toBe(0);
    await desktopPage.getByRole("button", { name: "Clear hub search" }).click();
    await desktopPage.getByRole("button", { name: "Health & Wellbeing" }).click();
    await desktopPage.getByRole("heading", { name: "Health & Wellbeing" }).waitFor();
    expect(await desktopPage.getByRole("heading", { name: "Family & Everyday Support" }).count()).toBe(0);

    for (const hub of badgeHubs) {
      await phonePage.goto(hub.path, { waitUntil: "domcontentloaded" });
      const badgeSection = phonePage.getByTestId(`hub-supporter-badges-${hub.id}`);
      await badgeSection.waitFor({ timeout: 30_000 });
      const images = badgeSection.locator("img");
      expect(await images.count()).toBe(hub.badges);
      for (let index = 0; index < hub.badges; index += 1) {
        const image = images.nth(index);
        await image.scrollIntoViewIfNeeded();
        expect(await image.getAttribute("src")).toMatch(/^\/manus-storage\/.+\.png$/);
        expect(await image.evaluate(async (element) => {
          if (element.complete) return element.naturalWidth > 0;
          await new Promise<void>((resolve) => {
            element.addEventListener("load", () => resolve(), { once: true });
            element.addEventListener("error", () => resolve(), { once: true });
            setTimeout(resolve, 5_000);
          });
          return element.naturalWidth > 0;
        })).toBe(true);
      }
      expect(await phonePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    }
  } finally {
    await desktop.close();
    await phone.close();
    await browser.close();
  }
}, 180_000);

import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";

const baseURL = process.env.TEST_BASE_URL || "http://localhost:3000";

const partnershipPages = [
  ["parents", "/parents/partner-with-us"],
  ["caregivers", "/caregivers/partner-with-us"],
  ["funding", "/funding/partner-with-us"],
  ["education", "/education/partner-with-us"],
  ["self-advocates", "/self-advocates/partner-with-us"],
  ["housing", "/housing/partner-with-us"],
  ["foster-care", "/foster-care/partner-with-us"],
  ["dentistry", "/dentistry/partner-with-us"],
  ["advocates", "/advocates/partner-with-us"],
  ["technology", "/technology/partner-with-us"],
  ["medical-tourism", "/medical-tourism/partner-with-us"],
  ["mens-health", "/mens-health/partner-with-us"],
  ["womens-health", "/womens-health/partner-with-us"],
  ["volunteers", "/volunteers/partner-with-us"],
  ["history", "/history/partner-with-us"],
] as const;

describe("hub-specific partner-with-us public journeys", () => {
  it("renders every dedicated partnership route without mobile overflow", async () => {
    const browser = await chromium.launch({
      executablePath: "/usr/bin/chromium",
      headless: true,
      args: ["--no-sandbox", "--disable-dev-shm-usage"],
    });

    try {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      for (const [id, route] of partnershipPages) {
        await page.goto(`${baseURL}${route}`, { waitUntil: "domcontentloaded" });
        await page.getByTestId(`hub-partnership-intro-${id}`).waitFor({ timeout: 20_000 });
        expect(await page.getByTestId(`hub-partnership-review-${id}`).isVisible()).toBe(true);
        expect(await page.locator("#root").evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
      }
    } finally {
      await browser.close();
    }
  }, 90_000);

  it("exposes the tailored partnership path from representative hub landing pages", async () => {
    const browser = await chromium.launch({
      executablePath: "/usr/bin/chromium",
      headless: true,
      args: ["--no-sandbox", "--disable-dev-shm-usage"],
    });

    try {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      for (const [id, root] of [["parents", "/parents"], ["education", "/education"], ["dentistry", "/dentistry"], ["medical-tourism", "/medical-tourism"]] as const) {
        await page.goto(`${baseURL}${root}`, { waitUntil: "domcontentloaded" });
        const link = page.getByTestId(`hub-partnership-link-${id}`);
        await link.waitFor({ timeout: 20_000 });
        expect(await link.getByRole("link", { name: "Partner with us" }).getAttribute("href")).toBe(`${root}/partner-with-us`);
      }
    } finally {
      await browser.close();
    }
  }, 60_000);
});

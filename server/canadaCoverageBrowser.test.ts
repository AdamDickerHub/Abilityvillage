import { chromium } from "playwright-core";
import { expect, test } from "vitest";

const regions = [
  "Alberta", "British Columbia", "Manitoba", "New Brunswick", "Newfoundland and Labrador", "Nova Scotia", "Northwest Territories", "Nunavut", "Ontario", "Prince Edward Island", "Quebec", "Saskatchewan", "Yukon",
];

test("Canada benefits pathways expose all provinces and territories while the admin coverage route remains review-only", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  try {
    await page.goto("/guides/canada-benefits", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Canada Benefits by Province & Territory", exact: true }).waitFor();
    for (const region of regions) expect(await page.getByRole("heading", { name: region, exact: true }).count()).toBeGreaterThan(0);
    expect(await page.getByText("Use the official route for your home province or territory", { exact: true }).count()).toBeGreaterThan(0);

    await page.goto("/resources", { waitUntil: "domcontentloaded" });
    expect(await page.getByRole("link", { name: /Canada Benefits by Province/ }).count()).toBeGreaterThan(0);

    await page.goto("/admin/canada-coverage", { waitUntil: "domcontentloaded" });
    const accessRequired = await page.getByRole("heading", { name: "Administrator access required", exact: true }).count();
    const adminWorkspace = await page.getByRole("heading", { name: "Canada Coverage Progress", exact: true }).count();
    expect(accessRequired + adminWorkspace).toBeGreaterThan(0);
    expect(await page.getByText(/private review records|never contacts a service/i).count()).toBeGreaterThan(0);
    if (accessRequired) expect(await page.getByRole("button", { name: /Research candidates/ }).count()).toBe(0);
  } finally {
    await browser.close();
  }
}, 90_000);

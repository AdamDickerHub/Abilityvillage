import { expect, test } from "vitest";
import { chromium } from "playwright-core";

const hubs = [
  { path: "/mens-health", title: "Men’s Health & Disability Support", crisis: "/mens-health/crisis-support" },
  { path: "/womens-health", title: "Women’s Health & Disability Support", crisis: "/womens-health/crisis-support" },
];

test("health hubs, printable migration guides, and health crisis routes remain accessible on a phone viewport", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();

  try {
    for (const hub of hubs) {
      await page.goto(hub.path, { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: hub.title, exact: true }).waitFor();
      expect(await page.getByRole("button", { name: "Print Guide", exact: true }).count()).toBeGreaterThan(0);
      expect(await page.locator(`a[href="${hub.crisis}"]`).count()).toBeGreaterThan(0);

      await page.goto(hub.crisis, { waitUntil: "domcontentloaded" });
      expect(await page.getByText("Call or text 988", { exact: true }).count()).toBeGreaterThan(0);
      expect(await page.getByText("Warning signs", { exact: true }).count()).toBeGreaterThan(0);
    }

    await page.goto("/international-rights-benefits", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Canada & UK Disability Rights and Benefits Pathways", exact: true }).waitFor();
    expect(await page.getByRole("button", { name: "Print Guide", exact: true }).count()).toBeGreaterThan(0);
    expect(await page.getByText("Canada: start with federal rights and benefits", { exact: true }).count()).toBeGreaterThan(0);

    await page.goto("/resources", { waitUntil: "domcontentloaded" });
    expect(await page.getByRole("link", { name: /Men’s Health & Disability Support/ }).count()).toBeGreaterThan(0);
    expect(await page.getByRole("link", { name: /Women’s Health & Disability Support/ }).count()).toBeGreaterThan(0);
    expect(await page.getByRole("link", { name: /Canada & UK Rights and Benefits/ }).count()).toBeGreaterThan(0);

    await page.goto("/resources/parent-library", { waitUntil: "domcontentloaded" });
    expect(await page.getByRole("link", { name: /Men’s Health & Disability Support/ }).count()).toBeGreaterThan(0);
    expect(await page.getByRole("link", { name: /Women’s Health & Disability Support/ }).count()).toBeGreaterThan(0);

    await page.goto("/caregivers", { waitUntil: "domcontentloaded" });
    expect(await page.locator('a[href="/mens-health"]').count()).toBeGreaterThan(0);
    expect(await page.locator('a[href="/womens-health"]').count()).toBeGreaterThan(0);

    await page.goto("/advocates", { waitUntil: "domcontentloaded" });
    expect(await page.locator('a[href="/mens-health"]').count()).toBeGreaterThan(0);
    expect(await page.locator('a[href="/womens-health"]').count()).toBeGreaterThan(0);
  } finally {
    await browser.close();
  }
}, 90_000);

import { expect, test } from "vitest";
import { chromium } from "playwright-core";

test("homepage map state and province clicks open complete professional directory results", async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();

  try {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Supporting 100+ Countries Worldwide" }).scrollIntoViewIfNeeded();
    const worldMap = page.getByLabel("Interactive world map showing Ability Village coverage by region");
    await worldMap.waitFor();
    await worldMap.locator('path[aria-label^="United States of America —"]').click();
    await page.getByText(/Click a state to browse listings/).waitFor();
    await page.getByRole("button", { name: "New York — click to browse listings" }).click();
    await page.waitForURL(/\/directory\?region=usa&state=NY&type=Professional/);
    await page.getByRole("heading", { name: "Professional Directory Results" }).waitFor();
    expect(await page.getByRole("button", { name: "Professional" }).count()).toBeGreaterThan(0);
    expect(await page.getByText("Showing every paginated professional match for New York", { exact: false }).count()).toBe(1);

    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Supporting 100+ Countries Worldwide" }).scrollIntoViewIfNeeded();
    const secondWorldMap = page.getByLabel("Interactive world map showing Ability Village coverage by region");
    await secondWorldMap.waitFor();
    // Canada's multi-part outline has a bounding-box center over open water;
    // dispatch the same click event used by a real land-area click.
    await secondWorldMap.locator('path[aria-label^="Canada —"]').dispatchEvent("click");
    await page.getByText(/Click a province to browse listings/).waitFor();
    await page.getByRole("button", { name: "Ontario — click to browse listings" }).click();
    await page.waitForURL(/\/directory\?region=canada&state=ON&type=Professional/);
    await page.getByRole("heading", { name: "Professional Directory Results" }).waitFor();
    expect(await page.getByText("Showing every paginated professional match for Ontario", { exact: false }).count()).toBe(1);
  } finally {
    await browser.close();
  }
}, 60_000);

test("city and ZIP/postal-code routes search the full professional directory location data", async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 } });
  const page = await context.newPage();

  try {
    await page.goto("/directory?region=usa&location=Iowa%20City&type=Professional", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Professional Directory Results" }).waitFor();
    expect(await page.getByPlaceholder("Search by name, condition, service, city, ZIP/postal code, or country...").inputValue()).toBe("Iowa City");
    expect(await page.getByRole("button", { name: "Professional" }).count()).toBeGreaterThan(0);

    await page.goto("/directory?region=usa&zip=52242&type=Professional", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Professional Directory Results" }).waitFor();
    expect(await page.getByRole("button", { name: "Professional" }).count()).toBeGreaterThan(0);
    expect(await page.getByText(/results$/, { exact: false }).count()).toBeGreaterThan(0);
    expect(await page.getByText("Showing every paginated professional match for United States", { exact: false }).count()).toBe(1);
  } finally {
    await browser.close();
  }
}, 60_000);

test("homepage map country search sends a specific country filter to the professional directory", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();

  try {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Supporting 100+ Countries Worldwide" }).scrollIntoViewIfNeeded();
    await page.getByPlaceholder("Search country, state, or province…").fill("Germany");
    await page.getByRole("button", { name: "🇪🇺 GermanyEurope", exact: true }).click();
    await page.getByRole("button", { name: "View Professionals →" }).click();
    await page.waitForURL(/\/directory\?region=europe&country=Germany&type=Professional/);
    await page.getByRole("button", { name: "Professional" }).waitFor();
  } finally {
    await browser.close();
  }
}, 60_000);

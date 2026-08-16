import { expect, test } from "vitest";
import { chromium } from "playwright-core";

test("Medical Tourism hub presents safe specialty-care travel planning and accessible next steps", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1280, height: 720 } });
  const page = await context.newPage();

  try {
    await page.goto("/medical-tourism", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Medical Tourism & Specialty Care Travel" }).waitFor();
    expect(await page.getByText("Planned care travel is not an emergency plan", { exact: true }).count()).toBe(1);
    expect(await page.getByText("A five-step medical travel planning path", { exact: true }).count()).toBe(1);
    expect(await page.getByText("Optional books and practical resources", { exact: true }).count()).toBe(1);
    expect(await page.getByText("Make accessibility part of every booking", { exact: true }).count()).toBe(1);
    expect(await page.getByRole("link", { name: "Find specialty providers" }).getAttribute("href")).toBe("/directory?q=specialist");
    expect(await page.getByRole("link", { name: "Explore inclusive dentistry" }).getAttribute("href")).toBe("/dentistry");
    expect(await page.getByRole("link", { name: "CDC medical tourism guidance" }).getAttribute("href")).toBe("https://wwwnc.cdc.gov/travel/page/medical-tourism");

    const appointment = await page.getByText("Prepare for your next specialty-care or travel-planning visit", { exact: true }).boundingBox();
    const emergency = await page.getByText("Planned care travel is not an emergency plan", { exact: true }).boundingBox();
    const planning = await page.getByText("A five-step medical travel planning path", { exact: true }).boundingBox();
    const products = await page.getByText("Optional books and practical resources", { exact: true }).boundingBox();
    expect(appointment?.y).toBeLessThan(emergency?.y ?? Number.POSITIVE_INFINITY);
    expect(emergency?.y).toBeLessThan(planning?.y ?? Number.POSITIVE_INFINITY);
    expect(planning?.y).toBeLessThan(products?.y ?? Number.POSITIVE_INFINITY);

    await page.locator("main").screenshot({ path: "/home/ubuntu/webdev-static-assets/medical-tourism-desktop.png" });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator("main").screenshot({ path: "/home/ubuntu/webdev-static-assets/medical-tourism-mobile.png" });

    await page.goto("/directory", { waitUntil: "domcontentloaded" });
    const directoryTravelLink = page.getByRole("link", { name: "Planning care travel? Explore Medical Tourism" });
    await directoryTravelLink.waitFor();
    expect(await directoryTravelLink.getAttribute("href")).toBe("/medical-tourism");

    await page.goto("/parents/newly-diagnosed", { waitUntil: "domcontentloaded" });
    const parentTravelLink = page.getByRole("link", { name: "Medical Tourism & Care Travel" });
    await parentTravelLink.waitFor();
    expect(await parentTravelLink.getAttribute("href")).toBe("/medical-tourism");

    await page.goto("/self-advocates/healthcare", { waitUntil: "domcontentloaded" });
    const healthcareTravelLink = page.getByRole("link", { name: "Explore Medical Tourism & Care Travel" });
    await healthcareTravelLink.waitFor();
    expect(await healthcareTravelLink.getAttribute("href")).toBe("/medical-tourism");
  } finally {
    await browser.close();
  }
}, 60_000);

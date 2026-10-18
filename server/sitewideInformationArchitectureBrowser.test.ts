import { expect, test } from "vitest";
import { chromium } from "playwright-core";

const launchOptions = { executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] };

test("resources, Find Help, Magazine, and Get Involved present concise working journeys", async () => {
  const browser = await chromium.launch(launchOptions);
  const desktop = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1440, height: 900 } });
  const phone = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await desktop.newPage();
  const mobile = await phone.newPage();

  try {
    await page.goto("/resources", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Helpful resources for the questions in front of you." }).waitFor();
    expect(await page.getByRole("button", { name: "Tools" }).getAttribute("aria-pressed")).toBe("false");
    await page.getByRole("button", { name: "Tools" }).click();
    expect(await page.getByRole("button", { name: "Tools" }).getAttribute("aria-pressed")).toBe("true");
    await page.getByRole("heading", { name: "Care Information Sheet" }).waitFor();

    await page.goto("/find-help", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Find support that fits your location and question." }).waitFor();
    expect(await page.getByText("39,000+", { exact: false }).count()).toBe(0);
    await page.getByRole("link", { name: /Find a professional/ }).waitFor();
    await page.getByRole("heading", { name: "Choose your country or region" }).waitFor();

    await page.goto("/magazine", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Stories that lead to practical next steps." }).waitFor();
    expect(await page.getByText("Planned for November 2026", { exact: true }).count()).toBe(0);
    await page.getByRole("link", { name: /Read articles/ }).waitFor();

    await page.goto("/get-involved", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Help make practical support easier to find and use." }).waitFor();
    for (const heading of ["Contribute knowledge", "Partner with us", "Support access", "Volunteer with Ability Village"]) {
      await page.getByRole("heading", { name: heading }).waitFor();
    }

    await mobile.goto("/resources", { waitUntil: "domcontentloaded" });
    await mobile.getByRole("heading", { name: "Helpful resources for the questions in front of you." }).waitFor();
    expect(await mobile.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await mobile.getByRole("textbox", { name: "Search resources" }).fill("housing");
    await mobile.getByRole("heading", { name: "Housing Comparison Planner" }).waitFor();
    expect(await mobile.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  } finally {
    await desktop.close();
    await phone.close();
    await browser.close();
  }
}, 90_000);

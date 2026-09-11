import { chromium } from "playwright-core";
import { expect, test } from "vitest";

test("Community hub crisis guides provide hub-specific plans, anchors, and Medical Tourism safety planning", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1280, height: 720 } });
  const page = await context.newPage();

  try {
    await page.goto("/crisis-support", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "If there is immediate danger, call emergency services now." }).waitFor();
    expect(await page.locator("main > section[role='alert']").count()).toBe(1);
    expect(await page.getByRole("link", { name: "Open guide" }).count()).toBeGreaterThanOrEqual(10);
    expect(await page.getByText("Medical Tourism & Care Travel", { exact: true }).count()).toBeGreaterThan(0);

    await page.goto("/parents/crisis-support", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Parents & Families: Crisis Support & Safety Plan" }).waitFor();
    expect(await page.locator("#crisis-guide").count()).toBe(1);
    expect(await page.locator("#crisis-guide").getAttribute("aria-labelledby")).toBe("urgent-crisis-guide-heading");
    const nextStep = page.getByLabel("My next small step");
    await nextStep.fill("Call the Parent Center after lunch.");
    await page.waitForTimeout(450);
    await page.reload({ waitUntil: "domcontentloaded" });
    expect(await page.getByLabel("My next small step").inputValue()).toBe("Call the Parent Center after lunch.");
    expect(await page.getByRole("link", { name: "Find a Parent Center" }).getAttribute("href")).toBe("https://www.parentcenterhub.org/find-your-center/");
    await page.locator("main").screenshot({ path: "/home/ubuntu/webdev-static-assets/community-crisis-parents-desktop.png" });

    await page.goto("/medical-tourism/crisis-support#travel-disruption", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Medical Tourism & Care Travel: Crisis Support & Safety Plan" }).waitFor();
    expect(await page.locator("#travel-disruption").count()).toBe(1);
    expect(await page.getByText("Medical tourism is not emergency care.", { exact: false }).count()).toBeGreaterThan(0);
    expect(await page.getByRole("link", { name: "CDC Travelers’ Health" }).getAttribute("href")).toBe("https://wwwnc.cdc.gov/travel");
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator("main").screenshot({ path: "/home/ubuntu/webdev-static-assets/community-crisis-medical-tourism-mobile.png" });

    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/womens-health/crisis-support#crisis-guide", { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "If there is immediate danger, call 911 or go to the nearest emergency department." }).waitFor();
    expect(await page.locator("#crisis-guide").evaluate(element => element.getBoundingClientRect().top)).toBeGreaterThanOrEqual(80);
    expect(await page.locator("#crisis-guide").evaluate(element => element.getBoundingClientRect().top)).toBeLessThan(260);

    await page.goto("/housing", { waitUntil: "domcontentloaded" });
    expect(await page.getByRole("link", { name: "Housing Crisis Plan" }).getAttribute("href")).toBe("/housing/crisis-support#crisis-guide");
    await page.goto("/education", { waitUntil: "domcontentloaded" });
    expect(await page.getByRole("link", { name: "School Crisis Plan" }).getAttribute("href")).toBe("/education/crisis-support#crisis-guide");
    await page.goto("/funding", { waitUntil: "domcontentloaded" });
    expect(await page.getByRole("link", { name: "Financial Crisis Plan" }).getAttribute("href")).toBe("/funding/crisis-support#crisis-guide");
    await page.goto("/medical-tourism", { waitUntil: "domcontentloaded" });
    expect(await page.getByRole("link", { name: "Build a care-travel crisis plan" }).getAttribute("href")).toBe("/medical-tourism/crisis-support#crisis-guide");
    await page.goto("/dentistry", { waitUntil: "domcontentloaded" });
    expect(await page.getByRole("link", { name: "Find hub-specific crisis support" }).getAttribute("href")).toBe("/dentistry/crisis-support#crisis-guide");
    await page.goto("/technology", { waitUntil: "domcontentloaded" });
    expect(await page.getByRole("link", { name: "Find hub-specific crisis support" }).getAttribute("href")).toBe("/technology/crisis-support#crisis-guide");

    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Resources", exact: true }).hover();
    const desktopDirectoryLink = page.getByRole("link", { name: "Hub Crisis Support Guides" });
    await desktopDirectoryLink.waitFor();
    expect(await desktopDirectoryLink.getAttribute("href")).toBe("/crisis-support");

    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page.getByText("Browse all topics & hubs", { exact: true }).click();
    const mobileDirectoryLink = page.getByRole("link", { name: "Hub Crisis Support Guides" });
    await mobileDirectoryLink.waitFor();
    expect(await mobileDirectoryLink.getAttribute("href")).toBe("/crisis-support");
    expect(await page.getByRole("link", { name: "Medical Tourism & Care Travel" }).last().getAttribute("href")).toBe("/medical-tourism");

    await page.goto("/parents/crisis-support", { waitUntil: "domcontentloaded" });
    await page.emulateMedia({ media: "print" });
    const printPlan = page.getByText("Parents & Families Family Emergency Plan — Quick Reference", { exact: true });
    expect(await printPlan.count()).toBe(1);
    expect(await printPlan.evaluate(element => getComputedStyle(element.parentElement!).display)).toBe("block");
    expect(await printPlan.evaluate(element => getComputedStyle(element.parentElement!).breakBefore)).toBe("page");
    await page.pdf({ path: "/home/ubuntu/webdev-static-assets/parents-crisis-emergency-plan.pdf", format: "A4", printBackground: true, displayHeaderFooter: false });
    await page.emulateMedia({ media: "screen" });
  } finally {
    await browser.close();
  }
}, 60_000);

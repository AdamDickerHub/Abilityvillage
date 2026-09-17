import { chromium } from "playwright-core";
import { expect, test } from "vitest";

test("healthcare directory retains legacy filter choices and applies them at desktop and phone widths", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const narrowedPath = "/directory?type=healthcare&condition=Autism%20Spectrum%20Disorder%20%28ASD%29";

  try {
    const desktop = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1280, height: 900 } });
    const desktopPage = await desktop.newPage();
    await desktopPage.goto(narrowedPath, { waitUntil: "domcontentloaded" });
    const desktopFilterTrigger = desktopPage.getByRole("button", { name: "Toggle directory filters" });
    await desktopFilterTrigger.waitFor({ timeout: 20_000 });
    await desktopFilterTrigger.scrollIntoViewIfNeeded();
    await desktopFilterTrigger.click();

    const filterPanel = desktopPage.locator("section[aria-labelledby='professional-filter-heading']");
    await filterPanel.getByText("Profession", { exact: true }).waitFor();
    await desktopPage.waitForFunction(() =>
      [...document.querySelectorAll("option")].some((option) => /^Dentist \(\d+\)$/.test(option.textContent ?? "")),
      undefined,
      { timeout: 30_000 },
    );
    expect(await desktopPage.getByRole("option", { name: /^Pediatrician \(\d+\)$/ }).count()).toBeGreaterThan(0);
    expect(await desktopPage.getByRole("option", { name: /^Aetna \(\d+\)$/ }).count()).toBeGreaterThan(0);
    expect(await desktopPage.getByRole("option", { name: /^English \(\d+\)$/ }).count()).toBeGreaterThan(0);
    expect(await desktopPage.getByRole("option", { name: /^Seniors \(\d+\)$/ }).count()).toBeGreaterThan(0);
    expect(await desktopPage.getByRole("option", { name: /Telehealth \/ remote.*\(\d+\)$/ }).count()).toBeGreaterThan(0);
    expect(await desktopPage.getByRole("option", { name: /Accepting new patients.*\(\d+\)$/ }).count()).toBeGreaterThan(0);

    await desktopPage.locator("label", { hasText: /^Profession/ }).locator("select").selectOption("Dentist");
    await desktopPage.getByRole("button", { name: "Profession: Dentist" }).waitFor();
    await desktop.close();

    const mobile = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const mobilePage = await mobile.newPage();
    await mobilePage.goto(narrowedPath, { waitUntil: "domcontentloaded" });
    const mobileFilterTrigger = mobilePage.getByRole("button", { name: "Toggle directory filters" });
    await mobileFilterTrigger.waitFor({ timeout: 20_000 });
    await mobileFilterTrigger.click();
    await mobilePage.getByText("Availability", { exact: true }).waitFor();
    expect(await mobilePage.getByText("Age group", { exact: true }).isVisible()).toBe(true);
    expect(await mobilePage.getByText("Visit type", { exact: true }).isVisible()).toBe(true);
    expect(await mobilePage.locator("#root").evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
    await mobile.close();
  } finally {
    await browser.close();
  }
}, 60_000);

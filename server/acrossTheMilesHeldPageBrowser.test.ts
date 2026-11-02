import { chromium } from "playwright-core";
import { expect, test } from "vitest";

const baseURL = process.env.TEST_BASE_URL || "http://localhost:3000";
const launchOptions = {
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
};

test("Across the Miles remains an accessible, non-collecting public preview on desktop and phone", async () => {
  const browser = await chromium.launch(launchOptions);
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 980 } });
  const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  try {
    const desktopPage = await desktop.newPage();
    await desktopPage.goto(`${baseURL}/magazine/across-the-miles`, { waitUntil: "domcontentloaded" });
    await desktopPage.getByRole("heading", { name: "Across the Miles", exact: true }).waitFor({ timeout: 20_000 });
    await desktopPage.getByRole("img", { name: "Ability Village Veterans & Transitions Hub supporter badge" }).waitFor();
    await desktopPage.getByTestId("across-the-miles-held-submissions").waitFor();
    expect(await desktopPage.getByText("Not accepting submissions yet", { exact: true }).count()).toBe(1);
    expect(await desktopPage.getByText("This area is not open for messages or uploads yet.", { exact: false }).count()).toBe(1);
    expect(await desktopPage.locator("main form, main input, main textarea, main select, main input[type=file]").count()).toBe(0);
    expect(await desktopPage.getByRole("link", { name: "Open crisis and safety resources" }).getAttribute("href")).toBe("/crisis-support");

    const phonePage = await phone.newPage();
    await phonePage.goto(`${baseURL}/magazine/across-the-miles`, { waitUntil: "domcontentloaded" });
    await phonePage.getByRole("heading", { name: "Across the Miles", exact: true }).waitFor({ timeout: 20_000 });
    await phonePage.getByTestId("across-the-miles-held-submissions").scrollIntoViewIfNeeded();
    expect(await phonePage.getByText("No files can be selected or sent from this page today.", { exact: false }).count()).toBe(1);
    expect(await phonePage.locator("main form, main input, main textarea, main select, main input[type=file]").count()).toBe(0);
    expect(await phonePage.locator("#root").evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
  } finally {
    await desktop.close();
    await phone.close();
    await browser.close();
  }
}, 60_000);

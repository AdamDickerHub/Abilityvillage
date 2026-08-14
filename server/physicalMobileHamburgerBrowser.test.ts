import { expect, test } from "vitest";
import { chromium } from "playwright-core";

test("physical-phone hamburger remains visible, opens, closes, and does not render on desktop", async () => {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });

  try {
    const phone = await browser.newContext({
      baseURL: "http://localhost:3000",
      viewport: { width: 390, height: 844 },
      hasTouch: true,
    });
    const phonePage = await phone.newPage();
    await phonePage.goto("/", { waitUntil: "domcontentloaded" });

    const openButton = phonePage.getByRole("button", { name: "Open navigation menu" });
    await openButton.waitFor();
    const initialRect = await openButton.evaluate(element => {
      const rect = element.getBoundingClientRect();
      return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom, viewportWidth: window.innerWidth };
    });
    expect(initialRect.left).toBeGreaterThanOrEqual(0);
    expect(initialRect.right).toBeLessThanOrEqual(initialRect.viewportWidth);
    expect(initialRect.top).toBeGreaterThanOrEqual(0);
    expect(initialRect.bottom).toBeLessThanOrEqual(220);

    await phonePage.evaluate(() => window.scrollTo({ top: 640 }));
    const scrolledRect = await openButton.evaluate(element => {
      const rect = element.getBoundingClientRect();
      return { right: rect.right, viewportWidth: window.innerWidth };
    });
    expect(scrolledRect.right).toBeLessThanOrEqual(scrolledRect.viewportWidth);

    await openButton.click();
    await phonePage.getByRole("dialog", { name: "Mobile navigation" }).waitFor();
    expect(await phonePage.getByRole("button", { name: "Close navigation menu" }).getAttribute("aria-expanded")).toBe("true");
    await phonePage.getByRole("button", { name: "Close navigation menu" }).click();
    await phonePage.waitForFunction(() => !document.querySelector("#mobile-navigation"));
    await phone.close();

    const desktop = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1280, height: 720 } });
    const desktopPage = await desktop.newPage();
    await desktopPage.goto("/", { waitUntil: "domcontentloaded" });
    expect(await desktopPage.getByRole("button", { name: "Open navigation menu" }).count()).toBe(0);
    await desktop.close();
  } finally {
    await browser.close();
  }
}, 60_000);

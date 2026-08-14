import { chromium } from "playwright-core";
import { describe, expect, it } from "vitest";
import { sdk } from "./_core/sdk";

const PHIL_OPEN_ID = "T8GMrLxQSCbYFRL6v7wZRJ";
const ADMIN_OPEN_ID = process.env.OWNER_OPEN_ID;

async function authenticatedPage(openId: string, name: string, viewport = { width: 1280, height: 720 }) {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport });
  const token = await sdk.createSessionToken(openId, { name });
  await context.addCookies([{ name: "app_session_id", value: token, url: "http://localhost:3000", httpOnly: true, sameSite: "Lax" }]);
  return { browser, page: await context.newPage() };
}

describe("CMS Editor Access UI", () => {
  it("shows administrator scope controls and enables a changed scope save action", async () => {
    if (!ADMIN_OPEN_ID) return;
    const { browser, page } = await authenticatedPage(ADMIN_OPEN_ID, "Adam Dicker");
    try {
      await page.goto("/admin/cms", { waitUntil: "domcontentloaded" });
      await page.getByRole("button", { name: "Editor Access" }).click();
      await page.getByRole("heading", { name: "Editor access" }).waitFor();
      const philRow = page.getByRole("heading", { name: "Phil Vetrano" }).locator("xpath=ancestor::section[1]");
      await philRow.getByRole("checkbox", { name: /Affiliate links/i }).click();
      expect(await philRow.getByRole("button", { name: "Save access" }).isDisabled()).toBe(false);
      await page.screenshot({ path: "/home/ubuntu/webdev-static-assets/cms-editor-access-desktop.png", fullPage: true });
      await page.setViewportSize({ width: 390, height: 844 });
      await page.getByRole("heading", { name: "Editor access" }).waitFor();
      await page.screenshot({ path: "/home/ubuntu/webdev-static-assets/cms-editor-access-admin-mobile.png", fullPage: true });
    } finally {
      await browser.close();
    }
  }, 60_000);

  it("shows Phil only his assigned CMS areas and hides administrator or unassigned controls", async () => {
    const { browser, page } = await authenticatedPage(PHIL_OPEN_ID, "Phil Vetrano", { width: 390, height: 844 });
    try {
      await page.goto("/editors", { waitUntil: "domcontentloaded" });
      await page.getByRole("button", { name: "Site Content" }).waitFor();
      const cmsSidebar = page.locator("aside");
      for (const assigned of ["Pages", "Site Content", "Media", "AI Drafts"]) {
        expect(await cmsSidebar.getByRole("button", { name: assigned }).count()).toBe(1);
      }
      for (const withheld of ["Affiliate Links", "Navigation", "SEO & Redirects", "Forms & Leads", "Event Series", "Editor Access"]) {
        expect(await cmsSidebar.getByRole("button", { name: withheld }).count()).toBe(0);
      }
      await page.screenshot({ path: "/home/ubuntu/webdev-static-assets/cms-editor-access-phil-mobile.png", fullPage: true });
    } finally {
      await browser.close();
    }
  }, 60_000);
});

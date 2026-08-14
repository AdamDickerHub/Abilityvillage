import { describe, expect, it } from "vitest";
import { chromium } from "playwright-core";
import { sdk } from "./_core/sdk";

const ADMIN_OPEN_ID = process.env.OWNER_OPEN_ID;

describe("administrator directory coverage dashboard", () => {
  it("shows regional targets, outreach priorities, and the verified-only review workflow", async () => {
    if (!ADMIN_OPEN_ID) return;

    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1280, height: 900 } });
    const token = await sdk.createSessionToken(ADMIN_OPEN_ID, { name: "Adam Dicker" });
    await context.addCookies([{ name: "app_session_id", value: token, url: "http://localhost:3000", httpOnly: true, sameSite: "Lax" }]);
    const page = await context.newPage();

    try {
      await page.goto("/admin/directory-coverage", { waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { name: "Priority Coverage Targets" }).waitFor();
      await page.getByRole("heading", { name: "Verified outreach priorities: FASD and PTSD" }).waitFor();
      await page.getByRole("heading", { name: "Verified outreach queue" }).waitFor();
      await page.getByText("FASD United", { exact: true }).waitFor();
      await page.getByText("National Center for PTSD", { exact: true }).waitFor();
      await page.getByRole("heading", { name: "Regional professional targets" }).waitFor();
      await page.getByRole("heading", { name: "Verified listing classification review" }).waitFor();
      await page.getByText("Target: 10/region", { exact: true }).first().waitFor();
      expect(await page.getByText("Target: 10/region", { exact: true }).count()).toBeGreaterThan(0);
      await page.getByRole("button", { name: "Down Syndrome" }).click();
      await page.getByRole("button", { name: "Cerebral Palsy" }).click();
    } finally {
      await browser.close();
    }
  }, 60_000);
});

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
      await page.getByRole("heading", { name: "120-condition directory monitor" }).waitFor();
      const monitorButton = page.getByRole("button", { name: "Run read-only monitor now" });
      expect(await monitorButton.count()).toBe(1);
      await page.getByText("it never edits a listing, public content, or outreach record.", { exact: false }).waitFor();
      await monitorButton.click();
      await page.getByText(/condition workflow contracts passed/, { exact: false }).waitFor({ timeout: 45_000 });
      await page.getByRole("heading", { name: "Verified outreach priorities: FASD and PTSD" }).waitFor();
      await page.getByText("This is a manual preparation workspace for you.", { exact: false }).waitFor();
      await page.getByRole("heading", { name: "Verified outreach queue" }).waitFor();
      await page.getByText("FASD United", { exact: true }).waitFor();
      await page.getByText("National Center for PTSD", { exact: true }).waitFor();
      expect(await page.getByRole("button", { name: "Copy preparation notes" }).count()).toBeGreaterThan(0);
      expect(await page.getByRole("button", { name: /send/i }).count()).toBe(0);
      await page.getByRole("heading", { name: "Prioritize verified FASD & PTSD outreach" }).waitFor();
      await page.getByLabel("Filter outreach condition").selectOption("ptsd");
      await page.getByLabel("Filter verified coverage status").selectOption("zero-verified");
      await page.getByLabel("Sort outreach priorities").selectOption("region-asc");
      await page.waitForFunction(() => Array.from(document.querySelectorAll("[data-testid='priority-outreach-table'] tbody tr"))
        .every(row => row.textContent?.includes("PTSD") && row.textContent?.includes("0/10")));
      const priorityTable = page.getByTestId("priority-outreach-table");
      const priorityRows = await priorityTable.locator("tbody tr").allInnerTexts();
      const regions = await priorityTable.locator("tbody tr td:nth-child(2)").allInnerTexts();
      expect(priorityRows.length).toBeGreaterThan(0);
      expect(priorityRows.every(row => row.includes("PTSD") && row.includes("0/10"))).toBe(true);
      expect(regions).toEqual([...regions].sort((left, right) => left.localeCompare(right)));
      expect(await page.getByTestId("priority-outreach-summary").innerText()).toContain("Zero-verified coverage: PTSD:");
      await page.setViewportSize({ width: 390, height: 844 });
      await page.getByTestId("priority-outreach-summary").scrollIntoViewIfNeeded();
      const mobileSummary = await page.getByTestId("priority-outreach-summary").innerText();
      expect(mobileSummary).toContain("PTSD:");
      expect(mobileSummary).toContain("+7 more");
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

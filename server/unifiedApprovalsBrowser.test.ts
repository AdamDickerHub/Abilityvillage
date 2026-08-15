import { expect, test } from "vitest";
import { chromium } from "playwright-core";

test("unified approval inbox exposes guarded review stages without automatic publication", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  try {
    await page.goto("/admin/approvals", { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => document.body.innerText.includes("Unified Approval Inbox") || document.body.innerText.includes("Administrator access required"), undefined, { timeout: 20_000 });
    const blocked = await page.getByRole("heading", { name: "Administrator access required", exact: true }).count();
    const inbox = await page.getByRole("heading", { name: "Unified Approval Inbox", exact: true }).count();
    expect(blocked + inbox).toBeGreaterThan(0);

    if (inbox) {
      expect(await page.getByText(/private editable draft only|candidate approval creates a private editable draft/i).count()).toBeGreaterThan(0);
      expect(await page.getByRole("heading", { name: "Candidate review queue", exact: true }).count()).toBeGreaterThan(0);
      expect(await page.getByRole("heading", { name: "Editable listing drafts", exact: true }).count()).toBeGreaterThan(0);
      expect(await page.getByLabel("Candidate source").count()).toBeGreaterThan(0);
      expect(await page.getByText(/nothing here contacts a source automatically/i).count()).toBeGreaterThan(0);
    } else {
      expect(await page.getByText(/pending submissions and unpublished drafts/i).count()).toBeGreaterThan(0);
    }

    await page.goto("/admin", { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => document.body.innerText.includes("Open Unified Approval Inbox") || document.body.innerText.includes("Admin Access Required"), undefined, { timeout: 20_000 });
    const dashboardLink = await page.getByRole("link", { name: "Open Unified Approval Inbox", exact: true }).count();
    const dashboardBlocked = await page.getByText("Admin Access Required", { exact: true }).count();
    expect(dashboardLink + dashboardBlocked).toBeGreaterThan(0);
  } finally {
    await browser.close();
  }
}, 90_000);

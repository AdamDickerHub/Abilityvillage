import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { chromium } from "playwright-core";
import { and, eq } from "drizzle-orm";
import { sdk } from "./_core/sdk";
import { getDb } from "./db";
import { speechPersons, speechShareLinks, users } from "../drizzle/schema";

const PHIL_OPEN_ID = "T8GMrLxQSCbYFRL6v7wZRJ";
const RUN_ID = `review-access-${Date.now()}`;
let personId = 0;
let linkId = 0;

async function waitForExpiryReminder(page: import("playwright-core").Page) {
  const reminder = page.getByText("Review access: 1 share link expires within 3 days", { exact: true });
  for (let attempt = 0; attempt < 4; attempt += 1) {
    if (await reminder.isVisible().catch(() => false)) return;
    await page.waitForTimeout(750);
    await page.reload({ waitUntil: "domcontentloaded" });
  }
  await reminder.waitFor({ timeout: 5_000 });
}

beforeAll(async () => {
  const db = await getDb();
  if (!db) throw new Error("Database connection is required for authenticated Review Access browser coverage.");
  const [user] = await db.select({ id: users.id }).from(users).where(eq(users.openId, PHIL_OPEN_ID)).limit(1);
  if (!user) throw new Error("Expected authenticated browser test user was not found.");
  const [personResult] = await db.insert(speechPersons).values({
    userId: user.id,
    name: `Review Access Test ${RUN_ID}`,
    pronouns: "they/them",
    primaryCondition: "Test profile",
    communicationMethods: "[]",
    aacDevices: "[]",
  });
  personId = Number((personResult as { insertId: number }).insertId);
  const expiresAt = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000);
  const [linkResult] = await db.insert(speechShareLinks).values({
    personId,
    createdBy: user.id,
    token: `test-${RUN_ID}`,
    label: "Review Access Test Link",
    accessLevel: "view_only",
    expiresAt,
  });
  linkId = Number((linkResult as { insertId: number }).insertId);
});

afterAll(async () => {
  const db = await getDb();
  if (!db) return;
  if (linkId) await db.delete(speechShareLinks).where(eq(speechShareLinks.id, linkId));
  if (personId) await db.delete(speechPersons).where(and(eq(speechPersons.id, personId), eq(speechPersons.name, `Review Access Test ${RUN_ID}`)));
});

describe("caregiver share-link Review Access reminder", () => {
  it("shows a near-expiry banner, reaches management controls, and exposes renew or revoke actions on desktop and phone", async () => {
    const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
    const token = await sdk.createSessionToken(PHIL_OPEN_ID, { name: "Phil Vetrano" });
    try {
      const desktopContext = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1280, height: 720 } });
      await desktopContext.addCookies([{ name: "app_session_id", value: token, url: "http://localhost:3000", httpOnly: true, sameSite: "Lax" }]);
      const desktopPage = await desktopContext.newPage();
      await desktopPage.goto(`/tools/speech-progress-tracker/person/${personId}`, { waitUntil: "domcontentloaded" });
      await waitForExpiryReminder(desktopPage);
      await desktopPage.screenshot({ path: "/home/ubuntu/webdev-static-assets/share-link-review-access-desktop.png", fullPage: true });
      await desktopPage.getByRole("link", { name: "Review access" }).click();
      await desktopPage.locator("#share-access-management").waitFor();
      await desktopPage.getByText("Review access before this link expires", { exact: true }).click();
      await desktopPage.getByRole("button", { name: "Renew for 30 days" }).waitFor();
      await desktopPage.getByRole("button", { name: "Revoke access" }).waitFor();
      await desktopContext.close();

      const mobileContext = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 }, isMobile: true });
      await mobileContext.addCookies([{ name: "app_session_id", value: token, url: "http://localhost:3000", httpOnly: true, sameSite: "Lax" }]);
      const mobilePage = await mobileContext.newPage();
      await mobilePage.goto(`/tools/speech-progress-tracker/person/${personId}`, { waitUntil: "domcontentloaded" });
      await waitForExpiryReminder(mobilePage);
      await mobilePage.screenshot({ path: "/home/ubuntu/webdev-static-assets/share-link-review-access-mobile.png", fullPage: true });
      await mobilePage.getByRole("link", { name: "Review access" }).click();
      await mobilePage.getByText("Review access before this link expires", { exact: true }).click();
      await mobilePage.getByRole("button", { name: "Renew for 30 days" }).waitFor();
      expect(await mobilePage.getByRole("button", { name: "Revoke access" }).count()).toBe(1);
      await mobileContext.close();
    } finally {
      await browser.close();
    }
  }, 90_000);
});

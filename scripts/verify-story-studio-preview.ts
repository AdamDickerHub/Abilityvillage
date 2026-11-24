import "dotenv/config";
import { chromium } from "playwright-core";
import fs from "node:fs/promises";
import { eq } from "drizzle-orm";
import { strict as assert } from "node:assert";
import { getDb } from "../server/db";
import { storyStudioSubmissions } from "../drizzle/schema";
import { ENV } from "../server/_core/env";
import { decryptStoryMedia, hashWithdrawalCode } from "../server/storyStudioSecurity";
import { storageGetSignedUrl } from "../server/storage";

// Real persistence acceptance is deliberately restricted to the local preview.
// The only rows read are UUIDs returned from our own three harmless submissions.
const baseURL = "http://localhost:3000";
const directory = "/home/ubuntu/reports/story-studio";
const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", args: ["--no-sandbox", "--disable-dev-shm-usage"], headless: true });
const db = await getDb(); assert(db, "Database unavailable");
const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await context.newPage();
const receipts: { id: string; withdrawalCode: string; format: string }[] = [];
const results: { format: string; persistedPrivate: boolean; ciphertextVerified: boolean; withdrawn: boolean }[] = [];
const withdraw = async (receipt: typeof receipts[number]) => {
  const response = await context.request.post(`${baseURL}/api/trpc/storyStudio.withdraw?batch=1`, { data: { 0: { json: { id: receipt.id, withdrawalCode: receipt.withdrawalCode } } }, headers: { "Content-Type": "application/json" } });
  assert.equal(response.status(), 200, "QA cleanup withdrawal failed");
  const [row] = await db.select().from(storyStudioSubmissions).where(eq(storyStudioSubmissions.id, receipt.id));
  assert.equal(row.status, "withdrawn");
  for (const key of ["content", "contactEmail", "displayName", "mediaKey", "wrappedMediaKey", "mediaMime", "adminNotes"] as const) assert.equal(row[key], null);
  assert.equal(row.title, ""); assert.notEqual(row.withdrawalHash, hashWithdrawalCode(receipt.withdrawalCode));
};
try {
  for (const format of ["text", "audio", "video"] as const) {
    await page.goto(`${baseURL}/share-your-story`, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "How would you like to share?" }).waitFor({ timeout: 45000 });
    await page.getByRole("button", { name: format === "text" ? "Write your story" : format === "audio" ? "Tell it in audio" : "Tell it on video" }).click();
    await page.getByLabel("Story title").fill(`QA acceptance only — ${format} — not a real contributor`);
    let expected: Buffer | undefined;
    if (format === "text") await page.getByLabel("Your story (50–12,000 characters)").fill("QA acceptance sample only. This is not a personal story, a real contributor or real advice. The sample verifies private persistence and withdrawal.");
    else {
      await page.getByRole("button", { name: format === "audio" ? "Tell it in audio" : "Tell it on video" }).click();
      const path = `${directory}/${format === "audio" ? "qa-silence.wav" : "qa-blank.mp4"}`;
      expected = await fs.readFile(path);
      await page.getByLabel(`Upload ${format}`, { exact: true }).setInputFiles(path);
      await page.locator(format === "audio" ? "audio[controls]" : "video[controls]").waitFor();
    }
    await page.getByLabel("Which area fits your story?").selectOption(format === "video" ? "/new-roots" : "/history");
    await page.getByRole("button", { name: "Review my story" }).click();
    await page.getByLabel("How would you like to be identified?").selectOption("anonymous");
    await page.getByLabel("Contact email").fill(`qa-story-studio-${format}@invalid.example`);
    for (const text of ["I am 18 or older.", "This is my own experience", "I have reviewed", "I allow authorized"]) await page.getByLabel(text, { exact: false }).check();
    await page.getByRole("button", { name: "Send for private review" }).click();
    await page.getByRole("heading", { name: "Thank you for sharing your story." }).waitFor({ timeout: 60000 });
    const values = await page.locator("dl dd").allTextContents();
    assert.equal(values.length, 2, "Actual receipt missing");
    const receipt = { id: values[0].trim(), withdrawalCode: values[1].trim(), format }; receipts.push(receipt);
    assert.equal(await page.evaluate(() => scrollY), 0);
    const [row] = await db.select().from(storyStudioSubmissions).where(eq(storyStudioSubmissions.id, receipt.id));
    assert.equal(row.status, "received"); assert.equal(row.format, format); assert.equal(row.displayName, "Anonymous");
    assert.equal(row.consideration, false); assert.equal(row.reviewConsent, true); assert.equal(row.ownStoryConfirmed, true);
    assert.equal(row.withdrawalHash, hashWithdrawalCode(receipt.withdrawalCode)); assert.equal(row.consentVersion, "story-studio-2026-11-24");
    let ciphertextVerified = format === "text";
    if (expected) {
      assert(row.mediaKey && row.wrappedMediaKey);
      const signed = await storageGetSignedUrl(row.mediaKey);
      const response = await fetch(signed); assert(response.ok, "Ciphertext download failed");
      const encrypted = Buffer.from(await response.arrayBuffer()); assert.equal(encrypted.length, expected.length + 29);
      assert(!encrypted.equals(expected), "Storage must not contain plaintext");
      const decoded = decryptStoryMedia(encrypted, row.wrappedMediaKey, receipt.id, ENV.cookieSecret);
      assert(decoded.equals(expected), "Encrypted roundtrip failed"); decoded.fill(0); expected.fill(0); ciphertextVerified = true;
    }
    // Exercise the actual user withdrawal form for the first story, then the same
    // endpoint for media cleanup. No SQL tool inserts or deletes synthetic data.
    if (format === "text") {
      await page.goto(`${baseURL}/share-your-story/withdraw`, { waitUntil: "domcontentloaded" });
      await page.getByLabel("Submission ID").fill(receipt.id); await page.getByLabel("Private withdrawal code").fill(receipt.withdrawalCode);
      page.once("dialog", dialog => dialog.accept());
      await page.getByRole("button", { name: "Withdraw submission" }).click();
      await page.getByRole("heading", { name: "Request processed" }).waitFor();
    }
    await withdraw(receipt);
    results.push({ format, persistedPrivate: true, ciphertextVerified, withdrawn: true });
    console.log(`QA ${format}: private persistence${format === "text" ? "" : ", encrypted managed-storage roundtrip"}, receipt and withdrawal passed; no content or keys logged.`);
  }
  const denial = await context.request.get(`${baseURL}/api/trpc/storyStudio.adminList?batch=1&input=${encodeURIComponent(JSON.stringify({ 0: { json: null } }))}`);
  assert.equal(denial.status(), 403);
  await fs.writeFile(`${directory}/actual-persistence-results.json`, JSON.stringify({ previewOnly: true, syntheticRecordsOnly: true, realRolesUnchanged: true, results, anonymousAdminDenied: true }, null, 2) + "\n");
} finally {
  for (const receipt of receipts) await withdraw(receipt);
  await browser.close();
  await (db as any).$client?.end?.();
}

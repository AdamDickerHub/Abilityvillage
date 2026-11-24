import { chromium, type BrowserContext, type Page } from "playwright-core";
import { expect, test } from "vitest";
import fs from "node:fs";

const baseURL = process.env.STORY_STUDIO_TEST_BASE || "http://localhost:3000";
const launch = { executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage", "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"] };
const text = "QA demonstration only. This is not a personal story or a real contributor. It checks that an accessible review step keeps a sample draft private.";
const receipt = { id: "a44340ae-2eaa-41c6-83c7-12c45abe556a", withdrawalCode: "q".repeat(43) };
const screenshotRoot = "/home/ubuntu/reports/story-studio";
const screenshotOutput = baseURL === "https://abilityvillage.com" ? `${screenshotRoot}/production` : screenshotRoot;
fs.mkdirSync(screenshotOutput, { recursive: true });
async function open(page: Page) {
  await page.goto(`${baseURL}/share-your-story`, { waitUntil: "domcontentloaded" });
  await page.getByRole("heading", { name: "How would you like to share?" }).waitFor({ timeout: 45_000 });
  expect(await page.getByRole("button", { name: "Tell it on video" }).getAttribute("aria-pressed")).toBe("true");
  await page.getByText("Your camera is off.", { exact: true }).waitFor();
  expect(await page.getByRole("button", { name: "Enable camera & microphone", exact: true }).isVisible()).toBe(true);
}
async function fillText(page: Page) {
  await page.getByRole("button", { name: "Write your story" }).click();
  await page.getByLabel("Story title").fill("QA sample — not a real contributor");
  await page.getByLabel("Your story (50–12,000 characters)").fill(text);
  await page.getByRole("button", { name: "Review my story" }).click();
  await page.getByRole("heading", { name: "Review your story & your choices" }).waitFor();
}
async function permissions(page: Page) {
  await page.getByLabel("How would you like to be identified?").selectOption("anonymous");
  await page.getByLabel("Contact email").fill("qa-story-studio@invalid.example");
  for (const label of ["I am 18 or older.", "This is my own experience", "I have reviewed", "I allow authorized"]) await page.getByLabel(label, { exact: false }).check();
}
async function noOverflow(page: Page) { expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true); }
async function mockSubmission(context: BrowserContext, fail = false) {
  const payloads: string[] = [];
  await context.route(/storyStudio\.submit/, async route => {
    payloads.push(route.request().postData() || "");
    if (fail) { await route.abort("failed"); return; }
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify([{ result: { data: { json: { success: true, receipt } } } }]) });
  });
  return payloads;
}
for (const width of [1280, 390]) {
  test(`story studio ${width}px: write, local review, permission choices, private receipt and top redirect (mocked submission)`, async () => {
    const browser = await chromium.launch(launch);
    const context = await browser.newContext({ viewport: { width, height: 900 }, acceptDownloads: true });
    const page = await context.newPage(); const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    const payloads = await mockSubmission(context);
    try {
      await open(page); await noOverflow(page);
      expect(await page.getByLabel('Which area fits your story?').locator('option').count()).toBe(31);
      const img = page.locator(`img[alt*="Ollie the Otter"]`).first();
      await img.evaluate(async node => { await (node as HTMLImageElement).decode(); });
      await page.screenshot({ path: `${screenshotOutput}/studio-${width}.png`, fullPage: true });
      await page.getByRole("button", { name: "Write your story" }).click();
      await page.getByLabel("Story title").focus(); await page.keyboard.type("QA sample — not a real contributor");
      await page.keyboard.press("Tab"); expect(await page.getByLabel("Your story (50–12,000 characters)").evaluate(node => node === document.activeElement)).toBe(true);
      await page.getByLabel("Your story (50–12,000 characters)").fill(text);
      expect(payloads.length).toBe(0);
      await page.getByRole("button", { name: "Review my story" }).click();
      expect(await page.getByLabel("Optional: contact me about featuring my story.").isChecked()).toBe(false);
      await permissions(page); await noOverflow(page);
      await page.getByRole("button", { name: "Back to edit / retake" }).click();
      expect(await page.getByLabel("Your story (50–12,000 characters)").inputValue()).toBe(text);
      await page.getByRole("button", { name: "Review my story" }).click();
      await page.getByLabel("I have reviewed", { exact: false }).check();
      await page.getByRole("button", { name: "Send for private review" }).click();
      await page.getByRole("heading", { name: "Thank you for sharing your story." }).waitFor();
      expect(payloads.length).toBe(1); expect(payloads[0]).toContain('"consideration":false');
      expect(payloads[0]).toContain('"displayName":"Anonymous"');
      expect(await page.evaluate(() => scrollY)).toBe(0); await noOverflow(page);
      const downloadWait = page.waitForEvent("download"); await page.getByRole("button", { name: "Save receipt" }).click();
      const download = await downloadWait; expect(download.suggestedFilename()).toBe("ability-village-story-receipt.txt");
      const receiptFile = await download.path(); expect(fs.readFileSync(receiptFile!, "utf8")).toContain(receipt.withdrawalCode);
      expect(await page.evaluate(value => JSON.stringify(localStorage).includes(value) || JSON.stringify(sessionStorage).includes(value), text)).toBe(false);
      expect(errors).toEqual([]);
    } finally { await browser.close(); }
  }, 90_000);
}
test("story studio: failed sending preserves draft and does not fabricate a receipt", async () => {
  const browser = await chromium.launch(launch); const context = await browser.newContext(); const page = await context.newPage();
  await mockSubmission(context, true);
  try {
    await open(page); await fillText(page); await permissions(page);
    await page.getByRole("button", { name: "Send for private review" }).click();
    await page.getByRole("alert").filter({ hasText: "Your story could not be sent" }).waitFor();
    expect(await page.getByRole("heading", { name: "Thank you for sharing your story." }).count()).toBe(0);
    await page.getByRole("button", { name: "Back to edit / retake" }).click();
    expect(await page.getByLabel("Your story (50–12,000 characters)").inputValue()).toBe(text);
  } finally { await browser.close(); }
}, 90_000);

test("story studio: audio and video local uploads are reviewable and can be discarded without a request", async () => {
  const browser = await chromium.launch(launch); const context = await browser.newContext({ viewport: { width: 390, height: 844 } }); const page = await context.newPage();
  const payloads = await mockSubmission(context);
  try {
    await open(page);
    for (const [format, filename] of [["audio", "qa-silence.wav"], ["video", "qa-blank.mp4"]]) {
      await page.getByRole("button", { name: format === "audio" ? "Tell it in audio" : "Tell it on video" }).click();
      await page.getByLabel(`Upload ${format}`, { exact: true }).setInputFiles(`${screenshotRoot}/${filename}`);
      const player = page.locator(`${format === "audio" ? "audio" : "video"}[controls]`);
      await player.waitFor(); expect(await player.getAttribute("src")).toMatch(/^blob:/);
      await player.evaluate(node => new Promise<void>((resolve, reject) => {
        const media = node as HTMLMediaElement; if (media.readyState >= 1) resolve();
        else { media.onloadedmetadata = () => resolve(); media.onerror = () => reject(new Error("Local fixture cannot play")); }
      }));
      await noOverflow(page);
      await page.getByRole("button", { name: "Discard recording / retake" }).click();
      expect(await page.locator("audio[controls],video[controls]").count()).toBe(0);
    }
    expect(payloads.length).toBe(0);
  } finally { await browser.close(); }
}, 90_000);

test("story studio: fake-device recording starts only on click and stops all tracks before review", async () => {
  const browser = await chromium.launch(launch); const context = await browser.newContext({ permissions: ["microphone", "camera"] }); const page = await context.newPage();
  await page.addInitScript(() => {
    const original = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
    (window as any).qaStreams = [];
    navigator.mediaDevices.getUserMedia = async constraints => { const stream = await original(constraints); (window as any).qaStreams.push(stream); return stream; };
  });
  try {
    await open(page); expect(await page.evaluate(() => (window as any).qaStreams.length)).toBe(0);
    for (const format of ["audio", "video"] as const) {
      await page.getByRole("button", { name: format === "audio" ? "Tell it in audio" : "Tell it on video" }).click();
      await page.getByRole("button", { name: format === "audio" ? "Enable microphone" : "Enable camera & microphone", exact: true }).click();
      await page.getByRole("button", { name: "Start recording", exact: true }).click();
      await page.waitForTimeout(1300);
      await page.getByRole("button", { name: "Stop recording", exact: true }).click();
      await page.locator(`${format}[controls]`).waitFor();
      expect(await page.evaluate(() => (window as any).qaStreams.flatMap((stream: MediaStream) => stream.getTracks()).every((track: MediaStreamTrack) => track.readyState === "ended"))).toBe(true);
      await page.getByRole("button", { name: "Discard recording / retake" }).click();
    }
  } finally { await browser.close(); }
}, 90_000);

test("story studio: device refusal has an accessible upload and writing fallback", async () => {
  const browser = await chromium.launch(launch); const page = await browser.newPage();
  await page.addInitScript(() => { navigator.mediaDevices.getUserMedia = async () => { throw new DOMException("denied", "NotAllowedError"); }; });
  try { await open(page); await page.getByRole("button", { name: "Tell it in audio" }).click(); await page.getByRole("button", { name: "Enable microphone", exact: true }).click(); await page.getByRole("alert").filter({ hasText: "Device access is unavailable" }).waitFor(); await page.getByRole("button", { name: "Write your story" }).click(); await page.getByLabel("Your story (50–12,000 characters)").waitFor(); } finally { await browser.close(); }
}, 90_000);

test("story studio: unauthenticated administration is gated, withdrawal has noindex and no secret URL", async () => {
  const browser = await chromium.launch(launch); const context = await browser.newContext({ viewport: { width: 390, height: 844 } }); const page = await context.newPage();
  try {
    await page.goto(`${baseURL}/admin/story-studio`, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Sign in to continue" }).waitFor();
    expect(await page.locator('meta[name="robots"]').getAttribute("content")).toBe("noindex, nofollow");
    const response = await context.request.get(`${baseURL}/api/trpc/storyStudio.adminList?batch=1&input=${encodeURIComponent(JSON.stringify({0:{json:null}}))}`);
    expect(response.status()).toBe(403);
    await page.goto(`${baseURL}/share-your-story/withdraw`, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Withdraw your private submission" }).waitFor();
    expect(await page.locator('meta[name="robots"]').getAttribute("content")).toBe("noindex, nofollow"); await noOverflow(page);
    expect(page.url()).not.toMatch(/code|token|\?/);
  } finally { await browser.close(); }
}, 90_000);

test.skipIf(baseURL !== "http://localhost:3000")("story studio: admin interface supports explicit media opening and private decisions (preview-only mocked admin fixtures)", async () => {
  if (baseURL !== "http://localhost:3000") return; // Never impersonate an administrator against production.
  const browser = await chromium.launch(launch); const context = await browser.newContext(); const page = await context.newPage();
  const row = { id: receipt.id, title: "QA fixture only — not a real submission", content: text, format: "audio", displayName: "Anonymous", identityPreference: "anonymous", contactEmail: "qa-fixture@invalid.example", topic: "general", consideration: false, consentVersion: "story-studio-2026-11-24", adultConfirmed: true, reviewConsent: true, ownStoryConfirmed: true, reviewedStory: true, mediaMime: "audio/wav", mediaBytes: 32044, hasMedia: true, status: "received", adminNotes: null, reviewedByUserId: null, createdAtMs: Date.now(), updatedAtMs: Date.now(), reviewedAtMs: null };
  const mediaRequests: string[] = []; const reviews: string[] = [];
  const fulfill = (route: any, json: unknown) => route.fulfill({ contentType: "application/json", body: JSON.stringify([{ result: { data: { json } } }]) });
  await context.route(/\/api\/trpc\//, async route => {
    const names = new URL(route.request().url()).pathname.split("/api/trpc/")[1].split(",");
    const mocked = ["auth.me", "storyStudio.adminList", "storyStudio.getMedia", "storyStudio.review"];
    if (!names.some(name => mocked.includes(name))) { await route.continue(); return; }
    let existing: any[] = [];
    if (route.request().method() === "GET") {
      const response = await route.fetch(); existing = await response.json();
    }
    const data = names.map((name, index) => {
      let json: unknown;
      if (name === "auth.me") json = { id: 999999, openId: "qa-fixture-only", role: "admin", name: "QA fixture", email: "qa-fixture@invalid.example" };
      else if (name === "storyStudio.adminList") json = [row];
      else if (name === "storyStudio.getMedia") { mediaRequests.push(route.request().postData() || ""); json = { mime: "audio/wav", base64: fs.readFileSync(`${screenshotRoot}/qa-silence.wav`).toString("base64") }; }
      else if (name === "storyStudio.review") { reviews.push(route.request().postData() || ""); row.status = "needs_follow_up"; json = { success: true, status: row.status }; }
      else return existing[index];
      return { result: { data: { json } } };
    });
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(data) });
  });
  try {
    await page.goto(`${baseURL}/admin/story-studio`, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(2000);
    await page.getByRole("button", { name: /QA fixture only/ }).click();
    expect(mediaRequests).toEqual([]);
    expect(await page.getByLabel("Review decision").locator('option[value="ready_for_contact"]').evaluate(node => (node as HTMLOptionElement).disabled)).toBe(true);
    await page.getByRole("button", { name: "Open encrypted recording for review" }).click();
    await page.getByLabel("Private review audio").waitFor(); expect(mediaRequests.length).toBe(1);
    await page.getByRole("button", { name: "Close recording" }).click();
    expect(await page.locator('audio[controls]').count()).toBe(0);
    await page.getByLabel("Private review note").fill("QA fixture: clarification is required before any further consideration.");
    await page.getByRole("button", { name: "Save private review" }).click();
    await page.getByRole("status").filter({ hasText: "Review saved. The story is still private." }).waitFor();
    expect(reviews.length).toBe(1); expect(reviews[0]).toContain('"status":"needs_follow_up"');
    expect(await page.getByRole("button", { name: /Publish|Approve & publish/ }).count()).toBe(0);
  } finally { await browser.close(); }
}, 90_000);

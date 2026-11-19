import { chromium, type Browser, type Page } from "playwright-core";
import { beforeAll, afterAll, describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { SELF_ADVOCACY_CHAPTERS as chapters, SELF_ADVOCACY_PRACTICAL_TOOLS as tools, SELF_ADVOCACY_LEARNING_ROOT as root, getSelfAdvocacyLearningMetadata, selfAdvocacyChapterHref } from "../shared/selfAdvocacyLearning";

import { SELF_ADVOCACY_LANDING_TITLE, getSelfAdvocacyChapterCopy } from "../shared/selfAdvocacyHubCopy";

const base = process.env.TEST_BASE_URL || "http://localhost:3000";
const live = process.env.LIVE_SELF_ADVOCACY === "1";
const output = "/home/ubuntu/reports/neurodivergence-direction-2026-11-19";
let browser: Browser;
beforeAll(async () => { await mkdir(output, { recursive: true }); browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] }); }, 30000);
afterAll(async () => { await browser?.close(); }, 30000);

async function journey(alias: boolean, width: number, run: (page: Page, leaks: string[]) => Promise<void>, blockedCopy = false) {
  const context = await browser.newContext({ viewport: { width, height: width < 600 ? 844 : 900 }, reducedMotion: "reduce", serviceWorkers: "block", acceptDownloads: true });
  const upstream = new URL(base);
  const origin = alias ? "https://neurodiversity.abilityvillage.com" : upstream.origin;
  const leaks: string[] = [];
  let closing = false;
  await context.route("**/*", async route => {
    const request = route.request(), url = new URL(request.url());
    if ((request.postData() || "").includes("WORKSHEET_TEST_ONLY") || url.href.includes("WORKSHEET_TEST_ONLY")) leaks.push(url.pathname);
    if (url.pathname.startsWith("/__manus__/") || /(?:google-analytics|googletagmanager|doubleclick|umami|collect)/.test(url.href) || url.pathname.includes("pageInterest.record") || (url.pathname.startsWith("/api/") && !["GET", "HEAD"].includes(request.method()))) return route.abort();
    if (alias && !live && url.hostname === "neurodiversity.abilityvillage.com") {
      try {
        const target = new URL(url.pathname + url.search, upstream);
        const headers = { ...request.headers(), host: upstream.host, ...(request.isNavigationRequest() ? { "x-original-host": url.hostname, "x-forwarded-host": url.hostname } : {}) };
        const response = await route.fetch({ url: target.href, headers, timeout: 60000 });
        return await route.fulfill({ response });
      } catch (error) { if (!closing) throw error; return; }
    }
    return route.continue();
  });
  await context.addInitScript(({ blocked }) => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async (text: string) => { if (blocked) throw new Error("Test clipboard blocked"); (window as any).__worksheetCopied = text; } } });
    window.print = () => { (window as any).__worksheetPrinted = true; };
  }, { blocked: blockedCopy });
  const page = await context.newPage();
  (page as any).__origin = origin;
  try { await run(page, leaks); } finally { closing = true; await page.close(); await context.close(); }
}
async function go(page: Page, path: string) {
  const response = await page.goto((page as any).__origin + path, { waitUntil: "commit", timeout: 60000 });
  await page.locator("h1").first().waitFor({ timeout: 60000 });
  return response;
}
async function noOverflow(page: Page) { expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true); }

describe("Original adult-led self-advocacy learning", () => {
  for (const alias of [false, true]) for (const width of [1280, 390]) it(`${alias ? "alias" : "main"} ${width}px: all topics, practical tools, current exports and memory privacy`, async () => {
    await journey(alias, width, async (page, leaks) => {
      await go(page, alias ? "/" : "/self-advocates");
      await page.getByTestId("self-advocacy-learning-entry").waitFor();
      expect(await page.locator("h1").textContent()).toBe(SELF_ADVOCACY_LANDING_TITLE);
      const startingLink = page.getByTestId("self-advocacy-learning-entry").locator('a[href="/self-advocates/learning"]').first();
      await startingLink.click();
      await page.getByTestId("learning-overview").waitFor({ timeout: 60000 });
      expect(new URL(page.url()).hostname).toBe(new URL((page as any).__origin).hostname);
      expect(await page.getByTestId("chapter-card").count()).toBe(12);
      expect(await page.getByTestId("practical-tool").count()).toBe(5);
      expect(await page.locator("h1").count()).toBe(1);
      await noOverflow(page);
      await page.screenshot({ path: `${output}/${live ? "production" : "preview"}-${alias ? "alias" : "main"}-${width}-overview.png` });
      for (const chapter of chapters) {
        const path = selfAdvocacyChapterHref(chapter.id);
        const response = await go(page, path);
        expect(response?.status()).toBe(200);
        await page.getByTestId("learning-chapter").waitFor();
        expect(await page.locator("h1").textContent()).toBe(getSelfAdvocacyChapterCopy(chapter.id)?.label);
        expect(await page.locator("h1").count()).toBe(1);
        expect(await page.title()).toBe(getSelfAdvocacyLearningMetadata(path)?.title);
        expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toBe(`https://abilityvillage.com${path}`);
        expect(await page.getByTestId("self-advocacy-worksheet").count()).toBe(chapter.number === 3 ? 2 : 1);
        expect(await page.getByTestId("worksheet-input-0").first().inputValue()).toBe("");
        await noOverflow(page);
      }
      const first = chapters[0];
      await go(page, selfAdvocacyChapterHref(first.id));
      const worksheet = page.getByTestId("self-advocacy-worksheet");
      const field = worksheet.getByTestId("worksheet-input-0");
      await field.fill("WORKSHEET_TEST_ONLY old entry");
      await field.fill("WORKSHEET_TEST_ONLY current edit");
      const copy = worksheet.getByRole("button", { name: "Copy worksheet", exact: true });
      await copy.focus(); await page.keyboard.press("Enter");
      await page.waitForFunction(() => (window as any).__worksheetCopied?.includes("current edit"));
      expect(await page.evaluate(() => (window as any).__worksheetCopied.includes("old entry"))).toBe(false);
      expect(await page.evaluate(() => [...Object.values(localStorage), ...Object.values(sessionStorage)].some(v => v.includes("WORKSHEET_TEST_ONLY")))).toBe(false);
      const downloadPromise = page.waitForEvent("download");
      await worksheet.getByRole("button", { name: "Download text worksheet", exact: true }).click();
      const downloaded = await downloadPromise; const file = await downloaded.path();
      expect(downloaded.suggestedFilename()).not.toContain("WORKSHEET_TEST_ONLY");
      const exported = readFileSync(file!, "utf8");
      expect(exported).toContain("WORKSHEET_TEST_ONLY current edit"); expect(exported).not.toContain("old entry");
      await worksheet.getByRole("button", { name: "Print worksheet", exact: true }).click();
      await page.waitForFunction(() => Boolean((window as any).__worksheetPrinted));
      await page.emulateMedia({ media: "print" });
      const printSheet = page.locator(".av-self-advocacy-print-sheet");
      expect(await printSheet.count()).toBe(1); expect(await printSheet.isVisible()).toBe(true);
      expect(await printSheet.textContent()).toContain("WORKSHEET_TEST_ONLY current edit");
      expect(await page.locator("#root").isVisible()).toBe(false);
      await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
      await page.emulateMedia({ media: "screen" });
      expect(await page.locator("#root").isVisible()).toBe(true);
      expect(await printSheet.count()).toBe(0);
      await worksheet.getByRole("button", { name: "Clear worksheet", exact: true }).click();
      expect(await field.inputValue()).toBe("");
      await field.fill("WORKSHEET_TEST_ONLY reload discard");
      await page.reload({ waitUntil: "commit", timeout: 60000 });
      await page.getByTestId("learning-chapter").waitFor({ timeout: 60000 });
      expect(await page.getByTestId("worksheet-input-0").first().inputValue()).toBe("");
      await page.getByTestId("self-advocacy-worksheet").scrollIntoViewIfNeeded();
      await page.screenshot({ path: `${output}/${live ? "production" : "preview"}-${alias ? "alias" : "main"}-${width}-worksheet.png` });
      await go(page, root);
      for (const tool of tools) {
        const box = page.locator(`[data-tool-id="${tool.id}"]`);
        const summary = box.locator("summary"); await summary.focus(); await page.keyboard.press("Enter");
        expect(await box.getAttribute("open")).not.toBeNull();
        const input = box.getByTestId("worksheet-input-0");
        await input.fill(`WORKSHEET_TEST_ONLY ${tool.id}`);
        await box.getByRole("button", { name: "Clear worksheet", exact: true }).click();
        expect(await input.inputValue()).toBe("");
        await summary.focus(); await page.keyboard.press("Enter"); expect(await box.getAttribute("open")).toBeNull();
      }
      await noOverflow(page);
      const missing = await go(page, `${root}/not-a-real-topic`); expect(missing?.status()).toBe(404);
      expect(await page.locator('meta[name="robots"]').getAttribute("content")).toContain("noindex");
      expect(leaks).toEqual([]);
    });
  }, 300000);
  it("blocked clipboard and print failures leave usable accessible manual alternatives", async () => {
    await journey(false, 390, async page => {
      await go(page, selfAdvocacyChapterHref(chapters[2].id));
      const worksheet = page.locator(`[data-worksheet-id$=":${chapters[2].id}"]`);
      const field = worksheet.getByTestId("worksheet-input-0"); await field.fill("WORKSHEET_TEST_ONLY manual copy");
      await worksheet.getByRole("button", { name: "Copy worksheet", exact: true }).click();
      const manual = worksheet.getByRole("textbox", { name: "Worksheet text for manual copying", exact: true });
      await manual.waitFor(); expect(await manual.inputValue()).toContain("manual copy");
      expect(await manual.evaluate(el => document.activeElement === el)).toBe(true);
      expect(await manual.evaluate((el: HTMLTextAreaElement) => el.selectionEnd > el.selectionStart)).toBe(true);
      await page.evaluate(() => { window.print = () => { throw new Error("Test print unavailable"); }; });
      await worksheet.getByRole("button", { name: "Print worksheet", exact: true }).click();
      await page.waitForFunction(() => !document.body.classList.contains("av-self-advocacy-printing") && document.body.textContent?.includes("Printing is unavailable here"));
      expect(await page.locator("#root").isVisible()).toBe(true);
      await worksheet.getByRole("button", { name: "Clear worksheet", exact: true }).focus(); await page.keyboard.press("Enter");
      expect(await field.inputValue()).toBe("");
    }, true);
  }, 120000);
});

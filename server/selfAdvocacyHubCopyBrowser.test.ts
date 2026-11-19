import { chromium, type Browser } from "playwright-core";
import { beforeAll, afterAll, it, expect } from "vitest";
import { mkdir, readFile } from "node:fs/promises";
import { SELF_ADVOCACY_CHAPTERS, SELF_ADVOCACY_LEARNING_ROOT as root } from "../shared/selfAdvocacyLearning";
import { SELF_ADVOCACY_TODAY_CHOICES, SELF_ADVOCACY_LANDING_TITLE, getSelfAdvocacyChapterCopy } from "../shared/selfAdvocacyHubCopy";
const base = process.env.TEST_BASE_URL || "http://localhost:3000";
const live = process.env.LIVE_SELF_ADVOCACY === "1";
const output = "/home/ubuntu/reports/self-advocacy-copy-2026-11-19";
let browser: Browser;
beforeAll(async () => { await mkdir(output, { recursive: true }); browser = await chromium.launch({ executablePath: "/usr/bin/chromium", args: ["--no-sandbox", "--disable-dev-shm-usage"], headless: true }); }, 30000);
afterAll(async () => { await browser?.close(); }, 30000);
for (const alias of [false, true]) for (const width of [1280, 390]) it(`${alias ? "alias" : "main"} ${width}px: supplied copy, exact labels and private communication card`, async () => {
  const context = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 900 }, reducedMotion: "reduce", serviceWorkers: "block", acceptDownloads: true });
  const upstream = new URL(base), origin = alias ? "https://neurodiversity.abilityvillage.com" : upstream.origin;
  const leaks: string[] = []; let closing = false;
  await context.route("**/*", async route => {
    const req = route.request(), url = new URL(req.url());
    if ((req.postData() || "").includes("COPY_CARD_TEST_ONLY") || url.href.includes("COPY_CARD_TEST_ONLY")) leaks.push(url.pathname);
    if (url.pathname.startsWith("/__manus__/") || /google-analytics|googletagmanager|doubleclick|umami|collect/.test(url.href) || url.pathname.includes("pageInterest.record") || (url.pathname.startsWith("/api/") && !["GET", "HEAD"].includes(req.method()))) return route.abort();
    if (alias && !live && url.hostname === "neurodiversity.abilityvillage.com") {
      try { const response = await route.fetch({ url: new URL(url.pathname + url.search, upstream).href, headers: { ...req.headers(), host: upstream.host, ...(req.isNavigationRequest() ? { "x-original-host": url.hostname, "x-forwarded-host": url.hostname } : {}) }, timeout: 60000 }); return await route.fulfill({ response }); } catch (error) { if (!closing) throw error; return; }
    }
    return route.continue();
  });
  await context.addInitScript(() => { Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async (text: string) => { (window as any).__cardCopied = text; } } }); window.print = () => { (window as any).__cardPrinted = true; }; });
  const page = await context.newPage();
  try {
    const response = await page.goto(origin + (alias ? "/" : "/self-advocates"), { waitUntil: "commit", timeout: 90000 }); expect(response?.status()).toBe(200);
    await page.getByRole("heading", { level: 1, name: SELF_ADVOCACY_LANDING_TITLE, exact: true }).waitFor({ timeout: 90000 });
    expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toBe("https://abilityvillage.com/self-advocates");
    const main = page.locator("main");
    expect(await main.getByRole("heading", { name: "What do you need today?", exact: true }).count()).toBe(1);
    for (const choice of SELF_ADVOCACY_TODAY_CHOICES) expect(await main.getByRole("link", { name: new RegExp(choice.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) }).first().getAttribute("href")).toBe(choice.href);
    expect(await main.getByRole("heading", { name: "Meet Sue Bayley", exact: true }).count()).toBe(1);
    expect(await main.getByRole("heading", { name: "In Our Own Words", exact: true }).count()).toBe(1);
    expect(await main.textContent()).not.toContain("When I pause and meet myself with compassion rather than judgment");
    expect(await main.locator('a[href$=".pdf"]').count()).toBe(0);
    expect(await page.getByTestId("practical-tool-finder").count()).toBe(1);
    await page.getByTestId("self-advocacy-learning-entry").scrollIntoViewIfNeeded();
    await page.screenshot({ path: `${output}/${live ? "production" : "preview"}-${alias ? "alias" : "main"}-${width}-landing.png` });
    await page.getByTestId("self-advocacy-learning-entry").locator(`a[href="${root}"]`).first().click();
    await page.getByTestId("learning-overview").waitFor({ timeout: 90000 });
    for (const chapter of SELF_ADVOCACY_CHAPTERS) {
      const copy = getSelfAdvocacyChapterCopy(chapter.id)!;
      const card = page.locator(`[data-testid="chapter-card"][href="${copy.href}"]`);
      expect(await card.getByRole("heading", { name: copy.label, exact: true }).count()).toBe(1);
      expect(await card.textContent()).toContain(copy.subtitle);
      await card.click();
      await page.getByRole("heading", { level: 1, name: copy.label, exact: true }).waitFor({ timeout: 60000 });
      expect(new URL(page.url()).origin).toBe(origin);
      expect(await page.locator("main").textContent()).toContain(copy.subtitle);
      await page.getByRole("link", { name: "Return to all learning topics", exact: true }).first().click();
      await page.getByTestId("learning-overview").waitFor({ timeout: 60000 });
    }
    await page.locator(`a[href="${root}/finding-my-voice"]`).first().click();
    const card = page.getByTestId("communication-card"); await card.waitFor({ timeout: 60000 });
    const field = card.getByTestId("worksheet-input-0"); await field.fill("COPY_CARD_TEST_ONLY current answer");
    await card.getByRole("button", { name: "Copy worksheet", exact: true }).focus(); await page.keyboard.press("Enter");
    await page.waitForFunction(() => (window as any).__cardCopied?.includes("COPY_CARD_TEST_ONLY current answer"));
    const downloadPromise = page.waitForEvent("download"); await card.getByRole("button", { name: "Download text worksheet", exact: true }).click(); const download = await downloadPromise;
    expect(await readFile((await download.path())!, "utf8")).toContain("COPY_CARD_TEST_ONLY current answer");
    expect(download.suggestedFilename()).not.toContain("COPY_CARD_TEST_ONLY");
    await card.getByRole("button", { name: "Print worksheet", exact: true }).click(); await page.waitForFunction(() => Boolean((window as any).__cardPrinted));
    expect(await page.locator(".av-self-advocacy-print-sheet").textContent()).toContain("COPY_CARD_TEST_ONLY current answer");
    await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
    expect(await page.evaluate(() => [...Object.values(localStorage), ...Object.values(sessionStorage)].some(v => v.includes("COPY_CARD_TEST_ONLY")))).toBe(false);
    await card.scrollIntoViewIfNeeded(); await page.screenshot({ path: `${output}/${live ? "production" : "preview"}-${alias ? "alias" : "main"}-${width}-communication.png` });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await page.reload({ waitUntil: "commit", timeout: 90000 }); await page.getByTestId("communication-card").waitFor({ timeout: 90000 });
    expect(await page.getByTestId("communication-card").getByTestId("worksheet-input-0").inputValue()).toBe(""); expect(leaks).toEqual([]);
  } finally { closing = true; await page.close(); await context.close(); }
}, 300000);

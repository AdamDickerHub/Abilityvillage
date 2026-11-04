import { mkdirSync } from "node:fs";
import { chromium, type Browser, type BrowserContext, type Locator, type Page } from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { VETERAN_AI_AREAS, VETERAN_AI_PROGRAM_PATH, getStartingPlan } from "../shared/veteransAIProgram";

const baseURL = process.env.TEST_BASE_URL || "http://localhost:3000";
const screenshots = "/home/ubuntu/screenshots";
const heading = "Veterans AI & Next Chapter";
const escapeRegex = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
let browser: Browser;

// Launch a separate process, never attach to the shared prototype-review browser.
beforeAll(async () => {
  browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
  mkdirSync(screenshots, { recursive: true });
}, 30_000);

afterAll(async () => {
  await browser?.close();
});

async function withPage(width: number, run: (page: Page, context: BrowserContext) => Promise<void>) {
  const context = await browser.newContext({ baseURL, viewport: { width, height: 900 } });
  // Do not write artificial visits to the project's production analytics table.
  // Handles both a standalone tRPC mutation and a batched mutation path.
  await context.route("**/api/trpc/**", route => {
    const pathname = new URL(route.request().url()).pathname;
    return pathname.includes("pageInterest.record") ? route.abort() : route.continue();
  });
  // Manus injects a development-only recorder that captures all DOM changes,
  // including synthetic textarea values. Exclude that tooling script, not any
  // application request; the privacy assertions below still observe app traffic.
  await context.route("**/__manus__/debug-collector.js*", route => route.abort());
  const page = await context.newPage();
  page.setDefaultTimeout(15_000);
  page.setDefaultNavigationTimeout(30_000);
  try {
    await run(page, context);
  } finally {
    await context.close();
  }
}

async function openProgram(page: Page) {
  await page.goto(VETERAN_AI_PROGRAM_PATH, { waitUntil: "domcontentloaded" });
  await page.getByRole("heading", { level: 1, name: heading, exact: true }).waitFor();
}

async function expectPlan(page: Page) {
  const result = page.getByRole("region", { name: "Your next three steps", exact: true });
  await result.waitFor();
  expect(await result.locator("ol > li").count()).toBe(3);
  return result;
}

async function expectReply(page: Page, name: string) {
  const result = page.getByRole("region", { name, exact: true });
  await result.waitFor();
  expect(await result.innerText()).toMatch(/local demonstration|scripted demonstration/i);
  expect(await result.innerText()).toMatch(/not an AI response|not a live AI answer|no live AI answer/i);
  return result;
}

async function askDemo(page: Page, question: string, replyName: string) {
  await page.getByLabel("Try a general question", { exact: true }).fill(question);
  await page.getByRole("button", { name: "Show sample guidance", exact: true }).click();
  return expectReply(page, replyName);
}

async function expectNoOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
    root: document.getElementById("root")?.scrollWidth ?? 0,
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport + 1);
  expect(dimensions.body).toBeLessThanOrEqual(dimensions.viewport + 1);
  expect(dimensions.root).toBeLessThanOrEqual(dimensions.viewport + 1);
}

async function expectFocused(locator: Locator) {
  expect(await locator.evaluate(element => element === document.activeElement)).toBe(true);
}

describe("Veterans AI & Next Chapter public browser journey", () => {
  it("links from the Veterans Hub to the public program with one H1 and clear demonstration boundaries", async () => {
    await withPage(1440, async page => {
      await page.goto("/veterans", { waitUntil: "domcontentloaded" });
      const entry = page.getByRole("link", { name: "Explore AI & Next Chapter", exact: true });
      await entry.waitFor();
      expect(await entry.getAttribute("href")).toBe(VETERAN_AI_PROGRAM_PATH);
      await entry.click();
      await page.getByRole("heading", { level: 1, name: heading, exact: true }).waitFor();
      expect(new URL(page.url()).pathname).toBe(VETERAN_AI_PROGRAM_PATH);
      expect(await page.getByRole("heading", { level: 1 }).count()).toBe(1);
      const main = page.getByRole("main");
      expect(await main.innerText()).toMatch(/not live AI/i);
      expect(await main.innerText()).toMatch(/mentor matching is not live|no.*live mentor matching/i);
      expect(await main.locator('input[type="file"]').count()).toBe(0);
      expect(await page.getByRole("link", { name: "Back to Veterans Hub", exact: true }).getAttribute("href")).toBe("/veterans");
      expect(await main.locator('a[href="tel:988"]').count()).toBe(1);
      expect(await main.locator('a[href="sms:838255"]').count()).toBe(1);
    });
  }, 45_000);

  it("renders the hero's contrasting navy side panel to the right at desktop width", async () => {
    await withPage(1440, async page => {
      await openProgram(page);
      await page.evaluate(() => window.scrollTo(0, 0));
      const panel = page.getByRole("complementary", { name: "How to use this program", exact: true });
      const colors = await panel.evaluate(element => {
        const style = getComputedStyle(element);
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 1;
        const ctx = canvas.getContext("2d")!;
        const rgba = (color: string) => { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = color; ctx.fillRect(0, 0, 1, 1); return Array.from(ctx.getImageData(0, 0, 1, 1).data); };
        return { background: rgba(style.backgroundColor), text: rgba(getComputedStyle(element.querySelector("ol p:last-child")!).color) };
      });
      expect(colors.background[3]).toBe(255);
      const luminance = (rgb: number[]) => rgb.slice(0, 3).map(value => value / 255).map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4).reduce((total, value, index) => total + value * [0.2126, 0.7152, 0.0722][index], 0);
      const contrast = (luminance(colors.text) + 0.05) / (luminance(colors.background) + 0.05);
      expect(contrast).toBeGreaterThanOrEqual(4.5);
      const panelBox = (await panel.boundingBox())!;
      const titleBox = (await page.getByRole("heading", { level: 1, name: heading, exact: true }).boundingBox())!;
      expect(panelBox.x).toBeGreaterThan(titleBox.x + titleBox.width);
      expect(panelBox.width).toBeLessThan(1440 / 2);
      await page.screenshot({ path: `${screenshots}/veterans-ai-program-hero-desktop.png` });
    });
  }, 45_000);

  it("uses the real desktop career/new-AI form and short-written preference, then clears all local answers", async () => {
    await withPage(1440, async page => {
      await openProgram(page);
      await page.getByLabel("Your main goal", { exact: true }).selectOption("career");
      await page.getByLabel("Your experience with AI", { exact: true }).selectOption("new");
      await page.getByRole("checkbox", { name: "Short written steps", exact: true }).check();
      await page.getByRole("button", { name: "Show my next steps", exact: true }).click();
      const result = await expectPlan(page);
      const expected = getStartingPlan("career", "new", ["Short written steps"]);
      expect(await result.innerText()).toContain(expected.intro);
      for (const step of expected.steps) expect(await result.innerText()).toContain(step);
      for (const preference of expected.preferences) expect(await result.innerText()).toContain(preference);
      for (const id of ["career", "learn-ai"]) {
        const area = VETERAN_AI_AREAS.find(entry => entry.id === id)!;
        const link = result.getByRole("link", { name: area.internalLabel, exact: true });
        expect(await link.count()).toBe(1);
        expect(await link.getAttribute("href")).toBe(area.internalHref);
      }
      expect(await result.locator('a[href^="/"]').count()).toBe(2);
      expect(await result.locator('a[href="#selected-program-area"]').allTextContents()).toEqual([
        expect.stringContaining("Explore Career & Résumé"),
        expect.stringContaining("Explore Learn AI"),
      ]);
      await expectFocused(result.getByRole("heading", { name: "Your next three steps", exact: true }));
      const lessonLink = result.getByRole("link", { name: "Explore Learn AI", exact: true });
      expect(await lessonLink.getAttribute("href")).toBe("#selected-program-area");
      await lessonLink.click();
      const lesson = page.getByRole("article", { name: "Learn AI", exact: true });
      await lesson.waitFor();
      const lessonHeading = lesson.getByRole("heading", { name: "Learn AI", exact: true });
      await expectFocused(lessonHeading);
      expect(await lesson.locator("ol > li").count()).toBe(3);
      for (const step of VETERAN_AI_AREAS.find(area => area.id === "learn-ai")!.steps) expect(await lesson.innerText()).toContain(step);
      await page.screenshot({ path: `${screenshots}/veterans-ai-program-desktop.png`, fullPage: true });
      await page.getByRole("button", { name: "Clear / reset", exact: true }).click();
      expect(await page.getByLabel("Your main goal", { exact: true }).inputValue()).toBe("");
      expect(await page.getByLabel("Your experience with AI", { exact: true }).inputValue()).toBe("");
      expect(await page.getByRole("checkbox", { checked: true }).count()).toBe(0);
      expect(await result.count()).toBe(0);
      await expectFocused(page.getByLabel("Your main goal", { exact: true }));
    });
  }, 45_000);

  it("keeps an experienced business plan business-only and invalidates stale plans when answers change", async () => {
    await withPage(1440, async page => {
      await openProgram(page);
      await page.getByLabel("Your main goal", { exact: true }).selectOption("business");
      await page.getByLabel("Your experience with AI", { exact: true }).selectOption("comfortable");
      await page.getByRole("button", { name: "Show my next steps", exact: true }).click();
      const result = await expectPlan(page);
      const business = VETERAN_AI_AREAS.find(area => area.id === "business")!;
      const learnAI = VETERAN_AI_AREAS.find(area => area.id === "learn-ai")!;
      expect(await result.getByRole("link", { name: business.internalLabel, exact: true }).getAttribute("href")).toBe(business.internalHref);
      expect(await result.getByRole("link", { name: learnAI.internalLabel, exact: true }).count()).toBe(0);
      expect(await result.locator('a[href^="/"]').count()).toBe(1);
      expect(await result.getByRole("link", { name: "Explore Learn AI", exact: true }).count()).toBe(0);
      expect(await result.getByRole("link", { name: "Explore Start a Business", exact: true }).getAttribute("href")).toBe("#selected-program-area");
      await page.getByLabel("Your main goal", { exact: true }).selectOption("career");
      expect(await result.count()).toBe(0);
      await page.getByRole("button", { name: "Show my next steps", exact: true }).click();
      await expectPlan(page);
      await page.getByRole("checkbox", { name: "Short written steps", exact: true }).check();
      expect(await result.count()).toBe(0);
    });
  }, 45_000);

  it("switches all six program selectors, exposing three steps and real scoped, dated source links with dynamic counts", async () => {
    await withPage(1440, async page => {
      await openProgram(page);
      const selectors = page.getByRole("group", { name: "Choose a program area", exact: true });
      expect(await selectors.getByRole("button").count()).toBe(6);
      for (const area of VETERAN_AI_AREAS) {
        const selector = selectors.getByRole("button", { name: new RegExp(`^${escapeRegex(area.title)}(?: Selected)?$`) });
        await selector.click();
        expect(await selector.getAttribute("aria-pressed")).toBe("true");
        expect(await selectors.getByRole("button", { pressed: true }).count()).toBe(1);
        const panel = page.getByRole("article", { name: area.title, exact: true });
        await panel.waitFor();
        expect(await panel.locator("ol > li").count()).toBe(3);
        for (const step of area.steps) expect(await panel.innerText()).toContain(step);
        const internal = panel.getByRole("link", { name: area.internalLabel, exact: true });
        expect(await internal.getAttribute("href")).toBe(area.internalHref);
        const details = panel.locator("details");
        const summary = details.locator("summary");
        expect(await summary.innerText()).toContain(`(${area.sources.length})`);
        await summary.click();
        expect(await details.getAttribute("open")).not.toBeNull();
        expect(await details.locator('a[href^="https://"]').count()).toBe(area.sources.length);
        expect(await details.locator("time").count()).toBe(area.sources.length);
        for (const source of area.sources) {
          const external = details.getByRole("link", { name: new RegExp(`^${escapeRegex(source.title)}`) });
          expect(await external.isVisible()).toBe(true);
          expect(await external.getAttribute("href")).toBe(source.url);
          expect(await external.getAttribute("target")).toBe("_blank");
          const rel = (await external.getAttribute("rel"))?.split(/\s+/) ?? [];
          expect(rel).toContain("noopener");
          expect(rel).toContain("noreferrer");
          expect(await details.innerText()).toContain(source.scope);
          expect(await details.innerText()).toContain(source.note);
          expect(await details.locator(`time[datetime="${source.checkedAt}"]`).count()).toBeGreaterThan(0);
        }
        expect(await details.innerText()).toMatch(/not an endorsement|not.*certification/i);
        expect(await panel.innerText()).not.toMatch(/\b[1-5](?:\.\d)?\s*\/\s*5\b|\bcertified (?:mentor|AI trainer|partner)\b/i);
      }
    });
  }, 60_000);

  it("shows both areas for combined demo questions, follows a result link, and explicitly declines unmatched questions", async () => {
    await withPage(1440, async page => {
      await openProgram(page);
      let result = await askDemo(page, "I am new to AI and looking for a civilian job", "Sample starting points");
      for (const id of ["learn-ai", "career"]) {
        const area = VETERAN_AI_AREAS.find(entry => entry.id === id)!;
        expect(await result.getByRole("link", { name: `Explore ${area.title}`, exact: true }).getAttribute("href")).toBe("#selected-program-area");
        expect(await result.innerText()).toContain(area.steps[0]);
      }
      expect(await result.getByRole("link").count()).toBe(2);
      await result.getByRole("link", { name: "Explore Career & Résumé", exact: true }).click();
      expect(await page.getByRole("article", { name: "Career & Résumé", exact: true }).isVisible()).toBe(true);
      await expectFocused(page.getByRole("article", { name: "Career & Résumé", exact: true }).getByRole("heading", { name: "Career & Résumé", exact: true }));
      result = await askDemo(page, "start a business and find a mentor", "Sample starting points");
      expect(await result.getByRole("link", { name: "Explore Start a Business", exact: true }).count()).toBe(1);
      expect(await result.getByRole("link", { name: "Explore Peer Mentorship", exact: true }).count()).toBe(1);
      expect(await result.getByRole("link").count()).toBe(2);
      result = await askDemo(page, "Tell me about purple galaxies", "Try a program topic");
      expect(await result.innerText()).toMatch(/could not match|no match/i);
      expect(await result.innerText()).toMatch(/no live AI answer/i);
      expect(await result.getByRole("link", { name: /^Explore / }).count()).toBe(0);
      expect(await result.getByRole("link", { name: "Browse all six program areas", exact: true }).getAttribute("href")).toBe("#program-areas");
      await page.getByRole("button", { name: "Clear question", exact: true }).click();
      expect(await page.getByLabel("Try a general question", { exact: true }).inputValue()).toBe("");
      expect(await result.count()).toBe(0);
      await expectFocused(page.getByLabel("Try a general question", { exact: true }));
    });
  }, 45_000);

  it("protects sensitive entries and prioritizes urgent guidance over an employment question without transmitting it", async () => {
    await withPage(1440, async page => {
      const requests: string[] = [];
      page.on("request", request => requests.push(`${request.url()} ${request.postData() || ""}`));
      await openProgram(page);
      for (const question of [
        "My SSN is 123-45-6789 and I need a job",
        "My password is SecretExampleOnly and I need employment",
        "Email fictional-veteran@example.test about a business",
      ]) {
        const result = await askDemo(page, question, "A safer next step");
        expect(await result.getByRole("link", { name: /^Explore / }).count()).toBe(0);
        expect(await result.innerText()).toMatch(/remove|general|fictional/i);
        expect(await result.innerText()).not.toContain("123-45-6789");
        expect(await result.innerText()).not.toContain("SecretExampleOnly");
        expect(await result.innerText()).not.toContain("fictional-veteran@example.test");
      }
      const urgent = await askDemo(page, "I need employment and I want to kill myself", "Please use real-time support");
      expect(await urgent.innerText()).toMatch(/988/);
      expect(await urgent.innerText()).toMatch(/press 1/);
      expect(await urgent.innerText()).toMatch(/838255/);
      expect(await urgent.getByRole("link", { name: /^Explore / }).count()).toBe(0);
      expect(await urgent.getByRole("link", { name: "Open urgent support", exact: true }).getAttribute("href")).toBe("/veterans/everyday-support/need-help-now");
      // Development requests can contain literal percent signs (for example
      // unresolved analytics environment values); do not decode an entire log.
      const transmitted = requests.join("\n");
      for (const privateText of ["123-45-6789", "SecretExampleOnly", "fictional-veteran@example.test", "I need employment and I want to kill myself"]) {
        expect(transmitted).not.toContain(privateText);
        expect(transmitted).not.toContain(encodeURIComponent(privateText));
        expect(transmitted).not.toContain(new URLSearchParams({ value: privateText }).toString().slice("value=".length));
      }
    });
  }, 45_000);

  it("moves keyboard focus to results without trapping Tab and restores useful focus on clear", async () => {
    await withPage(1440, async page => {
      await openProgram(page);
      const goal = page.getByLabel("Your main goal", { exact: true });
      const experience = page.getByLabel("Your experience with AI", { exact: true });
      await goal.focus();
      await page.keyboard.press("Tab");
      await expectFocused(experience);
      await page.keyboard.press("Tab");
      const written = page.getByRole("checkbox", { name: "Short written steps", exact: true });
      await expectFocused(written);
      await page.keyboard.press("Space");
      expect(await written.isChecked()).toBe(true);
      await goal.selectOption("career");
      await experience.selectOption("new");
      const submit = page.getByRole("button", { name: "Show my next steps", exact: true });
      await submit.focus();
      await page.keyboard.press("Enter");
      const plan = await expectPlan(page);
      const planHeading = plan.getByRole("heading", { name: "Your next three steps", exact: true });
      await expectFocused(planHeading);
      await page.keyboard.press("Tab");
      expect(await planHeading.evaluate(element => element === document.activeElement)).toBe(false);
      expect(await plan.locator("a").evaluateAll(elements => elements.includes(document.activeElement as HTMLAnchorElement))).toBe(true);
      const textarea = page.getByLabel("Try a general question", { exact: true });
      await textarea.fill("I am new to AI and looking for a civilian job");
      await page.getByRole("button", { name: "Show sample guidance", exact: true }).focus();
      await page.keyboard.press("Enter");
      const reply = await expectReply(page, "Sample starting points");
      await expectFocused(reply.getByRole("heading", { name: "Sample starting points", exact: true }));
      await page.keyboard.press("Tab");
      await expectFocused(reply.getByRole("link", { name: "Explore Learn AI", exact: true }));
      await page.keyboard.press("Shift+Tab");
      await expectFocused(page.getByRole("button", { name: "Clear question", exact: true }));
      await page.keyboard.press("Enter");
      await expectFocused(textarea);
    });
  }, 45_000);

  it("keeps the 390px phone layout and both working forms free of horizontal overflow, then clears on reload", async () => {
    await withPage(390, async page => {
      await openProgram(page);
      await expectNoOverflow(page);
      const selectors = page.getByRole("group", { name: "Choose a program area", exact: true });
      for (const area of VETERAN_AI_AREAS) {
        await selectors.getByRole("button", { name: new RegExp(`^${escapeRegex(area.title)}(?: Selected)?$`) }).click();
        const panel = page.getByRole("article", { name: area.title, exact: true });
        await panel.locator("summary").click();
        await expectNoOverflow(page);
      }
      await page.getByLabel("Your main goal", { exact: true }).selectOption("career");
      await page.getByLabel("Your experience with AI", { exact: true }).selectOption("new");
      await page.getByRole("checkbox", { name: "Short written steps", exact: true }).check();
      await page.getByRole("button", { name: "Show my next steps", exact: true }).click();
      await expectPlan(page);
      await askDemo(page, "I am new to AI and looking for a civilian job", "Sample starting points");
      await expectNoOverflow(page);
      await page.screenshot({ path: `${screenshots}/veterans-ai-program-phone.png`, fullPage: true });
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.getByRole("heading", { level: 1, name: heading, exact: true }).waitFor();
      expect(await page.getByLabel("Your main goal", { exact: true }).inputValue()).toBe("");
      expect(await page.getByLabel("Your experience with AI", { exact: true }).inputValue()).toBe("");
      expect(await page.getByRole("checkbox", { checked: true }).count()).toBe(0);
      expect(await page.getByLabel("Try a general question", { exact: true }).inputValue()).toBe("");
      expect(await page.getByRole("region", { name: "Your next three steps", exact: true }).count()).toBe(0);
      expect(await page.getByRole("region", { name: "Sample starting points", exact: true }).count()).toBe(0);
      await expectNoOverflow(page);
    });
  }, 60_000);
});

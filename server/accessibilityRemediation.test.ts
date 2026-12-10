import { readFileSync } from "node:fs";
import { chromium } from "playwright-core";
import { expect, test } from "vitest";

// Needs a running dev server and Chromium: run with `pnpm test:browser`.
const RUN_BROWSER_TESTS = Boolean(process.env.RUN_BROWSER_TESTS);

const read = (relativePath: string) => readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");

test.skipIf(!RUN_BROWSER_TESTS)("accessibility remediation keeps a clear dialog exit, readable text tokens, and direct crisis access", async () => {
  const assistant = read("client/src/components/AISearchAssistant.tsx");
  const launcher = read("client/src/components/FloatingAskAI.tsx");
  const styles = read("client/src/index.css");
  const crisis = read("client/src/pages/CommunityCrisisGuides.tsx");

  expect(assistant).toContain("<Dialog open={isOpen}");
  expect(assistant).toContain("Close Ask Anything and return to the page");
  expect(assistant).toContain("Press Escape or use Close to return to the page.");
  expect(launcher).toContain("triggerRef.current?.focus()");
  expect(launcher).toContain('aria-label="Ask Anything"');
  expect(launcher).toContain('data-testid="floating-ask-anything"');
  expect(launcher).toContain('aria-hidden="true"');
  expect(launcher).toContain('bg-white');
  expect(launcher).toContain('>?</span>');
  expect(styles).toContain("--text-sm: 1rem");
  expect(styles).toContain("--av-body-font-size: 1rem");
  expect(styles).toContain("--av-strong-surface-body-font-size: 1.125rem");
  expect(crisis).not.toContain("<PageLayout");
  expect(crisis).toContain('id="crisis-support-heading"');
  expect(crisis).toContain("Immediate safety support");

  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 1280, height: 720 } });
  const page = await context.newPage();

  try {
    await page.goto("/resources", { waitUntil: "domcontentloaded" });
    const trigger = page.getByRole("button", { name: "Ask Anything" });
    expect(await trigger.isVisible()).toBe(true);
    const desktopTriggerBox = await trigger.boundingBox();
    expect(desktopTriggerBox).not.toBeNull();
    expect(desktopTriggerBox!.x + desktopTriggerBox!.width).toBeLessThan(1200);
    await trigger.click();
    await page.getByRole("dialog").waitFor();
    expect(await page.getByRole("textbox").count()).toBe(1);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(350);
    expect(await page.getByRole("dialog").count()).toBe(0);
    expect(await page.evaluate(() => document.activeElement?.getAttribute("aria-label"))).toBe("Ask Anything");

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/resources", { waitUntil: "domcontentloaded" });
    const mobileTrigger = page.getByTestId("floating-ask-anything");
    expect(await mobileTrigger.isVisible()).toBe(true);
    const mobileTriggerBox = await mobileTrigger.boundingBox();
    expect(mobileTriggerBox).not.toBeNull();
    expect(mobileTriggerBox!.x).toBeGreaterThan(0);
    expect(mobileTriggerBox!.y + mobileTriggerBox!.height).toBeLessThanOrEqual(844);

    await page.goto("/veterans", { waitUntil: "domcontentloaded" });
    const hubStartPaths = page.getByTestId("hub-hero-start-paths");
    await hubStartPaths.waitFor();
    await page.waitForTimeout(150);
    const hubTrigger = page.getByTestId("floating-ask-anything");
    expect(await hubTrigger.isDisabled()).toBe(true);
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
    await page.waitForTimeout(100);
    expect(await hubTrigger.isDisabled()).toBe(false);

    await page.goto("/crisis-support", { waitUntil: "domcontentloaded" });
    expect(await page.getByRole("heading", { name: "If there is immediate danger, call emergency services now." }).count()).toBe(1);
    expect(await page.locator("main > section[role='alert']").count()).toBe(1);
    const immediateActions = page.locator("main > section[role='alert']");
    expect(await immediateActions.getByRole("link", { name: "Call 911" }).getAttribute("href")).toBe("tel:911");
    expect(await immediateActions.getByRole("link", { name: "Call or text 988" }).getAttribute("href")).toBe("tel:988");

    await page.goto("/crisis", { waitUntil: "domcontentloaded" });
    await page.waitForURL("**/crisis-support");

    const registry = read("shared/communityHubs.ts");
    const hubRoutes = [...registry.matchAll(/href: "([^"]+)"/g)].map((match) => match[1]);
    expect(hubRoutes).toHaveLength(16);

    await page.setViewportSize({ width: 768, height: 1024 });
    for (const hubRoute of hubRoutes) {
      await page.goto(hubRoute, { waitUntil: "domcontentloaded" });
      const hero = page.getByTestId("hub-hero-start-paths");
      await hero.waitFor();
      const topicSummary = hero.locator("summary");
      if (await topicSummary.count()) {
        await topicSummary.click();
        expect(await hero.locator("details").getAttribute("open")).not.toBeNull();
      }
      const pathLinks = hero.getByRole("link");
      expect(await pathLinks.count()).toBeGreaterThanOrEqual(3);
      const firstPath = pathLinks.first();
      expect(await firstPath.isVisible()).toBe(true);
      await firstPath.focus();
      expect(await page.evaluate(() => document.activeElement?.tagName)).toBe("A");

      const hrefs = await pathLinks.evaluateAll((links) => links.map((link) => link.getAttribute("href")));
      for (const href of hrefs) {
        expect(href).toBeTruthy();
        if (href?.startsWith("#")) {
          await hero.locator(`a[href="${href}"]`).first().evaluate((link) => (link as HTMLAnchorElement).click());
          expect(new URL(page.url()).hash).toBe(href);
          expect(await page.locator(href).count()).toBeGreaterThan(0);
        } else if (href?.startsWith("/")) {
          const target = await context.newPage();
          await target.goto(href, { waitUntil: "domcontentloaded" });
          expect(await target.getByText(/Page not found/i).count()).toBe(0);
          await target.close();
        }
      }
    }

    await page.goto("/veterans", { waitUntil: "domcontentloaded" });
    const topics = page.locator("[data-testid='hub-hero-start-paths'] summary");
    await topics.focus();
    await page.keyboard.press("Enter");
    expect(await page.locator("[data-testid='hub-hero-start-paths'] details").getAttribute("open")).not.toBeNull();
  } finally {
    await browser.close();
  }
}, 120_000);

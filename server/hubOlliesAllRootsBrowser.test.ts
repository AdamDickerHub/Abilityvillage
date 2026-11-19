import type { HubOllieAsset } from "../shared/hubOllies";
import { mkdir } from "node:fs/promises";
import { chromium, type Browser } from "playwright-core";
import { beforeAll, afterAll, it, expect } from "vitest";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";
import { getHubOllie, PROGRAM_OLLIES } from "../shared/hubOllies";
import { VETERAN_BUSINESS_ROOT } from "../shared/veteranEntrepreneurship";
import { VETERAN_AI_PROGRAM_PATH } from "../shared/veteransAIProgram";

const base = process.env.TEST_BASE_URL || "http://localhost:3000";
const report = "/home/ubuntu/reports/standard-hub-ollie-2026-11-19";
let browser: Browser;
beforeAll(async () => {
  await mkdir(report, { recursive: true });
  browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
}, 30000);
afterAll(async () => {
  await browser?.close();
}, 30000);

const cases = [
  ...Object.values(hubWebsiteContent).map(hub => ({
    key: hub.key,
    path: hub.rootPath,
    asset: getHubOllie(hub.key),
    heroHook:
      hub.key === "dentistry" ? "ollie-dental-hero-image" : "hub-ollie-image",
    title: hub.landingTitle ?? hub.name,
  })),
  {
    key: "program-entrepreneurship",
    path: VETERAN_BUSINESS_ROOT,
    asset: PROGRAM_OLLIES.entrepreneurship as HubOllieAsset,
    heroHook: "veteran-business-ollie",
    title: "Veteran Entrepreneurship & Business Development",
  },
  {
    key: "program-ai-next-chapter",
    path: VETERAN_AI_PROGRAM_PATH,
    asset: PROGRAM_OLLIES.aiNextChapter as HubOllieAsset,
    heroHook: "veteran-ai-ollie",
    title: "Veterans AI & Next Chapter",
  },
].flatMap(item =>
  ["kinship-care", "technology"].includes(item.key)
    ? [
        { ...item, width: 1280 },
        { ...item, width: 390 },
      ]
    : [{ ...item, width: 390 }]
);
for (const item of cases)
  it(`${item.key} ${item.width}px: correct approved mascot, full canvas and retained root navigation`, async () => {
    const context = await browser.newContext({
      viewport: { width: item.width, height: 844 },
      reducedMotion: "reduce",
      serviceWorkers: "block",
    });
    await context.route("**/*", route => {
      const request = route.request(),
        url = new URL(request.url());
      return !["GET", "HEAD", "OPTIONS"].includes(request.method()) ||
        url.pathname.startsWith("/__manus__/") ||
        /google-analytics|googletagmanager|doubleclick|umami|pageInterest\.record|clientTelemetry\.record/.test(
          url.href
        )
        ? route.abort()
        : route.continue();
    });
    const page = await context.newPage();
    try {
      const response = await page.goto(base + item.path, {
        waitUntil: "commit",
        timeout: 90000,
      });
      expect(response?.status()).toBe(200);
      await page.getByRole("heading", { level: 1 }).waitFor({ timeout: 90000 });
      expect(await page.getByRole("heading", { level: 1 }).count()).toBe(1);
      if (item.asset) {
        const image = page.getByTestId(item.heroHook);
        expect(await image.count()).toBe(1);
        expect(await image.getAttribute("src")).toBe(item.asset.src);
        await page.waitForFunction(
          hook => {
            const image = document.querySelector<HTMLImageElement>(
              `[data-testid="${hook}"]`
            );
            return !!image?.complete && image.naturalWidth > 0;
          },
          item.heroHook,
          { timeout: 90000 }
        );
        const size = await image.evaluate(async element => {
          const image = element as HTMLImageElement;
          await image.decode();
          const css = getComputedStyle(image);
          return {
            w: image.naturalWidth,
            h: image.naturalHeight,
            fit: css.objectFit,
            display: image.getBoundingClientRect().width,
          };
        });
        expect(size).toMatchObject({
          w: item.asset.width,
          h: item.asset.height,
          fit: "contain",
        });
        expect(await image.getAttribute("width")).toBe(
          String(item.asset.width)
        );
        expect(await image.getAttribute("height")).toBe(
          String(item.asset.height)
        );
        if (item.asset.variant === "standard") {
          expect(await image.getAttribute("alt")).toBe(item.asset.alt);
          await image.screenshot({
            path: `${report}/${base.startsWith("https://abilityvillage.com") ? "production" : "preview"}-${item.key}-${item.width}-ollie.png`,
          });
        }
        expect(size.display).toBeGreaterThanOrEqual(230);
        if (!item.key.startsWith("program-")) {
          const footer = page.locator("footer").last();
          const footerImage = footer.getByTestId("ollie-footer-image");
          expect(await footerImage.getAttribute("src")).toBe(
            item.asset.compactSrc
          );
          await footerImage.scrollIntoViewIfNeeded();
          await footerImage.evaluate(async element => {
            await (element as HTMLImageElement).decode();
          });
          expect(
            await footerImage.evaluate(el => el.getBoundingClientRect().width)
          ).toBeCloseTo(110, 0);
          if (item.asset.variant === "standard") {
            expect(await footerImage.getAttribute("width")).toBe("320");
            expect(await footerImage.getAttribute("height")).toBe("350");
            expect(
              await footer
                .getByTestId("footer-hub-navigation")
                .locator("a")
                .count()
            ).toBe(30);
            expect(
              await footer
                .getByRole("link", { name: "Urgent support", exact: true })
                .count()
            ).toBe(1);
            await footer.screenshot({
              path: `${report}/${base.startsWith("https://abilityvillage.com") ? "production" : "preview"}-${item.key}-${item.width}-footer.png`,
            });
          }
        }
      } else {
        throw new Error(`No approved mascot registered for ${item.key}`);
      }
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1
        )
      ).toBe(true);
      expect(
        await page.locator('link[rel="canonical"]').getAttribute("href")
      ).toBe("https://abilityvillage.com" + item.path);
    } finally {
      await context.close();
    }
  }, 240000);

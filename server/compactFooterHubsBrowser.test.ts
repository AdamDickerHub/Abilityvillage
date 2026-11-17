import { chromium, type Browser } from "playwright-core";
import { beforeAll, afterAll, describe, expect, it } from "vitest";
import fs from "node:fs";
import { FOOTER_HUBS } from "../shared/footerHubs";
import { getHubWebsiteCrisisHref } from "../shared/hubWebsite";
const BASE = (process.env.TEST_BASE_URL || "http://localhost:3000").replace(
  /\/$/,
  ""
);
const LIVE = BASE.startsWith("https://abilityvillage.com");
const OUTPUT = "/home/ubuntu/reports/footer-organization-2026-11-17";
let browser: Browser;
beforeAll(async () => {
  fs.mkdirSync(OUTPUT, { recursive: true });
  browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
});
afterAll(async () => {
  await browser.close();
});
describe("Compact footers retain all thirty hubs", () => {
  for (const width of [320, 390, 768, 1280])
    for (const kind of ["main", "veterans"] as const)
      it(`${kind} ${width}px shows the full compact grid with keyboard access and safety links`, async () => {
        console.log("Checking compact footer", kind, width);
        const context = await browser.newContext({
          viewport: { width, height: 900 },
          serviceWorkers: "block",
        });
        await context.route("**/*", async route => {
          const r = route.request(),
            u = new URL(r.url());
          if (
            !["GET", "HEAD"].includes(r.method()) ||
            r.resourceType() === "media" ||
            u.pathname.startsWith("/__manus__/") ||
            /(?:^|\.)(?:google-analytics\.com|googletagmanager\.com|googlesyndication\.com|doubleclick\.net)$/.test(
              u.hostname
            ) ||
            /(?:^|\/)(?:umami|collect)(?:\/|$)/.test(u.pathname) ||
            u.pathname.includes("pageInterest.record")
          )
            return route.abort();
          if (!LIVE && u.hostname === "veterans.abilityvillage.com") {
            const target = new URL(u.pathname + u.search, BASE);
            const response = await route.fetch({
              url: target.href,
              headers: { ...r.headers(), host: u.hostname },
            });
            return route.fulfill({ response });
          }
          return route.continue();
        });
        const page = await context.newPage(),
          errors: string[] = [];
        page.on("pageerror", e => errors.push(e.message));
        try {
          const url =
            kind === "main"
              ? BASE + "/"
              : "https://veterans.abilityvillage.com/";
          const response = await page.goto(url, {
            waitUntil: "domcontentloaded",
            timeout: 90000,
          });
          expect(response?.status()).toBe(200);
          const nav = page.getByTestId("footer-hub-navigation");
          await nav.waitFor({ timeout: 90000 });
          await expect
            .poll(async () => nav.locator("a").count(), { timeout: 10000 })
            .toBe(30);
          expect(await nav.locator("a:visible").count()).toBe(30);
          for (const hub of FOOTER_HUBS) {
            const link = nav.getByRole("link", { name: hub.name, exact: true });
            expect(await link.count()).toBe(1);
            expect(await link.getAttribute("href")).toBe(
              kind === "veterans" && hub.key === "veterans" ? "/" : hub.href
            );
            const shape = await link.evaluate(el => {
              const s = getComputedStyle(el),
                r = el.getBoundingClientRect();
              return {
                font: Number.parseFloat(s.fontSize),
                height: r.height,
                whiteSpace: s.whiteSpace,
                overflow: s.textOverflow,
              };
            });
            expect(shape.font).toBeGreaterThanOrEqual(16);
            expect(shape.height).toBeGreaterThanOrEqual(40);
            expect(shape.whiteSpace).not.toBe("nowrap");
            expect(shape.overflow).not.toBe("ellipsis");
          }
          const compact = await nav.evaluate(el => {
            const r = el.getBoundingClientRect(),
              groups = el.querySelector('[data-testid="footer-hub-groups"]');
            return {
              height: r.height,
              columns: groups
                ? getComputedStyle(groups).gridTemplateColumns.split(" ").length
                : 0,
            };
          });
          expect(compact.columns).toBeGreaterThanOrEqual(
            width >= 1280 ? 6 : width >= 768 ? 3 : 2
          );
          expect(compact.height).toBeLessThan(width >= 1280 ? 650 : width >= 768 ? 1050 : 1450);
          expect(
            await page
              .locator("footer")
              .evaluate(el => el.getBoundingClientRect().height)
          ).toBeLessThan(width >= 1280 ? 1500 : width >= 768 ? 1850 : 2450);
          expect(
            await page.evaluate(() => document.documentElement.scrollWidth)
          ).toBeLessThanOrEqual(width);
          const first = nav.locator("a").first();
          await first.focus();
          expect(
            await first.evaluate(el => el === document.activeElement)
          ).toBe(true);
          await page.keyboard.press("Tab");
          expect(
            await nav
              .locator("a")
              .nth(1)
              .evaluate(el => el === document.activeElement)
          ).toBe(true);
          const footer = page.locator("footer");
          expect(
            await footer
              .getByRole("link", { name: "Urgent support", exact: true })
              .getAttribute("href")
          ).toBe(
            kind === "main"
              ? "/crisis-support"
              : getHubWebsiteCrisisHref("veterans")
          );
          for (const name of ["Privacy", "Terms", "Accessibility"])
            expect(
              await footer.getByRole("link", { name, exact: true }).count()
            ).toBe(1);
          const logo = footer
            .getByTestId("ability-village-logo")
            .first()
            .locator("img");
          await logo.scrollIntoViewIfNeeded();
          await expect
            .poll(
              async () =>
                logo.evaluate(
                  (im: HTMLImageElement) => im.complete && im.naturalWidth > 0
                ),
              { timeout: 45000 }
            )
            .toBe(true);

          const details = footer.locator("details");
          if (await details.count()) {
            const firstDetail = details.first();
            expect(await firstDetail.getAttribute("open")).toBeNull();
            await firstDetail.locator("summary").focus();
            await page.keyboard.press("Enter");
            expect(await firstDetail.getAttribute("open")).not.toBeNull();
            await firstDetail.locator("summary").press("Enter");
            expect(await firstDetail.getAttribute("open")).toBeNull();
          }
          await nav.evaluate(el => el.scrollIntoView({ block: "start" }));
          await page.evaluate(() => window.scrollBy(0, -110));
          await page.screenshot({
            path: `${OUTPUT}/${LIVE ? "production" : "preview"}-compact-footer-${kind}-${width}.png`,
          });
          expect(errors).toEqual([]);
          console.log(
            "Compact footer geometry",
            kind,
            width,
            JSON.stringify(compact)
          );
        } finally {
          await context.unrouteAll({ behavior: "ignoreErrors" });
          await context.close();
        }
      }, 180000);
});

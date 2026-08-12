import { chromium } from "playwright-core";

const baseUrl = process.env.BASE_URL ?? "http://localhost:3000/";

const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

try {
  const page = await browser.newPage({
    viewport: { width: 384, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2.625,
  });
  await page.goto(baseUrl, { waitUntil: "domcontentloaded", timeout: 45_000 });
  const menu = page.getByRole("button", { name: /navigation menu/i });

  for (const checkpoint of ["loaded", "settled", "scrolled", "resized"]) {
    if (checkpoint === "settled") await page.waitForTimeout(4_000);
    if (checkpoint === "scrolled") await page.evaluate(() => window.scrollTo({ top: 650, behavior: "instant" }));
    if (checkpoint === "resized") await page.setViewportSize({ width: 360, height: 800 });
    await menu.waitFor({ state: "visible", timeout: 10_000 });
    const box = await menu.boundingBox();
    const layoutWidth = await page.evaluate(() => window.innerWidth);
    if (!box || box.x < 0 || box.x + box.width > layoutWidth) {
      throw new Error(`Hamburger is out of bounds at ${checkpoint}: ${JSON.stringify(box)}`);
    }
    console.log(`PASS ${checkpoint}: hamburger at x=${Math.round(box.x)}, width=${Math.round(box.width)}, layout=${layoutWidth}`);
  }

  const clickBox = await menu.boundingBox();
  const tapTarget = clickBox
    ? await page.evaluate(({ x, y }) => {
        const element = document.elementFromPoint(x, y);
        return element ? `${element.tagName}.${element.className}` : "none";
      }, { x: clickBox.x + clickBox.width / 2, y: clickBox.y + clickBox.height / 2 })
    : "none";
  console.log(`Tap target at hamburger center: ${tapTarget}`);
  if (!clickBox) throw new Error("Unable to locate the hamburger control for the touch check.");
  await page.touchscreen.tap(clickBox.x + clickBox.width / 2, clickBox.y + clickBox.height / 2);
  await page.locator("#mobile-navigation").waitFor({ state: "visible" });
  console.log("PASS production mobile hamburger opens navigation from a touch event.");
  await page.touchscreen.tap(clickBox.x + clickBox.width / 2, clickBox.y + clickBox.height / 2);
  await page.locator("#mobile-navigation").waitFor({ state: "hidden" });
  console.log("PASS production mobile hamburger closes navigation from a second touch event.");

  const desktop = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await desktop.goto(baseUrl, { waitUntil: "domcontentloaded", timeout: 45_000 });
  const desktopMenu = desktop.getByRole("button", { name: /navigation menu/i });
  if (await desktopMenu.isVisible()) throw new Error("Mobile hamburger is visible alongside desktop navigation.");
  console.log("PASS desktop navigation does not show the mobile hamburger.");
} finally {
  await browser.close();
}

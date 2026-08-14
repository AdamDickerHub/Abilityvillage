import { chromium } from "playwright-core";

const url = "https://abilityvillage.com/veterans/crisis-situations?live-mobile-check=d843a76b";
const requiredActions = [
  "Call 911",
  "Call 988, then press 1",
  "Text 838255",
  "Open crisis chat",
  "Call 877-424-3838",
  "See overseas numbers",
];

const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

try {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60_000 });
  await page.getByRole("heading", { name: "Emergency Veteran crisis hotline & text lines" }).waitFor({ timeout: 30_000 });
  for (const label of requiredActions) {
    await page.getByRole("link", { name: label, exact: true }).waitFor({ timeout: 10_000 });
  }
  const hasHorizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  if (hasHorizontalOverflow) throw new Error("The live mobile page has horizontal overflow.");
  await page.screenshot({ path: "/home/ubuntu/webdev-static-assets/live-veterans-hotline-mobile.png", fullPage: true });
  console.log(JSON.stringify({ url, viewport: "390x844", actionsVerified: requiredActions.length, horizontalOverflow: false }));
  await context.close();
} finally {
  await browser.close();
}

import { chromium } from "playwright-core";

const site = "https://abilityvillage.com";
const gardening = "/gardening";
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function verify() {
  const response = await fetch(`${site}${gardening}?utm_source=release-check`);
  const html = await response.text();
  const expectedImage = "https://abilityvillage.com/manus-storage/patrice_b89ac5c3.jpg";
  if (!response.ok || !html.includes("Gardening for Every Ability — Created with Patrice | Ability Village") || !html.includes(`<meta property="og:image" content="${expectedImage}" />`) || !html.includes(`<link rel="canonical" href="${site}${gardening}" />`)) {
    throw new Error("Gardening crawler metadata has not propagated.");
  }

  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${site}${gardening}`, { waitUntil: "domcontentloaded", timeout: 60_000 });
    await page.getByRole("heading", { name: "Grow something that feels possible." }).waitFor({ timeout: 20_000 });
    const checklist = page.getByRole("button", { name: /Choose one small growing space/i });
    await checklist.scrollIntoViewIfNeeded();
    if (await checklist.getAttribute("aria-pressed") !== "false") throw new Error("Unexpected persisted checklist state in clean production browser.");
    await checklist.click();
    if (await checklist.getAttribute("aria-pressed") !== "true") throw new Error("Production checklist does not update its pressed state.");
    if (await page.locator('a[href*="1GT2ThOc_Ol06eT6HxId29TW4y3X_f5e9"]').count() !== 1) throw new Error("Climate Season Navigator link is missing.");
    if (await page.locator('a[href*="16xckcdfg6q837NrIuf3HNM_pT5NPaq67"]').count() !== 1) throw new Error("Pop-Up Garden Checklist demonstration link is missing.");
    if (await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)) throw new Error("Mobile gardening page has horizontal overflow.");

    const home = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await home.goto(`${site}/`, { waitUntil: "domcontentloaded", timeout: 60_000 });
    await home.getByRole("heading", { name: "Gardening for Every Ability, created with Patrice" }).waitFor({ timeout: 20_000 });
    if (await home.locator('a[href="/gardening"]').count() < 1) throw new Error("Homepage gardening discovery link is missing.");
    await home.close();

    console.log(JSON.stringify({ crawlerMetadata: "confirmed", mobileChecklist: "interactive", demonstrationLinks: "confirmed", homepageDiscovery: "confirmed", mobileNoHorizontalOverflow: true }));
  } finally {
    await browser.close();
  }
}

let lastError = "";
for (let attempt = 1; attempt <= 8; attempt += 1) {
  try {
    await verify();
    process.exit(0);
  } catch (error) {
    lastError = error instanceof Error ? error.message : String(error);
    console.log(`Deployment not ready (attempt ${attempt}/8): ${lastError}`);
    if (attempt < 8) await sleep(30_000);
  }
}
console.error(`Production verification timed out: ${lastError}`);
process.exit(1);

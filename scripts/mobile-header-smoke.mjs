import { chromium } from "playwright-core";

const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

try {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } });
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  const trigger = page.getByRole("button", { name: "Open navigation menu" });
  await trigger.waitFor();
  await trigger.click();
  await page.locator("#mobile-navigation").waitFor();
  await page.locator("#mobile-navigation").getByRole("link", { name: "Conditions" }).waitFor();
  await page.getByRole("button", { name: "Close navigation menu" }).click();
  console.log("PASS mobile hamburger trigger is visible and opens/closes navigation.");
} finally {
  await browser.close();
}

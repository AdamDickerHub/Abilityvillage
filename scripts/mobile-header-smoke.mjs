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
  const panel = page.locator("#mobile-navigation");
  await panel.waitFor();
  await panel.getByRole("link", { name: "Conditions" }).waitFor();
  await page.waitForTimeout(20);
  if (!((await panel.getAttribute("class")) ?? "").includes("translate-x-0")) throw new Error("Mobile navigation did not reach its open slide state.");
  await page.getByRole("button", { name: "Close navigation menu" }).click();
  if (!((await panel.getAttribute("class")) ?? "").includes("translate-x-full")) throw new Error("Mobile navigation did not enter its closing slide state.");
  await panel.waitFor({ state: "detached" });
  console.log("PASS mobile hamburger trigger is visible and opens/closes navigation.");
} finally {
  await browser.close();
}

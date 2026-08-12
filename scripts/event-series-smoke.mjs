import { chromium } from "playwright-core";

const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto("http://localhost:3000/events", { waitUntil: "networkidle" });
  await page.getByPlaceholder(/Filter calendar events/i).fill("Santa Papa John");
  await page.getByText(/Storytime with Santa Papa John/i).first().waitFor();
  await page.getByText(/Online|Virtual/i).first().waitFor();
  console.log("PASS Storytime with Santa Papa John renders in the public calendar as an online event.");

  await page.goto("http://localhost:3000/events/60001", { waitUntil: "networkidle" });
  await page.getByText("Online — BeeKonnected").waitFor();
  await page.getByRole("link", { name: /Join Online Event/i }).first().waitFor();
  console.log("PASS Storytime detail shows Online — BeeKonnected and the BeeKonnected join action.");
} finally {
  await browser.close();
}

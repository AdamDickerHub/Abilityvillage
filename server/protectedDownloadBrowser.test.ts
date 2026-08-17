import { chromium } from "playwright-core";
import { expect, test } from "vitest";

test("a protected download prompts a guest to register and explains the automatic return", async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const context = await browser.newContext({ baseURL: "http://localhost:3000", viewport: { width: 390, height: 844 } });
  const page = await context.newPage();

  try {
    await page.goto("/flyer", { waitUntil: "domcontentloaded" });
    const downloadButton = page.getByRole("button", { name: "Download PDF" }).first();
    await downloadButton.waitFor();
    await downloadButton.click();
    const dialog = page.getByRole("dialog", { name: "Create a free account to download this resource" });
    await dialog.waitFor();
    expect(await dialog.getByText("return you to this download automatically", { exact: false }).count()).toBe(1);
    expect(await dialog.getByRole("button", { name: "Continue to registration" }).count()).toBe(1);
    await dialog.getByRole("button", { name: "Close registration prompt" }).click();
    expect(await page.getByRole("dialog").count()).toBe(0);
  } finally {
    await browser.close();
  }
}, 60_000);

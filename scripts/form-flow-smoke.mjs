import { chromium } from "playwright-core";

const baseUrl = process.env.FORM_TEST_BASE_URL ?? "http://localhost:3000";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const failures = [];

async function check(name, run) {
  try {
    await run();
    console.log(`PASS ${name}`);
  } catch (error) {
    failures.push(`${name}: ${error instanceof Error ? error.message : String(error)}`);
    console.error(`FAIL ${name}`);
  }
}

await check("IEP Prep Wizard progresses through all explicit steps", async () => {
  await page.goto(`${baseUrl}/iep-prep`, { waitUntil: "networkidle" });
  await page.getByPlaceholder(/Search conditions/i).fill("Autism");
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("heading", { name: /What age group/i }).waitFor();
  await page.getByRole("button", { name: /Ages 6–11/i }).click();
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("heading", { name: /What state/i }).waitFor();
  await page.locator("select").selectOption({ label: "New York" });
  await page.getByRole("button", { name: /Generate My Checklist/i }).click();
  await page.getByRole("heading", { name: /Your IEP Prep Checklist/i }).waitFor();
});

await check("Toolkit progresses through all explicit steps", async () => {
  await page.goto(`${baseUrl}/toolkit`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /Parent \/ Guardian/i }).click();
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("heading", { name: /What condition/i }).waitFor();
  await page.getByRole("button", { name: /Skip — not sure yet/i }).click();
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("heading", { name: /What age group/i }).waitFor();
  await page.getByRole("button", { name: /3–12/i }).click();
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("heading", { name: /Where are you located/i }).waitFor();
  await page.getByRole("button", { name: /United States/i }).click();
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("heading", { name: /What do you need most/i }).waitFor();
  await page.getByRole("button", { name: /Financial Help/i }).click();
  await page.getByRole("button", { name: /View My Toolkit/i }).click();
  await page.getByRole("heading", { name: /Your Personalized Toolkit/i }).waitFor();
});

await check("Listing application advances from listing type to basic information", async () => {
  await page.goto(`${baseUrl}/list-your-practice`, { waitUntil: "networkidle" });
  const choices = page.locator("main button").filter({ hasText: /Professional|Organization/i });
  await choices.first().click();
  await page.getByRole("button", { name: /Continue/i }).click();
  await page.getByText(/Basic Info/i).first().waitFor();
});

await check("Contact form validates and completes without saving test data", async () => {
  await page.goto(`${baseUrl}/contact`, { waitUntil: "networkidle" });
  const contactForm = page.getByRole("main").locator("form");
  await contactForm.getByPlaceholder("Your full name").fill("Form Flow Check");
  await contactForm.getByPlaceholder("your@email.com").fill("form-check@example.invalid");
  await contactForm.getByPlaceholder("Tell us how we can help...").fill("Automated completion-path verification.");
  await contactForm.locator('[name="websiteConfirm"]').evaluate((input) => {
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    setValue?.call(input, "automated-check");
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await contactForm.getByRole("button", { name: /Send Message/i }).click();
  await page.getByRole("main").getByText(/Your message is on its way/i).waitFor();
});

await browser.close();

if (failures.length) {
  console.error(`\n${failures.join("\n")}`);
  process.exit(1);
}

console.log("All form-flow smoke checks passed.");

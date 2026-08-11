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

await check("Contact form shows field-level required messages after an attempted submission", async () => {
  await page.goto(`${baseUrl}/contact`, { waitUntil: "networkidle" });
  await page.getByRole("main").getByRole("button", { name: /Send Message/i }).click();
  await page.getByText("Please enter your name.").waitFor();
  await page.getByText("Please enter your email address.").waitFor();
  await page.getByText("Please tell us how we can help.").waitFor();
});

await check("Toolkit saves incomplete progress and restores it on reload", async () => {
  await page.goto(`${baseUrl}/toolkit`, { waitUntil: "networkidle" });
  await page.evaluate(() => {
    localStorage.removeItem("abilityhub_toolkit");
    localStorage.removeItem("abilityhub_toolkit_draft");
  });
  await page.reload({ waitUntil: "networkidle" });
  await page.getByRole("button", { name: /Parent \/ Guardian/i }).click();
  await page.waitForTimeout(500);
  await page.reload({ waitUntil: "networkidle" });
  await page.getByText("Saved on this device").waitFor();
  await page.getByRole("button", { name: "Next" }).waitFor();
});

await check("Event submission shows inline required messages and reaches confirmation safely", async () => {
  await page.goto(`${baseUrl}/events/submit`, { waitUntil: "networkidle" });
  const eventForm = page.getByRole("main").locator("form");
  await eventForm.getByRole("button", { name: /Submit Event/i }).click();
  await page.getByText("Please enter an event title.").waitFor();
  await page.getByText("Please enter an email for your confirmation.").waitFor();
  await page.getByText("Please provide an event description.").waitFor();
  await page.getByText("Please choose a start date.").waitFor();

  await eventForm.getByPlaceholder(/Annual Autism Family Conference/i).fill("Form Flow Community Event");
  await eventForm.getByPlaceholder("you@example.com").fill("form-check@example.invalid");
  await eventForm.getByPlaceholder(/Describe the event/i).fill("This is a safe automated validation of the event submission flow.");
  await eventForm.locator('input[type="date"]').first().fill("2026-12-31");
  await eventForm.locator('[name="websiteConfirm"]').evaluate((input) => {
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    setValue?.call(input, "automated-check");
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await eventForm.getByRole("button", { name: /Submit Event/i }).click();
  await page.getByRole("heading", { name: /Event Submitted/i }).waitFor();
});

await check("Event RSVP reaches confirmation safely", async () => {
  await page.goto(`${baseUrl}/events/4`, { waitUntil: "networkidle" });
  const rsvpForm = page.getByRole("main").locator("form").first();
  await rsvpForm.getByPlaceholder("Your name").fill("Form Flow Check");
  await rsvpForm.getByPlaceholder("you@example.com").fill("form-check@example.invalid");
  await rsvpForm.locator('[name="websiteConfirm"]').evaluate((input) => {
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    setValue?.call(input, "automated-check");
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await rsvpForm.getByRole("button", { name: /Confirm RSVP/i }).click();
  await page.getByText(/Your RSVP is noted/i).waitFor();
});

await check("Native required fields receive visible inline feedback after RSVP submission", async () => {
  await page.goto(`${baseUrl}/events/4`, { waitUntil: "networkidle" });
  const rsvpForm = page.getByRole("main").locator("form").first();
  await rsvpForm.getByRole("button", { name: /Confirm RSVP/i }).click();
  await page.getByText("Please complete Full Name.").waitFor();
  await page.getByText("Please complete Email Address.").waitFor();
});

await browser.close();

if (failures.length) {
  console.error(`\n${failures.join("\n")}`);
  process.exit(1);
}

console.log("All form-flow smoke checks passed.");

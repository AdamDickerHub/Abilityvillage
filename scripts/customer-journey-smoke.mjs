import { chromium } from "playwright-core";

const baseUrl = "http://localhost:3000";
const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });

async function open(page, path) {
  await page.goto(`${baseUrl}${path}`, { waitUntil: "domcontentloaded", timeout: 30_000 });
  await page.locator("main").waitFor({ state: "visible", timeout: 15_000 });
}

try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

  await open(page, "/directory?condition=Autism%20Spectrum%20Disorder");
  const directorySearch = page.getByPlaceholder(/Search by name, condition, service/i);
  if (await directorySearch.inputValue() !== "Autism Spectrum Disorder") throw new Error("Directory did not apply the condition query parameter.");
  console.log("PASS directory applies condition discovery links.");

  await open(page, "/directory?specialty=Speech%20Therapy");
  if (await directorySearch.inputValue() !== "Speech Therapy") throw new Error("Directory did not apply the specialty query parameter.");
  await open(page, "/directory?type=orgs");
  if (await directorySearch.inputValue() !== "") throw new Error("Generic directory type link should not create a restrictive text search.");
  console.log("PASS directory applies specialty links and preserves generic directory browsing.");

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await open(mobile, "/conditions/autism-spectrum-disorder");
  await mobile.getByRole("button", { name: /share this page/i }).waitFor({ state: "visible" });
  console.log("PASS condition share control is available on mobile.");

  await open(page, "/events/2");
  if (await page.getByText(/RSVP for this event/i).count()) throw new Error("Virtual event incorrectly shows an RSVP form.");
  await page.getByText(/Online Event/i).first().waitFor({ state: "visible" });
  console.log("PASS virtual event uses join flow instead of RSVP.");

  await open(page, "/community/ask?q=30001");
  await page.getByText(/Back to all questions/i).waitFor({ state: "visible" });
  console.log("PASS shared Community Q&A URL opens the referenced question.");

  await open(page, "/benefits-calculator");
  await page.getByRole("button", { name: /United States/i }).click();
  await page.getByRole("button", { name: /18–25 years/i }).click();
  await page.getByRole("button", { name: /Skip/i }).click();
  await page.getByRole("button", { name: /Under \$15,000/i }).click();
  await page.getByRole("button", { name: "2" }).click();
  await page.getByRole("button", { name: /Yes, I have documentation/i }).click();
  await page.getByText(/Supplemental Security Income/i).first().waitFor({ state: "visible" });
  console.log("PASS Benefits Calculator returns matched USA eligibility results.");

  const sharedSchools = [{ name: "Oakwood Inclusive Academy", district: "North District", location: "Springfield", notes: "Tour scheduled", checked: ["s1", "s6"] }];
  const comparisonToken = Buffer.from(encodeURIComponent(JSON.stringify(sharedSchools))).toString("base64");
  await open(page, `/education/school-questions-checklist?cmp=${encodeURIComponent(comparisonToken)}`);
  await page.waitForFunction(() => Array.from(document.querySelectorAll("input")).some((input) => input.value === "Oakwood Inclusive Academy"));
  await page.getByRole("button", { name: /Hide Compare/i }).waitFor({ state: "visible" });
  console.log("PASS shared school comparison links restore their comparison data.");

  const authPage = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await open(authPage, "/");
  await authPage.getByRole("button", { name: /^sign in$/i }).click();
  await authPage.waitForURL(/oauth|login|portal/i, { timeout: 20_000 });
  console.log("PASS sign-in entry starts the configured registration and authentication journey.");
  await authPage.close();

  for (const path of ["/", "/conditions", "/events", "/community/ask", "/contact", "/account", "/iep-prep", "/toolkit", "/benefits-calculator", "/letter-of-intent"]) {
    await open(page, path);
    if (await page.locator("main").count() !== 1) throw new Error(`Missing main content for ${path}`);
  }
  console.log("PASS core public routes render main content.");
} finally {
  await browser.close();
}

import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { injectRouteCanonical } from "./_core/vite";

const root = process.cwd();
const page = readFileSync(resolve(root, "client/src/pages/womens/PostpartumSupport.tsx"), "utf8");
const healthHub = readFileSync(resolve(root, "client/src/pages/HealthHubs.tsx"), "utf8");
const app = readFileSync(resolve(root, "client/src/App.tsx"), "utf8");
const conditions = readFileSync(resolve(root, "client/src/data/conditions.ts"), "utf8");
const baseDocument = readFileSync(resolve(root, "client/index.html"), "utf8");

describe("Women’s Health postpartum support", () => {
  it("keeps urgent maternal escalation and current maternal mental-health support visible", () => {
    expect(page).toContain("Urgent maternal warning signs can happen during pregnancy and in the year after delivery.");
    expect(page).toContain("For immediate danger or a medical emergency, call 911");
    expect(page).toContain("tel:18338526262");
    expect(page).toContain("1-833-TLC-MAMA");
    expect(page).toContain("Postpartum psychosis is an emergency");
    expect(page).toContain("Call or text 988");
  });

  it("adds PSI as a non-emergency postpartum support and referral route with its official English and Spanish contacts", () => {
    expect(page).toContain("Postpartum Support International");
    expect(page).toContain("PSI’s HelpLine connects people with information, encouragement, and resources near them.");
    expect(page).toContain("It is helpful when you want support navigating postpartum mental-health concerns, but it does not handle emergencies.");
    expect(page).toContain("1-800-944-4773 (4PPD)");
    expect(page).toContain("800-944-4773");
    expect(page).toContain("971-203-7773");
    expect(page).toContain("https://postpartum.net/get-help/psi-helpline/");
    expect(healthHub).toContain("Postpartum Support International (PSI) HelpLine");
    expect(healthHub).toContain("PSI is not a crisis line.");
  });

  it("adds recovery, feeding, newborn safe-sleep, disability-access, and family-support pathways without presenting a diagnosis", () => {
    for (const phrase of [
      "Body recovery and follow-up",
      "Feeding support without pressure",
      "Newborn safety and sleep",
      "Ask for accessible equipment, transfer support, communication access",
      "Bring partners, family, disability supports, and practical needs into the plan",
      "This guide is for general education and support navigation.",
    ]) expect(page).toContain(phrase);
  });

  it("uses source-linked guidance and routes the hub to the new guide", () => {
    expect(page).toContain('title="Postpartum & New Family Support Guide"');
    expect(page).not.toContain('title="Postpartum & New Family Support Guide | Ability Village"');
    expect(page).toContain("https://www.cdc.gov/hearher/maternal-warning-signs/index.html");
    expect(page).toContain("https://mchb.hrsa.gov/programs-impact/national-maternal-mental-health-hotline");
    expect(page).toContain("https://www.cdc.gov/sudden-infant-death/sleep-safely/index.html");
    expect(app).toContain('path="/womens-health/postpartum"');
    expect(healthHub).toContain('href="/womens-health/postpartum"');
    expect(healthHub).toContain("Postpartum &amp; new family support");
  });

  it("keeps the maternal hotline label and phone target aligned with current HRSA contact information", () => {
    expect(conditions).toContain("1-833-TLC-MAMA (1-833-852-6262)");
    expect(conditions).toContain("tel:18338526262");
    expect(conditions).not.toContain("18339435746");
  });

  it("delivers postpartum page metadata before the client application loads", () => {
    const html = injectRouteCanonical(baseDocument, "/womens-health/postpartum?utm_source=family");
    expect(html).toContain("Postpartum &amp; New Family Support Guide | Ability Village");
    expect(html).toContain("urgent maternal warning signs");
    expect(html).toContain('<link rel="canonical" href="https://abilityvillage.com/womens-health/postpartum" />');
  });
});

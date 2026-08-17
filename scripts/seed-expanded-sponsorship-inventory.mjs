import { readFileSync } from "node:fs";
import mysql from "mysql2/promise";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("DATABASE_URL is required to seed sponsorship inventory.");

const conditionSource = readFileSync(new URL("../client/src/data/conditions.ts", import.meta.url), "utf8");
const conditionPattern = /slug:\s*"([^"]+)",\s*name:\s*"([^"]+)",[\s\S]*?category:\s*"([^"]+)"/g;
const conditions = [...conditionSource.matchAll(conditionPattern)].map(([, slug, name, category]) => ({ slug, name, category }));

const guideRows = [
  ["getting-started-guide", "Getting Started Guide Partner", "/guides/getting-started", "guide", false],
  ["using-ability-village-guide", "Using Ability Village Guide Partner", "/guides/using-ability-village", "guide", false],
  ["legal-advocacy-navigator-guide", "Legal & Advocacy Navigator Partner", "/advocates/legal-navigator", "legal", true],
  ["taxes-credits-records-guide", "Taxes, Credits & Records Guide Partner", "/guides/taxes-credits-records", "financial", true],
  ["communication-choices-guide", "Communication Choices Guide Partner", "/guides/communication-choices", "guide", false],
  ["community-health-centers-guide", "Community Health Centers Guide Partner", "/guides/community-health-centers", "guide", false],
  ["employment-readiness-guide", "Employment Readiness Guide Partner", "/employment/readiness", "guide", false],
  ["international-rights-benefits-guide", "International Rights & Benefits Guide Partner", "/guides/international-rights", "legal", true],
  ["puberty-body-changes-guide", "Puberty & Body-Changes Guide Partner", "/guides/puberty-support", "guide", false],
  ["medical-educational-disability-guide", "Medical vs Educational Disability Guide Partner", "/guides/medical-vs-educational-disability", "guide", false],
  ["benefits-guide-partner", "Disability Benefits Guide Partner", "/benefits-guide", "financial", true],
  ["benefits-appeal-readiness-partner", "Benefits Appeal Readiness Toolkit Partner", "/benefits/appeal-readiness", "financial", true],
  ["benefits-calculator-partner", "Benefits Calculator Partner", "/benefits-calculator", "financial", true],
  ["financial-benefits-partner", "Financial Benefits Resource Partner", "/financial-benefits", "financial", true],
  ["funding-federal-guide", "Federal Funding Guide Partner", "/funding/federal", "financial", true],
  ["funding-states-guide", "State-by-State Funding Guide Partner", "/funding/states", "financial", true],
  ["funding-waivers-guide", "Medicaid Waivers Guide Partner", "/funding/waivers", "financial", true],
  ["funding-able-trusts-guide", "ABLE Accounts & Special Needs Trusts Guide Partner", "/funding/able-trusts", "financial", true],
  ["funding-grants-guide", "Grants & Scholarships Guide Partner", "/funding/grants", "financial", true],
  ["funding-canada-guide", "Canada Funding Guide Partner", "/funding/canada", "financial", true],
  ["funding-uk-europe-guide", "UK & Europe Funding Guide Partner", "/funding/uk-europe", "financial", true],
  ["advocates-iep-resource", "IEP Advocacy Resource Partner", "/advocates/iep", "legal", true],
  ["advocates-ada-resource", "ADA Rights Resource Partner", "/advocates/ada", "legal", true],
  ["advocates-employment-resource", "Employment Rights Resource Partner", "/advocates/employment", "legal", true],
  ["advocates-housing-resource", "Housing Rights Resource Partner", "/advocates/housing", "legal", true],
  ["advocates-legal-aid-resource", "Legal Aid Resource Partner", "/advocates/legal-aid", "legal", true],
  ["education-school-options-guide", "School Options Guide Partner", "/education/school-options-guide", "guide", false],
  ["veterans-benefits-guide", "Veterans Benefits Guide Partner", "/veterans/benefits-guide", "financial", true],
  ["veterans-benefits-back-pay-guide", "Veterans Back Pay Guide Partner", "/veterans/benefits-back-pay", "financial", true],
];

const standardRules = JSON.stringify({ approval: "required", advertiserReview: "All creative, claims, destinations, and availability dates require administrator approval before display.", density: "One sponsor maximum per placement." });
const sensitiveRules = JSON.stringify({ approval: "heightened", advertiserReview: "Mandatory administrator review. No legal, financial, benefits, eligibility, treatment, outcome, or crisis claims. No pressure tactics, lead capture, or misleading endorsements.", density: "One sponsor maximum per placement; never shown alongside crisis instructions." });

const connection = await mysql.createConnection(databaseUrl);
let seeded = 0;

const upsert = async (row) => {
  const [slug, label, description, tier, inventoryType, placementType, targetPath, pageType, conditionKey, categoryKey, sensitive, priceCents, configuration] = row;
  await connection.execute(
    `INSERT INTO sponsorship_inventory
      (slug,label,description,tier,inventory_type,placement_type,target_path,page_type,condition_key,category_key,sensitive,enabled,max_sponsors,duration_days,price_cents,currency,configuration)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
     ON DUPLICATE KEY UPDATE
       label=VALUES(label), description=VALUES(description), tier=VALUES(tier), inventory_type=VALUES(inventory_type), placement_type=VALUES(placement_type), target_path=VALUES(target_path), page_type=VALUES(page_type), condition_key=VALUES(condition_key), category_key=VALUES(category_key), sensitive=VALUES(sensitive), max_sponsors=VALUES(max_sponsors), duration_days=VALUES(duration_days), price_cents=VALUES(price_cents), currency=VALUES(currency), configuration=VALUES(configuration), updated_at=NOW()`,
    [slug, label, description, tier, inventoryType, placementType, targetPath, pageType, conditionKey, categoryKey, sensitive, true, 1, 30, priceCents, "usd", configuration],
  );
  seeded += 1;
};

for (const condition of conditions) {
  const sensitive = condition.category === "mental-health";
  await upsert([
    `condition-${condition.slug}-supporting-partner`,
    `${condition.name} Condition Page Partner`,
    `A single approved supporting-partner placement on Ability Village’s ${condition.name} condition guide.`,
    "B", "condition", "supporting_partner", `/conditions/${condition.slug}`, "condition", condition.slug, condition.category,
    sensitive, 14900, sensitive ? sensitiveRules : standardRules,
  ]);
}

for (const [slug, label, targetPath, category, sensitive] of guideRows) {
  await upsert([
    slug,
    label,
    `A single approved resource placement associated with the Ability Village page at ${targetPath}.`,
    sensitive ? "B" : "C", sensitive ? "resource" : "guide", "supporting_partner", targetPath, category, null, category,
    sensitive, sensitive ? 19900 : 14900, sensitive ? sensitiveRules : standardRules,
  ]);
}

await connection.end();
console.log(JSON.stringify({ conditionInventory: conditions.length, guideAndResourceInventory: guideRows.length, totalUpserts: seeded }, null, 2));

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const baseSource = fs.readFileSync(path.join(root, "client/src/data/conditions.ts"), "utf8");
const extendedSource = fs.readFileSync(path.join(root, "client/src/data/conditionsExtended.ts"), "utf8");

function conditionBlocks(source) {
  const starts = [...source.matchAll(/\n\s*,?\s*\{\n\s+slug: "([^"]+)"/g)];
  return starts.map((match, index) => {
    const end = starts[index + 1]?.index ?? source.length;
    return { slug: match[1], source: source.slice(match.index, end) };
  });
}

const coreFields = ["overview", "symptoms", "diagnosis", "treatments", "resources", "relatedConditions"];
const base = conditionBlocks(baseSource);
const extended = conditionBlocks(extendedSource);
const extendedBySlug = new Map(extended.map(item => [item.slug, item.source]));

const rawRecords = base.map(item => {
  const name = item.source.match(/\n    name: "([^"]+)"/)?.[1] ?? item.slug;
  const missingCore = coreFields.filter(field => !new RegExp(`\\n    ${field}:`).test(item.source));
  const extendedBlock = extendedBySlug.get(item.slug) ?? "";
  return {
    slug: item.slug,
    name,
    coreComplete: missingCore.length === 0,
    missingCore,
    hasExtendedRecord: Boolean(extendedBlock),
    hasFinancialBenefits: /\n    financialBenefits:/.test(extendedBlock),
    hasSchoolRights: /\n    schoolRights:/.test(extendedBlock),
    hasTherapyGuide: /\n    therapyGuide:/.test(extendedBlock),
    hasFaq: /\n    faq:/.test(extendedBlock),
    hasDailyLiving: /\n    dailyLiving:/.test(extendedBlock),
    hasAffiliateBooks: /\n    affiliateBooks:/.test(extendedBlock),
  };
});

const duplicates = [...rawRecords.reduce((groups, record) => {
  const normalized = record.name.toLowerCase().replace(/\s*\([^)]*\)/g, "").trim();
  const current = groups.get(normalized) ?? [];
  current.push({ slug: record.slug, name: record.name });
  groups.set(normalized, current);
  return groups;
}, new Map()).entries()]
  .filter(([, entries]) => entries.length > 1)
  .map(([name, entries]) => ({ name, entries }));

// Mirrors the catalog's public condition de-duplication: retain the last and
// most complete record for a normalized condition name.
const records = Array.from(rawRecords.reduce((catalog, record) => {
  const normalized = record.name.toLowerCase().replace(/\s*\([^)]*\)/g, "").trim();
  catalog.set(normalized, record);
  return catalog;
}, new Map()).values());

const count = predicate => records.filter(predicate).length;
const result = {
  generatedAt: new Date().toISOString(),
  rawCatalogRecords: rawRecords.length,
  totalConditions: records.length,
  coreComplete: count(record => record.coreComplete),
  extendedRecords: count(record => record.hasExtendedRecord),
  financialBenefits: count(record => record.hasFinancialBenefits),
  schoolRights: count(record => record.hasSchoolRights),
  therapyGuides: count(record => record.hasTherapyGuide),
  faq: count(record => record.hasFaq),
  dailyLiving: count(record => record.hasDailyLiving),
  affiliateBooks: count(record => record.hasAffiliateBooks),
  coreIncompleteSlugs: records.filter(record => !record.coreComplete).map(record => ({ slug: record.slug, missingCore: record.missingCore })),
  nonExtendedSlugs: records.filter(record => !record.hasExtendedRecord).map(record => record.slug),
  duplicateNames: duplicates,
  records,
};

fs.writeFileSync(path.join(root, "condition-baseline-audit.json"), `${JSON.stringify(result, null, 2)}\n`);
console.log(JSON.stringify({
  totalConditions: result.totalConditions,
  coreComplete: result.coreComplete,
  extendedRecords: result.extendedRecords,
  financialBenefits: result.financialBenefits,
  schoolRights: result.schoolRights,
  therapyGuides: result.therapyGuides,
  faq: result.faq,
  dailyLiving: result.dailyLiving,
  affiliateBooks: result.affiliateBooks,
  coreIncomplete: result.coreIncompleteSlugs.length,
  nonExtended: result.nonExtendedSlugs.length,
  duplicateNames: result.duplicateNames,
}, null, 2));

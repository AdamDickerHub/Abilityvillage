export const NY_DENTAL_WORKBOOK_PATH = "/dentistry/new-york";
export const NY_DENTAL_WORKBOOK_COLLECTION = "ny-dental-workbook" as const;
export const NY_DENTAL_WORKBOOK_SOURCE_PREFIX = "ny-dental-workbook:2026-11-02:";
export const NY_DENTAL_WORKBOOK_REVIEW_DATE = "2026-11-02";
export const NY_DENTAL_WORKBOOK_APPROVAL_DATE = "2026-11-06";
export const NY_DENTAL_WORKBOOK_TITLE = "New York Special-Needs Dental Directory";
export const NY_DENTAL_WORKBOOK_DESCRIPTION = "Explore Ability Village’s approved New York dental workbook collection by needs category, location and source-reported details. Includes practices, programs and locations—not a certification of care fit or current availability.";
export const NY_DENTAL_CATEGORIES = [
  { id: "developmental-intellectual", label: "Developmental and intellectual disabilities", tab: "Developmental and intellectual" },
  { id: "physical", label: "Physical disabilities", tab: "Physical disabilities" },
  { id: "neurological", label: "Neurological conditions", tab: "Neurological conditions" },
  { id: "cognitive", label: "Cognitive conditions", tab: "Cognitive conditions" },
  { id: "sensory-communication", label: "Sensory and communication needs", tab: "Sensory and communication" },
  { id: "complex-medical", label: "Complex medical needs", tab: "Complex medical needs" },
  { id: "general", label: "General special needs — category unconfirmed", tab: "General special needs" },
] as const;
export type NyDentalCategoryId = typeof NY_DENTAL_CATEGORIES[number]["id"];
export type NyDentalEvidence = "Provider-reported" | "Directory-listed" | "Unconfirmed";
export type NyDentalPublishedOption = "yes" | "no" | "unknown";
export type NyDentalAge = "children" | "teens" | "adults" | "seniors" | "unknown";
export interface NyDentalWorkbookRecord {
  workbookId: string;
  sourceId: string;
  name: string;
  location: string;
  county: string;
  ageLabel: string;
  ages: NyDentalAge[];
  specificNeeds: string[];
  evidence: Record<NyDentalCategoryId, NyDentalEvidence>;
  categories: NyDentalCategoryId[];
  phone: string;
  website: string;
  websiteKind: "provider" | "directory";
  sourceUrls: string[];
  directoryUrls: string[];
  accessSedationLabel: string;
  wheelchairAccess: NyDentalPublishedOption;
  sedation: NyDentalPublishedOption;
  newPatientLabel: string;
  newPatients: NyDentalPublishedOption;
  recordType: string;
  evidenceNotes: string;
  workbookReviewed: string;
  insurance: "unknown";
  telehealth: "unknown";
}
export interface NyDentalWorkbookFilters {
  category?: NyDentalCategoryId | "all";
  query?: string;
  location?: string;
  county?: string;
  specificNeed?: string;
  evidence?: "all" | "provider" | "directory";
  age?: NyDentalAge | "all";
  wheelchairAccess?: NyDentalPublishedOption | "all";
  sedation?: NyDentalPublishedOption | "all";
  newPatients?: NyDentalPublishedOption | "all";
  insurance?: string;
  telehealth?: NyDentalPublishedOption | "all";
  offset?: number;
  limit?: number;
  sort?: "name" | "name-desc";
}
export interface NyDentalWorkbookResult extends NyDentalWorkbookRecord {
  listingId: number;
}
export function isNyDentalWorkbookSourceId(value: unknown): value is string {
  return typeof value === "string" && /^ny-dental-workbook:2026-11-02:NY-\d{3}$/.test(value);
}
export function matchesNyDentalWorkbookRecord(record: NyDentalWorkbookRecord, filters: NyDentalWorkbookFilters, omit?: "category"): boolean {
  if (omit !== "category" && filters.category && filters.category !== "all" && !record.categories.includes(filters.category)) return false;
  const normalizedQuery = filters.query?.trim().toLowerCase();
  if (normalizedQuery && ![record.name, record.recordType, ...record.specificNeeds].some(value => value.toLowerCase().includes(normalizedQuery))) return false;
  const location = filters.location?.trim().toLowerCase();
  if (location && !record.location.toLowerCase().includes(location)) return false;
  if (filters.county && filters.county !== "all" && record.county !== filters.county) return false;
  if (filters.specificNeed && filters.specificNeed !== "all" && !record.specificNeeds.some(need => need.toLowerCase() === filters.specificNeed!.trim().toLowerCase())) return false;
  if (filters.evidence && filters.evidence !== "all") {
    const expected = filters.evidence === "provider" ? "Provider-reported" : "Directory-listed";
    if (filters.category && filters.category !== "all" && filters.category !== "general") {
      if (record.evidence[filters.category] !== expected) return false;
    } else if (!Object.values(record.evidence).includes(expected)) return false;
  }
  if (filters.age && filters.age !== "all" && !record.ages.includes(filters.age)) return false;
  if (filters.wheelchairAccess && filters.wheelchairAccess !== "all" && record.wheelchairAccess !== filters.wheelchairAccess) return false;
  if (filters.sedation && filters.sedation !== "all" && record.sedation !== filters.sedation) return false;
  if (filters.newPatients && filters.newPatients !== "all" && record.newPatients !== filters.newPatients) return false;
  if (filters.insurance && !["all", "unknown"].includes(filters.insurance)) return false;
  if (filters.telehealth && !["all", "unknown"].includes(filters.telehealth)) return false;
  return true;
}

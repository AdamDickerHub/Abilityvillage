/**
 * geoData.ts — Shared geographic data for country → state/province/region filters.
 * Used by OrgFilterBar and DirectoryFilter to power cascading location filters.
 */

export interface GeoRegion {
  code: string;       // ISO or short code, e.g. "CA", "ON", "ENG"
  name: string;       // Display name, e.g. "California", "Ontario", "England"
  country: string;    // Parent country key, e.g. "USA", "Canada"
}

export interface GeoCountry {
  key: string;        // Filter key matching OrgItem.region, e.g. "USA"
  label: string;      // Display label, e.g. "USA"
  flag: string;       // Emoji flag
  regions: GeoRegion[];
}

export const GEO_DATA: GeoCountry[] = [
  {
    key: "USA",
    label: "USA",
    flag: "🇺🇸",
    regions: [
      { code: "AL", name: "Alabama", country: "USA" },
      { code: "AK", name: "Alaska", country: "USA" },
      { code: "AZ", name: "Arizona", country: "USA" },
      { code: "AR", name: "Arkansas", country: "USA" },
      { code: "CA", name: "California", country: "USA" },
      { code: "CO", name: "Colorado", country: "USA" },
      { code: "CT", name: "Connecticut", country: "USA" },
      { code: "DE", name: "Delaware", country: "USA" },
      { code: "FL", name: "Florida", country: "USA" },
      { code: "GA", name: "Georgia", country: "USA" },
      { code: "HI", name: "Hawaii", country: "USA" },
      { code: "ID", name: "Idaho", country: "USA" },
      { code: "IL", name: "Illinois", country: "USA" },
      { code: "IN", name: "Indiana", country: "USA" },
      { code: "IA", name: "Iowa", country: "USA" },
      { code: "KS", name: "Kansas", country: "USA" },
      { code: "KY", name: "Kentucky", country: "USA" },
      { code: "LA", name: "Louisiana", country: "USA" },
      { code: "ME", name: "Maine", country: "USA" },
      { code: "MD", name: "Maryland", country: "USA" },
      { code: "MA", name: "Massachusetts", country: "USA" },
      { code: "MI", name: "Michigan", country: "USA" },
      { code: "MN", name: "Minnesota", country: "USA" },
      { code: "MS", name: "Mississippi", country: "USA" },
      { code: "MO", name: "Missouri", country: "USA" },
      { code: "MT", name: "Montana", country: "USA" },
      { code: "NE", name: "Nebraska", country: "USA" },
      { code: "NV", name: "Nevada", country: "USA" },
      { code: "NH", name: "New Hampshire", country: "USA" },
      { code: "NJ", name: "New Jersey", country: "USA" },
      { code: "NM", name: "New Mexico", country: "USA" },
      { code: "NY", name: "New York", country: "USA" },
      { code: "NC", name: "North Carolina", country: "USA" },
      { code: "ND", name: "North Dakota", country: "USA" },
      { code: "OH", name: "Ohio", country: "USA" },
      { code: "OK", name: "Oklahoma", country: "USA" },
      { code: "OR", name: "Oregon", country: "USA" },
      { code: "PA", name: "Pennsylvania", country: "USA" },
      { code: "RI", name: "Rhode Island", country: "USA" },
      { code: "SC", name: "South Carolina", country: "USA" },
      { code: "SD", name: "South Dakota", country: "USA" },
      { code: "TN", name: "Tennessee", country: "USA" },
      { code: "TX", name: "Texas", country: "USA" },
      { code: "UT", name: "Utah", country: "USA" },
      { code: "VT", name: "Vermont", country: "USA" },
      { code: "VA", name: "Virginia", country: "USA" },
      { code: "WA", name: "Washington", country: "USA" },
      { code: "WV", name: "West Virginia", country: "USA" },
      { code: "WI", name: "Wisconsin", country: "USA" },
      { code: "WY", name: "Wyoming", country: "USA" },
      { code: "DC", name: "Washington D.C.", country: "USA" },
    ],
  },
  {
    key: "Canada",
    label: "Canada",
    flag: "🇨🇦",
    regions: [
      { code: "AB", name: "Alberta", country: "Canada" },
      { code: "BC", name: "British Columbia", country: "Canada" },
      { code: "MB", name: "Manitoba", country: "Canada" },
      { code: "NB", name: "New Brunswick", country: "Canada" },
      { code: "NL", name: "Newfoundland & Labrador", country: "Canada" },
      { code: "NS", name: "Nova Scotia", country: "Canada" },
      { code: "NT", name: "Northwest Territories", country: "Canada" },
      { code: "NU", name: "Nunavut", country: "Canada" },
      { code: "ON", name: "Ontario", country: "Canada" },
      { code: "PE", name: "Prince Edward Island", country: "Canada" },
      { code: "QC", name: "Quebec", country: "Canada" },
      { code: "SK", name: "Saskatchewan", country: "Canada" },
      { code: "YT", name: "Yukon", country: "Canada" },
    ],
  },
  {
    key: "UK",
    label: "UK",
    flag: "🇬🇧",
    regions: [
      { code: "ENG", name: "England", country: "UK" },
      { code: "SCT", name: "Scotland", country: "UK" },
      { code: "WLS", name: "Wales", country: "UK" },
      { code: "NIR", name: "Northern Ireland", country: "UK" },
      // England regions
      { code: "LON", name: "London", country: "UK" },
      { code: "SE", name: "South East", country: "UK" },
      { code: "SW", name: "South West", country: "UK" },
      { code: "EE", name: "East of England", country: "UK" },
      { code: "EM", name: "East Midlands", country: "UK" },
      { code: "WM", name: "West Midlands", country: "UK" },
      { code: "YH", name: "Yorkshire & Humber", country: "UK" },
      { code: "NW", name: "North West", country: "UK" },
      { code: "NE", name: "North East", country: "UK" },
    ],
  },
  {
    key: "Australia",
    label: "Australia",
    flag: "🇦🇺",
    regions: [
      { code: "ACT", name: "Australian Capital Territory", country: "Australia" },
      { code: "NSW", name: "New South Wales", country: "Australia" },
      { code: "NT",  name: "Northern Territory", country: "Australia" },
      { code: "QLD", name: "Queensland", country: "Australia" },
      { code: "SA",  name: "South Australia", country: "Australia" },
      { code: "TAS", name: "Tasmania", country: "Australia" },
      { code: "VIC", name: "Victoria", country: "Australia" },
      { code: "WA",  name: "Western Australia", country: "Australia" },
    ],
  },
  {
    key: "Europe",
    label: "Europe",
    flag: "🇪🇺",
    regions: [
      { code: "AT", name: "Austria", country: "Europe" },
      { code: "BE", name: "Belgium", country: "Europe" },
      { code: "BG", name: "Bulgaria", country: "Europe" },
      { code: "HR", name: "Croatia", country: "Europe" },
      { code: "CY", name: "Cyprus", country: "Europe" },
      { code: "CZ", name: "Czech Republic", country: "Europe" },
      { code: "DK", name: "Denmark", country: "Europe" },
      { code: "EE", name: "Estonia", country: "Europe" },
      { code: "FI", name: "Finland", country: "Europe" },
      { code: "FR", name: "France", country: "Europe" },
      { code: "DE", name: "Germany", country: "Europe" },
      { code: "GR", name: "Greece", country: "Europe" },
      { code: "HU", name: "Hungary", country: "Europe" },
      { code: "IE", name: "Ireland", country: "Europe" },
      { code: "IT", name: "Italy", country: "Europe" },
      { code: "LV", name: "Latvia", country: "Europe" },
      { code: "LT", name: "Lithuania", country: "Europe" },
      { code: "LU", name: "Luxembourg", country: "Europe" },
      { code: "MT", name: "Malta", country: "Europe" },
      { code: "NL", name: "Netherlands", country: "Europe" },
      { code: "PL", name: "Poland", country: "Europe" },
      { code: "PT", name: "Portugal", country: "Europe" },
      { code: "RO", name: "Romania", country: "Europe" },
      { code: "SK", name: "Slovakia", country: "Europe" },
      { code: "SI", name: "Slovenia", country: "Europe" },
      { code: "ES", name: "Spain", country: "Europe" },
      { code: "SE", name: "Sweden", country: "Europe" },
      { code: "NO", name: "Norway", country: "Europe" },
      { code: "CH", name: "Switzerland", country: "Europe" },
    ],
  },
];

/** Look up a country entry by its key (e.g. "USA") */
export function getCountry(key: string): GeoCountry | undefined {
  return GEO_DATA.find((c) => c.key === key);
}

/** Get all region names for a country key */
export function getRegions(countryKey: string): GeoRegion[] {
  return getCountry(countryKey)?.regions ?? [];
}

/**
 * Given an org's region string (e.g. "🇺🇸 USA — California"),
 * extract the country key and optional state/province name.
 */
export function parseOrgRegion(region: string): { country: string; state?: string } {
  // Strip flag emoji
  const clean = region.replace(/[\uD83C][\uDDE0-\uDDFF]/g, "").trim();
  // Split on " — " or " - " separator
  const parts = clean.split(/\s[—\-]\s/);
  const country = parts[0].trim();
  const state = parts[1]?.trim();
  return { country, state };
}

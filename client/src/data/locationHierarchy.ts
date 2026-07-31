/**
 * Cascading location hierarchy for the top-bar location selector.
 * Structure: Region → Level-2 (province/state/country) → Level-3 (county/city/region)
 *
 * Level-3 is only shown for USA (cities within state) and UK (counties within country).
 * Canada, Europe, and other regions stop at Level-2.
 */

export interface LocationLevel {
  value: string;
  label: string;
  flag?: string;
}

export interface LocationHierarchy {
  region: string;
  level2Label: string;        // e.g. "Province", "State", "Country", "Region"
  level3Label?: string;       // e.g. "City", "County" — only if a third level exists
  level2: LocationLevel[];
  level3?: Record<string, LocationLevel[]>; // keyed by level2 value
}

// ─── CANADA — Provinces & Territories ────────────────────────────────────────
export const CANADA: LocationHierarchy = {
  region: "canada",
  level2Label: "Province / Territory",
  level2: [
    { value: "AB", label: "Alberta", flag: "🍁" },
    { value: "BC", label: "British Columbia", flag: "🍁" },
    { value: "MB", label: "Manitoba", flag: "🍁" },
    { value: "NB", label: "New Brunswick", flag: "🍁" },
    { value: "NL", label: "Newfoundland & Labrador", flag: "🍁" },
    { value: "NS", label: "Nova Scotia", flag: "🍁" },
    { value: "NT", label: "Northwest Territories", flag: "🍁" },
    { value: "NU", label: "Nunavut", flag: "🍁" },
    { value: "ON", label: "Ontario", flag: "🍁" },
    { value: "PE", label: "Prince Edward Island", flag: "🍁" },
    { value: "QC", label: "Québec", flag: "🍁" },
    { value: "SK", label: "Saskatchewan", flag: "🍁" },
    { value: "YT", label: "Yukon", flag: "🍁" },
  ],
};

// ─── USA — States ─────────────────────────────────────────────────────────────
export const USA: LocationHierarchy = {
  region: "usa",
  level2Label: "State",
  level2: [
    { value: "AL", label: "Alabama" },
    { value: "AK", label: "Alaska" },
    { value: "AZ", label: "Arizona" },
    { value: "AR", label: "Arkansas" },
    { value: "CA", label: "California" },
    { value: "CO", label: "Colorado" },
    { value: "CT", label: "Connecticut" },
    { value: "DE", label: "Delaware" },
    { value: "FL", label: "Florida" },
    { value: "GA", label: "Georgia" },
    { value: "HI", label: "Hawaii" },
    { value: "ID", label: "Idaho" },
    { value: "IL", label: "Illinois" },
    { value: "IN", label: "Indiana" },
    { value: "IA", label: "Iowa" },
    { value: "KS", label: "Kansas" },
    { value: "KY", label: "Kentucky" },
    { value: "LA", label: "Louisiana" },
    { value: "ME", label: "Maine" },
    { value: "MD", label: "Maryland" },
    { value: "MA", label: "Massachusetts" },
    { value: "MI", label: "Michigan" },
    { value: "MN", label: "Minnesota" },
    { value: "MS", label: "Mississippi" },
    { value: "MO", label: "Missouri" },
    { value: "MT", label: "Montana" },
    { value: "NE", label: "Nebraska" },
    { value: "NV", label: "Nevada" },
    { value: "NH", label: "New Hampshire" },
    { value: "NJ", label: "New Jersey" },
    { value: "NM", label: "New Mexico" },
    { value: "NY", label: "New York" },
    { value: "NC", label: "North Carolina" },
    { value: "ND", label: "North Dakota" },
    { value: "OH", label: "Ohio" },
    { value: "OK", label: "Oklahoma" },
    { value: "OR", label: "Oregon" },
    { value: "PA", label: "Pennsylvania" },
    { value: "RI", label: "Rhode Island" },
    { value: "SC", label: "South Carolina" },
    { value: "SD", label: "South Dakota" },
    { value: "TN", label: "Tennessee" },
    { value: "TX", label: "Texas" },
    { value: "UT", label: "Utah" },
    { value: "VT", label: "Vermont" },
    { value: "VA", label: "Virginia" },
    { value: "WA", label: "Washington" },
    { value: "WV", label: "West Virginia" },
    { value: "WI", label: "Wisconsin" },
    { value: "WY", label: "Wyoming" },
    { value: "DC", label: "Washington D.C." },
  ],
};

// ─── UK — Countries → Counties ────────────────────────────────────────────────
export const UK: LocationHierarchy = {
  region: "uk",
  level2Label: "Country",
  level3Label: "County / Region",
  level2: [
    { value: "england", label: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
    { value: "scotland", label: "Scotland", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿" },
    { value: "wales", label: "Wales", flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿" },
    { value: "northern-ireland", label: "Northern Ireland", flag: "🇬🇧" },
  ],
  level3: {
    england: [
      { value: "greater-london", label: "Greater London" },
      { value: "south-east", label: "South East" },
      { value: "south-west", label: "South West" },
      { value: "east-of-england", label: "East of England" },
      { value: "east-midlands", label: "East Midlands" },
      { value: "west-midlands", label: "West Midlands" },
      { value: "yorkshire", label: "Yorkshire & the Humber" },
      { value: "north-west", label: "North West" },
      { value: "north-east", label: "North East" },
    ],
    scotland: [
      { value: "edinburgh", label: "Edinburgh" },
      { value: "glasgow", label: "Glasgow" },
      { value: "highlands", label: "Highlands" },
      { value: "fife", label: "Fife" },
      { value: "aberdeenshire", label: "Aberdeenshire" },
      { value: "dundee", label: "Dundee" },
    ],
    wales: [
      { value: "cardiff", label: "Cardiff" },
      { value: "swansea", label: "Swansea" },
      { value: "newport", label: "Newport" },
      { value: "north-wales", label: "North Wales" },
      { value: "mid-wales", label: "Mid Wales" },
    ],
    "northern-ireland": [
      { value: "belfast", label: "Belfast" },
      { value: "antrim", label: "Antrim & Newtownabbey" },
      { value: "armagh", label: "Armagh City" },
      { value: "derry", label: "Derry & Strabane" },
      { value: "down", label: "Down" },
    ],
  },
};

// ─── EUROPE — Countries ───────────────────────────────────────────────────────
export const EUROPE: LocationHierarchy = {
  region: "europe",
  level2Label: "Country",
  level2: [
    { value: "AT", label: "Austria", flag: "🇦🇹" },
    { value: "BE", label: "Belgium", flag: "🇧🇪" },
    { value: "BG", label: "Bulgaria", flag: "🇧🇬" },
    { value: "HR", label: "Croatia", flag: "🇭🇷" },
    { value: "CY", label: "Cyprus", flag: "🇨🇾" },
    { value: "CZ", label: "Czech Republic", flag: "🇨🇿" },
    { value: "DK", label: "Denmark", flag: "🇩🇰" },
    { value: "EE", label: "Estonia", flag: "🇪🇪" },
    { value: "FI", label: "Finland", flag: "🇫🇮" },
    { value: "FR", label: "France", flag: "🇫🇷" },
    { value: "DE", label: "Germany", flag: "🇩🇪" },
    { value: "GR", label: "Greece", flag: "🇬🇷" },
    { value: "HU", label: "Hungary", flag: "🇭🇺" },
    { value: "IS", label: "Iceland", flag: "🇮🇸" },
    { value: "IE", label: "Ireland", flag: "🇮🇪" },
    { value: "IT", label: "Italy", flag: "🇮🇹" },
    { value: "LV", label: "Latvia", flag: "🇱🇻" },
    { value: "LI", label: "Liechtenstein", flag: "🇱🇮" },
    { value: "LT", label: "Lithuania", flag: "🇱🇹" },
    { value: "LU", label: "Luxembourg", flag: "🇱🇺" },
    { value: "MT", label: "Malta", flag: "🇲🇹" },
    { value: "NL", label: "Netherlands", flag: "🇳🇱" },
    { value: "NO", label: "Norway", flag: "🇳🇴" },
    { value: "PL", label: "Poland", flag: "🇵🇱" },
    { value: "PT", label: "Portugal", flag: "🇵🇹" },
    { value: "RO", label: "Romania", flag: "🇷🇴" },
    { value: "SK", label: "Slovakia", flag: "🇸🇰" },
    { value: "SI", label: "Slovenia", flag: "🇸🇮" },
    { value: "ES", label: "Spain", flag: "🇪🇸" },
    { value: "SE", label: "Sweden", flag: "🇸🇪" },
    { value: "CH", label: "Switzerland", flag: "🇨🇭" },
    { value: "UA", label: "Ukraine", flag: "🇺🇦" },
    { value: "AL", label: "Albania", flag: "🇦🇱" },
    { value: "BA", label: "Bosnia & Herzegovina", flag: "🇧🇦" },
    { value: "ME", label: "Montenegro", flag: "🇲🇪" },
    { value: "MK", label: "North Macedonia", flag: "🇲🇰" },
    { value: "RS", label: "Serbia", flag: "🇷🇸" },
    { value: "TR", label: "Turkey", flag: "🇹🇷" },
  ],
};

// ─── AFRICA — Sub-regions ─────────────────────────────────────────────────────
export const AFRICA: LocationHierarchy = {
  region: "africa",
  level2Label: "Sub-region",
  level2: [
    { value: "north-africa", label: "North Africa", flag: "🌍" },
    { value: "west-africa", label: "West Africa", flag: "🌍" },
    { value: "east-africa", label: "East Africa", flag: "🌍" },
    { value: "central-africa", label: "Central Africa", flag: "🌍" },
    { value: "southern-africa", label: "Southern Africa", flag: "🌍" },
  ],
};

// ─── SOUTH AMERICA — Countries ────────────────────────────────────────────────
export const SOUTH_AMERICA: LocationHierarchy = {
  region: "south-america",
  level2Label: "Country",
  level2: [
    { value: "AR", label: "Argentina", flag: "🇦🇷" },
    { value: "BO", label: "Bolivia", flag: "🇧🇴" },
    { value: "BR", label: "Brazil", flag: "🇧🇷" },
    { value: "CL", label: "Chile", flag: "🇨🇱" },
    { value: "CO", label: "Colombia", flag: "🇨🇴" },
    { value: "EC", label: "Ecuador", flag: "🇪🇨" },
    { value: "GY", label: "Guyana", flag: "🇬🇾" },
    { value: "PY", label: "Paraguay", flag: "🇵🇾" },
    { value: "PE", label: "Peru", flag: "🇵🇪" },
    { value: "SR", label: "Suriname", flag: "🇸🇷" },
    { value: "UY", label: "Uruguay", flag: "🇺🇾" },
    { value: "VE", label: "Venezuela", flag: "🇻🇪" },
  ],
};

// ─── MIDDLE EAST — Countries ──────────────────────────────────────────────────
export const MIDDLE_EAST: LocationHierarchy = {
  region: "middle-east",
  level2Label: "Country",
  level2: [
    { value: "BH", label: "Bahrain", flag: "🇧🇭" },
    { value: "EG", label: "Egypt", flag: "🇪🇬" },
    { value: "IR", label: "Iran", flag: "🇮🇷" },
    { value: "IQ", label: "Iraq", flag: "🇮🇶" },
    { value: "IL", label: "Israel", flag: "🇮🇱" },
    { value: "JO", label: "Jordan", flag: "🇯🇴" },
    { value: "KW", label: "Kuwait", flag: "🇰🇼" },
    { value: "LB", label: "Lebanon", flag: "🇱🇧" },
    { value: "OM", label: "Oman", flag: "🇴🇲" },
    { value: "PS", label: "Palestine", flag: "🇵🇸" },
    { value: "QA", label: "Qatar", flag: "🇶🇦" },
    { value: "SA", label: "Saudi Arabia", flag: "🇸🇦" },
    { value: "SY", label: "Syria", flag: "🇸🇾" },
    { value: "AE", label: "United Arab Emirates", flag: "🇦🇪" },
    { value: "YE", label: "Yemen", flag: "🇾🇪" },
  ],
};

// ─── ASIA-PACIFIC — Countries ─────────────────────────────────────────────────
export const ASIA_PACIFIC: LocationHierarchy = {
  region: "asia-pacific",
  level2Label: "Country",
  level2: [
    { value: "AU", label: "Australia", flag: "🇦🇺" },
    { value: "CN", label: "China", flag: "🇨🇳" },
    { value: "FJ", label: "Fiji", flag: "🇫🇯" },
    { value: "HK", label: "Hong Kong", flag: "🇭🇰" },
    { value: "IN", label: "India", flag: "🇮🇳" },
    { value: "ID", label: "Indonesia", flag: "🇮🇩" },
    { value: "JP", label: "Japan", flag: "🇯🇵" },
    { value: "MY", label: "Malaysia", flag: "🇲🇾" },
    { value: "NZ", label: "New Zealand", flag: "🇳🇿" },
    { value: "PK", label: "Pakistan", flag: "🇵🇰" },
    { value: "PH", label: "Philippines", flag: "🇵🇭" },
    { value: "SG", label: "Singapore", flag: "🇸🇬" },
    { value: "KR", label: "South Korea", flag: "🇰🇷" },
    { value: "LK", label: "Sri Lanka", flag: "🇱🇰" },
    { value: "TW", label: "Taiwan", flag: "🇹🇼" },
    { value: "TH", label: "Thailand", flag: "🇹🇭" },
    { value: "VN", label: "Vietnam", flag: "🇻🇳" },
  ],
};

// ─── CENTRAL AMERICA — Countries ─────────────────────────────────────────────
export const CENTRAL_AMERICA: LocationHierarchy = {
  region: "central-america",
  level2Label: "Country",
  level2: [
    { value: "BZ", label: "Belize", flag: "🇧🇿" },
    { value: "CR", label: "Costa Rica", flag: "🇨🇷" },
    { value: "SV", label: "El Salvador", flag: "🇸🇻" },
    { value: "GT", label: "Guatemala", flag: "🇬🇹" },
    { value: "HN", label: "Honduras", flag: "🇭🇳" },
    { value: "MX", label: "Mexico", flag: "🇲🇽" },
    { value: "NI", label: "Nicaragua", flag: "🇳🇮" },
    { value: "PA", label: "Panama", flag: "🇵🇦" },
  ],
};

// ─── CARIBBEAN — Countries ────────────────────────────────────────────────────
export const CARIBBEAN: LocationHierarchy = {
  region: "caribbean",
  level2Label: "Country",
  level2: [
    { value: "AG", label: "Antigua and Barbuda", flag: "🇦🇬" },
    { value: "BS", label: "Bahamas", flag: "🇧🇸" },
    { value: "BB", label: "Barbados", flag: "🇧🇧" },
    { value: "CU", label: "Cuba", flag: "🇨🇺" },
    { value: "DM", label: "Dominica", flag: "🇩🇲" },
    { value: "DO", label: "Dominican Republic", flag: "🇩🇴" },
    { value: "GD", label: "Grenada", flag: "🇬🇩" },
    { value: "HT", label: "Haiti", flag: "🇭🇹" },
    { value: "JM", label: "Jamaica", flag: "🇯🇲" },
    { value: "KN", label: "Saint Kitts and Nevis", flag: "🇰🇳" },
    { value: "LC", label: "Saint Lucia", flag: "🇱🇨" },
    { value: "VC", label: "Saint Vincent and the Grenadines", flag: "🇻🇨" },
    { value: "SR", label: "Suriname", flag: "🇸🇷" },
    { value: "TT", label: "Trinidad and Tobago", flag: "🇹🇹" },
    { value: "PR", label: "Puerto Rico (US)", flag: "🇵🇷" },
    { value: "TC", label: "Turks and Caicos", flag: "🇹🇨" },
  ],
};

// ─── Master lookup ────────────────────────────────────────────────────────────
export const LOCATION_HIERARCHY: Record<string, LocationHierarchy> = {
  usa: USA,
  canada: CANADA,
  uk: UK,
  europe: EUROPE,
  africa: AFRICA,
  "south-america": SOUTH_AMERICA,
  "central-america": CENTRAL_AMERICA,
  "caribbean": CARIBBEAN,
  "middle-east": MIDDLE_EAST,
  "asia-pacific": ASIA_PACIFIC,
};

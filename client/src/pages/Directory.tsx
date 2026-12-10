/* Ability Village Directory Page — Real listings sourced via Firecrawl
   Design: Grounded Warmth — Playfair Display + DM Sans, teal/orange palette
*/
import UnetworksCta from "@/components/UnetworksCta";
import PageLayout from "@/components/PageLayout";
import { useState, useMemo, lazy, Suspense, useCallback, useEffect, useRef, useId } from "react";
import { Link, useLocation, useSearch } from "wouter";
import { DIRECTORY_BROWSE_PAGES, browsePath, listingPath } from "@shared/directoryPages";
import {
  Search, MapPin, Building2, Globe, Phone,
  ExternalLink, Shield, ChevronRight, Filter, X, Map, List, Loader2, Navigation, Bookmark, PlusCircle, CheckCircle2,
  Star, MessageSquare, ThumbsUp, Trash2,
  SlidersHorizontal,
} from "lucide-react";
import { CATEGORIES, REGION_LABELS } from "@/data/listingMeta";
import type { Listing } from "@/data/listingTypes";
import { useStaticListings } from "@/data/useStaticListings";
import SubmitOrgModal from "@/components/SubmitOrgModal";
import SponsorPlacement from "@/components/SponsorPlacement";
import DbListingDetailModal from "@/components/DbListingDetailModal";
import { useBookmarksContext } from "@/contexts/BookmarksContext";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import { useGeo, type Region } from "@/contexts/GeoContext";
import { normalizeDirectoryListingType, normalizeDirectorySort, type DirectorySort, normalizeDirectoryLocationScope, type DirectoryListingType, type DirectoryRegion } from "@/lib/directoryLocation";
import SEO from "@/components/SEO";
import RecentlyViewed from "@/components/RecentlyViewed";
import { getConditionSearchTerms } from "@shared/conditionSearch";
import { VETERANS_BENEFIT_CATEGORIES, VETERANS_MILITARY_BRANCHES, VETERANS_SERVICE_ERAS } from "@shared/veteransDirectory";
import { trackRecentlyViewed, type RecentlyViewedItem } from "@/lib/recentlyViewed";
import { getRecordedProviderWebsite, hasSourceBackedStreetAddress } from "@/lib/directorySourceProvenance";
import { getPrimarySpecialty, readPublishedSpecialties } from "@/lib/directoryPresentation";

import { NY_DENTAL_WORKBOOK_PATH } from "@shared/nyDentalWorkbook";
import NyDentalWorkbookEvidence from "@/components/NyDentalWorkbookEvidence";
import DirectoryZipSearch from "@/components/DirectoryZipSearch";
import DirectoryFinancialHelp from "@/components/DirectoryFinancialHelp";
import { DIRECTORY_RESOURCE_TOPICS, normalizeDirectoryResourceTopic } from "@shared/directoryResourceTopics";
import { AdSenseInContent } from "@/components/AdSenseUnit";
import { useAnalytics } from "@/hooks/useAnalytics";
import { loadMapScript } from "@/components/Map";
import { createBrowserMapGeocode, resolveDirectoryMapLocation } from "@/lib/directoryMapLocations";
import { conditions } from "@/data/conditions";
import {
  AFRICA_COUNTRIES,
  SOUTH_AMERICA_COUNTRIES,
  MIDDLE_EAST_COUNTRIES,
  ASIA_PACIFIC_COUNTRIES,
  type CountryData,
} from "@/data/regions";

// ── State/Province abbreviation → full name lookups ────────────────────────
const US_ABBR_TO_FULL: Record<string, string> = {
  AL:"Alabama",AK:"Alaska",AZ:"Arizona",AR:"Arkansas",CA:"California",
  CO:"Colorado",CT:"Connecticut",DE:"Delaware",FL:"Florida",GA:"Georgia",
  HI:"Hawaii",ID:"Idaho",IL:"Illinois",IN:"Indiana",IA:"Iowa",
  KS:"Kansas",KY:"Kentucky",LA:"Louisiana",ME:"Maine",MD:"Maryland",
  MA:"Massachusetts",MI:"Michigan",MN:"Minnesota",MS:"Mississippi",
  MO:"Missouri",MT:"Montana",NE:"Nebraska",NV:"Nevada",NH:"New Hampshire",
  NJ:"New Jersey",NM:"New Mexico",NY:"New York",NC:"North Carolina",
  ND:"North Dakota",OH:"Ohio",OK:"Oklahoma",OR:"Oregon",PA:"Pennsylvania",
  RI:"Rhode Island",SC:"South Carolina",SD:"South Dakota",TN:"Tennessee",
  TX:"Texas",UT:"Utah",VT:"Vermont",VA:"Virginia",WA:"Washington",
  WV:"West Virginia",WI:"Wisconsin",WY:"Wyoming",DC:"District of Columbia",
};
const CA_ABBR_TO_FULL: Record<string, string> = {
  AB:"Alberta",BC:"British Columbia",MB:"Manitoba",NB:"New Brunswick",
  NL:"Newfoundland and Labrador",NT:"Northwest Territories",NS:"Nova Scotia",
  NU:"Nunavut",ON:"Ontario",PE:"Prince Edward Island",QC:"Quebec",
  SK:"Saskatchewan",YT:"Yukon",
};
/** Resolve a state/province abbreviation or full name to the full name used in filter pills */
function resolveStateName(raw: string, region: string): string {
  const upper = raw.toUpperCase();
  if (region === "usa" || region === "all") {
    if (US_ABBR_TO_FULL[upper]) return US_ABBR_TO_FULL[upper];
  }
  if (region === "canada" || region === "all") {
    if (CA_ABBR_TO_FULL[upper]) return CA_ABBR_TO_FULL[upper];
  }
  // Already a full name — return as-is
  return raw;
}

// ── USA states ──────────────────────────────────────────────────────────────
const USA_STATES = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut",
  "Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa",
  "Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan",
  "Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire",
  "New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio",
  "Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota",
  "Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia",
  "Wisconsin","Wyoming","District of Columbia",
];
const CANADA_PROVINCES = [
  "Alberta","British Columbia","Manitoba","New Brunswick","Newfoundland and Labrador",
  "Northwest Territories","Nova Scotia","Nunavut","Ontario","Prince Edward Island",
  "Quebec","Saskatchewan","Yukon",
];
const UK_REGIONS = [
  "England","Scotland","Wales","Northern Ireland",
  "London","South East","South West","East of England","East Midlands",
  "West Midlands","Yorkshire and the Humber","North West","North East",
];
const EUROPE_COUNTRIES: CountryData[] = [
  { code: "AT", name: "Austria", flag: "\uD83C\uDDE6\uD83C\uDDF9", states: ["Vienna","Lower Austria","Upper Austria","Styria","Tyrol","Carinthia","Salzburg","Vorarlberg","Burgenland"] },
  { code: "BE", name: "Belgium", flag: "\uD83C\uDDE7\uD83C\uDDEA", states: ["Brussels","Flanders","Wallonia"] },
  { code: "FR", name: "France", flag: "\uD83C\uDDEB\uD83C\uDDF7", states: ["Île-de-France","Auvergne-Rhône-Alpes","Nouvelle-Aquitaine","Occitanie","Hauts-de-France","Grand Est","Pays de la Loire","Normandie","Bretagne","Bourgogne-Franche-Comté","Centre-Val de Loire","Provence-Alpes-Côte d'Azur","Corse"] },
  { code: "DE", name: "Germany", flag: "\uD83C\uDDE9\uD83C\uDDEA", states: ["Bavaria","North Rhine-Westphalia","Baden-Württemberg","Lower Saxony","Hesse","Saxony","Rhineland-Palatinate","Berlin","Schleswig-Holstein","Brandenburg","Saxony-Anhalt","Thuringia","Hamburg","Mecklenburg-Vorpommern","Saarland","Bremen"] },
  { code: "IT", name: "Italy", flag: "\uD83C\uDDEE\uD83C\uDDF9", states: ["Lombardy","Lazio","Campania","Sicily","Veneto","Emilia-Romagna","Piedmont","Apulia","Tuscany","Calabria","Sardinia","Liguria","Marche","Abruzzo","Friuli-Venezia Giulia","Trentino-Alto Adige","Umbria","Basilicata","Molise","Valle d'Aosta"] },
  { code: "ES", name: "Spain", flag: "\uD83C\uDDEA\uD83C\uDDF8", states: ["Andalusia","Catalonia","Community of Madrid","Valencian Community","Galicia","Castile and León","Basque Country","Castilla-La Mancha","Canary Islands","Murcia","Aragon","Extremadura","Balearic Islands","Asturias","Navarre","Cantabria","La Rioja","Ceuta","Melilla"] },
  { code: "NL", name: "Netherlands", flag: "\uD83C\uDDF3\uD83C\uDDF1", states: ["North Holland","South Holland","Utrecht","North Brabant","Gelderland","Overijssel","Groningen","Friesland","Drenthe","Zeeland","Limburg","Flevoland"] },
  { code: "PL", name: "Poland", flag: "\uD83C\uDDF5\uD83C\uDDF1", states: ["Masovian","Silesian","Greater Poland","Lesser Poland","Łódź","Lower Silesian","Kuyavian-Pomeranian","Lublin","Pomeranian","West Pomeranian","Warmian-Masurian","Lubusz","Subcarpathian","Świętokrzyskie","Opole","Podlaskie"] },
  { code: "SE", name: "Sweden", flag: "\uD83C\uDDF8\uD83C\uDDEA", states: ["Stockholm","Västra Götaland","Skåne","Östergötland","Jönköping","Uppsala","Örebro","Dalarna","Gävleborg","Norrbotten","Västernorrland","Halland","Södermanland","Värmland","Västmanland","Blekinge","Kronoberg","Kalmar","Jämtland","Gotland","Västerbotten"] },
  { code: "CH", name: "Switzerland", flag: "\uD83C\uDDE8\uD83C\uDDED", states: ["Zurich","Bern","Vaud","Aargau","St. Gallen","Geneva","Lucerne","Ticino","Valais","Basel-Landschaft","Fribourg","Solothurn","Graubünden","Thurgau","Basel-Stadt","Neuchâtel","Schwyz","Zug","Jura","Obwalden","Nidwalden","Glarus","Schaffhausen","Appenzell Ausserrhoden","Appenzell Innerrhoden","Uri"] },
];

// Map region → country list (for multi-country regions)
const REGION_COUNTRIES: Partial<Record<Region, CountryData[]>> = {
  europe: EUROPE_COUNTRIES,
  africa: AFRICA_COUNTRIES,
  "south-america": SOUTH_AMERICA_COUNTRIES,
  "middle-east": MIDDLE_EAST_COUNTRIES,
  "asia-pacific": ASIA_PACIFIC_COUNTRIES,
};
// Map region → flat state list (single-country regions)
const REGION_FLAT_STATES: Partial<Record<Region, string[]>> = {
  usa: USA_STATES,
  canada: CANADA_PROVINCES,
  uk: UK_REGIONS,
};

// ── CompactLocationSelector ─────────────────────────────────────────────────
// One non-intrusive location panel: region, country/state, city or ZIP search, and saved account ZIP distance.
interface CompactLocationSelectorProps {
  activeRegion: RegionKey;
  geoCountry: string;
  geoState: string;
  cityFilter: string;
  searchInput: string;
  isAuthenticated: boolean;
  hasAccountLocation: boolean;
  distanceActive: boolean;
  filteredCount: number | null;
  stateCounts?: { total: number; values: Record<string, number> };
  countsFetching: boolean;
  onRegionChange: (r: RegionKey) => void;
  onCountryChange: (c: string) => void;
  onStateChange: (s: string) => void;
  onCityChange: (value: string) => void;
  onSearchInput: (value: string) => void;
  onUseAccountZip: () => void;
}

function CompactLocationSelector({
  activeRegion, geoCountry, geoState, cityFilter, searchInput,
  isAuthenticated, hasAccountLocation, distanceActive, filteredCount, stateCounts, countsFetching,
  onRegionChange, onCountryChange, onStateChange, onCityChange, onSearchInput, onUseAccountZip,
}: CompactLocationSelectorProps) {
  const locationId = useId();
  // Derive available countries / states for the active region
  const countries: CountryData[] | null = activeRegion !== "all"
    ? (REGION_COUNTRIES[activeRegion as Region] ?? null)
    : null;
  const flatStates: string[] | null = activeRegion !== "all"
    ? (REGION_FLAT_STATES[activeRegion as Region] ?? null)
    : null;
  // States for selected country (multi-country regions)
  const countryStates: string[] | null = geoCountry && countries
    ? (countries.find(c => c.name === geoCountry)?.states ?? null)
    : null;
  // Which state list to show
  const stateList: string[] | null = flatStates ?? countryStates;

  const REGION_TABS: RegionKey[] = ["all","usa","canada","uk","europe","africa","south-america","central-america","caribbean","middle-east","asia-pacific"];
  const selectedRegionLabel = activeRegion === "all" ? "All regions" : REGION_LABELS[activeRegion]?.label ?? activeRegion;

  return (
    <section className="mb-6 rounded-2xl border border-teal-100 bg-white p-4 shadow-sm" aria-labelledby="directory-location-heading">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-teal-700" />
            <h2 id="directory-location-heading" className="text-base font-bold text-gray-900">Choose your location</h2>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-gray-500">
            Choose any U.S. state and city, or enter your ZIP below to find nearby support. No account is needed to search.
          </p>
        </div>
        <div className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">
          {filteredCount === null ? "Loading results…" : `${filteredCount.toLocaleString()} results`}
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-4 lg:items-end">
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500" id={`${locationId}-region-label`}>Country / Region</span>
          <select
            aria-labelledby={`${locationId}-region-label`}
            value={activeRegion}
            onChange={(event) => onRegionChange(event.target.value as RegionKey)}
            className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            {REGION_TABS.map(r => (
              <option key={r} value={r}>
                {r === "all" ? "All regions" : `${REGION_LABELS[r]?.label ?? r}`}
              </option>
            ))}
          </select>
        </label>

        {countries ? (
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Country</span>
            <select
              value={geoCountry}
              onChange={(event) => { onCountryChange(event.target.value); }}
              className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="">All countries in {selectedRegionLabel}</option>
              {countries.map(country => (
                <option key={country.code} value={country.name}>{country.name}</option>
              ))}
            </select>
          </label>
        ) : (
          <div className="hidden" aria-hidden="true" />
        )}

        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500" id={`${locationId}-state-label`}>State / Province</span>
          <select
            aria-labelledby={`${locationId}-state-label`}
            value={geoState}
            onChange={(event) => onStateChange(event.target.value)}
            disabled={!stateList && activeRegion !== "all"}
            className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-500 disabled:bg-gray-50 disabled:text-gray-500"
          >
            <option value="">{stateList || activeRegion === "all" ? "All states / provinces" : countries ? "Choose a country first" : "Not required"}</option>
            {activeRegion === "all" && <>
              <optgroup label="United States">{USA_STATES.map(state => <option key={state} value={`usa:${state}`}>{filterOptionLabel(`${state} — USA`, stateCounts?.values[`usa:${state === "District of Columbia" ? "Washington D.C." : state}`], countsFetching)}</option>)}</optgroup>
              <optgroup label="Canada">{CANADA_PROVINCES.map(state => <option key={state} value={`canada:${state}`}>{filterOptionLabel(`${state} — Canada`, stateCounts?.values[`canada:${state === "Quebec" ? "Québec" : state === "Newfoundland and Labrador" ? "Newfoundland & Labrador" : state}`], countsFetching)}</option>)}</optgroup>
            </>}
            {stateList?.map(state => (
              <option key={state} value={state}>{activeRegion === "usa" || activeRegion === "canada" ? filterOptionLabel(state, stateCounts?.values[`${activeRegion}:${state === "District of Columbia" ? "Washington D.C." : state === "Quebec" ? "Québec" : state === "Newfoundland and Labrador" ? "Newfoundland & Labrador" : state}`], countsFetching) : state}</option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">City</span>
          <input
            value={cityFilter}
            onChange={(event) => onCityChange(event.target.value)}
            placeholder="e.g., Utica"
            className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-500 lg:min-w-[180px]"
          />
        </label>


      </div>
    </section>
  );
}

// Haversine formula — returns distance in km between two lat/lng points
function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}


// Friendly shortcuts to common professions (exact values from the directory's profession filter).
const DIRECTORY_PROFESSION_CHIPS: ReadonlyArray<readonly [string, string]> = [
  ["Speech therapists", "Speech-language pathologist"],
  ["Occupational therapists", "Occupational Therapist"],
  ["Physical therapists", "Physical Therapist"],
  ["Behavior analysts", "Behavior analyst"],
  ["Psychologists", "Psychologist"],
  ["Psychiatrists", "Psychiatrist"],
  ["Counselors", "Counselor"],
  ["Pediatricians", "Pediatrician"],
  ["Neurologists", "Neurologist"],
  ["Dentists", "Dentist"],
  ["Social workers", "Social Worker"],
  ["Special educators", "Special educator"],
  ["Coaches & consultants", "Coach / Consultant"],
];

const DirectoryMap = lazy(() => import("@/components/DirectoryMap"));

type RegionKey = DirectoryRegion;

const STATIC_DIRECTORY_PAGE_SIZE = 18;
const DB_DIRECTORY_PAGE_SIZE = 20;

type SavedLocationSelection = {
  region: RegionKey;
  level2?: string;
  level2Label?: string;
  level3?: string;
  level3Label?: string;
};

const RADIUS_PRESETS_KM = [25, 50, 80, 160, 320, 500];
type DistanceUnit = "miles" | "kilometers";

// Retain the former SpecialNeeds.help professional choices so visitors do not lose
// a discovery path during the Ability Village directory migration. The current
// interface is intentionally more compact, but every option still matches only
// source-published listing details.
const LEGACY_PROFESSION_FILTER_OPTIONS = [
  "Acupuncturist", "Allergist / Immunologist", "Cardiologist", "Chiropractor", "Clinic/center",
  "Clinic/center, Physical Therapy", "Coach / Consultant", "Counselor", "Dentist", "Dermatology",
  "Dermatology, Pediatric Dermatology", "Dermatology, Procedural Dermatology", "Diagnostic Lab",
  "Educator / Tutor", "Emergency Medicine", "ENT Specialist", "Gastroenterologist", "Genetics Clinic",
  "Hospice / Palliative Care", "Hospital", "Imaging Center", "Massage Therapist",
  "Medical Genetics, Clinical Genetics (m.d.)", "Naturopathic Doctor", "Neurologist", "Nurse Practitioner / PA",
  "Nutritionist / Dietitian", "OB/GYN", "Occupational Therapist", "Occupational Therapy Assistant",
  "Occupational Therapy Assistant, Feeding, Eating & Swallowing", "Oncologist", "Ophthalmologist", "Optometrist",
  "Otolaryngology, Pediatric Otolaryngology", "Pain Medicine, Interventional Pain Medicine", "Pediatric Genetics Clinic",
  "Pediatric Medical Geneticist", "Pediatrician", "Pharmacist", "Physical Therapist", "Physical Therapy Assistant",
  "Primary Care Physician", "Psychiatrist", "Psychologist", "Reading Specialist (special Education)", "Rheumatologist",
  "Sleep Clinic", "Social Worker", "Specialist", "Specialist/technologist, Audiology Assistant",
  "Substance Abuse Counselor", "Surgeon", "Urologist",
] as const;
const ABILITY_VILLAGE_PROFESSION_FILTER_OPTIONS = [
  "Oral surgeon", "Dental hygienist", "Physician", "Nurse practitioner", "Therapist",
  "Speech-language pathologist", "Behavior analyst", "Special educator",
] as const;
const PROFESSIONAL_FILTER_OPTIONS = Array.from(new Set([
  ...LEGACY_PROFESSION_FILTER_OPTIONS,
  ...ABILITY_VILLAGE_PROFESSION_FILTER_OPTIONS,
])).sort((a, b) => a.localeCompare(b));
const CONDITION_FILTER_OPTIONS = Array.from(new Set(conditions.map(condition => condition.name)))
  .sort((a, b) => a.localeCompare(b));
const INSURANCE_FILTER_OPTIONS = [
  { value: "__unknown__", label: "Not listed" },
  { value: "Aetna", label: "Aetna" }, { value: "Anthem BCBS", label: "Anthem BCBS" },
  { value: "Child Health Plus", label: "Child Health Plus" }, { value: "Cigna", label: "Cigna" },
  { value: "Emblem Health", label: "Emblem Health" }, { value: "Empire BlueCross BlueShield", label: "Empire BlueCross BlueShield" },
  { value: "Fidelis Care", label: "Fidelis Care" }, { value: "Healthfirst", label: "Healthfirst" },
  { value: "Medicaid", label: "Medicaid" }, { value: "Medicare", label: "Medicare" },
  { value: "Oscar Health", label: "Oscar Health" }, { value: "Oxford", label: "Oxford" },
  { value: "UnitedHealthcare", label: "UnitedHealthcare" }, { value: "Private insurance", label: "Private insurance" },
  { value: "Self-pay", label: "Self-pay" },
] as const;
const LANGUAGE_FILTER_OPTIONS = ["English"] as const;
const AGE_GROUP_FILTER_OPTIONS = [
  { value: "children", label: "Children" }, { value: "adolescents", label: "Adolescents" },
  { value: "adults", label: "Adults" }, { value: "seniors", label: "Seniors" },
] as const;
const VISIT_TYPE_FILTER_OPTIONS = [
  { value: "in_office", label: "In-office — source mentions" },
  { value: "telehealth", label: "Telehealth / remote — source mentions" },
] as const;
const AVAILABILITY_FILTER_OPTIONS = [
  { value: "accepting_new_patients", label: "Accepting new patients — source mentions" },
  { value: "waitlist", label: "Waitlist — source mentions" },
] as const;
type AgeGroupFilter = "" | "children" | "teens" | "adolescents" | "adults" | "seniors" | "all_ages";
type VisitTypeFilter = "" | "in_office" | "telehealth";
type AvailabilityFilter = "" | "accepting_new_patients" | "waitlist";

function filterOptionLabel(label: string, count: number | undefined, isLoading: boolean): string {
  if (isLoading) return `${label} (updating…)`;
  return typeof count === "number" ? `${label} (${count.toLocaleString()})` : label;
}

function normalizeAgeGroupFilter(value: string): AgeGroupFilter {
  if (value === "teens") return "adolescents";
  return ["children", "adolescents", "adults", "seniors", "all_ages"].includes(value) ? value as AgeGroupFilter : "";
}

function includesPublishedTerm(value: unknown, terms: string[]) {
  const searchable = Array.isArray(value) ? value.join(" ") : String(value ?? "");
  const normalized = searchable.toLowerCase();
  return terms.some(term => normalized.includes(term));
}

function matchesPublishedProfession(value: unknown, profession: string): boolean {
  const normalizedProfession = profession.trim();
  if (!normalizedProfession) return false;

  const escapedProfession = normalizedProfession.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const professionExpression = new RegExp(`(^|[^\\p{L}\\p{N}])${escapedProfession}($|[^\\p{L}\\p{N}])`, "iu");
  const values = Array.isArray(value) ? value : [value];

  // Professions are classifications. Do not make a listing a Dentist match from
  // a passing service or description reference to dental care.
  return values.some(item => typeof item === "string" && professionExpression.test(item.trim()));
}

function resolveDirectoryListingType(urlType: string, condition: string): DirectoryListingType {
  // The main directory includes both public listing types. Explicit healthcare
  // and condition-support links retain their professional-only defaults.
  return normalizeDirectoryListingType(urlType, condition);
}

function normalizePreferredRadiusKm(value: unknown): number | null {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return 80;
  if (numeric >= 500) return null;
  return Math.min(500, Math.max(10, Math.round(numeric)));
}

function readSavedLocationSelection(): SavedLocationSelection | null {
  try {
    const raw = localStorage.getItem("abilityhub_subregion");
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedLocationSelection;
    return parsed?.region ? parsed : null;
  } catch {
    return null;
  }
}

// Format a distance in km using the user's saved preference.
function formatDistance(km: number, unit: DistanceUnit = "miles"): string {
  if (unit === "miles") {
    const miles = km * 0.621371;
    const rounded = miles < 10 ? Math.round(miles * 10) / 10 : Math.round(miles);
    return `${rounded} ${rounded === 1 ? "mile" : "miles"} away`;
  }
  if (km < 1) return `${Math.round(km * 1000)} m away`;
  if (km < 10) return `${Math.round(km * 10) / 10} km away`;
  return `${Math.round(km)} km away`;
}

function formatRadius(km: number | null, unit: DistanceUnit): string {
  if (km === null || km >= 500) return "Any distance";
  return unit === "miles" ? `Within ${Math.round(km * 0.621371)} miles` : `Within ${km} km`;
}

function formatRadiusPreset(km: number, unit: DistanceUnit): string {
  if (km >= 500) return "Any distance";
  return unit === "miles" ? `${Math.round(km * 0.621371)} mi` : `${km} km`;
}

function buildSavedSearchLabel(parts: Array<string | null | undefined>): string {
  const meaningful = parts.filter(Boolean).map(part => String(part).trim()).filter(Boolean);
  return meaningful.length > 0 ? meaningful.slice(0, 4).join(" · ") : "Directory search";
}

function listingLocationKey(listing: Pick<Listing, "city" | "state" | "country"> & { address?: unknown }): string {
  return [hasSourceBackedStreetAddress(listing) ? listing.address : "", listing.city, listing.state, listing.country].filter(Boolean).join(", ");
}

function getCachedListingCoordinate(
  listing: Pick<Listing, "city" | "state" | "country"> & { address?: unknown },
  cache: Record<string, { lat: number; lng: number } | null> | undefined,
): { lat: number; lng: number } | null | undefined {
  if (!cache) return undefined;
  const preciseKey = listingLocationKey(listing);
  return cache[preciseKey];
}

// Derive credential badges from category + services
function getCredentialBadges(listing: Listing): { label: string; color: string; title: string }[] {
  const badges: { label: string; color: string; title: string }[] = [];
  const all = [listing.category ?? "", ...(listing.services ?? []), listing.name ?? "", listing.description ?? ""].join(" ").toLowerCase();
  if (/\bbcba\b|applied behavior|aba therapy|behavior analys/.test(all)) badges.push({ label: "BCBA", color: "oklch(0.48 0.12 192)", title: "Board Certified Behavior Analyst" });
  if (/speech.language|speech therapist|\bslp\b|speech patholog/.test(all)) badges.push({ label: "SLP", color: "oklch(0.55 0.15 140)", title: "Speech-Language Pathologist" });
  if (/occupational therap|\bot\b|sensory integrat/.test(all)) badges.push({ label: "OT", color: "oklch(0.60 0.15 30)", title: "Occupational Therapist" });
  if (/physical therap|\bpt\b|physiotherap/.test(all)) badges.push({ label: "PT", color: "oklch(0.65 0.15 10)", title: "Physical Therapist" });
  if (/psychologist|neuropsycholog/.test(all)) badges.push({ label: "Psych", color: "oklch(0.55 0.15 260)", title: "Licensed Psychologist" });
  if (/social work|\blcsw\b|\bmsw\b/.test(all)) badges.push({ label: "LCSW", color: "oklch(0.72 0.15 55)", title: "Licensed Clinical Social Worker" });
  if (/special education|special ed teacher|sped/.test(all)) badges.push({ label: "SPED", color: "oklch(0.60 0.15 200)", title: "Special Education Teacher" });
  if (/autism specialist|autism center|autism services/.test(all)) badges.push({ label: "ASD Specialist", color: "oklch(0.48 0.12 192)", title: "Autism Specialist" });
  return badges.slice(0, 3);
}

function ListingCard({ listing, distanceKm, isVerified, showDistancePrompt, distanceUnit = "miles", onUpdateLocation }: { listing: Listing; distanceKm?: number; isVerified?: boolean; showDistancePrompt?: boolean; distanceUnit?: DistanceUnit; onUpdateLocation?: () => void }) {
  const { bookmarks, addBookmark, removeBookmark } = useBookmarksContext();
  const bookmarkId = `listing-${listing.id}`;
  const isBookmarked = bookmarks.some(b => b.id === bookmarkId);
  const toggleBookmark = () => {
    if (isBookmarked) {
      removeBookmark(bookmarkId);
    } else {
      addBookmark({ id: bookmarkId, type: "listing", title: listing.name, subtitle: listing.description.slice(0, 120), url: listing.website });
    }
  };
  const showVerified = listing.verified || isVerified;
  const credentialBadges = getCredentialBadges(listing);
  const publishedSpecialties = readPublishedSpecialties(listing.specialties).slice(0, 3);
  const sourceBackedAddress = hasSourceBackedStreetAddress(listing)
    ? [listing.address, listing.city, listing.state, listing.country].filter(Boolean).join(", ")
    : null;
  const recordedWebsite = getRecordedProviderWebsite(listing);
  const locality = [listing.city, listing.state, listing.country].filter(Boolean).join(", ");
  const publishedPracticeAffiliation = [
    (listing as any).practiceAffiliation,
    (listing as any).practice_affiliation,
    (listing as any).organizationName,
    (listing as any).organization_name,
    (listing as any).organization,
  ].find((value): value is string => typeof value === "string" && value.trim().length > 0)?.trim();
  return (
    <div className="group flex w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-200 hover:border-teal-200 hover:shadow-lg">
      <div className="h-1.5 w-full" style={{ backgroundColor: "oklch(0.48 0.12 192)" }} />
      <div className="flex min-w-0 flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              {showVerified && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full text-teal-700 bg-teal-50 border border-teal-100">
                  <Shield className="h-3 w-3" /> Verified
                </span>
              )}
              {listing.featured && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full text-orange-700 bg-orange-50 border border-orange-100">
                  ★ Featured
                </span>
              )}
              {sourceBackedAddress && (
                <span title="A numbered address and its public source page are retained for this listing." className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full text-slate-700 bg-slate-50 border border-slate-200">
                  <Shield className="h-3 w-3" /> Source-linked
                </span>
              )}
              {distanceKm !== undefined && distanceKm !== Infinity && (
                <span className="inline-flex flex-wrap items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full text-indigo-700 bg-indigo-50 border border-indigo-100">
                  <Navigation className="h-3 w-3" />
                  {formatDistance(distanceKm, distanceUnit)}
                  {onUpdateLocation && (
                    <button type="button" onClick={onUpdateLocation} className="ml-1 font-bold underline underline-offset-2 hover:text-indigo-950">
                      Update Location
                    </button>
                  )}
                </span>
              )}
              {showDistancePrompt && (
                <button type="button" onClick={onUpdateLocation} className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full text-indigo-700 bg-indigo-50 border border-indigo-100 hover:bg-indigo-100 transition-colors">
                  <Navigation className="h-3 w-3" /> Enter ZIP for distance
                </button>
              )}
                <span className="text-xs text-gray-500">
                  {REGION_LABELS[listing.region]?.flag ?? "🌍"} {REGION_LABELS[listing.region]?.label}
                </span>
              </div>
            <h3 className="font-bold text-gray-900 text-base leading-snug break-words group-hover:text-teal-700 transition-colors">
              <Link href={listingPath(listing)} onClick={(event: { stopPropagation(): void }) => event.stopPropagation()} className="hover:underline">{listing.name}</Link>
            </h3>
          </div>
        </div>
        <div className="mb-3 flex min-w-0 flex-wrap items-center gap-3 text-xs text-gray-600">
          <span className="inline-flex min-w-0 items-center gap-1 break-words"><Building2 className="h-3 w-3 shrink-0" />Specialty: {publishedSpecialties.length > 0 ? publishedSpecialties.join(", ") : listing.category}</span>
          {publishedPracticeAffiliation && <span className="inline-flex min-w-0 items-center gap-1 break-words"><Building2 className="h-3 w-3 shrink-0" />Practice affiliation: {publishedPracticeAffiliation}</span>}
          <span className="inline-flex min-w-0 items-center gap-1 break-words"><MapPin className="h-3 w-3 shrink-0" />{sourceBackedAddress ? `Published address: ${sourceBackedAddress}` : locality}</span>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3 flex-1">
          {listing.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {(listing.services ?? []).slice(0, 4).map(s => (
            <span key={s} className="text-xs px-2 py-0.5 rounded-full bg-gray-50 text-gray-600 border border-gray-100">{s}</span>
          ))}
          {(listing.services ?? []).length > 4 && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-gray-50 text-gray-500">+{(listing.services ?? []).length - 4}</span>
          )}
        </div>
        {credentialBadges.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {credentialBadges.map(b => (
              <span key={b.label} title={b.title} className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full text-white cursor-help" style={{ backgroundColor: b.color }}>
                ✓ {b.label}
              </span>
            ))}
          </div>
        )}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {(listing.conditions ?? []).slice(0, 3).map(c => (
            <span key={c} className="text-xs px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-100">{c}</span>
          ))}
          {(listing.conditions ?? []).length > 3 && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-teal-50 text-teal-400">+{(listing.conditions ?? []).length - 3}</span>
          )}
        </div>
        <div className="border-t border-gray-50 pt-3 flex flex-wrap items-center justify-between gap-2 mt-auto">
          <div className="text-xs text-gray-500">
            {listing.phone && (
              <a href={`tel:${listing.phone.replace(/\D/g, "")}`} className="flex items-center gap-1 text-gray-600 hover:text-teal-700 transition-colors">
                <Phone className="h-3 w-3" /> {listing.phone}
              </a>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {sourceBackedAddress && (listing as any).sourceUrl && (
              <a href={(listing as any).sourceUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-slate-600 underline underline-offset-2 hover:text-teal-700">Address source</a>
            )}
            {!showVerified && (
              <Link
                href={`/claim-listing/${listing.id}`}
                className="inline-flex items-center gap-1 text-xs font-medium px-2 py-1.5 rounded-lg border border-dashed transition-all hover:bg-amber-50"
                style={{ borderColor: "oklch(0.72 0.15 55)", color: "oklch(0.55 0.14 55)" }}
                title="Claim and verify this listing"
              >
                <Shield className="h-3 w-3" /> Claim
              </Link>
            )}
            <button
              onClick={toggleBookmark}
              title={isBookmarked ? "Remove favorite provider" : "Favorite this provider"}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-all duration-150 ${
                isBookmarked
                  ? "text-orange-700 bg-orange-50 hover:bg-orange-100"
                  : "text-gray-600 hover:text-orange-700 hover:bg-orange-50"
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? "fill-current" : ""}`} />
              <span>{isBookmarked ? "Saved" : "Favorite"}</span>
            </button>
            {recordedWebsite && (
              <a
                href={recordedWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg text-white transition-all hover:opacity-90"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                Recorded website <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
        {/* Reviews */}
        <ReviewsPanel listing={listing} />
      </div>
    </div>
  );
}

function DbDirectoryCard({
  listing,
  distanceKm,
  distanceUnit,
  isAuthenticated,
  onOpen,
  onUpdateLocation,
  showListingType = false,
}: {
  listing: any;
  distanceKm?: number;
  distanceUnit: DistanceUnit;
  isAuthenticated: boolean;
  onOpen: () => void;
  onUpdateLocation: () => void;
  showListingType?: boolean;
}) {
  const { bookmarks, addBookmark, removeBookmark } = useBookmarksContext();
  const bookmarkId = `db-${listing.id}`;
  const isBookmarked = bookmarks.some(bookmark => bookmark.id === bookmarkId);
  const location = [listing.address, listing.city, listing.state, listing.country].filter(Boolean).join(", ");
  const locality = [listing.city, listing.state, listing.country].filter(Boolean).join(", ");
  const sourceBackedAddress = hasSourceBackedStreetAddress(listing) ? location : null;
  const recordedWebsite = getRecordedProviderWebsite(listing);
  const hasPreciseDistance = hasSourceBackedStreetAddress(listing) && typeof distanceKm === "number" && Number.isFinite(distanceKm);
  // Distance from the centre of the listing's ZIP code: shown as approximate.
  const hasApproximateDistance = !hasPreciseDistance && Boolean((listing as { distanceApproximate?: boolean }).distanceApproximate) && typeof distanceKm === "number" && Number.isFinite(distanceKm);
  const publishedSpecialties = readPublishedSpecialties(listing.specialties).slice(0, 3);
  const primarySpecialty = getPrimarySpecialty(listing);
  const publishedPracticeAffiliation = [listing.practiceAffiliation, listing.practice_affiliation, listing.organizationName, listing.organization_name, listing.organization]
    .find((value): value is string => typeof value === "string" && value.trim().length > 0)?.trim();
  const publishedServiceHighlights = (Array.isArray(listing.services) ? listing.services : [])
    .filter((service: unknown) => typeof service === "string" && service.startsWith("Published "))
    .slice(0, 3) as string[];
  const publishedConditionHighlights = (Array.isArray(listing.conditions) ? listing.conditions : [])
    .filter((condition: unknown) => typeof condition === "string" && condition.trim())
    .slice(0, 2) as string[];

  return (
    <article data-listing-id={listing.id} data-listing-type={listing.type} className="flex w-full min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:border-teal-200 hover:shadow-md" onClick={onOpen}>
      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex min-w-0 flex-col gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-teal-700">{listing.workbookEvidence ? listing.workbookEvidence.recordType : `Primary specialty: ${primarySpecialty}`}</p>
            <h3 className="mt-1 break-words text-base font-bold leading-snug text-slate-950 transition-colors group-hover:text-teal-700"><Link href={listingPath(listing)} onClick={(event: { stopPropagation(): void }) => event.stopPropagation()} className="hover:underline">{listing.name}</Link></h3>
          </div>
          <div className="flex max-w-full flex-wrap items-center gap-1.5" onClick={event => event.stopPropagation()}>
            {showListingType && <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-bold text-slate-700">{listing.type === "Organization" ? "Organization" : "Individual professional"}</span>}
            {hasApproximateDistance && <span className="inline-flex items-center gap-1 rounded-full border border-indigo-100 bg-indigo-50 px-2 py-1 text-xs font-bold text-indigo-700" title="Measured from the centre of the listing's ZIP code"><Navigation className="h-3 w-3" aria-hidden="true" /> about {formatDistance(distanceKm!, distanceUnit)}</span>}
            {hasPreciseDistance && <span className="inline-flex items-center gap-1 rounded-full border border-indigo-100 bg-indigo-50 px-2 py-1 text-xs font-bold text-indigo-700"><Navigation className="h-3 w-3" /> {formatDistance(distanceKm!, distanceUnit)}<button type="button" onClick={onUpdateLocation} className="font-bold underline underline-offset-2 hover:text-indigo-950">Update location</button></span>}
            {listing.verified && <span className="inline-flex items-center gap-1 rounded-full border border-emerald-100 bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700"><Shield className="h-3 w-3" /> Verified</span>}
            {sourceBackedAddress && <span title="A numbered address and its public source page are retained for this listing." className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-bold text-slate-700"><Shield className="h-3 w-3" /> Source-linked</span>}
            <button type="button" onClick={() => isBookmarked ? removeBookmark(bookmarkId) : addBookmark({ id: bookmarkId, type: "listing", title: listing.name, subtitle: location || listing.category, url: listing.website })} title={isBookmarked ? "Remove favorite provider" : "Favorite this provider"} className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors ${isBookmarked ? "bg-orange-50 text-orange-600 hover:bg-orange-100" : "text-slate-500 hover:bg-orange-50 hover:text-orange-600"}`}><Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? "fill-current" : ""}`} />{isBookmarked ? "Saved" : "Favorite"}</button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <span className="inline-flex min-w-0 items-center gap-1 break-words rounded-full bg-slate-50 px-2 py-1 font-semibold text-slate-700"><Building2 className="h-3 w-3 shrink-0" />Specialty: {publishedSpecialties.length > 0 ? publishedSpecialties.join(", ") : listing.category}</span>
          {publishedPracticeAffiliation && <span className="inline-flex min-w-0 items-center gap-1 break-words text-slate-700"><Building2 className="h-3 w-3 shrink-0" />Practice affiliation: {publishedPracticeAffiliation}</span>}
          <span className="inline-flex min-w-0 items-center gap-1 break-words text-slate-600"><MapPin className="h-3 w-3 shrink-0" />{sourceBackedAddress ? `Published address: ${sourceBackedAddress}` : locality}</span>
        </div>
        {(publishedServiceHighlights.length > 0 || publishedConditionHighlights.length > 0) && <div className="flex flex-wrap gap-1.5" aria-label="Source-published listing details">
          {publishedServiceHighlights.map(service => <span key={service} className="rounded-full border border-teal-100 bg-teal-50 px-2 py-1 text-xs font-semibold text-teal-800">{service.replace(/^Published /, "")}</span>)}
          {publishedConditionHighlights.map(condition => <span key={condition} className="rounded-full border border-orange-100 bg-orange-50 px-2 py-1 text-xs font-semibold text-orange-800">{listing.workbookEvidence ? "Workbook lists" : "Supports"}: {condition}</span>)}
        </div>}
        {listing.insurance?.length > 0 ? <p className="text-xs leading-5 text-slate-700"><strong>Recorded insurance:</strong> {listing.insurance.join(", ")}. Confirm current participation with the provider.</p> : null}
        {listing.workbookEvidence && <NyDentalWorkbookEvidence record={listing.workbookEvidence} compact />}
        {listing.description && <p className="line-clamp-3 text-sm leading-relaxed text-slate-600">{listing.description}</p>}
        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
          {listing.phone && <a href={`tel:${listing.phone}`} onClick={event => event.stopPropagation()} className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-teal-700"><Phone className="h-3 w-3" />{listing.phone}</a>}
          {sourceBackedAddress && listing.sourceUrl && <a href={listing.sourceUrl} target="_blank" rel="noopener noreferrer" onClick={event => event.stopPropagation()} className="text-xs font-bold text-slate-600 underline underline-offset-2 hover:text-teal-700">Address source</a>}
          {recordedWebsite && <a href={recordedWebsite} target="_blank" rel="noopener noreferrer" onClick={event => event.stopPropagation()} className="text-xs font-bold text-slate-600 underline underline-offset-2 hover:text-teal-700">Recorded website</a>}
          <button type="button" onClick={event => { event.stopPropagation(); onOpen(); }} aria-label={`View details for ${listing.name}`} className="ml-auto min-h-11 rounded-lg px-2 text-xs font-bold text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700">View details <ChevronRight aria-hidden="true" className="inline h-3 w-3" /></button>
        </div>
      </div>
    </article>
  );
}

function DirectoryCoverageReport() {
  const { data, isLoading } = trpc.directory.getCoverageReport.useQuery(undefined, { staleTime: 5 * 60_000, enabled: typeof window !== "undefined" });
  const regions = data?.regions ?? [];
  return (
    <details className="mb-6 rounded-2xl border border-slate-200 bg-white shadow-sm">
      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm font-bold text-slate-900 marker:content-none">
        <span className="inline-flex items-center gap-2"><Shield className="h-4 w-4 text-teal-700" />Directory coverage report</span>
        <span className="text-xs font-semibold text-teal-800">{isLoading ? "Loading coverage…" : `${(data?.total ?? 0).toLocaleString()} published records · ${(data?.addressPresent ?? 0).toLocaleString()} numbered addresses`}</span>
      </summary>
      <div className="border-t border-slate-100 px-5 pb-5 pt-4">
        <p className="max-w-3xl text-sm leading-6 text-slate-600">This aggregate snapshot shows published records by coverage region and the current provenance fields behind them. A source-linked address requires both a numbered address and a retained public source URL; it is not a rating, guarantee, or clinical recommendation.</p>
        {(data?.sourceLinked ?? 0) === 0 && !isLoading && <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-950">Public source URLs have not yet been retained for these published records, so street addresses and distance labels remain withheld from cards until that review data is available.</p>}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {regions.map(region => <div key={region.region} className="rounded-xl border border-slate-200 bg-slate-50 p-3"><p className="text-xs font-bold uppercase tracking-wide text-teal-700">{REGION_LABELS[region.region as RegionKey]?.label ?? region.region}</p><p className="mt-1 text-lg font-bold text-slate-950">{region.total.toLocaleString()}</p><p className="text-xs leading-5 text-slate-600">{region.professionals.toLocaleString()} professionals · {region.organizations.toLocaleString()} organizations</p><p className="mt-1 text-xs font-semibold text-slate-700">{region.addressPresent.toLocaleString()} numbered addresses · {region.sourceLinked.toLocaleString()} source-linked</p></div>)}
        </div>
      </div>
    </details>
  );
}

function StaticListingGrid({
  title,
  items,
  distanceMap,
  distanceUnit,
  isAuthenticated,
  onUpdateLocation,
  claimVerifiedSet,
}: {
  title: string;
  items: Listing[];
  distanceMap: Record<string, number>;
  distanceUnit: DistanceUnit;
  isAuthenticated: boolean;
  onUpdateLocation: () => void;
  claimVerifiedSet: Set<string>;
}) {
  if (items.length === 0) return null;
  return (
    <section className="mb-10" aria-label={title}>
      <div className="mb-4 flex items-center gap-3">
        <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h2>
        <span className="rounded-full border border-teal-100 bg-teal-50 px-2 py-0.5 text-xs font-bold text-teal-700">{items.length}</span>
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
        {items.map(listing => <ListingCard key={listing.id} listing={listing} distanceKm={distanceMap[listing.id]} distanceUnit={distanceUnit} onUpdateLocation={onUpdateLocation} isVerified={claimVerifiedSet.has(listing.id)} showDistancePrompt={!isAuthenticated} />)}
      </div>
    </section>
  );
}

export default function DirectoryPage() {
  const directoryId = useId();
  const search = useSearch();
  const [, setLocation] = useLocation();
  const { region: selectedRegion, country: detectedCountry, state: detectedState, city: detectedCity, isDetecting } = useGeo();
  const { isAuthenticated } = useAuth();
  const trpcUtils = trpc.useUtils();
  // Account-only and decorative reads run in the browser only, so the server render spends its time on the listings.
  const inBrowser = typeof window !== "undefined";
  const accountLocationQuery = trpc.accountLocation.get.useQuery(undefined, { enabled: isAuthenticated && inBrowser });
  const savedSearchesQuery = trpc.savedDirectorySearches.getAll.useQuery(undefined, { enabled: isAuthenticated && inBrowser });
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const urlRegion = params.get("region") as RegionKey | null;
  const urlQuery = params.get("q") ?? "";
  const urlCondition = params.get("condition") ?? "";
  const additionalConditions = useMemo<string[]>(() => {
    try {
      const values: unknown = JSON.parse(params.get("conditions") ?? "[]");
      return Array.isArray(values) ? Array.from(new Set(values.filter((value): value is string => typeof value === "string" && CONDITION_FILTER_OPTIONS.includes(value) && value !== urlCondition))).slice(0, 8) : [];
    } catch { return []; }
  }, [params, urlCondition]);
  const conditionMatch: "all" | "any" = params.get("conditionMatch") === "all" ? "all" : "any";
  const urlSpecialty = params.get("specialty") ?? "";
  const urlService = params.get("service") ?? urlSpecialty;
  const urlResourceTopic = normalizeDirectoryResourceTopic(params.get("resourceTopic"));
  const urlSedationOnly = params.get("sedation") === "published";
  const urlType = params.get("type") ?? "";
  const urlCategory = params.get("category") ?? "";
  const urlLocation = params.get("location") ?? "";
  const urlCountry = params.get("country") ?? "";
  const urlCity = params.get("city") ?? "";
  const urlProfession = params.get("profession") ?? "";
  const urlGroup = params.get("group");
  const urlInsurance = params.get("insurance") ?? "";
  const urlLanguage = params.get("language") ?? "";
  const urlAgeGroup = params.get("ageGroup") ?? "";
  const urlVisitType = params.get("visitType") ?? "";
  const urlAvailability = params.get("availability") ?? "";
  const urlTelehealth = params.get("telehealth") ?? "";
  const urlAdaAccessible = params.get("adaAccessible") ?? "";
  const urlVeteranBranch = params.get("veteranBranch") ?? "";
  const urlVeteranEra = params.get("veteranEra") ?? "";
  const urlVeteranBenefit = params.get("veteranBenefit") ?? "";
  const urlSortBy = normalizeDirectorySort(params.get("sort"));
  const parsedRadius = Number(params.get("radiusKm"));
  const urlRadiusKm = params.has("radiusKm") && Number.isFinite(parsedRadius) && parsedRadius >= 10 && parsedRadius < 500 ? Math.round(parsedRadius) : null;
  const urlStrictRadiusOnly = urlRadiusKm !== null && params.get("strictRadiusOnly") !== "0";
  const nearbyRequested = params.get("nearby") === "1";
  // A selected condition is its own durable filter, not merely a search term.
  // This lets visitors refine a search without losing the condition context.
  const urlDiscoveryQuery = urlQuery || urlLocation;
  // state= (US) or province= (CA) from map click; resolve abbreviations to full names
  const urlStateRaw = params.get("state") ?? params.get("province") ?? "";
  const normalizedUrlCategory = urlCategory.trim().toLowerCase();
  // Earlier Dentistry hub links used only a broad category. Keep those durable
  // URLs useful by applying the verified New York Dentist discovery default
  // instead of borrowing an old province from device state.
  const isLegacyDentistryDefault = ["inclusive dentistry", "dentistry"].includes(normalizedUrlCategory)
    && !urlRegion && !urlCountry && !urlStateRaw && !urlCity && !urlProfession && !urlInsurance;
  const effectiveUrlType = isLegacyDentistryDefault ? "Professional" : urlType;
  const effectiveUrlCategory = isLegacyDentistryDefault ? "" : urlCategory;
  const effectiveUrlProfession = isLegacyDentistryDefault ? "Dentist" : urlProfession;
  const effectiveUrlInsurance = urlInsurance;

  const urlLocationScope = useMemo(() => normalizeDirectoryLocationScope({
    region: isLegacyDentistryDefault ? "usa" : urlRegion,
    country: isLegacyDentistryDefault ? "" : urlCountry,
    state: isLegacyDentistryDefault ? "NY" : urlStateRaw,
    city: isLegacyDentistryDefault ? "" : urlCity,
    fallbackRegion: nearbyRequested && selectedRegion !== "all" ? selectedRegion : "all",
    resolveState: resolveStateName,
  }), [isLegacyDentistryDefault, nearbyRequested, selectedRegion, urlCity, urlCountry, urlRegion, urlStateRaw]);
  const resolvedInitialRegion = urlLocationScope.region;
  const resolvedInitialState = urlLocationScope.state;

  const [activeRegion, setActiveRegion] = useState<RegionKey>(resolvedInitialRegion);
  const [conditionFilter, setConditionFilter] = useState(urlCondition);
  const [savedLocationSelection] = useState<SavedLocationSelection | null>(readSavedLocationSelection);
  // GeoFilter cascading state
  const [geoCountry, setGeoCountry] = useState<string>(urlLocationScope.country);
  const [geoState, setGeoState] = useState<string>(resolvedInitialState);
  const [cityFilter, setCityFilter] = useState<string>(urlLocationScope.city);
  const [serviceFilter, setServiceFilter] = useState<string>(urlService);
  const [resourceTopicFilter, setResourceTopicFilter] = useState(urlResourceTopic);
  const [professionFilter, setProfessionFilter] = useState(effectiveUrlProfession);
  const [insuranceFilter, setInsuranceFilter] = useState(effectiveUrlInsurance);
  const [languageFilter, setLanguageFilter] = useState(urlLanguage);
  const [ageGroupFilter, setAgeGroupFilter] = useState<AgeGroupFilter>(normalizeAgeGroupFilter(urlAgeGroup));
  const [visitTypeFilter, setVisitTypeFilter] = useState<VisitTypeFilter>(
    urlVisitType === "in_office" || urlVisitType === "telehealth" ? urlVisitType : urlTelehealth === "yes" ? "telehealth" : "",
  );
  const [availabilityFilter, setAvailabilityFilter] = useState<AvailabilityFilter>(
    urlAvailability === "accepting_new_patients" || urlAvailability === "waitlist" ? urlAvailability : "",
  );
  const [telehealthFilter, setTelehealthFilter] = useState<"" | "yes" | "no">(
    urlTelehealth === "yes" || urlTelehealth === "no" ? urlTelehealth : "",
  );
  const [adaAccessibleFilter, setAdaAccessibleFilter] = useState<"" | "yes" | "no">(
    urlAdaAccessible === "yes" || urlAdaAccessible === "no" ? urlAdaAccessible : "",
  );
  const [publishedSedationOnly, setPublishedSedationOnly] = useState(urlSedationOnly);
  const [veteranBranchFilter, setVeteranBranchFilter] = useState(urlVeteranBranch);
  const [veteranEraFilter, setVeteranEraFilter] = useState(urlVeteranEra);
  const [veteranBenefitFilter, setVeteranBenefitFilter] = useState(urlVeteranBenefit);

  // Debounced search query
  const { trackEvent } = useAnalytics();
  const [searchInput, setSearchInput] = useState(urlDiscoveryQuery);
  const [searchQuery, setSearchQuery] = useState(urlDiscoveryQuery);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSearchInput = (val: string) => {
    setSearchInput(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => { setSearchQuery(val); changeDirectoryFilters({ q: val.trim() || null }); }, 280);
  };

  const resolvedInitialCategory = effectiveUrlCategory.trim() && effectiveUrlCategory.trim().toLowerCase() !== "all" ? effectiveUrlCategory.trim() : CATEGORIES.find(category => category.toLowerCase() !== "all" && category.toLowerCase() === effectiveUrlType.toLowerCase()) ?? "all";
  const [activeCategory, setActiveCategory] = useState<string>(resolvedInitialCategory);
  const initialListingType: DirectoryListingType = resolveDirectoryListingType(effectiveUrlType, urlCondition);
  const [activeListingType, setActiveListingType] = useState<"Organization" | "Professional" | "all">(initialListingType);
  // Professionals split into medical & therapy vs non-medical helpers (advocates, coaches, educators…).
  const professionalGroup: "medical" | "support" | undefined = activeListingType === "Professional" && (urlGroup === "medical" || urlGroup === "support") ? urlGroup : undefined;
  // Phones keep filters behind a button; links to the ZIP search open them.
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  useEffect(() => {
    if (window.location.hash === "#directory-zip-search") setMobileFiltersOpen(true);
  }, []);
  const conditionSearchTerms = useMemo(() => getConditionSearchTerms(conditionFilter), [conditionFilter]);

  const dentalHubOrigin = params.get("via") === "dental-hub" || isLegacyDentistryDefault;
  const useNyDentalWorkbook = dentalHubOrigin && activeRegion === "usa" && ["ny", "new york"].includes(geoState.trim().toLowerCase());
  useEffect(() => {
    if (!useNyDentalWorkbook) return;
    const next = new URLSearchParams();
    if (searchQuery) next.set("query", searchQuery);
    if (cityFilter) next.set("location", cityFilter);
    if (conditionFilter) next.set("specificNeed", conditionFilter);
    if (insuranceFilter) next.set("insurance", insuranceFilter === "__unknown__" ? "unknown" : insuranceFilter);
    if (ageGroupFilter && ageGroupFilter !== "all_ages") next.set("age", ageGroupFilter === "adolescents" ? "teens" : ageGroupFilter);
    if (telehealthFilter) next.set("telehealth", telehealthFilter);
    if (adaAccessibleFilter) next.set("wheelchairAccess", adaAccessibleFilter);
    if (publishedSedationOnly) next.set("sedation", "yes");
    setLocation(`${NY_DENTAL_WORKBOOK_PATH}${next.size ? `?${next.toString()}` : ""}`, { replace: true });
  }, [useNyDentalWorkbook, searchQuery, cityFilter, conditionFilter, insuranceFilter, ageGroupFilter, telehealthFilter, adaAccessibleFilter, publishedSedationOnly, setLocation]);

  // A location URL is authoritative. Reset every scope field, including fields absent
  // from the next URL, so an explicit Alabama choice cannot retain an older country.
  useEffect(() => {
    setActiveRegion(urlLocationScope.region);
    setGeoCountry(urlLocationScope.country);
    setGeoState(urlLocationScope.state);
    setCityFilter(urlLocationScope.city);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setServiceFilter(urlService);
    setResourceTopicFilter(urlResourceTopic);
    setPublishedSedationOnly(urlSedationOnly);
    setProfessionFilter(effectiveUrlProfession);
    setInsuranceFilter(effectiveUrlInsurance);
    setLanguageFilter(urlLanguage);
    setAgeGroupFilter(normalizeAgeGroupFilter(urlAgeGroup));
    setVisitTypeFilter(urlVisitType === "in_office" || urlVisitType === "telehealth" ? urlVisitType : urlTelehealth === "yes" ? "telehealth" : "");
    setAvailabilityFilter(urlAvailability === "accepting_new_patients" || urlAvailability === "waitlist" ? urlAvailability : "");
    setTelehealthFilter(urlTelehealth === "yes" || urlTelehealth === "no" ? urlTelehealth : "");
    setAdaAccessibleFilter(urlAdaAccessible === "yes" || urlAdaAccessible === "no" ? urlAdaAccessible : "");
    setVeteranBranchFilter(urlVeteranBranch);
    setVeteranEraFilter(urlVeteranEra);
    setVeteranBenefitFilter(urlVeteranBenefit);
    setDbSortBy(urlSortBy);
    setSearchInput(urlDiscoveryQuery);
    setSearchQuery(urlDiscoveryQuery);
    setConditionFilter(urlCondition);
    const matchingCategory = effectiveUrlCategory.trim() && effectiveUrlCategory.trim().toLowerCase() !== "all" ? effectiveUrlCategory.trim() : CATEGORIES.find(category => category.toLowerCase() !== "all" && category.toLowerCase() === effectiveUrlType.toLowerCase());
    setActiveCategory(matchingCategory ?? "all");
    setActiveListingType(resolveDirectoryListingType(effectiveUrlType, urlCondition));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlLocationScope, urlService, urlResourceTopic, urlSedationOnly, urlDiscoveryQuery, effectiveUrlType, effectiveUrlCategory, urlCondition, effectiveUrlProfession, effectiveUrlInsurance, urlLanguage, urlAgeGroup, urlVisitType, urlAvailability, urlTelehealth, urlAdaAccessible, urlVeteranBranch, urlVeteranEra, urlVeteranBenefit, urlSortBy]);

  // Nearby condition searches reuse the visitor's selected country or region.
  // No device location is requested unless the visitor deliberately chooses it on the map.
  useEffect(() => {
    if (!nearbyRequested || urlRegion || selectedRegion === "all") return;
    setActiveRegion(selectedRegion);
    if (savedLocationSelection?.region !== selectedRegion) return;
    if (["usa", "canada", "uk"].includes(selectedRegion)) {
      const savedState = savedLocationSelection.level3Label ?? savedLocationSelection.level2Label ?? "";
      setGeoState(resolveStateName(savedState, selectedRegion));
      setGeoCountry("");
    } else {
      setGeoCountry(savedLocationSelection.level2Label ?? "");
      setGeoState("");
    }
  }, [nearbyRequested, urlRegion, selectedRegion, savedLocationSelection]);

  const [showFilters, setShowFilters] = useState(true);
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  // Bookmarks for DB listings
  const { bookmarks, addBookmark, removeBookmark } = useBookmarksContext();
  // User's resolved geolocation for distance sorting
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [distanceOriginLabel, setDistanceOriginLabel] = useState("");
  const savedPostalActivationRef = useRef<string | null>(null);
  const distanceRequestVersion = useRef(0);
  // Radius filter in km (null = no limit). Only active when userLocation is set.
  const [radiusKm, setRadiusKm] = useState<number | null>(urlRadiusKm);
  const [strictRadiusOnly, setStrictRadiusOnly] = useState(urlStrictRadiusOnly);
  const [zipResetVersion, setZipResetVersion] = useState(0);
  useEffect(() => { setRadiusKm(urlRadiusKm); setStrictRadiusOnly(urlStrictRadiusOnly); }, [urlRadiusKm, urlStrictRadiusOnly]);
  const [visibleCount, setVisibleCount] = useState(STATIC_DIRECTORY_PAGE_SIZE);
  const [staticDistanceVersion, setStaticDistanceVersion] = useState(0);
  const nearbyLocationLabel = geoState || geoCountry || (activeRegion !== "all" ? REGION_LABELS[activeRegion]?.label : "your selected location");
  const distanceUnit: DistanceUnit = accountLocationQuery.data?.distanceUnit === "kilometers" ? "kilometers" : "miles";
  const updateLocationFromDirectory = useCallback(() => {
    const section = document.getElementById("directory-zip-search");
    section?.scrollIntoView({ behavior: "auto", block: "center" });
    section?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
  }, []);

  const handleUserLocation = useCallback((lat: number, lng: number) => {
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return;
    distanceRequestVersion.current++;
    setUserLocation({ lat, lng });
    setDbSortBy("distance");
    setDistanceOriginLabel("your selected location");
  }, []);

  const [locationFeedback, setLocationFeedback] = useState<string | null>(null);
  const activateSavedPostalDistance = useCallback(async () => {
    if (!isAuthenticated) {
      startLogin();
      return;
    }
    const preference = accountLocationQuery.data;
    if (!preference) {
      setLocationFeedback("Add your required ZIP or postal code in Account Settings before using distance sorting.");
      setLocation("/account");
      return;
    }
    const requestVersion = ++distanceRequestVersion.current;
    setLocationFeedback("Using your saved ZIP or postal code to calculate approximate distance…");
    try {
      await loadMapScript();
      if (!window.google?.maps) throw new Error("Maps unavailable");
      const geocoder = new window.google.maps.Geocoder();
      const postalOrigin = `${preference.postalCode}, ${preference.countryCode}`;
      const coordinates = await new Promise<{ lat: number; lng: number } | null>(resolve => {
        geocoder.geocode({ address: postalOrigin }, (results, status) => {
          const location = status === "OK" && results?.[0]?.geometry?.location
            ? { lat: results[0].geometry.location.lat(), lng: results[0].geometry.location.lng() }
            : null;
          resolve(location);
        });
      });
      if (requestVersion !== distanceRequestVersion.current) return;
      if (!coordinates) throw new Error("Postal code not found");
      setRadiusKm(normalizePreferredRadiusKm(preference.preferredRadiusKm));
      handleUserLocation(coordinates.lat, coordinates.lng);
      setDistanceOriginLabel(`account ZIP / postal code ${preference.postalCode}`);
      savedPostalActivationRef.current = `${preference.countryCode}:${preference.postalCode}`;
      setLocationFeedback("Approximate distances are based on your saved ZIP or postal code. Your coordinates are not saved.");
    } catch {
      if (requestVersion !== distanceRequestVersion.current) return;
      setLocationFeedback("We could not locate that ZIP or postal code. Update it in Account Settings, or use city and state filters instead.");
    }
  }, [accountLocationQuery.data, handleUserLocation, isAuthenticated, setLocation]);

  useEffect(() => {
    const preference = accountLocationQuery.data;
    const preferenceKey = preference ? `${preference.countryCode}:${preference.postalCode}` : null;
    if (!isAuthenticated || !preferenceKey || userLocation || savedPostalActivationRef.current === preferenceKey) return;
    void activateSavedPostalDistance();
  }, [accountLocationQuery.data, activateSavedPostalDistance, isAuthenticated, userLocation]);

  // Handle region change from GeoFilter — reset country/state
  const handleRegionChange = (r: Region | "all") => {
    setActiveRegion(r as RegionKey);
    setGeoCountry("");
    setGeoState("");
  };

  const listings = useStaticListings();
  const filtered = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();
    const searchLooksLikeLocation = Boolean(normalizedSearch) && (
      (/\d/.test(normalizedSearch) && /\b(?:st\.?|street|rd\.?|road|ave\.?|avenue|blvd\.?|boulevard|dr\.?|drive|ln\.?|lane|suite|ste\.?|postal|zip)\b/i.test(normalizedSearch)) ||
      listings.some(listing => [listing.city, listing.state, listing.country].some(value => value?.trim().toLowerCase() === normalizedSearch))
    );
    const base = listings.filter(l => {
      const matchRegion = activeRegion === "all" || l.region === activeRegion;
      // Country filter: match against l.country (for multi-country regions) or l.state (for USA/Canada/UK)
      const matchCountry = !geoCountry || l.country.toLowerCase() === geoCountry.toLowerCase();
      // State filter: match against l.state (handles both abbreviations like "NY" and full names like "New York")
      const matchState = !geoState || (() => {
        if (!l.state) return false;
        // Direct match (full name vs full name, or abbr vs abbr)
        if (l.state === geoState) return true;
        // Listing uses abbreviation, filter uses full name: resolve listing abbr and compare
        const listingFull = resolveStateName(l.state, l.region);
        if (listingFull === geoState) return true;
        // Listing uses full name, filter uses abbreviation (edge case)
        const filterFull = resolveStateName(geoState, l.region);
        if (l.state === filterFull) return true;
        return false;
      })();
      const matchCategory = activeCategory === "all" || l.category === activeCategory;
      const matchListingType = activeListingType === "all" || l.type === activeListingType;
      const matchCity = !cityFilter || l.city.toLowerCase() === cityFilter.trim().toLowerCase();
      const serviceText = [l.category, l.description, ...(l.services ?? []), ...(l.conditions ?? [])].join(" ").toLowerCase();
      const matchService = !serviceFilter || serviceText.includes(serviceFilter.trim().toLowerCase());
      const topic = DIRECTORY_RESOURCE_TOPICS.find(option => option.value === resourceTopicFilter);
      const matchResourceTopic = !topic || topic.terms.some(term => serviceText.includes(term));
      const matchPublishedSedation = !publishedSedationOnly || serviceText.includes("published sedation option");
      const insuranceText = (l.insurance ?? []).join(" ").toLowerCase();
      const matchProfession = !professionFilter || matchesPublishedProfession([l.category, ...(l.specialties ?? [])], professionFilter);
      const matchInsurance = !insuranceFilter || (
        insuranceFilter === "__unknown__"
          ? (l.insurance ?? []).filter(Boolean).length === 0
          : insuranceText.includes(insuranceFilter.toLowerCase())
      );
      const languageText = (l.languages ?? []).join(" ").toLowerCase();
      const matchLanguage = !languageFilter || languageText.includes(languageFilter.toLowerCase());
      const matchAgeGroup = !ageGroupFilter || (
        ageGroupFilter === "children" ? includesPublishedTerm([l.description, ...(l.services ?? []), ...(l.specialties ?? [])], ["child", "pediatric"])
          : ageGroupFilter === "adolescents" || ageGroupFilter === "teens" ? includesPublishedTerm([l.description, ...(l.services ?? []), ...(l.specialties ?? [])], ["teen", "adolescent"])
          : ageGroupFilter === "adults" ? includesPublishedTerm([l.description, ...(l.services ?? []), ...(l.specialties ?? [])], ["adult"])
          : ageGroupFilter === "seniors" ? includesPublishedTerm([l.description, ...(l.services ?? []), ...(l.specialties ?? [])], ["senior", "geriatric", "older adult"])
          : includesPublishedTerm([l.description, ...(l.services ?? [])], ["all age", "all-age"])
      );
      const matchVisitType = !visitTypeFilter || (
        visitTypeFilter === "telehealth"
          ? includesPublishedTerm([l.description, ...(l.services ?? [])], ["telehealth", "virtual", "remote"])
          : includesPublishedTerm([l.description, ...(l.services ?? [])], ["in-office", "in office"])
      );
      const matchAvailability = !availabilityFilter || (
        availabilityFilter === "accepting_new_patients"
          ? includesPublishedTerm([l.description, ...(l.services ?? [])], ["accepting new patient"])
          : includesPublishedTerm([l.description, ...(l.services ?? [])], ["waitlist"])
      );
      const matchTelehealth = !telehealthFilter || (
        telehealthFilter === "yes"
          ? includesPublishedTerm([l.description, ...(l.services ?? [])], ["telehealth", "virtual", "remote"])
          : includesPublishedTerm([l.description, ...(l.services ?? [])], ["no telehealth", "does not offer telehealth"])
      );
      const matchAdaAccessible = !adaAccessibleFilter || (
        adaAccessibleFilter === "yes"
          ? includesPublishedTerm([l.description, ...(l.services ?? [])], ["ada accessible", "wheelchair accessible"])
          : includesPublishedTerm([l.description, ...(l.services ?? [])], ["not ada accessible", "not wheelchair accessible"])
      );
      const q = normalizedSearch;
      const conditionText = [l.name, l.description, ...(l.conditions ?? []), ...(l.services ?? [])].join(" ").toLowerCase();
      const matchSearch = !q || (!searchLooksLikeLocation && (
        l.name.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q) ||
        l.category.toLowerCase().includes(q) ||
        (l.conditions ?? []).some(c => c.toLowerCase().includes(q)) ||
        (l.services ?? []).some(s => s.toLowerCase().includes(q)) ||
        (l.specialties ?? []).some(s => s.toLowerCase().includes(q))
      ));
      const groups = [conditionSearchTerms, ...additionalConditions.map(value => getConditionSearchTerms(value))].filter(terms => terms.length > 0);
      const matchesGroup = (terms: string[]) => terms.some(term => conditionText.includes(term.toLowerCase()));
      const matchCondition = groups.length === 0 || (conditionMatch === "all" ? groups.every(matchesGroup) : groups.some(matchesGroup));
      return matchRegion && matchCountry && matchState && matchCity && matchCategory && matchListingType && matchService && matchResourceTopic && matchPublishedSedation && matchProfession && matchInsurance && matchLanguage && matchAgeGroup && matchVisitType && matchAvailability && matchTelehealth && matchAdaAccessible && matchSearch && matchCondition;
    });

    const completeAndUnique = base.filter((listing, index, values) => {
      const name = listing.name?.trim();
      const category = listing.category?.trim();
      const country = listing.country?.trim();
      const type = listing.type?.trim();
      if (!name || !category || !country || !type || !(listing.city?.trim() || listing.state?.trim() || hasSourceBackedStreetAddress(listing))) return false;
      const key = listing.website?.trim()
        ? `website:${listing.website.trim().toLowerCase()}`
        : [type, name, listing.address, listing.city, listing.state, country].map(part => String(part ?? "").trim().toLowerCase()).join("|");
      return values.findIndex(candidate => {
        const candidateKey = candidate.website?.trim()
          ? `website:${candidate.website.trim().toLowerCase()}`
          : [candidate.type, candidate.name, candidate.address, candidate.city, candidate.state, candidate.country].map(part => String(part ?? "").trim().toLowerCase()).join("|");
        return candidateKey === key;
      }) === index;
    });

    // If user location is known, sort only listings with a source-backed street address.
    if (userLocation) {
      const cache = (window as any).__abilityHubGeoCache as Record<string, { lat: number; lng: number } | null> | undefined;
      if (cache) {
        const withDist = completeAndUnique.map(l => {
          if (!hasSourceBackedStreetAddress(l)) return { l, dist: Infinity };
          const pos = getCachedListingCoordinate(l, cache);
          const dist = pos ? haversineKm(userLocation.lat, userLocation.lng, pos.lat, pos.lng) : Infinity;
          return { l, dist };
        });
        // Apply the radius only when the user explicitly chooses strict filtering.
        const inRadius = strictRadiusOnly && radiusKm !== null
          ? withDist.filter(({ dist }) => dist <= radiusKm)
          : withDist;
        return inRadius.sort((a, b) => a.dist - b.dist).map(({ l }) => l);
      }
    }
    return completeAndUnique;
  }, [listings, activeRegion, geoCountry, geoState, cityFilter, serviceFilter, resourceTopicFilter, publishedSedationOnly, professionFilter, insuranceFilter, languageFilter, ageGroupFilter, visitTypeFilter, availabilityFilter, telehealthFilter, adaAccessibleFilter, searchQuery, conditionSearchTerms, additionalConditions, conditionMatch, activeCategory, activeListingType, userLocation, radiusKm, strictRadiusOnly, staticDistanceVersion]);

  useEffect(() => {
    if (!userLocation || viewMode !== "list") return;
    const visibleStaticListings = filtered.slice(0, visibleCount).filter(l => hasSourceBackedStreetAddress(l));
    if (visibleStaticListings.length === 0) return;

    let cancelled = false;
    const controller = new AbortController();
    const resolveVisibleStaticDistances = async () => {
      try {
        await loadMapScript();
        if (cancelled || !window.google?.maps) return;

        const geocoder = new window.google.maps.Geocoder();
        const geocode = createBrowserMapGeocode(geocoder);
        const cache = ((window as any).__abilityHubGeoCache ??= {}) as Record<string, { lat: number; lng: number } | null>;
        let changed = false;

        for (const listing of visibleStaticListings) {
          const locationText = listingLocationKey(listing);
          if (!locationText) continue;
          if (cache[locationText] !== undefined) continue;

          let coordinate: { lat: number; lng: number } | null | undefined;
          try {
            const stored = sessionStorage.getItem(`ability-village-directory-street-geocode-v2:${locationText}`);
            coordinate = stored ? JSON.parse(stored) : undefined;
          } catch {
            coordinate = undefined;
          }

          if (coordinate === undefined) {
            const resolved = await resolveDirectoryMapLocation(listing, geocode, controller.signal);
            coordinate = resolved.position?.precision === "street" ? { lat: resolved.position.lat, lng: resolved.position.lng } : null;
            try { sessionStorage.setItem(`ability-village-directory-street-geocode-v2:${locationText}`, JSON.stringify(coordinate)); } catch {}
          }

          cache[locationText] = coordinate ?? null;
          changed = true;
          await new Promise(resolve => setTimeout(resolve, 90));
          if (cancelled) return;
        }

        if (!cancelled && changed) setStaticDistanceVersion(version => version + 1);
      } catch {
        if (!cancelled) setLocationFeedback("Distance could not be calculated for every visible card right now. You can still search by city, state, or ZIP code.");
      }
    };

    void resolveVisibleStaticDistances();
    return () => { cancelled = true; controller.abort(); };
  }, [filtered, isAuthenticated, userLocation, viewMode, visibleCount]);

  // Pre-compute a distanceKm map for all filtered listings when userLocation is set
  const distanceMap = useMemo<Record<string, number>>(() => {
    if (!userLocation) return {};
    const cache = (window as any).__abilityHubGeoCache as Record<string, { lat: number; lng: number } | null> | undefined;
    if (!cache) return {};
    const map: Record<string, number> = {};
    for (const l of filtered) {
      if (!hasSourceBackedStreetAddress(l)) continue;
      const pos = getCachedListingCoordinate(l, cache);
      map[l.id] = pos ? haversineKm(userLocation.lat, userLocation.lng, pos.lat, pos.lng) : Infinity;
    }
    return map;
  }, [filtered, userLocation, staticDistanceVersion]);

  // Fetch claim-verified listing IDs from the DB (approved claims)
  const { data: claimVerifiedIds } = trpc.profile.getVerifiedListingIds.useQuery(undefined, { enabled: typeof window !== "undefined" });
  const claimVerifiedSet = useMemo(() => new Set(claimVerifiedIds ?? []), [claimVerifiedIds]);

  // Reset pagination when filters change
  const prevFilterKey = useMemo(() => `${additionalConditions.join("|")}-${conditionMatch}-${activeRegion}-${geoCountry}-${geoState}-${cityFilter}-${serviceFilter}-${resourceTopicFilter}-${professionFilter}-${insuranceFilter}-${languageFilter}-${ageGroupFilter}-${visitTypeFilter}-${availabilityFilter}-${telehealthFilter}-${adaAccessibleFilter}-${activeCategory}-${activeListingType}-${conditionFilter}-${searchQuery}`, [additionalConditions, conditionMatch, activeRegion, geoCountry, geoState, cityFilter, serviceFilter, resourceTopicFilter, professionFilter, insuranceFilter, languageFilter, ageGroupFilter, visitTypeFilter, availabilityFilter, telehealthFilter, adaAccessibleFilter, activeCategory, activeListingType, conditionFilter, searchQuery]);
  const [lastFilterKey, setLastFilterKey] = useState(prevFilterKey);
  if (prevFilterKey !== lastFilterKey) {
    setLastFilterKey(prevFilterKey);
    setVisibleCount(STATIC_DIRECTORY_PAGE_SIZE);
  }

  // ── DB-backed search (39,000+ records from the directory) ──
  const [dbOffset, setDbOffset] = useState(0);
  const [dbSortBy, setDbSortBy] = useState<DirectorySort>(urlSortBy);
  const [selectedDbListing, setSelectedDbListing] = useState<any | null>(null);
  const DB_PAGE_SIZE = 20;
  // Reset DB page when filters change
  const dbFilterKey = useMemo(() => `${additionalConditions.join("|")}-${conditionMatch}-${activeRegion}-${geoCountry}-${geoState}-${cityFilter}-${serviceFilter}-${resourceTopicFilter}-${professionFilter}-${insuranceFilter}-${languageFilter}-${ageGroupFilter}-${visitTypeFilter}-${availabilityFilter}-${telehealthFilter}-${adaAccessibleFilter}-${publishedSedationOnly}-${veteranBranchFilter}-${veteranEraFilter}-${veteranBenefitFilter}-${activeCategory}-${activeListingType}-${conditionFilter}-${searchQuery}-${isAuthenticated}-${userLocation?.lat ?? ""}-${userLocation?.lng ?? ""}-${dbSortBy}-${strictRadiusOnly}-${radiusKm ?? ""}`, [additionalConditions, conditionMatch, activeRegion, geoCountry, geoState, cityFilter, serviceFilter, resourceTopicFilter, professionFilter, insuranceFilter, languageFilter, ageGroupFilter, visitTypeFilter, availabilityFilter, telehealthFilter, adaAccessibleFilter, publishedSedationOnly, veteranBranchFilter, veteranEraFilter, veteranBenefitFilter, activeCategory, activeListingType, conditionFilter, searchQuery, isAuthenticated, userLocation, dbSortBy, strictRadiusOnly, radiusKm]);
  const [lastDbFilterKey, setLastDbFilterKey] = useState(dbFilterKey);
  if (dbFilterKey !== lastDbFilterKey) {
    setLastDbFilterKey(dbFilterKey);
    setDbOffset(0);
  }
  // Convert USA/Canada selections to their canonical codes, while preserving exact
  // full names for the UK and multi-country regions.
  const dbStateFilter = useMemo(() => {
    if (!geoState) return undefined;
    if (activeRegion === "uk") return geoState;
    const usEntry = Object.entries(US_ABBR_TO_FULL).find(([, v]) => v === geoState);
    if (usEntry) return usEntry[0];
    const caEntry = Object.entries(CA_ABBR_TO_FULL).find(([, v]) => v === geoState);
    if (caEntry) return caEntry[0];
    return geoState;
  }, [activeRegion, geoState]);
  const { data: dbData, isFetching: dbFetching, isError: dbError, refetch: retryDirectorySearch } = trpc.directory.search.useQuery({
    professionalGroup,
    query: searchQuery || undefined,
    condition: conditionFilter || undefined,
    conditionTerms: conditionSearchTerms,
    additionalConditions,
    conditionMatch,
    region: activeRegion !== "all" ? activeRegion : undefined,
    country: geoCountry || undefined,
    state: dbStateFilter,
    city: cityFilter || undefined,
    service: serviceFilter || undefined,
    resourceTopic: resourceTopicFilter || undefined,
    profession: professionFilter || undefined,
    insurance: insuranceFilter || undefined,
    language: languageFilter || undefined,
    ageGroup: ageGroupFilter || undefined,
    visitType: visitTypeFilter || undefined,
    availability: availabilityFilter || undefined,
    telehealth: telehealthFilter || undefined,
    adaAccessible: adaAccessibleFilter || undefined,
    sedationOnly: publishedSedationOnly,
    veteranBranch: veteranBranchFilter || undefined,
    veteranEra: veteranEraFilter || undefined,
    veteranBenefit: veteranBenefitFilter || undefined,
    category: activeCategory !== "all" ? activeCategory : undefined,
    type: activeListingType,
    sortBy: dbSortBy,
    originLat: userLocation ? userLocation.lat : undefined,
    originLng: userLocation ? userLocation.lng : undefined,
    strictRadiusOnly: !!userLocation && strictRadiusOnly,
    radiusKm: userLocation && strictRadiusOnly ? radiusKm ?? undefined : undefined,
    limit: DB_PAGE_SIZE,
    offset: dbOffset,
  }, { keepPreviousData: true, enabled: !useNyDentalWorkbook } as any);
  const filterCountInput = useMemo(() => ({
    professionalChoicesOnly: true,
    professionalGroup,
    query: searchQuery || undefined,
    condition: conditionFilter || undefined,
    conditionTerms: conditionSearchTerms,
    additionalConditions,
    conditionMatch,
    region: activeRegion !== "all" ? activeRegion : undefined,
    country: geoCountry || undefined,
    state: dbStateFilter,
    city: cityFilter || undefined,
    service: serviceFilter || undefined,
    resourceTopic: resourceTopicFilter || undefined,
    profession: professionFilter || undefined,
    insurance: insuranceFilter || undefined,
    language: languageFilter || undefined,
    ageGroup: ageGroupFilter || undefined,
    visitType: visitTypeFilter || undefined,
    availability: availabilityFilter || undefined,
    telehealth: telehealthFilter || undefined,
    adaAccessible: adaAccessibleFilter || undefined,
    sedationOnly: publishedSedationOnly,
    veteranBranch: veteranBranchFilter || undefined,
    veteranEra: veteranEraFilter || undefined,
    veteranBenefit: veteranBenefitFilter || undefined,
    category: activeCategory !== "all" ? activeCategory : undefined,
    type: activeListingType,
    sortBy: dbSortBy,
    originLat: userLocation ? userLocation.lat : undefined,
    originLng: userLocation ? userLocation.lng : undefined,
    strictRadiusOnly: !!userLocation && strictRadiusOnly,
    radiusKm: userLocation && strictRadiusOnly ? radiusKm ?? undefined : undefined,
    limit: DB_PAGE_SIZE,
    offset: 0,
  }), [professionalGroup, searchQuery, conditionFilter, conditionSearchTerms, additionalConditions, conditionMatch, activeRegion, geoCountry, dbStateFilter, cityFilter, serviceFilter, resourceTopicFilter, professionFilter, insuranceFilter, languageFilter, ageGroupFilter, visitTypeFilter, availabilityFilter, telehealthFilter, adaAccessibleFilter, publishedSedationOnly, veteranBranchFilter, veteranEraFilter, veteranBenefitFilter, activeCategory, activeListingType, dbSortBy, isAuthenticated, userLocation, strictRadiusOnly, radiusKm]);
  const { data: filterCounts, isFetching: filterCountsFetching, isError: filterCountsError, refetch: retryFilterCounts } = trpc.directory.getFilterCounts.useQuery(
    filterCountInput,
    // Counts are slow to compute and only help people filtering, so the server render skips them.
    { staleTime: 30_000, keepPreviousData: true, enabled: !useNyDentalWorkbook && typeof window !== "undefined" } as any,
  );
  const visibleConditionFilterOptions = useMemo(() => {
    if (!filterCounts) return conditionFilter ? [conditionFilter] : [];
    return CONDITION_FILTER_OPTIONS.filter(option => filterCounts.condition.values[option] > 0 || option === conditionFilter);
  }, [conditionFilter, filterCounts]);
  const visibleProfessionFilterOptions = useMemo(() => {
    if (!filterCounts) return professionFilter ? [professionFilter] : [];
    return Array.from(new Set([...PROFESSIONAL_FILTER_OPTIONS, ...Object.keys(filterCounts.profession.values)])).filter(option => filterCounts.profession.values[option] > 0 || option === professionFilter).sort((a, b) => a.localeCompare(b));
  }, [filterCounts, professionFilter]);
  const categoryOptions = useMemo(() => Array.from(new Set([
    ...Object.keys(filterCounts?.category.values ?? {}),
    ...(activeCategory !== "all" ? [activeCategory] : []),
  ])).filter(Boolean).sort((a, b) => a.localeCompare(b)), [filterCounts, activeCategory]);
  const languageOptions = useMemo(() => Array.from(new Set([
    ...LANGUAGE_FILTER_OPTIONS, ...Object.keys(filterCounts?.language.values ?? {}), ...(languageFilter ? [languageFilter] : []),
  ])).sort((a, b) => a.localeCompare(b)), [filterCounts, languageFilter]);
  const visibleVeteranBranches = useMemo(() => VETERANS_MILITARY_BRANCHES.filter(option => (filterCounts?.veteranBranch.values[option] ?? 0) > 0 || option === veteranBranchFilter), [filterCounts, veteranBranchFilter]);
  const visibleVeteranEras = useMemo(() => VETERANS_SERVICE_ERAS.filter(option => (filterCounts?.veteranEra.values[option] ?? 0) > 0 || option === veteranEraFilter), [filterCounts, veteranEraFilter]);
  const visibleVeteranBenefits = useMemo(() => VETERANS_BENEFIT_CATEGORIES.filter(option => (filterCounts?.veteranBenefit.values[option] ?? 0) > 0 || option === veteranBenefitFilter), [filterCounts, veteranBenefitFilter]);
  const dbResults = dbData?.results ?? [];
  const dbTotal = dbData?.total ?? 0;
  const totalMatchedListings = dbData ? dbTotal : filtered.length;
  const dbDistanceMap = useMemo<Record<string, number>>(() => Object.fromEntries(
    dbResults.flatMap((result: any) => typeof result.distanceKm === "number" && Number.isFinite(result.distanceKm)
      ? [[String(result.id), result.distanceKm]]
      : []),
  ), [dbResults]);
  const saveSearchMutation = trpc.savedDirectorySearches.save.useMutation({
    onSuccess: () => { void trpcUtils.savedDirectorySearches.getAll.invalidate(); window.scrollTo({ top: 0, behavior: "auto" }); },
  });
  const removeSearchMutation = trpc.savedDirectorySearches.remove.useMutation({
    onSuccess: () => trpcUtils.savedDirectorySearches.getAll.invalidate(),
  });

  const currentSavedSearchQuery = useMemo(() => {
    const next = new URLSearchParams();
    if (activeRegion !== "all") next.set("region", activeRegion);
    if (geoCountry) next.set("country", geoCountry);
    if (geoState) next.set("state", geoState);
    if (cityFilter) next.set("city", cityFilter);
    if (activeListingType !== "all" || conditionFilter) next.set("type", activeListingType);
    if (professionalGroup) next.set("group", professionalGroup);
    if (conditionFilter) next.set("condition", conditionFilter);
    if (additionalConditions.length) next.set("conditions", JSON.stringify(additionalConditions));
    if (additionalConditions.length && conditionMatch === "all") next.set("conditionMatch", "all");
    if (activeCategory !== "all") next.set("category", activeCategory);
    if (serviceFilter) next.set("service", serviceFilter);
    if (resourceTopicFilter) next.set("resourceTopic", resourceTopicFilter);
    if (professionFilter) next.set("profession", professionFilter);
    if (insuranceFilter) next.set("insurance", insuranceFilter);
    if (languageFilter) next.set("language", languageFilter);
    if (ageGroupFilter) next.set("ageGroup", ageGroupFilter);
    if (visitTypeFilter) next.set("visitType", visitTypeFilter);
    if (availabilityFilter) next.set("availability", availabilityFilter);
    if (telehealthFilter) next.set("telehealth", telehealthFilter);
    if (adaAccessibleFilter) next.set("adaAccessible", adaAccessibleFilter);
    if (publishedSedationOnly) next.set("sedation", "published");
    if (veteranBranchFilter) next.set("veteranBranch", veteranBranchFilter);
    if (veteranEraFilter) next.set("veteranEra", veteranEraFilter);
    if (veteranBenefitFilter) next.set("veteranBenefit", veteranBenefitFilter);
    if (searchQuery) next.set("q", searchQuery);
    if (dbSortBy !== "relevance") next.set("sort", dbSortBy);
    if (radiusKm !== null) { next.set("radiusKm", String(radiusKm)); if (!strictRadiusOnly) next.set("strictRadiusOnly", "0"); }
    const query = next.toString();
    return `/directory${query ? `?${query}` : ""}`;
  }, [activeRegion, geoCountry, geoState, cityFilter, activeListingType, professionalGroup, conditionFilter, additionalConditions, conditionMatch, activeCategory, serviceFilter, resourceTopicFilter, professionFilter, insuranceFilter, languageFilter, ageGroupFilter, visitTypeFilter, availabilityFilter, telehealthFilter, adaAccessibleFilter, publishedSedationOnly, veteranBranchFilter, veteranEraFilter, veteranBenefitFilter, searchQuery, dbSortBy, strictRadiusOnly, radiusKm]);

  const changeDirectoryFilters = (changes: Record<string, string | null>) => {
    const next = new URLSearchParams(currentSavedSearchQuery.split("?")[1] ?? "");
    if (urlType.toLowerCase() === "healthcare" && activeListingType === "Professional") next.set("type", "healthcare");
    if (dentalHubOrigin) next.set("via", "dental-hub");
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value); else next.delete(key);
    }
    // An explicit all scope must survive condition selection and reload.
    if (next.has("condition") && !next.has("type")) next.set("type", activeListingType);
    const query = next.toString();
    setLocation(`/directory${query ? `?${query}` : ""}`);
  };
  const updateDirectoryLocationScope = (scope: { region: RegionKey; country?: string; state?: string; city?: string }) => {
    changeDirectoryFilters({ region: scope.region === "all" ? null : scope.region,
      country: scope.country ?? null, state: scope.state ?? null, city: scope.city ?? null,
      province: null, nearby: null });
  };


  const currentSavedSearchLabel = useMemo(() => buildSavedSearchLabel([
    activeListingType !== "all" ? activeListingType : "Full Directory",
    conditionFilter,
    activeCategory !== "all" ? activeCategory : undefined,
    serviceFilter,
    DIRECTORY_RESOURCE_TOPICS.find(option => option.value === resourceTopicFilter)?.label,
    professionFilter,
    insuranceFilter,
    languageFilter,
    ageGroupFilter,
    visitTypeFilter ? `Visit ${visitTypeFilter.replace("_", " ")}` : undefined,
    availabilityFilter ? availabilityFilter.replaceAll("_", " ") : undefined,
    telehealthFilter ? `Telehealth ${telehealthFilter}` : undefined,
    adaAccessibleFilter ? `ADA ${adaAccessibleFilter}` : undefined,
    geoState || geoCountry || (activeRegion !== "all" ? REGION_LABELS[activeRegion]?.label : undefined),
    strictRadiusOnly && userLocation ? formatRadius(radiusKm, distanceUnit) : undefined,
  ]), [activeListingType, conditionFilter, additionalConditions, conditionMatch, activeCategory, serviceFilter, resourceTopicFilter, professionFilter, insuranceFilter, languageFilter, ageGroupFilter, visitTypeFilter, availabilityFilter, telehealthFilter, adaAccessibleFilter, geoState, geoCountry, activeRegion, strictRadiusOnly, userLocation, radiusKm, distanceUnit]);

  const savedSearches = savedSearchesQuery.data ?? [];
  const currentSearchSaved = savedSearches.some(saved => saved.queryString === currentSavedSearchQuery);
  const handleSaveCurrentSearch = () => {
    if (!isAuthenticated) {
      startLogin();
      return;
    }
    if (currentSearchSaved || saveSearchMutation.isPending) return;
    saveSearchMutation.mutate({
      label: currentSavedSearchLabel,
      queryString: currentSavedSearchQuery,
      filters: {
        region: activeRegion,
        country: geoCountry,
        state: geoState,
        city: cityFilter,
        type: activeListingType,
        category: activeCategory,
        condition: conditionFilter,
        additionalConditions,
        conditionMatch,
        service: serviceFilter,
        resourceTopic: resourceTopicFilter,
        profession: professionFilter,
        insurance: insuranceFilter,
        language: languageFilter,
        ageGroup: ageGroupFilter,
        visitType: visitTypeFilter,
        availability: availabilityFilter,
        telehealth: telehealthFilter,
        adaAccessible: adaAccessibleFilter,
        query: searchQuery,
        sedationOnly: publishedSedationOnly,
        veteranBranch: veteranBranchFilter,
        veteranEra: veteranEraFilter,
        veteranBenefit: veteranBenefitFilter,
        sortBy: dbSortBy,
        strictRadiusOnly,
        radiusKm,
        distanceUnit,
      },
    });
  };

  // The server calculates and orders complete database matches before pagination.
  // Do not re-sort a visible page in the browser; that would make later pages
  // appear closer than the first page.
  const orderedDbResults = dbResults;

  const readableDbResults = useMemo(() => {
    const seen = new Set<string>();
    return orderedDbResults.filter((result: any) => {
      const type = result.type === "Professional" || result.type === "Organization" ? result.type : null;
      if (!type || !String(result.name ?? "").trim() || !String(result.category ?? "").trim() || !String(result.country ?? "").trim() || !(String(result.city ?? "").trim() || String(result.state ?? "").trim() || hasSourceBackedStreetAddress(result))) return false;
      // Database counts and pages refer to listing IDs, not shared websites.
      const key = String(result.id ?? "");
      if (!key) return false;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [orderedDbResults]);
  const dbProfessionalResults = readableDbResults.filter((result: any) => result.type === "Professional");
  const dbOrganizationResults = readableDbResults.filter((result: any) => result.type === "Organization");

  const selectedDbDistance = selectedDbListing ? dbDistanceMap[String(selectedDbListing.id)] : undefined;
  const selectedDbDistanceLabel = typeof selectedDbDistance === "number" && Number.isFinite(selectedDbDistance)
    ? formatDistance(selectedDbDistance, distanceUnit)
    : undefined;

  const featured = filtered.filter(l => l.featured);
  const rest = filtered.filter(l => !l.featured);
  const visibleFeatured = featured.slice(0, Math.min(visibleCount, featured.length));
  const restBudget = Math.max(0, visibleCount - featured.length);
  const visibleRest = rest.slice(0, restBudget);
  const totalVisible = visibleFeatured.length + visibleRest.length;
  const hasMore = totalVisible < filtered.length;
  const visibleFeaturedProfessionals = visibleFeatured.filter(listing => listing.type === "Professional");
  const visibleFeaturedOrganizations = visibleFeatured.filter(listing => listing.type === "Organization");
  const visibleRestProfessionals = visibleRest.filter(listing => listing.type === "Professional");
  const visibleRestOrganizations = visibleRest.filter(listing => listing.type === "Organization");
  const hasHealthcareProfessionalScope = urlType.trim().toLowerCase() === "healthcare" || activeCategory === "Rehabilitation" || activeCategory === "Inclusive Dentistry";
  const removeUrlFilter = (key: string) => {
    const nextParams = new URLSearchParams(currentSavedSearchQuery.split("?")[1] ?? "");
    if (hasHealthcareProfessionalScope) nextParams.set("type", "healthcare");
    nextParams.delete(key);
    const nextSearch = nextParams.toString();
    setLocation(`/directory${nextSearch ? `?${nextSearch}` : ""}`);
  };

  // Active filter chips for display
  const activeFilters: { label: string; onRemove: () => void }[] = [];
  if (activeRegion !== "all") {
    activeFilters.push({
      label: `${REGION_LABELS[activeRegion]?.flag ?? ""} ${REGION_LABELS[activeRegion]?.label ?? activeRegion}`,
      onRemove: () => updateDirectoryLocationScope({ region: "all" }),
    });
  }
  if (geoCountry) {
    activeFilters.push({ label: `📍 ${geoCountry}`, onRemove: () => updateDirectoryLocationScope({ region: activeRegion }) });
  }
  if (geoState) {
    activeFilters.push({ label: `📌 ${geoState}`, onRemove: () => updateDirectoryLocationScope({ region: activeRegion, country: geoCountry }) });
  }
  if (cityFilter) {
    activeFilters.push({ label: `City: ${cityFilter}`, onRemove: () => updateDirectoryLocationScope({ region: activeRegion, country: geoCountry, state: geoState }) });
  }
  if (serviceFilter) {
    activeFilters.push({ label: `Service: ${serviceFilter}`, onRemove: () => changeDirectoryFilters({ service: null, specialty: null }) });
  }
  if (resourceTopicFilter) activeFilters.push({ label: `Need: ${DIRECTORY_RESOURCE_TOPICS.find(option => option.value === resourceTopicFilter)?.label}`, onRemove: () => changeDirectoryFilters({ resourceTopic: null }) });
  if (strictRadiusOnly && userLocation && radiusKm !== null) {
    activeFilters.push({ label: formatRadius(radiusKm, distanceUnit), onRemove: () => changeDirectoryFilters({ strictRadiusOnly: "0" }) });
  }
  if (publishedSedationOnly) {
    activeFilters.push({ label: "Published sedation option", onRemove: () => changeDirectoryFilters({ sedation: null }) });
  }
  if (veteranBranchFilter) activeFilters.push({ label: `Veterans branch: ${veteranBranchFilter}`, onRemove: () => changeDirectoryFilters({ veteranBranch: null }) });
  if (veteranEraFilter) activeFilters.push({ label: `Service era: ${veteranEraFilter}`, onRemove: () => changeDirectoryFilters({ veteranEra: null }) });
  if (veteranBenefitFilter) activeFilters.push({ label: `Benefit: ${veteranBenefitFilter}`, onRemove: () => changeDirectoryFilters({ veteranBenefit: null }) });
  if (activeCategory !== "all") {
    activeFilters.push({ label: `🏷 ${activeCategory}`, onRemove: () => changeDirectoryFilters({ category: null }) });
  }
  if (conditionFilter) {
    activeFilters.push({
      label: `Condition: ${conditionFilter}`,
      onRemove: () => {
        changeDirectoryFilters({ condition: null, conditions: null, conditionMatch: null });
      },
    });
  }
  for (const extra of additionalConditions) activeFilters.push({ label: `Additional condition: ${extra}`, onRemove: () => changeDirectoryFilters({ conditions: JSON.stringify(additionalConditions.filter(value => value !== extra)) }) });
  if (professionFilter) {
    activeFilters.push({ label: `Profession: ${professionFilter}`, onRemove: () => { setProfessionFilter(""); removeUrlFilter("profession"); } });
  }
  if (insuranceFilter) {
    const insuranceLabel = INSURANCE_FILTER_OPTIONS.find(option => option.value === insuranceFilter)?.label ?? insuranceFilter;
    activeFilters.push({ label: `Insurance: ${insuranceLabel}`, onRemove: () => { setInsuranceFilter(""); removeUrlFilter("insurance"); } });
  }
  if (languageFilter) {
    activeFilters.push({ label: `Language: ${languageFilter}`, onRemove: () => { setLanguageFilter(""); removeUrlFilter("language"); } });
  }
  if (ageGroupFilter) {
    const ageLabel = AGE_GROUP_FILTER_OPTIONS.find(option => option.value === ageGroupFilter)?.label ?? "All ages";
    activeFilters.push({ label: `Ages served: ${ageLabel}`, onRemove: () => { setAgeGroupFilter(""); removeUrlFilter("ageGroup"); } });
  }
  if (visitTypeFilter) {
    const visitLabel = VISIT_TYPE_FILTER_OPTIONS.find(option => option.value === visitTypeFilter)?.label ?? visitTypeFilter;
    activeFilters.push({ label: `Visit: ${visitLabel}`, onRemove: () => { setVisitTypeFilter(""); removeUrlFilter("visitType"); } });
  }
  if (availabilityFilter) {
    const availabilityLabel = AVAILABILITY_FILTER_OPTIONS.find(option => option.value === availabilityFilter)?.label ?? availabilityFilter;
    activeFilters.push({ label: `Availability: ${availabilityLabel}`, onRemove: () => { setAvailabilityFilter(""); removeUrlFilter("availability"); } });
  }
  if (telehealthFilter) {
    activeFilters.push({ label: `Telehealth: ${telehealthFilter === "yes" ? "Yes — published" : "No — published"}`, onRemove: () => { setTelehealthFilter(""); removeUrlFilter("telehealth"); } });
  }
  if (adaAccessibleFilter) {
    activeFilters.push({ label: `ADA accessible: ${adaAccessibleFilter === "yes" ? "Yes — published" : "No — published"}`, onRemove: () => { setAdaAccessibleFilter(""); removeUrlFilter("adaAccessible"); } });
  }
  if (activeListingType !== "all" && !hasHealthcareProfessionalScope) {
    activeFilters.push({ label: activeListingType, onRemove: () => changeDirectoryFilters({ type: "all" }) });
  }
  if (searchQuery) {
    activeFilters.push({ label: `🔍 "${searchQuery}"`, onRemove: () => { if (debounceRef.current) clearTimeout(debounceRef.current); setSearchInput(""); setSearchQuery(""); changeDirectoryFilters({ q: null, location: null }); } });
  }

  const clearAllFilters = () => {
    setActiveRegion("all");
    setGeoCountry("");
    setGeoState("");
    setCityFilter("");
    setServiceFilter("");
    setResourceTopicFilter("");
    setDistanceOriginLabel("");
    setPublishedSedationOnly(false);
    setVeteranBranchFilter("");
    setVeteranEraFilter("");
    setVeteranBenefitFilter("");
    setActiveCategory("all");
    setConditionFilter("");
    setProfessionFilter("");
    setInsuranceFilter("");
    setLanguageFilter("");
    setAgeGroupFilter("");
    setVisitTypeFilter("");
    setAvailabilityFilter("");
    setTelehealthFilter("");
    setAdaAccessibleFilter("");
    setActiveListingType(hasHealthcareProfessionalScope ? "Professional" : "all");
    setSearchInput("");
    setSearchQuery("");
    distanceRequestVersion.current++;
    setUserLocation(null);
    setZipResetVersion(version => version + 1);
    const preference = accountLocationQuery.data;
    if (preference) savedPostalActivationRef.current = `${preference.countryCode}:${preference.postalCode}`;
    setRadiusKm(null);
    setStrictRadiusOnly(false);
    setDbSortBy("relevance");
    setDbOffset(0);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setLocation(hasHealthcareProfessionalScope ? "/directory?type=healthcare" : "/directory");
  };

  const directoryHref = (overrides: Partial<{
    region: RegionKey;
    country: string;
    state: string;
    city: string;
    type: "Organization" | "Professional" | "all";
    condition: string;
  }> = {}) => {
    const next = new URLSearchParams();
    const values = {
      region: activeRegion,
      country: geoCountry,
      state: geoState,
      city: cityFilter,
      type: activeListingType,
      condition: conditionFilter,
      ...overrides,
    };
    if (values.type !== "all" || values.condition) next.set("type", values.type);
    if (values.condition) next.set("condition", values.condition);
    if (values.region !== "all") next.set("region", values.region);
    if (values.country) next.set("country", values.country);
    if (values.state) next.set("state", values.state);
    if (values.city) next.set("city", values.city);
    const query = next.toString();
    return `/directory${query ? `?${query}` : ""}`;
  };

  const listingTypeLabel = activeListingType === "Professional"
    ? "Professionals"
    : activeListingType === "Organization"
      ? "Organizations"
      : "Directory";
  const directoryBreadcrumb = [
    { name: "Directory", href: "/directory" },
    ...(activeListingType === "all" ? [] : [{ name: listingTypeLabel, href: directoryHref({ type: activeListingType, condition: "", region: "all", country: "", state: "", city: "" }) }]),
    ...(conditionFilter ? [{ name: conditionFilter, href: directoryHref({ region: "all", country: "", state: "", city: "" }) }] : []),
    ...(activeRegion !== "all" ? [{ name: REGION_LABELS[activeRegion]?.label ?? activeRegion, href: directoryHref({ country: "", state: "", city: "" }) }] : []),
    ...(geoCountry ? [{ name: geoCountry, href: directoryHref({ state: "", city: "" }) }] : []),
    ...(geoState ? [{ name: geoState, href: directoryHref({ city: "" }) }] : []),
    ...(cityFilter ? [{ name: cityFilter, href: directoryHref() }] : []),
  ];
  const locationTitle = geoState || geoCountry || cityFilter || (activeRegion !== "all" ? REGION_LABELS[activeRegion]?.label : null);
  const isDentistDirectory = activeListingType === "Professional" && professionFilter.trim().toLowerCase() === "dentist";
  const isHealthcareDirectory = !isDentistDirectory && (isLegacyDentistryDefault || effectiveUrlType.trim().toLowerCase() === "healthcare" || activeCategory === "Rehabilitation" || activeCategory === "Inclusive Dentistry");
  const isNewYorkScope = activeRegion === "usa" && geoState === "New York";
  const isFullDirectory = !conditionFilter && !isHealthcareDirectory && !isDentistDirectory && activeListingType === "all";
  const resultTypeLabel = activeListingType === "all" ? "Listings" : activeListingType === "Organization" ? "Organizations" : "Professionals";
  const professionalResultLabel = isDentistDirectory ? "Dentists" : isHealthcareDirectory ? "Healthcare Professionals" : "Professionals";
  const directoryTitle = conditionFilter
    ? `${locationTitle ? `${locationTitle} ` : ""}${conditionFilter}${isDentistDirectory ? " Dentist Directory" : ` ${listingTypeLabel}`}`
    : isDentistDirectory
      ? `${locationTitle ? `${locationTitle} ` : ""}Dentist Directory`
      : isHealthcareDirectory
      ? `${locationTitle ? `${locationTitle} ` : ""}Healthcare Professional Directory`
      : isFullDirectory
        ? `${locationTitle ? `${locationTitle} ` : ""}Full Directory`
      : locationTitle
        ? `${locationTitle} ${activeListingType === "Organization" ? "Support Organization Directory" : activeListingType === "Professional" ? "Professional Directory" : "Disability Directory"}`
        : activeListingType === "all"
          ? "Global Disability Directory"
          : `${listingTypeLabel} Directory`;
  // Search URLs remain interactive/deep-linkable; only metadata collapses them.
  const directorySearchHref = directoryHref();
  const directoryCanonicalHref = "/directory";

  useEffect(() => {
    trackRecentlyViewed({
      id: `directory:${directorySearchHref}`,
      kind: "directory",
      title: directoryTitle,
      subtitle: activeRegion !== "all" ? (REGION_LABELS[activeRegion]?.label ?? activeRegion) : "Worldwide directory",
      href: directorySearchHref,
    });
  }, [activeRegion, directorySearchHref, directoryTitle]);

  const openRecentProfile = (item: RecentlyViewedItem) => {
    const listing = item.data?.listing;
    if (listing && typeof listing === "object") {
      setSelectedDbListing(listing);
      return;
    }
    setLocation(item.href);
  };

  return (
    <>
      <SEO
        title={directoryTitle}
        description={conditionFilter
          ? `Find ${listingTypeLabel.toLowerCase()} who support people with ${conditionFilter}, with location-aware directory filters across Ability Village.`
          : isDentistDirectory
            ? "Search published dentist classifications by exact location, published insurance detail, and other available provider fields."
            : isHealthcareDirectory || activeListingType === "Professional"
            ? "Search published disability and healthcare professionals by name, specialty, condition, service, and exact location."
            : activeListingType === "all" ? "Search all public professionals and organizations by state, province, condition, name, specialty, and service." : "Search disability organizations by service, condition, and exact location."}
        url={directoryCanonicalHref}
        breadcrumbs={[
          ...directoryBreadcrumb.map(({ name, href }) => ({ name, url: href })),
          { name: directoryTitle, url: directoryCanonicalHref },
        ]}
        jsonLd={readableDbResults.length ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: directoryTitle,
          numberOfItems: readableDbResults.length,
          itemListElement: readableDbResults.slice(0, 20).map((result: any, index: number) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": result.type === "Professional" ? "MedicalBusiness" : "Organization",
              name: String(result.name),
              ...(result.website ? { url: String(result.website) } : {}),
              address: { "@type": "PostalAddress", ...(result.city ? { addressLocality: String(result.city) } : {}), ...(result.state ? { addressRegion: String(result.state) } : {}), addressCountry: String(result.country) },
            },
          })),
        } : undefined}
      />
      <PageLayout
      title={directoryTitle}
      subtitle={conditionFilter
        ? `Published ${resultTypeLabel.toLowerCase()} matched to ${conditionFilter}. Use the exact country, state or province, and city controls to narrow the results.`
        : isDentistDirectory
          ? "Published dentist classifications. Use exact location and source-published details to narrow results."
          : isHealthcareDirectory || activeListingType === "Professional"
          ? "Published professionals across 100+ countries. Results match professional details; location controls determine geographic scope."
          : activeListingType === "all" ? "Search professionals, organizations, and practical support by condition, occupation, service, insurance, and location. Find grants and financial assistance, or enter a U.S. ZIP to look nearby." : "Published disability-support organizations across 100+ countries. Use location controls to narrow geographic scope."}
      heroColor="oklch(0.22 0.06 240)"
      badge={`${dbFetching && !dbData ? "Loading" : totalMatchedListings.toLocaleString()} ${resultTypeLabel}`}
      breadcrumb={directoryBreadcrumb.map(({ name, href }) => ({ label: name, href }))}
      breadcrumbAccessory={<RecentlyViewed variant="light" excludeHref={directorySearchHref} className="mb-4" onOpenProfile={openRecentProfile} />}
    >
      <div className="max-w-7xl mx-auto px-4 py-8">
        {isDetecting && <div role="status" aria-live="polite" className="mb-5 flex items-center gap-3 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950"><Loader2 className="h-4 w-4 shrink-0 animate-spin text-sky-700 motion-reduce:animate-none" /><span><strong>Finding your approximate location…</strong> Your selected directory filters stay in control.</span></div>}
        {nearbyRequested && conditionFilter && (
          <section className="mb-6 rounded-2xl border border-teal-200 bg-teal-50 p-5" aria-label="Nearby provider search">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <h2 className="font-bold text-teal-950">Starting with {nearbyLocationLabel}</h2>
                <p className="mt-1 text-sm leading-relaxed text-teal-900">
                  Showing professional matches for {conditionFilter}. Choose a different region, country, or state above at any time. Ability Village does not request your device location automatically.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Results first: filters live in a sidebar (desktop) or behind a Filters button (phones). */}
        <div className="lg:grid lg:grid-cols-[19rem_minmax(0,1fr)] lg:items-start lg:gap-8">
        <aside id="directory-filter-panel" aria-label="Directory filters" className={`${mobileFiltersOpen ? "block" : "hidden"} min-w-0 lg:block [&_.grid]:grid-cols-1 [&_.flex-wrap]:gap-2`}>
        <CompactLocationSelector
          activeRegion={activeRegion}
          geoCountry={geoCountry}
          geoState={geoState}
          cityFilter={cityFilter}
          searchInput={searchInput}
          isAuthenticated={isAuthenticated}
          hasAccountLocation={Boolean(accountLocationQuery.data)}
          distanceActive={Boolean(userLocation)}
          filteredCount={dbData ? dbTotal : null}
          stateCounts={filterCounts?.state}
          countsFetching={filterCountsFetching}
          onRegionChange={(r) => updateDirectoryLocationScope({ region: r })}
          onCountryChange={(country) => updateDirectoryLocationScope({ region: activeRegion, country })}
          onStateChange={(state) => {
            const [region, ...parts] = state.split(":");
            if (activeRegion === "all" && (region === "usa" || region === "canada")) updateDirectoryLocationScope({ region, state: parts.join(":") });
            else updateDirectoryLocationScope({ region: activeRegion, country: geoCountry, state });
          }}
          onCityChange={(city) => updateDirectoryLocationScope({ region: activeRegion, country: geoCountry, state: geoState, city })}
          onSearchInput={handleSearchInput}
          onUseAccountZip={activateSavedPostalDistance}
        />

        <div className="mb-6 rounded-2xl border border-teal-100 bg-white px-4 pb-4">
          <DirectoryZipSearch key={zipResetVersion}
            activeLabel={distanceOriginLabel}
            onUseAccountZip={isAuthenticated && accountLocationQuery.data ? activateSavedPostalDistance : undefined}
            onResolved={origin => {
              handleUserLocation(origin.lat, origin.lng);
              setDistanceOriginLabel(`ZIP ${origin.postalCode}${origin.city ? ` — ${origin.city}` : ""}`);
              changeDirectoryFilters({ region: "usa", country: null, city: null, state: geoState && USA_STATES.includes(geoState) ? geoState : null, sort: "distance" });
            }}
            onClear={() => {
              distanceRequestVersion.current++; setUserLocation(null); setDistanceOriginLabel(""); setStrictRadiusOnly(false); setRadiusKm(null);
              changeDirectoryFilters({ sort: null, radiusKm: null, strictRadiusOnly: null });
            }}
          />
        </div>


        <section className="mb-6 rounded-2xl border border-teal-200 bg-teal-50/60 p-4" aria-labelledby="directory-browse-heading">
          <h2 id="directory-browse-heading" className="text-base font-bold text-slate-950">Browse the directory</h2>
          <p className="mt-1 text-sm leading-6 text-slate-700">Combine a condition with what you need: a professional, grants and financial help, therapy, housing, or another service. Any condition keeps the search open to all conditions.</p>
          {filterCountsError && <p role="alert" className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">Filter choices and counts could not load. Your directory results and selected filters remain available. <button type="button" onClick={() => void retryFilterCounts()} className="min-h-11 font-bold underline underline-offset-2">Retry filter choices</button></p>}
          <div className="mt-4 grid min-w-0 gap-4 md:grid-cols-2 xl:grid-cols-3 md:items-start">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-700" id={`${directoryId}-type-label`}>Listing type</span>
              <select aria-labelledby={`${directoryId}-type-label`} value={activeListingType} disabled={hasHealthcareProfessionalScope || isDentistDirectory} onChange={event => changeDirectoryFilters({ type: event.target.value, profession: null, insurance: null, ageGroup: null, visitType: null, availability: null, telehealth: null, adaAccessible: null, sedation: null })} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700 disabled:bg-slate-100">
                <option value="all">All listings — professionals &amp; organizations</option>
                <option value="Professional">Professionals</option>
                <option value="Organization">Organizations</option>
              </select>
              {(hasHealthcareProfessionalScope || isDentistDirectory) && <span className="mt-1 block text-xs text-slate-600">This specialized search stays professional-only. <Link href="/directory" className="underline text-teal-800">Open all listings</Link></span>}
            </label>
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-700" id={`${directoryId}-condition-label`}>Condition</span>
                <select aria-labelledby={`${directoryId}-condition-label`} value={conditionFilter} onChange={(event) => changeDirectoryFilters({ condition: event.target.value || null, ...(!event.target.value ? { conditions: null, conditionMatch: null } : {}) })} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700">
                  <option value="">{!filterCounts && filterCountsFetching ? "Loading matching conditions…" : filterCounts && filterCounts.condition.total === 0 ? "No matching conditions" : filterOptionLabel("Any condition", filterCounts?.condition.total, filterCountsFetching)}</option>
                  {visibleConditionFilterOptions.map(option => <option key={option} value={option}>{filterOptionLabel(option, filterCounts?.condition.values[option], filterCountsFetching)}</option>)}
                </select>
                <span className="mt-1 block text-xs text-slate-500">{activeListingType === "Professional" ? "Only conditions with matching professionals are listed." : "Only conditions with matching public listings in the current location and listing type appear. Counts reflect your other filters."}</span>
              </label>
              <label className="block min-w-0">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">What do you need?</span>
                <select aria-label="What do you need?" value={resourceTopicFilter} onChange={event => changeDirectoryFilters({ resourceTopic: event.target.value || null, ...(event.target.value === "grants_financial" ? { type: "all", profession: null, insurance: null, category: null, ageGroup: null, availability: null, visitType: null, telehealth: null, adaAccessible: null, sedation: null } : {}) })} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:ring-2 focus:ring-teal-700">
                  <option value="">{filterOptionLabel("Any service or resource", filterCounts?.resourceTopic.total, filterCountsFetching)}</option>
                  {DIRECTORY_RESOURCE_TOPICS.map(option => <option key={option.value} value={option.value}>{filterOptionLabel(option.label, filterCounts?.resourceTopic.values[option.value], filterCountsFetching)}</option>)}
                </select>
                {resourceTopicFilter === "grants_financial" && <span className="mt-1 block text-xs leading-5 text-slate-600">Matches recorded funding information, not a guarantee of eligibility or an open application. <Link href="/grants" className="font-semibold text-teal-800 underline">Explore the grants guide</Link></span>}
              </label>
              <label className="block min-w-0">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">Profession / occupation</span>
                <select aria-label="Profession / occupation" value={professionFilter} onChange={event => changeDirectoryFilters({ profession: event.target.value || null, ...(event.target.value ? { type: "Professional" } : {}) })} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:ring-2 focus:ring-teal-700">
                  <option value="">{filterOptionLabel("Any profession", filterCounts?.profession.total, filterCountsFetching)}</option>
                  {visibleProfessionFilterOptions.map(option => <option key={option} value={option}>{filterOptionLabel(option, filterCounts?.profession.values[option], filterCountsFetching)}</option>)}
                </select>
              </label>
              <label className="block min-w-0">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">Recorded category / specialty</span>
                <select aria-label="Recorded category / specialty" value={activeCategory} onChange={event => changeDirectoryFilters({ category: event.target.value === "all" ? null : event.target.value })} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:ring-2 focus:ring-teal-700">
                  <option value="all">{filterOptionLabel("Any category", filterCounts?.category.total, filterCountsFetching)}</option>
                  {categoryOptions.map(option => <option key={option} value={option}>{filterOptionLabel(option, filterCounts?.category.values[option], filterCountsFetching)}</option>)}
                </select>
              </label>
              {/* Sort dropdown */}
              <div className="min-w-0">
                <label htmlFor={`${directoryId}-sort`} className="block text-xs font-semibold uppercase tracking-wider text-slate-700">Sort by:</label>
                <select
                  id={`${directoryId}-sort`}
                  value={dbSortBy}
                  onChange={e => { changeDirectoryFilters({ sort: e.target.value === "relevance" ? null : e.target.value }); if (e.target.value === "distance" && !userLocation) updateLocationFromDirectory(); }}
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                >
                  <option value="relevance">Best Match</option>
                  <option value="state_asc">State / province A → Z (by country)</option>
                  <option value="name_asc">A → Z</option>
                  <option value="name_desc">Z → A</option>
                  <option value="newest">Recently Added</option>
                  <option value="distance">Distance from my ZIP</option>
                </select>
                {dbSortBy === "distance" && !userLocation && <p className="mt-1 text-xs leading-5 text-indigo-900">Enter your ZIP above to activate distance sorting. ZIP origins are not stored in shared links or saved searches.{urlRadiusKm !== null && " Your saved radius will apply after you enter a ZIP."}</p>}
              </div>
          </div>
          {conditionFilter && <div className="mt-4 grid min-w-0 gap-3 border-t border-teal-200 pt-4 sm:grid-cols-2">
            <label className="block min-w-0"><span className="text-xs font-semibold text-slate-700">Add another condition</span><select aria-label="Add another condition" value="" onChange={event => { if (event.target.value) changeDirectoryFilters({ conditions: JSON.stringify([...additionalConditions, event.target.value]) }); }} disabled={additionalConditions.length >= 8} className="mt-1 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950"><option value="">Choose an additional condition</option>{visibleConditionFilterOptions.filter(option => option !== conditionFilter && !additionalConditions.includes(option)).map(option => <option key={option} value={option}>{filterOptionLabel(option, filterCounts?.condition.values[option], filterCountsFetching)}</option>)}</select></label>
            <label className="block min-w-0"><span className="text-xs font-semibold text-slate-700">Match selected conditions</span><select aria-label="Match selected conditions" value={conditionMatch} onChange={event => changeDirectoryFilters({ conditionMatch: event.target.value })} className="mt-1 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950"><option value="any">Any selected condition (OR)</option><option value="all">All selected conditions (AND)</option></select><span className="mt-1 block text-xs leading-5 text-slate-600">Matches recorded condition or service information, not an assessment of clinical fit.</span></label>
          </div>}
        </section>
        {resourceTopicFilter === "grants_financial" && <DirectoryFinancialHelp condition={conditionFilter} region={activeRegion} />}

        {isNewYorkScope && (
          <section className="mb-6 flex flex-col gap-4 rounded-2xl border border-indigo-200 bg-indigo-50 p-4 sm:flex-row sm:items-center sm:justify-between" aria-label="New York distance sorting">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-indigo-700" />
              <div>
                <h2 className="text-sm font-bold text-indigo-950">New York is your active directory scope</h2>
                <p className="mt-1 text-sm leading-6 text-indigo-900">Only New York results are included. Enter your ZIP above to rank listings with source-backed addresses closest first.</p>
              </div>
            </div>
            <button type="button" onClick={updateLocationFromDirectory} className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${userLocation && dbSortBy === "distance" ? "bg-indigo-700 text-white" : "border border-indigo-200 bg-white text-indigo-800 hover:bg-indigo-100"}`}>
              <Navigation className="h-4 w-4" /> {userLocation && dbSortBy === "distance" ? "Closest first" : "Enter ZIP for closest first"}
            </button>
          </section>
        )}

        {/* Professional-only filters. Location remains above; free-text search never matches addresses. */}
        {showFilters && (
          <section id={`${directoryId}-filters`} className="mb-6 space-y-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm" aria-labelledby="professional-filter-heading">
            <div>
              <h2 id="professional-filter-heading" className="text-base font-bold text-slate-950">More directory filters</h2>
              <p className="mt-1 text-sm text-slate-700">Insurance, language, age, visit, availability, and accessibility details are available when recorded. Provider-detail filters switch to professional results so the visible counts and listings agree. Unknown information does not mean a service or insurance is unavailable.</p>
            </div>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">Specific service or support</span>
              <input value={serviceFilter} onChange={event => changeDirectoryFilters({ service: event.target.value || null })} placeholder="e.g., speech therapy, respite, financial assistance" className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-950 outline-none focus:ring-2 focus:ring-teal-700" />
            </label>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">Profession</span>
                <select aria-label="Profession" value={professionFilter} onChange={(event) => changeDirectoryFilters({ profession: event.target.value, ...(event.target.value ? { type: "Professional" } : {}) })} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700">
                  <option value="">{filterOptionLabel("Any profession", filterCounts?.profession.total, filterCountsFetching)}</option>
                  {visibleProfessionFilterOptions.map(option => <option key={option} value={option}>{filterOptionLabel(option, filterCounts?.profession.values[option], filterCountsFetching)}</option>)}
                </select>
                <span className="mt-1 block text-xs text-slate-500">Only specialties with matching professionals are listed.</span>
              </label>
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">Insurance</span>
                <select aria-label="Insurance" value={insuranceFilter} onChange={(event) => changeDirectoryFilters({ insurance: event.target.value || null, ...(event.target.value ? { type: "Professional" } : {}) })} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700">
                  <option value="">{filterOptionLabel("Any published insurance detail", filterCounts?.insurance.total, filterCountsFetching)}</option>
                  {INSURANCE_FILTER_OPTIONS.map(option => <option key={option.value} value={option.value}>{filterOptionLabel(option.label, filterCounts?.insurance.values[option.value], filterCountsFetching)}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">Language</span>
                <select aria-label="Language" value={languageFilter} onChange={(event) => changeDirectoryFilters({ language: event.target.value || null, ...(event.target.value ? { type: "Professional" } : {}) })} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700">
                  <option value="">{filterOptionLabel("Any published language", filterCounts?.language.total, filterCountsFetching)}</option>
                  {languageOptions.map(option => <option key={option} value={option}>{filterOptionLabel(option, filterCounts?.language.values[option], filterCountsFetching)}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">Age group</span>
                <select aria-label="Age group" value={ageGroupFilter} onChange={(event) => changeDirectoryFilters({ ageGroup: event.target.value || null, ...(event.target.value ? { type: "Professional" } : {}) })} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700">
                  <option value="">{filterOptionLabel("Any age group", filterCounts?.ageGroup.total, filterCountsFetching)}</option>
                  {AGE_GROUP_FILTER_OPTIONS.map(option => <option key={option.value} value={option.value}>{filterOptionLabel(option.label, filterCounts?.ageGroup.values[option.value], filterCountsFetching)}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">Visit type</span>
                <select aria-label="Visit type" value={visitTypeFilter} onChange={(event) => changeDirectoryFilters({ visitType: event.target.value || null, ...(event.target.value ? { type: "Professional" } : {}) })} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700">
                  <option value="">{filterOptionLabel("Any published visit type", filterCounts?.visitType.total, filterCountsFetching)}</option>
                  {VISIT_TYPE_FILTER_OPTIONS.map(option => <option key={option.value} value={option.value}>{filterOptionLabel(option.label, filterCounts?.visitType.values[option.value], filterCountsFetching)}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">Availability</span>
                <select aria-label="Availability" value={availabilityFilter} onChange={(event) => changeDirectoryFilters({ availability: event.target.value || null, ...(event.target.value ? { type: "Professional" } : {}) })} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700">
                  <option value="">{filterOptionLabel("Any published availability detail", filterCounts?.availability.total, filterCountsFetching)}</option>
                  {AVAILABILITY_FILTER_OPTIONS.map(option => <option key={option.value} value={option.value}>{filterOptionLabel(option.label, filterCounts?.availability.values[option.value], filterCountsFetching)}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">ADA accessible</span>
                <select aria-label="ADA accessible" value={adaAccessibleFilter} onChange={(event) => changeDirectoryFilters({ adaAccessible: event.target.value || null, ...(event.target.value ? { type: "Professional" } : {}) })} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700">
                  <option value="">{filterOptionLabel("Any published detail", filterCounts?.adaAccessible.total, filterCountsFetching)}</option><option value="yes">{filterOptionLabel("Yes — source mentions accessibility", filterCounts?.adaAccessible.values.yes, filterCountsFetching)}</option><option value="no">{filterOptionLabel("No — source states unavailable", filterCounts?.adaAccessible.values.no, filterCountsFetching)}</option>
                </select>
              </label>
            </div>
            <div className="rounded-xl border border-teal-100 bg-teal-50 p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-teal-950">Dental detail: published sedation option</p>
                  <p className="mt-1 max-w-2xl text-xs leading-5 text-teal-900">This optional filter shows reviewed listings whose source text explicitly mentioned sedation. Confirm current availability, clinical fit, and scheduling with the provider.</p>
                </div>
                <button type="button" onClick={() => changeDirectoryFilters({ sedation: publishedSedationOnly ? null : "published", ...(!publishedSedationOnly ? { type: "Professional" } : {}) })} className={`rounded-lg px-4 py-2 text-xs font-bold transition-colors ${publishedSedationOnly ? "bg-teal-700 text-white" : "border border-teal-300 bg-white text-teal-800 hover:bg-teal-100"}`}>
                  {publishedSedationOnly ? "Sedation filter on" : filterOptionLabel("Show published sedation", filterCounts?.sedation.values.published, filterCountsFetching)}
                </button>
              </div>
            </div>

            {/* Distance radius filter — only shown when user location is known */}
            {userLocation && (
              <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4">
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-indigo-950">Distance sorting</p>
                    <p className="mt-1 text-xs leading-5 text-indigo-900">Use your entered ZIP or selected location to rank the complete matching result set by available source-backed distance before pagination.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => { changeDirectoryFilters({ sort: "distance" }); setViewMode("list"); }}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-colors ${dbSortBy === "distance" ? "bg-indigo-700 text-white" : "border border-indigo-200 bg-white text-indigo-800 hover:bg-indigo-100"}`}
                  >
                    <Navigation className="h-3.5 w-3.5" /> Sort by distance
                  </button>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor={`${directoryId}-radius`} className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Distance Radius</label>
	                  <div className="flex items-center gap-2">
	                    <span className="text-xs font-medium text-teal-700">
	                      {formatRadius(radiusKm, distanceUnit)}
	                    </span>
	                    {radiusKm !== null && (
                      <button
                        onClick={() => changeDirectoryFilters({ radiusKm: null, strictRadiusOnly: null })}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200 hover:bg-teal-100 transition-colors"
                        title="Clear radius filter"
                      >
                        <X className="h-3 w-3" /> Clear
                      </button>
                    )}
                  </div>
                </div>
                <input
                  id={`${directoryId}-radius`}
                  type="range"
                  min={10}
                  max={500}
                  step={10}
                  value={radiusKm ?? 500}
                  aria-valuetext={formatRadius(radiusKm, distanceUnit)}
                  onChange={e => {
                    const val = Number(e.target.value);
                    changeDirectoryFilters({ radiusKm: val >= 500 ? null : String(val), strictRadiusOnly: strictRadiusOnly ? null : "0" });
                  }}
                  className="w-full h-2 rounded-full accent-teal-600 cursor-pointer"
                />
	                <div className="flex justify-between text-xs text-gray-500 mt-1">
	                  <span>{distanceUnit === "miles" ? "6 mi" : "10 km"}</span>
	                  <span className="text-gray-500">Drag to filter</span>
	                  <span>Any distance</span>
	                </div>
	                <div className="mt-3 flex flex-wrap gap-2">
	                  {RADIUS_PRESETS_KM.map(km => (
                    <button
                      key={km}
                      type="button"
                      onClick={() => changeDirectoryFilters({ radiusKm: km >= 500 ? null : String(km), strictRadiusOnly: strictRadiusOnly ? null : "0" })}
	                      className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${(radiusKm ?? 500) === km ? "bg-indigo-700 text-white" : "bg-white text-indigo-800 border border-indigo-100 hover:bg-indigo-100"}`}
	                    >
	                      {formatRadiusPreset(km, distanceUnit)}
	                    </button>
	                  ))}
	                </div>
	                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-indigo-100 bg-white px-3 py-2">
	                  <div>
	                    <p id={`${directoryId}-strict-radius-label`} className="text-xs font-bold text-indigo-950">Only show results within this radius</p>
	                    <p className="mt-0.5 text-xs text-indigo-800">When on, results outside {formatRadius(radiusKm, distanceUnit).toLowerCase()} are hidden instead of only sorted lower.</p>
	                  </div>
	                  <button
	                    type="button"
	                    onClick={() => changeDirectoryFilters({ radiusKm: String(radiusKm ?? 80), strictRadiusOnly: strictRadiusOnly ? "0" : null })}
	                    className={`inline-flex items-center rounded-full border px-1 py-1 text-xs font-bold transition-colors ${strictRadiusOnly ? "border-indigo-700 bg-indigo-700 text-white" : "border-indigo-200 bg-indigo-50 text-indigo-800"}`}
	                    aria-pressed={strictRadiusOnly}
	                    aria-labelledby={`${directoryId}-strict-radius-label ${directoryId}-strict-radius-state`}
	                  >
	                    <span className={`mr-2 inline-flex h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${strictRadiusOnly ? "translate-x-5" : "translate-x-0"}`} aria-hidden="true" />
	                    <span id={`${directoryId}-strict-radius-state`} className="px-2">{strictRadiusOnly ? "On" : "Off"}</span>
	                  </button>
	                </div>
	                <button
	                  type="button"
	                  onClick={updateLocationFromDirectory}
	                  className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-indigo-800 underline underline-offset-2 hover:text-indigo-950"
	                >
	                  <MapPin className="h-3.5 w-3.5" /> Update Location
	                </button>
	              </div>
	            )}
            {!userLocation && (
              <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-indigo-950">Sort by distance</p>
                    <p className="mt-1 max-w-2xl text-xs leading-5 text-indigo-900">Enter a U.S. ZIP above to see available source-backed distances and sort the complete matching result set before pagination. No account required.</p>
                  </div>
                  <button
                    type="button"
                    onClick={updateLocationFromDirectory}
                    className="inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-white px-4 py-2 text-xs font-bold text-indigo-800 hover:bg-indigo-100 transition-colors"
                  >
                    <Navigation className="h-3.5 w-3.5" /> Enter a ZIP for distance
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        </aside>
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <div role="group" aria-label="Listing type" className="inline-flex rounded-xl border border-slate-300 bg-white p-1">
              {/* Three lists, as on the original directory: professionals, non-medical helpers, organizations. */}
              {([
                ["all", null, "All"],
                ["Professional", "medical", "Professionals"],
                ["Professional", "support", "Non-medical helpers"],
                ["Organization", null, "Organizations"],
              ] as const).map(([value, group, label]) => {
                const pressed = activeListingType === value && (value !== "Professional" || professionalGroup === group || (!professionalGroup && group === "medical"));
                return (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={pressed}
                    disabled={(hasHealthcareProfessionalScope || isDentistDirectory) && value !== "Professional"}
                    onClick={() => changeDirectoryFilters({ type: value, group, profession: null, insurance: null, ageGroup: null, visitType: null, availability: null, telehealth: null, adaAccessible: null, sedation: null })}
                    className={`min-h-10 rounded-lg px-3 text-sm font-semibold transition ${pressed ? "bg-teal-800 text-white" : "text-slate-700 hover:bg-slate-100"} disabled:opacity-40`}
                  >{label}</button>
                );
              })}
            </div>
            <button type="button" onClick={() => setMobileFiltersOpen(open => !open)} aria-expanded={mobileFiltersOpen} aria-controls="directory-filter-panel" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 lg:hidden">
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" /> {mobileFiltersOpen ? "Hide filters" : "Filters"}{activeFilters.length ? ` (${activeFilters.length})` : ""}
            </button>
          </div>
          {activeListingType !== "Organization" && !isDentistDirectory && (
            <ul aria-label="Browse by profession" className="mb-5 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
              {DIRECTORY_PROFESSION_CHIPS.map(([label, value]) => (
                <li key={value} className="shrink-0">
                  <button type="button" aria-pressed={professionFilter === value} onClick={() => changeDirectoryFilters({ profession: professionFilter === value ? null : value, ...(professionFilter === value ? {} : { type: "Professional" }) })} className={`min-h-10 rounded-full border px-3 text-sm font-semibold transition ${professionFilter === value ? "border-teal-800 bg-teal-800 text-white" : "border-slate-300 bg-white text-slate-800 hover:border-teal-600 hover:bg-teal-50"}`}>{label}</button>
                </li>
              ))}
            </ul>
          )}
        {/* ── Prominent Search Bar ── */}
        <div className="mb-6 bg-white rounded-2xl border border-gray-200 shadow-md p-4">
          <div className="flex items-center gap-2 mb-3">
            <Search className="h-5 w-5 text-teal-700" />
            <h2 className="text-base font-bold text-gray-900"><label htmlFor={`${directoryId}-search`}>{activeListingType === "all" ? "Search All Listings" : activeListingType === "Organization" ? "Search Organizations" : "Search Professionals"}</label></h2>
            <span className="ml-auto text-xs text-gray-600">{dbData ? totalMatchedListings.toLocaleString() : "Loading"} {resultTypeLabel.toLowerCase()}</span>
          </div>
            <div className="flex flex-wrap gap-3 sm:flex-nowrap">
            <div className="relative min-w-0 flex-1 basis-full sm:basis-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
              <input
                id={`${directoryId}-search`}
                type="text"
                value={searchInput}
                onChange={e => handleSearchInput(e.target.value)}
                placeholder="Search by name, specialty, condition, or service..."
                className="w-full pl-10 pr-24 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                {searchQuery && (
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-100">
                    {(conditionFilter || searchQuery ? dbTotal : filtered.length).toLocaleString()} found
                  </span>
                )}
                {searchInput && (
                  <button onClick={() => { if (debounceRef.current) clearTimeout(debounceRef.current); setSearchInput(""); setSearchQuery(""); changeDirectoryFilters({ q: null, location: null }); }} aria-label="Clear search" className="text-gray-600 hover:text-gray-800 transition-colors">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
            {/* Map / List toggle */}
            <div className="flex rounded-xl border border-gray-200 overflow-hidden bg-white shadow-sm flex-shrink-0">
              <button
                onClick={() => setViewMode("list")}
                aria-label="List view"
                className={`flex items-center gap-1.5 px-3 py-3 text-sm font-medium transition-colors ${
                  viewMode === "list" ? "bg-teal-700 text-white" : "text-gray-600 hover:bg-gray-50"
                }`}
                title="List view"
              >
                <List className="h-4 w-4" />
                <span className="hidden sm:inline">List</span>
              </button>
              <button
                onClick={() => setViewMode("map")}
                aria-label="Near Me map view"
                className={`flex items-center gap-1.5 px-3 py-3 text-sm font-medium transition-colors ${
                  viewMode === "map" ? "bg-teal-700 text-white" : "text-gray-600 hover:bg-gray-50"
                }`}
                title="Map view"
              >
                <Map className="h-4 w-4" />
                <span className="hidden sm:inline">Near Me</span>
              </button>
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              aria-label="Toggle directory filters" aria-controls={`${directoryId}-filters`}
              aria-expanded={showFilters}
              className={`hidden items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-colors flex-shrink-0 ${
                showFilters || activeCategory !== "all" || publishedSedationOnly
                  ? "border-teal-500 text-teal-700 bg-teal-50"
                  : "border-gray-200 text-gray-600 bg-white hover:border-gray-300"
              }`}
            >
              <Filter className="h-4 w-4" />
              <span>Filters</span>
              {(activeCategory !== "all" || publishedSedationOnly) && (
                <span className="ml-1 px-1.5 py-0.5 rounded-full text-xs bg-teal-600 text-white">{Number(activeCategory !== "all") + Number(publishedSedationOnly)}</span>
              )}
            </button>
            <button
              type="button"
              onClick={handleSaveCurrentSearch}
              aria-label={currentSearchSaved ? "Search saved" : "Save this search"}
              disabled={isAuthenticated && (currentSearchSaved || saveSearchMutation.isPending)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-bold transition-colors flex-shrink-0 ${
                currentSearchSaved
                  ? "border-orange-200 text-orange-700 bg-orange-50"
                  : "border-teal-200 text-teal-800 bg-teal-50 hover:bg-teal-100"
              } disabled:opacity-70 disabled:cursor-not-allowed`}
              title={isAuthenticated ? "Save this filter and radius combination" : "Sign in to save this search"}
            >
              <Bookmark className={`h-4 w-4 ${currentSearchSaved ? "fill-current" : ""}`} />
              <span className="hidden sm:inline">{currentSearchSaved ? "Search saved" : "Save this search"}</span>
            </button>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <p className="text-gray-500">Use the location filters to set geography. Search matches recorded names, occupations, services, and conditions. Enter a ZIP in the filters for distance; use city and state for geographic filtering.</p>
            {locationFeedback && <p className="font-medium text-teal-800" role="status">{locationFeedback}</p>}
          </div>
          {dbData?.queryRejectedAsLocation && (
            <p role="status" className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-950">That looks like a location rather than a provider detail. Use the country, state or province, and city controls above to choose where to search.</p>
          )}
          {/* Submit org link */}
          <div className="mt-3 flex flex-col items-start gap-3 border-t border-gray-100 pt-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs text-gray-500">Can't find a {activeListingType === "Organization" ? "support organization" : "professional"}? Help us grow the directory.</p>
              <Link href="/medical-tourism" className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-900">
                <Globe className="h-3.5 w-3.5" /> Planning care travel? Explore Medical Tourism
              </Link>
            </div>
            <button
              onClick={() => setShowSubmitModal(true)}
              className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-700 transition-colors hover:bg-orange-100"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Submit an Organization
            </button>
          </div>
        </div>

        {isAuthenticated && savedSearches.length > 0 && (
          <section className="mb-6 rounded-2xl border border-orange-100 bg-orange-50/60 p-4" aria-label="Saved directory searches">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-orange-950">Saved searches</h2>
                <p className="text-xs text-orange-800">Return quickly to favorite filter, radius, and distance combinations.</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {savedSearches.slice(0, 8).map(saved => (
                <span key={saved.id} className="inline-flex items-center overflow-hidden rounded-full border border-orange-200 bg-white text-xs font-semibold text-orange-800 shadow-sm">
                  <Link href={saved.queryString} className="px-3 py-1.5 hover:bg-orange-50">
                    {saved.label}
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeSearchMutation.mutate({ id: saved.id })}
                    className="border-l border-orange-100 px-2 py-1.5 text-orange-500 hover:bg-orange-100 hover:text-orange-700"
                    title={`Remove saved search ${saved.label}`}
                    aria-label={`Remove saved search ${saved.label}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </span>
              ))}
            </div>
          </section>
        )}

        {/* ── Active filter chips ── */}
        {activeFilters.length > 0 && (
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Active:</span>
            {activeFilters.map(f => (
              <button
                key={f.label}
                onClick={f.onRemove}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-200 hover:bg-teal-100 transition-colors"
              >
                {f.label}
                <X className="h-3 w-3 opacity-60" />
              </button>
            ))}
            <button
              onClick={clearAllFilters}
              className="text-xs text-gray-600 hover:text-gray-800 underline ml-1 transition-colors"
            >
              Clear all
            </button>
          </div>
        )}

        {showFilters && activeListingType !== "Professional" && (
          <details className="mb-6 rounded-xl border border-blue-200 bg-blue-50/60 p-4" aria-labelledby="veterans-directory-filter-heading">
            <summary className="cursor-pointer text-sm font-bold text-blue-950">Veterans service filters</summary><div className="mt-3"><p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-800">Veterans Resource Directory</p><h2 id="veterans-directory-filter-heading" className="mt-1 text-base font-bold text-slate-950">Veterans service filters</h2><p className="mt-1 text-sm leading-6 text-slate-700">Find approved Veterans resources by the branch, service era, or benefit-navigation area they publish. Options appear only when a matching organization is available in the current location and filter scope.</p></div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <label className="block"><span className="text-xs font-semibold uppercase tracking-wider text-slate-700">Branch</span><select aria-label="Branch" value={veteranBranchFilter} onChange={event => changeDirectoryFilters({ veteranBranch: event.target.value || null, ...(event.target.value ? { type: "Organization" } : {}) })} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900"><option value="">{filterOptionLabel("Any branch", filterCounts?.veteranBranch.total, filterCountsFetching)}</option>{visibleVeteranBranches.map(option => <option key={option} value={option}>{filterOptionLabel(option, filterCounts?.veteranBranch.values[option], filterCountsFetching)}</option>)}</select></label>
              <label className="block"><span className="text-xs font-semibold uppercase tracking-wider text-slate-700">Service era</span><select aria-label="Service era" value={veteranEraFilter} onChange={event => changeDirectoryFilters({ veteranEra: event.target.value || null, ...(event.target.value ? { type: "Organization" } : {}) })} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900"><option value="">{filterOptionLabel("Any service era", filterCounts?.veteranEra.total, filterCountsFetching)}</option>{visibleVeteranEras.map(option => <option key={option} value={option}>{filterOptionLabel(option, filterCounts?.veteranEra.values[option], filterCountsFetching)}</option>)}</select></label>
              <label className="block"><span className="text-xs font-semibold uppercase tracking-wider text-slate-700">Benefit navigation</span><select aria-label="Benefit navigation" value={veteranBenefitFilter} onChange={event => changeDirectoryFilters({ veteranBenefit: event.target.value || null, ...(event.target.value ? { type: "Organization" } : {}) })} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900"><option value="">{filterOptionLabel("Any benefit area", filterCounts?.veteranBenefit.total, filterCountsFetching)}</option>{visibleVeteranBenefits.map(option => <option key={option} value={option}>{filterOptionLabel(option, filterCounts?.veteranBenefit.values[option], filterCountsFetching)}</option>)}</select></label>
            </div>
          </details>
        )}

        {/* Map view */}
        {viewMode === "map" && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} />
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                Directory map — {dbTotal.toLocaleString()} matches
              </h2>
              <span className="text-xs text-gray-500 ml-1">Pins show this results page; locality-only pins are approximate.</span>
            </div>
            <Suspense fallback={
              <div className="w-full h-[520px] rounded-2xl bg-gray-100 flex items-center justify-center">
                <div className="flex items-center gap-2 text-gray-500">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span className="text-sm">Loading map…</span>
                </div>
              </div>
            }>
              <DirectoryMap
                listings={readableDbResults}
                activeRegion={activeRegion}
                onUserLocation={(lat, lng) => { handleUserLocation(lat, lng); changeDirectoryFilters({ sort: "distance" }); }}
                radiusKm={radiusKm}
                userLocation={userLocation}
                distanceUnit={distanceUnit}
                onSelectListing={setSelectedDbListing}
                onUserLocationError={setLocationFeedback}
                totalMatchedListings={dbTotal}
                currentPageLabel={`Results ${readableDbResults.length ? dbOffset + 1 : 0}–${dbOffset + readableDbResults.length}`}
                isLoading={dbFetching}
              />
            </Suspense>
          </div>
        )}

        {/* No results */}
        {viewMode === "list" && filtered.length === 0 && dbResults.length === 0 && !dbFetching && (
          <div className="text-center py-16">
            <Globe className="h-12 w-12 text-gray-200 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No listings found</h3>
            <p className="text-gray-500 text-sm mb-4">{dbData?.queryRejectedAsLocation ? "Use the location filters to choose a country, state or province, or city. The search field is only for provider details." : "Try adjusting your search or filters."}</p>
            <button
              onClick={clearAllFilters}
              className="text-sm text-teal-700 hover:underline"
            >Clear all filters</button>
          </div>
        )}

        {/* Distance-sorted banner */}
        {viewMode === "list" && userLocation && dbSortBy === "distance" && (
          <div className="mb-5 flex items-center gap-2 px-4 py-3 rounded-xl bg-teal-50 border border-teal-200 text-sm text-teal-800">
            <Navigation className="h-4 w-4 flex-shrink-0" style={{ color: "oklch(0.48 0.12 192)" }} />
	            <span><strong>Matching records sorted by available distance</strong> from {distanceOriginLabel || "your selected location"}; source-backed coordinates first, unknown distances last{strictRadiusOnly && radiusKm !== null ? `; limited to ${formatRadius(radiusKm, distanceUnit).toLowerCase()}` : ""}</span>
	            <button
	              onClick={updateLocationFromDirectory}
	              className="ml-auto text-xs text-teal-700 hover:text-teal-800 underline"
	            >Update Location</button>
	            <button
	              onClick={() => { distanceRequestVersion.current++; setUserLocation(null); setDistanceOriginLabel(""); setLocationFeedback(null); changeDirectoryFilters({ sort: null, radiusKm: null, strictRadiusOnly: null }); }}
	              className="text-xs text-teal-700 hover:text-teal-800 underline"
	            >Clear</button>
          </div>
        )}

        {/* ── DB-backed directory results (39,000+ from the directory) ── */}
        {(viewMode === "list" || viewMode === "map") && (
          <div className="mt-8" data-testid="directory-results" aria-busy={dbFetching}>
            {/* Complete public result set */}
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.48 0.12 192)" }} />
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                {activeListingType === "Professional" ? professionalResultLabel : activeListingType === "Organization" ? "Organizations" : "Full Directory"}
              </h2>
              <span className="text-xs px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-100 font-semibold">
                {dbFetching ? "Loading..." : `${dbTotal.toLocaleString()} results`}
              </span>

            </div>
            <p className="text-sm text-gray-500 mb-5">
              {conditionFilter
                ? isDentistDirectory
                  ? `Published dentist classifications matched to ${conditionFilter}. A condition match is source-reported information, not a guarantee of care fit, availability, insurance, accommodations, or treatment.`
                  : `Published ${resultTypeLabel.toLowerCase()} matched to ${conditionFilter}. Click a card for source-reported details and confirm current support directly.`
                : isDentistDirectory
                  ? "Published dentist classifications in the Ability Village directory. Insurance details are discovery signals only; confirm current participation and care directly with the practice."
                  : activeListingType === "Professional"
                    ? `${professionalResultLabel} in the Ability Village directory — therapists, doctors, specialists, and support services. Click any card for full details.`
                  : activeListingType === "Organization"
                    ? "Organizations in the Ability Village directory. Click any card for full details."
                    : "Professionals and organizations in the Ability Village directory — therapists, doctors, specialists, and support services. Click any card for full details."}
            </p>
            {/* Tasteful sponsor spot — one premium placement above the results grid */}
            <SponsorPlacement
              context="Professional Directory"
              targetAudience="families searching for disability professionals and organizations"
              targetPath={activeCategory !== "all"
                ? `/directory?category=${encodeURIComponent(activeCategory)}`
                : searchQuery.trim()
                  ? `/directory?q=${encodeURIComponent(searchQuery.trim().toLowerCase())}`
                  : "/directory"}
              variant="banner"
              className="mb-5"
            />

            {dbError ? (
              <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
                <p>The full directory could not load. Your filters are kept; please try again.</p>
                <button type="button" onClick={() => void retryDirectorySearch()} className="mt-3 min-h-11 rounded-lg bg-teal-800 px-4 py-2 font-bold text-white">Try loading directory again</button>
              </div>
            ) : dbFetching && dbOffset === 0 ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-teal-700" />
                <span className="ml-3 text-gray-500">Loading directory...</span>
              </div>
            ) : readableDbResults.length === 0 && !dbFetching ? (
              <div className="text-center py-12 text-gray-500">
                <Building2 className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p>{isDentistDirectory ? "No complete, location-identified dentist records were found for these published filters." : "No complete, location-identified directory records were found for your current filters."}</p>
                {isDentistDirectory && <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-500">A missing result is not a statement about a practice’s services or insurance. We publish dental records only after their provider classification and source evidence are reviewed.</p>}
              </div>
            ) : (
              <>
                <div className="space-y-9">
                  {(activeListingType === "all" ? [{ key: "all", label: "All listings", items: readableDbResults }] : [
                    { key: "Professional", label: "Professionals", items: activeListingType === "Organization" ? [] : dbProfessionalResults },
                    { key: "Organization", label: "Organizations", items: activeListingType === "Professional" ? [] : dbOrganizationResults },
                  ]).map(section => section.items.length > 0 && (
                    <section key={section.key} aria-labelledby={`directory-${section.key.toLowerCase()}-heading`}>
                      {activeListingType === "all" && <div className="mb-4 flex items-center gap-3"><h3 id={`directory-${section.key.toLowerCase()}-heading`} className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>{section.label}</h3><span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">{section.items.length} on this page</span></div>}
                      <div className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
                        {section.items.map((listing: any) => <DbDirectoryCard key={listing.id} showListingType={activeListingType === "all"} listing={listing} distanceKm={dbDistanceMap[String(listing.id)]} distanceUnit={distanceUnit} isAuthenticated={isAuthenticated} onUpdateLocation={updateLocationFromDirectory} onOpen={() => {
                          setSelectedDbListing(listing);
                          trackRecentlyViewed({ id: `profile:${listing.id}`, kind: "profile", title: listing.name, subtitle: [listing.type, listing.city, listing.state].filter(Boolean).join(" · "), href: `/directory?type=${encodeURIComponent(listing.type)}&q=${encodeURIComponent(listing.name)}`, data: { listing } });
                        }} />)}
                      </div>
                    </section>
                  ))}
                </div>

                {/* DB Pagination */}
                <div className="mt-8 flex items-center justify-center gap-4">
                  {dbOffset > 0 && (
                    <button
                      onClick={() => setDbOffset(o => Math.max(0, o - DB_PAGE_SIZE))}
                      disabled={dbFetching}
                      className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:border-teal-400 transition-all disabled:opacity-50"
                    >
                      ← Previous
                    </button>
                  )}
                  <span className="text-sm text-gray-500">
                    {dbFetching ? <Loader2 className="h-4 w-4 animate-spin inline" /> : (
                      <>Showing <strong>{readableDbResults.length ? dbOffset + 1 : 0}–{dbOffset + readableDbResults.length}</strong> complete records from <strong>{dbTotal.toLocaleString()}</strong> matched records</>
                    )}
                  </span>
                  {dbOffset + DB_PAGE_SIZE < dbTotal && (
                    <button
                      onClick={() => setDbOffset(o => o + DB_PAGE_SIZE)}
                      disabled={dbFetching}
                      className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:-translate-y-0.5 shadow-sm disabled:opacity-50"
                      style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                    >
                      Next →
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {/* Curated listing results: keep mixed types distinct and correctly labeled. */}
        {viewMode === "list" && activeListingType !== "all" && visibleFeatured.length > 0 && <StaticListingGrid title={conditionFilter ? "Featured Matches" : `Featured ${activeListingType === "Professional" ? professionalResultLabel : "Organizations"}`} items={visibleFeatured} distanceMap={distanceMap} distanceUnit={distanceUnit} isAuthenticated={isAuthenticated} onUpdateLocation={updateLocationFromDirectory} claimVerifiedSet={claimVerifiedSet} />}
        {viewMode === "list" && activeListingType !== "all" && visibleRest.length > 0 && <StaticListingGrid title={conditionFilter ? "Additional Matches" : `More ${activeListingType === "Professional" ? professionalResultLabel : "Organizations"}`} items={visibleRest} distanceMap={distanceMap} distanceUnit={distanceUnit} isAuthenticated={isAuthenticated} onUpdateLocation={updateLocationFromDirectory} claimVerifiedSet={claimVerifiedSet} />}
        {viewMode === "list" && activeListingType === "all" && <>
          <StaticListingGrid title="Featured Professionals" items={visibleFeaturedProfessionals} distanceMap={distanceMap} distanceUnit={distanceUnit} isAuthenticated={isAuthenticated} onUpdateLocation={updateLocationFromDirectory} claimVerifiedSet={claimVerifiedSet} />
          <StaticListingGrid title="Featured Organizations" items={visibleFeaturedOrganizations} distanceMap={distanceMap} distanceUnit={distanceUnit} isAuthenticated={isAuthenticated} onUpdateLocation={updateLocationFromDirectory} claimVerifiedSet={claimVerifiedSet} />
          <StaticListingGrid title="Professionals" items={visibleRestProfessionals} distanceMap={distanceMap} distanceUnit={distanceUnit} isAuthenticated={isAuthenticated} onUpdateLocation={updateLocationFromDirectory} claimVerifiedSet={claimVerifiedSet} />
          <StaticListingGrid title="Organizations" items={visibleRestOrganizations} distanceMap={distanceMap} distanceUnit={distanceUnit} isAuthenticated={isAuthenticated} onUpdateLocation={updateLocationFromDirectory} claimVerifiedSet={claimVerifiedSet} />
        </>}

        {/* Load More pagination */}
        {viewMode === "list" && hasMore && (
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500 mb-3">
              Showing <strong>{totalVisible.toLocaleString()}</strong> of <strong>{filtered.length.toLocaleString()}</strong> listings
            </p>
            <button
              onClick={() => setVisibleCount(c => c + STATIC_DIRECTORY_PAGE_SIZE)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition-all hover:-translate-y-0.5 shadow-sm"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              Load More Listings
            </button>
          </div>
        )}
        {viewMode === "list" && !hasMore && filtered.length > STATIC_DIRECTORY_PAGE_SIZE && (
          <div className="mt-6 text-center text-sm text-gray-500">
            All {filtered.length.toLocaleString()} listings shown
          </div>
        )}

        <DirectoryCoverageReport />

        </div>
        </div>
        <section id="why-use-this-directory" className="mb-6 border-y border-teal-100 bg-teal-50/70 py-5 scroll-mt-28" aria-labelledby="why-use-directory-heading">
          <div className="mx-auto grid max-w-5xl gap-5 px-5 md:grid-cols-[1fr_1.35fr] md:items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">How Ability Village directory results work</p>
              <h2 id="why-use-directory-heading" className="mt-2 text-2xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Why use this directory?</h2>
            </div>
            <div className="space-y-2 text-sm leading-6 text-slate-700">
              <p><strong>Start with location.</strong> Your country, state or province, and city selections are authoritative. Broaden them only when you choose to.</p>
              <p><strong>Use published details.</strong> Search and filters match provider names, specialties, services, conditions, and other information recorded in a listing—not streets or location labels.</p>
              <p><strong>Confirm before deciding.</strong> Listings are a discovery aid, not a clinical recommendation or guarantee of availability, insurance coverage, accessibility, or fit. Contact the provider directly to verify current details.</p>
            </div>
          </div>
        </section>

        {/* Browse by region summary (list mode only) */}
        {viewMode === "list" && activeRegion === "all" && filtered.length > 0 && (
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {(["usa", "canada", "uk", "europe", "africa", "south-america", "middle-east", "asia-pacific"] as const).map(r => (
              <button
                key={r}
                onClick={() => updateDirectoryLocationScope({ region: r })}
                className="p-5 bg-white rounded-2xl border border-gray-100 hover:border-teal-200 hover:shadow-md transition-all text-left group"
              >
                <div className="text-3xl mb-2">{REGION_LABELS[r].flag}</div>
                <div className="font-bold text-gray-900 text-sm group-hover:text-teal-700 transition-colors">{REGION_LABELS[r].label}</div>
                <div className="text-xs text-gray-500 mb-1">{REGION_LABELS[r].description}</div>
                <div className="text-sm font-bold text-teal-700">{REGION_LABELS[r].count} listings</div>
              </button>
            ))}
          </div>
        )}

        <nav aria-labelledby="directory-browse-heading" className="mt-12">
          <h2 id="directory-browse-heading" className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Browse by type of support</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {DIRECTORY_BROWSE_PAGES.map(page => (
              <li key={page.slug}><Link href={browsePath(page.slug)} className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:border-teal-500 hover:text-teal-800">{page.label}</Link></li>
            ))}
          </ul>
        </nav>

        {/* Add listing CTA */}
        <div className="mt-12 rounded-2xl p-8 text-center" style={{ backgroundColor: "oklch(0.97 0.01 192)" }}>
          <h3 className="text-xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Is your organization missing?
          </h3>
          <p className="text-gray-600 text-sm mb-5 max-w-md mx-auto">
            We welcome verified disability support organizations and professionals from all regions worldwide to join the Ability Village.
          </p>
          <button
            onClick={() => setShowSubmitModal(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all hover:opacity-90 hover:-translate-y-0.5"
            style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
          >
            <PlusCircle className="h-4 w-4" /> Submit Your Organization
          </button>
        </div>
        <UnetworksCta className="mt-6 text-left" />
      </div>

      {/* Submit Organization Modal */}
      <SubmitOrgModal
        open={showSubmitModal}
        onClose={() => setShowSubmitModal(false)}
        defaultRegion={activeRegion !== "all" ? activeRegion : undefined}
      />

      {/* DB Listing Detail Modal */}
      <DbListingDetailModal
        listing={selectedDbListing}
	        distanceLabel={selectedDbDistanceLabel}
	        showDistancePrompt={!userLocation && Boolean(selectedDbListing)}
	        onSignInForDistance={() => { setSelectedDbListing(null); updateLocationFromDirectory(); }}
	        onUpdateLocation={() => { setSelectedDbListing(null); updateLocationFromDirectory(); }}
	        onClose={() => setSelectedDbListing(null)}
	      />
      </PageLayout>
    </>
  );
}
// ── Reviews Panel ─────────────────────────────────────────────────────────────
function StarRating({ rating, size = "sm", interactive = false, onRate, labelledBy }: { rating: number; size?: "sm" | "md"; interactive?: boolean; onRate?: (r: number) => void; labelledBy?: string }) {
  const [hovered, setHovered] = useState(0);
  const display = interactive ? (hovered || rating) : rating;
  return (
    <div className="flex items-center gap-0.5" role={interactive ? "group" : "img"} aria-labelledby={interactive ? labelledBy : undefined} aria-label={interactive ? undefined : `${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map(i => (
        <button key={i} type="button"
          aria-label={`Rate ${i} out of 5 stars`}
          aria-pressed={interactive ? rating === i : undefined}
          disabled={!interactive}
          onClick={() => interactive && onRate?.(i)}
          onMouseEnter={() => interactive && setHovered(i)}
          onMouseLeave={() => interactive && setHovered(0)}
          className={`${interactive ? "cursor-pointer hover:scale-110 transition-transform" : "cursor-default"}`}
        >
          <Star className={`${size === "sm" ? "h-3.5 w-3.5" : "h-5 w-5"} ${i <= display ? interactive ? "fill-amber-400 text-amber-700" : "fill-amber-400 text-amber-400" : interactive ? "text-gray-500" : "text-gray-200"}`} />
        </button>
      ))}
    </div>
  );
}

function ReviewsPanel({ listing }: { listing: Listing }) {
  const reviewFormId = useId();
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [reviewerName, setReviewerName] = useState("");
  const [reviewerRole, setReviewerRole] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const { data, refetch } = trpc.reviews.getReviews.useQuery({ listingId: listing.id });
  const postMutation = trpc.reviews.postReview.useMutation({
    onSuccess: () => { setSubmitted(true); setShowForm(false); refetch(); },
  });
  const helpfulMutation = trpc.reviews.markHelpful.useMutation({ onSuccess: () => refetch() });

  const avgRating = data?.avgRating ?? 0;
  const count = data?.count ?? 0;

  return (
    <div className="mt-3 pt-3 border-t border-gray-50">
      {/* Rating summary */}
      <div className="flex items-center gap-3 mb-3">
        <StarRating rating={Math.round(avgRating)} />
        <span className="text-xs font-semibold text-gray-700">{avgRating > 0 ? avgRating.toFixed(1) : "No ratings yet"}</span>
        <span className="text-xs text-gray-500">({count} review{count !== 1 ? "s" : ""})</span>
        <button onClick={() => setShowForm(f => !f)} className="ml-auto text-xs font-medium text-teal-700 hover:text-teal-700 transition-colors flex items-center gap-1">
          <MessageSquare className="h-3 w-3" /> {submitted ? "Review submitted!" : "Write a Review"}
        </button>
      </div>

      {/* Review form */}
      {showForm && !submitted && (
        <div className="bg-gray-50 rounded-xl p-3 mb-3 space-y-2">
          <div className="flex items-center gap-2">
            <span id={`${reviewFormId}-rating-label`} className="text-xs font-medium text-gray-600">Your rating (required):</span>
            <StarRating rating={rating} size="md" interactive onRate={setRating} labelledBy={`${reviewFormId}-rating-label`} />
          </div>
          <label htmlFor={`${reviewFormId}-name`} className="block text-xs font-medium text-gray-600">Your name (optional)</label>
          <input id={`${reviewFormId}-name`} value={reviewerName} onChange={e => setReviewerName(e.target.value)} placeholder="Your name (optional)" className="w-full px-2.5 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-1 focus:ring-teal-400" />
          <label htmlFor={`${reviewFormId}-title`} className="block text-xs font-medium text-gray-600">Review title (optional)</label>
          <input id={`${reviewFormId}-title`} value={title} onChange={e => setTitle(e.target.value)} placeholder="Review title (optional)" className="w-full px-2.5 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-1 focus:ring-teal-400" />
          <label htmlFor={`${reviewFormId}-body`} className="block text-xs font-medium text-gray-600">Share your experience with this provider (required, at least 10 characters)</label>
          <textarea id={`${reviewFormId}-body`} value={body} onChange={e => setBody(e.target.value)} placeholder="Share your experience with this provider..." rows={3} className="w-full px-2.5 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-1 focus:ring-teal-400 resize-none" />
          <div className="flex gap-2">
            <button
              onClick={() => postMutation.mutate({ listingId: listing.id, reviewerName: reviewerName || "Anonymous", reviewerRole: reviewerRole || undefined, rating, title: title || undefined, body })}
              disabled={rating === 0 || body.length < 10 || postMutation.isPending}
              className="flex-1 py-2 rounded-lg text-white text-xs font-semibold disabled:opacity-50 transition-all"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >{postMutation.isPending ? "Submitting..." : "Submit Review"}</button>
            <button onClick={() => setShowForm(false)} className="px-3 py-2 rounded-lg border border-gray-200 text-xs text-gray-500 hover:bg-gray-100 transition-colors">Cancel</button>
          </div>
        </div>
      )}

      {/* Reviews list */}
      {(data?.reviews ?? []).slice(0, 3).map(r => (
        <div key={r.id} className="mb-2 pb-2 border-b border-gray-50 last:border-0">
          <div className="flex items-center gap-2 mb-1">
            <StarRating rating={r.rating} />
            {r.title && <span className="text-xs font-semibold text-gray-800">{r.title}</span>}
          </div>
          <p className="text-xs text-gray-600 leading-relaxed mb-1">{r.body}</p>
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <span>{r.reviewerName}</span>
            {r.reviewerRole && <span>· {r.reviewerRole}</span>}
            <button onClick={() => helpfulMutation.mutate({ reviewId: r.id })} className="flex items-center gap-1 text-gray-600 hover:text-teal-700 transition-colors ml-auto">
              <ThumbsUp className="h-3 w-3" /> Helpful ({r.helpfulCount})
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

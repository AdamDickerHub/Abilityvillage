/* Ability Village Directory Page — Real listings sourced via Firecrawl
   Design: Grounded Warmth — Playfair Display + DM Sans, teal/orange palette
*/
import PageLayout from "@/components/PageLayout";
import { useState, useMemo, lazy, Suspense, useCallback, useEffect, useRef } from "react";
import { Link, useLocation, useSearch } from "wouter";
import {
  Search, MapPin, Building2, Globe, Phone,
  ExternalLink, Shield, ChevronRight, Filter, X, Map, List, Loader2, Navigation, Bookmark, PlusCircle, CheckCircle2,
  Star, MessageSquare, ThumbsUp
} from "lucide-react";
import { listings, CATEGORIES, REGION_LABELS, type Listing } from "@/data/listings";
import SubmitOrgModal from "@/components/SubmitOrgModal";
import SponsorPlacement from "@/components/SponsorPlacement";
import DbListingDetailModal from "@/components/DbListingDetailModal";
import { useBookmarksContext } from "@/contexts/BookmarksContext";
import { trpc } from "@/lib/trpc";
import { useGeo, type Region } from "@/contexts/GeoContext";
import SEO from "@/components/SEO";
import { getConditionSearchTerms } from "@shared/conditionSearch";

import { AdSenseInContent } from "@/components/AdSenseUnit";
import { useAnalytics } from "@/hooks/useAnalytics";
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

function regionForCountry(country?: string): RegionKey | null {
  if (!country) return null;
  if (country === "United States") return "usa";
  if (country === "Canada") return "canada";
  if (country === "United Kingdom") return "uk";
  for (const [region, countries] of Object.entries(REGION_COUNTRIES) as Array<[RegionKey, CountryData[]]>) {
    if (countries.some(item => item.name === country)) return region;
  }
  return null;
}

// ── CascadingNav ─────────────────────────────────────────────────────────────
// Three-level sticky nav: Region tabs → Country pills → State/Province pills
interface CascadingNavProps {
  activeRegion: RegionKey;
  geoCountry: string;
  geoState: string;
  filteredCount: number;
  regionCounts: Record<string, number>;
  onRegionChange: (r: RegionKey) => void;
  onCountryChange: (c: string) => void;
  onStateChange: (s: string) => void;
}

function CascadingNav({
  activeRegion, geoCountry, geoState, filteredCount, regionCounts,
  onRegionChange, onCountryChange, onStateChange,
}: CascadingNavProps) {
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

  return (
    <div className="bg-white border-b border-gray-100 sticky top-0 z-30 shadow-sm">
      <SEO
        title="Find Professionals & Organizations"
        description="Search 39,000+ verified disability professionals and organizations worldwide. Filter by condition, region, specialty, and more."
        url="/directory"
        keywords="disability professionals directory, special needs therapists, autism specialists, disability organizations"
      />
      {/* Level 1 — Region tabs */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-0.5 overflow-x-auto scrollbar-none">
          {REGION_TABS.map(r => (
            <button
              key={r}
              onClick={() => onRegionChange(r)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3.5 py-3.5 text-sm font-semibold border-b-2 transition-colors ${
                activeRegion === r
                  ? "border-teal-600 text-teal-700"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              {r === "all" ? (
                <><Globe className="h-4 w-4" /><span className="hidden sm:inline">All</span></>
              ) : (
                <>{REGION_LABELS[r].flag}<span className="hidden md:inline ml-1">{REGION_LABELS[r].label}</span></>
              )}
              <span className="text-xs text-gray-400 font-normal hidden lg:inline">
                ({(r === "all" ? Object.values(regionCounts).reduce((sum, count) => sum + count, 0) : regionCounts[r] ?? 0).toLocaleString()})
              </span>
            </button>
          ))}
          <div className="ml-auto pl-3 text-sm text-gray-500 flex-shrink-0 py-3.5 whitespace-nowrap">
            <strong className="text-gray-900">{filteredCount.toLocaleString()}</strong> results
          </div>
        </div>
      </div>

      {/* Level 2 — Country pills (shown when region has countries, or flat states) */}
      {activeRegion !== "all" && (countries || flatStates) && (
        <div
          className="border-t border-gray-50"
          style={{ backgroundColor: "oklch(0.97 0.01 192)" }}
        >
          <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            <span className="text-xs font-semibold text-teal-700 uppercase tracking-wider flex-shrink-0 mr-1">
              {countries ? "Country" : "State / Province"}
            </span>
            {/* "All" pill */}
            <button
              onClick={() => { onCountryChange(""); onStateChange(""); }}
              className={`flex-shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full border transition-all ${
                !geoCountry && !geoState
                  ? "bg-teal-600 text-white border-teal-600"
                  : "border-gray-200 text-gray-600 hover:border-teal-400 bg-white"
              }`}
            >
              All
            </button>
            {/* Country pills */}
            {countries && countries.map(c => (
              <button
                key={c.code}
                onClick={() => onCountryChange(geoCountry === c.name ? "" : c.name)}
                className={`flex-shrink-0 flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border transition-all ${
                  geoCountry === c.name
                    ? "bg-teal-600 text-white border-teal-600"
                    : "border-gray-200 text-gray-600 hover:border-teal-400 bg-white"
                }`}
              >
                <span>{c.flag}</span><span>{c.name}</span>
              </button>
            ))}
            {/* Flat state pills (USA / Canada / UK) */}
            {flatStates && flatStates.map(s => (
              <button
                key={s}
                onClick={() => onStateChange(geoState === s ? "" : s)}
                className={`flex-shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full border transition-all ${
                  geoState === s
                    ? "bg-teal-600 text-white border-teal-600"
                    : "border-gray-200 text-gray-600 hover:border-teal-400 bg-white"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Level 3 — State / Province pills (shown when a country is selected in a multi-country region) */}
      {stateList && !flatStates && geoCountry && (
        <div
          className="border-t border-teal-50"
          style={{ backgroundColor: "oklch(0.95 0.02 192)" }}
        >
          <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            <span className="text-xs font-semibold text-teal-700 uppercase tracking-wider flex-shrink-0 mr-1">
              State / Region
            </span>
            <button
              onClick={() => onStateChange("")}
              className={`flex-shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full border transition-all ${
                !geoState
                  ? "bg-teal-700 text-white border-teal-700"
                  : "border-gray-200 text-gray-600 hover:border-teal-400 bg-white"
              }`}
            >
              All
            </button>
            {stateList.map(s => (
              <button
                key={s}
                onClick={() => onStateChange(geoState === s ? "" : s)}
                className={`flex-shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full border transition-all ${
                  geoState === s
                    ? "bg-teal-700 text-white border-teal-700"
                    : "border-gray-200 text-gray-600 hover:border-teal-400 bg-white"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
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

const DirectoryMap = lazy(() => import("@/components/DirectoryMap"));

type RegionKey = "all" | "usa" | "canada" | "uk" | "europe" | "africa" | "south-america" | "middle-east" | "asia-pacific" | "central-america" | "caribbean";

type SavedLocationSelection = {
  region: RegionKey;
  level2?: string;
  level2Label?: string;
  level3?: string;
  level3Label?: string;
};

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

// Format a distance in km to a human-readable string (miles for US/UK, km for CA/EU)
function formatDistance(km: number, region: string): string {
  if (region === "usa" || region === "uk") {
    const miles = km * 0.621371;
    if (miles < 1) return `${Math.round(miles * 10) / 10} mi away`;
    if (miles < 10) return `${Math.round(miles * 10) / 10} mi away`;
    return `${Math.round(miles)} mi away`;
  }
  if (km < 1) return `${Math.round(km * 1000)} m away`;
  if (km < 10) return `${Math.round(km * 10) / 10} km away`;
  return `${Math.round(km)} km away`;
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

function ListingCard({ listing, distanceKm, isVerified }: { listing: Listing; distanceKm?: number; isVerified?: boolean }) {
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
  return (
    <div className="bg-white rounded-2xl border border-gray-100 hover:border-teal-200 hover:shadow-lg transition-all duration-200 overflow-hidden group flex flex-col">
      <div className="h-1.5 w-full" style={{ backgroundColor: "oklch(0.48 0.12 192)" }} />
      <div className="p-5 flex flex-col flex-1">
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
              {distanceKm !== undefined && distanceKm !== Infinity && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full text-indigo-700 bg-indigo-50 border border-indigo-100">
                  <Navigation className="h-3 w-3" />
                  {formatDistance(distanceKm, listing.region)}
                </span>
              )}
              <span className="text-xs text-gray-400">
                {REGION_LABELS[listing.region]?.flag ?? "🌍"} {REGION_LABELS[listing.region]?.label}
              </span>
            </div>
            <h3 className="font-bold text-gray-900 text-base leading-tight group-hover:text-teal-700 transition-colors">
              {listing.name}
            </h3>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
          <span className="flex items-center gap-1"><Building2 className="h-3 w-3" />{listing.category}</span>
          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{listing.city}, {listing.country}</span>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3 flex-1">
          {listing.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {(listing.services ?? []).slice(0, 4).map(s => (
            <span key={s} className="text-xs px-2 py-0.5 rounded-full bg-gray-50 text-gray-600 border border-gray-100">{s}</span>
          ))}
          {(listing.services ?? []).length > 4 && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-gray-50 text-gray-400">+{(listing.services ?? []).length - 4}</span>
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
        <div className="border-t border-gray-50 pt-3 flex items-center justify-between gap-2 mt-auto">
          <div className="text-xs text-gray-400">
            {listing.phone && (
              <a href={`tel:${listing.phone.replace(/\D/g, "")}`} className="flex items-center gap-1 hover:text-teal-600 transition-colors">
                <Phone className="h-3 w-3" /> {listing.phone}
              </a>
            )}
          </div>
          <div className="flex items-center gap-2">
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
              title={isBookmarked ? "Remove bookmark" : "Save listing"}
              className={`p-1.5 rounded-lg transition-all duration-150 ${
                isBookmarked
                  ? "text-orange-500 bg-orange-50 hover:bg-orange-100"
                  : "text-gray-400 hover:text-orange-500 hover:bg-orange-50"
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? "fill-current" : ""}`} />
            </button>
            <a
              href={listing.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg text-white transition-all hover:opacity-90"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              Visit <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
        {/* Reviews */}
        <ReviewsPanel listing={listing} />
      </div>
    </div>
  );
}

export default function DirectoryPage() {
  const search = useSearch();
  const [, setLocation] = useLocation();
  const { region: selectedRegion } = useGeo();
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const urlRegion = params.get("region") as RegionKey | null;
  const urlQuery = params.get("q") ?? "";
  const urlCondition = params.get("condition") ?? "";
  const urlSpecialty = params.get("specialty") ?? "";
  const urlType = params.get("type") ?? "";
  const urlLocation = params.get("location") ?? "";
  const urlPostal = params.get("postal") ?? params.get("zip") ?? "";
  const nearbyRequested = params.get("nearby") === "1";
  // A selected condition is its own durable filter, not merely a search term.
  // This lets visitors refine a search without losing the condition context.
  const urlDiscoveryQuery = urlQuery || urlSpecialty || urlLocation || urlPostal;
  // state= (US) or province= (CA) from map click; resolve abbreviations to full names
  const urlStateRaw = params.get("state") ?? params.get("province") ?? "";

  const VALID_REGIONS: RegionKey[] = ["all","usa","canada","uk","europe","africa","south-america","middle-east","asia-pacific","central-america","caribbean"];

  const resolvedInitialRegion: RegionKey = urlRegion && VALID_REGIONS.includes(urlRegion)
    ? urlRegion
    : nearbyRequested && selectedRegion !== "all"
      ? selectedRegion
      : "all";
  const resolvedInitialState = urlStateRaw
    ? resolveStateName(urlStateRaw, resolvedInitialRegion)
    : "";

  const [activeRegion, setActiveRegion] = useState<RegionKey>(resolvedInitialRegion);
  const [conditionFilter, setConditionFilter] = useState(urlCondition);
  const [savedLocationSelection] = useState<SavedLocationSelection | null>(readSavedLocationSelection);
  // GeoFilter cascading state
  const [geoCountry, setGeoCountry] = useState<string>("");
  const [geoState, setGeoState] = useState<string>(resolvedInitialState);

  // Debounced search query
  const { trackEvent } = useAnalytics();
  const [searchInput, setSearchInput] = useState(urlDiscoveryQuery);
  const [searchQuery, setSearchQuery] = useState(urlDiscoveryQuery);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSearchInput = (val: string) => {
    setSearchInput(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => setSearchQuery(val), 280);
  };

  const resolvedInitialCategory = CATEGORIES.find(category => category.toLowerCase() === urlType.toLowerCase()) ?? "all";
  const [activeCategory, setActiveCategory] = useState<string>(resolvedInitialCategory);
  const initialListingType = urlType === "Organization" || urlType === "Professional"
    ? urlType
    : urlCondition
      ? "Professional"
      : "all";
  const [activeListingType, setActiveListingType] = useState<"Organization" | "Professional" | "all">(initialListingType);
  const conditionSearchTerms = useMemo(() => getConditionSearchTerms(conditionFilter), [conditionFilter]);

  // Sync region/query/state if URL params change (e.g. user clicks a map state or Header region link)
  useEffect(() => {
    if (urlRegion && VALID_REGIONS.includes(urlRegion)) {
      setActiveRegion(urlRegion);
      setGeoCountry("");
      // Resolve and apply state/province from URL if present, otherwise clear
      const resolved = urlStateRaw ? resolveStateName(urlStateRaw, urlRegion) : "";
      setGeoState(resolved);
    }
    if (urlDiscoveryQuery) {
      setSearchInput(urlDiscoveryQuery);
      setSearchQuery(urlDiscoveryQuery);
    }
    setConditionFilter(urlCondition);
    const matchingCategory = CATEGORIES.find(category => category.toLowerCase() === urlType.toLowerCase());
    if (matchingCategory) {
      setActiveCategory(matchingCategory);
    }
    if (urlType === "Organization" || urlType === "Professional") {
      setActiveListingType(urlType);
    } else if (urlCondition) {
      setActiveListingType("Professional");
    } else {
      setActiveListingType("all");
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlRegion, urlDiscoveryQuery, urlStateRaw, urlType, urlCondition]);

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

  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  // Bookmarks for DB listings
  const { bookmarks, addBookmark, removeBookmark } = useBookmarksContext();
  // User's resolved geolocation for distance sorting
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  // Radius filter in km (null = no limit). Only active when userLocation is set.
  const [radiusKm, setRadiusKm] = useState<number | null>(null);
  const nearbyLocationLabel = geoState || geoCountry || (activeRegion !== "all" ? REGION_LABELS[activeRegion]?.label : "your selected location");

  const handleUserLocation = useCallback((lat: number, lng: number) => {
    setUserLocation({ lat, lng });
    // Switch to list view so the user sees the sorted results
    setViewMode("list");
  }, []);

  // Handle region change from GeoFilter — reset country/state
  const handleRegionChange = (r: Region | "all") => {
    setActiveRegion(r as RegionKey);
    setGeoCountry("");
    setGeoState("");
  };

  const filtered = useMemo(() => {
    const base = listings.filter(l => {
      const matchRegion = activeRegion === "all" || l.region === activeRegion;
      // Country filter: match against l.country (for multi-country regions) or l.state (for USA/Canada/UK)
      const matchCountry = !geoCountry || l.country === geoCountry;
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
      const q = searchQuery.toLowerCase();
      const conditionText = [l.name, l.description, ...(l.conditions ?? []), ...(l.services ?? [])].join(" ").toLowerCase();
      const matchSearch = !q ||
        l.name.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q) ||
        (l.conditions ?? []).some(c => c.toLowerCase().includes(q)) ||
        (l.services ?? []).some(s => s.toLowerCase().includes(q)) ||
        l.city.toLowerCase().includes(q) ||
        l.country.toLowerCase().includes(q) ||
        (l.state ?? "").toLowerCase().includes(q);
      const matchCondition = conditionSearchTerms.length === 0 ||
        conditionSearchTerms.some(term => conditionText.includes(term.toLowerCase()));
      return matchRegion && matchCountry && matchState && matchCategory && matchSearch && matchCondition;
    });

    // If user location is known, sort by distance and optionally filter by radius
    if (userLocation) {
      const cache = (window as any).__abilityHubGeoCache as Record<string, { lat: number; lng: number } | null> | undefined;
      if (cache) {
        const withDist = base.map(l => {
          const pos = cache[`${l.city}, ${l.country}`];
          const dist = pos ? haversineKm(userLocation.lat, userLocation.lng, pos.lat, pos.lng) : Infinity;
          return { l, dist };
        });
        // Apply radius filter if set
        const inRadius = radiusKm !== null
          ? withDist.filter(({ dist }) => dist <= radiusKm)
          : withDist;
        return inRadius.sort((a, b) => a.dist - b.dist).map(({ l }) => l);
      }
    }
    return base;
  }, [activeRegion, geoCountry, geoState, searchQuery, conditionSearchTerms, activeCategory, userLocation, radiusKm]);

  // Pre-compute a distanceKm map for all filtered listings when userLocation is set
  const distanceMap = useMemo<Record<string, number>>(() => {
    if (!userLocation) return {};
    const cache = (window as any).__abilityHubGeoCache as Record<string, { lat: number; lng: number } | null> | undefined;
    if (!cache) return {};
    const map: Record<string, number> = {};
    for (const l of filtered) {
      const pos = cache[`${l.city}, ${l.country}`];
      map[l.id] = pos ? haversineKm(userLocation.lat, userLocation.lng, pos.lat, pos.lng) : Infinity;
    }
    return map;
  }, [filtered, userLocation]);

  // Fetch claim-verified listing IDs from the DB (approved claims)
  const { data: claimVerifiedIds } = trpc.profile.getVerifiedListingIds.useQuery();
  const claimVerifiedSet = useMemo(() => new Set(claimVerifiedIds ?? []), [claimVerifiedIds]);
  const { data: directoryRegionCounts = {} } = trpc.directory.getRegionCounts.useQuery();
  const { data: directoryProfessionalRegionCounts = {} } = trpc.directory.getProfessionalRegionCounts.useQuery();
  const directoryListingTotal = useMemo(
    () => Object.values(directoryRegionCounts).reduce((sum, count) => sum + count, 0),
    [directoryRegionCounts],
  );
  const directoryProfessionalTotal = useMemo(
    () => Object.values(directoryProfessionalRegionCounts).reduce((sum, count) => sum + count, 0),
    [directoryProfessionalRegionCounts],
  );

  const PAGE_SIZE = 18;
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Reset pagination when filters change
  const prevFilterKey = useMemo(() => `${activeRegion}-${geoCountry}-${geoState}-${activeCategory}-${activeListingType}-${conditionFilter}-${searchQuery}`, [activeRegion, geoCountry, geoState, activeCategory, activeListingType, conditionFilter, searchQuery]);
  const [lastFilterKey, setLastFilterKey] = useState(prevFilterKey);
  if (prevFilterKey !== lastFilterKey) {
    setLastFilterKey(prevFilterKey);
    setVisibleCount(PAGE_SIZE);
  }

  // ── DB-backed search (39,000+ records from the directory) ──
  const [dbOffset, setDbOffset] = useState(0);
  const [dbSortBy, setDbSortBy] = useState<"relevance" | "name_asc" | "name_desc" | "newest" | "distance">("relevance");
  const [proximityPostal, setProximityPostal] = useState(urlPostal);
  const [proximityOrigin, setProximityOrigin] = useState<string | null>(null);
  const [proximityMessage, setProximityMessage] = useState<string | null>(null);
  const [selectedDbListing, setSelectedDbListing] = useState<any | null>(null);
  const DB_PAGE_SIZE = 50;
  const resolvePostalLocation = trpc.directory.resolvePostalLocation.useMutation();

  const applyProximitySort = async () => {
    const postalCode = proximityPostal.trim();
    if (!postalCode) {
      setProximityMessage("Enter a ZIP or postal code to sort professionals by proximity.");
      return;
    }

    setProximityMessage(null);
    try {
      const resolved = await resolvePostalLocation.mutateAsync({ postalCode });
      if (!resolved.found || !resolved.country) {
        setProximityMessage("We could not locate that ZIP or postal code. Check it and try again.");
        return;
      }
      const resolvedRegion = regionForCountry(resolved.country);
      if (resolvedRegion) {
        setActiveRegion(resolvedRegion);
        setGeoCountry(["usa", "canada", "uk"].includes(resolvedRegion) ? "" : resolved.country);
        setGeoState(resolved.state ? resolveStateName(resolved.state, resolvedRegion) : "");
      } else {
        setGeoCountry(resolved.country);
        setGeoState("");
      }
      setActiveListingType("Professional");
      setProximityOrigin(postalCode);
      setDbSortBy("distance");
      setDbOffset(0);
      setProximityMessage(`Sorting professionals near ${resolved.formattedAddress ?? postalCode}. Distances use the listed city center when an office coordinate is unavailable.`);
    } catch {
      setProximityMessage("Distance sorting is temporarily unavailable. You can still use the location filters above.");
    }
  };

  const clearProximitySort = () => {
    setProximityOrigin(null);
    setProximityPostal("");
    setProximityMessage(null);
    setDbSortBy("relevance");
    setDbOffset(0);
  };
  // Reset DB page when filters change
  const dbFilterKey = useMemo(() => `${activeRegion}-${geoCountry}-${geoState}-${activeCategory}-${activeListingType}-${conditionFilter}-${searchQuery}-${dbSortBy}-${proximityOrigin}`, [activeRegion, geoCountry, geoState, activeCategory, activeListingType, conditionFilter, searchQuery, dbSortBy, proximityOrigin]);
  const [lastDbFilterKey, setLastDbFilterKey] = useState(dbFilterKey);
  if (dbFilterKey !== lastDbFilterKey) {
    setLastDbFilterKey(dbFilterKey);
    setDbOffset(0);
  }
  // Convert geoState full name back to 2-letter code for DB query
  const dbStateCode = useMemo(() => {
    if (!geoState) return undefined;
    const usEntry = Object.entries(US_ABBR_TO_FULL).find(([, v]) => v === geoState);
    if (usEntry) return usEntry[0];
    const caEntry = Object.entries(CA_ABBR_TO_FULL).find(([, v]) => v === geoState);
    if (caEntry) return caEntry[0];
    if (geoState.length <= 3) return geoState.toUpperCase();
    return undefined;
  }, [geoState]);
  const dbStateTerms = useMemo(() => {
    if (!geoState) return undefined;
    const terms = new Set([geoState]);
    if (dbStateCode) terms.add(dbStateCode);
    return Array.from(terms);
  }, [geoState, dbStateCode]);
  const { data: dbData, isFetching: dbFetching } = trpc.directory.search.useQuery({
    query: searchQuery || undefined,
    condition: conditionFilter || undefined,
    conditionTerms: conditionSearchTerms,
    region: activeRegion !== "all" ? activeRegion : undefined,
    country: geoCountry || undefined,
    state: dbStateCode,
    stateTerms: dbStateTerms,
    category: activeCategory !== "all" ? activeCategory : undefined,
    type: activeListingType,
    sortBy: dbSortBy,
    origin: dbSortBy === "distance" ? proximityOrigin ?? undefined : undefined,
    limit: DB_PAGE_SIZE,
    offset: dbOffset,
  }, { keepPreviousData: true } as any);
  const dbResults = dbData?.results ?? [];
  const dbTotal = dbData?.total ?? 0;
  const dbProximity = dbData?.proximity;

  // Homepage map visitors should land directly on the complete database-backed
  // professional directory, not a small set of local sample cards.
  const isLocationDirectoryView = activeRegion !== "all" || Boolean(geoCountry) || Boolean(geoState) || Boolean(searchQuery) || Boolean(conditionFilter) || activeCategory !== "all";

  const featured = filtered.filter(l => l.featured);
  const rest = filtered.filter(l => !l.featured);
  const visibleFeatured = featured.slice(0, Math.min(visibleCount, featured.length));
  const restBudget = Math.max(0, visibleCount - featured.length);
  const visibleRest = rest.slice(0, restBudget);
  const totalVisible = visibleFeatured.length + visibleRest.length;
  const hasMore = totalVisible < filtered.length;

  // Active filter chips for display
  const activeFilters: { label: string; onRemove: () => void }[] = [];
  if (activeRegion !== "all") {
    activeFilters.push({
      label: `${REGION_LABELS[activeRegion]?.flag ?? ""} ${REGION_LABELS[activeRegion]?.label ?? activeRegion}`,
      onRemove: () => { setActiveRegion("all"); setGeoCountry(""); setGeoState(""); },
    });
  }
  if (geoCountry) {
    activeFilters.push({ label: `📍 ${geoCountry}`, onRemove: () => { setGeoCountry(""); setGeoState(""); } });
  }
  if (geoState) {
    activeFilters.push({ label: `📌 ${geoState}`, onRemove: () => setGeoState("") });
  }
  if (activeCategory !== "all") {
    activeFilters.push({ label: `🏷 ${activeCategory}`, onRemove: () => setActiveCategory("all") });
  }
  if (conditionFilter) {
    activeFilters.push({
      label: `Condition: ${conditionFilter}`,
      onRemove: () => {
        setConditionFilter("");
        const nextParams = new URLSearchParams(search);
        nextParams.delete("condition");
        nextParams.delete("type");
        const nextSearch = nextParams.toString();
        setLocation(`/directory${nextSearch ? `?${nextSearch}` : ""}`);
      },
    });
  }
  if (activeListingType !== "all") {
    activeFilters.push({ label: activeListingType, onRemove: () => setActiveListingType("all") });
  }
  if (searchQuery) {
    activeFilters.push({ label: `🔍 "${searchQuery}"`, onRemove: () => { setSearchInput(""); setSearchQuery(""); } });
  }

  const clearAllFilters = () => {
    setActiveRegion("all");
    setGeoCountry("");
    setGeoState("");
    setActiveCategory("all");
    setConditionFilter("");
    setActiveListingType("all");
    setSearchInput("");
    setSearchQuery("");
    setUserLocation(null);
    setRadiusKm(null);
  };

  return (
    <PageLayout
      title={conditionFilter ? `${conditionFilter} Professionals & Organizations` : "Global Disability Directory"}
      subtitle={conditionFilter
        ? `Professional support matched to ${conditionFilter}, with organizations and services available if you broaden the result type.`
        : `${directoryProfessionalTotal ? `${directoryProfessionalTotal.toLocaleString()} professionals` : "29,000+ professionals"} and ${directoryListingTotal ? `${directoryListingTotal.toLocaleString()} total listings` : "39,000+ directory listings"} across 100+ countries — sourced from public directories worldwide.`}
      heroColor="oklch(0.22 0.06 240)"
      badge={directoryListingTotal ? `${directoryListingTotal.toLocaleString()} Directory Listings` : "39,000+ Directory Listings"}
      breadcrumb={[{ label: "Directory", href: "/directory" }]}
    >
      {/* ── Cascading 3-level sticky nav ── */}
        <CascadingNav
          activeRegion={activeRegion}
          geoCountry={geoCountry}
          geoState={geoState}
          filteredCount={isLocationDirectoryView ? dbTotal : filtered.length}
          regionCounts={activeListingType === "Professional" ? directoryProfessionalRegionCounts : directoryRegionCounts}
        onRegionChange={(r) => { setActiveRegion(r); setGeoCountry(""); setGeoState(""); }}
        onCountryChange={(c) => { setGeoCountry(c); setGeoState(""); }}
        onStateChange={setGeoState}
      />

      <div className="max-w-7xl mx-auto px-4 py-8">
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
        {/* ── Prominent Search Bar ── */}
        <div className="mb-6 bg-white rounded-2xl border border-gray-200 shadow-md p-4">
          <div className="flex items-center gap-2 mb-3">
            <Search className="h-5 w-5 text-teal-600" />
            <h2 className="text-base font-bold text-gray-900">Search Professionals & Organizations</h2>
            <span className="ml-auto text-xs text-gray-400">{directoryListingTotal ? `${directoryListingTotal.toLocaleString()} listings` : "39,000+ listings"} across 100+ countries</span>
          </div>
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              <input
                type="text"
                value={searchInput}
                onChange={e => handleSearchInput(e.target.value)}
                    placeholder="Search by name, condition, service, city, ZIP/postal code, or country..."
                className="w-full pl-10 pr-24 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                {searchQuery && (
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-100">
                    {(conditionFilter || searchQuery ? dbTotal : filtered.length).toLocaleString()} found
                  </span>
                )}
                {searchInput && (
                  <button onClick={() => { setSearchInput(""); setSearchQuery(""); }} className="text-gray-400 hover:text-gray-600 transition-colors">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
            {/* Map / List toggle */}
            <div className="flex rounded-xl border border-gray-200 overflow-hidden bg-white shadow-sm flex-shrink-0">
              <button
                onClick={() => setViewMode("list")}
                className={`flex items-center gap-1.5 px-3 py-3 text-sm font-medium transition-colors ${
                  viewMode === "list" ? "bg-teal-600 text-white" : "text-gray-600 hover:bg-gray-50"
                }`}
                title="List view"
              >
                <List className="h-4 w-4" />
                <span className="hidden sm:inline">List</span>
              </button>
              <button
                onClick={() => setViewMode("map")}
                className={`flex items-center gap-1.5 px-3 py-3 text-sm font-medium transition-colors ${
                  viewMode === "map" ? "bg-teal-600 text-white" : "text-gray-600 hover:bg-gray-50"
                }`}
                title="Map view"
              >
                <Map className="h-4 w-4" />
                <span className="hidden sm:inline">Near Me</span>
              </button>
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              aria-label="Toggle directory filters"
              aria-expanded={showFilters}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-colors flex-shrink-0 ${
                showFilters || activeCategory !== "all"
                  ? "border-teal-500 text-teal-700 bg-teal-50"
                  : "border-gray-200 text-gray-600 bg-white hover:border-gray-300"
              }`}
            >
              <Filter className="h-4 w-4" />
              <span className="hidden sm:inline">Filters</span>
              {activeCategory !== "all" && (
                <span className="ml-1 px-1.5 py-0.5 rounded-full text-xs bg-teal-600 text-white">1</span>
              )}
            </button>
          </div>
          {/* Submit org link */}
          <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs text-gray-500">Can't find a professional or organization? Help us grow the directory.</p>
              <Link href="/medical-tourism" className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-900">
                <Globe className="h-3.5 w-3.5" /> Planning care travel? Explore Medical Tourism
              </Link>
            </div>
            <button
              onClick={() => setShowSubmitModal(true)}
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-orange-50 text-orange-700 border border-orange-200 hover:bg-orange-100 transition-colors"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Submit an Organization
            </button>
          </div>
        </div>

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
              className="text-xs text-gray-400 hover:text-gray-600 underline ml-1 transition-colors"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Category filter panel */}
        {showFilters && (
          <div className="mb-6 p-4 bg-white rounded-xl border border-gray-100 shadow-sm space-y-5">
            {/* Category filter */}
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Filter by Category</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveCategory("all")}
                  className={`text-sm px-3 py-1.5 rounded-full border transition-colors ${
                    activeCategory === "all" ? "bg-teal-600 text-white border-teal-600" : "border-gray-200 text-gray-600 hover:border-teal-300"
                  }`}
                >All Categories</button>
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`text-sm px-3 py-1.5 rounded-full border transition-colors ${
                      activeCategory === cat ? "bg-teal-600 text-white border-teal-600" : "border-gray-200 text-gray-600 hover:border-teal-300"
                    }`}
                  >{cat}</button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Show Results</p>
              <div className="flex flex-wrap gap-2">
                {([
                  { value: "all", label: "All Results" },
                  { value: "Professional", label: "Professionals" },
                  { value: "Organization", label: "Organizations" },
                ] as const).map(({ value, label }) => (
                  <button
                    key={value}
                    onClick={() => setActiveListingType(value)}
                    className={`text-sm px-3 py-1.5 rounded-full border transition-colors ${
                      activeListingType === value ? "bg-teal-600 text-white border-teal-600" : "border-gray-200 text-gray-600 hover:border-teal-300"
                    }`}
                  >{label}</button>
                ))}
              </div>
              {conditionFilter && activeListingType === "Professional" && (
                <p className="mt-2 text-xs text-teal-700">Showing professional matches for {conditionFilter}. You can broaden this to all results at any time.</p>
              )}
            </div>

            {/* Distance radius filter — only shown when user location is known */}
            {userLocation && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Distance Radius</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-teal-700">
                      {radiusKm === null
                        ? "Any distance"
                        : activeRegion === "usa" || activeRegion === "uk"
                          ? `Within ${Math.round(radiusKm * 0.621371)} miles`
                          : `Within ${radiusKm} km`}
                    </span>
                    {radiusKm !== null && (
                      <button
                        onClick={() => setRadiusKm(null)}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200 hover:bg-teal-100 transition-colors"
                        title="Clear radius filter"
                      >
                        <X className="h-3 w-3" /> Clear
                      </button>
                    )}
                  </div>
                </div>
                <input
                  type="range"
                  min={10}
                  max={500}
                  step={10}
                  value={radiusKm ?? 500}
                  onChange={e => {
                    const val = Number(e.target.value);
                    setRadiusKm(val >= 500 ? null : val);
                  }}
                  className="w-full h-2 rounded-full accent-teal-600 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>{activeRegion === "usa" || activeRegion === "uk" ? "6 mi" : "10 km"}</span>
                  <span className="text-gray-400">Drag to filter</span>
                  <span>Any distance</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Map view */}
        {viewMode === "map" && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} />
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                Near Me — {filtered.length.toLocaleString()} listings
              </h2>
              <span className="text-xs text-gray-500 ml-1">Click a pin to see details</span>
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
                listings={filtered}
                activeRegion={activeRegion}
                onUserLocation={handleUserLocation}
                radiusKm={radiusKm}
                userLocation={userLocation}
              />
            </Suspense>
          </div>
        )}

        {/* No results */}
        {viewMode === "list" && filtered.length === 0 && dbResults.length === 0 && !dbFetching && (
          <div className="text-center py-16">
            <Globe className="h-12 w-12 text-gray-200 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No listings found</h3>
            <p className="text-gray-500 text-sm mb-4">Try adjusting your search or filters.</p>
            <button
              onClick={clearAllFilters}
              className="text-sm text-teal-600 hover:underline"
            >Clear all filters</button>
          </div>
        )}

        {/* Distance-sorted banner */}
        {viewMode === "list" && userLocation && (
          <div className="mb-5 flex items-center gap-2 px-4 py-3 rounded-xl bg-teal-50 border border-teal-200 text-sm text-teal-800">
            <Navigation className="h-4 w-4 flex-shrink-0" style={{ color: "oklch(0.48 0.12 192)" }} />
            <span><strong>Sorted by distance</strong> from your current location</span>
            <button
              onClick={() => setUserLocation(null)}
              className="ml-auto text-xs text-teal-600 hover:text-teal-800 underline"
            >Clear</button>
          </div>
        )}

        {/* Featured listings (list mode only) */}
        {viewMode === "list" && !isLocationDirectoryView && visibleFeatured.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                {conditionFilter ? "Featured Matches" : "Featured Organizations"}
              </h2>
              <span className="text-xs px-2 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-100 font-semibold">
                ★ {featured.length} featured
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleFeatured.map(l => <ListingCard key={l.id} listing={l} distanceKm={distanceMap[l.id]} isVerified={claimVerifiedSet.has(l.id)} />)}
            </div>
          </div>
        )}

        {/* All other listings (list mode only) */}
        {viewMode === "list" && !isLocationDirectoryView && visibleRest.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              {conditionFilter ? "Additional Matches" : featured.length > 0 ? "More Organizations" : "All Organizations"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleRest.map(l => <ListingCard key={l.id} listing={l} distanceKm={distanceMap[l.id]} isVerified={claimVerifiedSet.has(l.id)} />)}
            </div>
          </div>
        )}

        {/* Load More pagination */}
        {viewMode === "list" && !isLocationDirectoryView && hasMore && (
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500 mb-3">
              Showing <strong>{totalVisible.toLocaleString()}</strong> of <strong>{filtered.length.toLocaleString()}</strong> listings
            </p>
            <button
              onClick={() => setVisibleCount(c => c + PAGE_SIZE)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition-all hover:-translate-y-0.5 shadow-sm"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              Load More Listings
            </button>
          </div>
        )}
        {viewMode === "list" && !isLocationDirectoryView && !hasMore && filtered.length > PAGE_SIZE && (
          <div className="mt-6 text-center text-sm text-gray-400">
            All {filtered.length.toLocaleString()} listings shown
          </div>
        )}

        {/* ── DB-backed directory results (39,000+ from the directory) ── */}
        {viewMode === "list" && (
          <div className="mt-12">
            {/* Section header with sort dropdown */}
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.48 0.12 192)" }} />
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                {conditionFilter ? "Professionals & Organizations" : isLocationDirectoryView ? "Professional Directory Results" : "Full Directory"}
              </h2>
              <span className="text-xs px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-100 font-semibold">
                {dbFetching ? "Loading..." : `${dbTotal.toLocaleString()} results`}
              </span>
              {/* ZIP/postal-code distance sorting and sort dropdown */}
              <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
                <label htmlFor="directory-proximity-postal" className="sr-only">ZIP or postal code for nearest professionals</label>
                <input
                  id="directory-proximity-postal"
                  value={proximityPostal}
                  onChange={event => setProximityPostal(event.target.value)}
                  onKeyDown={event => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      void applyProximitySort();
                    }
                  }}
                  placeholder="ZIP / postal"
                  inputMode="text"
                  autoComplete="postal-code"
                  className="w-28 rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
                />
                <button
                  type="button"
                  onClick={() => void applyProximitySort()}
                  disabled={resolvePostalLocation.isPending}
                  className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {resolvePostalLocation.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Navigation className="h-3.5 w-3.5" />}
                  Nearest
                </button>
                <label htmlFor="directory-sort" className="text-xs text-gray-500 font-medium whitespace-nowrap">Sort by:</label>
                <select
                  id="directory-sort"
                  value={dbSortBy}
                  onChange={e => {
                    const value = e.target.value as typeof dbSortBy;
                    if (value === "distance" && !proximityOrigin) {
                      setProximityMessage("Enter a ZIP or postal code, then choose Nearest to sort by proximity.");
                      return;
                    }
                    setDbSortBy(value);
                    setDbOffset(0);
                  }}
                  className="text-xs border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-teal-400 cursor-pointer"
                >
                  <option value="relevance">Best Match</option>
                  <option value="distance" disabled={!proximityOrigin}>Nearest by ZIP/postal code</option>
                  <option value="name_asc">A → Z</option>
                  <option value="name_desc">Z → A</option>
                  <option value="newest">Recently Added</option>
                </select>
              </div>
            </div>
            {(proximityMessage || dbProximity) && (
              <div className={`mb-4 flex flex-wrap items-center gap-2 rounded-xl border px-4 py-3 text-xs leading-relaxed ${dbProximity?.active ? "border-teal-200 bg-teal-50 text-teal-900" : "border-amber-200 bg-amber-50 text-amber-900"}`} aria-live="polite">
                <Navigation className="h-4 w-4 shrink-0" />
                <span>
                  {dbProximity?.active
                    ? `Nearest-first results from ${dbProximity.origin}. Distance is available for ${(dbProximity.locatedResults ?? 0).toLocaleString()} of ${(dbProximity.totalResults ?? 0).toLocaleString()} professional matches and is estimated from each listed city center.`
                    : dbProximity?.reason ?? proximityMessage}
                </span>
                {proximityOrigin && (
                  <button type="button" onClick={clearProximitySort} className="ml-auto underline underline-offset-2 hover:text-teal-950">
                    Clear proximity
                  </button>
                )}
              </div>
            )}
            <p className="text-sm text-gray-500 mb-5">
              {conditionFilter
                ? `Professional matches for ${conditionFilter}, including therapists, doctors, specialists, and support services. Click any card for full details.`
                : isLocationDirectoryView
                  ? `Showing every paginated professional match for ${geoState || geoCountry || REGION_LABELS[activeRegion]?.label || "your selected location"}. Use Next to browse the complete result set.`
                  : "Professionals and organizations in the Ability Village directory — therapists, doctors, specialists, and support services. Click any card for full details."}
            </p>
            {/* Tasteful sponsor spot — one premium placement above the results grid */}
            <SponsorPlacement
              context="Professional Directory"
              targetAudience="families searching for disability professionals and organizations"
              variant="banner"
              className="mb-5"
            />

            {dbFetching && dbOffset === 0 ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-teal-600" />
                <span className="ml-3 text-gray-500">Loading directory...</span>
              </div>
            ) : dbResults.length === 0 && !dbFetching ? (
              <div className="text-center py-12 text-gray-400">
                <Building2 className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p>No results found in the full directory for your current filters.</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {dbResults.map((r: any) => {
                    const dbBookmarkId = `db-${r.id}`;
                    const isDbBookmarked = bookmarks.some(b => b.id === dbBookmarkId);
                    return (
                    <div
                      key={r.id}
                      className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all p-5 flex flex-col gap-3 cursor-pointer group"
                      onClick={() => setSelectedDbListing(r)}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-gray-900 text-sm leading-snug line-clamp-2 group-hover:text-teal-700 transition-colors">{r.name}</h3>
                          <p className="text-xs text-teal-700 font-semibold mt-0.5">{r.type ?? "Organization"}</p>
                        </div>
                        <div className="flex items-center gap-1.5 flex-shrink-0">
                          {r.verified && (
                            <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
                              <Shield className="h-3 w-3" /> Verified
                            </span>
                          )}
                          {/* Save / Favorite button */}
                          <button
                            onClick={e => {
                              e.stopPropagation();
                              if (isDbBookmarked) {
                                removeBookmark(dbBookmarkId);
                              } else {
                                addBookmark({ id: dbBookmarkId, type: "listing", title: r.name, subtitle: r.city ? `${r.city}${r.state ? `, ${r.state}` : ""}` : r.category, url: r.website });
                              }
                            }}
                            title={isDbBookmarked ? "Remove from saved" : "Save for later"}
                            className={`p-1.5 rounded-lg transition-all duration-150 ${
                              isDbBookmarked
                                ? "text-orange-500 bg-orange-50 hover:bg-orange-100"
                                : "text-gray-300 hover:text-orange-500 hover:bg-orange-50"
                            }`}
                          >
                            <Bookmark className={`h-3.5 w-3.5 ${isDbBookmarked ? "fill-current" : ""}`} />
                          </button>
                        </div>
                      </div>
                      {r.description && (
                        <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">{r.description}</p>
                      )}
                      <div className="flex flex-wrap gap-1.5 text-xs text-gray-500">
                        {r.city && (
                          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{r.city}{r.state ? `, ${r.state}` : ""}</span>
                        )}
                        {typeof r.distanceKm === "number" && Number.isFinite(r.distanceKm) && (
                          <span className="flex items-center gap-1 rounded-full border border-indigo-100 bg-indigo-50 px-2 py-0.5 font-semibold text-indigo-700">
                            <Navigation className="h-3 w-3" />{formatDistance(r.distanceKm, activeRegion)}
                          </span>
                        )}
                        {r.category && (
                          <span className="px-2 py-0.5 bg-gray-50 rounded-full border border-gray-100">{r.category}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-auto pt-2 border-t border-gray-50">
                        {r.phone && (
                          <a href={`tel:${r.phone}`} onClick={e => e.stopPropagation()} className="flex items-center gap-1 text-xs text-gray-500 hover:text-teal-700 transition-colors">
                            <Phone className="h-3 w-3" />{r.phone}
                          </a>
                        )}
                        <span className="ml-auto text-xs text-teal-600 font-semibold group-hover:underline">View details →</span>
                      </div>
                    </div>
                    );
                  })}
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
                      <>Showing <strong>{dbOffset + 1}–{Math.min(dbOffset + DB_PAGE_SIZE, dbTotal)}</strong> of <strong>{dbTotal.toLocaleString()}</strong></>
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

        {/* Browse by region summary (list mode only) */}
        {viewMode === "list" && activeRegion === "all" && filtered.length > 0 && (
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {(["usa", "canada", "uk", "europe", "africa", "south-america", "middle-east", "asia-pacific"] as const).map(r => (
              <button
                key={r}
                onClick={() => { setActiveRegion(r); setGeoCountry(""); setGeoState(""); }}
                className="p-5 bg-white rounded-2xl border border-gray-100 hover:border-teal-200 hover:shadow-md transition-all text-left group"
              >
                <div className="text-3xl mb-2">{REGION_LABELS[r].flag}</div>
                <div className="font-bold text-gray-900 text-sm group-hover:text-teal-700 transition-colors">{REGION_LABELS[r].label}</div>
                <div className="text-xs text-gray-500 mb-1">{REGION_LABELS[r].description}</div>
                <div className="text-sm font-bold text-teal-600">{REGION_LABELS[r].count} listings</div>
              </button>
            ))}
          </div>
        )}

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
        onClose={() => setSelectedDbListing(null)}
      />
    </PageLayout>
  );
}
// ── Reviews Panel ─────────────────────────────────────────────────────────────
function StarRating({ rating, size = "sm", interactive = false, onRate }: { rating: number; size?: "sm" | "md"; interactive?: boolean; onRate?: (r: number) => void }) {
  const [hovered, setHovered] = useState(0);
  const display = interactive ? (hovered || rating) : rating;
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <button key={i} type="button"
          disabled={!interactive}
          onClick={() => interactive && onRate?.(i)}
          onMouseEnter={() => interactive && setHovered(i)}
          onMouseLeave={() => interactive && setHovered(0)}
          className={`${interactive ? "cursor-pointer hover:scale-110 transition-transform" : "cursor-default"}`}
        >
          <Star className={`${size === "sm" ? "h-3.5 w-3.5" : "h-5 w-5"} ${i <= display ? "fill-amber-400 text-amber-400" : "text-gray-200"}`} />
        </button>
      ))}
    </div>
  );
}

function ReviewsPanel({ listing }: { listing: Listing }) {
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
        <span className="text-xs text-gray-400">({count} review{count !== 1 ? "s" : ""})</span>
        <button onClick={() => setShowForm(f => !f)} className="ml-auto text-xs font-medium text-teal-600 hover:text-teal-700 transition-colors flex items-center gap-1">
          <MessageSquare className="h-3 w-3" /> {submitted ? "Review submitted!" : "Write a Review"}
        </button>
      </div>

      {/* Review form */}
      {showForm && !submitted && (
        <div className="bg-gray-50 rounded-xl p-3 mb-3 space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-gray-600">Your rating:</span>
            <StarRating rating={rating} size="md" interactive onRate={setRating} />
          </div>
          <input value={reviewerName} onChange={e => setReviewerName(e.target.value)} placeholder="Your name (optional)" className="w-full px-2.5 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-1 focus:ring-teal-400" />
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Review title (optional)" className="w-full px-2.5 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-1 focus:ring-teal-400" />
          <textarea value={body} onChange={e => setBody(e.target.value)} placeholder="Share your experience with this provider..." rows={3} className="w-full px-2.5 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-1 focus:ring-teal-400 resize-none" />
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
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span>{r.reviewerName}</span>
            {r.reviewerRole && <span>· {r.reviewerRole}</span>}
            <button onClick={() => helpfulMutation.mutate({ reviewId: r.id })} className="flex items-center gap-1 hover:text-teal-600 transition-colors ml-auto">
              <ThumbsUp className="h-3 w-3" /> Helpful ({r.helpfulCount})
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

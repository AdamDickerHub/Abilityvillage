/* Ability Village GeoContext — Auto-detect visitor country and provide region preference
 * Uses ipapi.co free tier for geo-detection (no API key required)
 * Falls back to "all" if detection fails
 */
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { AFRICA_ISO_CODES, SOUTH_AMERICA_ISO_CODES, MIDDLE_EAST_ISO_CODES, ASIA_PACIFIC_ISO_CODES, CENTRAL_AMERICA_ISO_CODES, CARIBBEAN_ISO_CODES } from "@/data/regions";

export type Region = "all" | "usa" | "canada" | "uk" | "europe" | "africa" | "south-america" | "middle-east" | "asia-pacific" | "central-america" | "caribbean";

interface GeoContextValue {
  region: Region;
  setRegion: (r: Region) => void;
  detectedRegion: Region | null;
  isDetecting: boolean;
  country: string | null;
}

const GeoContext = createContext<GeoContextValue>({
  region: "all",
  setRegion: () => {},
  detectedRegion: null,
  isDetecting: false,
  country: null,
});

// Map ISO country codes to Ability Village regions
function mapCountryToRegion(countryCode: string): Region {
  const cc = countryCode.toUpperCase();
  if (cc === "US") return "usa";
  if (cc === "CA") return "canada";
  if (["GB", "IE"].includes(cc)) return "uk";
  const europeCodes = [
    "AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IS","IT",
    "LV","LI","LT","LU","MT","NL","NO","PL","PT","RO","SK","SI","ES","SE","CH",
    "AL","BA","ME","MK","RS","XK","UA","MD","BY","AM","AZ","GE","TR"
  ];
  if (europeCodes.includes(cc)) return "europe";
  if (AFRICA_ISO_CODES.has(cc)) return "africa";
  if (SOUTH_AMERICA_ISO_CODES.has(cc)) return "south-america";
  if (MIDDLE_EAST_ISO_CODES.has(cc)) return "middle-east";
  if (ASIA_PACIFIC_ISO_CODES.has(cc)) return "asia-pacific";
  if (CENTRAL_AMERICA_ISO_CODES.has(cc)) return "central-america";
  if (CARIBBEAN_ISO_CODES.has(cc)) return "caribbean";
  return "all";
}

const STORAGE_KEY = "abilityhub_region";

export function GeoProvider({ children }: { children: ReactNode }) {
  const [region, setRegionState] = useState<Region>(() => {
    if (typeof window === "undefined") return "all";
    const saved = localStorage.getItem(STORAGE_KEY) as Region | null;
    return saved || "all";
  });
  const [detectedRegion, setDetectedRegion] = useState<Region | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [country, setCountry] = useState<string | null>(null);

  useEffect(() => {
    // Only auto-detect if user hasn't manually set a preference
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return;

    setIsDetecting(true);
    fetch("https://ipapi.co/json/", { signal: AbortSignal.timeout(4000) })
      .then(r => r.json())
      .then(data => {
        if (data?.country_code) {
          const detected = mapCountryToRegion(data.country_code);
          setDetectedRegion(detected);
          setCountry(data.country_name || data.country_code);
          // Auto-apply detected region if it's not "all"
          if (detected !== "all") {
            setRegionState(detected);
            localStorage.setItem(STORAGE_KEY, detected);
          }
        }
      })
      .catch(() => {
        // Silently fail — default to "all"
      })
      .finally(() => setIsDetecting(false));
  }, []);

  const setRegion = (r: Region) => {
    setRegionState(r);
    if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEY, r);
  };

  return (
    <GeoContext.Provider value={{ region, setRegion, detectedRegion, isDetecting, country }}>
      {children}
    </GeoContext.Provider>
  );
}

export function useGeo() {
  return useContext(GeoContext);
}

export const REGION_INFO: Record<Region, { label: string; flag: string; short: string }> = {
  all: { label: "All Regions", flag: "🌍", short: "Global" },
  usa: { label: "United States", flag: "🇺🇸", short: "USA" },
  canada: { label: "Canada", flag: "🇨🇦", short: "Canada" },
  uk: { label: "United Kingdom", flag: "🇬🇧", short: "UK" },
  europe: { label: "Europe", flag: "🇪🇺", short: "Europe" },
  africa: { label: "Africa", flag: "🌍", short: "Africa" },
  "south-america": { label: "South America", flag: "🌎", short: "S. America" },
  "middle-east": { label: "Middle East", flag: "🌙", short: "Middle East" },
  "asia-pacific": { label: "Asia-Pacific", flag: "🌏", short: "Asia-Pacific" },
  "central-america": { label: "Central America", flag: "🌎", short: "C. America" },
  "caribbean": { label: "Caribbean", flag: "🏝️", short: "Caribbean" },
};

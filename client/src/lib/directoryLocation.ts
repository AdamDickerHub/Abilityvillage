import type { Region } from "@/contexts/GeoContext";

export type DirectoryRegion = Region;
export type DirectoryListingType = "Organization" | "Professional" | "all";

export const DIRECTORY_REGIONS: DirectoryRegion[] = [
  "all", "usa", "canada", "uk", "europe", "africa", "south-america",
  "middle-east", "asia-pacific", "central-america", "caribbean",
];

export type DirectoryLocationScope = {
  region: DirectoryRegion;
  country: string;
  state: string;
  city: string;
};

export function normalizeDirectoryListingType(urlType: string, condition: string): DirectoryListingType {
  const normalized = urlType.trim().toLowerCase();
  if (normalized === "all") return "all";
  if (normalized === "organization") return "Organization";
  if (normalized === "professional" || normalized === "healthcare") return "Professional";
  return condition.trim() ? "Professional" : "all";
}

export function normalizeDirectoryLocationScope({
  region,
  country,
  state,
  city,
  fallbackRegion = "all",
  resolveState,
}: {
  region: string | null | undefined;
  country: string | null | undefined;
  state: string | null | undefined;
  city: string | null | undefined;
  fallbackRegion?: DirectoryRegion;
  resolveState: (value: string, region: DirectoryRegion) => string;
}): DirectoryLocationScope {
  const normalizedRegion = region && DIRECTORY_REGIONS.includes(region as DirectoryRegion)
    ? region as DirectoryRegion
    : fallbackRegion;
  const normalizedState = state?.trim() ? resolveState(state.trim(), normalizedRegion) : "";

  return {
    region: normalizedRegion,
    country: country?.trim() ?? "",
    state: normalizedState,
    city: city?.trim() ?? "",
  };
}

export function buildDirectoryLocationHref({
  region,
  level2Label,
  level2Kind,
  level3Label,
  level3Kind,
}: {
  region: DirectoryRegion;
  level2Label?: string;
  level2Kind?: string;
  level3Label?: string;
  level3Kind?: string;
}): string {
  const params = new URLSearchParams();
  if (region !== "all") params.set("region", region);

  const normalizedLevel2Kind = level2Kind?.trim().toLowerCase() ?? "";
  if (level2Label?.trim()) {
    if (region === "uk" || normalizedLevel2Kind.includes("state") || normalizedLevel2Kind.includes("province")) {
      params.set("state", level2Label.trim());
    } else if (normalizedLevel2Kind === "country") {
      params.set("country", level2Label.trim());
    }
  }

  // The hierarchy's third level is only a directory city when explicitly labelled as one.
  // UK county/region choices are retained as a browsing preference, but are not falsely sent
  // as a city filter because the directory has no county field.
  if (level3Label?.trim() && level3Kind?.trim().toLowerCase().includes("city")) {
    params.set("city", level3Label.trim());
  }

  const query = params.toString();
  return `/directory${query ? `?${query}` : ""}`;
}

export type DirectorySort = "relevance" | "name_asc" | "name_desc" | "newest" | "distance" | "state_asc";

export function normalizeDirectorySort(value: string | null): DirectorySort {
  return ["name_asc", "name_desc", "newest", "distance", "state_asc"].includes(value ?? "")
    ? value as DirectorySort
    : "relevance";
}

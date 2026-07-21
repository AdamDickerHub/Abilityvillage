/* Special Needs Directory Directory Page — Real listings sourced via Firecrawl
   Design: Grounded Warmth — Playfair Display + DM Sans, teal/orange palette
*/
import PageLayout from "@/components/PageLayout";
import { useState, useMemo, lazy, Suspense, useCallback, useEffect, useRef } from "react";
import { Link, useSearch } from "wouter";
import {
  Search, MapPin, Building2, Globe, Phone,
  ExternalLink, Shield, ChevronRight, Filter, X, Map, List, Loader2, Navigation, Bookmark
} from "lucide-react";
import { listings, CATEGORIES, REGION_LABELS, type Listing } from "@/data/listings";
import { useBookmarksContext } from "@/contexts/BookmarksContext";
import { trpc } from "@/lib/trpc";
import GeoFilter from "@/components/GeoFilter";
import type { Region } from "@/contexts/GeoContext";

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

type RegionKey = "all" | "usa" | "canada" | "uk" | "europe" | "africa" | "south-america" | "middle-east" | "asia-pacific";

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
      </div>
    </div>
  );
}

export default function DirectoryPage() {
  const search = useSearch();
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const urlRegion = params.get("region") as RegionKey | null;
  const urlQuery = params.get("q") ?? "";

  const VALID_REGIONS: RegionKey[] = ["all","usa","canada","uk","europe","africa","south-america","middle-east","asia-pacific"];

  const [activeRegion, setActiveRegion] = useState<RegionKey>(
    urlRegion && VALID_REGIONS.includes(urlRegion) ? urlRegion : "all"
  );
  // GeoFilter cascading state
  const [geoCountry, setGeoCountry] = useState<string>("");
  const [geoState, setGeoState] = useState<string>("");

  // Debounced search query
  const [searchInput, setSearchInput] = useState(urlQuery);
  const [searchQuery, setSearchQuery] = useState(urlQuery);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSearchInput = (val: string) => {
    setSearchInput(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => setSearchQuery(val), 280);
  };

  const [activeCategory, setActiveCategory] = useState<string>("all");

  // Sync region/query if URL params change (e.g. user clicks a Header region link)
  useEffect(() => {
    if (urlRegion && VALID_REGIONS.includes(urlRegion)) {
      setActiveRegion(urlRegion);
      setGeoCountry("");
      setGeoState("");
    }
    if (urlQuery) {
      setSearchInput(urlQuery);
      setSearchQuery(urlQuery);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlRegion, urlQuery]);

  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  // User's resolved geolocation for distance sorting
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  // Radius filter in km (null = no limit). Only active when userLocation is set.
  const [radiusKm, setRadiusKm] = useState<number | null>(null);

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
      // State filter: match against l.state
      const matchState = !geoState || l.state === geoState;
      const matchCategory = activeCategory === "all" || l.category === activeCategory;
      const q = searchQuery.toLowerCase();
      const matchSearch = !q ||
        l.name.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q) ||
        (l.conditions ?? []).some(c => c.toLowerCase().includes(q)) ||
        (l.services ?? []).some(s => s.toLowerCase().includes(q)) ||
        l.city.toLowerCase().includes(q) ||
        l.country.toLowerCase().includes(q) ||
        (l.state ?? "").toLowerCase().includes(q);
      return matchRegion && matchCountry && matchState && matchCategory && matchSearch;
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
  }, [activeRegion, geoCountry, geoState, searchQuery, activeCategory, userLocation, radiusKm]);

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

  const PAGE_SIZE = 18;
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Reset pagination when filters change
  const prevFilterKey = useMemo(() => `${activeRegion}-${geoCountry}-${geoState}-${activeCategory}-${searchQuery}`, [activeRegion, geoCountry, geoState, activeCategory, searchQuery]);
  const [lastFilterKey, setLastFilterKey] = useState(prevFilterKey);
  if (prevFilterKey !== lastFilterKey) {
    setLastFilterKey(prevFilterKey);
    setVisibleCount(PAGE_SIZE);
  }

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
  if (searchQuery) {
    activeFilters.push({ label: `🔍 "${searchQuery}"`, onRemove: () => { setSearchInput(""); setSearchQuery(""); } });
  }

  const clearAllFilters = () => {
    setActiveRegion("all");
    setGeoCountry("");
    setGeoState("");
    setActiveCategory("all");
    setSearchInput("");
    setSearchQuery("");
    setUserLocation(null);
    setRadiusKm(null);
  };

  return (
    <PageLayout
      title="Global Disability Directory"
      subtitle="Real verified organizations and professionals across 100+ countries — sourced from public directories worldwide."
      heroColor="oklch(0.22 0.06 240)"
      badge={`${listings.length.toLocaleString()} Real Verified Listings`}
      breadcrumb={[{ label: "Directory", href: "/directory" }]}
    >
      {/* Region tabs */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-0">
          <div className="flex items-center gap-1 overflow-x-auto">
            {(["all", "usa", "canada", "uk", "europe", "africa", "south-america", "middle-east", "asia-pacific"] as RegionKey[]).map(r => (
              <button
                key={r}
                onClick={() => { setActiveRegion(r); setGeoCountry(""); setGeoState(""); }}
                className={`flex-shrink-0 flex items-center gap-2 px-4 py-4 text-sm font-semibold border-b-2 transition-colors ${
                  activeRegion === r
                    ? "border-teal-600 text-teal-700"
                    : "border-transparent text-gray-500 hover:text-gray-800"
                }`}
              >
                {r === "all" ? (
                  <><Globe className="h-4 w-4" /> All Regions</>
                ) : (
                  <>{REGION_LABELS[r].flag} {REGION_LABELS[r].label}</>
                )}
                <span className="text-xs text-gray-400 font-normal">
                  ({r === "all" ? listings.length : listings.filter(l => l.region === r).length})
                </span>
              </button>
            ))}
            <div className="ml-auto pl-4 text-sm text-gray-500 flex-shrink-0 py-4">
              <strong className="text-gray-900">{filtered.length.toLocaleString()}</strong> results
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* ── Enhanced Search Bar ── */}
        <div className="mb-4">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              <input
                type="text"
                value={searchInput}
                onChange={e => handleSearchInput(e.target.value)}
                placeholder="Search by name, condition, service, city, or country..."
                className="w-full pl-10 pr-24 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white shadow-sm"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                {searchQuery && (
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-100">
                    {filtered.length.toLocaleString()} found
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
        </div>

        {/* ── GeoFilter cascading dropdowns ── */}
        {activeRegion !== "all" && (
          <div className="mb-4 p-3 bg-white rounded-xl border border-gray-100 shadow-sm">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2.5">
              Narrow by Location
            </p>
            <GeoFilter
              region={activeRegion as Region}
              country={geoCountry}
              state={geoState}
              onRegionChange={handleRegionChange}
              onCountryChange={setGeoCountry}
              onStateChange={setGeoState}
            />
          </div>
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
        {viewMode === "list" && filtered.length === 0 && (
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
        {viewMode === "list" && visibleFeatured.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                Featured Organizations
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
        {viewMode === "list" && visibleRest.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              {featured.length > 0 ? "More Organizations" : "All Organizations"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleRest.map(l => <ListingCard key={l.id} listing={l} distanceKm={distanceMap[l.id]} isVerified={claimVerifiedSet.has(l.id)} />)}
            </div>
          </div>
        )}

        {/* Load More pagination */}
        {viewMode === "list" && hasMore && (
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
        {viewMode === "list" && !hasMore && filtered.length > PAGE_SIZE && (
          <div className="mt-6 text-center text-sm text-gray-400">
            All {filtered.length.toLocaleString()} listings shown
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
            We welcome verified disability support organizations and professionals from all regions worldwide to join the Special Needs Directory.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all hover:opacity-90"
            style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
          >
            Submit Your Listing <ChevronRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </PageLayout>
  );
}

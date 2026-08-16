/* WorldMap — Real interactive geographic world map
 * Unified interactive world map with zoom-into-North-America mode.
 * World view: Natural Earth 110m country outlines (Robinson projection, 960×480)
 * North America zoom: US states + Canadian provinces (860×560 viewBox)
 * Clicking USA or Canada zooms in; "Back to World" returns to global view.
 */
import { useState, useCallback, memo, useMemo, useRef } from "react";
import { useLocation } from "wouter";
import { listings, REGION_LABELS } from "@/data/listings";
import { WORLD_COUNTRY_PATHS } from "@/data/worldCountryPaths";
import { STATE_PATHS, PROVINCE_PATHS } from "./northAmericaPaths";
import { STATE_CENTROIDS, PROVINCE_CENTROIDS } from "./northAmericaCentroids";
import { US_STATES, CA_PROVINCES } from "./NorthAmericaMap";
import { trpc } from "@/lib/trpc";

// Pre-compute listing counts per region
const REGION_COUNTS: Record<string, number> = {};
for (const l of listings) {
  REGION_COUNTS[l.region] = (REGION_COUNTS[l.region] ?? 0) + 1;
}

// Pre-compute listing counts per country (normalised to lowercase for matching)
const COUNTRY_COUNTS: Record<string, number> = {};
for (const l of listings) {
  const key = l.country.toLowerCase();
  COUNTRY_COUNTS[key] = (COUNTRY_COUNTS[key] ?? 0) + 1;
}

// Map ISO 3-letter codes to country names used in listings (for count lookup)
const ISO3_TO_LISTING_COUNTRY: Record<string, string> = {
  // Central America
  BLZ: "Belize", CRI: "Costa Rica", SLV: "El Salvador", GTM: "Guatemala",
  HND: "Honduras", MEX: "Mexico", NIC: "Nicaragua", PAN: "Panama",
  // Caribbean
  ATG: "Antigua and Barbuda", BHS: "Bahamas", BRB: "Barbados", CUB: "Cuba",
  DMA: "Dominica", DOM: "Dominican Republic", GRD: "Grenada", HTI: "Haiti",
  JAM: "Jamaica", KNA: "Saint Kitts and Nevis", LCA: "Saint Lucia",
  VCT: "Saint Vincent and the Grenadines", SUR: "Suriname",
  TTO: "Trinidad and Tobago", PRI: "Puerto Rico (US)", TCA: "Turks and Caicos",
  // USA/Canada/UK
  USA: "United States", CAN: "Canada", GBR: "United Kingdom",
  // Africa (sample)
  NGA: "Nigeria", ZAF: "South Africa", KEN: "Kenya", EGY: "Egypt",
  GHA: "Ghana", ETH: "Ethiopia", TZA: "Tanzania", UGA: "Uganda",
  // South America
  BRA: "Brazil", ARG: "Argentina", COL: "Colombia", CHL: "Chile",
  PER: "Peru", VEN: "Venezuela", ECU: "Ecuador", BOL: "Bolivia",
  PRY: "Paraguay", URY: "Uruguay", GUY: "Guyana",
  // Middle East
  SAU: "Saudi Arabia", ARE: "United Arab Emirates", ISR: "Israel",
  JOR: "Jordan", LBN: "Lebanon", IRQ: "Iraq", IRN: "Iran",
  // Asia-Pacific
  AUS: "Australia", NZL: "New Zealand", IND: "India", CHN: "China",
  JPN: "Japan", KOR: "South Korea", SGP: "Singapore", MYS: "Malaysia",
  THA: "Thailand", IDN: "Indonesia", PHL: "Philippines", VNM: "Vietnam",
  BGD: "Bangladesh", LKA: "Sri Lanka", NPL: "Nepal", MMR: "Myanmar",
  KHM: "Cambodia", PNG: "Papua New Guinea", FJI: "Fiji", TWN: "Taiwan",
  HKG: "Hong Kong",
  // Europe
  DEU: "Germany", FRA: "France", ITA: "Italy", ESP: "Spain", POL: "Poland",
  NLD: "Netherlands", BEL: "Belgium", SWE: "Sweden", NOR: "Norway",
  DNK: "Denmark", FIN: "Finland", CHE: "Switzerland", AUT: "Austria",
  PRT: "Portugal", GRC: "Greece", CZE: "Czech Republic", HUN: "Hungary",
  ROU: "Romania", BGR: "Bulgaria", HRV: "Croatia", SVK: "Slovakia",
  SVN: "Slovenia", EST: "Estonia", LVA: "Latvia", LTU: "Lithuania",
  IRL: "Ireland", UKR: "Ukraine", BLR: "Belarus", SRB: "Serbia",
  MKD: "North Macedonia", ALB: "Albania", BIH: "Bosnia and Herzegovina",
  MNE: "Montenegro", MDA: "Moldova", LUX: "Luxembourg", MLT: "Malta",
  CYP: "Cyprus", ISL: "Iceland",
};

// Region colour palette — fill, hover, stroke
const REGION_COLORS: Record<string, { fill: string; hover: string; stroke: string }> = {
  usa:               { fill: "#1a8a7a", hover: "#136b5e", stroke: "#0f5248" },
  canada:            { fill: "#2196a0", hover: "#196e78", stroke: "#145a62" },
  uk:                { fill: "#5b5ea6", hover: "#3f4280", stroke: "#2e3060" },
  europe:            { fill: "#6a7fc1", hover: "#4d5fa0", stroke: "#3a4d8a" },
  africa:            { fill: "#e07b39", hover: "#b85e22", stroke: "#8f4518" },
  "south-america":   { fill: "#4caf7d", hover: "#357a58", stroke: "#275c40" },
  "middle-east":     { fill: "#d4854a", hover: "#a8622e", stroke: "#7e4820" },
  "asia-pacific":    { fill: "#9b59b6", hover: "#7d3f99", stroke: "#5e2e73" },
  "central-america": { fill: "#e8a020", hover: "#c07a10", stroke: "#9a5e0a" },
  "caribbean":       { fill: "#26a69a", hover: "#1a7a72", stroke: "#125a54" },
  other:             { fill: "#d8e4ec", hover: "#c0cfd8", stroke: "#b0bec5" },
};

const EMPTY_US_MAP_METRICS = { total: 0, professionals: 0, organizations: 0, conditionGuides: 120, conditionTaggedListings: 0 };

interface TooltipState {
  region: string;
  name: string;
  iso3: string;
  x: number;
  y: number;
}

const WorldMap = memo(function WorldMap() {
  const [, navigate] = useLocation();
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const [zoomedRegion, setZoomedRegion] = useState<"usa" | "canada" | null>(null);
  const [hoveredSubdivision, setHoveredSubdivision] = useState<string | null>(null);
  const [naTooltip, setNaTooltip] = useState<{ id: string; name: string; type: "state" | "province"; x: number; y: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mapSearch, setMapSearch] = useState("");
  const [isZooming, setIsZooming] = useState(false);
  const [conditionFilter, setConditionFilter] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<{
    name: string;
    region: string;
    state?: string;
    count: number;
    professionals?: number;
    organizations?: number;
    conditionGuides?: number;
    conditionTaggedListings?: number;
    type: "country" | "state" | "province";
  } | null>(null);

  // Fetch per-state/province counts from DB for map tooltips
  const { data: stateCounts = {} } = trpc.directory.getStateCounts.useQuery(undefined, {
    staleTime: 5 * 60 * 1000,
  });
  const { data: usMapMetrics } = trpc.directory.getUsMapMetrics.useQuery(undefined, {
    staleTime: 5 * 60 * 1000,
  });
  const usaMetrics = usMapMetrics?.usa ?? EMPTY_US_MAP_METRICS;
  const stateMetrics = usMapMetrics?.states ?? {};
  const canadaMetrics = usMapMetrics?.canada ?? EMPTY_US_MAP_METRICS;
  const provinceMetrics = usMapMetrics?.provinces ?? {};
  const mapRegionTotal = useCallback((region: string) => {
    if (region === "usa") return usaMetrics.total;
    if (region === "canada") return canadaMetrics.total;
    return REGION_COUNTS[region] ?? 0;
  }, [canadaMetrics.total, usaMetrics.total]);

  // Build per-country count lookup using ISO3 → listing country name mapping
  const countryOrgCounts = useMemo(() => {
    const result: Record<string, number> = {};
    for (const [iso3, countryName] of Object.entries(ISO3_TO_LISTING_COUNTRY)) {
      const count = COUNTRY_COUNTS[countryName.toLowerCase()] ?? 0;
      if (count > 0) result[iso3] = count;
    }
    return result;
  }, []);

  const handleMouseEnter = useCallback((iso3: string, name: string, region: string, e: React.MouseEvent<SVGPathElement>) => {
    setHoveredCountry(iso3);
    setTooltip({ region, name, iso3, x: e.clientX, y: e.clientY });
  }, []);

  const handleMouseMove = useCallback((iso3: string, name: string, region: string, e: React.MouseEvent<SVGPathElement>) => {
    setTooltip(prev => prev ? { ...prev, x: e.clientX, y: e.clientY } : null);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHoveredCountry(null);
    setTooltip(null);
  }, []);

  const handleClick = useCallback((region: string) => {
    if (region === "usa") {
      setIsZooming(true);
      setTooltip(null);
      setTimeout(() => { setZoomedRegion("usa"); setIsZooming(false); }, 320);
    } else if (region === "canada") {
      setIsZooming(true);
      setTooltip(null);
      setTimeout(() => { setZoomedRegion("canada"); setIsZooming(false); }, 320);
    } else if (region !== "other") {
      navigate(`/directory?region=${region}`);
    }
  }, [navigate]);

  const applyRegionFilter = useCallback((region: string) => {
    navigate(`/directory?region=${region}`);
  }, [navigate]);

  const REGION_KEYS = [
    "usa", "canada", "uk", "europe", "africa",
    "south-america", "central-america", "caribbean",
    "middle-east", "asia-pacific",
  ] as const;

  return (
    <div className="relative w-full select-none" ref={containerRef}>
      {/* ── MAP SEARCH BAR ── */}
      {/* ── MAP SEARCH BAR + CONDITION FILTER ── */}
      <div className="flex gap-2 mb-4">
        {/* Location search */}
        <div className="relative flex-1">
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2 shadow-sm focus-within:ring-2 focus-within:ring-teal-400 focus-within:border-teal-400 transition-all">
            <svg className="h-4 w-4 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={mapSearch}
              onChange={e => setMapSearch(e.target.value)}
              placeholder="Search country, state, or province…"
              className="flex-1 text-sm bg-transparent outline-none text-gray-700 placeholder-gray-400"
            />
            {mapSearch && (
              <button onClick={() => setMapSearch("")} className="text-gray-400 hover:text-gray-600 text-xs">✕</button>
            )}
          </div>
        {/* Search results dropdown */}
        {mapSearch.trim().length >= 2 && (() => {
          const q = mapSearch.toLowerCase();
          const countryMatches = Object.entries(WORLD_COUNTRY_PATHS)
            .filter(([, { name, region }]) => name.toLowerCase().includes(q) && region !== "other")
            .slice(0, 5);
          const stateMatches = Object.entries(US_STATES)
            .filter(([id, name]) => name.toLowerCase().includes(q) || id.toLowerCase().includes(q))
            .slice(0, 5);
          const provMatches = Object.entries(CA_PROVINCES)
            .filter(([id, name]) => name.toLowerCase().includes(q) || id.toLowerCase().includes(q))
            .slice(0, 3);
          const total = countryMatches.length + stateMatches.length + provMatches.length;
          return (
            <div className="absolute z-50 top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden" style={{ maxHeight: "320px", overflowY: "auto" }}>
              {total === 0 ? (
                <div className="px-4 py-6 text-center text-sm text-gray-400">
                  <div className="text-2xl mb-2">🔍</div>
                  <div>No locations found for "<strong>{mapSearch}</strong>"</div>
                  <div className="text-xs mt-1 text-gray-300">Try a country name, US state, or Canadian province</div>
                </div>
              ) : (
                <>
                  {countryMatches.length > 0 && (
                    <>
                      <div className="px-4 pt-3 pb-1">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Countries</span>
                      </div>
                      {countryMatches.map(([iso3, { name, region }]) => {
                        const regionCount = mapRegionTotal(region);
                        const metrics = iso3 === "USA" ? usaMetrics : iso3 === "CAN" ? canadaMetrics : undefined;
                        return (
                          <button key={iso3} onClick={() => { setSelectedLocation({ name, region, count: regionCount, type: "country", ...metrics }); setMapSearch(""); }}
                            className="w-full text-left px-4 py-2.5 text-sm hover:bg-teal-50 flex items-center gap-3 transition-colors duration-100">
                            <span className="text-base">{REGION_LABELS[region]?.flag ?? "🌍"}</span>
                            <div className="flex-1 min-w-0">
                              <span className="font-semibold text-gray-900">{name}</span>
                              <span className="text-xs text-gray-400 ml-2">{REGION_LABELS[region]?.label}</span>
                            </div>
                            {regionCount > 0 && (
                              <span className="shrink-0 text-xs font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: "oklch(0.96 0.04 192)", color: "oklch(0.48 0.12 192)" }}>
                                {metrics ? `${metrics.professionals.toLocaleString()} professionals · ${metrics.organizations.toLocaleString()} organizations` : `${regionCount.toLocaleString()} listings`}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </>
                  )}
                  {stateMatches.length > 0 && (
                    <>
                      <div className="px-4 pt-3 pb-1 border-t border-gray-50">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">🇺🇸 US States</span>
                      </div>
                      {stateMatches.map(([id, name]) => {
                        const metrics = stateMetrics[id];
                        const cnt = metrics?.total ?? stateCounts[id] ?? 0;
                        return (
                          <button key={id} onClick={() => { setSelectedLocation({ name, region: "usa", state: id, count: cnt, type: "state", ...metrics }); setZoomedRegion("usa"); setMapSearch(""); }}
                            className="w-full text-left px-4 py-2.5 text-sm hover:bg-teal-50 flex items-center gap-3 transition-colors duration-100">
                            <span className="text-base">🇺🇸</span>
                            <div className="flex-1 min-w-0">
                              <span className="font-semibold text-gray-900">{name}</span>
                              <span className="text-xs text-gray-400 ml-2">{id}</span>
                            </div>
                            <span className="shrink-0 text-xs font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: cnt > 0 ? "oklch(0.96 0.04 192)" : "oklch(0.97 0.0 0)", color: cnt > 0 ? "oklch(0.48 0.12 192)" : "oklch(0.6 0.0 0)" }}>
                              {cnt > 0 ? `${metrics?.professionals ?? 0} professionals · ${metrics?.organizations ?? 0} organizations` : "No listings yet"}
                            </span>
                          </button>
                        );
                      })}
                    </>
                  )}
                  {provMatches.length > 0 && (
                    <>
                      <div className="px-4 pt-3 pb-1 border-t border-gray-50">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">🇨🇦 Canadian Provinces</span>
                      </div>
                      {provMatches.map(([id, name]) => {
                        const metrics = provinceMetrics[id];
                        const cnt = metrics?.total ?? stateCounts[id] ?? 0;
                        return (
                          <button key={id} onClick={() => { setSelectedLocation({ name, region: "canada", state: id, count: cnt, type: "province", ...metrics }); setZoomedRegion("canada"); setMapSearch(""); }}
                            className="w-full text-left px-4 py-2.5 text-sm hover:bg-teal-50 flex items-center gap-3 transition-colors duration-100">
                            <span className="text-base">🇨🇦</span>
                            <div className="flex-1 min-w-0">
                              <span className="font-semibold text-gray-900">{name}</span>
                              <span className="text-xs text-gray-400 ml-2">{id}</span>
                            </div>
                            <span className="shrink-0 text-xs font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: cnt > 0 ? "oklch(0.96 0.04 192)" : "oklch(0.97 0.0 0)", color: cnt > 0 ? "oklch(0.48 0.12 192)" : "oklch(0.6 0.0 0)" }}>
                              {cnt > 0 ? `${metrics?.professionals ?? 0} professionals · ${metrics?.organizations ?? 0} organizations` : "No listings yet"}
                            </span>
                          </button>
                        );
                      })}
                    </>
                  )}
                  <div className="px-4 py-2 border-t border-gray-50 bg-gray-50">
                    <span className="text-xs text-gray-400">Press Enter or click a result to navigate</span>
                  </div>
                </>
              )}
            </div>
          );
        })()}
        </div>{/* end location search relative div */}

        {/* Condition filter dropdown */}
        <div className="shrink-0">
          <select
            value={conditionFilter}
            onChange={e => setConditionFilter(e.target.value)}
            className="h-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-600 shadow-sm focus:ring-2 focus:ring-teal-400 focus:border-teal-400 outline-none transition-all cursor-pointer"
            title="Filter by condition"
          >
            <option value="">All Conditions</option>
            <option value="autism">Autism Spectrum Disorder</option>
            <option value="adhd">ADHD</option>
            <option value="down-syndrome">Down Syndrome</option>
            <option value="cerebral-palsy">Cerebral Palsy</option>
            <option value="fetal-alcohol-spectrum-disorder">Fetal Alcohol Spectrum</option>
            <option value="dyslexia">Dyslexia</option>
            <option value="epilepsy">Epilepsy</option>
            <option value="hearing-loss">Hearing Loss</option>
            <option value="visual-impairment">Visual Impairment</option>
            <option value="intellectual-disability">Intellectual Disability</option>
            <option value="ptsd">PTSD</option>
            <option value="anxiety-disorder">Anxiety Disorder</option>
            <option value="postpartum-depression">Postpartum Depression</option>
            <option value="traumatic-brain-injury">Traumatic Brain Injury</option>
            <option value="muscular-dystrophy">Muscular Dystrophy</option>
          </select>
        </div>
      </div>{/* end flex gap-2 search row */}

      {/* ── SELECTED LOCATION POPUP ── */}
      {selectedLocation && (
        <div className="mb-4 rounded-2xl border border-teal-200 bg-teal-50 px-5 py-4 flex items-center gap-4 shadow-sm animate-[mapZoomIn_0.2s_ease-out]">
          <div className="text-2xl">
            {selectedLocation.type === "state" ? "🇺🇸" : selectedLocation.type === "province" ? "🇨🇦" : (REGION_LABELS[selectedLocation.region]?.flag ?? "🌍")}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-gray-900">{selectedLocation.name}</div>
            <div className="text-sm text-teal-700">
              {selectedLocation.count > 0
                ? selectedLocation.region === "usa"
                  ? selectedLocation.type === "state"
                    ? `${(selectedLocation.professionals ?? 0).toLocaleString()} professionals · ${(selectedLocation.organizations ?? 0).toLocaleString()} organizations · ${(selectedLocation.conditionTaggedListings ?? 0).toLocaleString()} condition-tagged listing${(selectedLocation.conditionTaggedListings ?? 0) === 1 ? "" : "s"}`
                    : `${(selectedLocation.conditionGuides ?? 120).toLocaleString()} national condition guides · ${(selectedLocation.professionals ?? 0).toLocaleString()} professionals · ${(selectedLocation.organizations ?? 0).toLocaleString()} organizations`
                  : selectedLocation.type === "province"
                    ? `${(selectedLocation.professionals ?? 0).toLocaleString()} professionals · ${(selectedLocation.organizations ?? 0).toLocaleString()} organizations · ${(selectedLocation.conditionTaggedListings ?? 0).toLocaleString()} condition-tagged listing${(selectedLocation.conditionTaggedListings ?? 0) === 1 ? "" : "s"}`
                    : selectedLocation.region === "canada"
                      ? `${(selectedLocation.conditionTaggedListings ?? 0).toLocaleString()} condition-tagged listing${(selectedLocation.conditionTaggedListings ?? 0) === 1 ? "" : "s"} · ${(selectedLocation.professionals ?? 0).toLocaleString()} professionals · ${(selectedLocation.organizations ?? 0).toLocaleString()} organizations`
                      : `${selectedLocation.count.toLocaleString()} resource${selectedLocation.count !== 1 ? "s" : ""} available`
                : "No listings yet — be the first to submit one!"}
              {conditionFilter && <span className="ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-teal-100 text-teal-700">Filtered: {conditionFilter.replace(/-/g, " ")}</span>}
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => {
                const params = new URLSearchParams({ region: selectedLocation.region });
                if (selectedLocation.state) params.set("state", selectedLocation.state);
                if (conditionFilter) params.set("q", conditionFilter.replace(/-/g, " "));
                navigate(`/directory?${params.toString()}`);
              }}
              className="text-sm font-semibold px-4 py-2 rounded-xl text-white transition-all hover:-translate-y-0.5 active:scale-95"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              View Resources →
            </button>
            <button onClick={() => setSelectedLocation(null)} className="text-gray-400 hover:text-gray-600 text-lg leading-none px-2">✕</button>
          </div>
        </div>
      )}

      {/* ── NORTH AMERICA ZOOM VIEW ── */}
      {zoomedRegion !== null ? (
        <>
          {/* Header row: back button + title */}
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <button
              onClick={() => { setZoomedRegion(null); setHoveredSubdivision(null); setNaTooltip(null); }}
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all hover:-translate-y-0.5 active:scale-95"
              style={{ backgroundColor: REGION_COLORS[zoomedRegion].fill, borderColor: REGION_COLORS[zoomedRegion].stroke, color: "white" }}
            >
              ← World Map
            </button>
            <span className="min-w-0 text-sm font-semibold" style={{ color: REGION_COLORS[zoomedRegion].fill }}>
              {zoomedRegion === "usa"
                ? `🇺🇸 United States — ${usaMetrics.conditionGuides} national condition guides · ${usaMetrics.professionals.toLocaleString()} professionals · ${usaMetrics.organizations.toLocaleString()} organizations`
                : `🇨🇦 Canada — ${canadaMetrics.professionals.toLocaleString()} professionals · ${canadaMetrics.organizations.toLocaleString()} organizations · ${canadaMetrics.conditionTaggedListings.toLocaleString()} condition-tagged listings`}
            </span>
            <button
              onClick={() => navigate(`/directory?region=${zoomedRegion}`)}
              className="ml-auto text-xs font-semibold px-3 py-1.5 rounded-full border transition-all hover:-translate-y-0.5 active:scale-95"
              style={{ backgroundColor: REGION_COLORS[zoomedRegion].fill, borderColor: REGION_COLORS[zoomedRegion].stroke, color: "white" }}
            >
              Browse All {zoomedRegion === "usa" ? "US" : "Canadian"} Listings →
            </button>
          </div>

          {/* North America SVG */}
          <div
            className="w-full rounded-2xl overflow-hidden border border-gray-200 shadow-md"
            style={{ background: "linear-gradient(180deg, #c8dff0 0%, #a8c8e8 100%)" }}
          >
            <svg
              viewBox={zoomedRegion === "usa" ? "60 120 740 390" : "30 0 800 280"}
              className="w-full h-auto"
              style={{
                display: "block",
                animation: "mapZoomIn 0.32s cubic-bezier(0.23, 1, 0.32, 1) both",
              }}
              aria-label={`Interactive map of ${zoomedRegion === "usa" ? "US states" : "Canadian provinces"}`}
            >
              {/* Render states or provinces */}
              {Object.entries(zoomedRegion === "usa" ? STATE_PATHS : PROVINCE_PATHS).map(([id, d]) => {
                const name = zoomedRegion === "usa" ? (US_STATES[id] ?? id) : (CA_PROVINCES[id] ?? id);
                const isHovered = id === hoveredSubdivision;
                const colors = REGION_COLORS[zoomedRegion];
                return (
                  <path
                    key={id}
                    d={d}
                    fill={isHovered ? colors.hover : colors.fill}
                    stroke={isHovered ? "white" : colors.stroke}
                    strokeWidth={isHovered ? 1.5 : 0.6}
                    strokeLinejoin="round"
                    style={{
                      cursor: "pointer",
                      transition: "fill 0.12s ease, stroke 0.12s ease",
                      filter: isHovered ? "drop-shadow(0 2px 6px rgba(0,0,0,0.35))" : "none",
                    }}
                    onMouseEnter={e => {
                      setHoveredSubdivision(id);
                      setNaTooltip({ id, name, type: zoomedRegion === "usa" ? "state" : "province", x: e.clientX, y: e.clientY });
                    }}
                    onMouseMove={e => setNaTooltip(prev => prev ? { ...prev, x: e.clientX, y: e.clientY } : null)}
                    onMouseLeave={() => { setHoveredSubdivision(null); setNaTooltip(null); }}
                    onClick={() => navigate(`/directory?region=${zoomedRegion}&state=${id}`)}
                    role="button"
                    aria-label={`${name} — click to browse listings`}
                  />
                );
              })}
              {/* State/province abbreviation labels */}
              {Object.entries(zoomedRegion === "usa" ? STATE_CENTROIDS : PROVINCE_CENTROIDS).map(([id, [cx, cy]]) => {
                const SKIP_LABEL = new Set(["CT", "DE", "DC", "RI", "NJ", "MD", "MA", "NH", "VT", "PE", "NS", "NB"]);
                if (SKIP_LABEL.has(id)) return null;
                return (
                  <text
                    key={`lbl-${id}`}
                    x={cx} y={cy + 3}
                    textAnchor="middle"
                    fontSize="7"
                    fontWeight="700"
                    fill="white"
                    style={{ pointerEvents: "none", userSelect: "none" }}
                    paintOrder="stroke"
                    stroke="rgba(0,0,0,0.4)"
                    strokeWidth="2"
                  >
                    {id}
                  </text>
                );
              })}
            </svg>
          </div>

          {/* North America tooltip */}
          {naTooltip && (
            <div
              className="fixed z-50 pointer-events-none rounded-xl shadow-xl text-sm text-white"
              style={{
                left: naTooltip.x + 14,
                top: naTooltip.y - 60,
                backgroundColor: REGION_COLORS[zoomedRegion].hover,
                border: `1px solid ${REGION_COLORS[zoomedRegion].stroke}`,
                minWidth: "140px",
                padding: "8px 12px",
              }}
            >
              <div className="font-semibold">{naTooltip.name}</div>
              <div className="text-xs opacity-80 mt-0.5 space-y-0.5">
                {(() => {
                  const metrics = zoomedRegion === "usa" ? stateMetrics[naTooltip.id] : provinceMetrics[naTooltip.id];
                  const cnt = metrics?.total ?? stateCounts[naTooltip.id] ?? 0;
                  return cnt > 0
                    ? metrics
                      ? <>
                          <div className="font-semibold opacity-100">🩺 {(metrics?.professionals ?? 0).toLocaleString()} professionals</div>
                          <div className="font-semibold opacity-100">🏢 {(metrics?.organizations ?? 0).toLocaleString()} organizations</div>
                          <div>{(metrics?.conditionTaggedListings ?? 0).toLocaleString()} condition-tagged listings</div>
                        </>
                      : <div className="font-semibold opacity-100">📋 {cnt} listing{cnt !== 1 ? "s" : ""} available</div>
                    : <div className="opacity-60">No listings yet</div>;
                })()}
                <div className="opacity-60">Click to browse</div>
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          {/* ── WORLD VIEW ── */}
          {/* Legend / quick-nav buttons */}
          <div className="mb-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-slate-600" aria-label="World map color legend">
            <span className="font-semibold text-slate-700">Map colors show directory coverage by region:</span>
            {REGION_KEYS.map(r => (
              <span key={`legend-${r}`} className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full ring-1 ring-black/10" style={{ backgroundColor: REGION_COLORS[r].fill }} aria-hidden="true" />
                {REGION_LABELS[r]?.label} ({mapRegionTotal(r).toLocaleString()})
              </span>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {REGION_KEYS.map(r => (
              <button
                key={r}
                onClick={() => r === "usa" ? setZoomedRegion("usa") : r === "canada" ? setZoomedRegion("canada") : navigate(`/directory?region=${r}`)}
                className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border transition-all duration-150 hover:-translate-y-0.5 hover:shadow-sm active:scale-95"
                style={{
                  backgroundColor: REGION_COLORS[r].fill,
                  borderColor: REGION_COLORS[r].stroke,
                  color: "white",
                }}
              >
                <span>{REGION_LABELS[r]?.flag}</span>
                <span>{REGION_LABELS[r]?.label}</span>
                <span className="opacity-75">({mapRegionTotal(r)})</span>
              </button>
            ))}
            {(selectedLocation || conditionFilter || mapSearch) && <button type="button" onClick={() => { setSelectedLocation(null); setConditionFilter(""); setMapSearch(""); setZoomedRegion(null); }} className="rounded-full border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50">Reset map</button>}
          </div>

          {/* Real SVG geographic world map */}
          <div
            className="w-full rounded-2xl overflow-hidden border border-gray-200 shadow-md"
            style={{ background: "linear-gradient(180deg, #c8dff0 0%, #a8c8e8 100%)" }}
          >
            <svg
              viewBox="0 0 960 480"
              className="w-full h-auto"
              style={{
                display: "block",
                animation: isZooming ? "mapZoomOut 0.32s cubic-bezier(0.77, 0, 0.175, 1) both" : undefined,
              }}
              aria-label="Interactive world map showing Ability Village coverage by region"
            >
              <defs>
                <pattern id="graticule" width="96" height="48" patternUnits="userSpaceOnUse">
                  <path d="M 96 0 L 0 0 0 48" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="960" height="480" fill="url(#graticule)" />
              <line x1="0" y1="240" x2="960" y2="240" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" strokeDasharray="4,4" />

              {Object.entries(WORLD_COUNTRY_PATHS).map(([iso3, { region, name, paths }]) => {
                const colors = REGION_COLORS[region] ?? REGION_COLORS.other;
                const isHovered = iso3 === hoveredCountry;
                const isClickable = region !== "other";
                const combinedPath = paths.join(" ");
                const orgCount = countryOrgCounts[iso3] ?? 0;
                return (
                  <path
                    key={iso3}
                    d={combinedPath}
                    fill={isHovered ? colors.hover : colors.fill}
                    stroke={isHovered ? "white" : colors.stroke}
                    strokeWidth={isHovered ? 1.2 : 0.5}
                    strokeLinejoin="round"
                    style={{
                      cursor: isClickable ? "pointer" : "default",
                      transition: "fill 0.12s ease, stroke 0.12s ease",
                      filter: isHovered ? "drop-shadow(0 2px 6px rgba(0,0,0,0.35))" : "none",
                    }}
                    onMouseEnter={e => handleMouseEnter(iso3, name, region, e)}
                    onMouseMove={e => handleMouseMove(iso3, name, region, e)}
                    onMouseLeave={handleMouseLeave}
                    onClick={() => handleClick(region)}
                    role={isClickable ? "button" : undefined}
                    aria-label={
                      isClickable
                        ? `${name} — ${REGION_LABELS[region]?.label ?? region}${orgCount > 0 ? `, ${orgCount} organizations` : ""}`
                        : name
                    }
                  />
                );
              })}

              {([
                { region: "usa",             x: 225, y: 175, label: "United States", mobileLabel: "US" },
                { region: "canada",          x: 220, y: 110, label: "Canada", mobileLabel: "Canada" },
                { region: "uk",              x: 448, y: 122, label: "United Kingdom", mobileLabel: "UK" },
                { region: "europe",          x: 505, y: 137, label: "Europe", mobileLabel: "Europe" },
                { region: "africa",          x: 510, y: 285, label: "Africa", mobileLabel: "Africa" },
                { region: "south-america",   x: 270, y: 320, label: "South America", mobileLabel: "S. America" },
                { region: "central-america", x: 220, y: 210, label: "Central America", mobileLabel: "C. America" },
                { region: "caribbean",       x: 285, y: 195, label: "Caribbean", mobileLabel: "Caribbean" },
                { region: "middle-east",     x: 600, y: 195, label: "Middle East", mobileLabel: "M. East" },
                { region: "asia-pacific",    x: 770, y: 230, label: "Asia-Pacific", mobileLabel: "Asia-Pacific" },
              ] as const).map(({ region, x, y, label, mobileLabel }) => (
                <g key={`label-${region}`} role="button" tabIndex={0} aria-label={`Show ${REGION_LABELS[region]?.label} directory listings`} onClick={() => applyRegionFilter(region)} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); applyRegionFilter(region); } }} style={{ cursor: "pointer" }}>
                  <title>{`Filter directory to ${REGION_LABELS[region]?.label}`}</title>
                  <text x={x} y={y} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="white" className="hidden sm:block"
                    style={{ userSelect: "none" }} paintOrder="stroke" stroke="rgba(0,0,0,0.35)" strokeWidth="2.5">
                    {label}
                  </text>
                  <text x={x} y={y} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="white" className="sm:hidden"
                    style={{ userSelect: "none" }} paintOrder="stroke" stroke="rgba(0,0,0,0.35)" strokeWidth="2.5">
                    {mobileLabel}
                  </text>
                  <text x={x} y={y + 11} textAnchor="middle" fontSize="8" fontWeight="600"
                    fill="rgba(255,255,255,0.85)" style={{ userSelect: "none" }}
                    paintOrder="stroke" stroke="rgba(0,0,0,0.3)" strokeWidth="2">
                    {mapRegionTotal(region)} {region === "usa" ? "listings" : "listings"}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          {/* World tooltip */}
          {tooltip && (
            <div
              className="fixed z-50 pointer-events-none rounded-xl shadow-xl text-sm text-white"
              style={{
                left: tooltip.x + 14,
                top: tooltip.y - 72,
                backgroundColor: REGION_COLORS[tooltip.region]?.hover ?? "#333",
                border: `1px solid ${REGION_COLORS[tooltip.region]?.stroke ?? "#555"}`,
                minWidth: "160px",
                padding: "8px 12px",
              }}
            >
              <div className="flex items-center gap-1.5 font-semibold">
                {tooltip.region !== "other" && <span>{REGION_LABELS[tooltip.region]?.flag}</span>}
                <span>{tooltip.name}</span>
              </div>
              {tooltip.region !== "other" && (
                <div className="text-xs opacity-80 mt-1 space-y-0.5">
                  <div>{REGION_LABELS[tooltip.region]?.label}</div>
                  {(() => {
                    const northAmericaMetrics = tooltip.iso3 === "USA" ? usaMetrics : tooltip.iso3 === "CAN" ? canadaMetrics : undefined;
                    const countryCount = northAmericaMetrics?.organizations ?? (countryOrgCounts[tooltip.iso3] ?? 0);
                    const regionCount = mapRegionTotal(tooltip.region);
                    return (
                      <>
                        {northAmericaMetrics ? (
                          <>
                            <div className="font-semibold opacity-100">🩺 {northAmericaMetrics.professionals.toLocaleString()} professionals</div>
                            <div className="font-semibold opacity-100">🏢 {northAmericaMetrics.organizations.toLocaleString()} organizations</div>
                            <div>{tooltip.iso3 === "USA" ? `${northAmericaMetrics.conditionGuides} national condition guides` : `${northAmericaMetrics.conditionTaggedListings} condition-tagged listings`}</div>
                          </>
                        ) : countryCount > 0 ? (
                          <div className="font-semibold opacity-100">🏢 {countryCount} organization{countryCount !== 1 ? "s" : ""} in this country</div>
                        ) : (
                          <div className="opacity-60">No organizations listed yet</div>
                        )}
                        <div className="opacity-60">{regionCount} total in region · click to explore</div>
                        {(tooltip.region === "usa" || tooltip.region === "canada") && (
                          <div className="font-semibold opacity-100 mt-1">↗ Click to see states/provinces</div>
                        )}
                      </>
                    );
                  })()}
                </div>
              )}
            </div>
          )}

          <p className="text-center text-xs text-gray-400 mt-3">
            Hover a country to see organization count · Click USA or Canada to see states/provinces
          </p>
        </>
      )}
    </div>
  );
});

export default WorldMap;

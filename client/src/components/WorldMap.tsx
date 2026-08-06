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
      setZoomedRegion("usa");
      setTooltip(null);
    } else if (region === "canada") {
      setZoomedRegion("canada");
      setTooltip(null);
    } else if (region !== "other") {
      navigate(`/directory?region=${region}`);
    }
  }, [navigate]);

  const REGION_KEYS = [
    "usa", "canada", "uk", "europe", "africa",
    "south-america", "central-america", "caribbean",
    "middle-east", "asia-pacific",
  ] as const;

  return (
    <div className="relative w-full select-none" ref={containerRef}>
      {/* ── NORTH AMERICA ZOOM VIEW ── */}
      {zoomedRegion !== null ? (
        <>
          {/* Header row: back button + title */}
          <div className="flex items-center gap-3 mb-3">
            <button
              onClick={() => { setZoomedRegion(null); setHoveredSubdivision(null); setNaTooltip(null); }}
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all hover:-translate-y-0.5 active:scale-95"
              style={{ backgroundColor: REGION_COLORS[zoomedRegion].fill, borderColor: REGION_COLORS[zoomedRegion].stroke, color: "white" }}
            >
              ← World Map
            </button>
            <span className="text-sm font-semibold" style={{ color: REGION_COLORS[zoomedRegion].fill }}>
              {zoomedRegion === "usa" ? "🇺🇸 United States — Click a state to browse listings" : "🇨🇦 Canada — Click a province to browse listings"}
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
              style={{ display: "block" }}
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
              <div className="text-xs opacity-80 mt-0.5">Click to browse listings</div>
            </div>
          )}
        </>
      ) : (
        <>
          {/* ── WORLD VIEW ── */}
          {/* Legend / quick-nav buttons */}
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
                <span className="opacity-75">({REGION_COUNTS[r] ?? 0})</span>
              </button>
            ))}
          </div>

          {/* Real SVG geographic world map */}
          <div
            className="w-full rounded-2xl overflow-hidden border border-gray-200 shadow-md"
            style={{ background: "linear-gradient(180deg, #c8dff0 0%, #a8c8e8 100%)" }}
          >
            <svg
              viewBox="0 0 960 480"
              className="w-full h-auto"
              style={{ display: "block" }}
              aria-label="Interactive world map showing AbilityHub coverage by region"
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
                { region: "usa",             x: 175, y: 175, label: "USA ↗" },
                { region: "canada",          x: 185, y: 110, label: "Canada ↗" },
                { region: "uk",              x: 452, y: 128, label: "UK" },
                { region: "europe",          x: 510, y: 148, label: "Europe" },
                { region: "africa",          x: 510, y: 295, label: "Africa" },
                { region: "south-america",   x: 250, y: 320, label: "S. America" },
                { region: "central-america", x: 215, y: 205, label: "C. America" },
                { region: "caribbean",       x: 285, y: 195, label: "Caribbean" },
                { region: "middle-east",     x: 600, y: 195, label: "Middle East" },
                { region: "asia-pacific",    x: 770, y: 230, label: "Asia-Pacific" },
              ] as const).map(({ region, x, y, label }) => (
                <g key={`label-${region}`} style={{ pointerEvents: "none" }}>
                  <text x={x} y={y} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="white"
                    style={{ userSelect: "none" }} paintOrder="stroke" stroke="rgba(0,0,0,0.35)" strokeWidth="2.5">
                    {label}
                  </text>
                  <text x={x} y={y + 11} textAnchor="middle" fontSize="8" fontWeight="600"
                    fill="rgba(255,255,255,0.85)" style={{ userSelect: "none" }}
                    paintOrder="stroke" stroke="rgba(0,0,0,0.3)" strokeWidth="2">
                    {REGION_COUNTS[region] ?? 0} listings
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
                    const countryCount = countryOrgCounts[tooltip.iso3] ?? 0;
                    const regionCount = REGION_COUNTS[tooltip.region] ?? 0;
                    return (
                      <>
                        {countryCount > 0 ? (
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

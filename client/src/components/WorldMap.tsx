/* WorldMap — Real interactive geographic world map
 * Uses Natural Earth 110m country outlines (Robinson projection, 960×480)
 * Color-coded by AbilityHub region, hover tooltips, click-to-navigate.
 * Zero external npm dependencies.
 */
import { useState, useCallback, memo } from "react";
import { useLocation } from "wouter";
import { listings, REGION_LABELS } from "@/data/listings";
import { WORLD_COUNTRY_PATHS } from "@/data/worldCountryPaths";

// Pre-compute listing counts per region
const REGION_COUNTS: Record<string, number> = {};
for (const l of listings) {
  REGION_COUNTS[l.region] = (REGION_COUNTS[l.region] ?? 0) + 1;
}

// Region colour palette — fill, hover, stroke
const REGION_COLORS: Record<string, { fill: string; hover: string; stroke: string }> = {
  usa:             { fill: "#1a8a7a", hover: "#136b5e", stroke: "#0f5248" },
  canada:          { fill: "#2196a0", hover: "#196e78", stroke: "#145a62" },
  uk:              { fill: "#5b5ea6", hover: "#3f4280", stroke: "#2e3060" },
  europe:          { fill: "#6a7fc1", hover: "#4d5fa0", stroke: "#3a4d8a" },
  africa:          { fill: "#e07b39", hover: "#b85e22", stroke: "#8f4518" },
  "south-america": { fill: "#4caf7d", hover: "#357a58", stroke: "#275c40" },
  "middle-east":   { fill: "#d4854a", hover: "#a8622e", stroke: "#7e4820" },
  "asia-pacific":  { fill: "#9b59b6", hover: "#7d3f99", stroke: "#5e2e73" },
  other:           { fill: "#d8e4ec", hover: "#c0cfd8", stroke: "#b0bec5" },
};

interface TooltipState {
  region: string;
  name: string;
  x: number;
  y: number;
}

const WorldMap = memo(function WorldMap() {
  const [, navigate] = useLocation();
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

  const handleMouseEnter = useCallback((iso: string, name: string, region: string, e: React.MouseEvent<SVGPathElement>) => {
    setHoveredCountry(iso);
    setTooltip({ region, name, x: e.clientX, y: e.clientY });
  }, []);

  const handleMouseMove = useCallback((iso: string, name: string, region: string, e: React.MouseEvent<SVGPathElement>) => {
    setTooltip({ region, name, x: e.clientX, y: e.clientY });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHoveredCountry(null);
    setTooltip(null);
  }, []);

  const handleClick = useCallback((region: string) => {
    if (region !== "other") {
      navigate(`/directory?region=${region}`);
    }
  }, [navigate]);

  const REGION_KEYS = ["usa", "canada", "uk", "europe", "africa", "south-america", "middle-east", "asia-pacific"] as const;

  return (
    <div className="relative w-full select-none">
      {/* Legend / quick-nav buttons */}
      <div className="flex flex-wrap justify-center gap-2 mb-4">
        {REGION_KEYS.map(r => (
          <button
            key={r}
            onClick={() => navigate(`/directory?region=${r}`)}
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
          {/* Graticule lines (latitude/longitude grid) */}
          <defs>
            <pattern id="graticule" width="96" height="48" patternUnits="userSpaceOnUse">
              <path d="M 96 0 L 0 0 0 48" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="960" height="480" fill="url(#graticule)" />

          {/* Equator line */}
          <line x1="0" y1="240" x2="960" y2="240" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" strokeDasharray="4,4" />

          {/* Country paths */}
          {Object.entries(WORLD_COUNTRY_PATHS).map(([iso, { region, name, paths }]) => {
            const colors = REGION_COLORS[region] ?? REGION_COLORS.other;
            const isHovered = iso === hoveredCountry;
            const isClickable = region !== "other";
            const combinedPath = paths.join(" ");
            return (
              <path
                key={iso}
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
                onMouseEnter={e => handleMouseEnter(iso, name, region, e)}
                onMouseMove={e => handleMouseMove(iso, name, region, e)}
                onMouseLeave={handleMouseLeave}
                onClick={() => handleClick(region)}
                role={isClickable ? "button" : undefined}
                aria-label={isClickable ? `${name} — ${REGION_LABELS[region]?.label ?? region}, ${REGION_COUNTS[region] ?? 0} listings` : name}
              />
            );
          })}

          {/* Region label overlays */}
          {([
            { region: "usa",           x: 175, y: 175, label: "USA" },
            { region: "canada",        x: 185, y: 110, label: "Canada" },
            { region: "uk",            x: 452, y: 128, label: "UK" },
            { region: "europe",        x: 510, y: 148, label: "Europe" },
            { region: "africa",        x: 510, y: 295, label: "Africa" },
            { region: "south-america", x: 250, y: 320, label: "S. America" },
            { region: "middle-east",   x: 600, y: 195, label: "Middle East" },
            { region: "asia-pacific",  x: 770, y: 230, label: "Asia-Pacific" },
          ] as const).map(({ region, x, y, label }) => (
            <g key={`label-${region}`} style={{ pointerEvents: "none" }}>
              <text
                x={x}
                y={y}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill="white"
                style={{ userSelect: "none", textShadow: "0 1px 3px rgba(0,0,0,0.6)" }}
                paintOrder="stroke"
                stroke="rgba(0,0,0,0.35)"
                strokeWidth="2.5"
              >
                {label}
              </text>
              <text
                x={x}
                y={y + 11}
                textAnchor="middle"
                fontSize="8"
                fontWeight="600"
                fill="rgba(255,255,255,0.85)"
                style={{ userSelect: "none" }}
                paintOrder="stroke"
                stroke="rgba(0,0,0,0.3)"
                strokeWidth="2"
              >
                {REGION_COUNTS[region] ?? 0} listings
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Floating tooltip */}
      {tooltip && (
        <div
          className="fixed z-50 pointer-events-none px-3 py-2 rounded-xl shadow-xl text-sm font-semibold text-white"
          style={{
            left: tooltip.x + 14,
            top: tooltip.y - 52,
            backgroundColor: REGION_COLORS[tooltip.region]?.hover ?? "#333",
            border: `1px solid ${REGION_COLORS[tooltip.region]?.stroke ?? "#555"}`,
          }}
        >
          <div className="flex items-center gap-1.5">
            {tooltip.region !== "other" && (
              <span>{REGION_LABELS[tooltip.region]?.flag}</span>
            )}
            <span>{tooltip.name}</span>
          </div>
          {tooltip.region !== "other" && (
            <div className="text-xs opacity-80 mt-0.5">
              {REGION_LABELS[tooltip.region]?.label} · {REGION_COUNTS[tooltip.region] ?? 0} listings
              <span className="ml-1 opacity-60">— click to explore</span>
            </div>
          )}
        </div>
      )}

      <p className="text-center text-xs text-gray-400 mt-3">
        Hover a country to see its region · Click to browse listings
      </p>
    </div>
  );
});

export default WorldMap;

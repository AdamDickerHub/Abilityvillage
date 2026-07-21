/* WorldMap — Pure inline SVG world map (no external npm packages)
 * Shows 8 region colour zones, hover tooltips, listing counts, and click-to-navigate.
 * Uses a simplified Robinson-projection SVG path set embedded directly.
 */
import { useState, useCallback, memo } from "react";
import { useLocation } from "wouter";
import { listings, REGION_LABELS } from "@/data/listings";

// Pre-compute listing counts per region
const REGION_COUNTS: Record<string, number> = {};
for (const l of listings) {
  REGION_COUNTS[l.region] = (REGION_COUNTS[l.region] ?? 0) + 1;
}

// Region colour palette
const REGION_COLORS: Record<string, { fill: string; hover: string; label: string }> = {
  "usa":           { fill: "#1a8a7a", hover: "#136b5e", label: "United States" },
  "canada":        { fill: "#2196a0", hover: "#196e78", label: "Canada" },
  "uk":            { fill: "#5b5ea6", hover: "#3f4280", label: "United Kingdom" },
  "europe":        { fill: "#6a7fc1", hover: "#4d5fa0", label: "Europe" },
  "africa":        { fill: "#e07b39", hover: "#b85e22", label: "Africa" },
  "south-america": { fill: "#4caf7d", hover: "#357a58", label: "South America" },
  "middle-east":   { fill: "#d4854a", hover: "#a8622e", label: "Middle East" },
  "asia-pacific":  { fill: "#9b59b6", hover: "#7d3f99", label: "Asia-Pacific" },
  "default":       { fill: "#e8edf2", hover: "#d0d8e4", label: "" },
};

// Simplified SVG paths for each region (Natural Earth simplified, viewBox 0 0 1000 500)
// Each entry is an array of <path d="..."> strings for that region
const REGION_PATHS: Record<string, string[]> = {
  "usa": [
    // Continental USA
    "M 155 155 L 195 148 L 235 145 L 270 148 L 295 158 L 305 172 L 300 185 L 285 195 L 265 200 L 240 205 L 215 205 L 190 200 L 168 190 L 155 175 Z",
    // Alaska
    "M 80 120 L 110 115 L 130 122 L 135 135 L 120 145 L 95 142 L 78 132 Z",
    // Hawaii
    "M 175 215 L 188 212 L 192 218 L 185 224 L 175 222 Z",
  ],
  "canada": [
    "M 120 80 L 175 68 L 235 65 L 280 72 L 295 88 L 290 108 L 270 118 L 240 122 L 205 120 L 175 118 L 150 112 L 128 100 Z",
  ],
  "uk": [
    "M 455 100 L 462 95 L 468 98 L 470 108 L 465 115 L 458 118 L 452 112 L 450 104 Z",
    "M 462 118 L 468 115 L 472 120 L 470 128 L 464 130 L 460 125 Z",
  ],
  "europe": [
    // Western + Central Europe
    "M 468 100 L 520 88 L 565 90 L 590 100 L 598 118 L 590 135 L 570 148 L 545 155 L 515 155 L 490 148 L 472 135 L 465 118 Z",
    // Scandinavia
    "M 490 60 L 520 52 L 545 58 L 555 75 L 545 88 L 520 88 L 495 82 Z",
    // Eastern Europe / Balkans
    "M 545 115 L 580 108 L 610 112 L 618 128 L 608 142 L 585 148 L 560 145 L 545 132 Z",
  ],
  "africa": [
    "M 490 200 L 540 190 L 580 195 L 610 210 L 625 240 L 620 275 L 605 310 L 580 335 L 550 348 L 520 348 L 495 335 L 475 305 L 465 270 L 468 238 L 478 215 Z",
  ],
  "south-america": [
    "M 245 220 L 285 215 L 315 225 L 330 248 L 325 280 L 310 315 L 285 345 L 258 358 L 235 352 L 218 330 L 215 300 L 222 268 L 232 242 Z",
  ],
  "middle-east": [
    "M 590 155 L 640 148 L 668 158 L 675 178 L 665 198 L 640 208 L 612 205 L 592 190 L 585 172 Z",
  ],
  "asia-pacific": [
    // Central/South Asia
    "M 645 115 L 710 105 L 755 112 L 775 130 L 768 152 L 745 165 L 715 168 L 685 162 L 660 148 L 648 132 Z",
    // East Asia
    "M 760 105 L 820 98 L 855 108 L 862 128 L 848 148 L 820 158 L 788 155 L 765 142 L 758 122 Z",
    // Southeast Asia
    "M 755 168 L 800 162 L 825 172 L 828 192 L 812 205 L 785 208 L 762 198 L 752 182 Z",
    // Australia
    "M 790 295 L 845 285 L 882 298 L 892 325 L 882 355 L 855 372 L 820 370 L 792 352 L 780 322 L 782 305 Z",
    // New Zealand
    "M 900 348 L 912 342 L 918 352 L 912 365 L 902 368 L 896 358 Z",
    // Japan
    "M 858 118 L 870 112 L 878 120 L 875 132 L 865 135 L 856 128 Z",
  ],
};

interface TooltipState {
  region: string;
  x: number;
  y: number;
}

const WorldMap = memo(function WorldMap() {
  const [, navigate] = useLocation();
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  const handleMouseEnter = useCallback((region: string, e: React.MouseEvent) => {
    setHoveredRegion(region);
    setTooltip({ region, x: e.clientX, y: e.clientY });
  }, []);

  const handleMouseMove = useCallback((region: string, e: React.MouseEvent) => {
    setTooltip({ region, x: e.clientX, y: e.clientY });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHoveredRegion(null);
    setTooltip(null);
  }, []);

  const handleClick = useCallback((region: string) => {
    navigate(`/directory?region=${region}`);
  }, [navigate]);

  return (
    <div className="relative w-full select-none">
      {/* Legend / quick-nav buttons */}
      <div className="flex flex-wrap justify-center gap-2 mb-5">
        {(["usa", "canada", "uk", "europe", "africa", "south-america", "middle-east", "asia-pacific"] as const).map(r => (
          <button
            key={r}
            onClick={() => navigate(`/directory?region=${r}`)}
            className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border transition-all duration-150 hover:-translate-y-0.5 hover:shadow-sm"
            style={{
              backgroundColor: REGION_COLORS[r].fill,
              borderColor: REGION_COLORS[r].hover,
              color: "white",
            }}
          >
            <span>{REGION_LABELS[r]?.flag}</span>
            <span>{REGION_LABELS[r]?.label}</span>
            <span className="opacity-80">({REGION_COUNTS[r] ?? 0})</span>
          </button>
        ))}
      </div>

      {/* SVG Map */}
      <div
        className="w-full rounded-2xl overflow-hidden border border-gray-100 shadow-sm"
        style={{ background: "oklch(0.96 0.01 220)" }}
      >
        <svg
          viewBox="0 0 1000 500"
          className="w-full h-auto"
          style={{ display: "block" }}
          aria-label="Interactive world map showing AbilityHub coverage regions"
        >
          {/* Ocean background */}
          <rect width="1000" height="500" fill="#dde8f0" rx="12" />

          {/* Render each region */}
          {(Object.entries(REGION_PATHS) as [string, string[]][]).map(([region, paths]) => {
            const colors = REGION_COLORS[region] ?? REGION_COLORS["default"];
            const isHovered = region === hoveredRegion;
            return paths.map((d, i) => (
              <path
                key={`${region}-${i}`}
                d={d}
                fill={isHovered ? colors.hover : colors.fill}
                stroke="white"
                strokeWidth="1.2"
                strokeLinejoin="round"
                style={{
                  cursor: "pointer",
                  transition: "fill 0.15s ease",
                  filter: isHovered ? "drop-shadow(0 2px 4px rgba(0,0,0,0.25))" : "none",
                }}
                onMouseEnter={e => handleMouseEnter(region, e)}
                onMouseMove={e => handleMouseMove(region, e)}
                onMouseLeave={handleMouseLeave}
                onClick={() => handleClick(region)}
                role="button"
                aria-label={`${REGION_LABELS[region]?.label ?? region} — ${REGION_COUNTS[region] ?? 0} listings`}
              />
            ));
          })}

          {/* Region labels */}
          {[
            { region: "usa",           x: 225, y: 180 },
            { region: "canada",        x: 210, y: 100 },
            { region: "uk",            x: 461, y: 112 },
            { region: "europe",        x: 530, y: 125 },
            { region: "africa",        x: 545, y: 275 },
            { region: "south-america", x: 270, y: 295 },
            { region: "middle-east",   x: 630, y: 182 },
            { region: "asia-pacific",  x: 800, y: 230 },
          ].map(({ region, x, y }) => (
            <text
              key={`label-${region}`}
              x={x}
              y={y}
              textAnchor="middle"
              fontSize="9"
              fontWeight="600"
              fill="white"
              style={{ pointerEvents: "none", userSelect: "none", textShadow: "0 1px 2px rgba(0,0,0,0.5)" }}
            >
              {REGION_LABELS[region]?.flag} {REGION_COUNTS[region] ?? 0}
            </text>
          ))}
        </svg>
      </div>

      {/* Floating tooltip */}
      {tooltip && (
        <div
          className="fixed z-50 pointer-events-none px-3 py-2 rounded-xl shadow-lg text-sm font-semibold text-white"
          style={{
            left: tooltip.x + 14,
            top: tooltip.y - 44,
            backgroundColor: REGION_COLORS[tooltip.region]?.hover ?? "#333",
          }}
        >
          <div className="flex items-center gap-1.5">
            <span>{REGION_LABELS[tooltip.region]?.flag}</span>
            <span>{REGION_LABELS[tooltip.region]?.label}</span>
          </div>
          <div className="text-xs opacity-80 mt-0.5">
            {REGION_COUNTS[tooltip.region] ?? 0} listings — click to explore
          </div>
        </div>
      )}

      <p className="text-center text-xs text-gray-400 mt-3">
        Click any region to browse listings
      </p>
    </div>
  );
});

export default WorldMap;

/* NorthAmericaMap — Interactive SVG map of US states + Canadian provinces/territories
 * Uses real geographic paths generated from Natural Earth / US Atlas data.
 * ViewBox: 0 0 860 560
 * Features:
 *   - Abbreviated text labels (TX, CA, ON…) centered inside each shape
 *   - Desktop: hover tooltip + click navigates
 *   - Mobile: first tap shows tooltip, second tap navigates (tap-to-confirm)
 */
import { useState, useCallback, memo, useRef } from "react";
import { useLocation } from "wouter";
import { STATE_PATHS, PROVINCE_PATHS } from "./northAmericaPaths";
import { STATE_CENTROIDS, PROVINCE_CENTROIDS } from "./northAmericaCentroids";

// ---------------------------------------------------------------------------
// Region metadata
// ---------------------------------------------------------------------------
export const US_STATES: Record<string, string> = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California",
  CO: "Colorado", CT: "Connecticut", DE: "Delaware", FL: "Florida", GA: "Georgia",
  HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa",
  KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland",
  MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi",
  MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire",
  NJ: "New Jersey", NM: "New Mexico", NY: "New York", NC: "North Carolina",
  ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania",
  RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota", TN: "Tennessee",
  TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia", WA: "Washington",
  WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming", DC: "D.C.",
};

export const CA_PROVINCES: Record<string, string> = {
  AB: "Alberta", BC: "British Columbia", MB: "Manitoba", NB: "New Brunswick",
  NL: "Newfoundland and Labrador", NS: "Nova Scotia", NT: "Northwest Territories",
  NU: "Nunavut", ON: "Ontario", PE: "Prince Edward Island", QC: "Quebec",
  SK: "Saskatchewan", YT: "Yukon",
};

// States/provinces too small to show a label (avoid clutter)
const SKIP_LABEL = new Set(["CT", "DE", "DC", "RI", "NJ", "MD", "MA", "NH", "VT", "PE", "NS", "NB"]);

// ---------------------------------------------------------------------------
// Tooltip state
// ---------------------------------------------------------------------------
interface TooltipState {
  id: string;
  name: string;
  type: "state" | "province";
  x: number;
  y: number;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
interface NorthAmericaMapProps {
  /** Optional per-state/province listing counts. Keys are 2-letter abbreviations (e.g. "TX", "ON"). */
  counts?: Record<string, number>;
}

const NorthAmericaMap = memo(function NorthAmericaMap({ counts = {} }: NorthAmericaMapProps) {
  const [, navigate] = useLocation();
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  // Mobile tap-to-confirm: first tap sets pendingTap, second tap navigates
  const [pendingTap, setPendingTap] = useState<{ id: string; type: "state" | "province" } | null>(null);
  const tapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Desktop mouse handlers ──────────────────────────────────────────────
  const handleEnter = useCallback(
    (id: string, name: string, type: "state" | "province", e: React.MouseEvent) => {
      setHovered(id);
      setTooltip({ id, name, type, x: e.clientX, y: e.clientY });
    },
    []
  );
  const handleMove = useCallback(
    (_id: string, _name: string, _type: "state" | "province", e: React.MouseEvent) => {
      setTooltip((prev) => prev ? { ...prev, x: e.clientX, y: e.clientY } : null);
    },
    []
  );
  const handleLeave = useCallback(() => {
    setHovered(null);
    setTooltip(null);
  }, []);
  const handleClick = useCallback(
    (id: string, type: "state" | "province") => {
      if (type === "state") {
        navigate(`/directory?region=usa&state=${id.toLowerCase()}`);
      } else {
        navigate(`/directory?region=canada&province=${id.toLowerCase()}`);
      }
    },
    [navigate]
  );

  // ── Mobile touch handler (tap-to-confirm) ───────────────────────────────
  const handleTouchEnd = useCallback(
    (id: string, name: string, type: "state" | "province", e: React.TouchEvent) => {
      e.preventDefault(); // prevent ghost click
      const touch = e.changedTouches[0];

      if (pendingTap?.id === id) {
        // Second tap on same region → navigate
        if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
        setPendingTap(null);
        setTooltip(null);
        setHovered(null);
        handleClick(id, type);
      } else {
        // First tap → show tooltip
        if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
        setPendingTap({ id, type });
        setHovered(id);
        setTooltip({ id, name, type, x: touch.clientX, y: touch.clientY });
        // Auto-dismiss after 3 s if no second tap
        tapTimerRef.current = setTimeout(() => {
          setPendingTap(null);
          setTooltip(null);
          setHovered(null);
        }, 3000);
      }
    },
    [pendingTap, handleClick]
  );

  const usFill  = "oklch(0.48 0.12 192)";
  const usHover = "oklch(0.38 0.12 192)";
  const caFill  = "oklch(0.55 0.12 220)";
  const caHover = "oklch(0.42 0.12 220)";
  const stroke  = "#ffffff";

  // Tooltip message for pending tap
  const tapTooltipSuffix = pendingTap
    ? " — tap again to browse"
    : " — click to browse directory";

  return (
    <div className="relative w-full select-none">
      <svg
        viewBox="0 0 860 560"
        className="w-full h-auto rounded-2xl"
        style={{ background: "oklch(0.93 0.03 220)" }}
        aria-label="Interactive map of US states and Canadian provinces"
        role="img"
      >
        {/* Ocean / background */}
        <rect x="0" y="0" width="860" height="560" fill="oklch(0.90 0.04 220)" rx="16" />

        {/* Canadian provinces — paths */}
        {Object.entries(PROVINCE_PATHS).map(([id, d]) => {
          const name = CA_PROVINCES[id];
          if (!name || !d) return null;
          const isHov = hovered === id;
          return (
            <path
              key={`p-${id}`}
              d={d}
              fill={isHov ? caHover : caFill}
              stroke={stroke}
              strokeWidth="0.8"
              strokeLinejoin="round"
              style={{ cursor: "pointer", transition: "fill 0.15s ease" }}
              onMouseEnter={(e) => handleEnter(id, name, "province", e)}
              onMouseMove={(e) => handleMove(id, name, "province", e)}
              onMouseLeave={handleLeave}
              onClick={() => handleClick(id, "province")}
              onTouchEnd={(e) => handleTouchEnd(id, name, "province", e)}
              aria-label={`${name} — click to browse directory`}
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && handleClick(id, "province")}
              role="button"
            />
          );
        })}

        {/* US states — paths */}
        {Object.entries(STATE_PATHS).map(([id, d]) => {
          const name = US_STATES[id];
          if (!name || !d) return null;
          const isHov = hovered === id;
          return (
            <path
              key={`s-${id}`}
              d={d}
              fill={isHov ? usHover : usFill}
              stroke={stroke}
              strokeWidth="0.8"
              strokeLinejoin="round"
              style={{ cursor: "pointer", transition: "fill 0.15s ease" }}
              onMouseEnter={(e) => handleEnter(id, name, "state", e)}
              onMouseMove={(e) => handleMove(id, name, "state", e)}
              onMouseLeave={handleLeave}
              onClick={() => handleClick(id, "state")}
              onTouchEnd={(e) => handleTouchEnd(id, name, "state", e)}
              aria-label={`${name} — click to browse directory`}
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && handleClick(id, "state")}
              role="button"
            />
          );
        })}

        {/* Canadian province labels + count badges */}
        {Object.entries(PROVINCE_CENTROIDS).map(([id, [cx, cy]]) => {
          if (SKIP_LABEL.has(id)) return null;
          const count = counts[id];
          return (
            <g key={`pl-${id}`} style={{ pointerEvents: "none" }}>
              <text
                x={cx}
                y={count ? cy - 3 : cy}
                fontSize="7"
                fontWeight="600"
                fill="rgba(255,255,255,0.85)"
                textAnchor="middle"
                dominantBaseline="middle"
                style={{ letterSpacing: "0.02em" }}
              >
                {id}
              </text>
              {count && count > 0 && (
                <text
                  x={cx}
                  y={cy + 5}
                  fontSize="5.5"
                  fontWeight="500"
                  fill="rgba(255,255,255,0.65)"
                  textAnchor="middle"
                  dominantBaseline="middle"
                >
                  {count >= 1000 ? `${(count / 1000).toFixed(1)}k` : count}
                </text>
              )}
            </g>
          );
        })}

        {/* US state labels + count badges */}
        {Object.entries(STATE_CENTROIDS).map(([id, [cx, cy]]) => {
          if (SKIP_LABEL.has(id)) return null;
          const count = counts[id];
          return (
            <g key={`sl-${id}`} style={{ pointerEvents: "none" }}>
              <text
                x={cx}
                y={count ? cy - 3 : cy}
                fontSize="7"
                fontWeight="600"
                fill="rgba(255,255,255,0.85)"
                textAnchor="middle"
                dominantBaseline="middle"
                style={{ letterSpacing: "0.02em" }}
              >
                {id}
              </text>
              {count && count > 0 && (
                <text
                  x={cx}
                  y={cy + 5}
                  fontSize="5.5"
                  fontWeight="500"
                  fill="rgba(255,255,255,0.65)"
                  textAnchor="middle"
                  dominantBaseline="middle"
                >
                  {count >= 1000 ? `${(count / 1000).toFixed(1)}k` : count}
                </text>
              )}
            </g>
          );
        })}

        {/* Legend */}
        <g transform="translate(680, 490)">
          <rect x="0" y="0" width="160" height="52" rx="8" fill="rgba(255,255,255,0.88)" />
          <rect x="10" y="10" width="14" height="14" rx="3" fill={usFill} />
          <text x="30" y="20" fontSize="10" fill="#333" dominantBaseline="middle">United States</text>
          <rect x="10" y="30" width="14" height="14" rx="3" fill={caFill} />
          <text x="30" y="40" fontSize="10" fill="#333" dominantBaseline="middle">Canada</text>
        </g>

        {/* Instruction hint */}
        <text
          x="430" y="550" fontSize="9" fill="rgba(0,0,0,0.4)"
          textAnchor="middle" dominantBaseline="middle"
          style={{ pointerEvents: "none" }}
        >
          Hover to identify · Click to browse directory · Mobile: tap twice to navigate
        </text>
      </svg>

      {/* Tooltip (desktop hover + mobile first-tap) */}
      {tooltip && (
        <div
          className="fixed z-50 pointer-events-none px-3 py-2 rounded-lg text-white text-sm font-semibold shadow-xl"
          style={{
            left: tooltip.x + 14,
            top: tooltip.y - 42,
            backgroundColor: tooltip.type === "state"
              ? "oklch(0.30 0.12 192)"
              : "oklch(0.30 0.12 220)",
            transform: "translateZ(0)",
            maxWidth: 240,
          }}
        >
          {tooltip.name}
          <div className="text-xs font-normal opacity-80 mt-0.5">
            {pendingTap?.id === tooltip.id
              ? `Tap again to browse ${tooltip.type === "state" ? "US" : "Canadian"} directory`
              : `Click to browse ${tooltip.type === "state" ? "US" : "Canadian"} directory`}
          </div>
        </div>
      )}
    </div>
  );
});

export default NorthAmericaMap;

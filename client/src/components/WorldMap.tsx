/* WorldMap — Interactive SVG world map for the Home page
 * Shows 8 region color zones, hover tooltips, listing counts, and click-to-navigate
 * Uses react-simple-maps + topojson world atlas
 */
import { useState, useCallback, memo } from "react";
import { ComposableMap, Geographies, Geography, ZoomableGroup, type GeographiesChildrenArguments } from "react-simple-maps";
import { useLocation } from "wouter";
import { listings, REGION_LABELS } from "@/data/listings";

// World atlas topojson — use the CDN version
const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// ISO numeric country code → region mapping
// Covers the countries we have listings for
const COUNTRY_TO_REGION: Record<string, string> = {
  // USA
  "840": "usa",
  // Canada
  "124": "canada",
  // UK
  "826": "uk",
  // Europe
  "40": "europe",   // Austria
  "56": "europe",   // Belgium
  "100": "europe",  // Bulgaria
  "191": "europe",  // Croatia
  "196": "europe",  // Cyprus
  "203": "europe",  // Czech Republic
  "208": "europe",  // Denmark
  "233": "europe",  // Estonia
  "246": "europe",  // Finland
  "250": "europe",  // France
  "276": "europe",  // Germany
  "300": "europe",  // Greece
  "348": "europe",  // Hungary
  "372": "europe",  // Ireland
  "380": "europe",  // Italy
  "428": "europe",  // Latvia
  "440": "europe",  // Lithuania
  "442": "europe",  // Luxembourg
  "470": "europe",  // Malta
  "528": "europe",  // Netherlands
  "616": "europe",  // Poland
  "620": "europe",  // Portugal
  "642": "europe",  // Romania
  "703": "europe",  // Slovakia
  "705": "europe",  // Slovenia
  "724": "europe",  // Spain
  "752": "europe",  // Sweden
  "756": "europe",  // Switzerland
  "804": "europe",  // Ukraine
  "578": "europe",  // Norway
  "688": "europe",  // Serbia
  // Africa
  "12": "africa",   // Algeria
  "24": "africa",   // Angola
  "204": "africa",  // Benin
  "72": "africa",   // Botswana
  "854": "africa",  // Burkina Faso
  "108": "africa",  // Burundi
  "120": "africa",  // Cameroon
  "132": "africa",  // Cape Verde
  "140": "africa",  // Central African Republic
  "148": "africa",  // Chad
  "174": "africa",  // Comoros
  "178": "africa",  // Congo
  "180": "africa",  // DR Congo
  "262": "africa",  // Djibouti
  "818": "africa",  // Egypt
  "226": "africa",  // Equatorial Guinea
  "232": "africa",  // Eritrea
  "231": "africa",  // Ethiopia
  "266": "africa",  // Gabon
  "288": "africa",  // Ghana
  "324": "africa",  // Guinea
  "404": "africa",  // Kenya
  "426": "africa",  // Lesotho
  "430": "africa",  // Liberia
  "434": "africa",  // Libya
  "450": "africa",  // Madagascar
  "454": "africa",  // Malawi
  "466": "africa",  // Mali
  "478": "africa",  // Mauritania
  "480": "africa",  // Mauritius
  "504": "africa",  // Morocco
  "508": "africa",  // Mozambique
  "516": "africa",  // Namibia
  "562": "africa",  // Niger
  "566": "africa",  // Nigeria
  "646": "africa",  // Rwanda
  "686": "africa",  // Senegal
  "694": "africa",  // Sierra Leone
  "706": "africa",  // Somalia
  "710": "africa",  // South Africa
  "728": "africa",  // South Sudan
  "729": "africa",  // Sudan
  "748": "africa",  // Swaziland
  "834": "africa",  // Tanzania
  "768": "africa",  // Togo
  "788": "africa",  // Tunisia
  "800": "africa",  // Uganda
  "894": "africa",  // Zambia
  "716": "africa",  // Zimbabwe
  // South America
  "32": "south-america",   // Argentina
  "68": "south-america",   // Bolivia
  "76": "south-america",   // Brazil
  "152": "south-america",  // Chile
  "170": "south-america",  // Colombia
  "218": "south-america",  // Ecuador
  "328": "south-america",  // Guyana
  "600": "south-america",  // Paraguay
  "604": "south-america",  // Peru
  "740": "south-america",  // Suriname
  "858": "south-america",  // Uruguay
  "862": "south-america",  // Venezuela
  // Middle East
  "48": "middle-east",    // Bahrain
  "368": "middle-east",   // Iraq
  "376": "middle-east",   // Israel
  "400": "middle-east",   // Jordan
  "414": "middle-east",   // Kuwait
  "422": "middle-east",   // Lebanon
  "512": "middle-east",   // Oman
  "275": "middle-east",   // Palestine
  "634": "middle-east",   // Qatar
  "682": "middle-east",   // Saudi Arabia
  "760": "middle-east",   // Syria
  "792": "middle-east",   // Turkey
  "784": "middle-east",   // UAE
  "887": "middle-east",   // Yemen
  "364": "middle-east",   // Iran
  // Asia-Pacific
  "36": "asia-pacific",   // Australia
  "50": "asia-pacific",   // Bangladesh
  "64": "asia-pacific",   // Bhutan
  "96": "asia-pacific",   // Brunei
  "116": "asia-pacific",  // Cambodia
  "156": "asia-pacific",  // China
  "242": "asia-pacific",  // Fiji
  "356": "asia-pacific",  // India
  "360": "asia-pacific",  // Indonesia
  "392": "asia-pacific",  // Japan
  "398": "asia-pacific",  // Kazakhstan
  "410": "asia-pacific",  // South Korea
  "418": "asia-pacific",  // Laos
  "458": "asia-pacific",  // Malaysia
  "462": "asia-pacific",  // Maldives
  "496": "asia-pacific",  // Mongolia
  "104": "asia-pacific",  // Myanmar
  "524": "asia-pacific",  // Nepal
  "554": "asia-pacific",  // New Zealand
  "586": "asia-pacific",  // Pakistan
  "598": "asia-pacific",  // Papua New Guinea
  "608": "asia-pacific",  // Philippines
  "702": "asia-pacific",  // Singapore
  "144": "asia-pacific",  // Sri Lanka
  "158": "asia-pacific",  // Taiwan
  "764": "asia-pacific",  // Thailand
  "626": "asia-pacific",  // Timor-Leste
  "776": "asia-pacific",  // Tonga
  "704": "asia-pacific",  // Vietnam
};

// Region color palette (teal/orange brand + distinct region hues)
const REGION_COLORS: Record<string, { fill: string; hover: string; stroke: string }> = {
  "usa":           { fill: "oklch(0.55 0.14 192)", hover: "oklch(0.45 0.16 192)", stroke: "oklch(0.40 0.12 192)" },
  "canada":        { fill: "oklch(0.60 0.14 180)", hover: "oklch(0.50 0.16 180)", stroke: "oklch(0.44 0.12 180)" },
  "uk":            { fill: "oklch(0.50 0.14 270)", hover: "oklch(0.42 0.16 270)", stroke: "oklch(0.38 0.12 270)" },
  "europe":        { fill: "oklch(0.58 0.12 260)", hover: "oklch(0.48 0.14 260)", stroke: "oklch(0.42 0.10 260)" },
  "africa":        { fill: "oklch(0.65 0.15 55)",  hover: "oklch(0.55 0.17 55)",  stroke: "oklch(0.50 0.13 55)"  },
  "south-america": { fill: "oklch(0.62 0.15 140)", hover: "oklch(0.52 0.17 140)", stroke: "oklch(0.46 0.13 140)" },
  "middle-east":   { fill: "oklch(0.68 0.14 30)",  hover: "oklch(0.58 0.16 30)",  stroke: "oklch(0.52 0.12 30)"  },
  "asia-pacific":  { fill: "oklch(0.60 0.14 320)", hover: "oklch(0.50 0.16 320)", stroke: "oklch(0.44 0.12 320)" },
  "default":       { fill: "oklch(0.92 0.01 220)", hover: "oklch(0.88 0.02 220)", stroke: "oklch(0.80 0.01 220)" },
};

// Pre-compute listing counts per region
const REGION_COUNTS: Record<string, number> = {};
for (const l of listings) {
  REGION_COUNTS[l.region] = (REGION_COUNTS[l.region] ?? 0) + 1;
}

interface TooltipData {
  region: string;
  x: number;
  y: number;
}

const WorldMap = memo(function WorldMap() {
  const [, navigate] = useLocation();
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  const handleMouseEnter = useCallback((geo: { id: string }, evt: React.MouseEvent) => {
    const numericId = geo.id as string;
    const region = COUNTRY_TO_REGION[numericId] ?? null;
    if (region) {
      setHoveredRegion(region);
      setTooltip({ region, x: evt.clientX, y: evt.clientY });
    } else {
      setHoveredRegion(null);
      setTooltip(null);
    }
  }, []);

  const handleMouseMove = useCallback((geo: { id: string }, evt: React.MouseEvent) => {
    const numericId = geo.id as string;
    const region = COUNTRY_TO_REGION[numericId] ?? null;
    if (region) {
      setTooltip({ region, x: evt.clientX, y: evt.clientY });
    }
  }, []);

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleMouseLeave = useCallback(() => {
    setHoveredRegion(null);
    setTooltip(null);
  }, []);

  const handleClick = useCallback((geo: { id: string }) => {
    const numericId = geo.id as string;
    const region = COUNTRY_TO_REGION[numericId] ?? null;
    if (region) {
      navigate(`/directory?region=${region}`);
    }
  }, [navigate]);

  return (
    <div className="relative w-full select-none">
      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-3 mb-4">
        {(["usa", "canada", "uk", "europe", "africa", "south-america", "middle-east", "asia-pacific"] as const).map(r => (
          <button
            key={r}
            onClick={() => navigate(`/directory?region=${r}`)}
            className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border transition-all hover:-translate-y-0.5 hover:shadow-sm"
            style={{
              backgroundColor: REGION_COLORS[r].fill,
              borderColor: REGION_COLORS[r].stroke,
              color: "white",
            }}
          >
            <span>{REGION_LABELS[r]?.flag}</span>
            <span>{REGION_LABELS[r]?.label}</span>
            <span className="opacity-80">({REGION_COUNTS[r] ?? 0})</span>
          </button>
        ))}
      </div>

      {/* Map */}
      <div
        className="w-full rounded-2xl overflow-hidden border border-gray-100 shadow-sm"
        style={{ background: "oklch(0.96 0.01 220)" }}
      >
        <ComposableMap
          projectionConfig={{ scale: 147, center: [10, 10] }}
          width={800}
          height={400}
          style={{ width: "100%", height: "auto" }}
        >
          <ZoomableGroup zoom={1} minZoom={0.8} maxZoom={4}>
            <Geographies geography={GEO_URL}>
              {({ geographies }: GeographiesChildrenArguments) =>
                geographies.map((geo: { rsmKey: string; id: string }) => {
                  const numericId = geo.id as string;
                  const region = COUNTRY_TO_REGION[numericId] ?? null;
                  const colors = region ? REGION_COLORS[region] : REGION_COLORS["default"];
                  const isHovered = region && region === hoveredRegion;
                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      onMouseEnter={(e: React.MouseEvent) => handleMouseEnter(geo, e)}
                      onMouseMove={(e: React.MouseEvent) => handleMouseMove(geo, e)}
                      onMouseLeave={handleMouseLeave}
                      onClick={() => handleClick(geo)}
                      style={{
                        default: {
                          fill: colors.fill,
                          stroke: colors.stroke,
                          strokeWidth: 0.4,
                          outline: "none",
                          cursor: region ? "pointer" : "default",
                          transition: "fill 0.15s ease",
                        },
                        hover: {
                          fill: region ? colors.hover : colors.fill,
                          stroke: colors.stroke,
                          strokeWidth: 0.6,
                          outline: "none",
                          cursor: region ? "pointer" : "default",
                        },
                        pressed: {
                          fill: region ? colors.hover : colors.fill,
                          stroke: colors.stroke,
                          strokeWidth: 0.6,
                          outline: "none",
                        },
                      }}
                    />
                  );
                })
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="fixed z-50 pointer-events-none px-3 py-2 rounded-xl shadow-lg text-sm font-semibold text-white"
          style={{
            left: tooltip.x + 12,
            top: tooltip.y - 40,
            backgroundColor: REGION_COLORS[tooltip.region]?.fill ?? "oklch(0.3 0.05 220)",
            transform: "translateY(-50%)",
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
        Click any highlighted country to browse listings in that region
      </p>
    </div>
  );
});

export default WorldMap;

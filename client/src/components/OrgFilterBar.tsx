/**
 * OrgFilterBar — search + country/tag filter for Organizations sections.
 * Used on all Community pages to filter org cards by name/keyword and country.
 */
import { useState, useMemo } from "react";
import { Search, X, ExternalLink } from "lucide-react";

export interface OrgItem {
  name: string;
  region: string;   // e.g. "🇺🇸 USA"
  desc: string;
  url: string;
  tags: string[];
}

interface OrgFilterBarProps {
  orgs: OrgItem[];
  accentColor?: string;
}

// Extract the country label from a region string like "🇺🇸 USA" → "USA"
function regionLabel(region: string): string {
  // Strip flag emoji (two regional indicator letters) and leading/trailing whitespace
  return region.replace(/[\uD83C][\uDDE0-\uDDFF]/g, "").trim();
}

export default function OrgFilterBar({ orgs, accentColor = "oklch(0.48 0.12 192)" }: OrgFilterBarProps) {
  const [query, setQuery] = useState("");
  const [activeCountry, setActiveCountry] = useState<string>("All");
  const [activeTag, setActiveTag] = useState<string>("All");

  // Derive unique country options
  const countries = useMemo(() => {
    const seen = new Set<string>();
    orgs.forEach((o) => {
      // Some regions list multiple countries — split on "/" and "·"
      o.region.split(/[/·]/).forEach((part) => {
        const label = regionLabel(part);
        if (label) seen.add(label);
      });
    });
    return ["All", ...Array.from(seen).sort()];
  }, [orgs]);

  // Derive unique support-type tags
  const supportTypes = useMemo(() => {
    const seen = new Set<string>();
    orgs.forEach((o) => o.tags.forEach((t) => seen.add(t)));
    return ["All", ...Array.from(seen).sort()];
  }, [orgs]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return orgs.filter((o) => {
      const matchesQuery =
        !q ||
        o.name.toLowerCase().includes(q) ||
        o.desc.toLowerCase().includes(q) ||
        o.tags.some((t) => t.toLowerCase().includes(q));

      const matchesCountry =
        activeCountry === "All" ||
        o.region.toLowerCase().includes(activeCountry.toLowerCase());

      const matchesTag =
        activeTag === "All" ||
        o.tags.some((t) => t.toLowerCase() === activeTag.toLowerCase());

      return matchesQuery && matchesCountry && matchesTag;
    });
  }, [orgs, query, activeCountry, activeTag]);

  return (
    <div>
      {/* Search + filter row */}
      <div className="flex flex-col gap-3 mb-5">
        {/* Row 1: Search input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search organizations..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-9 pr-9 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 transition-shadow"
            style={{ "--tw-ring-color": `${accentColor}40` } as React.CSSProperties}
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Row 2: Country filter pills */}
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs text-gray-500 font-semibold mr-1">Country:</span>
          {countries.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCountry(c)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all duration-150"
              style={
                activeCountry === c
                  ? { backgroundColor: accentColor, borderColor: accentColor, color: "#fff" }
                  : { backgroundColor: "transparent", borderColor: `${accentColor}30`, color: accentColor }
              }
            >
              {c}
            </button>
          ))}
        </div>

        {/* Row 3: Support-type filter pills (only show if more than 1 unique tag) */}
        {supportTypes.length > 2 && (
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs text-gray-500 font-semibold mr-1">Type:</span>
            {supportTypes.map((t) => (
              <button
                key={t}
                onClick={() => setActiveTag(t)}
                className="px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all duration-150"
                style={
                  activeTag === t
                    ? { backgroundColor: accentColor, borderColor: accentColor, color: "#fff" }
                    : { backgroundColor: "transparent", borderColor: `${accentColor}20`, color: "#6b7280" }
                }
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-10 text-gray-500 text-sm">
          No organizations match your search. <button onClick={() => { setQuery(""); setActiveCountry("All"); setActiveTag("All"); }} className="underline" style={{ color: accentColor }}>Clear filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(({ name, region, desc, url, tags }) => (
            <div key={name} className="flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <div className="font-bold text-gray-900 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>{name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{region}</div>
                </div>
                <a href={url} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                  <ExternalLink className="h-4 w-4 text-gray-400" />
                </a>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed flex-1 mb-4">{desc}</p>
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded-full font-medium cursor-pointer transition-colors"
                    style={{ backgroundColor: `${accentColor}10`, color: accentColor }}
                    onClick={() => setQuery(t)}
                    title={`Filter by "${t}"`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Result count */}
      {(query || activeCountry !== "All" || activeTag !== "All") && (
        <div className="mt-4 text-xs text-gray-500">
          Showing {filtered.length} of {orgs.length} organizations
          {(query || activeCountry !== "All" || activeTag !== "All") && (
            <button
              onClick={() => { setQuery(""); setActiveCountry("All"); setActiveTag("All"); }}
              className="ml-2 underline"
              style={{ color: accentColor }}
            >
              Clear filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * OrgFilterBar — search + country/tag filter + AI natural language search.
 * Used on all Community pages to filter org cards by name/keyword and country.
 */
import { useState, useMemo, useEffect } from "react";
import { Search, X, ExternalLink, Sparkles, Brain } from "lucide-react";
import { trpc } from "@/lib/trpc";
import BookmarkButton from "@/components/BookmarkButton";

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
  return region.replace(/[\uD83C][\uDDE0-\uDDFF]/g, "").trim();
}

/* ── Skeleton card for loading state ── */
function OrgCardSkeleton({ accentColor }: { accentColor: string }) {
  return (
    <div className="flex flex-col p-6 rounded-xl border border-gray-100 bg-white animate-pulse">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex-1">
          <div className="h-4 rounded-md mb-2" style={{ backgroundColor: `${accentColor}18`, width: "70%" }} />
          <div className="h-3 rounded-md" style={{ backgroundColor: `${accentColor}10`, width: "40%" }} />
        </div>
        <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: `${accentColor}10` }} />
      </div>
      <div className="space-y-2 flex-1 mb-4">
        <div className="h-3 rounded-md bg-gray-100 w-full" />
        <div className="h-3 rounded-md bg-gray-100 w-5/6" />
        <div className="h-3 rounded-md bg-gray-100 w-4/6" />
      </div>
      <div className="flex gap-2 mt-auto">
        <div className="h-6 w-16 rounded-full" style={{ backgroundColor: `${accentColor}10` }} />
        <div className="h-6 w-20 rounded-full" style={{ backgroundColor: `${accentColor}08` }} />
      </div>
    </div>
  );
}

/* ── Thinking status with animated dots ── */
function ThinkingStatus({ accentColor }: { accentColor: string }) {
  const [dots, setDots] = useState(1);
  const steps = [
    "Reading your description",
    "Identifying key needs",
    "Matching organizations",
    "Ranking results",
  ];
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    const dotTimer = setInterval(() => setDots((d) => (d % 3) + 1), 500);
    const stepTimer = setInterval(() => setStepIdx((s) => (s + 1) % steps.length), 1800);
    return () => { clearInterval(dotTimer); clearInterval(stepTimer); };
  }, []);

  return (
    <div
      className="flex flex-col items-center justify-center py-10 gap-4 rounded-2xl border-2"
      style={{ borderColor: `${accentColor}20`, backgroundColor: `${accentColor}05` }}
    >
      {/* Animated brain icon */}
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center"
        style={{ backgroundColor: `${accentColor}15` }}
      >
        <Brain
          className="h-7 w-7"
          style={{ color: accentColor, animation: "pulse 1.5s ease-in-out infinite" }}
        />
      </div>

      {/* Thinking label */}
      <div className="text-center">
        <p className="font-semibold text-base" style={{ color: accentColor }}>
          Thinking{".".repeat(dots)}
        </p>
        <p className="text-sm text-gray-500 mt-1 transition-all duration-500">
          {steps[stepIdx]}
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-48 h-1.5 rounded-full bg-gray-100 overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            backgroundColor: accentColor,
            width: `${((stepIdx + 1) / steps.length) * 100}%`,
            transition: "width 1.8s ease-in-out",
          }}
        />
      </div>

      <p className="text-xs text-gray-400">Powered by AI — usually takes 3–5 seconds</p>
    </div>
  );
}

export default function OrgFilterBar({ orgs, accentColor = "oklch(0.48 0.12 192)" }: OrgFilterBarProps) {
  const [query, setQuery] = useState("");
  const [activeCountry, setActiveCountry] = useState<string>("All");
  const [activeTag, setActiveTag] = useState<string>("All");

  // AI search state
  const [aiMode, setAiMode] = useState(false);
  const [aiQuery, setAiQuery] = useState("");
  const [aiDraftQuery, setAiDraftQuery] = useState("");
  const [aiResult, setAiResult] = useState<{ matches: number[]; summary: string } | null>(null);

  const aiSearch = trpc.search.orgSearch.useMutation({
    onSuccess: (data) => setAiResult(data),
  });

  const handleAiSearch = () => {
    if (!aiDraftQuery.trim()) return;
    setAiQuery(aiDraftQuery.trim());
    setAiResult(null);
    aiSearch.mutate({ query: aiDraftQuery.trim(), orgs });
  };

  const clearAi = () => {
    setAiMode(false);
    setAiQuery("");
    setAiDraftQuery("");
    setAiResult(null);
  };

  // Derive unique country options
  const countries = useMemo(() => {
    const seen = new Set<string>();
    orgs.forEach((o) => {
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

  // Determine which orgs to show
  const filtered = useMemo(() => {
    if (aiMode && aiResult) {
      return aiResult.matches.map((i) => orgs[i]).filter(Boolean);
    }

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
  }, [orgs, query, activeCountry, activeTag, aiMode, aiResult]);

  const hasActiveFilters = query || activeCountry !== "All" || activeTag !== "All";

  return (
    <div>
      {/* Mode toggle */}
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={() => { setAiMode(false); clearAi(); }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all duration-150"
          style={
            !aiMode
              ? { backgroundColor: accentColor, borderColor: accentColor, color: "#fff" }
              : { backgroundColor: "transparent", borderColor: `${accentColor}30`, color: accentColor }
          }
        >
          <Search className="h-3 w-3" />
          Keyword Search
        </button>
        <button
          onClick={() => setAiMode(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all duration-150"
          style={
            aiMode
              ? { backgroundColor: accentColor, borderColor: accentColor, color: "#fff" }
              : { backgroundColor: "transparent", borderColor: `${accentColor}30`, color: accentColor }
          }
        >
          <Sparkles className="h-3 w-3" />
          AI Search
        </button>
      </div>

      {/* AI Search mode */}
      {aiMode ? (
        <div className="mb-5">
          <div className="rounded-xl border-2 p-4 mb-3" style={{ borderColor: `${accentColor}30`, backgroundColor: `${accentColor}05` }}>
            <div className="flex items-start gap-2 mb-3">
              <Sparkles className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: accentColor }} />
              <p className="text-sm text-gray-600">
                Describe your situation in plain language and AI will find the most relevant organizations for you.
              </p>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="e.g. I'm a parent of a child with autism looking for legal help with IEP"
                value={aiDraftQuery}
                onChange={(e) => setAiDraftQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAiSearch()}
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 transition-shadow"
                style={{ "--tw-ring-color": `${accentColor}40` } as React.CSSProperties}
              />
              <button
                onClick={handleAiSearch}
                disabled={aiSearch.isPending || !aiDraftQuery.trim()}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold transition-all disabled:opacity-50"
                style={{ backgroundColor: accentColor }}
              >
                <Sparkles className="h-4 w-4" />
                {aiSearch.isPending ? "Thinking..." : "Find Resources"}
              </button>
            </div>

            {/* Example prompts */}
            {!aiQuery && (
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="text-xs text-gray-400">Try:</span>
                {[
                  "I need respite care for my elderly parent",
                  "Looking for advocacy help with disability benefits",
                  "Support groups for caregivers in Canada",
                ].map((ex) => (
                  <button
                    key={ex}
                    onClick={() => { setAiDraftQuery(ex); }}
                    className="text-xs px-2.5 py-1 rounded-full border transition-colors hover:bg-white"
                    style={{ borderColor: `${accentColor}30`, color: accentColor }}
                  >
                    {ex}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* AI result summary */}
          {aiResult && (
            <div className="flex items-start gap-2 px-4 py-3 rounded-xl mb-4 text-sm" style={{ backgroundColor: `${accentColor}10` }}>
              <Sparkles className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: accentColor }} />
              <div>
                <span className="font-semibold" style={{ color: accentColor }}>
                  AI found {aiResult.matches.length} match{aiResult.matches.length !== 1 ? "es" : ""}:{" "}
                </span>
                <span className="text-gray-700">{aiResult.summary}</span>
              </div>
            </div>
          )}

          {aiSearch.isError && (
            <div className="px-4 py-3 rounded-xl mb-4 text-sm text-red-600 bg-red-50 border border-red-100">
              Search failed. Please try again or use keyword search.
            </div>
          )}

          {/* Clear AI search */}
          {aiQuery && !aiSearch.isPending && (
            <button
              onClick={clearAi}
              className="text-xs underline mb-4"
              style={{ color: accentColor }}
            >
              Clear AI search — show all organizations
            </button>
          )}
        </div>
      ) : (
        /* Standard keyword + filter mode */
        <div className="flex flex-col gap-3 mb-5">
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
      )}

      {/* Results grid — skeleton while AI is loading, cards when done */}
      {aiSearch.isPending ? (
        <div className="space-y-6">
          <ThinkingStatus accentColor={accentColor} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <OrgCardSkeleton key={i} accentColor={accentColor} />
            ))}
          </div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-10 text-gray-500 text-sm">
          No organizations match your search.{" "}
          <button
            onClick={() => { setQuery(""); setActiveCountry("All"); setActiveTag("All"); setAiResult(null); setAiQuery(""); }}
            className="underline"
            style={{ color: accentColor }}
          >
            Clear filters
          </button>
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
                <div className="flex items-center gap-0.5 flex-shrink-0">
                  <BookmarkButton
                    item={{ id: `org-${name}`, type: "org", title: name, subtitle: region, url, tags }}
                    accentColor={accentColor}
                    size="sm"
                  />
                  <a href={url} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                    <ExternalLink className="h-4 w-4 text-gray-400" />
                  </a>
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed flex-1 mb-4">{desc}</p>
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded-full font-medium cursor-pointer transition-colors"
                    style={{ backgroundColor: `${accentColor}10`, color: accentColor }}
                    onClick={() => { if (!aiMode) setQuery(t); }}
                    title={aiMode ? t : `Filter by "${t}"`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Result count for standard mode */}
      {!aiMode && hasActiveFilters && (
        <div className="mt-4 text-xs text-gray-500">
          Showing {filtered.length} of {orgs.length} organizations
          <button
            onClick={() => { setQuery(""); setActiveCountry("All"); setActiveTag("All"); }}
            className="ml-2 underline"
            style={{ color: accentColor }}
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}

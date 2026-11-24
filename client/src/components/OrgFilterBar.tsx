/**
 * OrgFilterBar — search + cascading country → state/province filter + AI natural language search.
 * Used on all Community pages to filter org cards by name/keyword, country, state/province, and type.
 */
import { useState, useMemo, useEffect, useId } from "react";
import {
  Search, X, ExternalLink, Sparkles, Brain, Lightbulb,
  RefreshCw, ArrowRight, ChevronDown, ChevronUp, MapPin, Filter,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import BookmarkButton from "@/components/BookmarkButton";
import { GEO_DATA, parseOrgRegion } from "@shared/geoData";

export interface OrgItem {
  name: string;
  /** Format: "🇺🇸 USA" or "🇺🇸 USA — California" or "🇺🇸 USA — TX" */
  region: string;
  desc: string;
  url: string;
  tags: string[];
}

interface OrgFilterBarProps {
  orgs: OrgItem[];
  accentColor?: string;
}

/* -- Skeleton card -- */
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

/* -- Thinking status -- */
function ThinkingStatus({ accentColor }: { accentColor: string }) {
  const [dots, setDots] = useState(1);
  const steps = ["Reading your description", "Identifying key needs", "Matching organizations", "Ranking results"];
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    const dotTimer = setInterval(() => setDots((d) => (d % 3) + 1), 500);
    const stepTimer = setInterval(() => setStepIdx((s) => (s + 1) % steps.length), 1800);
    return () => { clearInterval(dotTimer); clearInterval(stepTimer); };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-10 gap-4 rounded-2xl border-2"
      style={{ borderColor: `${accentColor}20`, backgroundColor: `${accentColor}05` }}>
      <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
        style={{ backgroundColor: `${accentColor}15` }}>
        <Brain className="h-7 w-7" style={{ color: accentColor, animation: "pulse 1.5s ease-in-out infinite" }} />
      </div>
      <div className="text-center">
        <p className="font-semibold text-base" style={{ color: accentColor }}>Thinking{".".repeat(dots)}</p>
        <p className="text-sm text-gray-500 mt-1 transition-all duration-500">{steps[stepIdx]}</p>
      </div>
      <div className="w-48 h-1.5 rounded-full bg-gray-100 overflow-hidden">
        <div className="h-full rounded-full" style={{
          backgroundColor: accentColor,
          width: `${((stepIdx + 1) / steps.length) * 100}%`,
          transition: "width 1.8s ease-in-out",
        }} />
      </div>
      <p className="text-xs text-gray-400">Powered by AI — usually takes 3–5 seconds</p>
    </div>
  );
}

/* -- AI Empty State -- */
function AiEmptyState({ accentColor, query, onRetry, onTryExample, onClear }: {
  accentColor: string; query: string;
  onRetry: () => void; onTryExample: (ex: string) => void; onClear: () => void;
}) {
  const tips = [
    { icon: "🎯", tip: "Be specific about the type of support you need", example: "I need respite care for my child with autism in California" },
    { icon: "🌍", tip: "Include your country or region", example: "Looking for caregiver support groups in the UK" },
    { icon: "👤", tip: "Describe who you are (parent, caregiver, veteran, etc.)", example: "I'm a veteran with PTSD looking for peer support" },
    { icon: "📋", tip: "Mention the condition or disability if relevant", example: "Resources for families of children with Down syndrome" },
  ];
  const exampleQueries = [
    "I'm a parent of a child with autism looking for IEP help",
    "Caregiver burnout support groups in Canada",
    "Legal aid for disability rights in the UK",
    "Respite care for elderly parent with dementia",
    "Self-advocacy resources for adults with intellectual disabilities",
  ];

  return (
    <div className="rounded-2xl border-2 overflow-hidden" style={{ borderColor: `${accentColor}20` }}>
      <div className="px-6 py-5 flex items-start gap-4" style={{ backgroundColor: `${accentColor}08` }}>
        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
          style={{ backgroundColor: `${accentColor}15` }}>
          <Sparkles className="h-6 w-6" style={{ color: accentColor }} />
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-gray-900 text-base mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
            No matching organizations found
          </h4>
          <p className="text-sm text-gray-600 leading-relaxed">
            The AI searched for{" "}
            <span className="font-semibold" style={{ color: accentColor }}>&ldquo;{query}&rdquo;</span>{" "}
            but didn&apos;t find a strong match. Try rephrasing using the tips below.
          </p>
        </div>
      </div>
      <div className="p-6 space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="h-4 w-4" style={{ color: accentColor }} />
            <span className="text-sm font-semibold text-gray-800">Tips for better results</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tips.map(({ icon, tip, example }) => (
              <div key={tip} className="p-3 rounded-xl border border-gray-100 bg-white">
                <div className="flex items-start gap-2">
                  <span className="text-base leading-none mt-0.5">{icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-gray-700 mb-1">{tip}</p>
                    <p className="text-xs italic cursor-pointer hover:underline" style={{ color: accentColor }}
                      onClick={() => onTryExample(example)} title="Click to use this example">
                      e.g. &ldquo;{example}&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2 mb-3">
            <ArrowRight className="h-4 w-4" style={{ color: accentColor }} />
            <span className="text-sm font-semibold text-gray-800">Try one of these searches</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {exampleQueries.map((ex) => (
              <button key={ex} onClick={() => onTryExample(ex)}
                className="text-xs px-3 py-1.5 rounded-full border-2 transition-all duration-150 hover:shadow-sm text-left"
                style={{ borderColor: `${accentColor}30`, color: accentColor, backgroundColor: `${accentColor}05` }}>
                {ex}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-3 pt-1 border-t border-gray-100">
          <button onClick={onRetry}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold transition-all hover:-translate-y-0.5 shadow-sm"
            style={{ backgroundColor: accentColor }}>
            <RefreshCw className="h-3.5 w-3.5" /> Try Again
          </button>
          <button onClick={onClear}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all"
            style={{ borderColor: `${accentColor}30`, color: accentColor }}>
            <X className="h-3.5 w-3.5" /> Switch to Keyword Search
          </button>
        </div>
      </div>
    </div>
  );
}

/* -- Keyword empty state -- */
function KeywordEmptyState({ accentColor, query, activeCountry, activeState, activeTag, onClear }: {
  accentColor: string; query: string; activeCountry: string; activeState: string; activeTag: string; onClear: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center rounded-2xl border-2"
      style={{ borderColor: `${accentColor}15`, backgroundColor: `${accentColor}04` }}>
      <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
        style={{ backgroundColor: `${accentColor}12` }}>
        <Search className="h-6 w-6" style={{ color: accentColor }} />
      </div>
      <h4 className="font-bold text-gray-800 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
        No organizations found
      </h4>
      <p className="text-sm text-gray-500 mb-5 max-w-xs leading-relaxed">
        {query ? `No results for "${query}"` : "No organizations match the selected filters."}
        {activeCountry !== "All" && ` in ${activeCountry}`}
        {activeState !== "All" && `, ${activeState}`}
        {activeTag !== "All" && ` tagged "${activeTag}"`}.
        {" "}Try adjusting your search or clearing the filters.
      </p>
      <button onClick={onClear}
        className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold transition-all hover:-translate-y-0.5 shadow-sm"
        style={{ backgroundColor: accentColor }}>
        <X className="h-3.5 w-3.5" /> Clear All Filters
      </button>
    </div>
  );
}

/* -- Active filter chip -- */
function FilterChip({ label, onRemove, accentColor }: { label: string; onRemove: () => void; accentColor: string }) {
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border"
      style={{ backgroundColor: `${accentColor}12`, borderColor: `${accentColor}25`, color: accentColor }}>
      {label}
      <button onClick={onRemove} aria-label={`Remove filter ${label}`} className="ml-0.5 hover:opacity-70 transition-opacity">
        <X className="h-3 w-3" aria-hidden="true" />
      </button>
    </span>
  );
}

export default function OrgFilterBar({ orgs, accentColor = "oklch(0.48 0.12 192)" }: OrgFilterBarProps) {
  const keywordSearchId = useId();
  const aiSearchId = useId();
  const [query, setQuery] = useState("");
  const [activeCountry, setActiveCountry] = useState<string>("All");
  const [activeState, setActiveState] = useState<string>("All");
  const [activeTag, setActiveTag] = useState<string>("All");
  const [filtersOpen, setFiltersOpen] = useState(true);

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

  const handleTryExample = (ex: string) => {
    setAiDraftQuery(ex);
    setAiResult(null);
    setAiQuery(ex);
    aiSearch.mutate({ query: ex, orgs });
  };

  // When country changes, reset state filter
  const handleCountryChange = (c: string) => {
    setActiveCountry(c);
    setActiveState("All");
  };

  // Derive which countries are actually present in the org list
  const presentCountries = useMemo(() => {
    const seen = new Set<string>();
    orgs.forEach((o) => {
      const { country } = parseOrgRegion(o.region);
      // Match against GEO_DATA keys
      const match = GEO_DATA.find((g) =>
        country.toLowerCase().includes(g.key.toLowerCase()) ||
        g.key.toLowerCase().includes(country.toLowerCase())
      );
      if (match) seen.add(match.key);
    });
    return ["All", ...GEO_DATA.filter((g) => seen.has(g.key)).map((g) => g.key)];
  }, [orgs]);

  // Derive states/provinces available for the selected country (only those present in org data)
  const availableStates = useMemo(() => {
    if (activeCountry === "All") return [];
    const geoCountry = GEO_DATA.find((g) => g.key === activeCountry);
    if (!geoCountry || geoCountry.regions.length === 0) return [];

    // Find which states are actually referenced in the org data
    const presentStates = new Set<string>();
    orgs.forEach((o) => {
      const { country, state } = parseOrgRegion(o.region);
      const matchesCountry =
        country.toLowerCase().includes(activeCountry.toLowerCase()) ||
        activeCountry.toLowerCase().includes(country.toLowerCase());
      if (matchesCountry && state) {
        // Match by code or name
        const regionMatch = geoCountry.regions.find(
          (r) =>
            r.code.toLowerCase() === state.toLowerCase() ||
            r.name.toLowerCase() === state.toLowerCase()
        );
        if (regionMatch) presentStates.add(regionMatch.name);
      }
    });

    return presentStates.size > 0
      ? ["All", ...geoCountry.regions.filter((r) => presentStates.has(r.name)).map((r) => r.name)]
      : [];
  }, [orgs, activeCountry]);

  // Derive support-type tags
  const supportTypes = useMemo(() => {
    const seen = new Set<string>();
    orgs.forEach((o) => o.tags.forEach((t) => seen.add(t)));
    return ["All", ...Array.from(seen).sort()];
  }, [orgs]);

  // Filtered results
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

      const { country, state } = parseOrgRegion(o.region);
      const matchesCountry =
        activeCountry === "All" ||
        country.toLowerCase().includes(activeCountry.toLowerCase()) ||
        activeCountry.toLowerCase().includes(country.toLowerCase());

      const matchesState =
        activeState === "All" ||
        !state ||
        state.toLowerCase().includes(activeState.toLowerCase()) ||
        activeState.toLowerCase().includes(state.toLowerCase());

      const matchesTag =
        activeTag === "All" ||
        o.tags.some((t) => t.toLowerCase() === activeTag.toLowerCase());

      return matchesQuery && matchesCountry && matchesState && matchesTag;
    });
  }, [orgs, query, activeCountry, activeState, activeTag, aiMode, aiResult]);

  const activeFilters: { label: string; onRemove: () => void }[] = [];
  if (query) activeFilters.push({ label: `"${query}"`, onRemove: () => setQuery("") });
  if (activeCountry !== "All") activeFilters.push({ label: activeCountry, onRemove: () => handleCountryChange("All") });
  if (activeState !== "All") activeFilters.push({ label: activeState, onRemove: () => setActiveState("All") });
  if (activeTag !== "All") activeFilters.push({ label: activeTag, onRemove: () => setActiveTag("All") });

  const hasActiveFilters = activeFilters.length > 0;

  return (
    <div>
      {/* -- Mode toggle -- */}
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={() => { setAiMode(false); clearAi(); }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all duration-150"
          style={!aiMode
            ? { backgroundColor: accentColor, borderColor: accentColor, color: "#fff" }
            : { backgroundColor: "transparent", borderColor: `${accentColor}30`, color: accentColor }}>
          <Search className="h-3 w-3" /> Keyword Search
        </button>
        <button
          onClick={() => setAiMode(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all duration-150"
          style={aiMode
            ? { backgroundColor: accentColor, borderColor: accentColor, color: "#fff" }
            : { backgroundColor: "transparent", borderColor: `${accentColor}30`, color: accentColor }}>
          <Sparkles className="h-3 w-3" /> AI Search
        </button>
      </div>

      {/* -- AI Search mode -- */}
      {aiMode ? (
        <div className="mb-5">
          <div className="rounded-xl border-2 p-4 mb-3"
            style={{ borderColor: `${accentColor}30`, backgroundColor: `${accentColor}05` }}>
            <div className="flex items-start gap-2 mb-3">
              <Sparkles className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: accentColor }} aria-hidden="true" />
              <label htmlFor={aiSearchId} className="text-sm text-gray-600">
                Describe your situation in plain language and AI will find the most relevant organizations for you.
              </label>
            </div>
            <div className="flex gap-2">
              <input
                id={aiSearchId}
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
                style={{ backgroundColor: accentColor }}>
                <Sparkles className="h-4 w-4" />
                {aiSearch.isPending ? "Thinking..." : "Find Resources"}
              </button>
            </div>
            {!aiQuery && (
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="text-xs text-gray-400">Try:</span>
                {[
                  "I need respite care for my elderly parent",
                  "Looking for advocacy help with disability benefits",
                  "Support groups for caregivers in Canada",
                ].map((ex) => (
                  <button key={ex} onClick={() => setAiDraftQuery(ex)}
                    className="text-xs px-2.5 py-1 rounded-full border transition-colors hover:bg-white"
                    style={{ borderColor: `${accentColor}30`, color: accentColor }}>
                    {ex}
                  </button>
                ))}
              </div>
            )}
          </div>
          {aiResult && aiResult.matches.length > 0 && (
            <div className="flex items-start gap-2 px-4 py-3 rounded-xl mb-4 text-sm"
              style={{ backgroundColor: `${accentColor}10` }}>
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
          {aiQuery && !aiSearch.isPending && aiResult && aiResult.matches.length > 0 && (
            <button onClick={clearAi} className="text-xs underline mb-4" style={{ color: accentColor }}>
              Clear AI search — show all organizations
            </button>
          )}
        </div>
      ) : (
        /* -- Keyword + cascading filter mode -- */
        <div className="mb-5">
          {/* Search bar + filter toggle */}
          <label htmlFor={keywordSearchId} className="block text-xs font-semibold text-gray-700 mb-2">
            Search organizations
          </label>
          <div className="flex gap-2 mb-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" aria-hidden="true" />
              <input
                id={keywordSearchId}
                type="text"
                placeholder="Search organizations..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-9 pr-9 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 transition-shadow"
                style={{ "--tw-ring-color": `${accentColor}40` } as React.CSSProperties}
              />
              {query && (
                <button onClick={() => setQuery("")}
                  aria-label="Clear organization search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-700 transition-colors">
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
            <button
              onClick={() => setFiltersOpen((o) => !o)}
              className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl border-2 text-xs font-semibold transition-all"
              style={hasActiveFilters
                ? { backgroundColor: accentColor, borderColor: accentColor, color: "#fff" }
                : { backgroundColor: "transparent", borderColor: `${accentColor}30`, color: accentColor }}>
              <Filter className="h-3.5 w-3.5" />
              Filters
              {hasActiveFilters && (
                <span className="ml-1 w-4 h-4 rounded-full bg-white text-center leading-4 font-bold"
                  style={{ color: accentColor, fontSize: "10px" }}>
                  {activeFilters.length}
                </span>
              )}
              {filtersOpen ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
            </button>
          </div>

          {/* Active filter chips */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mb-3 items-center">
              <span className="text-xs text-gray-400">Active:</span>
              {activeFilters.map(({ label, onRemove }) => (
                <FilterChip key={label} label={label} onRemove={onRemove} accentColor={accentColor} />
              ))}
              <button
                onClick={() => { setQuery(""); handleCountryChange("All"); setActiveTag("All"); }}
                className="text-xs underline ml-1"
                style={{ color: accentColor }}>
                Clear all
              </button>
            </div>
          )}

          {/* Collapsible filter panel */}
          {filtersOpen && (
            <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 space-y-4">
              {/* Country row */}
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <MapPin className="h-3.5 w-3.5" style={{ color: accentColor }} />
                  <span className="text-xs font-semibold text-gray-700">Country</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {presentCountries.map((c) => {
                    const geo = GEO_DATA.find((g) => g.key === c);
                    return (
                      <button key={c} onClick={() => handleCountryChange(c)}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all duration-150"
                        style={activeCountry === c
                          ? { backgroundColor: accentColor, borderColor: accentColor, color: "#fff" }
                          : { backgroundColor: "#fff", borderColor: `${accentColor}30`, color: accentColor }}>
                        {geo?.flag && <span>{geo.flag}</span>}
                        {c}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* State/Province row — only shown when a country is selected and has states */}
              {activeCountry !== "All" && availableStates.length > 1 && (
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <MapPin className="h-3.5 w-3.5 opacity-60" style={{ color: accentColor }} />
                    <span className="text-xs font-semibold text-gray-700">
                      {activeCountry === "Europe" ? "Country" : activeCountry === "UK" ? "Region" : "State / Province"}
                    </span>
                    <span className="text-xs text-gray-400">({availableStates.length - 1} available)</span>
                  </div>
                  <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto pr-1">
                    {availableStates.map((s) => (
                      <button key={s} onClick={() => setActiveState(s)}
                        className="px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all duration-150 whitespace-nowrap"
                        style={activeState === s
                          ? { backgroundColor: accentColor, borderColor: accentColor, color: "#fff" }
                          : { backgroundColor: "#fff", borderColor: `${accentColor}20`, color: "#6b7280" }}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Support type row */}
              {supportTypes.length > 2 && (
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <Filter className="h-3.5 w-3.5" style={{ color: accentColor }} />
                    <span className="text-xs font-semibold text-gray-700">Support Type</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {supportTypes.map((t) => (
                      <button key={t} onClick={() => setActiveTag(t)}
                        className="px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all duration-150"
                        style={activeTag === t
                          ? { backgroundColor: accentColor, borderColor: accentColor, color: "#fff" }
                          : { backgroundColor: "#fff", borderColor: `${accentColor}20`, color: "#6b7280" }}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* -- Results -- */}
      {aiSearch.isPending ? (
        <div className="space-y-6">
          <ThinkingStatus accentColor={accentColor} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => <OrgCardSkeleton key={i} accentColor={accentColor} />)}
          </div>
        </div>
      ) : filtered.length === 0 ? (
        aiMode && aiQuery ? (
          <AiEmptyState accentColor={accentColor} query={aiQuery}
            onRetry={handleAiSearch} onTryExample={handleTryExample} onClear={clearAi} />
        ) : (
          <KeywordEmptyState accentColor={accentColor} query={query}
            activeCountry={activeCountry} activeState={activeState} activeTag={activeTag}
            onClear={() => { setQuery(""); handleCountryChange("All"); setActiveTag("All"); }} />
        )
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(({ name, region, desc, url, tags }) => (
              <div key={name}
                className="flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <div className="font-bold text-gray-900 leading-tight"
                      style={{ fontFamily: "'Playfair Display', serif" }}>{name}</div>
                    <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                      <MapPin className="h-3 w-3 flex-shrink-0" />
                      {region}
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 flex-shrink-0">
                    <BookmarkButton
                      item={{ id: `org-${name}`, type: "org", title: name, subtitle: region, url, tags }}
                      accentColor={accentColor} size="sm" />
                    <a href={url} target="_blank" rel="noopener noreferrer"
                      aria-label={`Visit website for ${name}`}
                      className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                      <ExternalLink className="h-4 w-4 text-gray-600" aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed flex-1 mb-4">{desc}</p>
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {tags.map((t) => (
                    <span key={t}
                      className="text-xs px-2.5 py-1 rounded-full font-medium cursor-pointer transition-colors"
                      style={{ backgroundColor: `${accentColor}10`, color: accentColor }}
                      onClick={() => { if (!aiMode) setQuery(t); }}
                      title={aiMode ? t : `Filter by "${t}"`}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {/* Result count */}
          <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
            <span>
              Showing <strong>{filtered.length}</strong> of <strong>{orgs.length}</strong> organizations
              {activeCountry !== "All" && ` in ${activeCountry}`}
              {activeState !== "All" && `, ${activeState}`}
            </span>
            {hasActiveFilters && (
              <button onClick={() => { setQuery(""); handleCountryChange("All"); setActiveTag("All"); }}
                className="underline" style={{ color: accentColor }}>
                Clear filters
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

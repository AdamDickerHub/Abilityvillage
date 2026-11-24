/**
 * Cascading Location Selector — top-bar component
 *
 * Drill-down flow:
 *   Global → Region → Level-2 (Province / State / Country) → Level-3 (County, if available)
 *
 * Regions that support Level-3: UK (England/Scotland/Wales/NI → counties)
 * Regions that stop at Level-2: Canada (provinces), USA (states), Europe (countries),
 *   Africa (sub-regions), South America (countries), Middle East (countries), Asia-Pacific (countries)
 */
import { useState, useRef, useEffect, useCallback } from "react";
import { Globe, ChevronDown, ChevronRight, Check, MapPin, X, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import { useGeo, REGION_INFO, type Region } from "@/contexts/GeoContext";
import { LOCATION_HIERARCHY } from "@/data/locationHierarchy";
import { buildDirectoryLocationHref } from "@/lib/directoryLocation";

const REGIONS: Region[] = [
  "all", "usa", "canada", "uk", "europe",
  "africa", "south-america", "central-america", "caribbean",
  "middle-east", "asia-pacific",
];

type Step = "region" | "level2" | "level3";

interface Selection {
  region: Region;
  level2Value?: string;
  level2Label?: string;
  level3Value?: string;
  level3Label?: string;
}

function buildDisplayLabel(sel: Selection): string {
  if (sel.region === "all") return "Global";
  const regionInfo = REGION_INFO[sel.region];
  if (!sel.level2Label) return regionInfo.short;
  if (!sel.level3Label) return sel.level2Label;
  return `${sel.level2Label}, ${sel.level3Label}`;
}

function buildDisplayFlag(sel: Selection): string {
  if (sel.region === "all") return "🌍";
  return REGION_INFO[sel.region].flag;
}

export default function CountrySelector() {
  const { region, setRegion, isDetecting, country } = useGeo();
  const [, setLocation] = useLocation();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("region");
  const [draft, setDraft] = useState<Selection>({ region });
  const [search, setSearch] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  // Sync draft with current region on open
  useEffect(() => {
    if (open) {
      setDraft({ region });
      setStep("region");
      setSearch("");
      setTimeout(() => searchRef.current?.focus(), 80);
    }
  }, [open, region]);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  const applySelection = useCallback((selection: Selection) => {
    const hierarchy = LOCATION_HIERARCHY[selection.region];
    setRegion(selection.region);
    if (selection.region === "all") {
      localStorage.removeItem("abilityhub_subregion");
    } else if (selection.level2Label) {
      localStorage.setItem("abilityhub_subregion", JSON.stringify({
        region: selection.region,
        level2: selection.level2Value,
        level2Label: selection.level2Label,
        level3: selection.level3Value,
        level3Label: selection.level3Label,
      }));
    } else {
      localStorage.removeItem("abilityhub_subregion");
    }
    setLocation(buildDirectoryLocationHref({
      region: selection.region,
      level2Label: selection.level2Label,
      level2Kind: hierarchy?.level2Label,
      level3Label: selection.level3Label,
      level3Kind: hierarchy?.level3Label,
    }));
    setOpen(false);
  }, [setLocation, setRegion]);

  const selectRegion = useCallback((r: Region) => {
    if (r === "all") { applySelection({ region: "all" }); return; }
    const hierarchy = LOCATION_HIERARCHY[r];
    if (!hierarchy) { applySelection({ region: r }); return; }
    setDraft({ region: r });
    setStep("level2");
    setSearch("");
    setTimeout(() => searchRef.current?.focus(), 80);
  }, [applySelection]);

  const selectLevel2 = useCallback((value: string, label: string) => {
    const hierarchy = LOCATION_HIERARCHY[draft.region];
    const hasLevel3 = hierarchy?.level3 && (hierarchy.level3[value]?.length ?? 0) > 0;
    if (hasLevel3) {
      setDraft(prev => ({ ...prev, level2Value: value, level2Label: label }));
      setStep("level3");
      setSearch("");
      setTimeout(() => searchRef.current?.focus(), 80);
    } else {
      applySelection({ region: draft.region, level2Value: value, level2Label: label });
    }
  }, [applySelection, draft.region]);

  const selectLevel3 = useCallback((value: string, label: string) => {
    applySelection({
      region: draft.region,
      level2Value: draft.level2Value,
      level2Label: draft.level2Label,
      level3Value: value,
      level3Label: label,
    });
  }, [applySelection, draft]);

  const goBack = useCallback(() => {
    if (step === "level3") { setStep("level2"); setSearch(""); }
    else if (step === "level2") { setStep("region"); setSearch(""); }
  }, [step]);

  // Current display (from localStorage sub-region if available)
  const storedSub = (() => {
    try { const raw = localStorage.getItem("abilityhub_subregion"); return raw ? JSON.parse(raw) : null; }
    catch { return null; }
  })();

  const displaySel: Selection = storedSub && storedSub.region === region
    ? { region, level2Label: storedSub.level2Label, level3Label: storedSub.level3Label }
    : { region };

  const displayLabel = buildDisplayLabel(displaySel);
  const displayFlag = buildDisplayFlag(displaySel);

  const hierarchy = LOCATION_HIERARCHY[draft.region];

  const filteredLevel2 = hierarchy?.level2.filter(item =>
    item.label.toLowerCase().includes(search.toLowerCase())
  ) ?? [];

  const filteredLevel3 = (hierarchy?.level3 && draft.level2Value)
    ? (hierarchy.level3[draft.level2Value] ?? []).filter(item =>
        item.label.toLowerCase().includes(search.toLowerCase()))
    : [];

  const filteredRegions = REGIONS.filter(r =>
    !search || REGION_INFO[r].label.toLowerCase().includes(search.toLowerCase())
  );

  const stepTitle = step === "region"
    ? "Select Region"
    : step === "level2"
    ? `${REGION_INFO[draft.region].flag} ${REGION_INFO[draft.region].label} — ${hierarchy?.level2Label ?? "Select"}`
    : `${draft.level2Label} — ${hierarchy?.level3Label ?? "Select"}`;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 text-xs font-medium text-white/90 hover:text-white transition-colors py-0.5 px-2 rounded-md hover:bg-white/10"
        data-testid="location-selector-trigger"
        aria-label={`${displayLabel} — Select your location`}
        aria-expanded={open}
      >
        {isDetecting ? (
          <Globe aria-hidden="true" className="h-3 w-3 animate-pulse" />
        ) : (
          <span aria-hidden="true" className="text-sm leading-none">{displayFlag}</span>
        )}
        <span className="hidden sm:inline max-w-[120px] truncate">{displayLabel}</span>
        <ChevronDown aria-hidden="true" className={`h-3 w-3 transition-transform duration-150 flex-shrink-0 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          className="absolute top-full left-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-[200]"
          style={{ width: "300px", maxHeight: "420px" }}
        >
          {/* Header */}
          <div className="flex items-center gap-2 px-3 py-2.5 border-b border-gray-100 bg-gray-50">
            {step !== "region" && (
              <button onClick={goBack} className="p-1 rounded-lg hover:bg-gray-200 transition-colors flex-shrink-0" aria-label="Go back">
                <ArrowLeft className="h-3.5 w-3.5 text-gray-500" />
              </button>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-gray-700 truncate">{stepTitle}</p>
              {step === "region" && country && (
                <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                  <MapPin className="h-2.5 w-2.5" /> Detected: {country}
                </p>
              )}
            </div>
            <button onClick={() => setOpen(false)} className="p-1 rounded-lg hover:bg-gray-200 transition-colors flex-shrink-0" aria-label="Close">
              <X className="h-3.5 w-3.5 text-gray-400" />
            </button>
          </div>

          {/* Search */}
          <div className="px-3 py-2 border-b border-gray-50">
            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              aria-label={step === "region" ? "Search regions" : step === "level2" ? `Search ${hierarchy?.level2Label?.toLowerCase() ?? "locations"}` : `Search ${hierarchy?.level3Label?.toLowerCase() ?? "locations"}`}
              placeholder={
                step === "region" ? "Search regions…" :
                step === "level2" ? `Search ${hierarchy?.level2Label?.toLowerCase() ?? ""}…` :
                `Search ${hierarchy?.level3Label?.toLowerCase() ?? ""}…`
              }
              className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white text-gray-700 placeholder-gray-400"
            />
          </div>

          {/* List */}
          <div className="overflow-y-auto" style={{ maxHeight: "280px" }}>
            {/* STEP: Region */}
            {step === "region" && (
              <div className="py-1">
                {filteredRegions.map(r => {
                  const info = REGION_INFO[r];
                  const isActive = region === r;
                  const hasChildren = r !== "all" && !!LOCATION_HIERARCHY[r];
                  return (
                    <button
                      key={r}
                      onClick={() => selectRegion(r)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm transition-colors ${isActive ? "bg-teal-50 text-teal-700" : "text-gray-700 hover:bg-gray-50"}`}
                    >
                      <span className="flex w-5 shrink-0 items-center justify-center text-base">{r === "middle-east" ? <img src="/manus-storage/middle-east-crescent-star-marker_65502aed.webp" alt="" aria-hidden="true" className="h-4 w-4 rounded-full object-cover" /> : info.flag}</span>
                      <span className="flex-1 text-left font-medium text-xs">{info.label}</span>
                      {isActive && !hasChildren && <Check className="h-3.5 w-3.5 text-teal-600 flex-shrink-0" />}
                      {hasChildren && <ChevronRight className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" />}
                    </button>
                  );
                })}
                {filteredRegions.length === 0 && (
                  <p className="text-xs text-gray-400 text-center py-4">No regions match "{search}"</p>
                )}
              </div>
            )}

            {/* STEP: Level 2 */}
            {step === "level2" && (
              <div className="py-1">
                <button
                  onClick={() => applySelection({ region: draft.region })}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-xs text-gray-500 hover:bg-gray-50 transition-colors border-b border-gray-50"
                >
                  <span className="flex w-5 items-center justify-center text-base">{draft.region === "middle-east" ? <img src="/manus-storage/middle-east-crescent-star-marker_65502aed.webp" alt="" aria-hidden="true" className="h-4 w-4 rounded-full object-cover" /> : REGION_INFO[draft.region].flag}</span>
                  <span className="flex-1 text-left italic">All of {REGION_INFO[draft.region].label}</span>
                </button>
                {filteredLevel2.map(item => {
                  const hasL3 = hierarchy?.level3 && (hierarchy.level3[item.value]?.length ?? 0) > 0;
                  return (
                    <button
                      key={item.value}
                      onClick={() => selectLevel2(item.value, item.label)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-xs text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      {item.flag
                        ? <span className="text-base w-5 text-center flex-shrink-0">{item.flag}</span>
                        : <span className="w-5 flex-shrink-0" />
                      }
                      <span className="flex-1 text-left font-medium">{item.label}</span>
                      {hasL3 && <ChevronRight className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" />}
                    </button>
                  );
                })}
                {filteredLevel2.length === 0 && (
                  <p className="text-xs text-gray-400 text-center py-4">No results for "{search}"</p>
                )}
              </div>
            )}

            {/* STEP: Level 3 */}
            {step === "level3" && (
              <div className="py-1">
                <button
                  onClick={() => {
                    if (draft.level2Value && draft.level2Label) applySelection({ region: draft.region, level2Value: draft.level2Value, level2Label: draft.level2Label });
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-xs text-gray-500 hover:bg-gray-50 transition-colors border-b border-gray-50"
                >
                  <span className="w-5 flex-shrink-0" />
                  <span className="flex-1 text-left italic">All of {draft.level2Label}</span>
                </button>
                {filteredLevel3.map(item => (
                  <button
                    key={item.value}
                    onClick={() => selectLevel3(item.value, item.label)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 text-xs text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <span className="w-5 flex-shrink-0" />
                    <span className="flex-1 text-left font-medium">{item.label}</span>
                  </button>
                ))}
                {filteredLevel3.length === 0 && (
                  <p className="text-xs text-gray-400 text-center py-4">No results for "{search}"</p>
                )}
              </div>
            )}
          </div>

          {/* Breadcrumb footer */}
          {(draft.region !== "all" || step !== "region") && (
            <div className="px-3 py-2 border-t border-gray-50 bg-gray-50 flex items-center gap-1 text-xs text-gray-400">
              <span className="cursor-pointer hover:text-teal-600 transition-colors" onClick={() => { setStep("region"); setSearch(""); setDraft({ region }); }}>
                Global
              </span>
              {draft.region !== "all" && step !== "region" && (
                <>
                  <ChevronRight className="h-3 w-3" />
                  <span
                    className={`cursor-pointer hover:text-teal-600 transition-colors ${step === "level2" ? "text-teal-600 font-medium" : ""}`}
                    onClick={() => { setStep("level2"); setSearch(""); }}
                  >
                    {REGION_INFO[draft.region].short}
                  </span>
                </>
              )}
              {draft.level2Label && step === "level3" && (
                <>
                  <ChevronRight className="h-3 w-3" />
                  <span className="text-teal-600 font-medium">{draft.level2Label}</span>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* Condition Comparison Tool — Compare 2–3 conditions side by side
 * Tabs: Overview, Symptoms, Treatments, Financial Benefits, School Rights
 */
import { useState, useMemo } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { conditions } from "@/data/conditions";
import { getConditionHub } from "@/data/conditionsExtended";
import { Search, X, Plus, ChevronRight, CheckCircle, AlertCircle, ArrowRight } from "lucide-react";

type CompareTab = "overview" | "symptoms" | "treatments" | "financial" | "school";

const TABS: { id: CompareTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "symptoms", label: "Symptoms" },
  { id: "treatments", label: "Treatments" },
  { id: "financial", label: "Financial Benefits" },
  { id: "school", label: "School Rights" },
];

const CATEGORY_COLORS: Record<string, string> = {
  neurological: "oklch(0.55 0.15 260)",
  developmental: "oklch(0.48 0.12 192)",
  physical: "oklch(0.55 0.15 140)",
  sensory: "oklch(0.60 0.15 200)",
  "mental-health": "oklch(0.65 0.15 10)",
  genetic: "oklch(0.72 0.15 55)",
  learning: "oklch(0.60 0.15 30)",
};

function ConditionPicker({
  selected,
  onSelect,
  onRemove,
  placeholder,
}: {
  selected: string | null;
  onSelect: (slug: string) => void;
  onRemove: () => void;
  placeholder: string;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() =>
    query.length < 1 ? conditions.slice(0, 12) :
    conditions.filter(c => c.name.toLowerCase().includes(query.toLowerCase())).slice(0, 12),
    [query]
  );

  const condition = selected ? conditions.find(c => c.slug === selected) : null;

  if (condition) {
    const color = CATEGORY_COLORS[condition.category] ?? "oklch(0.48 0.12 192)";
    return (
      <div className="relative rounded-2xl border-2 p-4 flex items-center gap-3" style={{ borderColor: color, backgroundColor: `${color.replace(")", " / 0.06)")}` }}>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ backgroundColor: color }}>
          {condition.name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-bold text-gray-900 text-sm truncate" style={{ fontFamily: "'Playfair Display', serif" }}>{condition.name}</div>
          <div className="text-xs text-gray-500 capitalize">{condition.category.replace("-", " ")}</div>
        </div>
        <button onClick={onRemove} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors flex-shrink-0">
          <X className="h-4 w-4 text-gray-400" />
        </button>
      </div>
    );
  }

  return (
    <div className="relative">
      <div
        className="rounded-2xl border-2 border-dashed border-gray-200 p-4 flex items-center gap-3 cursor-pointer hover:border-gray-300 transition-colors"
        onClick={() => { setOpen(true); setQuery(""); }}
      >
        <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
          <Plus className="h-5 w-5 text-gray-400" />
        </div>
        <span className="text-sm text-gray-400 font-medium">{placeholder}</span>
      </div>
      {open && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden">
          <div className="p-3 border-b border-gray-50">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                autoFocus
                type="text"
                placeholder="Search conditions..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400"
              />
            </div>
          </div>
          <div className="max-h-56 overflow-y-auto py-1">
            {filtered.map(c => (
              <button
                key={c.slug}
                onClick={() => { onSelect(c.slug); setOpen(false); setQuery(""); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left"
              >
                <div className="w-6 h-6 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ backgroundColor: CATEGORY_COLORS[c.category] ?? "oklch(0.48 0.12 192)" }}>
                  {c.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900 truncate">{c.name}</div>
                  <div className="text-xs text-gray-400 capitalize">{c.category.replace("-", " ")}</div>
                </div>
              </button>
            ))}
            {filtered.length === 0 && <p className="text-xs text-gray-400 text-center py-4">No conditions found</p>}
          </div>
          <div className="border-t border-gray-50 p-2">
            <button onClick={() => setOpen(false)} className="w-full text-xs text-gray-400 py-1 hover:text-gray-600 transition-colors">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

function CompareCell({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <div className="p-4 border-b border-gray-50 last:border-0" style={{ borderLeftColor: color, borderLeftWidth: "3px" }}>
      {children}
    </div>
  );
}

export default function ConditionComparePage() {
  const [slots, setSlots] = useState<(string | null)[]>([null, null]);
  const [activeTab, setActiveTab] = useState<CompareTab>("overview");
  const [showThird, setShowThird] = useState(false);

  const selected = slots.filter(Boolean) as string[];
  const conditionObjects = selected.map(s => conditions.find(c => c.slug === s)!).filter(Boolean);
  const hubs = selected.map(s => getConditionHub(s));

  const setSlot = (i: number, slug: string) => {
    const next = [...slots];
    next[i] = slug;
    setSlots(next);
  };
  const clearSlot = (i: number) => {
    const next = [...slots];
    next[i] = null;
    setSlots(next);
  };

  const canCompare = conditionObjects.length >= 2;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <SEO
        title="Condition Comparison Tool — Compare Disabilities Side by Side | Ability Village"
        description="Compare 2–3 disability or special needs conditions side by side. See symptoms, treatments, financial benefits, and school rights for each condition."
        url="https://abilityvillage.com/compare"
      />
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* Hero */}
        <section className="py-16" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <nav className="flex items-center gap-1.5 text-sm mb-6" style={{ color: "oklch(0.65 0.06 192)" }}>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href="/conditions" className="hover:text-white transition-colors">Conditions</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-white">Compare</span>
            </nav>
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full text-white mb-4" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
                New Tool
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Condition Comparison Tool
              </h1>
              <p className="text-gray-300 text-lg leading-relaxed">
                Compare 2–3 conditions side by side — symptoms, treatments, financial benefits, and school rights. Perfect for families navigating a differential diagnosis.
              </p>
            </div>
          </div>
        </section>

        <div className="container py-10">
          {/* Condition pickers */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-8 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">Select Conditions to Compare</h2>
            <div className={`grid gap-4 ${showThird ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"}`}>
              {(showThird ? [0, 1, 2] : [0, 1]).map(i => (
                <ConditionPicker
                  key={i}
                  selected={slots[i] ?? null}
                  onSelect={slug => setSlot(i, slug)}
                  onRemove={() => clearSlot(i)}
                  placeholder={`Choose condition ${i + 1}`}
                />
              ))}
            </div>
            {!showThird && (
              <button
                onClick={() => { setShowThird(true); setSlots(s => [...s, null]); }}
                className="mt-4 flex items-center gap-2 text-sm font-medium transition-colors hover:underline"
                style={{ color: "oklch(0.48 0.12 192)" }}
              >
                <Plus className="h-4 w-4" /> Add a third condition
              </button>
            )}
          </div>

          {/* Comparison table */}
          {canCompare ? (
            <div>
              {/* Tab bar */}
              <div className="flex gap-1 p-1 bg-white rounded-2xl border border-gray-100 shadow-sm mb-6 overflow-x-auto">
                {TABS.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
                      activeTab === tab.id ? "text-white shadow-sm" : "text-gray-500 hover:text-gray-700"
                    }`}
                    style={activeTab === tab.id ? { backgroundColor: "oklch(0.48 0.12 192)" } : {}}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Column headers */}
              <div className={`grid gap-4 mb-4 ${conditionObjects.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
                {conditionObjects.map(c => {
                  const color = CATEGORY_COLORS[c.category] ?? "oklch(0.48 0.12 192)";
                  return (
                    <div key={c.slug} className="bg-white rounded-2xl border border-gray-100 p-4 text-center shadow-sm">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg mx-auto mb-3" style={{ backgroundColor: color }}>
                        {c.name.charAt(0)}
                      </div>
                      <h3 className="font-bold text-gray-900 text-sm mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{c.name}</h3>
                      <span className="text-xs px-2 py-0.5 rounded-full text-white capitalize" style={{ backgroundColor: color }}>
                        {c.category.replace("-", " ")}
                      </span>
                      {c.prevalence && <p className="text-xs text-gray-400 mt-2">{c.prevalence}</p>}
                    </div>
                  );
                })}
              </div>

              {/* Comparison rows */}
              <div className={`grid gap-4 ${conditionObjects.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
                {conditionObjects.map((c, ci) => {
                  const color = CATEGORY_COLORS[c.category] ?? "oklch(0.48 0.12 192)";
                  const hub = hubs[ci];
                  return (
                    <div key={c.slug} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                      {activeTab === "overview" && (
                        <CompareCell color={color}>
                          <p className="text-sm text-gray-700 leading-relaxed">{c.overview.slice(0, 300)}{c.overview.length > 300 ? "…" : ""}</p>
                          {c.icdCode && <p className="text-xs text-gray-400 mt-3">ICD-10: <span className="font-mono">{c.icdCode}</span></p>}
                          {c.alsoKnownAs && c.alsoKnownAs.length > 0 && (
                            <p className="text-xs text-gray-400 mt-1">Also known as: {c.alsoKnownAs.join(", ")}</p>
                          )}
                          <Link href={`/conditions/${c.slug}`} className="inline-flex items-center gap-1 text-xs font-semibold mt-3 hover:underline" style={{ color }}>
                            Full {c.name} Guide <ArrowRight className="h-3 w-3" />
                          </Link>
                        </CompareCell>
                      )}
                      {activeTab === "symptoms" && (
                        <CompareCell color={color}>
                          <ul className="space-y-2">
                            {c.symptoms.map(s => (
                              <li key={s} className="flex items-start gap-2 text-sm text-gray-700">
                                <CheckCircle className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color }} />
                                {s}
                              </li>
                            ))}
                          </ul>
                        </CompareCell>
                      )}
                      {activeTab === "treatments" && (
                        <CompareCell color={color}>
                          <ul className="space-y-2">
                            {c.treatments.map(t => (
                              <li key={t} className="flex items-start gap-2 text-sm text-gray-700">
                                <CheckCircle className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color }} />
                                {t}
                              </li>
                            ))}
                          </ul>
                        </CompareCell>
                      )}
                      {activeTab === "financial" && (
                        <CompareCell color={color}>
                          {hub?.financialBenefits && hub.financialBenefits.length > 0 ? (
                            <ul className="space-y-2">
                              {hub.financialBenefits.slice(0, 6).map(b => (
                                <li key={b.title} className="text-sm">
                                  <span className="font-semibold text-gray-900">{b.title}</span>
                                  {b.region && <span className="text-xs text-gray-500 ml-1">{b.region}</span>}
                                  {b.description && <p className="text-xs text-gray-500 mt-0.5">{b.description.slice(0, 120)}</p>}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <div className="flex items-center gap-2 text-sm text-gray-400">
                              <AlertCircle className="h-4 w-4 flex-shrink-0" />
                              <span>See <Link href={`/conditions/${c.slug}`} className="underline hover:no-underline" style={{ color }}>full {c.name} guide</Link> for financial benefits.</span>
                            </div>
                          )}
                          <Link href="/funding" className="inline-flex items-center gap-1 text-xs font-semibold mt-3 hover:underline" style={{ color }}>
                            Funding Hub <ArrowRight className="h-3 w-3" />
                          </Link>
                        </CompareCell>
                      )}
                      {activeTab === "school" && (
                        <CompareCell color={color}>
                          {hub?.schoolRights && hub.schoolRights.length > 0 ? (
                            <ul className="space-y-2">
                              {hub.schoolRights.slice(0, 6).map(r => (
                                <li key={r.title} className="text-sm">
                                  <span className="font-semibold text-gray-900">{r.title}</span>
                                  {r.description && <p className="text-xs text-gray-500 mt-0.5">{r.description.slice(0, 120)}</p>}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <div className="flex flex-col gap-2">
                              <div className="flex items-start gap-2 text-sm text-gray-700">
                                <CheckCircle className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color }} />
                                IDEA — Free Appropriate Public Education
                              </div>
                              <div className="flex items-start gap-2 text-sm text-gray-700">
                                <CheckCircle className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color }} />
                                IEP or 504 Plan eligibility
                              </div>
                              <div className="flex items-start gap-2 text-sm text-gray-700">
                                <CheckCircle className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color }} />
                                Least Restrictive Environment
                              </div>
                              <Link href="/education/iep" className="inline-flex items-center gap-1 text-xs font-semibold mt-1 hover:underline" style={{ color }}>
                                IEP Guide <ArrowRight className="h-3 w-3" />
                              </Link>
                            </div>
                          )}
                        </CompareCell>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Bottom CTA */}
              <div className="mt-8 p-6 rounded-2xl text-center" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
                <p className="text-white font-semibold mb-2">Need help finding the right professionals?</p>
                <p className="text-gray-400 text-sm mb-4">Search our directory of 29,000+ verified specialists across all conditions.</p>
                <Link href="/directory" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.72 0.15 55)", color: "white" }}>
                  Search Directory <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ) : (
            /* Empty state */
            <div className="text-center py-20 text-gray-400">
              <div className="text-6xl mb-4">⚖️</div>
              <h3 className="text-xl font-bold text-gray-700 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Select at least 2 conditions to compare</h3>
              <p className="text-sm max-w-md mx-auto">Use the pickers above to choose conditions. You can compare symptoms, treatments, financial benefits, and school rights side by side.</p>
              <div className="mt-8 flex flex-wrap gap-2 justify-center">
                {["autism-spectrum-disorder", "adhd", "down-syndrome", "cerebral-palsy", "dyslexia", "anxiety-disorders"].map(slug => {
                  const c = conditions.find(x => x.slug === slug);
                  if (!c) return null;
                  return (
                    <button
                      key={slug}
                      onClick={() => {
                        const emptyIdx = slots.findIndex(s => !s);
                        if (emptyIdx !== -1) setSlot(emptyIdx, slug);
                      }}
                      className="px-3 py-1.5 rounded-full text-sm font-medium bg-white border border-gray-200 text-gray-700 hover:border-teal-400 hover:text-teal-700 transition-colors"
                    >
                      {c.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

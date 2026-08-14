/* Ability Village — Conditions A–Z Index Page
   Design: Grounded Warmth — Playfair Display + DM Sans, teal/orange palette
   Superior editorial layout: A–Z index bar, category stats, rich condition cards,
   live search, category filters, prevalence badges, ICD-10 codes
*/
import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import {
  Brain, Heart, Dna, Eye, BookOpen, Zap, Activity,
  Search, X, ChevronRight
} from "lucide-react";
import {
  conditions,
  CONDITION_CATEGORIES,
  CATEGORY_LABELS,
  type Condition
} from "@/data/conditions";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";


function ConditionsSEO() {
  useEffect(() => {
    document.title = `Conditions A–Z — ${conditions.length} Disabilities & Special Needs | Ability Village`;
    const setMeta = (name: string, content: string, prop = false) => {
      const attr = prop ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) { el = document.createElement("meta"); el.setAttribute(attr, name); document.head.appendChild(el); }
      el.setAttribute("content", content);
    };
    setMeta("description", `Browse ${conditions.length} disabilities, special needs, and health conditions A–Z. Find symptoms, diagnosis, treatments, and support organizations across USA, Canada, UK, and Europe.`);
    setMeta("og:title", "Conditions A–Z | Ability Village", true);
    setMeta("og:description", `Browse ${conditions.length} conditions with symptoms, diagnosis, treatment options, and regional support resources.`, true);
    return () => { document.title = "Ability Village — Your Trusted Source for Disability & Special Needs Support"; };
  }, []);
  return null;
}

const CATEGORY_META: Record<Condition["category"], {
  icon: React.ReactNode;
  color: string;
  bg: string;
  border: string;
  description: string;
  emoji: string;
}> = {
  neurological: { icon: <Brain className="h-5 w-5" />, color: "oklch(0.45 0.18 260)", bg: "oklch(0.97 0.02 260)", border: "oklch(0.88 0.06 260)", description: "Conditions affecting the brain, spinal cord, and nervous system.", emoji: "🧠" },
  developmental: { icon: <Zap className="h-5 w-5" />, color: "oklch(0.48 0.12 192)", bg: "oklch(0.97 0.02 192)", border: "oklch(0.88 0.06 192)", description: "Conditions that affect development, learning, and daily functioning.", emoji: "🌱" },
  physical: { icon: <Activity className="h-5 w-5" />, color: "oklch(0.45 0.14 140)", bg: "oklch(0.97 0.02 140)", border: "oklch(0.88 0.06 140)", description: "Conditions affecting the body's physical structure and mobility.", emoji: "💪" },
  sensory: { icon: <Eye className="h-5 w-5" />, color: "oklch(0.50 0.16 55)", bg: "oklch(0.97 0.02 55)", border: "oklch(0.88 0.06 55)", description: "Conditions affecting sight, hearing, and sensory processing.", emoji: "👁" },
  "mental-health": { icon: <Heart className="h-5 w-5" />, color: "oklch(0.48 0.16 310)", bg: "oklch(0.97 0.02 310)", border: "oklch(0.88 0.06 310)", description: "Mental health conditions affecting mood, thinking, and behavior.", emoji: "💙" },
  genetic: { icon: <Dna className="h-5 w-5" />, color: "oklch(0.50 0.18 25)", bg: "oklch(0.97 0.02 25)", border: "oklch(0.88 0.06 25)", description: "Conditions caused by chromosomal or genetic variations.", emoji: "🧬" },
  learning: { icon: <BookOpen className="h-5 w-5" />, color: "oklch(0.50 0.16 80)", bg: "oklch(0.97 0.02 80)", border: "oklch(0.88 0.06 80)", description: "Conditions affecting how people learn, read, write, and process information.", emoji: "📚" }
};

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function ConditionsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Condition["category"] | "all">("all");
  const [activeLetter, setActiveLetter] = useState<string | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const cat = CONDITION_CATEGORIES.find(c => c === hash);
      if (cat) setActiveCategory(cat);
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    }
  }, []);

  const letterMap = ALPHABET.reduce<Record<string, boolean>>((acc, letter) => {
    acc[letter] = conditions.some(c => c.name.toUpperCase().startsWith(letter));
    return acc;
  }, {});

  const filtered = conditions.filter(c => {
    const matchSearch = !searchQuery ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.alsoKnownAs ?? []).some(a => a.toLowerCase().includes(searchQuery.toLowerCase())) ||
      c.overview.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory = activeCategory === "all" || c.category === activeCategory;
    const matchLetter = !activeLetter || c.name.toUpperCase().startsWith(activeLetter);
    return matchSearch && matchCategory && matchLetter;
  });

  const groupedByCategory = CONDITION_CATEGORIES.reduce<Record<string, Condition[]>>((acc, cat) => {
    const catConditions = filtered.filter(c => c.category === cat).sort((a, b) => a.name.localeCompare(b.name));
    if (catConditions.length > 0) acc[cat] = catConditions;
    return acc;
  }, {});

  const totalConditions = conditions.length;
  const categoryCounts = CONDITION_CATEGORIES.reduce<Record<string, number>>((acc, cat) => {
    acc[cat] = conditions.filter(c => c.category === cat).length;
    return acc;
  }, {});

  const clearFilters = () => { setSearchQuery(""); setActiveCategory("all"); setActiveLetter(null); };
  const hasFilters = searchQuery || activeCategory !== "all" || activeLetter;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <SEO
        title="Conditions A–Z"
        description={`Browse ${conditions.length} disability and special needs conditions. Find detailed guides, therapies, financial benefits, school rights, and community resources for each condition.`}
        url="/conditions"
        keywords="disability conditions, autism, ADHD, down syndrome, cerebral palsy, special needs conditions list"
      />
      <ConditionsSEO />
      <Header />

      {/* Hero */}
      <div className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, oklch(0.22 0.06 240) 0%, oklch(0.35 0.12 192) 100%)" }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <nav className="flex items-center gap-2 text-sm text-white/60 mb-5">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white">Conditions A–Z</span>
          </nav>
          <div className="flex flex-col md:flex-row md:items-end gap-8">
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                Conditions A–Z
              </h1>
              <p className="text-white/80 text-lg max-w-xl leading-relaxed">
                Comprehensive information on {totalConditions} disabilities and special needs — symptoms, diagnosis, treatment options, and support organizations across four countries.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 flex-shrink-0">
              {[{ value: `${totalConditions}`, label: "Conditions" }, { value: "7", label: "Categories" }, { value: "4", label: "Countries" }].map(s => (
                <div key={s.label} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-white">{s.value}</div>
                  <div className="text-white/60 text-xs mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Search + Filter Bar */}
      <div className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                ref={searchRef}
                type="text"
                placeholder="Search conditions, symptoms, or aliases..."
                value={searchQuery}
                onChange={e => { setSearchQuery(e.target.value); setActiveLetter(null); }}
                className="w-full pl-9 pr-8 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-400 bg-gray-50"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide pb-0.5">
              <button onClick={() => setActiveCategory("all")} className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${activeCategory === "all" ? "text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`} style={activeCategory === "all" ? { backgroundColor: "oklch(0.22 0.06 240)" } : {}}>
                All ({totalConditions})
              </button>
              {CONDITION_CATEGORIES.map(cat => {
                const meta = CATEGORY_META[cat];
                return (
                  <button key={cat} onClick={() => { setActiveCategory(cat); setActiveLetter(null); }} className={`flex-shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${activeCategory === cat ? "text-white" : "text-gray-600 hover:bg-gray-100"}`} style={activeCategory === cat ? { backgroundColor: meta.color } : { backgroundColor: "oklch(0.96 0.002 286)" }}>
                    <span>{meta.emoji}</span>
                    {CATEGORY_LABELS[cat]} ({categoryCounts[cat]})
                  </button>
                );
              })}
              {hasFilters && (
                <button onClick={clearFilters} className="flex-shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-red-50 text-red-600 hover:bg-red-100 transition-all">
                  <X className="h-3 w-3" /> Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">

        {/* A–Z Index Bar */}
        {!searchQuery && activeCategory === "all" && (
          <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-8 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Jump to letter</span>
              {activeLetter && (
                <button onClick={() => setActiveLetter(null)} className="text-xs text-teal-600 font-semibold hover:underline ml-auto">
                  Show all →
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ALPHABET.map(letter => (
                <button
                  key={letter}
                  onClick={() => setActiveLetter(activeLetter === letter ? null : letter)}
                  disabled={!letterMap[letter]}
                  className={`w-9 h-9 rounded-xl text-sm font-bold transition-all ${
                    activeLetter === letter ? "text-white shadow-sm" :
                    letterMap[letter] ? "bg-gray-100 text-gray-700 hover:bg-teal-50 hover:text-teal-700" :
                    "bg-gray-50 text-gray-300 cursor-not-allowed"
                  }`}
                  style={activeLetter === letter ? { backgroundColor: "oklch(0.48 0.12 192)" } : {}}
                >
                  {letter}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Category Overview Cards (when no filters) */}
        {!hasFilters && (
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-10">
            {CONDITION_CATEGORIES.map(cat => {
              const meta = CATEGORY_META[cat];
              return (
                <button key={cat} onClick={() => setActiveCategory(cat)} className="flex flex-col items-center gap-2 p-4 rounded-2xl border-2 hover:shadow-md transition-all text-center" style={{ backgroundColor: meta.bg, borderColor: meta.border }}>
                  <span className="text-2xl">{meta.emoji}</span>
                  <div className="font-bold text-xs leading-tight" style={{ color: meta.color }}>{CATEGORY_LABELS[cat]}</div>
                  <div className="text-2xl font-bold" style={{ color: meta.color }}>{categoryCounts[cat]}</div>
                  <div className="text-xs text-gray-500">conditions</div>
                </button>
              );
            })}
          </div>
        )}

        {/* Results count when filtering */}
        {hasFilters && (
          <div className="mb-6">
            <p className="text-sm text-gray-600">
              Showing <strong>{filtered.length}</strong> of {totalConditions} conditions
              {searchQuery && <> matching "<em>{searchQuery}</em>"</>}
              {activeCategory !== "all" && <> in <em>{CATEGORY_LABELS[activeCategory]}</em></>}
              {activeLetter && <> starting with <em>{activeLetter}</em></>}
            </p>
          </div>
        )}

        {/* No results */}
        {filtered.length === 0 && (
          <div className="text-center py-20">
            <Search className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-bold text-gray-700 mb-2">No conditions found</h3>
            <p className="text-gray-500 mb-4">Try a different search term or clear the filters.</p>
            <button onClick={clearFilters} className="px-5 py-2.5 rounded-xl text-white font-semibold text-sm" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
              Clear Filters
            </button>
          </div>
        )}

        {/* Condition Cards — grouped by category */}
        <div className="space-y-12">
          {Object.entries(groupedByCategory).map(([cat, catConditions]) => {
            const category = cat as Condition["category"];
            const meta = CATEGORY_META[category];

            const byLetter = catConditions.reduce<Record<string, Condition[]>>((acc, c) => {
              const letter = c.name[0].toUpperCase();
              if (!acc[letter]) acc[letter] = [];
              acc[letter].push(c);
              return acc;
            }, {});

            return (
              <section key={cat} id={cat} className="scroll-mt-24">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0" style={{ backgroundColor: meta.color }}>
                    {meta.icon}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {CATEGORY_LABELS[category]}
                      <span className="ml-2 text-sm font-normal text-gray-400">({catConditions.length} conditions)</span>
                    </h2>
                    <p className="text-sm text-gray-500">{meta.description}</p>
                  </div>
                </div>

                {Object.entries(byLetter).sort(([a], [b]) => a.localeCompare(b)).map(([letter, letterConditions]) => (
                  <div key={letter} id={`letter-${letter}`} className="mb-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ backgroundColor: meta.color }}>
                        {letter}
                      </div>
                      <div className="flex-1 h-px bg-gray-100" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {letterConditions.map(condition => (
                        <Link key={condition.slug} href={`/conditions/${condition.slug}`} className="group flex flex-col bg-white rounded-xl border border-gray-100 p-4 hover:shadow-md hover:border-gray-200 transition-all">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="font-bold text-gray-900 text-sm leading-tight group-hover:text-gray-700 transition-colors">
                              {condition.name}
                            </h3>
                            <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-gray-500 flex-shrink-0 mt-0.5 transition-colors" />
                          </div>
                          {condition.alsoKnownAs && condition.alsoKnownAs.length > 0 && (
                            <p className="text-xs text-gray-400 mb-2 truncate">{condition.alsoKnownAs.slice(0, 2).join(" · ")}</p>
                          )}
                          <p className="text-xs text-gray-600 leading-relaxed line-clamp-2 flex-1 mb-3">
                            {condition.overview.slice(0, 120)}…
                          </p>
                          <div className="flex items-center justify-between gap-2 mt-auto pt-2 border-t border-gray-50">
                            <span className="text-xs text-gray-400 truncate flex-1">{condition.prevalence}</span>
                            {condition.icdCode && (
                              <span className="text-xs font-mono font-semibold px-1.5 py-0.5 rounded flex-shrink-0" style={{ backgroundColor: meta.bg, color: meta.color }}>
                                {condition.icdCode}
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {condition.symptoms.slice(0, 2).map(s => (
                              <span key={s} className="text-xs px-2 py-0.5 rounded-full truncate max-w-[140px]" style={{ backgroundColor: meta.bg, color: meta.color }}>
                                {s.length > 28 ? s.slice(0, 28) + "…" : s}
                              </span>
                            ))}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </section>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 rounded-2xl p-8 text-center" style={{ background: "linear-gradient(135deg, oklch(0.22 0.06 240) 0%, oklch(0.35 0.12 192) 100%)" }}>
          <h2 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            Can't find what you're looking for?
          </h2>
          <p className="text-white/80 mb-6 max-w-lg mx-auto">
            Search our directory of 29,000+ verified professionals and organizations across the USA, Canada, UK, and Europe.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="/directory" className="px-6 py-3 rounded-xl bg-white font-bold text-sm hover:shadow-lg transition-all" style={{ color: "oklch(0.35 0.12 192)" }}>
              Search Directory
            </Link>
            <Link href="/crisis" className="px-6 py-3 rounded-xl border-2 border-white/40 text-white font-bold text-sm hover:bg-white/10 transition-all">
              Crisis Support
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

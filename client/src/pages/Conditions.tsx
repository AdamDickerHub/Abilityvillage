/* AbilityHub Conditions A–Z Page
   Design: Grounded Warmth — Playfair Display + DM Sans, teal/orange palette
   Displays all 117 conditions from conditions.ts, grouped by category with anchor links
*/
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import {
  Brain, Heart, Dna, Eye, BookOpen, Zap, Activity,
  ArrowRight, Search, X, ChevronRight
} from "lucide-react";
import {
  conditions,
  CONDITION_CATEGORIES,
  CATEGORY_LABELS,
  type Condition
} from "@/data/conditions";

const CATEGORY_META: Record<Condition["category"], {
  icon: React.ReactNode;
  color: string;
  bg: string;
  border: string;
  description: string;
  emoji: string;
}> = {
  neurological: {
    icon: <Brain className="h-5 w-5" />,
    color: "oklch(0.45 0.18 260)",
    bg: "oklch(0.97 0.02 260)",
    border: "oklch(0.88 0.06 260)",
    description: "Conditions affecting the brain, spinal cord, and nervous system.",
    emoji: "🧠"
  },
  developmental: {
    icon: <Zap className="h-5 w-5" />,
    color: "oklch(0.48 0.12 192)",
    bg: "oklch(0.97 0.02 192)",
    border: "oklch(0.88 0.06 192)",
    description: "Conditions that affect development, learning, and daily functioning.",
    emoji: "⚡"
  },
  physical: {
    icon: <Activity className="h-5 w-5" />,
    color: "oklch(0.52 0.14 145)",
    bg: "oklch(0.97 0.02 145)",
    border: "oklch(0.88 0.06 145)",
    description: "Conditions affecting mobility, strength, and physical function.",
    emoji: "🏃"
  },
  sensory: {
    icon: <Eye className="h-5 w-5" />,
    color: "oklch(0.55 0.16 55)",
    bg: "oklch(0.97 0.02 55)",
    border: "oklch(0.88 0.06 55)",
    description: "Conditions affecting vision, hearing, and sensory processing.",
    emoji: "👁️"
  },
  "mental-health": {
    icon: <Heart className="h-5 w-5" />,
    color: "oklch(0.52 0.18 350)",
    bg: "oklch(0.97 0.02 350)",
    border: "oklch(0.88 0.06 350)",
    description: "Mental health conditions, mood disorders, and psychological wellbeing.",
    emoji: "💙"
  },
  genetic: {
    icon: <Dna className="h-5 w-5" />,
    color: "oklch(0.50 0.16 300)",
    bg: "oklch(0.97 0.02 300)",
    border: "oklch(0.88 0.06 300)",
    description: "Genetic, chromosomal, and inherited conditions.",
    emoji: "🧬"
  },
  learning: {
    icon: <BookOpen className="h-5 w-5" />,
    color: "oklch(0.55 0.16 75)",
    bg: "oklch(0.97 0.02 75)",
    border: "oklch(0.88 0.06 75)",
    description: "Learning differences, dyslexia, dyscalculia, and related conditions.",
    emoji: "📚"
  }
};

function ConditionCard({ condition }: { condition: Condition }) {
  const meta = CATEGORY_META[condition.category];
  return (
    <Link href={`/conditions/${condition.slug}`}>
      <div
        className="group p-5 rounded-xl border bg-white hover:shadow-md transition-all duration-200 cursor-pointer h-full flex flex-col"
        style={{ borderColor: meta.border }}
      >
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{ backgroundColor: meta.bg, color: meta.color }}
          >
            {meta.icon}
            {CATEGORY_LABELS[condition.category]}
          </span>
          {condition.prevalence && (
            <span className="text-xs text-gray-400 truncate max-w-[120px]">{condition.prevalence}</span>
          )}
        </div>

        <h3
          className="font-bold text-base leading-tight mb-2"
          style={{ fontFamily: "'Playfair Display', serif", color: meta.color }}
        >
          {condition.name}
        </h3>

        {condition.alsoKnownAs && condition.alsoKnownAs.length > 0 && (
          <p className="text-xs text-gray-400 mb-2 italic">
            Also: {condition.alsoKnownAs.slice(0, 3).join(", ")}
          </p>
        )}

        <p className="text-sm text-gray-600 leading-relaxed flex-1 line-clamp-3 mb-4">
          {condition.overview}
        </p>

        {condition.symptoms && condition.symptoms.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {condition.symptoms.slice(0, 2).map((s, i) => (
              <span
                key={i}
                className="text-xs px-2 py-0.5 rounded-full"
                style={{ backgroundColor: meta.bg, color: meta.color }}
              >
                {s.length > 35 ? s.slice(0, 35) + "…" : s}
              </span>
            ))}
          </div>
        )}

        <div
          className="flex items-center gap-1 text-xs font-semibold mt-auto pt-3 border-t"
          style={{ color: meta.color, borderColor: meta.border }}
        >
          Learn more <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}

export default function ConditionsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Condition["category"] | "all">("all");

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

  const filteredConditions = conditions.filter(c => {
    const matchCat = activeCategory === "all" || c.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchSearch = !q ||
      c.name.toLowerCase().includes(q) ||
      c.overview.toLowerCase().includes(q) ||
      (c.alsoKnownAs ?? []).some(a => a.toLowerCase().includes(q)) ||
      c.symptoms.some(s => s.toLowerCase().includes(q));
    return matchCat && matchSearch;
  });

  const groupedByCategory = CONDITION_CATEGORIES.map(cat => ({
    cat,
    items: filteredConditions.filter(c => c.category === cat)
  })).filter(g => g.items.length > 0);

  return (
    <PageLayout
      title="Conditions A–Z"
      subtitle={`Comprehensive guides for ${conditions.length}+ disabilities and special needs conditions — symptoms, causes, treatments, and support resources across the USA, Canada, UK, and Europe.`}
      heroImage="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&q=80"
      heroColor="oklch(0.55 0.15 260)"
      badge={`${conditions.length} Conditions Covered`}
      breadcrumb={[{ label: "Conditions", href: "/conditions" }]}
    >
      <div className="py-10">
        <div className="container">

          {/* Sticky search + category filter */}
          <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-gray-100 -mx-4 px-4 py-4 mb-8 shadow-sm">
            <div className="flex flex-col gap-3 max-w-5xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder={`Search ${conditions.length} conditions — name, symptom, or keyword…`}
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white shadow-sm"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2">
                    <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                  </button>
                )}
              </div>
              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => setActiveCategory("all")}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
                    activeCategory === "all"
                      ? "bg-gray-900 text-white border-gray-900"
                      : "border-gray-200 text-gray-600 hover:border-gray-400 bg-white"
                  }`}
                >
                  All ({conditions.length})
                </button>
                {CONDITION_CATEGORIES.map(cat => {
                  const meta = CATEGORY_META[cat];
                  const count = conditions.filter(c => c.category === cat).length;
                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat === activeCategory ? "all" : cat)}
                      className="text-xs font-semibold px-3 py-1.5 rounded-full border transition-all"
                      style={
                        activeCategory === cat
                          ? { backgroundColor: meta.color, color: "white", borderColor: meta.color }
                          : { backgroundColor: meta.bg, color: meta.color, borderColor: meta.border }
                      }
                    >
                      {meta.emoji} {CATEGORY_LABELS[cat]} ({count})
                    </button>
                  );
                })}
              </div>
              {searchQuery && (
                <p className="text-xs text-gray-500">
                  {filteredConditions.length} result{filteredConditions.length !== 1 ? "s" : ""} for &ldquo;{searchQuery}&rdquo;
                </p>
              )}
            </div>
          </div>

          {/* No results */}
          {filteredConditions.length === 0 && (
            <div className="text-center py-20">
              <Brain className="h-12 w-12 text-gray-200 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-700 mb-2">No conditions found</h3>
              <p className="text-gray-500 text-sm mb-4">Try a different search term or clear the filter.</p>
              <button
                onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}
                className="text-sm text-teal-600 hover:underline"
              >Clear filters</button>
            </div>
          )}

          {/* Category sections */}
          {groupedByCategory.map(({ cat, items }) => {
            const meta = CATEGORY_META[cat];
            return (
              <section key={cat} id={cat} className="mb-14 scroll-mt-32">
                <div
                  className="flex items-center gap-4 mb-6 p-5 rounded-2xl"
                  style={{ backgroundColor: meta.bg, borderLeft: `4px solid ${meta.color}` }}
                >
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-white"
                    style={{ backgroundColor: meta.color }}
                  >
                    {meta.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h2
                        className="text-2xl font-bold"
                        style={{ fontFamily: "'Playfair Display', serif", color: meta.color }}
                      >
                        {meta.emoji} {CATEGORY_LABELS[cat]} Conditions
                      </h2>
                      <span
                        className="text-xs font-bold px-2.5 py-1 rounded-full text-white"
                        style={{ backgroundColor: meta.color }}
                      >
                        {items.length} conditions
                      </span>
                    </div>
                    <p className="text-sm mt-1" style={{ color: meta.color }}>
                      {meta.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {items.map(condition => (
                    <ConditionCard key={condition.slug} condition={condition} />
                  ))}
                </div>
              </section>
            );
          })}

          {/* Jump nav */}
          {activeCategory === "all" && !searchQuery && (
            <div className="mt-8 p-6 bg-gray-50 rounded-2xl border border-gray-100">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                Jump to Category
              </h3>
              <div className="flex flex-wrap gap-3">
                {CONDITION_CATEGORIES.map(cat => {
                  const meta = CATEGORY_META[cat];
                  const count = conditions.filter(c => c.category === cat).length;
                  return (
                    <a
                      key={cat}
                      href={`#${cat}`}
                      onClick={e => {
                        e.preventDefault();
                        document.getElementById(cat)?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl border font-medium text-sm transition-all hover:-translate-y-0.5 hover:shadow-sm"
                      style={{ backgroundColor: meta.bg, color: meta.color, borderColor: meta.border }}
                    >
                      {meta.emoji} {CATEGORY_LABELS[cat]}
                      <span className="text-xs opacity-70">({count})</span>
                      <ChevronRight className="h-3.5 w-3.5 opacity-50" />
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {/* CTA */}
          <div
            className="mt-14 p-8 rounded-2xl text-center text-white"
            style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192) 0%, oklch(0.45 0.18 260) 100%)" }}
          >
            <h3
              className="text-2xl font-bold mb-3"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Can&rsquo;t find what you&rsquo;re looking for?
            </h3>
            <p className="text-white/85 mb-6 max-w-lg mx-auto">
              Our directory connects you with verified professionals and organizations specializing in any condition — across the USA, Canada, UK, and Europe.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/directory"
                className="px-6 py-3 rounded-xl bg-white font-semibold text-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                style={{ color: "oklch(0.48 0.12 192)" }}
              >
                Search the Directory
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>

        </div>
      </div>
    </PageLayout>
  );
}

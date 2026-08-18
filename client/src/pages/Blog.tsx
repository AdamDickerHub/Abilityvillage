/**
 * Ability Village — Blog / News & Resources
 * Redesigned: sidebar category nav, no horizontal scroll, cleaner title
 */
import { useEffect, useState } from "react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NewsletterSignup from "@/components/NewsletterSignup";
import {
  BookOpen,
  Clock,
  ChevronRight,
  ChevronLeft,
  Search,
  ArrowRight,
  Loader2,
  AlertCircle,
  Rss,
  Tag,
  TrendingUp,
} from "lucide-react";
import SEO from "@/components/SEO";

const PAGE_SIZE = 9;

const CATEGORIES = [
  { value: "all", label: "All Articles", icon: "📰" },
  { value: "advocacy", label: "Advocacy", icon: "✊" },
  { value: "legislation", label: "Legislation", icon: "⚖️" },
  { value: "research", label: "Research", icon: "🔬" },
  { value: "technology", label: "Assistive Technology", icon: "💻" },
  { value: "caregiving", label: "Caregiving", icon: "🤝" },
  { value: "education", label: "Education", icon: "🎓" },
  { value: "health", label: "Health & Wellness", icon: "❤️" },
  { value: "community", label: "Community", icon: "👥" },
  { value: "veterans", label: "Veterans", icon: "🎖️" },
  { value: "foster_care", label: "Foster Care", icon: "🏠" },
];

const CATEGORY_COLORS: Record<string, string> = {
  advocacy: "oklch(0.48 0.12 192)",
  legislation: "oklch(0.45 0.12 260)",
  research: "oklch(0.55 0.15 260)",
  technology: "oklch(0.48 0.12 192)",
  caregiving: "oklch(0.55 0.15 140)",
  education: "oklch(0.60 0.15 200)",
  health: "oklch(0.55 0.15 140)",
  community: "oklch(0.72 0.15 55)",
  veterans: "oklch(0.45 0.12 260)",
  foster_care: "oklch(0.65 0.15 10)",
};

function formatDate(date: Date | string | null | undefined): string {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading, error } = trpc.blog.getPosts.useQuery(
    { category: activeCategory === "all" ? undefined : activeCategory, page, pageSize: PAGE_SIZE },
    { staleTime: 60_000 }
  );

  const posts = data?.posts ?? [];
  const totalPosts = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalPosts / PAGE_SIZE));
  const categoryCounts = data?.categoryCounts ?? {};
  const availableCategories = CATEGORIES.filter(category => category.value === "all" || (categoryCounts[category.value] ?? 0) > 0);

  useEffect(() => {
    if (activeCategory !== "all" && (categoryCounts[activeCategory] ?? 0) === 0) {
      setActiveCategory("all");
      setPage(1);
    }
  }, [activeCategory, categoryCounts]);

  const filtered = posts.filter(post => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      post.title.toLowerCase().includes(q) ||
      (post.excerpt ?? "").toLowerCase().includes(q) ||
      (post.tags ?? "").toLowerCase().includes(q)
    );
  });

  const featured = page === 1 && !searchQuery.trim() && activeCategory === "all" ? filtered[0] : undefined;
  const rest = featured ? filtered.slice(1) : filtered;

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setPage(1);
    setSearchQuery("");
  };

  const activeCategoryLabel = CATEGORIES.find(c => c.value === activeCategory)?.label ?? "All Articles";

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <SEO
        title="Ability Village Blog — Disability News & Resources"
        description="Expert articles on advocacy, legislation, caregiving, assistive technology, and community resources for the disability and special needs community."
        url="/blog"
      />
      <Header />
      <main className="flex-1 pt-[88px]">

        {/* ── HERO ── */}
        <section className="py-14 px-4" style={{ background: "linear-gradient(135deg, oklch(0.20 0.07 240) 0%, oklch(0.26 0.09 200) 100%)" }}>
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-2 text-sm mb-5" style={{ color: "oklch(0.65 0.06 192)" }}>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-white">Blog</span>
            </div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                    <Rss className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>
                    Ability Village Blog
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                  News, Guides & Resources
                </h1>
                <p className="text-base max-w-xl leading-relaxed" style={{ color: "oklch(0.78 0.04 240)" }}>
                  Practical articles on advocacy, legislation, caregiving, assistive technology, and community resources — written to help families, caregivers, and professionals take informed next steps.
                </p>
              </div>
              {/* Search */}
              <div className="relative w-full md:w-80 flex-shrink-0">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={e => { setSearchQuery(e.target.value); setPage(1); }}
                  className="w-full pl-9 pr-4 py-3 rounded-xl bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 shadow-md"
                  style={{ outlineColor: "oklch(0.48 0.12 192)" }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── MAIN LAYOUT: Sidebar + Content ── */}
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="flex gap-8 items-start">

            {/* ── SIDEBAR ── */}
            <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-[100px]">
              {/* Categories */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-5">
                <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
                  <Tag className="w-4 h-4" style={{ color: "oklch(0.48 0.12 192)" }} />
                  <span className="font-bold text-sm text-gray-800">Browse by Category</span>
                </div>
                <nav className="py-2">
                  {availableCategories.map(cat => (
                    <button
                      key={cat.value}
                      onClick={() => handleCategoryChange(cat.value)}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-all duration-150 text-left"
                      style={{
                        backgroundColor: activeCategory === cat.value ? "oklch(0.48 0.12 192 / 0.08)" : "transparent",
                        color: activeCategory === cat.value ? "oklch(0.48 0.12 192)" : "oklch(0.35 0.02 240)",
                        fontWeight: activeCategory === cat.value ? "600" : "400",
                        borderLeft: activeCategory === cat.value ? "3px solid oklch(0.48 0.12 192)" : "3px solid transparent",
                      }}
                    >
                      <span className="text-base leading-none">{cat.icon}</span>
                      <span className="flex-1 leading-snug">{cat.label}</span>
                      {cat.value !== "all" && <span className="text-xs opacity-70">{categoryCounts[cat.value]}</span>}
                      {activeCategory === cat.value && (
                        <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
                      )}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Trending / Quick Links */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-5">
                <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" style={{ color: "oklch(0.72 0.15 55)" }} />
                  <span className="font-bold text-sm text-gray-800">Popular Topics</span>
                </div>
                <div className="p-4 flex flex-wrap gap-2">
                  {["IEP Rights", "SSI Benefits", "Autism Support", "ADHD Tips", "VA Benefits", "Foster Care", "AAC Devices", "Respite Care"].map(tag => (
                    <button
                      key={tag}
                      onClick={() => { setSearchQuery(tag); setActiveCategory("all"); setPage(1); }}
                      className="px-2.5 py-1 rounded-full text-xs font-medium border border-gray-200 text-gray-600 hover:border-teal-400 hover:text-teal-700 transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Newsletter CTA */}
              <div className="rounded-2xl p-5 text-white" style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192) 0%, oklch(0.38 0.12 220) 100%)" }}>
                <h3 className="font-bold text-sm mb-1">Get Weekly Updates</h3>
                <p className="text-xs text-white/80 mb-3 leading-relaxed">New articles, resources, and community news delivered to your inbox.</p>
                <Link href="/#newsletter" className="block text-center py-2 rounded-lg bg-white text-xs font-semibold transition-colors hover:bg-gray-50" style={{ color: "oklch(0.48 0.12 192)" }}>
                  Subscribe Free →
                </Link>
              </div>
            </aside>

            {/* ── CONTENT AREA ── */}
            <div className="flex-1 min-w-0">

              {/* Mobile category pills — no scrollbar, wraps instead */}
              <div className="lg:hidden flex flex-wrap gap-2 mb-6">
                {availableCategories.map(cat => (
                  <button
                    key={cat.value}
                    onClick={() => handleCategoryChange(cat.value)}
                    className="px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200"
                    style={{
                      backgroundColor: activeCategory === cat.value ? "oklch(0.48 0.12 192)" : "white",
                      color: activeCategory === cat.value ? "white" : "oklch(0.45 0.02 240)",
                      border: activeCategory === cat.value ? "none" : "1px solid oklch(0.88 0.01 240)",
                    }}
                  >
                    {cat.icon} {cat.label}
                  </button>
                ))}
              </div>

              <section className="mb-8 rounded-2xl border border-teal-100 bg-teal-50 p-5" aria-label="Ability Village editorial approach">
                <h2 className="font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>How we publish</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">Our blog prioritizes useful, source-aware disability guidance. We distinguish general information from professional advice and welcome corrections when information changes.</p>
                <Link href="/editorial-standards" className="mt-3 inline-flex text-sm font-bold underline" style={{ color: "oklch(0.48 0.12 192)" }}>Read our editorial standards</Link>
              </section>

              {/* Section heading */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {searchQuery ? `Search: "${searchQuery}"` : activeCategoryLabel}
                  </h2>
                  {!isLoading && (
                    <p className="text-sm text-gray-500 mt-0.5">
                      {totalPosts > 0
                        ? `${totalPosts} article${totalPosts !== 1 ? "s" : ""}`
                        : "No articles found"}
                    </p>
                  )}
                </div>
                {searchQuery && (
                  <button
                    onClick={() => { setSearchQuery(""); setPage(1); }}
                    className="text-xs text-gray-500 hover:text-gray-800 underline"
                  >
                    Clear search
                  </button>
                )}
              </div>

              {/* Loading */}
              {isLoading && (
                <div className="flex items-center justify-center py-24">
                  <Loader2 className="w-8 h-8 animate-spin" style={{ color: "oklch(0.48 0.12 192)" }} />
                </div>
              )}

              {/* Error */}
              {error && (
                <div className="flex items-center gap-3 p-6 rounded-2xl bg-red-50 border border-red-200 text-red-700 mb-8">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm">Failed to load articles. Please try again.</p>
                </div>
              )}

              {/* Empty state */}
              {!isLoading && !error && filtered.length === 0 && (
                <div className="text-center py-24 bg-white rounded-2xl border border-gray-100">
                  <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <h3 className="text-xl font-semibold text-gray-500 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                    No articles found
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {searchQuery ? `No results for "${searchQuery}"` : "No articles in this category yet."}
                  </p>
                  <button
                    onClick={() => handleCategoryChange("all")}
                    className="mt-4 text-sm font-medium underline"
                    style={{ color: "oklch(0.48 0.12 192)" }}
                  >
                    View all articles
                  </button>
                </div>
              )}

              {!isLoading && !error && filtered.length > 0 && (
                <>
                  {/* Featured article — only on page 1, all-category, no search */}
                  {featured && (
                    <Link href={`/blog/${featured.slug}`} className="block group mb-8">
                      <div className="rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
                        <div className="grid grid-cols-1 md:grid-cols-2">
                          <div className="relative h-56 md:h-auto overflow-hidden bg-gray-100">
                            {featured.coverImage ? (
                              <img
                                src={featured.coverImage}
                                alt={featured.title}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${CATEGORY_COLORS[featured.category] ?? "oklch(0.48 0.12 192)"} 0%, oklch(0.22 0.06 240) 100%)` }}>
                                <BookOpen className="w-16 h-16 text-white/40" />
                              </div>
                            )}
                            <div className="absolute top-3 left-3 flex gap-2">
                              <span className="px-2.5 py-1 rounded-full text-xs font-semibold text-white uppercase tracking-wide"
                                style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
                                Featured
                              </span>
                              <span className="px-2.5 py-1 rounded-full text-xs font-semibold text-white uppercase tracking-wide"
                                style={{ backgroundColor: CATEGORY_COLORS[featured.category] ?? "oklch(0.48 0.12 192)" }}>
                                {featured.category.replace("_", " ")}
                              </span>
                            </div>
                          </div>
                          <div className="p-6 flex flex-col justify-between">
                            <div>
                              <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                                <Clock className="w-3.5 h-3.5" />
                                <span>{featured.readingTime ?? 5} min read</span>
                                <span>·</span>
                                <span>{formatDate(featured.publishedAt)}</span>
                              </div>
                              <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-teal-700 transition-colors leading-snug"
                                style={{ fontFamily: "'Playfair Display', serif" }}>
                                {featured.title}
                              </h2>
                              {featured.excerpt && (
                                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">{featured.excerpt}</p>
                              )}
                            </div>
                            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                              <span className="text-xs text-gray-500">{featured.author ?? "Ability Village Team"}</span>
                              <span className="inline-flex items-center gap-1 text-sm font-semibold" style={{ color: "oklch(0.48 0.12 192)" }}>
                                Read article <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  )}

                  {/* Article grid */}
                  {rest.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                      {rest.map(post => (
                        <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
                          <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full flex flex-col border border-gray-100">
                            <div className="relative h-44 overflow-hidden bg-gray-100">
                              {post.coverImage ? (
                                <img
                                  src={post.coverImage}
                                  alt={post.title}
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${CATEGORY_COLORS[post.category] ?? "oklch(0.48 0.12 192)"}33 0%, ${CATEGORY_COLORS[post.category] ?? "oklch(0.48 0.12 192)"}11 100%)` }}>
                                  <BookOpen className="w-10 h-10" style={{ color: CATEGORY_COLORS[post.category] ?? "oklch(0.48 0.12 192)" }} />
                                </div>
                              )}
                              <div className="absolute top-3 left-3">
                                <span className="px-2.5 py-1 rounded-full text-xs font-semibold text-white uppercase tracking-wide"
                                  style={{ backgroundColor: CATEGORY_COLORS[post.category] ?? "oklch(0.48 0.12 192)" }}>
                                  {post.category.replace("_", " ")}
                                </span>
                              </div>
                            </div>
                            <div className="p-4 flex flex-col flex-1">
                              <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                                <Clock className="w-3 h-3" />
                                <span>{post.readingTime ?? 5} min read</span>
                                <span>·</span>
                                <span>{formatDate(post.publishedAt)}</span>
                              </div>
                              <h3 className="font-bold text-gray-900 mb-2 group-hover:text-teal-700 transition-colors leading-snug line-clamp-2 text-sm"
                                style={{ fontFamily: "'Playfair Display', serif" }}>
                                {post.title}
                              </h3>
                              {post.excerpt && (
                                <p className="text-gray-500 text-xs leading-relaxed line-clamp-3 mb-3 flex-1">{post.excerpt}</p>
                              )}
                              <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
                                <span className="text-xs text-gray-400 truncate max-w-[60%]">{post.author ?? "Ability Village Team"}</span>
                                <span className="inline-flex items-center gap-1 text-xs font-semibold flex-shrink-0" style={{ color: "oklch(0.48 0.12 192)" }}>
                                  Read <ArrowRight className="w-3 h-3" />
                                </span>
                              </div>
                            </div>
                          </article>
                        </Link>
                      ))}
                    </div>
                  )}

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-10">
                      <button
                        onClick={() => setPage(p => Math.max(1, p - 1))}
                        disabled={page === 1}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed hover:enabled:bg-gray-100 bg-white"
                        style={{ borderColor: "oklch(0.88 0.01 240)" }}
                      >
                        <ChevronLeft className="w-4 h-4" /> Previous
                      </button>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: totalPages }, (_, i) => i + 1)
                          .filter(p => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                          .reduce<(number | "...")[]>((acc, p, idx, arr) => {
                            if (idx > 0 && p - (arr[idx - 1] as number) > 1) acc.push("...");
                            acc.push(p);
                            return acc;
                          }, [])
                          .map((item, idx) =>
                            item === "..." ? (
                              <span key={`ellipsis-${idx}`} className="px-2 text-gray-400">…</span>
                            ) : (
                              <button
                                key={item}
                                onClick={() => setPage(item as number)}
                                className="w-9 h-9 rounded-lg text-sm font-medium transition-all duration-200"
                                style={{
                                  backgroundColor: page === item ? "oklch(0.48 0.12 192)" : "white",
                                  color: page === item ? "white" : "oklch(0.45 0.02 240)",
                                  border: page === item ? "none" : "1px solid oklch(0.88 0.01 240)",
                                }}
                              >
                                {item}
                              </button>
                            )
                          )}
                      </div>
                      <button
                        onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                        disabled={page === totalPages}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed hover:enabled:bg-gray-100 bg-white"
                        style={{ borderColor: "oklch(0.88 0.01 240)" }}
                      >
                        Next <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </>
              )}

              {/* Newsletter inline */}
              <div className="mt-10">
                <NewsletterSignup variant="inline" />
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <section className="py-14 px-4 bg-white border-t border-gray-100">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Are You a Professional or Organization?
            </h2>
            <p className="text-gray-600 mb-8">
              Join Ability Village and connect with thousands of families seeking support across 100+ countries.
            </p>
            <Link href="/list-your-practice">
              <button className="px-8 py-4 rounded-xl text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 shadow-md"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                List Your Practice →
              </button>
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}

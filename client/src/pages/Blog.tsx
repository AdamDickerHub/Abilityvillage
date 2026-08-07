/**
 * Special Needs Directory — Blog / News & Resources
 * Design: Grounded Warmth — Playfair Display headlines, DM Sans body
 * Teal primary, warm orange accent, cream bg
 */
import { useState } from "react";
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
} from "lucide-react";
import SEO from "@/components/SEO";

const PAGE_SIZE = 12;

const CATEGORIES = [
  { value: "all", label: "All Articles" },
  { value: "advocacy", label: "Advocacy" },
  { value: "legislation", label: "Legislation" },
  { value: "research", label: "Research" },
  { value: "technology", label: "Technology" },
  { value: "caregiving", label: "Caregiving" },
  { value: "education", label: "Education" },
  { value: "health", label: "Health" },
  { value: "community", label: "Community" },
  { value: "veterans", label: "Veterans" },
  { value: "foster_care", label: "Foster Care" },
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

  const filtered = posts.filter(post => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (post.title.toLowerCase().includes(q) ||
      (post.excerpt ?? "").toLowerCase().includes(q) ||
      (post.tags ?? "").toLowerCase().includes(q)
    );
  });

  const featured = page === 1 && !searchQuery.trim() ? filtered[0] : undefined;
  const rest = featured ? filtered.slice(1) : filtered;

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setPage(1);
  };

  return (<div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">

        {/* -- HERO -- */}
        <section className="py-16 px-4" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-2 text-sm mb-4" style={{ color: "oklch(0.65 0.06 192)" }}>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-white">News & Resources</span>
            </div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                  <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>
                    News & Resources
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Disability News & Insights
                </h1>
                <p className="text-lg max-w-xl" style={{ color: "oklch(0.78 0.04 240)" }}>
                  Expert articles on advocacy, legislation, caregiving, assistive technology, and community resources for the disability and special needs community.
                </p>
              </div>
              {/* Search */}
              <div className="relative w-full md:w-72 flex-shrink-0">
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

        {/* -- CATEGORY FILTER -- */}
        <div className="bg-white border-b border-gray-200 sticky top-[88px] z-10">
          <div className="max-w-5xl mx-auto px-4">
            <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.value}
                  onClick={() => handleCategoryChange(cat.value)}
                  className="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 flex-shrink-0"
                  style={{
                    backgroundColor: activeCategory === cat.value ? "oklch(0.48 0.12 192)" : "transparent",
                    color: activeCategory === cat.value ? "white" : "oklch(0.45 0.02 240)",
                    border: activeCategory === cat.value ? "none" : "1px solid oklch(0.88 0.01 240)",
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* -- CONTENT -- */}
        <div className="max-w-5xl mx-auto px-4 py-12">

          {isLoading && (
            <div className="flex items-center justify-center py-24">
              <Loader2 className="w-8 h-8 animate-spin" style={{ color: "oklch(0.48 0.12 192)" }} />
            </div>
          )}

          {error && (
            <div className="flex items-center gap-3 p-6 rounded-2xl bg-red-50 border border-red-200 text-red-700 mb-8">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm">Failed to load articles. Please try again.</p>
            </div>
          )}

          {!isLoading && !error && filtered.length === 0 && (
            <div className="text-center py-24">
              <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <h3 className="text-xl font-semibold text-gray-500 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                No articles found
              </h3>
              <p className="text-gray-400 text-sm">
                {searchQuery ? `No results for "${searchQuery}"` : "No articles in this category yet."}
              </p>
            </div>
          )}

          {!isLoading && !error && filtered.length > 0 && (
            <>
              {/* Result count */}
              {totalPosts > 0 && (
                <p className="text-sm text-gray-500 mb-6">
                  Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, totalPosts)} of {totalPosts} articles
                </p>
              )}

              {/* Featured article — only on page 1 without search */}
              {featured && (
                <Link href={`/blog/${featured.slug}`} className="block group mb-10">
                  <div className="rounded-3xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                      {/* Cover image */}
                      <div className="relative h-64 lg:h-auto overflow-hidden bg-gray-100">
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
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 rounded-full text-xs font-semibold text-white uppercase tracking-wide"
                            style={{ backgroundColor: CATEGORY_COLORS[featured.category] ?? "oklch(0.48 0.12 192)" }}>
                            {featured.category.replace("_", " ")}
                          </span>
                        </div>
                      </div>
                      {/* Content */}
                      <div className="p-8 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
                            <span className="font-semibold" style={{ color: "oklch(0.72 0.15 55)" }}>Featured</span>
                            <span>·</span>
                            <Clock className="w-3.5 h-3.5" />
                            <span>{featured.readingTime ?? 5} min read</span>
                            <span>·</span>
                            <span>{formatDate(featured.publishedAt)}</span>
                          </div>
                          <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-[oklch(0.48_0.12_192)] transition-colors leading-snug"
                            style={{ fontFamily: "'Playfair Display', serif" }}>
                            {featured.title}
                          </h2>
                          {featured.excerpt && (
                            <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">{featured.excerpt}</p>
                          )}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">{featured.author ?? "Special Needs Directory Team"}</span>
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
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {rest.map(post => (
                    <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
                      <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
                        {/* Cover */}
                        <div className="relative h-48 overflow-hidden bg-gray-100">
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
                        {/* Content */}
                        <div className="p-5 flex flex-col flex-1">
                          <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{post.readingTime ?? 5} min read</span>
                            <span>·</span>
                            <span>{formatDate(post.publishedAt)}</span>
                          </div>
                          <h3 className="font-bold text-gray-900 mb-2 group-hover:text-[oklch(0.48_0.12_192)] transition-colors leading-snug line-clamp-2"
                            style={{ fontFamily: "'Playfair Display', serif" }}>
                            {post.title}
                          </h3>
                          {post.excerpt && (
                            <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-4 flex-1">{post.excerpt}</p>
                          )}
                          <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
                            <span className="text-xs text-gray-400">{post.author ?? "Special Needs Directory Team"}</span>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold" style={{ color: "oklch(0.48 0.12 192)" }}>
                              Read <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>
                      </article>
                    </Link>
                  ))}
                </div>
              )}

              {/* -- PAGINATION -- */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-12">
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed hover:enabled:bg-gray-100"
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
                              backgroundColor: page === item ? "oklch(0.48 0.12 192)" : "transparent",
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
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed hover:enabled:bg-gray-100"
                    style={{ borderColor: "oklch(0.88 0.01 240)" }}
                  >
                    Next <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* -- NEWSLETTER -- */}
        <div className="max-w-5xl mx-auto px-4 mb-10">
          <NewsletterSignup variant="inline" />
        </div>

        {/* -- CTA -- */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Are You a Professional or Organization?
            </h2>
            <p className="text-gray-600 mb-8">
              Join the Special Needs Directory and connect with thousands of families seeking support across the USA, Canada, UK, and Europe.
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

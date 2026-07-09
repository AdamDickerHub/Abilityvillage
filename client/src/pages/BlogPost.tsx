/**
 * AbilityHub — Blog Post Detail Page
 * Design: Grounded Warmth — Playfair Display headlines, DM Sans body
 */
import { Link, useParams } from "wouter";
import { trpc } from "@/lib/trpc";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Clock,
  ChevronRight,
  ArrowLeft,
  BookOpen,
  Share2,
  Loader2,
  AlertCircle,
  Calendar,
  User,
  Tag,
} from "lucide-react";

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

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();

  const { data: post, isLoading, error } = trpc.blog.getPost.useQuery(
    { slug: slug ?? "" },
    { enabled: !!slug, staleTime: 60_000 }
  );

  // Related posts (same category)
  const { data: allPosts } = trpc.blog.getPosts.useQuery(
    { category: post?.category },
    { enabled: !!post?.category, staleTime: 60_000 }
  );
  const related = allPosts?.filter(p => p.slug !== slug).slice(0, 3) ?? [];

  const handleShare = async () => {
    if (navigator.share && post) {
      try {
        await navigator.share({ title: post.title, url: window.location.href });
      } catch {
        // User cancelled
      }
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">

        {isLoading && (
          <div className="flex items-center justify-center py-32">
            <Loader2 className="w-8 h-8 animate-spin" style={{ color: "oklch(0.48 0.12 192)" }} />
          </div>
        )}

        {error && (
          <div className="max-w-3xl mx-auto px-4 py-24 text-center">
            <AlertCircle className="w-12 h-12 mx-auto mb-4 text-red-400" />
            <h2 className="text-2xl font-bold text-gray-700 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              Article Not Found
            </h2>
            <p className="text-gray-500 mb-8">This article may have been removed or the URL is incorrect.</p>
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: "oklch(0.48 0.12 192)" }}>
              <ArrowLeft className="w-4 h-4" /> Back to News & Resources
            </Link>
          </div>
        )}

        {post && (
          <>
            {/* ── HERO ── */}
            <section className="py-12 px-4" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
              <div className="max-w-3xl mx-auto">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm mb-6" style={{ color: "oklch(0.65 0.06 192)" }}>
                  <Link href="/" className="hover:text-white transition-colors">Home</Link>
                  <ChevronRight className="w-4 h-4" />
                  <Link href="/blog" className="hover:text-white transition-colors">News & Resources</Link>
                  <ChevronRight className="w-4 h-4" />
                  <span className="text-white line-clamp-1">{post.title}</span>
                </div>

                {/* Category badge */}
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white uppercase tracking-wide mb-4"
                  style={{ backgroundColor: CATEGORY_COLORS[post.category] ?? "oklch(0.48 0.12 192)" }}>
                  {post.category.replace("_", " ")}
                </span>

                {/* Title */}
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
                  style={{ fontFamily: "'Playfair Display', serif" }}>
                  {post.title}
                </h1>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-4 text-sm" style={{ color: "oklch(0.72 0.04 240)" }}>
                  <span className="flex items-center gap-1.5">
                    <User className="w-4 h-4" />
                    {post.author ?? "AbilityHub Team"}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    {formatDate(post.publishedAt)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {post.readingTime ?? 5} min read
                  </span>
                  <button
                    onClick={handleShare}
                    className="flex items-center gap-1.5 hover:text-white transition-colors ml-auto"
                  >
                    <Share2 className="w-4 h-4" />
                    Share
                  </button>
                </div>
              </div>
            </section>

            {/* ── COVER IMAGE ── */}
            {post.coverImage && (
              <div className="max-w-4xl mx-auto px-4 -mt-8 mb-0 relative z-10">
                <div className="rounded-2xl overflow-hidden shadow-xl h-72 md:h-96">
                  <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
                </div>
              </div>
            )}

            {/* ── ARTICLE BODY ── */}
            <article className="max-w-3xl mx-auto px-4 py-12">
              {post.excerpt && (
                <p className="text-xl text-gray-600 leading-relaxed mb-8 font-medium border-l-4 pl-6"
                  style={{ borderColor: CATEGORY_COLORS[post.category] ?? "oklch(0.48 0.12 192)" }}>
                  {post.excerpt}
                </p>
              )}

              {/* Content — rendered as prose */}
              <div
                className="prose prose-lg max-w-none
                  prose-headings:font-bold prose-headings:text-gray-900
                  prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
                  prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                  prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-5
                  prose-a:text-[oklch(0.48_0.12_192)] prose-a:no-underline hover:prose-a:underline
                  prose-strong:text-gray-900
                  prose-ul:text-gray-700 prose-li:mb-1
                  prose-blockquote:border-l-4 prose-blockquote:border-[oklch(0.48_0.12_192)] prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:text-gray-600"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                dangerouslySetInnerHTML={{ __html: markdownToHtml(post.content) }}
              />

              {/* Tags */}
              {post.tags && (
                <div className="flex flex-wrap items-center gap-2 mt-10 pt-6 border-t border-gray-200">
                  <Tag className="w-4 h-4 text-gray-400" />
                  {post.tags.split(",").map(tag => (
                    <span key={tag.trim()} className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                      {tag.trim()}
                    </span>
                  ))}
                </div>
              )}

              {/* Back link */}
              <div className="mt-10 pt-6 border-t border-gray-200">
                <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                  style={{ color: "oklch(0.48 0.12 192)" }}>
                  <ArrowLeft className="w-4 h-4" /> Back to News & Resources
                </Link>
              </div>
            </article>

            {/* ── RELATED ARTICLES ── */}
            {related.length > 0 && (
              <section className="py-16 px-4 bg-white">
                <div className="max-w-5xl mx-auto">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                    <h2 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                      Related Articles
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {related.map(rp => (
                      <Link key={rp.id} href={`/blog/${rp.slug}`} className="group block">
                        <article className="bg-gray-50 rounded-2xl overflow-hidden hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 h-full flex flex-col">
                          <div className="relative h-40 overflow-hidden bg-gray-200">
                            {rp.coverImage ? (
                              <img src={rp.coverImage} alt={rp.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${CATEGORY_COLORS[rp.category] ?? "oklch(0.48 0.12 192)"}22 0%, ${CATEGORY_COLORS[rp.category] ?? "oklch(0.48 0.12 192)"}08 100%)` }}>
                                <BookOpen className="w-8 h-8" style={{ color: CATEGORY_COLORS[rp.category] ?? "oklch(0.48 0.12 192)" }} />
                              </div>
                            )}
                          </div>
                          <div className="p-4 flex flex-col flex-1">
                            <span className="text-xs font-semibold uppercase tracking-wide mb-2"
                              style={{ color: CATEGORY_COLORS[rp.category] ?? "oklch(0.48 0.12 192)" }}>
                              {rp.category.replace("_", " ")}
                            </span>
                            <h3 className="font-bold text-gray-900 text-sm leading-snug group-hover:text-[oklch(0.48_0.12_192)] transition-colors line-clamp-2"
                              style={{ fontFamily: "'Playfair Display', serif" }}>
                              {rp.title}
                            </h3>
                            <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-auto pt-3">
                              <Clock className="w-3.5 h-3.5" />
                              <span>{rp.readingTime ?? 5} min read</span>
                            </div>
                          </div>
                        </article>
                      </Link>
                    ))}
                  </div>
                </div>
              </section>
            )}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

/**
 * Minimal Markdown → HTML converter for blog content.
 * Handles headings, bold, italic, links, lists, blockquotes, and paragraphs.
 */
function markdownToHtml(md: string): string {
  return md
    // Headings
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^# (.+)$/gm, "<h1>$1</h1>")
    // Bold & italic
    .replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    // Links
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
    // Blockquotes
    .replace(/^> (.+)$/gm, "<blockquote>$1</blockquote>")
    // Unordered lists
    .replace(/^[-*] (.+)$/gm, "<li>$1</li>")
    .replace(/((?:<li>[\s\S]*?<\/li>)+)/g, "<ul>$1</ul>")
    // Horizontal rules
    .replace(/^---$/gm, "<hr>")
    // Paragraphs: wrap non-tag lines
    .split("\n\n")
    .map(block => {
      const trimmed = block.trim();
      if (!trimmed) return "";
      if (/^<(h[1-6]|ul|ol|blockquote|hr)/.test(trimmed)) return trimmed;
      return `<p>${trimmed.replace(/\n/g, "<br>")}</p>`;
    })
    .join("\n");
}

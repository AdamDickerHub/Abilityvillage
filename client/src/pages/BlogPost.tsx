/**
 * Ability Village — Blog Post Detail Page
 * Design: Grounded Warmth — Playfair Display headlines, DM Sans body
 */
import { Link, useParams } from "wouter";
import { useEffect, useMemo, useState } from "react";
import DOMPurify from "dompurify";
import { marked } from "marked";
import { trpc } from "@/lib/trpc";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { toast } from "sonner";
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
  MapPin,
  ExternalLink,
  Building2,
  FileText,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import type { Listing } from "@/data/listings";
import SEO from "@/components/SEO";
import ProtectedDownloadButton from "@/components/ProtectedDownloadButton";
import { CANONICAL_SITE_ORIGIN } from "@shared/canonicalUrl";

// Map blog categories → listing condition/category keywords for matching
const CATEGORY_TO_KEYWORDS: Record<string, string[]> = {
  advocacy: ["advocacy", "rights", "legal", "IEP", "disability"],
  legislation: ["advocacy", "rights", "legal", "disability"],
  research: ["research", "autism", "ADHD", "disability"],
  technology: ["assistive", "technology", "AAC", "hearing", "vision"],
  caregiving: ["caregiver", "respite", "support", "family"],
  education: ["education", "school", "IEP", "learning", "special ed"],
  health: ["therapy", "health", "medical", "mental health"],
  community: ["support", "community", "social", "family"],
  veterans: ["veteran", "military", "PTSD", "VA"],
  foster_care: ["foster", "family", "child", "social worker"],
};

function getRelatedPractices(listings: Listing[], post: { category: string; tags?: string | null; title: string }, count = 3): Listing[] {
  const keywords = [
    ...(CATEGORY_TO_KEYWORDS[post.category] ?? []),
    ...(post.tags ? post.tags.split(",").map(t => t.trim().toLowerCase()) : []),
    ...post.title.toLowerCase().split(/\s+/).filter(w => w.length > 4),
  ].map(k => k.toLowerCase());

  const scored = listings.map(l => {
    const haystack = [
      l.name,
      l.category,
      l.description,
      ...(l.conditions ?? []),
      ...(l.services ?? []),
    ].join(" ").toLowerCase();
    const score = keywords.reduce((acc, kw) => acc + (haystack.includes(kw) ? 1 : 0), 0);
    return { listing: l, score };
  });

  return scored
    .filter(s => s.score > 0)
    .sort((a, b) => {
      // Featured first, then by score
      if (b.listing.featured !== a.listing.featured) return b.listing.featured ? 1 : -1;
      return b.score - a.score;
    })
    .slice(0, count)
    .map(s => s.listing);
}

const CATEGORY_COLORS: Record<string, string> = {
  advocacy: "oklch(0.48 0.12 192)",
  legislation: "oklch(0.45 0.12 260)",
  research: "oklch(0.47 0.15 260)",
  technology: "oklch(0.48 0.12 192)",
  caregiving: "oklch(0.45 0.13 145)",
  education: "oklch(0.46 0.11 215)",
  health: "oklch(0.45 0.13 145)",
  community: "oklch(0.50 0.14 50)",
  veterans: "oklch(0.45 0.12 260)",
  foster_care: "oklch(0.50 0.17 15)",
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
  const relatedPosts = allPosts?.posts ?? [];
  const related = relatedPosts.filter((p: { slug: string }) => p.slug !== slug).slice(0, 3);
  const richArticle = useMemo(
    () => (post ? prepareRichArticleContent(post.content, post.title) : null),
    [post?.content, post?.title],
  );
  const isOutrankPost = post?.author?.trim().toLowerCase() === "outrank";

  // Head tags via the shared SEO component, so the server render includes them.
  const postSeo = post ? (() => {
    const faqs = extractArticleFaqs(post.content);
    const description = post.excerpt ?? post.content.slice(0, 300).replace(/[#*`>\[\]]/g, "").replace(/\s+/g, " ").trim();
    const image = post.coverImage ? (post.coverImage.startsWith("http") ? post.coverImage : `${CANONICAL_SITE_ORIGIN}${post.coverImage}`) : undefined;
    const url = `/blog/${(post as { canonicalSlug?: string }).canonicalSlug ?? post.slug}`;
    return {
      description,
      image,
      url,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description,
        ...(image ? { image } : {}),
        author: { "@type": "Organization", name: displayAuthor(post.author) },
        publisher: { "@type": "Organization", name: "Ability Village", url: CANONICAL_SITE_ORIGIN, logo: { "@type": "ImageObject", url: `${CANONICAL_SITE_ORIGIN}/favicon.svg` } },
        datePublished: post.publishedAt ? new Date(post.publishedAt).toISOString() : undefined,
        dateModified: post.updatedAt ? new Date(post.updatedAt).toISOString() : undefined,
        mainEntityOfPage: `${CANONICAL_SITE_ORIGIN}${url}`,
      },
      faqLd: faqs.length >= 2 ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map(item => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
      } : null,
    };
  })() : null;

  const handleShare = async () => {
    if (navigator.share && post) {
      try { await navigator.share({ title: post.title, url: window.location.href }); } catch { /* cancelled */ }
    } else {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied!");
    }
  };

  const shareOnTwitter = () => {
    if (!post) return;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title + " — via @abilityvillage")}&url=${encodeURIComponent(window.location.href)}`, "_blank", "noopener");
  };
  const shareOnFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, "_blank", "noopener");
  };
  const shareOnWhatsApp = () => {
    if (!post) return;
    window.open(`https://wa.me/?text=${encodeURIComponent(post.title + "\n" + window.location.href)}`, "_blank", "noopener");
  };
  const shareOnLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`, "_blank", "noopener");
  };
  const copyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard!");
  };

  return (<div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
      {post && postSeo && <SEO title={post.title} description={postSeo.description} url={postSeo.url} image={postSeo.image} type="article" breadcrumbs={[{ name: "Blog", url: "/blog" }, { name: post.title, url: postSeo.url }]} jsonLd={postSeo.faqLd ? [postSeo.jsonLd, postSeo.faqLd] : postSeo.jsonLd} />}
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
            {/* -- HERO -- */}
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
                {isOutrankPost && (
                  <span className="ml-2 inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-900">
                    <ShieldCheck className="h-3.5 w-3.5" /> Outrank source article
                  </span>
                )}

                {/* Title */}
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
                  style={{ fontFamily: "'Playfair Display', serif" }}>
                  {post.title}
                </h1>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-4 text-sm" style={{ color: "oklch(0.72 0.04 240)" }}>
                  <span className="flex items-center gap-1.5">
                    <User className="w-4 h-4" />
                    {displayAuthor(post.author)}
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

            {/* -- COVER IMAGE -- */}
            {post.coverImage && (
              <div className="max-w-4xl mx-auto px-4 -mt-8 mb-0 relative z-10">
                <div className="rounded-2xl overflow-hidden shadow-xl h-72 md:h-96">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback images keyed by slug for known broken covers
                      const fallbacks: Record<string, string> = {
                        "disability-benefits-veterans-guide": "/manus-storage/blog-veterans-cover_d2448157.jpg",
                      };
                      const fb = fallbacks[post.slug];
                      if (fb && e.currentTarget.src !== fb) {
                        e.currentTarget.src = fb;
                      } else {
                        // Generic gradient placeholder
                        e.currentTarget.style.display = "none";
                      }
                    }}
                  />
                </div>
              </div>
            )}

            {/* -- ARTICLE BODY -- */}
            <article className="max-w-6xl mx-auto px-4 py-12">
              {richArticle && richArticle.headings.length >= 3 && (
                <details className="mb-7 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm xl:hidden">
                  <summary className="cursor-pointer text-sm font-bold text-slate-900">In this article</summary>
                  <ol className="mt-3 space-y-1 border-l border-teal-100">
                    {richArticle.headings.map(heading => (
                      <li key={heading.id}>
                        <a href={`#${heading.id}`} className={`block rounded-r-lg px-3 py-2 text-sm leading-snug text-slate-600 hover:bg-teal-50 hover:text-teal-900 ${heading.level === 3 ? "ml-3 text-xs" : "font-medium"}`}>
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </details>
              )}
              <div className={`grid items-start gap-10 ${richArticle && richArticle.headings.length >= 3 ? "xl:grid-cols-[15rem_minmax(0,1fr)]" : "max-w-3xl mx-auto"}`}>
                {richArticle && richArticle.headings.length >= 3 && (
                  <aside className="order-2 hidden xl:order-1 xl:block xl:sticky xl:top-28">
                    <nav aria-label="Article sections" className="max-h-[calc(100vh-9rem)] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">In this article</p>
                      <ol className="mt-3 space-y-1 border-l border-teal-100">
                        {richArticle.headings.map(heading => (
                          <li key={heading.id}>
                            <a
                              href={`#${heading.id}`}
                              className={`block rounded-r-lg px-3 py-2 text-sm leading-snug text-slate-600 transition-colors hover:bg-teal-50 hover:text-teal-900 ${heading.level === 3 ? "ml-3 text-xs" : "font-medium"}`}
                            >
                              {heading.text}
                            </a>
                          </li>
                        ))}
                      </ol>
                    </nav>
                  </aside>
                )}

                <div className="order-1 min-w-0 xl:order-2 xl:max-w-3xl">
              {post.excerpt && !isOutrankPost && (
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
                  prose-ul:text-gray-700 prose-ol:text-gray-700 prose-li:mb-1 prose-li:marker:text-teal-700
                  prose-img:rounded-2xl prose-img:shadow-md prose-img:my-8 prose-img:max-h-[34rem] prose-img:object-contain prose-img:bg-slate-50
                  prose-figure:my-8 prose-figcaption:text-center prose-figcaption:text-sm prose-figcaption:text-gray-500
                  prose-table:my-8 prose-table:block prose-table:overflow-x-auto prose-table:border-collapse prose-th:bg-teal-50 prose-th:p-3 prose-th:text-left prose-td:p-3 prose-th:border prose-td:border prose-th:border-slate-200 prose-td:border-slate-200
                  prose-blockquote:rounded-r-xl prose-blockquote:border-l-4 prose-blockquote:border-[oklch(0.48_0.12_192)] prose-blockquote:bg-teal-50/70 prose-blockquote:px-6 prose-blockquote:py-4 prose-blockquote:not-italic prose-blockquote:text-gray-700"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                dangerouslySetInnerHTML={{ __html: richArticle?.html ?? "" }}
              />

              {isOutrankPost && (
                <aside aria-label="Article source and editorial context" className="mt-10 rounded-3xl border border-teal-200 bg-teal-50/70 p-6">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-700 text-white">
                      <UserRound className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">Author and review context</p>
                      <h2 className="mt-1 text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Outrank content workflow</h2>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">This article originated through the Outrank content workflow and was published on Ability Village. Ability Village provides the reader experience, accessibility formatting, related-resource links, and a way to report a correction.</p>
                      <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
                        <span className="rounded-full bg-white px-3 py-1 text-teal-900 ring-1 ring-teal-200">Source: Outrank</span>
                        <span className="rounded-full bg-white px-3 py-1 text-teal-900 ring-1 ring-teal-200">Publication status: live</span>
                        <Link href="/contact" className="rounded-full bg-white px-3 py-1 text-teal-900 ring-1 ring-teal-200 hover:bg-teal-100">Report a correction</Link>
                      </div>
                    </div>
                  </div>
                </aside>
              )}

              {post.slug === "what-aac-evidence-says-about-communication-and-access" && (
                <aside className="mt-10 rounded-3xl border border-teal-200 bg-teal-50 p-6 shadow-sm print:hidden">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex gap-3"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-700 text-white"><FileText className="h-5 w-5" /></div><div><h2 className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Printable AAC conversation checklist</h2><p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-700">Prepare for a family, school, or care-team conversation about communication access, trials, partner support, and practical next steps.</p><p className="mt-2 text-xs font-semibold text-teal-800">A free Ability Village account is required to download, and the download is recorded in your private account activity.</p></div></div>
                    <ProtectedDownloadButton resourceKey="aac-conversation-checklist" sourcePath={`/blog/${post.slug}`} openInNewTab className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-800">
                      Download & print checklist
                    </ProtectedDownloadButton>
                  </div>
                </aside>
              )}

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
              {/* -- SOCIAL SHARE SECTION -- */}
              <div className="mt-10 mb-8 p-5 rounded-2xl border border-gray-100 bg-gray-50">
                <p className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-gray-400" />
                  Found this helpful? Share it with someone who needs it.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button onClick={shareOnTwitter}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:-translate-y-0.5 active:scale-95"
                    style={{ backgroundColor: "#000000" }}>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                    Twitter / X
                  </button>
                  <button onClick={shareOnFacebook}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:-translate-y-0.5 active:scale-95"
                    style={{ backgroundColor: "#0b5fcc" }}>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    Facebook
                  </button>
                  <button onClick={shareOnWhatsApp}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:-translate-y-0.5 active:scale-95"
                    style={{ backgroundColor: "#0f7a3f" }}>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    WhatsApp
                  </button>
                  <button onClick={shareOnLinkedIn}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:-translate-y-0.5 active:scale-95"
                    style={{ backgroundColor: "#0A66C2" }}>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    LinkedIn
                  </button>
                  <button onClick={copyLink}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-gray-700 bg-white border border-gray-200 transition-all hover:-translate-y-0.5 active:scale-95 hover:border-gray-300">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                    Copy Link
                  </button>
                </div>
              </div>
              <div className="pt-6 border-t border-gray-200">
                <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                  style={{ color: "oklch(0.48 0.12 192)" }}>
                  <ArrowLeft className="w-4 h-4" /> Back to News & Resources
                </Link>
              </div>
                </div>
              </div>
            </article>

            {/* -- RELATED PRACTICES -- */}
            <RelatedPractices post={post} />

            {/* -- RELATED ARTICLES -- */}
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

// -- RELATED PRACTICES COMPONENT ----------------------------------------------
function RelatedPractices({ post }: { post: { category: string; tags?: string | null; title: string } }) {
  // The full static directory (~1 MB) loads after the article, in the browser only.
  const [listings, setListings] = useState<Listing[] | null>(null);
  useEffect(() => {
    let active = true;
    void import("@/data/listings").then(module => { if (active) setListings(module.listings); }).catch(() => undefined);
    return () => { active = false; };
  }, []);
  if (!listings) return null;
  const practices = getRelatedPractices(listings, post, 3);

  // Fallback: show top 3 featured listings when no specific matches are found
  const isFallback = practices.length === 0;
  const displayListings = isFallback
    ? listings.filter(l => l.featured).slice(0, 3)
    : practices;

  if (displayListings.length === 0) return null;

  return (<section className="py-16 px-4" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.48 0.12 192)" }} />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "oklch(0.48 0.12 192)" }}>Related Services</span>
            </div>
            <h2 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              {isFallback ? "Top Listings in Our Directory" : "Find Support in Our Directory"}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              {isFallback
                ? "Explore our most popular verified organizations and professionals"
                : "Organizations and professionals related to this article"}
            </p>
          </div>
          <Link
            href="/directory"
            className="inline-flex items-center gap-2 text-sm font-semibold shrink-0"
            style={{ color: "oklch(0.48 0.12 192)" }}
          >
            Browse all listings <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {displayListings.map(listing => (
            <a
              key={listing.id}
              href={listing.website}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 flex flex-col gap-3"
            >
              {/* Top row: icon + verified badge */}
              <div className="flex items-start justify-between gap-2">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "oklch(0.94 0.04 192)" }}
                >
                  {listing.logo ? (
                    <img src={listing.logo} alt={listing.name} className="w-8 h-8 object-contain rounded" />
                  ) : (
                    <Building2 className="w-5 h-5" style={{ color: "oklch(0.48 0.12 192)" }} />
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {listing.verified && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>Verified</span>
                  )}
                  {listing.featured && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: "oklch(0.50 0.14 50)" }}>Featured</span>
                  )}
                </div>
              </div>

              {/* Name + category */}
              <div>
                <h3 className="font-bold text-gray-900 group-hover:text-[oklch(0.48_0.12_192)] transition-colors leading-snug"
                  style={{ fontFamily: "'Playfair Display', serif" }}>
                  {listing.name}
                </h3>
                <p className="text-xs font-medium mt-0.5" style={{ color: "oklch(0.48 0.12 192)" }}>{listing.category}</p>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600 leading-relaxed line-clamp-2 flex-1">{listing.description}</p>

              {/* Location + conditions */}
              <div className="space-y-2 pt-1 border-t border-gray-100">
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{listing.city}{listing.state ? `, ${listing.state}` : ""}, {listing.country}</span>
                </div>
                {(listing.conditions ?? []).length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {(listing.conditions ?? []).slice(0, 3).map(c => (
                      <span key={c} className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{c}</span>
                    ))}
                    {(listing.conditions ?? []).length > 3 && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">+{(listing.conditions ?? []).length - 3} more</span>
                    )}
                  </div>
                )}
              </div>

              {/* CTA */}
              <div className="flex items-center gap-1 text-xs font-semibold mt-auto pt-1" style={{ color: "oklch(0.48 0.12 192)" }}>
                Visit website <ExternalLink className="w-3 h-3" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function headingSlug(text: string, usedSlugs: Set<string>) {
  const base = text
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-") || "section";
  let slug = base;
  let suffix = 2;
  while (usedSlugs.has(slug)) slug = `${base}-${suffix++}`;
  usedSlugs.add(slug);
  return slug;
}

/**
 * Render first-party and Outrank exports with GitHub-flavored Markdown support,
 * then sanitize the result. This keeps source hierarchy and media intact while
 * blocking executable or unsafe markup from external article exports.
 */
export type ArticleHeading = { id: string; text: string; level: 2 | 3 };

/** Question/answer pairs from an article's "FAQ" / "Frequently asked questions" section (markdown). */
/** Import tools wrote their own names as the author; readers see the editorial team instead. */
export function displayAuthor(author: string | null | undefined): string {
  const name = author?.trim() ?? "";
  if (!name || /automatic import|^outrank$|babylovegrowth|import$/i.test(name)) return "Ability Village Editorial Team";
  return name;
}

export function extractArticleFaqs(markdown: string): Array<{ question: string; answer: string }> {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex(line => /^#{1,3}\s+.*(faq|frequently asked)/i.test(line));
  if (start < 0) return [];
  const sectionLevel = (/^(#+)/.exec(lines[start])?.[1].length) ?? 2;
  const faqs: Array<{ question: string; answer: string }> = [];
  let current: { question: string; answer: string[] } | null = null;
  const flush = () => {
    if (current && current.answer.join(" ").trim()) faqs.push({ question: current.question, answer: current.answer.join(" ").replace(/[*_`>#]/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\s+/g, " ").trim() });
  };
  for (const line of lines.slice(start + 1)) {
    const heading = /^(#+)\s+(.*)$/.exec(line);
    const boldQuestion = /^\*\*(.+\?)\*\*\s*$/.exec(line.trim());
    if (heading && heading[1].length <= sectionLevel) break;
    if ((heading && heading[2].trim().endsWith("?")) || boldQuestion) {
      flush();
      current = { question: (heading ? heading[2] : boldQuestion![1]).replace(/[*_`]/g, "").trim(), answer: [] };
    } else if (current && line.trim()) {
      current.answer.push(line.trim());
    }
  }
  flush();
  return faqs.slice(0, 20);
}

function serverSanitize(html: string): string {
  return html
    .replace(/<(script|style|iframe|object|embed|frame|frameset|noscript|template|form|link|meta|base)\b[\s\S]*?(<\/\1\s*>|$)/gi, "")
    .replace(/<(script|iframe|object|embed|frame|link|meta|base|form|input|button|textarea|select)\b[^>]*>/gi, "")
    .replace(/\s+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\s+(href|src|xlink:href|action|formaction)\s*=\s*("|')\s*(javascript|vbscript|data:text\/html)[^"']*\2/gi, "")
    .replace(/\s+(href|src)\s*=\s*(javascript|vbscript):[^\s>]*/gi, "")
    .replace(/\s+style\s*=\s*("[^"]*expression\([^"]*"|'[^']*expression\([^']*')/gi, "");
}

export function prepareRichArticleContent(content: string, articleTitle: string): { html: string; headings: ArticleHeading[] } {
  const rendered = marked.parse(content, { async: false, gfm: true, breaks: false }) as string;
  // DOMPurify needs a browser DOM. During server rendering use a conservative
  // strip-only sanitizer; the browser re-sanitizes with DOMPurify on hydration.
  const safeHtml = typeof window !== "undefined" && DOMPurify.isSupported
    ? DOMPurify.sanitize(rendered, {
        ADD_ATTR: ["id", "target", "rel", "loading", "decoding", "width", "height", "colspan", "rowspan"],
      })
    : serverSanitize(rendered);

  if (typeof window === "undefined") {
    // Server render: drop a leading H1 that repeats the article title (the page has its own H1).
    const withoutDuplicateH1 = safeHtml.replace(/^\s*<h1[^>]*>([\s\S]*?)<\/h1>/i, (match, inner: string) =>
      inner.replace(/<[^>]+>/g, "").trim().toLowerCase() === articleTitle.trim().toLowerCase() ? "" : match.replace(/<(\/?)h1/gi, "<$1h2"));
    return { html: withoutDuplicateH1.replace(/<(\/?)h1(\s|>)/gi, "<$1h2$2"), headings: [] };
  }

  const parsed = new DOMParser().parseFromString(safeHtml, "text/html");
  const initialHeading = parsed.body.querySelector("h1");
  if (initialHeading?.textContent?.trim().toLowerCase() === articleTitle.trim().toLowerCase()) {
    initialHeading.remove();
  }

  const sourceTocHeading = Array.from(parsed.body.querySelectorAll("h2, h3")).find(
    heading => heading.textContent?.trim().toLowerCase() === "table of contents",
  );
  if (sourceTocHeading) {
    const sourceTocList = sourceTocHeading.nextElementSibling;
    sourceTocHeading.remove();
    if (sourceTocList?.matches("ul, ol")) sourceTocList.remove();
  }

  const usedSlugs = new Set<string>();
  const headings: ArticleHeading[] = [];
  parsed.body.querySelectorAll("h2, h3").forEach(heading => {
    const sourceAnchor = heading.previousElementSibling;
    if (!heading.id && sourceAnchor?.tagName === "A" && sourceAnchor.id && !sourceAnchor.textContent?.trim()) {
      heading.id = sourceAnchor.id;
      sourceAnchor.remove();
    }
    if (!heading.id) heading.id = headingSlug(heading.textContent ?? "", usedSlugs);
    usedSlugs.add(heading.id);
    heading.classList.add("scroll-mt-28");
    headings.push({ id: heading.id, text: heading.textContent?.trim() ?? "Section", level: heading.tagName === "H3" ? 3 : 2 });
  });

  parsed.body.querySelectorAll<HTMLAnchorElement>("a[href]").forEach(link => {
    const href = link.getAttribute("href") ?? "";
    if (/^https?:\/\//i.test(href)) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });
  parsed.body.querySelectorAll<HTMLImageElement>("img").forEach(image => {
    image.loading = "lazy";
    image.decoding = "async";
  });

  return { html: parsed.body.innerHTML, headings };
}

export function renderRichArticleContent(content: string, articleTitle: string): string {
  return prepareRichArticleContent(content, articleTitle).html;
}

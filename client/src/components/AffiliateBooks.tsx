import { ShoppingCart, Star, BookOpen, Share2, Check, ChevronDown } from "lucide-react";
import { useState, useMemo } from "react";

const AFFILIATE_TAG = "specialnee06a-20";

export interface AffiliateBook {
  asin: string;
  title: string;
  author: string;
  price: string;
  rating: number;
  reviewCount: string;
  badge?: string;
  description: string;
  audience: "parents" | "professionals" | "self" | "children";
  ageGroup?: "0-3" | "4-12" | "13-17" | "18+" | "all-ages";
}

function buildAffiliateUrl(asin: string): string {
  return `https://www.amazon.com/dp/${asin}?tag=${AFFILIATE_TAG}&linkCode=ogi&th=1&psc=1`;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <Star
          key={i}
          className="h-3.5 w-3.5"
          fill={i <= Math.round(rating) ? "oklch(0.72 0.15 55)" : "none"}
          stroke={i <= Math.round(rating) ? "oklch(0.72 0.15 55)" : "oklch(0.7 0 0)"}
        />
      ))}
      <span className="text-xs text-gray-500 ml-1">{rating.toFixed(1)}</span>
    </div>
  );
}

const AUDIENCE_LABELS: Record<AffiliateBook["audience"], { label: string; color: string }> = {
  parents:       { label: "For Parents",        color: "oklch(0.96 0.04 192)" },
  professionals: { label: "For Professionals",  color: "oklch(0.96 0.04 260)" },
  self:          { label: "For Self-Advocates", color: "oklch(0.96 0.06 140)" },
  children:      { label: "For Kids",           color: "oklch(0.96 0.06 55)"  },
};

const AGE_LABELS: Record<NonNullable<AffiliateBook["ageGroup"]>, string> = {
  "0-3":      "Ages 0–3",
  "4-12":     "Ages 4–12",
  "13-17":    "Ages 13–17",
  "18+":      "Adults (18+)",
  "all-ages": "All Ages",
};

function BookCard({ book }: { book: AffiliateBook }) {
  const url = buildAffiliateUrl(book.asin);
  const aud = AUDIENCE_LABELS[book.audience];
  const [copied, setCopied] = useState(false);

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      if (navigator.share) {
        await navigator.share({ title: book.title, url });
      }
    }
  };

  // Amazon product image URL — uses the ASIN to fetch the cover directly
  const coverUrl = `https://images-na.ssl-images-amazon.com/images/P/${book.asin}.01.LZZZZZZZ.jpg`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className="group flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 overflow-hidden cursor-pointer"
    >
      <div className="px-4 pt-4 pb-3 flex-1 flex flex-col gap-2">
        {/* Badges row */}
        <div className="flex flex-wrap gap-1.5 mb-1">
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: aud.color, color: "oklch(0.3 0.05 220)" }}>
            {aud.label}
          </span>
          {book.ageGroup && (
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-100">
              {AGE_LABELS[book.ageGroup]}
            </span>
          )}
          {book.badge && (
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
              {book.badge}
            </span>
          )}
        </div>

        {/* Book cover image + title */}
        <div className="flex gap-3 items-start">
          <div className="shrink-0 w-12 h-16 rounded-md overflow-hidden shadow-md bg-gray-100 flex items-center justify-center">
            <img
              src={coverUrl}
              alt={book.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback to placeholder if Amazon image fails to load
                const target = e.currentTarget;
                target.style.display = "none";
                const parent = target.parentElement;
                if (parent) {
                  parent.style.background = "linear-gradient(135deg, oklch(0.48 0.12 192), oklch(0.60 0.14 210))";
                  parent.innerHTML = `<span style="font-size:8px;font-weight:700;color:white;opacity:0.8;padding:2px;text-align:center;line-height:1.2">${book.title.split(":")[0]}</span>`;
                }
              }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-bold text-gray-900 leading-snug group-hover:text-teal-700 transition-colors">
              {book.title}
            </h4>
            <p className="text-xs text-gray-500 mt-0.5 italic">{book.author}</p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <StarRating rating={book.rating} />
          <span className="text-xs text-gray-400">({book.reviewCount} reviews)</span>
        </div>

        {/* Description */}
        <p className="text-xs text-gray-600 leading-relaxed line-clamp-3 flex-1">{book.description}</p>
      </div>

      {/* Footer */}
      <div className="px-4 pb-4 pt-2 flex items-center justify-between border-t border-gray-50 mt-auto gap-2">
        <span className="text-sm font-bold text-gray-900">{book.price}</span>
        <div className="flex items-center gap-1.5">
          {/* Share button — stops propagation so it doesn't navigate to Amazon */}
          <button
            onClick={handleShare}
            title={copied ? "Link copied!" : "Share this item"}
            className="flex items-center justify-center w-7 h-7 rounded-lg border border-gray-200 text-gray-400 hover:text-teal-600 hover:border-teal-300 transition-all duration-150 active:scale-95"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-green-500" /> : <Share2 className="h-3.5 w-3.5" />}
          </button>
          {/* Buy Now button */}
          <span
            className="flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1.5 rounded-lg text-white transition-all duration-150 group-hover:opacity-90 active:scale-95"
            style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
          >
            <ShoppingCart className="h-3 w-3" />
            Buy Now
          </span>
        </div>
      </div>
    </a>
  );
}

type SortOption = "default" | "rating" | "price-low" | "price-high";
type AgeFilter = "all" | "0-3" | "4-12" | "13-17" | "18+" | "all-ages";
type AudienceFilter = "all" | AffiliateBook["audience"];

interface AffiliateBooksProps {
  books: AffiliateBook[];
  title?: string;
  subtitle?: string;
  searchQuery?: string;
  searchUrl?: string;
}

export default function AffiliateBooks({ books, title = "Recommended Books", subtitle, searchQuery, searchUrl }: AffiliateBooksProps) {
  const searchLink = searchUrl ?? `https://www.amazon.com/s?k=${encodeURIComponent(searchQuery ?? "")}&tag=${AFFILIATE_TAG}`;
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [ageFilter, setAgeFilter] = useState<AgeFilter>("all");
  const [audienceFilter, setAudienceFilter] = useState<AudienceFilter>("all");
  const PAGE_SIZE = 6;
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredAndSorted = useMemo(() => {
    let result = [...books];
    // Filter by age group
    if (ageFilter !== "all") result = result.filter(b => b.ageGroup === ageFilter || b.ageGroup === "all-ages");
    // Filter by audience
    if (audienceFilter !== "all") result = result.filter(b => b.audience === audienceFilter);
    // Sort
    if (sortBy === "rating") result.sort((a, b) => b.rating - a.rating);
    else if (sortBy === "price-low") result.sort((a, b) => parseFloat(a.price.replace("$", "")) - parseFloat(b.price.replace("$", "")));
    else if (sortBy === "price-high") result.sort((a, b) => parseFloat(b.price.replace("$", "")) - parseFloat(a.price.replace("$", "")));
    return result;
  }, [books, sortBy, ageFilter, audienceFilter]);

  // Reset visible count when filters change
  const prevFilters = useMemo(() => ({ sortBy, ageFilter, audienceFilter }), [sortBy, ageFilter, audienceFilter]);
  const [lastFilters, setLastFilters] = useState(prevFilters);
  if (lastFilters !== prevFilters) {
    setLastFilters(prevFilters);
    setVisibleCount(PAGE_SIZE);
  }

  const visibleBooks = filteredAndSorted.slice(0, visibleCount);
  const hasMore = visibleCount < filteredAndSorted.length;

  const hasAgeGroups = books.some(b => b.ageGroup);

  return (
    <section className="mt-8">
      {/* Section header */}
      <div className="flex flex-wrap items-start justify-between mb-4 gap-3">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{title}</h3>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>
        {(searchQuery || searchUrl) && (
          <a
            href={searchLink}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="shrink-0 text-xs font-semibold px-3 py-2 rounded-xl border transition-all hover:-translate-y-0.5"
            style={{ color: "oklch(0.48 0.12 192)", borderColor: "oklch(0.88 0.04 192)", backgroundColor: "oklch(0.97 0.02 192)" }}
          >
            Browse All on Amazon →
          </a>
        )}
      </div>

      {/* Filter / sort bar */}
      <div className="flex flex-wrap gap-2 mb-4">
        {/* Sort dropdown */}
        <div className="relative">
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as SortOption)}
            className="appearance-none text-xs font-medium pl-3 pr-7 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-300"
          >
            <option value="default">Sort: Default</option>
            <option value="rating">Highest Rated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3 w-3 text-gray-400 pointer-events-none" />
        </div>

        {/* Age group filter — only shown if any books have ageGroup set */}
        {hasAgeGroups && (
          <div className="relative">
            <select
              value={ageFilter}
              onChange={e => setAgeFilter(e.target.value as AgeFilter)}
              className="appearance-none text-xs font-medium pl-3 pr-7 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-300"
            >
              <option value="all">All Age Groups</option>
              <option value="0-3">Ages 0–3</option>
              <option value="4-12">Ages 4–12</option>
              <option value="13-17">Ages 13–17</option>
              <option value="18+">Adults (18+)</option>
              <option value="all-ages">All Ages</option>
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3 w-3 text-gray-400 pointer-events-none" />
          </div>
        )}

        {/* Audience filter */}
        <div className="relative">
          <select
            value={audienceFilter}
            onChange={e => setAudienceFilter(e.target.value as AudienceFilter)}
            className="appearance-none text-xs font-medium pl-3 pr-7 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-300"
          >
            <option value="all">All Audiences</option>
            <option value="parents">For Parents</option>
            <option value="professionals">For Professionals</option>
            <option value="self">For Self-Advocates</option>
            <option value="children">For Kids</option>
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3 w-3 text-gray-400 pointer-events-none" />
        </div>

        {/* Result count */}
        <span className="text-xs text-gray-400 self-center ml-1">
          {filteredAndSorted.length} of {books.length} books
        </span>
      </div>

      {/* Book grid */}
      {filteredAndSorted.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleBooks.map(book => (
            <BookCard key={book.asin} book={book} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10 text-gray-400">
          <BookOpen className="h-8 w-8 mx-auto mb-2 opacity-40" />
          <p className="text-sm">No books match the selected filters.</p>
          <button onClick={() => { setAgeFilter("all"); setAudienceFilter("all"); }} className="mt-2 text-xs text-teal-600 hover:underline">Clear filters</button>
        </div>
      )}

      {/* Load More / pagination */}
      {hasMore && (
        <div className="mt-6 flex flex-col items-center gap-2">
          <button
            onClick={() => setVisibleCount(c => c + PAGE_SIZE)}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md active:scale-95"
            style={{ color: "oklch(0.48 0.12 192)", borderColor: "oklch(0.88 0.04 192)", backgroundColor: "oklch(0.97 0.02 192)" }}
          >
            Load More Books
            <span className="text-xs opacity-60">({filteredAndSorted.length - visibleCount} remaining)</span>
          </button>
          <p className="text-xs text-gray-400">Showing {visibleCount} of {filteredAndSorted.length} books</p>
        </div>
      )}
      {!hasMore && filteredAndSorted.length > PAGE_SIZE && (
        <p className="mt-4 text-xs text-gray-400 text-center">All {filteredAndSorted.length} books shown</p>
      )}

      {/* Affiliate disclosure */}
      <p className="mt-4 text-[11px] text-gray-400 text-center">
        <span className="font-semibold">Disclosure:</span> Ability Village participates in the Amazon Associates program. Purchases made through these links support this site at no extra cost to you.
      </p>
    </section>
  );
}

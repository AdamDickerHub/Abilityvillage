import { ExternalLink, Star, ShoppingCart, BookOpen } from "lucide-react";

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
  parents:       { label: "For Parents",       color: "oklch(0.96 0.04 192)" },
  professionals: { label: "For Professionals", color: "oklch(0.96 0.04 260)" },
  self:          { label: "For Self-Advocates", color: "oklch(0.96 0.06 140)" },
  children:      { label: "For Kids",           color: "oklch(0.96 0.06 55)"  },
};

function BookCard({ book }: { book: AffiliateBook }) {
  const url = buildAffiliateUrl(book.asin);
  const aud = AUDIENCE_LABELS[book.audience];
  return (
    <div className="group flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 overflow-hidden">
      {/* Header strip */}
      <div className="px-4 pt-4 pb-3 flex-1 flex flex-col gap-2">
        {/* Badges */}
        <div className="flex flex-wrap gap-1.5 mb-1">
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: aud.color, color: "oklch(0.3 0.05 220)" }}>
            {aud.label}
          </span>
          {book.badge && (
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
              {book.badge}
            </span>
          )}
        </div>

        {/* Book icon + title */}
        <div className="flex gap-3">
          <div className="shrink-0 w-10 h-14 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.94 0.04 192)" }}>
            <BookOpen className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-bold text-gray-900 leading-snug line-clamp-2 group-hover:text-teal-700 transition-colors">
              {book.title}
            </h4>
            <p className="text-xs text-gray-500 mt-0.5">{book.author}</p>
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
      <div className="px-4 pb-4 pt-2 flex items-center justify-between border-t border-gray-50 mt-auto">
        <span className="text-base font-bold text-gray-900">{book.price}</span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl text-white transition-all duration-150 hover:-translate-y-0.5 active:scale-95"
          style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
        >
          <ShoppingCart className="h-3.5 w-3.5" />
          View on Amazon
          <ExternalLink className="h-3 w-3 opacity-70" />
        </a>
      </div>
    </div>
  );
}

interface AffiliateBooksProps {
  books: AffiliateBook[];
  title?: string;
  subtitle?: string;
  searchQuery?: string;
  searchUrl?: string;
}

export default function AffiliateBooks({ books, title = "Recommended Books", subtitle, searchQuery, searchUrl }: AffiliateBooksProps) {
  const searchLink = searchUrl ?? `https://www.amazon.com/s?k=${encodeURIComponent(searchQuery ?? "")}&tag=${AFFILIATE_TAG}`;
  return (
    <section className="mt-8">
      {/* Section header */}
      <div className="flex items-start justify-between mb-5 gap-4">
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
            Browse All →
          </a>
        )}
      </div>

      {/* Book grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {books.map(book => (
          <BookCard key={book.asin} book={book} />
        ))}
      </div>

      {/* Affiliate disclosure */}
      <p className="mt-4 text-[11px] text-gray-400 text-center">
        <span className="font-semibold">Disclosure:</span> AbilityHub participates in the Amazon Associates program. Purchases made through these links support this site at no extra cost to you.
      </p>
    </section>
  );
}

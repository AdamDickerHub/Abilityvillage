import { ExternalLink, PackageOpen } from "lucide-react";
import { useState } from "react";
import { HUB_BOOK_COVERS } from "@/data/hubBookCovers";
import { getNonBookProductImage } from "@/data/hubNonBookProductImages";
import { useAnalytics } from "@/hooks/useAnalytics";

const AFFILIATE_TAG = "specialnee06a-20";

export type HubProductCollectionProps = {
  title: string;
  description: string;
  queries: { label: string; query: string; note: string }[];
};

function amazonSearchUrl(query: string) {
  return `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${AFFILIATE_TAG}`;
}

type ProductFilter = "all" | "book" | "tool" | "sensory";

function getProductType(query: string, isBook: boolean): Exclude<ProductFilter, "all"> {
  if (isBook) return "book";
  return /(sensory|noise|weighted|fidget|calm)/i.test(query) ? "sensory" : "tool";
}

function getQuickStart(query: string) {
  if (/(sensory|noise|weighted|fidget|calm)/i.test(query)) return "Quick start: introduce one option at a time and stop if it is uncomfortable.";
  if (/(tooth|dental|oral)/i.test(query)) return "Quick start: choose an easy-to-hold option and use it at a comfortable pace.";
  if (/(ramp|grab bar|mobility|cane|fall|home modification|safety)/i.test(query)) return "Quick start: confirm fit and installation needs before relying on any safety item.";
  if (/(aac|communication|planner|organizer|document|binder|iep|benefit|funding|travel|record)/i.test(query)) return "Quick start: begin with one need, label it clearly, and adjust as routines change.";
  return "Quick start: compare features with your daily routine and keep receipts or setup information together.";
}

export default function HubProductCollection({ title, description, queries }: HubProductCollectionProps) {
  const [filter, setFilter] = useState<ProductFilter>("all");
  const { trackEvent } = useAnalytics();
  const filteredQueries = queries.filter(item => filter === "all" || getProductType(item.query, Boolean(HUB_BOOK_COVERS[item.query])) === filter);

  return (
    <section className="my-10 rounded-2xl border border-amber-100 bg-amber-50 p-6 md:p-7">
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800"><PackageOpen className="h-5 w-5" /></div>
        <div><h2 className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h2><p className="mt-1 text-sm leading-relaxed text-slate-700">{description}</p></div>
      </div>
      <div className="mb-4 flex flex-wrap gap-2" aria-label="Filter recommendations by type">
        {(["all", "book", "tool", "sensory"] as const).map(option => (
          <button key={option} type="button" onClick={() => setFilter(option)} aria-pressed={filter === option} className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${filter === option ? "bg-amber-800 text-white" : "bg-white text-amber-900 ring-1 ring-amber-200 hover:bg-amber-100"}`}>
            {option === "all" ? "All" : option === "book" ? "Books" : option === "tool" ? "Tools" : "Sensory"}
          </button>
        ))}
        {filter !== "all" && <button type="button" onClick={() => setFilter("all")} className="rounded-full px-3 py-1.5 text-xs font-bold text-slate-600 underline decoration-slate-300 underline-offset-2 transition hover:text-slate-900">Reset filters</button>}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {filteredQueries.map(item => {
          const book = HUB_BOOK_COVERS[item.query];
          const productImage = book ? undefined : getNonBookProductImage(item.query);
          const displayTitle = book?.title ?? item.label;
          const destination = book?.amazonQuery ?? item.query;
          const itemType = getProductType(item.query, Boolean(book));
          const summary = book ? `${book.title} by ${book.author}. ${item.note}` : `${item.label}. ${item.note}`;
          return <a key={item.query} href={amazonSearchUrl(destination)} target="_blank" rel="noreferrer sponsored" onClick={() => trackEvent("hub_product_opened", { hub_title: title, product_type: itemType })} aria-label={`${displayTitle}. ${summary}. Opens Amazon in a new tab.`} className="group relative flex gap-3 overflow-hidden rounded-xl bg-white p-4 shadow-sm ring-1 ring-amber-100 transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2">
            <div className="flex h-24 w-16 shrink-0 items-center justify-center overflow-hidden rounded-md bg-amber-100 text-amber-800 shadow-sm">
              {book ? <img src={book.coverUrl} alt={`Cover of ${book.title}`} loading="lazy" className="h-full w-full object-cover" onError={(event) => { event.currentTarget.style.display = "none"; }} /> : productImage ? <img src={productImage.src} alt={productImage.alt} loading="lazy" className="h-full w-full object-cover" onError={(event) => { event.currentTarget.style.display = "none"; }} /> : <PackageOpen className="h-5 w-5" aria-hidden="true" />}
            </div>
            <div className="min-w-0 flex-1"><div className="mb-1 flex items-start justify-between gap-2"><h3 className="text-sm font-bold leading-snug text-slate-900">{displayTitle}</h3><ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" /></div>{book && <p className="mb-1 text-[11px] font-medium text-slate-500">{book.author}</p>}<p className="text-xs leading-relaxed text-slate-600">{item.note}</p>{itemType !== "book" && <p className="mt-2 border-l-2 border-amber-300 pl-2 text-[11px] leading-relaxed text-slate-600"><span className="font-bold text-slate-700">Quick start: </span>{getQuickStart(item.query).replace("Quick start: ", "")}</p>}<span className="mt-2 inline-flex text-xs font-bold text-amber-800">Buy Now</span></div>
            <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-slate-900/95 px-3 py-2 text-[11px] leading-relaxed text-white transition duration-200 group-hover:translate-y-0 group-focus:translate-y-0">{summary}</span>
          </a>;
        })}
      </div>
      {filteredQueries.length === 0 && <p className="rounded-lg bg-white px-4 py-3 text-sm text-slate-600 ring-1 ring-amber-100">No recommendations in this category are listed for this hub yet. Choose “All” to see available options.</p>}
      <p className="mt-4 text-[11px] leading-relaxed text-slate-500">Ability Village may earn a commission from qualifying purchases at no additional cost to you. Product selections are for general information and are not medical, legal, financial, or professional advice.</p>
    </section>
  );
}

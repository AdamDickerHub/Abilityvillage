import { ExternalLink, PackageOpen } from "lucide-react";
import { HUB_BOOK_COVERS } from "@/data/hubBookCovers";
import { getNonBookProductImage } from "@/data/hubNonBookProductImages";

const AFFILIATE_TAG = "specialnee06a-20";

export type HubProductCollectionProps = {
  title: string;
  description: string;
  queries: { label: string; query: string; note: string }[];
};

function amazonSearchUrl(query: string) {
  return `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${AFFILIATE_TAG}`;
}

export default function HubProductCollection({ title, description, queries }: HubProductCollectionProps) {
  return (
    <section className="my-10 rounded-2xl border border-amber-100 bg-amber-50 p-6 md:p-7">
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800"><PackageOpen className="h-5 w-5" /></div>
        <div><h2 className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h2><p className="mt-1 text-sm leading-relaxed text-slate-700">{description}</p></div>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {queries.map(item => {
          const book = HUB_BOOK_COVERS[item.query];
          const productImage = book ? undefined : getNonBookProductImage(item.query);
          const displayTitle = book?.title ?? item.label;
          const destination = book?.amazonQuery ?? item.query;
          return <a key={item.query} href={amazonSearchUrl(destination)} target="_blank" rel="noreferrer sponsored" className="group flex gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-amber-100 transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex h-24 w-16 shrink-0 items-center justify-center overflow-hidden rounded-md bg-amber-100 text-amber-800 shadow-sm">
              {book ? <img src={book.coverUrl} alt={`Cover of ${book.title}`} loading="lazy" className="h-full w-full object-cover" onError={(event) => { event.currentTarget.style.display = "none"; }} /> : productImage ? <img src={productImage.src} alt={productImage.alt} loading="lazy" className="h-full w-full object-cover" onError={(event) => { event.currentTarget.style.display = "none"; }} /> : <PackageOpen className="h-5 w-5" aria-hidden="true" />}
            </div>
            <div className="min-w-0 flex-1"><div className="mb-1 flex items-start justify-between gap-2"><h3 className="text-sm font-bold leading-snug text-slate-900">{displayTitle}</h3><ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" /></div>{book && <p className="mb-1 text-[11px] font-medium text-slate-500">{book.author}</p>}<p className="text-xs leading-relaxed text-slate-600">{item.note}</p><span className="mt-2 inline-flex text-xs font-bold text-amber-800">Buy Now</span></div>
          </a>;
        })}
      </div>
      <p className="mt-4 text-[11px] leading-relaxed text-slate-500">Ability Village may earn a commission from qualifying purchases at no additional cost to you. Product selections are for general information and are not medical, legal, financial, or professional advice.</p>
    </section>
  );
}

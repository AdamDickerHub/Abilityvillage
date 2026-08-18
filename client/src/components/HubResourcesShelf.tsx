import { BookOpen, ExternalLink, PackageOpen } from "lucide-react";
import { HUB_RESOURCE_SHELVES } from "@shared/hubResources";

const AFFILIATE_TAG = "specialnee06a-20";

function amazonSearchUrl(query: string) {
  return `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${AFFILIATE_TAG}`;
}

export default function HubResourcesShelf({ hubKey, accentColor = "oklch(0.48 0.12 192)" }: { hubKey: string; accentColor?: string }) {
  const shelf = HUB_RESOURCE_SHELVES[hubKey];
  if (!shelf) return null;

  return <section id="hub-resources" className="scroll-mt-28 border-b border-amber-100 bg-[oklch(0.985_0.02_85)] py-10 md:py-12"><div className="container"><div className="mb-6 max-w-3xl"><div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl text-white" style={{ backgroundColor: accentColor }}><BookOpen className="h-5 w-5" /></span><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-800">Hub resources</p><h2 className="mt-0.5 font-serif text-2xl font-bold text-slate-950">{shelf.title}</h2></div></div><p className="mt-3 text-sm leading-relaxed text-slate-700">{shelf.description}</p></div><div className="grid gap-4 md:grid-cols-3">{shelf.items.map((resource) => <a key={resource.title} href={amazonSearchUrl(resource.query)} target="_blank" rel="noreferrer sponsored" className="group overflow-hidden rounded-2xl border border-amber-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"><div className="flex min-h-[176px] items-center gap-4 border-b border-amber-50 bg-[oklch(0.99_0.018_85)] p-4">{resource.kind === "book" && resource.coverUrl ? <img src={resource.coverUrl} alt={`Cover of ${resource.title}`} loading="lazy" decoding="async" className="h-36 w-24 shrink-0 rounded-md border border-slate-200 bg-white object-contain shadow-sm" /> : <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-800"><PackageOpen className="h-10 w-10" /></div>}<div className="min-w-0"><p className="text-[11px] font-bold uppercase tracking-[0.13em] text-amber-800">{resource.kind === "book" ? "Book" : "Practical item"}</p><h3 className="mt-1 font-serif text-lg font-bold leading-snug text-slate-950">{resource.title}</h3>{resource.author && <p className="mt-1 text-xs font-medium text-slate-500">{resource.author}</p>}</div></div><div className="p-4"><p className="text-sm leading-relaxed text-slate-600">{resource.description}</p><span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-amber-800">Buy Now <ExternalLink className="h-4 w-4" /></span></div></a>)}</div><p className="mt-5 text-[11px] leading-relaxed text-slate-500">Ability Village may earn a commission from qualifying purchases at no additional cost to you. Resource selections are general information and are not medical, legal, financial, or professional advice.</p></div></section>;
}

import { Link } from "wouter";
import { ArrowRight, Sparkles } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { DEFAULT_HUB_FEATURED_RESOURCES, type HubFeaturedResource as HubFeaturedResourceData } from "@shared/hubFeaturedResources";

type Props = { hubKey: string; accentColor?: string };

export default function HubFeaturedResource({ hubKey, accentColor = "oklch(0.48 0.12 192)" }: Props) {
  const fallback = DEFAULT_HUB_FEATURED_RESOURCES[hubKey];
  const { data } = trpc.hubPathways.getFeaturedResource.useQuery({ hubKey }, { enabled: Boolean(fallback) });
  if (!fallback) return null;
  const resource: HubFeaturedResourceData = data?.resource ?? fallback;

  return (
    <aside className="border-b border-slate-100 bg-white py-5">
      <div className="container">
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm md:flex-row md:items-center md:justify-between md:p-6">
          <div className="flex min-w-0 gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm" style={{ backgroundColor: accentColor }}><Sparkles className="h-5 w-5" /></span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">Featured resource</p>
              <h2 className="mt-1 font-serif text-xl font-bold text-slate-950">{resource.title}</h2>
              <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-600">{resource.description}</p>
            </div>
          </div>
          <Link href={resource.href} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white transition hover:brightness-95" style={{ backgroundColor: accentColor }}>{resource.ctaLabel}<ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </aside>
  );
}

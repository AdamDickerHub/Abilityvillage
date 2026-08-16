import { ArrowUpRight, BookOpen } from "lucide-react";
import { Link } from "wouter";

export type HubConditionLink = {
  label: string;
  href: string;
  note: string;
};

export function ConditionToHubCards({
  title = "Condition guides that may be relevant",
  description,
  conditions,
  accentColor = "oklch(0.48 0.12 192)",
}: {
  title?: string;
  description: string;
  conditions: HubConditionLink[];
  accentColor?: string;
}) {
  return (
    <section data-testid="condition-to-hub-cards" className="rounded-3xl border border-sky-100 bg-sky-50/70 p-6 md:p-8">
      <div className="mb-5 flex gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm" style={{ color: accentColor }}>
          <BookOpen className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em]" style={{ color: accentColor }}>Explore by condition</p>
          <h2 className="mt-1 text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">{description}</p>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {conditions.map((condition) => (
          <Link key={condition.href} href={condition.href} className="group flex min-h-36 flex-col rounded-2xl border border-sky-100 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2">
            <span className="text-sm font-bold text-slate-900 group-hover:text-sky-900">{condition.label}</span>
            <span className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">{condition.note}</span>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold" style={{ color: accentColor }}>Open condition guide <ArrowUpRight className="h-3.5 w-3.5" /></span>
          </Link>
        ))}
      </div>
    </section>
  );
}

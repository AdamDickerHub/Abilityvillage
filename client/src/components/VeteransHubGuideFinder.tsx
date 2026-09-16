import { useMemo, useState } from "react";
import { Link } from "wouter";
import { AlertTriangle, ArrowRight, Search, X } from "lucide-react";
import { VETERANS_TRANSITION_GUIDES } from "@/pages/veterans/VeteransTransitionGuide";
import { VETERANS_CIVILIAN_GUIDES } from "@/data/veteransCivilianGuides";
import { VETERANS_FAMILY_REINTEGRATION_GUIDES } from "@/data/veteransFamilyReintegrationGuides";
import { VETERANS_EXTENDED_SUPPORT_GUIDES } from "@/data/veteransExtendedSupportGuides";

type GuideCategory = "transition" | "civilian" | "family" | "everyday" | "urgent";

type HubGuide = {
  slug: string;
  title: string;
  description: string;
  audience: string;
  category: Exclude<GuideCategory, "urgent">;
  categoryLabel: string;
  href: string;
  isUrgent: boolean;
};

const CATEGORIES: { id: GuideCategory | "all"; label: string }[] = [
  { id: "all", label: "All guide categories" },
  { id: "transition", label: "Transition & VA start" },
  { id: "civilian", label: "Career & civilian work" },
  { id: "family", label: "Family & coming home" },
  { id: "everyday", label: "Health, stability & advocacy" },
  { id: "urgent", label: "Urgent & safety" },
];

const HUB_GUIDES: HubGuide[] = [
  ...VETERANS_TRANSITION_GUIDES.map((guide) => ({
    slug: guide.slug,
    title: guide.title,
    description: guide.description,
    audience: "Veteran",
    category: "transition" as const,
    categoryLabel: "Transition & VA start",
    href: `/veterans/${guide.slug}`,
    isUrgent: false,
  })),
  ...VETERANS_CIVILIAN_GUIDES.map((guide) => ({
    slug: guide.slug,
    title: guide.title,
    description: guide.description,
    audience: "Veteran",
    category: "civilian" as const,
    categoryLabel: "Career & civilian work",
    href: `/veterans/civilian-transition/${guide.slug}`,
    isUrgent: false,
  })),
  ...VETERANS_FAMILY_REINTEGRATION_GUIDES.map((guide) => ({
    slug: guide.slug,
    title: guide.title,
    description: guide.description,
    audience: guide.audience,
    category: "family" as const,
    categoryLabel: "Family & coming home",
    href: `/veterans/family-reintegration/${guide.slug}`,
    isUrgent: guide.hasImmediateHelp,
  })),
  ...VETERANS_EXTENDED_SUPPORT_GUIDES.map((guide) => ({
    slug: guide.slug,
    title: guide.title,
    description: guide.description,
    audience: guide.audience,
    category: "everyday" as const,
    categoryLabel: "Health, stability & advocacy",
    href: `/veterans/everyday-support/${guide.slug}`,
    isUrgent: Boolean(guide.hasImmediateHelp) || guide.pathway === "safety",
  })),
];

function GuideResult({ guide }: { guide: HubGuide }) {
  return (
    <Link href={guide.href} className="group flex gap-4 border-b border-slate-200 py-5 last:border-b-0">
      <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${guide.isUrgent ? "bg-red-700" : "bg-blue-800"}`} aria-hidden="true" />
      <span className="min-w-0 flex-1">
        <span className={`block text-xs font-bold uppercase tracking-wide ${guide.isUrgent ? "text-red-800" : "text-slate-500"}`}>{guide.categoryLabel} · For {guide.audience}</span>
        <span className="mt-1 block text-lg font-bold text-slate-900 group-hover:text-blue-900">{guide.title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-slate-600">{guide.description}</span>
      </span>
      <ArrowRight className={`mt-5 h-5 w-5 shrink-0 ${guide.isUrgent ? "text-red-700" : "text-slate-400 group-hover:text-blue-900"}`} aria-hidden="true" />
    </Link>
  );
}

export default function VeteransHubGuideFinder() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<GuideCategory | "all">("all");
  const normalizedQuery = query.trim().toLowerCase();
  const finderActive = Boolean(normalizedQuery || activeCategory !== "all");

  const matchingGuides = useMemo(() => HUB_GUIDES.filter((guide) => {
    const matchesCategory = activeCategory === "all" || (activeCategory === "urgent" ? guide.isUrgent : guide.category === activeCategory);
    const matchesQuery = !normalizedQuery || `${guide.title} ${guide.description} ${guide.audience} ${guide.categoryLabel}`.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  }), [activeCategory, normalizedQuery]);

  const urgentGuides = matchingGuides.filter((guide) => guide.isUrgent);
  const standardGuides = matchingGuides.filter((guide) => !guide.isUrgent);
  const clearFinder = () => {
    setQuery("");
    setActiveCategory("all");
  };

  return (
    <section data-testid="veterans-hub-guide-finder" className="border-y border-slate-200 py-10 md:py-12" aria-labelledby="veterans-guide-finder-heading">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Find a guide across the Veterans Resource Hub</p>
        <h2 id="veterans-guide-finder-heading" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Start with your question, not a long list</h2>
        <p className="mt-3 text-lg leading-relaxed text-slate-700">Search the transition, civilian work, family, health, household-stability, advocacy, and safety guides in one place. Results open the existing readable guide page, where the original supplied document and source links remain available.</p>
      </div>

      <div className="mt-6 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-950">
        <a href="/veterans/everyday-support/need-help-now" className="font-bold underline underline-offset-4">Need help now?</a> If someone is in immediate danger, call 911. Veterans Crisis Line: 988 then press 1, text 838255, or chat. Urgent and safety-aware matches stay separate below.
      </div>

      <div className="mt-6">
        <label className="relative block">
          <span className="sr-only">Search all Veterans guides</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" aria-hidden="true" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search housing, sleep, records, family, career, benefits…" className="h-12 w-full border border-slate-300 bg-white pl-12 pr-12 text-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-blue-800" />
          {finderActive && <button type="button" onClick={clearFinder} className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center text-slate-600 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800" aria-label="Clear Veterans guide search and category"><X className="h-5 w-5" aria-hidden="true" /></button>}
        </label>
      </div>

      <fieldset className="mt-5">
        <legend className="text-sm font-bold text-slate-800">Guide category</legend>
        <div className="mt-2 flex flex-wrap gap-2" aria-label="Filter Veterans guides by category">
          {CATEGORIES.map((category) => <button key={category.id} type="button" onClick={() => setActiveCategory(category.id)} aria-pressed={activeCategory === category.id} className={`border px-3 py-2 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 ${activeCategory === category.id ? "border-blue-900 bg-blue-900 text-white" : "border-slate-300 bg-white text-slate-700 hover:border-blue-700"}`}>{category.label}</button>)}
        </div>
      </fieldset>

      {!finderActive ? <p data-testid="veterans-hub-guide-finder-total" className="mt-6 text-sm leading-relaxed text-slate-600" aria-live="polite">Search a word or choose a category to see matching guides. There are {HUB_GUIDES.length} guides across the Veterans Resource Hub.</p> : <div className="mt-8" aria-live="polite">
        <p className="border-b border-slate-200 pb-3 text-sm font-semibold text-slate-700">{matchingGuides.length} {matchingGuides.length === 1 ? "matching guide" : "matching guides"}</p>
        {urgentGuides.length > 0 && <section data-testid="veterans-hub-guide-finder-urgent-results" className="border-b border-red-200 bg-red-50 px-5 py-6" aria-labelledby="veterans-guide-finder-urgent-heading">
          <div className="flex items-start gap-3"><AlertTriangle className="mt-1 h-5 w-5 shrink-0 text-red-800" aria-hidden="true" /><div><p className="text-xs font-bold uppercase tracking-widest text-red-900">Urgent or safety-aware result</p><h3 id="veterans-guide-finder-urgent-heading" className="mt-1 text-2xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>These guides are kept separate</h3><p className="mt-1 text-sm leading-relaxed text-slate-700">Immediate danger is an emergency: call 911. These results can be opened without first navigating ordinary planning topics.</p></div></div>
          <div className="mt-3">{urgentGuides.map((guide) => <GuideResult key={`${guide.category}-${guide.slug}`} guide={guide} />)}</div>
        </section>}
        {standardGuides.length > 0 && <section data-testid="veterans-hub-guide-finder-standard-results" className="divide-y divide-slate-200">{standardGuides.map((guide) => <GuideResult key={`${guide.category}-${guide.slug}`} guide={guide} />)}</section>}
        {!matchingGuides.length && <section className="border-b border-slate-200 py-8 text-center"><h3 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>No guides match that search</h3><p className="mt-2 text-slate-600">Try a different word or select another category. For immediate danger, call 911.</p></section>}
      </div>}
    </section>
  );
}

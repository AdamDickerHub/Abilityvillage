import { useMemo, useState, type ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HubVisualMark from "@/components/HubVisualMark";
import SEO from "@/components/SEO";
import { ArrowRight, Compass, Layers3, Link2, Search, ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import { Link } from "wouter";
import { getHubMagazineVisual } from "@/data/hubMagazineVisuals";
import { getGroupedPublishedHubs, HUB_ARCHITECTURE_BY_ID, type HubArchitectureRecord, type HubGroupId } from "@shared/hubArchitecture";

type HubLinkProps = { href: string; children: ReactNode; className?: string };
type DirectoryGroup = ReturnType<typeof getGroupedPublishedHubs>[number];

function HubLink({ href, children, className }: HubLinkProps) {
  if (/^https?:\/\//.test(href)) return <a href={href} target="_blank" rel="noreferrer" className={className}>{children}</a>;
  return <Link href={href} className={className}>{children}</Link>;
}

function HubCard({ hub }: { hub: HubArchitectureRecord }) {
  const destinationFor = (href: string) => href.replace(/#topic-\d+$/, "");
  const relatedHubs = hub.relatedHubIds
    .map((hubId) => HUB_ARCHITECTURE_BY_ID.get(hubId))
    .filter((relatedHub): relatedHub is HubArchitectureRecord => Boolean(relatedHub));
  const visual = getHubMagazineVisual(hub.id);

  return (
    <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md md:p-6">
      <div className="flex items-start gap-4">
        <HubVisualMark hubId={hub.id} size="md" />
        <div className="min-w-0">
          <h3 className="text-xl font-bold leading-snug text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>{hub.title}</h3>
          {visual.magazineLabel !== hub.title && <p className="mt-1 text-xs font-bold uppercase tracking-[0.11em] text-teal-800">Magazine presentation: {visual.magazineLabel}</p>}
          <p className="mt-2 text-sm leading-6 text-slate-600">{hub.description}</p>
        </div>
      </div>

      <ol className="mt-5 space-y-3 border-t border-slate-100 pt-5" aria-label={`${hub.title} task sections`}>
        {hub.topics.map((topic, index) => (
          <li key={topic.label} className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-700">{index + 1}</span>
            <div className="min-w-0">
              <HubLink href={destinationFor(topic.actionHref)} className="font-semibold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
                {topic.label}
              </HubLink>
              <p className="mt-1 text-xs leading-5 text-slate-500">{topic.description}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <HubLink href={hub.rootPath} className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
          Open {hub.title} <ArrowRight className="h-4 w-4" />
        </HubLink>
        {visual.supporterArtwork && <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900">Artwork review in progress</span>}
        {hub.reviewStatus === "editorial review needed" && <span className="text-xs font-medium text-slate-500">Some requested expansion topics remain under editorial review.</span>}
      </div>

      {relatedHubs.length > 0 && (
        <div className="mt-5 border-t border-slate-100 pt-4">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-slate-500"><Link2 className="h-3.5 w-3.5" /> Related Hubs</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {relatedHubs.map((relatedHub) => <HubLink key={relatedHub.id} href={relatedHub.rootPath} className="text-xs font-semibold text-teal-800 underline decoration-teal-200 underline-offset-4 hover:text-teal-950">{relatedHub.title}</HubLink>)}
          </div>
        </div>
      )}
    </article>
  );
}

export default function SupportHubs() {
  const groups = getGroupedPublishedHubs();
  const [query, setQuery] = useState("");
  const [activeGroup, setActiveGroup] = useState<HubGroupId | "all">("all");
  const normalizedQuery = query.trim().toLocaleLowerCase();

  const filteredGroups = useMemo(() => groups.map((group) => ({
    ...group,
    hubs: group.hubs.filter((hub) => {
      const searchableText = [hub.title, hub.currentTitle, hub.description, ...hub.topics.flatMap((topic) => [topic.label, topic.description])].join(" ").toLocaleLowerCase();
      return (activeGroup === "all" || activeGroup === group.id) && (!normalizedQuery || searchableText.includes(normalizedQuery));
    }),
  })).filter((group) => group.hubs.length > 0), [activeGroup, groups, normalizedQuery]);

  const visibleHubCount = filteredGroups.reduce((total, group) => total + group.hubs.length, 0);
  const resetFilters = () => { setQuery(""); setActiveGroup("all"); };

  return (
    <>
      <SEO
        title="Support Hubs — Find a Clear Next Step | Ability Village"
        description="Browse Ability Village Support Hubs by family support, rights and planning, health and wellbeing, independent living, and community participation."
        url="/hubs"
        keywords="Ability Village support hubs, disability resource hubs, family support, disability health resources, advocacy and planning"
        breadcrumbs={[{ name: "Support Hubs", url: "https://abilityvillage.com/hubs" }]}
      />
      <Header />
      <main className="min-h-screen bg-slate-50 pt-[88px]">
        <section className="border-b border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 py-12 text-white md:py-16">
          <div className="container max-w-6xl">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-teal-100">
                <Layers3 className="h-4 w-4" /> Ability Village navigation
              </div>
              <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>Explore our hubs, organized around the next thing you need to do.</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">Search a clear directory of every Ability Village Resource Hub. Each hub keeps its published guides, tools, safety pathways, and existing public URL.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/start-with-your-situation" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-teal-900 transition-colors hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-950"><Compass className="h-4 w-4" /> Start with my situation</Link>
                <Link href="/magazine" className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-950">View the Magazine preview <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white py-5">
          <div className="container max-w-6xl" aria-label="Search and filter Support Hubs">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <label className="relative block w-full max-w-xl">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a hub, task, or topic" className="min-h-12 w-full rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-12 text-sm text-slate-900 shadow-sm outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/25" aria-label="Search Support Hubs" />
                {query && <button type="button" onClick={() => setQuery("")} className="absolute right-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-700" aria-label="Clear hub search"><X className="h-4 w-4" /></button>}
              </label>
              <p className="text-sm font-semibold text-slate-700" aria-live="polite">{visibleHubCount} of {groups.reduce((total, group) => total + group.hubs.length, 0)} hubs shown</p>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-slate-500"><SlidersHorizontal className="h-3.5 w-3.5" /> Filter by life area</span>
              <button type="button" onClick={() => setActiveGroup("all")} className={`rounded-full border px-3 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2 ${activeGroup === "all" ? "border-teal-700 bg-teal-700 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-teal-300 hover:bg-teal-50"}`}>All hubs</button>
              {groups.map((group) => <button key={group.id} type="button" onClick={() => setActiveGroup(group.id)} className={`rounded-full border px-3 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2 ${activeGroup === group.id ? "border-teal-700 bg-teal-700 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-teal-300 hover:bg-teal-50"}`}>{group.title}</button>)}
            </div>
          </div>
        </section>

        <div className="container max-w-6xl py-10 md:py-14">
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
            <div className="flex gap-3"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" /><p><strong>Clear scope, no duplicate pages:</strong> this directory organizes published Ability Village pathways. Magazine-facing presentation labels and submitted supporter artwork do not create new programs, provider approvals, or changed hub routes.</p></div>
          </div>

          {filteredGroups.length > 0 ? (
            <div className="mt-10 space-y-14">
              {filteredGroups.map((group: DirectoryGroup) => (
                <section key={group.id} id={group.id} className="scroll-mt-28" aria-labelledby={`${group.id}-heading`}>
                  <div className="max-w-3xl">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">Support Hub group</p>
                    <h2 id={`${group.id}-heading`} className="mt-2 text-3xl font-bold text-slate-950 md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>{group.title}</h2>
                    <p className="mt-3 text-base leading-7 text-slate-600">{group.description}</p>
                  </div>
                  <div className="mt-6 grid gap-5 lg:grid-cols-2">
                    {group.hubs.map((hub) => <HubCard key={hub.id} hub={hub} />)}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <section className="mt-10 rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm">
              <Search className="mx-auto h-9 w-9 text-teal-700" />
              <h2 className="mt-4 text-2xl font-bold text-slate-950">No hubs match that search yet.</h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-600">Try a broader word such as “school,” “care,” “housing,” “benefits,” or “health,” or reset the life-area filter.</p>
              <button type="button" onClick={resetFilters} className="mt-6 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">Reset directory filters</button>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

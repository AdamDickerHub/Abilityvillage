import { useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Compass, Search, SlidersHorizontal, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HubVisualMark from "@/components/HubVisualMark";
import SEO from "@/components/SEO";
import { getGroupedPublishedHubs, type HubGroupId } from "@shared/hubArchitecture";

type DirectoryGroup = ReturnType<typeof getGroupedPublishedHubs>[number];

function HubCard({ hub }: { hub: DirectoryGroup["hubs"][number] }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md md:p-6">
      <div className="flex items-start gap-4">
        <HubVisualMark hubId={hub.id} size="md" />
        <div className="min-w-0">
          <h3 className="text-xl font-bold leading-snug text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>{hub.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{hub.description}</p>
        </div>
      </div>
      <div className="mt-6">
        <Link href={hub.rootPath} className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
          Explore hub <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

export default function SupportHubs() {
  const groups = getGroupedPublishedHubs();
  const [query, setQuery] = useState("");
  const [activeGroup, setActiveGroup] = useState<HubGroupId | "all">("all");
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const totalHubCount = groups.reduce((total, group) => total + group.hubs.length, 0);

  const filteredGroups = useMemo(() => groups.map((group) => ({
    ...group,
    hubs: group.hubs.filter((hub) => {
      const searchableText = [hub.title, hub.description].join(" ").toLocaleLowerCase();
      return (activeGroup === "all" || activeGroup === group.id) && (!normalizedQuery || searchableText.includes(normalizedQuery));
    }),
  })).filter((group) => group.hubs.length > 0), [activeGroup, groups, normalizedQuery]);

  const visibleHubCount = filteredGroups.reduce((total, group) => total + group.hubs.length, 0);
  const resetFilters = () => { setQuery(""); setActiveGroup("all"); };

  return (
    <>
      <SEO
        title="Explore Our Hubs | Ability Village"
        description="Find an Ability Village hub for family support, planning, health, independent living, and community participation."
        url="/hubs"
        keywords="Ability Village hubs, disability resources, family support, advocacy, health and independent living"
        breadcrumbs={[{ name: "Explore Our Hubs", url: "https://abilityvillage.com/hubs" }]}
      />
      <Header />
      <main className="min-h-screen bg-slate-50 pt-[88px]">
        <section className="border-b border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 py-12 text-white md:py-16">
          <div className="container max-w-6xl">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-teal-100"><Compass className="h-4 w-4" /> Explore Our Hubs</p>
              <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>Find a hub that fits what matters to you right now.</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">Start with a life area, then choose the guides, tools, and support options that feel useful. You can explore at your own pace.</p>
              <Link href="/start-with-your-situation" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-teal-900 transition-colors hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-950">Not sure where to begin? Start Here <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white py-5">
          <div className="container max-w-6xl" aria-label="Search and filter hubs">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <label className="relative block w-full max-w-xl">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search hubs" className="min-h-12 w-full rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-12 text-sm text-slate-900 shadow-sm outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/25" aria-label="Search hubs" />
                {query && <button type="button" onClick={() => setQuery("")} className="absolute right-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-700" aria-label="Clear hub search"><X className="h-4 w-4" /></button>}
              </label>
              <p className="text-sm font-semibold text-slate-700" aria-live="polite">{visibleHubCount} of {totalHubCount} hubs shown</p>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-slate-500"><SlidersHorizontal className="h-3.5 w-3.5" /> Filter by life area</span>
              <button type="button" aria-pressed={activeGroup === "all"} onClick={() => setActiveGroup("all")} className={`rounded-full border px-3 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2 ${activeGroup === "all" ? "border-teal-700 bg-teal-700 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-teal-300 hover:bg-teal-50"}`}>All hubs</button>
              {groups.map((group) => <button key={group.id} type="button" aria-pressed={activeGroup === group.id} onClick={() => setActiveGroup(group.id)} className={`rounded-full border px-3 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2 ${activeGroup === group.id ? "border-teal-700 bg-teal-700 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-teal-300 hover:bg-teal-50"}`}>{group.title}</button>)}
            </div>
          </div>
        </section>

        <div className="container max-w-6xl py-10 md:py-14">
          {filteredGroups.length > 0 ? (
            <div className="space-y-14">
              {filteredGroups.map((group) => (
                <section key={group.id} id={group.id} className="scroll-mt-28" aria-labelledby={`${group.id}-heading`}>
                  <div className="max-w-3xl">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">Life area</p>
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
            <section className="rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm">
              <Search className="mx-auto h-9 w-9 text-teal-700" />
              <h2 className="mt-4 text-2xl font-bold text-slate-950">No hubs match that search.</h2>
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

import { useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowDown, ArrowRight, Compass, Search, SlidersHorizontal, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HubVisualMark from "@/components/HubVisualMark";
import HubBadge from "@/components/HubBadge";
import SEO from "@/components/SEO";
import { type HubGroupId } from "@shared/hubArchitecture";
import { getPrioritizedHubGroups } from "@shared/hubNavigation";
import { getHubBadge } from "@shared/hubBadges";

type DirectoryGroup = ReturnType<typeof getPrioritizedHubGroups>[number];

type GroupTheme = {
  eyebrow: string;
  background: string;
  wash: string;
  ink: string;
  line: string;
  glow: string;
};

const groupThemes: Record<HubGroupId, GroupTheme> = {
  "family-everyday": {
    eyebrow: "Start with your day-to-day life",
    background: "#f5fbfa",
    wash: "#dff5ef",
    ink: "#0f766e",
    line: "#9ed9cf",
    glow: "#d8f1e9",
  },
  "learning-rights": {
    eyebrow: "Plan, learn, and speak up",
    background: "#f7f7ff",
    wash: "#e7e9ff",
    ink: "#4338ca",
    line: "#c8caff",
    glow: "#e5e7ff",
  },
  "health-wellbeing": {
    eyebrow: "Care that works for real life",
    background: "#fff9f5",
    wash: "#ffeadb",
    ink: "#b45309",
    line: "#f6c8a7",
    glow: "#ffead9",
  },
  "access-independent": {
    eyebrow: "Build access around your goals",
    background: "#f7fbff",
    wash: "#e2f2ff",
    ink: "#0369a1",
    line: "#aad8f7",
    glow: "#dcefff",
  },
  "community-participation": {
    eyebrow: "Connect, contribute, and belong",
    background: "#fffbef",
    wash: "#fff0b8",
    ink: "#a16207",
    line: "#f0d487",
    glow: "#fff1bd",
  },
};

function HubRoute({ hub, index, theme }: { hub: DirectoryGroup["hubs"][number]; index: number; theme: GroupTheme }) {
  return (
    <Link
      href={hub.rootPath}
      className="group relative flex gap-4 py-5 first:pt-0 last:pb-0 focus:outline-none"
      aria-label={`Explore ${hub.title}`}
    >
      <div className="relative z-10 flex w-20 shrink-0 items-start justify-center pt-0.5">
        {getHubBadge(hub.id) ? <HubBadge hubId={hub.id} className="w-20" /> : <HubVisualMark
          hubId={hub.id}
          size="lg"
          className="[border-radius:9999px] ring-8 ring-white shadow-sm transition-transform duration-200 group-hover:scale-105 group-focus-visible:scale-105"
        />}
      </div>
      <div className="min-w-0 flex-1 border-b border-slate-900/10 pb-5 transition-colors last:border-b-0 group-hover:border-slate-900/25 group-focus-visible:border-slate-900/35">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em]" style={{ color: theme.ink }}>Hub {String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-1 text-2xl font-bold leading-tight text-slate-950 md:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>{hub.title}</h3>
          </div>
          <span className="mt-2 inline-flex shrink-0 items-center gap-1 text-sm font-bold text-slate-700 transition-all group-hover:translate-x-1 group-hover:text-slate-950 group-focus-visible:translate-x-1">
            Explore <ArrowRight className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 md:text-base">{hub.description}</p>
      </div>
    </Link>
  );
}

function GroupRouteMap({ group }: { group: DirectoryGroup }) {
  const theme = groupThemes[group.id];

  return (
    <section
      id={group.id}
      className="scroll-mt-28 overflow-hidden"
      aria-labelledby={`${group.id}-heading`}
      aria-label={group.title}
      style={{ backgroundColor: theme.background }}
    >
      <div className="container relative py-12 md:py-20">
        <div className="pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full opacity-70 blur-3xl" style={{ backgroundColor: theme.glow }} />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-52 w-52 rounded-full opacity-75 blur-3xl" style={{ backgroundColor: theme.wash }} />
        <div className="relative grid gap-9 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-bold uppercase tracking-[0.18em]" style={{ color: theme.ink }}>{theme.eyebrow}</p>
            <h2 id={`${group.id}-heading`} className="mt-3 max-w-md text-4xl font-bold leading-tight text-slate-950 md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>{group.title}</h2>
            <p className="mt-5 max-w-md text-base leading-7 text-slate-700">{group.description}</p>
            <div className="mt-8 hidden items-center gap-3 lg:flex" aria-hidden="true">
              <span className="h-px w-16" style={{ backgroundColor: theme.line }} />
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: theme.ink }} />
              <span className="h-px w-10" style={{ backgroundColor: theme.line }} />
            </div>
          </div>
          <div className="relative" data-testid={`hub-route-map-${group.id}`}>
            <div className="absolute bottom-4 left-7 top-4 w-px" style={{ backgroundColor: theme.line }} aria-hidden="true" />
            <div className="relative">
              {group.hubs.map((hub, index) => <HubRoute key={hub.id} hub={hub} index={index} theme={theme} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function SupportHubs() {
  const groups = getPrioritizedHubGroups();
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
        description={`Explore all ${totalHubCount} Ability Village hubs for family support, planning, health, independent living, newcomer support, and accessible community participation including gardening.`}
        url="/hubs"
        keywords="Ability Village hubs, disability resources, family support, advocacy, health and independent living"
        breadcrumbs={[{ name: "Explore Our Hubs", url: "https://abilityvillage.com/hubs" }]}
      />
      <Header />
      <main className="min-h-screen bg-white pt-[88px]">
        <section className="relative overflow-hidden bg-slate-950 py-14 text-white md:py-24">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_28%,rgba(20,184,166,0.34),transparent_28%),radial-gradient(circle_at_16%_80%,rgba(245,158,11,0.24),transparent_30%)]" />
          <div className="pointer-events-none absolute right-[8%] top-10 hidden h-72 w-72 rounded-full border border-white/15 lg:block" />
          <div className="pointer-events-none absolute right-[15%] top-20 hidden h-52 w-52 rounded-full border border-white/10 lg:block" />
          <div className="container relative max-w-6xl">
            <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_290px]">
              <div className="max-w-3xl">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-teal-200"><Compass className="h-4 w-4" /> Explore Our Hubs</p>
                <h1 className="mt-5 text-5xl font-bold leading-[0.98] md:text-7xl" style={{ fontFamily: "'Playfair Display', serif" }}>One village. Many ways in.</h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">Choose the part of life that is most present today. Every hub is a different entry point, not a required sequence.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#hub-map" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-950">Find a hub <ArrowDown className="h-4 w-4" /></a>
                  <Link href="/start-with-your-situation" className="inline-flex items-center gap-2 rounded-full border border-white/35 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-950">Not sure? Start Here <ArrowRight className="h-4 w-4" /></Link>
                  <Link href="/self-advocates" data-testid="hub-directory-neurodiversity-entry" className="inline-flex items-center gap-2 rounded-full border border-amber-200/65 px-5 py-3 text-sm font-bold text-amber-100 transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-100 focus:ring-offset-2 focus:ring-offset-slate-950">Neurodivergent Adults &amp; Self-Advocacy <ArrowRight className="h-4 w-4" /></Link>
                </div>
              </div>
              <div className="hidden grid-cols-3 gap-3 lg:grid" aria-hidden="true">
                {groups.map((group, index) => {
                  const theme = groupThemes[group.id];
                  return <span key={group.id} className={`flex h-20 items-end rounded-full p-3 ${index === 1 ? "translate-y-8" : ""}`} style={{ backgroundColor: theme.wash }}><span className="h-3 w-3 rounded-full" style={{ backgroundColor: theme.ink }} /></span>;
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="hub-map" className="scroll-mt-24 bg-white py-8 md:py-10">
          <div className="container max-w-6xl" aria-label="Search and filter hubs">
            <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <label className="relative block max-w-2xl border-b-2 border-slate-300 transition-colors focus-within:border-teal-700">
                <Search className="pointer-events-none absolute left-0 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search hubs by a life area or need" className="min-h-12 w-full bg-transparent py-3 pl-8 pr-10 text-base text-slate-900 outline-none placeholder:text-slate-500" aria-label="Search hubs" />
                {query && <button type="button" onClick={() => setQuery("")} className="absolute right-0 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-700" aria-label="Clear hub search"><X className="h-4 w-4" /></button>}
              </label>
              <p className="text-sm font-bold text-slate-700" aria-live="polite">{visibleHubCount} of {totalHubCount} hubs shown</p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-slate-500"><SlidersHorizontal className="h-3.5 w-3.5" /> Show</span>
              <button type="button" aria-pressed={activeGroup === "all"} onClick={() => setActiveGroup("all")} className={`border-b-2 px-0.5 py-1 text-sm font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2 ${activeGroup === "all" ? "border-teal-700 text-teal-800" : "border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-950"}`}>All hubs</button>
              {groups.map((group) => <button key={group.id} type="button" aria-pressed={activeGroup === group.id} onClick={() => setActiveGroup(group.id)} className={`border-b-2 px-0.5 py-1 text-sm font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2 ${activeGroup === group.id ? "border-teal-700 text-teal-800" : "border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-950"}`}>{group.title}</button>)}
            </div>
          </div>
        </section>

        {filteredGroups.length > 0 ? (
          <div>
            {filteredGroups.map((group) => <GroupRouteMap key={group.id} group={group} />)}
          </div>
        ) : (
          <section className="bg-slate-50 px-6 py-20 text-center">
            <Search className="mx-auto h-9 w-9 text-teal-700" />
            <h2 className="mt-4 text-3xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>No hubs match that search.</h2>
            <p className="mx-auto mt-3 max-w-lg text-base leading-7 text-slate-600">Try a broader word such as “school,” “care,” “housing,” “benefits,” or “health,” or reset the life-area filter.</p>
            <button type="button" onClick={resetFilters} className="mt-7 border-b-2 border-teal-700 px-1 py-2 text-sm font-bold text-teal-800 transition-colors hover:text-teal-950 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">Reset directory filters</button>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}

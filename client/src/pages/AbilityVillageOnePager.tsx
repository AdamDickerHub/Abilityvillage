import { Link } from "wouter";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Download,
  HeartHandshake,
  MapPinned,
  Search,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import AbilityVillageLogo from "@/components/AbilityVillageLogo";
import OnePagerShareTools from "@/components/OnePagerShareTools";
import { useOnePagerTracking } from "@/hooks/useOnePagerTracking";
import { COMMUNITY_HUB_COUNT, COMMUNITY_HUB_REGISTRY } from "@shared/communityHubs";
import { getOnePagerAudience, ONE_PAGER_AUDIENCE_KEYS } from "@shared/onePagerAudiences";

const NAVY = "oklch(0.21 0.07 245)";
const DEEP_TEAL = "oklch(0.31 0.09 202)";
const TEAL = "oklch(0.48 0.12 192)";
const GOLD = "oklch(0.74 0.14 70)";

const PATHWAYS = [
  {
    number: "01",
    icon: Compass,
    eyebrow: "Start with your situation",
    title: "Find the next step that fits today.",
    copy: "Choose a pathway based on what is happening now, then move into guides, local discovery, and tools without having to learn the entire system first.",
    action: "Start here",
    href: "/start-with-your-situation",
  },
  {
    number: "02",
    icon: MapPinned,
    eyebrow: "Explore practical support",
    title: "Use focused hubs, not a wall of links.",
    copy: "Each Resource Hub organizes information around a community, life role, or support need—so families, self-advocates, and partners can find a clearer route.",
    action: "Browse hubs",
    href: "#resource-hubs",
  },
  {
    number: "03",
    icon: Search,
    eyebrow: "Connect with help",
    title: "Search for support with more context.",
    copy: "Explore the public directory by professional type, condition, location, language, access needs, and other published service details.",
    action: "Open the directory",
    href: "/directory",
  },
] as const;

const PARTICIPATION_PATHS = [
  {
    label: "Find help",
    title: "Begin with a question, not a category.",
    copy: "Use the situation-first pathway when you are unsure where to start or which hub fits your needs.",
    href: "/start-with-your-situation",
    action: "Find my starting point",
    icon: Compass,
  },
  {
    label: "Explore support",
    title: "Browse a Resource Hub built around your path.",
    copy: "Move between education, care, rights, benefits, health, housing, veteran support, and more while keeping next steps visible.",
    href: "#resource-hubs",
    action: "See all hubs",
    icon: BookOpen,
  },
  {
    label: "Share a resource",
    title: "Help make local information easier to find.",
    copy: "Organizations, community leaders, and people with lived experience can contact Ability Village about a resource, event, partnership, or improvement.",
    href: "/contact",
    action: "Contact Ability Village",
    icon: HeartHandshake,
  },
] as const;

const HUB_GROUPS: ReadonlyArray<{ title: string; ids: readonly string[]; color: string }> = [
  {
    title: "Family, care & community",
    ids: ["parents", "caregivers", "self-advocates", "foster-care", "volunteers"],
    color: "oklch(0.52 0.11 170)",
  },
  {
    title: "Access, learning & rights",
    ids: ["funding", "education", "housing", "advocates"],
    color: "oklch(0.52 0.14 255)",
  },
  {
    title: "Health, care & independence",
    ids: ["dentistry", "technology", "medical-tourism", "mens-health", "womens-health"],
    color: "oklch(0.62 0.14 50)",
  },
  {
    title: "Service, history & shared purpose",
    ids: ["veterans", "history"],
    color: "oklch(0.47 0.12 285)",
  },
];

function isInternalPath(href: string) {
  return href.startsWith("/") && !href.startsWith("//");
}

export default function AbilityVillageOnePager() {
  const { track } = useOnePagerTracking();
  return (
    <>
      <SEO
        title="Ability Village Overview — A Clearer Path to Support"
        description={`A one-page overview of Ability Village: a practical disability and special-needs support platform with ${COMMUNITY_HUB_COUNT} Resource Hubs, a searchable directory, guides, tools, and community pathways.`}
        url="/about/one-pager"
        keywords="Ability Village overview, disability support, special needs resources, disability resource hubs, accessible support directory"
        breadcrumbs={[
          { name: "About", url: "https://abilityvillage.com/about" },
          { name: "Ability Village Overview", url: "https://abilityvillage.com/about/one-pager" },
        ]}
      />
      <Header />
      <main className="min-h-screen bg-[#f8f7f2] pt-[88px] text-slate-900">
        <section className="border-b border-slate-200 bg-white py-4 print:hidden">
          <div className="container flex flex-wrap items-center justify-between gap-3">
            <Link href="/about" className="text-sm font-semibold text-slate-700 underline-offset-4 hover:text-teal-800 hover:underline">
              Back to About Ability Village
            </Link>
            <div className="flex flex-wrap items-center gap-2">
            <a href="/manus-storage/main_4d3c5585.pdf" onClick={() => track("partner-pdf", "download")} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2"><Download className="h-4 w-4" /> Download partner PDF</a>
            <OnePagerShareTools pagePath="/about/one-pager" title="Ability Village Overview" compact />
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-teal-700 bg-white px-4 py-2 text-sm font-bold text-teal-800 transition-transform hover:-translate-y-0.5 hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2 active:scale-[0.97]"
            >
              <Download className="h-4 w-4" /> Print / save as PDF
            </button>
            </div>
          </div>
        </section>

        <section className="px-3 py-4 sm:px-5 md:py-8 print:px-0 print:py-0">
          <div
            className="mx-auto overflow-hidden rounded-[2rem] shadow-[0_24px_70px_-34px_rgba(10,48,62,0.8)] print:rounded-none print:shadow-none"
            style={{ background: `radial-gradient(circle at 72% 20%, oklch(0.52 0.11 192 / 0.33), transparent 24rem), linear-gradient(135deg, ${NAVY} 0%, ${DEEP_TEAL} 55%, oklch(0.28 0.08 178) 100%)` }}
          >
            <div className="container grid min-h-[31rem] items-center gap-10 py-12 md:grid-cols-[1.1fr_0.9fr] md:py-16 lg:min-h-[34rem] lg:py-20">
              <div className="relative z-10 max-w-2xl">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-teal-100 backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5 text-amber-200" /> One connected support platform
                </div>
                <h1 className="max-w-xl font-serif text-4xl font-bold leading-[1.04] text-white sm:text-5xl lg:text-6xl">
                  Support should be easier to <span className="text-amber-200">find, understand, and use.</span>
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-100 sm:text-lg">
                  Ability Village brings disability, neurodiversity, family, caregiver, veteran, education, health, accessibility, and community support into one practical place—so people can move from uncertainty to a meaningful next step.
                </p>
                <div className="mt-8 flex flex-wrap gap-3 print:hidden">
                  <Link
                    href="/start-with-your-situation"
                    onClick={() => track("start-here")}
                    className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-amber-300 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-200 focus:ring-offset-2 focus:ring-offset-teal-950 active:scale-[0.97]"
                  >
                    Find your next step <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href="#resource-hubs"
                    onClick={() => track("resource-hubs")}
                    className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/35 px-5 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-950 active:scale-[0.97]"
                  >
                    Explore the hubs
                  </a>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-md print:hidden">
                <div className="absolute -inset-5 rounded-full border border-white/10" />
                <div className="absolute -inset-1 rounded-[1.75rem] border border-white/10 bg-white/[0.04]" />
                <AbilityVillageLogo className="relative mx-auto mb-5 block w-full max-w-[15rem]" loading="eager" />
                <div className="relative grid grid-cols-2 gap-3 rounded-[1.6rem] border border-white/15 bg-slate-950/25 p-4 backdrop-blur-sm sm:p-5">
                  {[
                    { value: String(COMMUNITY_HUB_COUNT), label: "Resource Hubs", icon: UsersRound },
                    { value: "100+", label: "Countries in our discovery scope", icon: MapPinned },
                    { value: "120+", label: "Conditions and support topics", icon: BookOpen },
                    { value: "Free", label: "Public starting paths and guides", icon: ShieldCheck },
                  ].map(({ value, label, icon: Icon }) => (
                    <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.09] p-4 text-white">
                      <Icon className="h-5 w-5 text-amber-200" aria-hidden="true" />
                      <p className="mt-5 font-serif text-3xl font-bold">{value}</p>
                      <p className="mt-1 text-xs leading-relaxed text-teal-50">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="container py-8 print:hidden">
          <div className="rounded-3xl border border-teal-100 bg-teal-50 px-5 py-6 sm:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">Choose an audience-specific overview</p>
            <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <p className="max-w-2xl text-sm leading-relaxed text-slate-700">Start with a version written for families, veterans and military families, or professionals and community partners.</p>
              <div className="flex flex-wrap gap-2">
                {ONE_PAGER_AUDIENCE_KEYS.map(key => {
                  const audience = getOnePagerAudience(key)!;
                  return <Link key={key} href={audience.path} onClick={() => track(`audience:${key}`, "audience-switch")} className="rounded-full bg-white px-4 py-2 text-sm font-bold text-teal-800 shadow-sm ring-1 ring-teal-100 transition-colors hover:bg-teal-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">{audience.label}</Link>;
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="container py-14 md:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">A clearer path forward</p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">One place to orient, decide, and act.</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">Ability Village is not a substitute for professional care, legal advice, or emergency services. It is a practical guidepost: a place to understand options, prepare questions, discover published resources, and choose what to do next.</p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {PATHWAYS.map(({ number, icon: Icon, eyebrow, title, copy, action, href }) => (
              <article key={number} className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_12px_35px_-28px_rgba(15,23,42,0.9)] transition-transform hover:-translate-y-1">
                <span className="absolute right-5 top-3 font-serif text-6xl font-bold leading-none text-slate-100" aria-hidden="true">{number}</span>
                <Icon className="relative h-7 w-7 text-teal-700" aria-hidden="true" />
                <p className="relative mt-6 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">{eyebrow}</p>
                <h3 className="relative mt-2 font-serif text-2xl font-bold leading-tight text-slate-950">{title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-slate-600">{copy}</p>
                {isInternalPath(href) ? (
                  <Link href={href} className="relative mt-6 inline-flex min-h-10 items-center gap-2 text-sm font-bold text-teal-800 underline-offset-4 hover:underline focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
                    {action} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                ) : (
                  <a href={href} className="relative mt-6 inline-flex min-h-10 items-center gap-2 text-sm font-bold text-teal-800 underline-offset-4 hover:underline focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
                    {action} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="resource-hubs" className="scroll-mt-24 border-y border-teal-950/10 bg-[#eaf5f4] py-14 md:py-20">
          <div className="container">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">{COMMUNITY_HUB_COUNT} connected Resource Hubs</p>
                <h2 className="mt-3 font-serif text-3xl font-bold text-slate-950 sm:text-4xl">Find the part of the Village built around your question.</h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">Every hub has its own starting paths, focused guides, safety information, and related resources. Follow one route or move between hubs as needs change.</p>
              </div>
              <Link href="/resources" className="print:hidden inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-teal-700 bg-white px-4 py-3 text-sm font-bold text-teal-800 transition-transform hover:-translate-y-0.5 hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2 active:scale-[0.97]">
                Browse all resources <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              {HUB_GROUPS.map(({ title, ids, color }) => {
                const hubs = COMMUNITY_HUB_REGISTRY.filter((hub) => ids.includes(hub.id));
                return (
                  <section key={title} className="rounded-3xl border border-white/90 bg-white p-5 shadow-sm sm:p-6">
                    <div className="flex items-center gap-3">
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />
                      <h3 className="font-serif text-xl font-bold text-slate-950">{title}</h3>
                    </div>
                    <div className="mt-5 grid gap-2 sm:grid-cols-2">
                      {hubs.map((hub) => (
                        <Link key={hub.id} href={hub.href} onClick={() => track(`hub:${hub.id}`)} className="group flex min-h-12 items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 px-3 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-teal-200 hover:bg-teal-50 hover:text-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
                          <span>{hub.label}</span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-teal-700" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </section>

        <section className="container py-14 md:py-20">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div className="rounded-3xl p-7 text-white shadow-[0_20px_45px_-30px_rgba(15,23,42,0.8)]" style={{ background: `linear-gradient(145deg, ${TEAL}, ${NAVY})` }}>
              <ShieldCheck className="h-8 w-8 text-amber-200" aria-hidden="true" />
              <h2 className="mt-6 font-serif text-3xl font-bold">Built for real life, not just referrals.</h2>
              <p className="mt-4 text-sm leading-relaxed text-teal-50">The goal is practical orientation: help people prepare, compare, communicate, and connect without pretending one answer fits every person or situation.</p>
              <ul className="mt-6 space-y-3 text-sm text-white">
                {[
                  "Clear next steps alongside fuller guides",
                  "Published-source context and review-aware pathways",
                  "Accessibility, dignity, and informed choice at the center",
                ].map((item) => (
                  <li key={item} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" aria-hidden="true" />{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">Choose your next move</p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-slate-950 sm:text-4xl">There is more than one way to take part.</h2>
              <div className="mt-6 grid gap-3">
                {PARTICIPATION_PATHS.map(({ label, title, copy, href, action, icon: Icon }) => (
                  <article key={label} className="group rounded-2xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md">
                    <div className="flex gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700"><Icon className="h-5 w-5" aria-hidden="true" /></div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">{label}</p>
                        <h3 className="mt-1 text-lg font-bold text-slate-950">{title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">{copy}</p>
                        {isInternalPath(href) ? (
                          <Link href={href} className="mt-3 inline-flex min-h-9 items-center gap-1.5 text-sm font-bold text-teal-800 underline-offset-4 hover:underline focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
                            {action} <ArrowRight className="h-4 w-4" />
                          </Link>
                        ) : (
                          <a href={href} className="mt-3 inline-flex min-h-9 items-center gap-1.5 text-sm font-bold text-teal-800 underline-offset-4 hover:underline focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
                            {action} <ArrowRight className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-white py-14 print:hidden">
          <div className="container text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">Ability Village</p>
            <h2 className="mx-auto mt-3 max-w-3xl font-serif text-3xl font-bold text-slate-950 sm:text-4xl">One community. Many needs. A clearer path forward.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">Explore the Resource Hubs, begin with your situation, or contact us to share a resource that could help someone take their next step.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/start-with-your-situation" className="inline-flex min-h-12 items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2 active:scale-[0.97]" style={{ backgroundColor: TEAL }}>
                Start here <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/about/fact-sheet" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 transition-transform hover:-translate-y-0.5 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2 active:scale-[0.97]">
                View fact sheet
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

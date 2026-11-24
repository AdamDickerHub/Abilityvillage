import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CircleDollarSign,
  Compass,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  Home,
  Landmark,
  MapPin,
  Scale,
  Search,
  ShieldAlert,
  Sparkles,
  UsersRound,
  Wifi,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import SEO from "@/components/SEO";
import { REGION_INFO, useGeo } from "@/contexts/GeoContext";

const startingPoints = [
  {
    eyebrow: "For me",
    title: "I’m looking for support for myself",
    description: "You’ll find rights, communication, work, planning, and everyday-life support.",
    action: "Explore support for myself",
    href: "/self-advocates",
    icon: UsersRound,
    accent: "text-violet-800 bg-violet-100",
  },
  {
    eyebrow: "For a child or family",
    title: "I’m supporting a child or family member",
    description: "You’ll find family guides, care and school support, and help through changing needs.",
    action: "Explore parent and family support",
    href: "/parents",
    secondary: { label: "Also exploring foster or adoptive family support", href: "/foster-care" },
    icon: HeartHandshake,
    accent: "text-orange-800 bg-orange-100",
  },
  {
    eyebrow: "For someone I care for",
    title: "I need help with caregiving",
    description: "You’ll find care-planning tools, respite ideas, care-team preparation, and support for you.",
    action: "Explore caregiver support",
    href: "/caregivers",
    icon: HandHeart,
    accent: "text-rose-800 bg-rose-100",
  },
  {
    eyebrow: "For school",
    title: "I have a school or learning question",
    description: "You’ll find education guides, school planning support, and practical next questions.",
    action: "Explore education support",
    href: "/education",
    icon: GraduationCap,
    accent: "text-indigo-800 bg-indigo-100",
  },
] as const;

const finderOptions = [
  { id: "self", label: "I need support for myself", recommendation: "Self-Advocacy & Adult Neurodiversity", description: "Rights, communication, work, and everyday-life support.", href: "/self-advocates", action: "Explore support for myself" },
  { id: "family", label: "I’m helping a child or family member", recommendation: "Parents & Families", description: "Family, care, school, and changing-needs guidance.", href: "/parents", action: "Explore parent and family support" },
  { id: "care", label: "I’m caring for someone", recommendation: "Caregivers", description: "Care planning, respite, care-team questions, and support for you.", href: "/caregivers", action: "Explore caregiver support" },
  { id: "school", label: "School is my main question", recommendation: "Education", description: "School planning, learning support, and education resources.", href: "/education", action: "Explore education support" },
  { id: "everyday", label: "Money, housing, or technology is urgent", recommendation: "Explore Our Hubs", description: "Find the practical support area that fits your question today.", href: "/hubs", action: "Explore all hubs" },
  { id: "unsure", label: "I’m still not sure", recommendation: "Explore Our Hubs", description: "Browse life areas without needing to pick a category first.", href: "/hubs", action: "Browse all support hubs" },
] as const;

const quickLinks = [
  { label: "Understand a condition", href: "/conditions", icon: BookOpen },
  { label: "New diagnosis", href: "/parents/newly-diagnosed", icon: Sparkles },
  { label: "Find people or organizations", href: "/directory", icon: Search },
  { label: "Rights and advocacy", href: "/advocates", icon: Scale },
  { label: "Veterans’ resources", href: "/veterans", icon: ShieldAlert },
  { label: "Future planning", href: "/future-planning", icon: BriefcaseBusiness },
] as const;

function LocationGuidance() {
  const { region, country, isDetecting } = useGeo();
  const locationLabel = isDetecting ? "Checking your general region…" : country ?? REGION_INFO[region].label;

  const openLocationSelector = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.setTimeout(() => document.querySelector<HTMLButtonElement>('[data-testid="location-selector-trigger"]')?.click(), 250);
  };

  return (
    <section aria-labelledby="start-here-location" className="border-y border-sky-200 bg-sky-50/70 py-7">
      <div className="container flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-sm font-bold text-sky-950"><MapPin className="h-5 w-5" /> Location, on your terms</div>
          <h2 id="start-here-location" className="mt-1 text-lg font-bold text-slate-950">Programs and services vary by country and region.</h2>
          <p className="mt-1 text-sm leading-6 text-slate-700">Your current browsing selection is <strong>{locationLabel}</strong>. You can use the site without choosing a location; the selector helps when you use the directory but does not filter every guide or resource here.</p>
        </div>
        <button type="button" onClick={openLocationSelector} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 border-b-2 border-sky-700 px-1 py-2 text-sm font-bold text-sky-950 transition-colors hover:text-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700 focus:ring-offset-2"><MapPin className="h-4 w-4" /> Update location</button>
      </div>
    </section>
  );
}

function QuickPathFinder() {
  const [selectedId, setSelectedId] = useState<(typeof finderOptions)[number]["id"] | null>(null);
  const suggestionRef = useRef<HTMLDivElement>(null);
  const selected = finderOptions.find((option) => option.id === selectedId);

  useEffect(() => {
    if (!selectedId) return;
    suggestionRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [selectedId]);

  return (
    <section aria-labelledby="quick-path-finder" className="border-b border-slate-300 py-7">
      <div className="grid gap-5 md:grid-cols-[0.78fr_1.22fr] md:items-start">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-800">A little help choosing</p>
          <h3 id="quick-path-finder" className="mt-2 font-serif text-2xl font-bold text-slate-950">Not sure where to begin?</h3>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-700">Pick the sentence that feels closest. Your choice stays on this page and simply suggests one place to open next.</p>
        </div>
        <div>
          <div role="group" aria-label="Choose the statement that feels closest" className="flex flex-wrap gap-x-4 gap-y-2">
            {finderOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={selectedId === option.id}
                onClick={() => setSelectedId(option.id)}
                className="min-h-11 border-b border-slate-300 px-1 py-2 text-left text-sm font-semibold text-slate-700 transition-colors hover:border-teal-700 hover:text-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2 aria-pressed:border-teal-800 aria-pressed:text-teal-950"
              >
                {option.label}
              </button>
            ))}
          </div>
          {selected ? (
            <div ref={suggestionRef} id="quick-path-suggestion" role="status" aria-live="polite" className="mt-5 border-l-4 border-teal-700 bg-teal-50 px-4 py-4">
              <p className="text-sm font-bold text-teal-950">Try {selected.recommendation}</p>
              <p className="mt-1 text-sm leading-6 text-slate-700">{selected.description}</p>
              <Link href={selected.href} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-400 underline-offset-4 hover:text-teal-950 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">{selected.action} <ArrowRight className="h-4 w-4" /></Link>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function StartHereHeroSign() {
  return (
    <div data-testid="start-here-hero-sign" aria-hidden="true" className="relative hidden min-h-[280px] items-center justify-end lg:flex">
      <div className="relative h-[260px] w-[330px]">
        <div className="absolute bottom-0 left-[58%] h-28 w-8 -translate-x-1/2 rounded-t bg-amber-100/85 shadow-[0_0_0_5px_rgba(255,255,255,0.12)]" />
        <div className="absolute bottom-[3.5rem] left-[58%] h-10 w-20 -translate-x-1/2 rounded-t-full border border-amber-100/50 bg-teal-900/40" />
        <div className="absolute left-0 top-4 w-[290px] -rotate-3 border-4 border-amber-100 bg-amber-300 px-7 py-8 text-teal-950 shadow-[12px_14px_0_rgba(2,44,44,0.35)]" style={{ clipPath: "polygon(0 0, 84% 0, 100% 50%, 84% 100%, 0 100%)" }}>
          <p className="text-xs font-extrabold uppercase tracking-[0.28em]">Ability Village</p>
          <p className="mt-2 font-serif text-5xl font-black leading-none">Start<br />Here</p>
          <div className="mt-4 flex items-center gap-2 text-sm font-bold"><span>Choose a path</span><ArrowRight className="h-5 w-5" /></div>
        </div>
        <span className="absolute right-1 top-0 flex h-16 w-16 items-center justify-center rounded-full border-4 border-teal-100 bg-teal-700 text-amber-100 shadow-lg"><Compass className="h-8 w-8" /></span>
      </div>
    </div>
  );
}

function StartingPointRow({ point }: { point: typeof startingPoints[number] }) {
  const Icon = point.icon;
  return (
    <li className="border-t border-slate-200 last:border-b">
      <div className="group grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-5 gap-y-3 py-6 sm:py-7">
        <span className={`flex h-12 w-12 items-center justify-center rounded-full ${point.accent}`}><Icon className="h-5 w-5" /></span>
        <span className="min-w-0">
          <span className="block text-xs font-bold uppercase tracking-[0.14em] text-teal-800">{point.eyebrow}</span>
          <span className="mt-1 block text-xl font-bold text-slate-950 sm:text-2xl">{point.title}</span>
          <span className="mt-1 block max-w-xl text-sm leading-6 text-slate-600">{point.description}</span>
          {"secondary" in point && point.secondary ? <Link href={point.secondary.href} className="mt-3 inline-flex text-sm font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">{point.secondary.label}</Link> : null}
        </span>
        <Link href={point.href} className="col-start-2 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">{point.action} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
      </div>
    </li>
  );
}

export default function StartWithYourSituation() {
  return (
    <div className="min-h-screen bg-[#f8f7f2] text-slate-900">
      <SEO
        title="Start Here"
        description="Welcome to Ability Village. Find practical tools, guides, resources, and a useful first step for disability and additional support needs."
        url="/start-with-your-situation"
        breadcrumbs={[{ name: "Start Here", url: "/start-with-your-situation" }]}
      />
      <Header />
      <main className="pt-[88px]">
        <section className="overflow-hidden border-b border-teal-900 bg-teal-950 text-white">
          <div className="container relative grid gap-8 py-10 md:py-16 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center">
            <div aria-hidden="true" className="absolute -right-20 top-0 h-64 w-64 rounded-full border border-teal-700/50 bg-teal-800/20 blur-2xl" />
            <div className="relative">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-teal-100"><Link href="/" className="underline decoration-teal-300 underline-offset-4 hover:text-white focus:outline-none focus:ring-2 focus:ring-white">Home</Link><span aria-hidden="true">›</span><span>Start Here</span></nav>
              <div className="mt-7 max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-200">Start with the closest question</p>
                <h1 className="mt-3 font-serif text-4xl font-bold leading-tight sm:text-5xl">What would make today easier?</h1>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-teal-50">You do not need the right words, a diagnosis, or a complete plan to begin. Choose the question that feels closest, and change direction whenever you need to.</p>
                <a href="#starting-points" className="mt-7 inline-flex min-h-11 items-center gap-2 border-b-2 border-amber-200 px-1 py-2 text-sm font-bold text-white transition-colors hover:border-white hover:text-amber-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-950">Choose a starting point <ArrowRight className="h-4 w-4" /></a>
              </div>
            </div>
            <StartHereHeroSign />
          </div>
        </section>

        <section id="starting-points" className="scroll-mt-28 py-12 md:py-16">
          <div className="container max-w-5xl">
            <div className="grid gap-6 border-b border-slate-300 pb-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-800">Begin here</p>
                <h2 className="mt-3 font-serif text-3xl font-bold text-slate-950 sm:text-4xl">Choose the closest path.</h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-slate-700">There is no perfect choice and no required order. Pick one area to open now; related options will still be easy to find when you arrive.</p>
            </div>
            <QuickPathFinder />
            <ol className="mt-1 grid gap-x-12 lg:grid-cols-2">
              {startingPoints.map((point) => <StartingPointRow key={point.title} point={point} />)}
            </ol>

            <div className="mt-10 grid gap-7 border-t border-slate-300 pt-8 md:grid-cols-[0.8fr_1.2fr] md:items-start">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-800">Money, home, and technology</p>
                <h2 className="mt-2 font-serif text-2xl font-bold text-slate-950">Looking for everyday support?</h2>
                <p className="mt-2 text-sm leading-6 text-slate-700">Start with the practical area that feels most urgent. You can return to this page whenever another question comes up.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <Link href="/funding" className="group border-b border-slate-300 py-3 text-sm font-bold text-slate-800 transition-colors hover:border-teal-700 hover:text-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2"><Landmark className="mb-2 h-5 w-5 text-teal-700" />Funding &amp; Benefits <ArrowRight className="ml-1 inline h-4 w-4 transition-transform group-hover:translate-x-0.5" /></Link>
                <Link href="/housing" className="group border-b border-slate-300 py-3 text-sm font-bold text-slate-800 transition-colors hover:border-teal-700 hover:text-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2"><Home className="mb-2 h-5 w-5 text-teal-700" />Housing <ArrowRight className="ml-1 inline h-4 w-4 transition-transform group-hover:translate-x-0.5" /></Link>
                <Link href="/technology" className="group border-b border-slate-300 py-3 text-sm font-bold text-slate-800 transition-colors hover:border-teal-700 hover:text-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2"><Wifi className="mb-2 h-5 w-5 text-teal-700" />Assistive Technology <ArrowRight className="ml-1 inline h-4 w-4 transition-transform group-hover:translate-x-0.5" /></Link>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-4 border-l-4 border-teal-700 bg-teal-50/80 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-3"><Compass className="mt-0.5 h-5 w-5 shrink-0 text-teal-800" /><div><h2 className="font-bold text-slate-950">None of these feels quite right?</h2><p className="mt-1 text-sm leading-6 text-slate-700">Browse every hub by life area and choose what feels useful.</p></div></div>
              <Link href="/hubs" className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-400 underline-offset-4 hover:text-teal-950 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">Explore all hubs <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white py-10 md:py-12">
          <div className="container max-w-5xl">
            <div className="grid gap-8 md:grid-cols-[0.7fr_1.3fr] md:items-start">
              <div><p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-800">Already know what you need?</p><h2 className="mt-3 font-serif text-3xl font-bold text-slate-950">Go straight to it.</h2><p className="mt-3 text-sm leading-6 text-slate-700">Use a shortcut if one matches the question in front of you.</p></div>
              <nav aria-label="Quick starting links" className="grid gap-x-8 sm:grid-cols-2">
                {quickLinks.map((item) => { const Icon = item.icon; return <Link key={item.href} href={item.href} className="group flex min-h-12 items-center gap-3 border-b border-slate-200 py-3 text-sm font-bold text-slate-800 transition-colors hover:border-teal-600 hover:text-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2"><Icon className="h-4 w-4 shrink-0 text-teal-700" /><span>{item.label}</span><ArrowRight className="ml-auto h-4 w-4 shrink-0 text-teal-700 transition-transform group-hover:translate-x-0.5" /></Link>; })}
              </nav>
            </div>
          </div>
        </section>

        <section className="border-b border-rose-200 bg-rose-50/80 py-7">
          <div className="container flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex max-w-3xl gap-3"><AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-800" /><div><h2 className="font-bold text-rose-950">Need immediate crisis or safety information?</h2><p className="mt-1 text-sm leading-6 text-slate-700">Open crisis resources for urgent next steps. For immediate danger, contact local emergency services; in the U.S., call or text 988.</p></div></div>
            <Link href="/crisis" className="inline-flex min-h-11 shrink-0 items-center gap-2 border-b-2 border-rose-700 px-1 py-2 text-sm font-bold text-rose-900 transition-colors hover:text-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-800 focus:ring-offset-2">Open crisis resources <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </section>

        <LocationGuidance />

        <section className="py-10 md:py-14">
          <div className="container grid gap-8 md:grid-cols-2 md:divide-x md:divide-slate-300">
            <div className="md:pr-8"><p className="text-xs font-bold uppercase tracking-[0.15em] text-amber-900">Optional reading</p><h2 className="mt-3 font-serif text-2xl font-bold text-slate-950">Discover Ability Village Magazine</h2><p className="mt-3 max-w-md text-sm leading-6 text-slate-700">The website is here for ongoing resources. The Magazine offers stories, perspectives, and practical features; free website resources remain available to everyone.</p><Link href="/magazine" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-amber-950 underline decoration-amber-400 underline-offset-4 hover:text-amber-800 focus:outline-none focus:ring-2 focus:ring-amber-800 focus:ring-offset-2">Preview the Magazine <ArrowRight className="h-4 w-4" /></Link></div>
            <div className="md:pl-8"><p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-800">For people who want to help</p><h2 className="mt-3 font-serif text-2xl font-bold text-slate-950">Want to contribute?</h2><p className="mt-3 max-w-md text-sm leading-6 text-slate-700">Find ways to volunteer, partner, share a resource, or support the Ability Village community.</p><Link href="/get-involved" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-400 underline-offset-4 hover:text-teal-950 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">Explore Get Involved <ArrowRight className="h-4 w-4" /></Link></div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop accentColor="oklch(0.48 0.12 192)" />
    </div>
  );
}

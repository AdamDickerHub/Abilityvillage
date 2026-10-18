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

const primaryChoices = [
  {
    title: "Support for myself",
    description: "Explore everyday life, independence, rights and opportunities.",
    action: "Explore support for myself",
    href: "/self-advocates",
    icon: UsersRound,
    tone: "bg-violet-50 text-violet-800",
  },
  {
    title: "Support for my child or family",
    description: "Find guidance on changing needs, family life and supporting your child.",
    action: "Explore parent and family support",
    href: "/parents",
    secondary: { label: "Explore Foster Care support", href: "/foster-care" },
    icon: HeartHandshake,
    tone: "bg-orange-50 text-orange-800",
  },
  {
    title: "Help with caregiving",
    description: "Explore practical care, respite and support for your own wellbeing.",
    action: "Explore caregiver support",
    href: "/caregivers",
    icon: HandHeart,
    tone: "bg-rose-50 text-rose-800",
  },
  {
    title: "School and learning",
    description: "Understand learning support, school planning and education options.",
    action: "Explore education support",
    href: "/education",
    icon: GraduationCap,
    tone: "bg-indigo-50 text-indigo-800",
  },
  {
    title: "Explore everything",
    description: "Browse the full range of Ability Village hubs and discover what is useful to you.",
    action: "See All Hubs",
    href: "/hubs",
    icon: Compass,
    tone: "bg-teal-50 text-teal-800",
  },
] as const;

const quickLinks = [
  { label: "Understand a condition", href: "/conditions", icon: BookOpen },
  { label: "Get started after a new diagnosis", href: "/parents/newly-diagnosed", icon: Sparkles },
  { label: "Find support organizations or professionals", href: "/directory", icon: Search },
  { label: "Explore disability rights and advocacy", href: "/advocates", icon: Scale },
  { label: "Find Veterans’ resources", href: "/veterans", icon: ShieldAlert },
  { label: "Plan for future support needs", href: "/future-planning", icon: BriefcaseBusiness },
] as const;

function LocationGuidance() {
  const { region, country, isDetecting } = useGeo();
  const locationLabel = isDetecting ? "Checking your general region…" : country ?? REGION_INFO[region].label;

  const openLocationSelector = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.setTimeout(() => document.querySelector<HTMLButtonElement>('[aria-label="Select your location"]')?.click(), 250);
  };

  return (
    <section aria-labelledby="start-here-location" className="rounded-3xl border border-sky-100 bg-sky-50 p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-sm font-bold text-sky-950"><MapPin className="h-5 w-5" /> Location, on your terms</div>
          <h2 id="start-here-location" className="mt-2 text-xl font-bold text-slate-950">Programs and services vary by country and region.</h2>
          <p className="mt-2 text-sm leading-6 text-slate-700">Your current browsing selection is <strong>{locationLabel}</strong>. You can explore general information without choosing a location. Updating the selector can help when you use the directory, but it does not filter every guide or resource on this page.</p>
        </div>
        <button type="button" onClick={openLocationSelector} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-sky-300 bg-white px-4 py-2.5 text-sm font-bold text-sky-950 transition-colors hover:bg-sky-100 focus:outline-none focus:ring-2 focus:ring-sky-700 focus:ring-offset-2"><MapPin className="h-4 w-4" /> Update location</button>
      </div>
    </section>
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
        <section className="border-b border-teal-100 bg-gradient-to-br from-teal-950 via-teal-900 to-cyan-900 py-10 text-white md:py-12">
          <div className="container">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-teal-100"><Link href="/" className="underline decoration-teal-300 underline-offset-4 hover:text-white focus:outline-none focus:ring-2 focus:ring-white">Home</Link><span aria-hidden="true">›</span><span>Start Here</span></nav>
            <div className="mt-6 max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-200">A useful place to begin</p>
              <h1 className="mt-3 font-serif text-4xl font-bold leading-tight sm:text-5xl">Welcome to Ability Village</h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-teal-50">Find information, practical tools and support resources for life with a disability or additional support needs—for yourself, someone you care for, or the people you support.</p>
              <p className="mt-3 max-w-2xl text-base leading-7 text-teal-100">You don’t need to know the right terms or have everything figured out. We’ll help you find a useful place to begin.</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a href="#starting-points" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-teal-900 transition-transform hover:-translate-y-0.5 hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-950">Find My Starting Point <ArrowRight className="h-4 w-4" /></a>
                <Link href="/hubs" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-white underline decoration-teal-300 underline-offset-4 hover:text-amber-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-950">Explore All Hubs <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-10 md:py-14">
          <div className="container">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-800">How Ability Village works</p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-slate-950 sm:text-4xl">What will you find here?</h2>
            </div>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {[
                [BookOpen, "Plain-language guides", "Guides that explain common questions in plain language."],
                [Sparkles, "Practical tools", "Practical tools and checklists to help you prepare and plan."],
                [Building2, "Resources to explore", "Resources and organizations to explore for further support."],
              ].map(([Icon, title, copy]) => {
                const ItemIcon = Icon as typeof BookOpen;
                return <article key={String(title)} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><ItemIcon className="h-7 w-7 text-teal-700" /><h3 className="mt-4 text-lg font-bold text-slate-950">{String(title)}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{String(copy)}</p></article>;
              })}
            </div>
            <p className="mt-7 max-w-3xl text-base leading-7 text-slate-700">Our hubs bring related information together in one place. Choose a starting point below, or browse all hubs at your own pace.</p>
          </div>
        </section>

        <section id="starting-points" className="scroll-mt-28 border-y border-teal-100 bg-teal-50/70 py-10 md:py-14">
          <div className="container">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-800">Start where you are</p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-slate-950 sm:text-4xl">What would help you today?</h2>
              <p className="mt-3 text-base leading-7 text-slate-700">You can explore more than one area. Choose whatever feels most useful right now.</p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {primaryChoices.slice(0, 4).map((choice) => {
                const Icon = choice.icon;
                return <article key={choice.title} className="flex min-h-[15rem] flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><span className={`flex h-11 w-11 items-center justify-center rounded-xl ${choice.tone}`}><Icon className="h-5 w-5" /></span><h3 className="mt-4 text-xl font-bold text-slate-950">{choice.title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{choice.description}</p><Link href={choice.href} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">{choice.action} <ArrowRight className="h-4 w-4" /></Link>{"secondary" in choice && choice.secondary && <Link href={choice.secondary.href} className="mt-3 text-sm font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">{choice.secondary.label}</Link>}</article>;
              })}
              <article className="flex min-h-[15rem] flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-800"><CircleDollarSign className="h-5 w-5" /></span>
                <h3 className="mt-4 text-xl font-bold text-slate-950">Funding and everyday living</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">Find starting points for financial support, housing and useful technology.</p>
                <div className="mt-5 flex flex-col items-start gap-3 text-sm font-bold">
                  <Link href="/funding" className="inline-flex items-center gap-2 text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2"><Landmark className="h-4 w-4" /> Explore Funding &amp; Benefits</Link>
                  <Link href="/housing" className="inline-flex items-center gap-2 text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2"><Home className="h-4 w-4" /> Explore Housing</Link>
                  <Link href="/technology" className="inline-flex items-center gap-2 text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2"><Wifi className="h-4 w-4" /> Explore Assistive Technology</Link>
                </div>
              </article>
              {primaryChoices.slice(4).map((choice) => {
                const Icon = choice.icon;
                return <article key={choice.title} className="flex min-h-[15rem] flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><span className={`flex h-11 w-11 items-center justify-center rounded-xl ${choice.tone}`}><Icon className="h-5 w-5" /></span><h3 className="mt-4 text-xl font-bold text-slate-950">{choice.title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{choice.description}</p><Link href={choice.href} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">{choice.action} <ArrowRight className="h-4 w-4" /></Link></article>;
              })}
            </div>
          </div>
        </section>

        <section className="py-10 md:py-14">
          <div className="container grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-800">A specific question</p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-slate-950 sm:text-4xl">Already know what you need?</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {quickLinks.map((item) => { const Icon = item.icon; return <Link key={item.href} href={item.href} className="group flex min-h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-800 shadow-sm transition-colors hover:border-teal-300 hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2"><Icon className="h-4 w-4 shrink-0 text-teal-700" /> <span>{item.label}</span><ArrowRight className="ml-auto h-4 w-4 shrink-0 text-teal-700 transition-transform group-hover:translate-x-0.5" /></Link>; })}
              </div>
            </div>
            <aside className="rounded-3xl border border-rose-200 bg-rose-50 p-6 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-bold text-rose-950"><AlertTriangle className="h-5 w-5" /> Urgent support</div>
              <h2 className="mt-3 font-serif text-2xl font-bold text-slate-950">Need immediate crisis or safety information?</h2>
              <p className="mt-3 text-sm leading-6 text-slate-700">Use the crisis resources page for urgent next steps. For immediate danger, contact local emergency services; in the U.S., call or text 988.</p>
              <Link href="/crisis" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-rose-700 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-800 focus:ring-offset-2">Open crisis resources <ArrowRight className="h-4 w-4" /></Link>
            </aside>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white py-10 md:py-14"><div className="container"><LocationGuidance /></div></section>

        <section className="py-10 md:py-14">
          <div className="container grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-amber-200 bg-amber-50 p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-amber-900">A separate reading experience</p>
              <h2 className="mt-3 font-serif text-2xl font-bold text-slate-950">Discover Ability Village Magazine</h2>
              <p className="mt-3 text-sm leading-6 text-slate-700">The website provides ongoing resources, while the Magazine offers stories, perspectives and practical features. Exploring the Magazine is optional—free website resources remain available to everyone.</p>
              <Link href="/magazine" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-amber-950 shadow-sm ring-1 ring-amber-200 transition-colors hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-800 focus:ring-offset-2">Preview the Magazine <ArrowRight className="h-4 w-4" /></Link>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-800">For people who want to help</p>
              <h2 className="mt-3 font-serif text-2xl font-bold text-slate-950">Want to contribute?</h2>
              <p className="mt-3 text-sm leading-6 text-slate-700">Find ways to volunteer, partner, share a resource, or learn about supporting the Ability Village community.</p>
              <Link href="/get-involved" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">Explore Get Involved <ArrowRight className="h-4 w-4" /></Link>
            </article>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop accentColor="oklch(0.48 0.12 192)" />
    </div>
  );
}

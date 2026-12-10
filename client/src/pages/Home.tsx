import { Link } from "wouter";
import { ArrowRight, BookOpen, CalendarDays, LifeBuoy, MapPin, Mic, Search, Stethoscope, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import HubVisualMark from "@/components/HubVisualMark";
import { trpc } from "@/lib/trpc";
import { HUB_ARCHITECTURE, HUB_GROUPS } from "@shared/hubArchitecture";

/**
 * Home is organised around the three things people come for: the hubs, the directory
 * and the condition guides. Each guide lives in its own hub; home only points to them.
 */

const HUBS_BY_GROUP = HUB_GROUPS.map(group => ({
  ...group,
  hubs: HUB_ARCHITECTURE.filter(hub => hub.groupId === group.id),
})).filter(group => group.hubs.length > 0);

// Exact profession values from the directory's own filter list.
const DIRECTORY_CHIPS = [
  { label: "Occupational therapists", href: "/directory?profession=Occupational%20Therapist" },
  { label: "Physical therapists", href: "/directory?profession=Physical%20Therapist" },
  { label: "Behavior analysts", href: "/directory?profession=Behavior%20analyst" },
  { label: "Counselors", href: "/directory?profession=Counselor" },
  { label: "Pediatricians", href: "/directory?profession=Pediatrician" },
  { label: "Neurologists", href: "/directory?profession=Neurologist" },
  { label: "Dentists", href: "/dentistry" },
  { label: "Organizations", href: "/directory?type=Organization" },
] as const;

const POPULAR_CONDITIONS = [
  { label: "Autism", slug: "autism-spectrum-disorder" },
  { label: "ADHD", slug: "adhd" },
  { label: "Anxiety", slug: "anxiety-disorders" },
  { label: "Sensory processing", slug: "sensory-processing-disorder" },
  { label: "Cerebral palsy", slug: "cerebral-palsy" },
  { label: "Down syndrome", slug: "down-syndrome" },
  { label: "Intellectual disability", slug: "intellectual-disability" },
  { label: "Epilepsy", slug: "epilepsy" },
  { label: "Dyslexia", slug: "dyslexia" },
  { label: "Hearing loss", slug: "hearing-loss" },
  { label: "Visual impairment", slug: "visual-impairment" },
  { label: "Speech & language", slug: "speech-language-disorders" },
] as const;

// Guides live in their hubs; these point to where each kind of guide is kept.
const GUIDE_TOPICS = [
  { label: "Crisis & urgent help", href: "/crisis-support" },
  { label: "Parent guides", href: "/parents" },
  { label: "Caregiver guides", href: "/caregivers" },
  { label: "School & IEP", href: "/education" },
  { label: "Benefits & funding", href: "/funding" },
  { label: "Housing", href: "/housing" },
  { label: "Veterans", href: "/veterans" },
  { label: "Tools & checklists", href: "/resources" },
] as const;

const chip = "inline-flex min-h-10 items-center rounded-full border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition hover:border-teal-600 hover:bg-teal-50 hover:text-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700";
const heading = "text-2xl font-bold leading-tight text-slate-950 sm:text-3xl";
const serif = { fontFamily: "'Playfair Display', serif" } as const;

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function Home() {
  const { data: latestArticles } = trpc.blog.getPosts.useQuery({ page: 1, pageSize: 3, sort: "newest" }, { staleTime: 60_000 });
  const latestPosts = latestArticles?.posts ?? [];

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SEO
        title="Ability Village — Clear next steps for disability support"
        description="Find disability support in one place: resource hubs for every life area, a directory of professionals and organizations, and plain-language condition guides."
        url="/"
        keywords="disability support, special needs resources, disability directory, condition guides, caregiver support"
      />
      <Header />

      <main className="min-w-0 flex-1 overflow-x-hidden pt-[88px]">
        {/* Hero: what the site is, one search, two paths, and urgent help always in view. */}
        <section className="bg-slate-950 text-white" aria-labelledby="home-heading">
          <div className="container max-w-5xl py-8 sm:py-12">
            <Link href="/crisis-support" className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1.5 text-sm font-bold text-red-800 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">
              <LifeBuoy className="h-4 w-4" aria-hidden="true" /> Need help now? Crisis support <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <h1 id="home-heading" className="mt-4 text-3xl font-bold leading-tight sm:text-5xl" style={serif}>
              Disability support, guides and services in one place
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-200">
              Practical hubs for every part of life, a directory of professionals and organizations, and plain-language guides to {"​"}conditions.
            </p>
            <form action="/directory" method="get" role="search" className="mt-5 flex max-w-2xl gap-2">
              <label htmlFor="home-search" className="sr-only">Search by condition, service or place</label>
              <input
                id="home-search"
                name="q"
                type="search"
                placeholder="Condition, service or place"
                autoComplete="off"
                className="min-h-12 min-w-0 flex-1 rounded-xl border border-white/30 bg-white px-4 text-base text-slate-950 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-300"
              />
              <button type="submit" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-amber-400 px-4 font-bold text-slate-950 hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-6">
                <Search className="h-5 w-5" aria-hidden="true" /><span className="hidden sm:inline">Search</span><span className="sr-only sm:hidden">Search</span>
              </button>
            </form>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/directory" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-teal-600 px-4 text-sm font-bold text-white hover:bg-teal-500">
                <MapPin className="h-4 w-4" aria-hidden="true" /> Find support near you
              </Link>
              <Link href="/conditions" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/40 px-4 text-sm font-bold text-white hover:bg-white/10">
                <Stethoscope className="h-4 w-4" aria-hidden="true" /> Browse conditions
              </Link>
            </div>
          </div>
        </section>

        {/* Hubs: the main way in, every hub in one tight grid. */}
        <section className="py-8 sm:py-12" aria-labelledby="home-hubs-heading">
          <div className="container max-w-6xl">
            <div className="flex items-end justify-between gap-4">
              <h2 id="home-hubs-heading" className={heading} style={serif}>Choose a hub</h2>
              <Link href="/hubs" className="shrink-0 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950">
                All {HUB_ARCHITECTURE.length} hubs
              </Link>
            </div>
            <div className="mt-5 space-y-6">
              {HUBS_BY_GROUP.map(group => (
                <div key={group.id}>
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-600">{group.title}</h3>
                  <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                    {group.hubs.map(hub => (
                      <li key={hub.id}>
                        <Link href={hub.rootPath} className="group flex h-full items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-teal-400 hover:bg-teal-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700">
                          <HubVisualMark hubId={hub.id} size="sm" className="mt-0.5 shrink-0" />
                          <span className="min-w-0">
                            <span className="block text-sm font-bold leading-snug text-slate-950 group-hover:text-teal-900">{hub.title}</span>
                            <span className="mt-0.5 hidden text-xs leading-5 text-slate-600 sm:line-clamp-1">{hub.description}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Directory */}
        <section className="border-y border-teal-100 bg-teal-50/60 py-8 sm:py-12" aria-labelledby="home-directory-heading">
          <div className="container max-w-6xl lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-10">
            <div>
              <h2 id="home-directory-heading" className={heading} style={serif}>Find professionals and organizations</h2>
              <p className="mt-2 text-sm leading-6 text-slate-700">Search the directory by city, state or ZIP code, then narrow by condition, profession, insurance or language.</p>
              <form action="/directory" method="get" className="mt-4 flex max-w-xl gap-2">
                <label htmlFor="home-location" className="sr-only">City, state or ZIP code</label>
                <input id="home-location" name="location" type="text" placeholder="City, state or ZIP" autoComplete="postal-code" className="min-h-11 min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-950 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-700" />
                <button type="submit" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-teal-800 px-4 text-sm font-bold text-white hover:bg-teal-900">Search</button>
              </form>
              <Link href="/directory#directory-zip-search" className="mt-3 inline-block text-sm font-semibold text-teal-800 underline decoration-teal-300 underline-offset-4">Search within a distance of a ZIP code</Link>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2 lg:mt-0 lg:content-center" aria-label="Popular directory searches">
              {DIRECTORY_CHIPS.map(item => (
                <li key={item.label}><Link href={item.href} className={chip}>{item.label}</Link></li>
              ))}
              <li><Link href="/directory" className={`${chip} border-teal-700 text-teal-900`}>Open the directory <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" /></Link></li>
            </ul>
          </div>
        </section>

        {/* Conditions */}
        <section className="py-8 sm:py-12" aria-labelledby="home-conditions-heading">
          <div className="container max-w-6xl">
            <div className="flex items-end justify-between gap-4">
              <h2 id="home-conditions-heading" className={heading} style={serif}>Condition guides</h2>
              <Link href="/conditions" className="shrink-0 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950">All conditions A–Z</Link>
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-700">Plain-language overviews with symptoms, diagnosis, support options and local listings.</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Popular conditions">
              {POPULAR_CONDITIONS.map(item => (
                <li key={item.slug}><Link href={`/conditions/${item.slug}`} className={chip}>{item.label}</Link></li>
              ))}
            </ul>
          </div>
        </section>

        {/* Guides by topic: each set of guides lives in its hub. */}
        <section className="border-t border-slate-200 bg-slate-50 py-8 sm:py-10" aria-labelledby="home-guides-heading">
          <div className="container max-w-6xl">
            <h2 id="home-guides-heading" className="text-xl font-bold text-slate-950 sm:text-2xl" style={serif}>Guides by topic</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {GUIDE_TOPICS.map(item => (
                <li key={item.href}>
                  <Link href={item.href} className="flex min-h-11 items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 hover:border-teal-400 hover:text-teal-900">
                    {item.label} <ArrowRight className="h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Latest */}
        <section className="py-8 sm:py-10" aria-labelledby="home-latest-heading">
          <div className="container max-w-6xl">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 id="home-latest-heading" className="text-xl font-bold text-slate-950 sm:text-2xl" style={serif}>Latest</h2>
              <nav aria-label="More from Ability Village" className="flex flex-wrap gap-4 text-sm font-bold">
                <Link href="/blog" className="inline-flex items-center gap-1 text-teal-800 hover:text-teal-950"><BookOpen className="h-4 w-4" aria-hidden="true" /> Articles</Link>
                <Link href="/events" className="inline-flex items-center gap-1 text-teal-800 hover:text-teal-950"><CalendarDays className="h-4 w-4" aria-hidden="true" /> Events</Link>
                <Link href="/podcasts" className="inline-flex items-center gap-1 text-teal-800 hover:text-teal-950"><Mic className="h-4 w-4" aria-hidden="true" /> Podcasts</Link>
                <Link href="/get-involved" className="inline-flex items-center gap-1 text-teal-800 hover:text-teal-950"><Users className="h-4 w-4" aria-hidden="true" /> Get involved</Link>
              </nav>
            </div>
            <ul className="mt-4 grid gap-3 md:grid-cols-3">
              {latestPosts.map(post => (
                <li key={post.id}>
                  <Link href={`/blog/${post.slug}`} className="block h-full rounded-xl border border-slate-200 p-4 hover:border-teal-400 hover:bg-teal-50/40">
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-600">{post.category}{post.publishedAt ? ` · ${formatDate(post.publishedAt)}` : ""}</span>
                    <span className="mt-1 line-clamp-2 block text-base font-bold leading-snug text-slate-950">{post.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

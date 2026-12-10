import { Link } from "wouter";
import {
  ArrowRight,
  BookOpen,
  ClipboardList,
  Compass,
  FileText,
  Heart,
  HeartHandshake,
  Landmark,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import AbilityVillageLogo from "@/components/AbilityVillageLogo";
import OllieMascot from "@/components/OllieMascot";
import NewsletterSignup from "@/components/NewsletterSignup";
import HubVisualMark from "@/components/HubVisualMark";
import { trpc } from "@/lib/trpc";
import { HUB_ARCHITECTURE } from "@shared/hubArchitecture";
import { getHomeHeroImageChoice } from "@/data/homeHeroImages";
import { getHubMagazineVisual } from "@/data/hubMagazineVisuals";
import { ABILITY_VILLAGE_LOGO } from "@shared/abilityVillageBrand";

const FEATURED_HUB_IDS = [
  "parents",
  "self-advocates",
  "education",
  "caregivers",
  "veterans",
  "funding",
  "advocates",
  "dentistry",
  "housing",
  "technology",
] as const;

const FEATURED_HUBS = FEATURED_HUB_IDS.map((id) => HUB_ARCHITECTURE.find((hub) => hub.id === id)).filter(
  (hub): hub is (typeof HUB_ARCHITECTURE)[number] => Boolean(hub),
);

const PRIMARY_PATHS = [
  {
    eyebrow: "A calm first step",
    title: "Start with your situation",
    description: "Share what brings you here and choose a path without needing a diagnosis or an account.",
    href: "/start-with-your-situation",
    action: "Start here",
    Icon: Sparkles,
    tone: "bg-teal-800 text-white border-teal-800 hover:bg-teal-900",
    iconTone: "bg-white/15 text-amber-200",
  },
  {
    eyebrow: "Local and practical",
    title: "Find help",
    description: "Search published professionals, organizations, and support options when you are ready to narrow by place or need.",
    href: "/find-help",
    action: "Find help nearby",
    Icon: Search,
    tone: "border-teal-200 bg-white text-slate-950 hover:border-teal-500 hover:bg-teal-50",
    iconTone: "bg-teal-100 text-teal-800",
  },
  {
    eyebrow: "Browse at your pace",
    title: "Explore our hubs",
    description: "Choose a life area for organized guides, checklists, videos, and practical next actions.",
    href: "/hubs",
    action: `Browse ${HUB_ARCHITECTURE.length} hubs`,
    Icon: Compass,
    tone: "border-amber-200 bg-amber-50 text-slate-950 hover:border-amber-400 hover:bg-amber-100",
    iconTone: "bg-amber-200 text-amber-950",
  },
] as const;

const PRACTICAL_TOOLS = [
  {
    title: "Funding pathway finder",
    description: "Use an informational planner to find relevant guides and official pathways by region, goal, and audience.",
    href: "/tools/funding-pathway-finder",
    Icon: Landmark,
  },
  {
    title: "Housing comparison planner",
    description: "Compare up to three options privately and prepare questions for providers or a support team.",
    href: "/tools/housing-comparison-planner",
    Icon: Compass,
  },
  {
    title: "School planning template",
    description: "Organize strengths, priorities, questions, and follow-up before a school support meeting.",
    href: "/tools/education-planning-template",
    Icon: FileText,
  },
  {
    title: "Assistive technology needs guide",
    description: "Define practical goals and questions before exploring devices, evaluations, or funding pathways.",
    href: "/tools/assistive-technology-needs-guide",
    Icon: Sparkles,
  },
] as const;

const CONTRIBUTION_PATHS = [
  {
    title: "Volunteer your time",
    description: "Explore inclusive roles and submit a private volunteer application when a fit feels right.",
    href: "/volunteers#volunteer-application",
    action: "Explore volunteering",
    Icon: Users,
  },
  {
    title: "Sponsor a focused resource",
    description: "Explore reviewed, specific sponsor placements that stay separate from editorial recommendations.",
    href: "/sponsors",
    action: "Explore sponsor options",
    Icon: HeartHandshake,
  },
  {
    title: "Share a Magazine idea",
    description: "Send a media inquiry, feedback, or a story idea to the Ability Village team for review.",
    href: "/contact?type=media",
    action: "Contact the Magazine team",
    Icon: BookOpen,
  },
] as const;

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "Recently published";
  return new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  action,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">{eyebrow}</p>
        <h2 id={id} className="mt-2 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
          {title}
        </h2>
        {description && <p className="mt-3 text-base leading-7 text-slate-600">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export default function Home() {
  const { data: homeContent } = trpc.siteContent.getPublic.useQuery({ page: "home" });
  const { data: latestArticles, isLoading: latestLoading } = trpc.blog.getPosts.useQuery(
    { page: 1, pageSize: 3, sort: "newest" },
    { staleTime: 60_000 },
  );

  const configuredHeroImage = homeContent?.find((block) => block.contentKey === "home.hero.image")?.value;
  const heroImage = configuredHeroImage || "/manus-storage/ability-village-hero-optimized_05e6b5a4.webp";
  const heroImageChoice = getHomeHeroImageChoice(heroImage);
  const latestPosts = latestArticles?.posts ?? [];

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SEO
        title="Ability Village — Clear next steps for disability support"
        description="Practical resource hubs for individuals, families, caregivers, and communities across health, education, everyday living, work, veterans, accessibility, and belonging."
        url="/"
        keywords="disability support, special needs resources, caregiver support, accessible services, disability resource hubs"
      />
      <Header />

      <main className="min-w-0 flex-1 overflow-x-hidden pt-[88px]">
        <section className="relative isolate overflow-hidden bg-slate-950">
          <img
            src={heroImage}
            alt={heroImageChoice?.alt ?? "Diverse families and individuals with disabilities supported by Ability Village"}
            className="absolute inset-0 -z-20 h-full w-full object-cover"
            style={{ objectPosition: heroImageChoice?.objectPosition, transform: heroImageChoice?.transform }}
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/95 via-teal-950/86 to-slate-950/45" />
          <div className="container py-20 sm:py-24 lg:py-28">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(19rem,.64fr)] lg:items-center">
              <div className="max-w-3xl">
                <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-teal-50 backdrop-blur-sm">
                  Practical resources for every stage of life.
                </p>
                <h1 className="mt-5 text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                  One community. Many needs. A clearer path forward.
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-100 sm:text-xl">
                  Ability Village helps individuals, families, caregivers, and communities find, understand, and use practical resources for real life. Explore guidance for health, education, everyday living, and work, alongside resources for veterans, accessibility, and belonging.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/start-with-your-situation" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">
                    Start here <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="/hubs" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/35 bg-slate-950/20 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">
                    Explore our hubs <Compass className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <section className="overflow-hidden rounded-2xl border border-white/25 bg-slate-950/65 shadow-2xl backdrop-blur-sm" aria-labelledby="home-hero-video-heading">
                <div className="relative bg-slate-950">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={ABILITY_VILLAGE_LOGO.src}
                  aria-describedby="home-hero-video-summary"
                  className="block aspect-video w-full bg-slate-950 object-contain"
                >
                    <source src="/manus-storage/ability-village-community-overview-854w_fd03e9c4.mp4" type="video/mp4" />
                    Your browser does not support the video element.
                  </video>
                  <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 rounded-full bg-slate-950/85 px-2.5 py-1 text-xs font-bold text-white">1:10 · overview video</span>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-100">Ability Village in action</p>
                  <h2 id="home-hero-video-heading" className="mt-1 text-lg font-bold text-white">A people-first approach to finding support</h2>
                  <p id="home-hero-video-summary" className="mt-2 text-sm leading-6 text-slate-100">An illustrated overview of Ability Village’s people-first, fact-first approach to connecting people with practical information and support. It does not provide individual guidance or a recommendation.</p>
                </div>
              </section>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-slate-50 py-12 sm:py-16" aria-labelledby="home-primary-actions-heading">
          <div className="container">
            <div className="mb-7 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">Choose your next move</p>
              <h2 id="home-primary-actions-heading" className="mt-2 text-3xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>
                Three ways to begin
              </h2>
            </div>
            <div className="grid gap-4 lg:grid-cols-3">
              {PRIMARY_PATHS.map(({ eyebrow, title, description, href, action, Icon, tone, iconTone }) => (
                <Link
                  key={title}
                  href={href}
                  className={`group flex min-h-60 flex-col rounded-2xl border p-6 shadow-sm transition duration-150 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 ${tone}`}
                >
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconTone}`}><Icon className="h-5 w-5" aria-hidden="true" /></span>
                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] opacity-80">{eyebrow}</p>
                  <h3 className="mt-2 text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="mt-3 max-w-md text-sm leading-6 opacity-85">{description}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold underline decoration-current/30 underline-offset-4">{action}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20" aria-labelledby="featured-hubs-heading">
          <div className="container">
            <div className="mb-12">
              <OllieMascot id="home-ollie" />
            </div>
            <SectionHeading
              id="featured-hubs-heading"
              eyebrow="Explore our hubs"
              title="Guidance organized around real life"
              description="Browse a focused support area, then choose a practical task that fits your situation today."
              action={<Link href="/hubs" className="inline-flex items-center gap-2 self-start text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950">View all {HUB_ARCHITECTURE.length} hubs <ArrowRight className="h-4 w-4" /></Link>}
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {FEATURED_HUBS.map((hub) => {
                const visual = getHubMagazineVisual(hub.id);
                return (
                  <Link key={hub.id} href={hub.rootPath} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-150 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ backgroundColor: visual.wash, color: visual.accent }}><HubVisualMark hubId={hub.id} size="md" /></span>
                    <h3 className="mt-5 text-lg font-bold leading-tight text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>{hub.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{hub.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-teal-800">Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-y border-teal-100 bg-teal-50/70 py-14 sm:py-16" aria-labelledby="practical-tools-heading">
          <div className="container">
            <SectionHeading
              id="practical-tools-heading"
              eyebrow="Practical tools"
              title="Helpful tools for real situations"
              description="Use a short, focused tool when you already know the kind of support you want to prepare for."
              action={<Link href="/resources" className="inline-flex items-center gap-2 self-start text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950">Browse resources <ArrowRight className="h-4 w-4" /></Link>}
            />
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {PRACTICAL_TOOLS.map(({ title, description, href, Icon }) => (
                <Link key={title} href={href} className="group rounded-2xl border border-white bg-white p-5 shadow-sm transition duration-150 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2">
                  <Icon className="h-6 w-6 text-teal-800" aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-teal-800 underline decoration-teal-200 underline-offset-4">Open tool <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-950 py-14 text-white sm:py-16" aria-labelledby="why-ability-village-heading">
          <div className="container grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <AbilityVillageLogo className="mb-6 block w-full max-w-[15rem]" />
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-300">Why Ability Village works</p>
              <h2 id="why-ability-village-heading" className="mt-3 text-3xl font-bold leading-tight sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>Clear guidance. Practical next steps. Support for real life.</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["Understand the landscape", "Plain-language guides help turn a large question into an actionable next step."],
                ["Keep choice at the center", "Browse by life area, resource type, or location without needing to fit one label."],
                ["Use support in real life", "Checklists, preparation tools, and source-linked guidance are designed for everyday conversations."],
              ].map(([title, description]) => (
                <article key={title} className="border-l-2 border-amber-300 pl-4"><h3 className="font-bold text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{description}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20" aria-labelledby="latest-guidance-heading">
          <div className="container">
            <SectionHeading
              id="latest-guidance-heading"
              eyebrow="Latest guidance and stories"
              title="Newly published ideas, updates, and practical reading"
              description="Visit the Resource & Blog center for the full collection of articles and announcements."
              action={<Link href="/blog" className="inline-flex items-center gap-2 self-start text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950">View all guidance <ArrowRight className="h-4 w-4" /></Link>}
            />
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {latestLoading && Array.from({ length: 3 }).map((_, index) => <div key={index} className="min-h-56 animate-pulse rounded-2xl bg-slate-100" aria-hidden="true" />)}
              {!latestLoading && latestPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-150 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">{post.category.replaceAll("_", " ")} · {formatDate(post.publishedAt)}</p>
                  <h3 className="mt-3 text-xl font-bold leading-tight text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>{post.title}</h3>
                  {post.excerpt && <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{post.excerpt}</p>}
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-teal-800">Read the update <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></span>
                </Link>
              ))}
              {!latestLoading && latestPosts.length === 0 && (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 md:col-span-3"><BookOpen className="h-7 w-7 text-teal-700" /><h3 className="mt-4 text-xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Find the latest guidance in the Resource & Blog center</h3><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">New articles appear after editorial review. You can browse current guides, stories, and resource updates now.</p><Link href="/blog" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline">Browse guidance <ArrowRight className="h-4 w-4" /></Link></div>
              )}
            </div>
          </div>
        </section>

        <section className="border-y border-amber-100 bg-amber-50 py-14 sm:py-16" aria-labelledby="contribute-heading">
          <div className="container">
            <SectionHeading id="contribute-heading" eyebrow="Help build the village" title="There are meaningful ways to contribute" description="Get involved through service, partnership, or a conversation with the Ability Village team." />
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {CONTRIBUTION_PATHS.map(({ title, description, href, action, Icon }) => (
                <Link key={title} href={href} className="group rounded-2xl border border-amber-200 bg-white p-6 shadow-sm transition duration-150 hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2">
                  <Icon className="h-6 w-6 text-amber-800" aria-hidden="true" />
                  <h3 className="mt-4 text-xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-amber-900 underline decoration-amber-300 underline-offset-4">{action} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16" aria-labelledby="newsletter-heading">
          <div className="container grid gap-7 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:grid-cols-[1fr_360px] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">Stay connected</p>
              <h2 id="newsletter-heading" className="mt-2 text-3xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Get occasional practical updates</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">Choose your region and receive updates about new resources, guidance, and community news. You can unsubscribe at any time.</p>
            </div>
            <NewsletterSignup variant="sidebar" className="shadow-sm" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { ArrowRight, BookOpen, CalendarDays, HandHeart, HeartHandshake, Landmark, Search, Users, UtensilsCrossed } from "lucide-react";

const pathways = [
  {
    icon: HandHeart,
    eyebrow: "Contribute",
    title: "Volunteer and contribute",
    description: "Explore inclusive ways to offer time, skills, and lived experience. Start with role fit and access needs before choosing an opportunity.",
    href: "/volunteers",
    action: "Explore volunteering",
  },
  {
    icon: Users,
    eyebrow: "Connect",
    title: "Find community and peer connection",
    description: "Look for published support groups, community spaces, and shared-interest pathways without assuming every option is a fit.",
    href: "/support-groups",
    action: "Find support groups",
  },
  {
    icon: Landmark,
    eyebrow: "Belong",
    title: "Practice civic participation",
    description: "Use the existing self-advocacy and rights pathways to prepare for community decisions, voting, and participation on your own terms.",
    href: "/self-advocates/voting",
    action: "Explore participation rights",
  },
  {
    icon: UtensilsCrossed,
    eyebrow: "Enjoy",
    title: "Plan accessible activities",
    description: "Start with access needs, communication preferences, timing, and support plans when considering recreation, travel, or community events.",
    href: "/events",
    action: "Browse events",
  },
] as const;

const learningCards = [
  {
    icon: BookOpen,
    title: "Accessible history & storytelling",
    description: "Published child-friendly guides, activities, and books for learning together.",
    href: "/history",
  },
  {
    icon: CalendarDays,
    title: "Events & conferences",
    description: "Find current public events, webinars, and community learning opportunities.",
    href: "/events",
  },
  {
    icon: Search,
    title: "Find local supports",
    description: "Search published organizations and support services by location and verify details directly.",
    href: "/directory",
  },
] as const;

export default function CommunityParticipation() {
  return (
    <>
      <SEO
        title="Community & Participation | Ability Village"
        description="Explore volunteering, peer connection, civic participation, accessible activities, history learning, and community events through Ability Village."
        url="/community-participation"
        keywords="disability community participation, inclusive volunteering, peer support, accessible events, disability civic participation"
        breadcrumbs={[{ name: "Community & Participation", url: "https://abilityvillage.com/community-participation" }]}
      />
      <Header />
      <main className="min-h-screen bg-slate-50 pt-[88px]">
        <section className="border-b border-teal-900/20 bg-[radial-gradient(circle_at_90%_0%,rgba(45,212,191,0.22),transparent_36%),linear-gradient(135deg,#0f172a,#134e4a)] py-14 text-white md:py-20">
          <div className="container max-w-6xl">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-teal-100">
                <HeartHandshake className="h-4 w-4" /> Community & Participation
              </div>
              <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>Make room for connection, contribution, and everyday belonging.</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">Find one practical way to take part—through volunteering, peer connection, civic life, accessible activities, learning, or local community support. Choose the path that fits your goals and access needs today.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/hubs#community-participation" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-teal-900 transition-colors hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-950">Browse Support Hubs <ArrowRight className="h-4 w-4" /></Link>
                <Link href="/directory" className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-950">Find local support <Search className="h-4 w-4" /></Link>
              </div>
            </div>
          </div>
        </section>

        <section className="container max-w-6xl py-12 md:py-16" aria-labelledby="participation-pathways-heading">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">Start with one practical path</p>
            <h2 id="participation-pathways-heading" className="mt-2 text-3xl font-bold text-slate-950 md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>How would you like to take part?</h2>
            <p className="mt-3 text-base leading-7 text-slate-600">These pathways organize published Ability Village guides and discovery tools. They do not promise an available role, event, service, or outcome.</p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {pathways.map(({ icon: Icon, eyebrow, title, description, href, action }) => (
              <article key={title} className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-800"><Icon className="h-5 w-5" /></div>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-teal-800">{eyebrow}</p>
                <h3 className="mt-2 text-2xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{description}</p>
                <Link href={href} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">{action} <ArrowRight className="h-4 w-4" /></Link>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white py-12 md:py-16" aria-labelledby="community-learning-heading">
          <div className="container max-w-6xl">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">Learn and plan together</p>
              <h2 id="community-learning-heading" className="mt-2 text-3xl font-bold text-slate-950 md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>Keep community life practical and accessible.</h2>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {learningCards.map(({ icon: Icon, title, description, href }) => (
                <Link key={title} href={href} className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-teal-300 hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
                  <Icon className="h-5 w-5 text-teal-800" />
                  <h3 className="mt-4 text-lg font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4">Open pathway <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="container max-w-6xl py-12 md:py-16">
          <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 md:flex md:items-end md:justify-between md:gap-6 md:p-8">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-900">A community path should fit the person</p>
              <h2 className="mt-2 text-2xl font-bold text-slate-950 md:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>Start with interests, access, time, and the support you want.</h2>
              <p className="mt-3 text-sm leading-6 text-slate-700">Use the directory and linked organizations to confirm current accessibility, participation requirements, schedules, and any needed supports directly.</p>
            </div>
            <Link href="/support-groups" className="mt-5 inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-800 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-950 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2 md:mt-0">Find community support <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

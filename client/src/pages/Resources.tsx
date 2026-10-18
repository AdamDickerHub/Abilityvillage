import { useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, BookOpen, CheckSquare, FileText, Headphones, Printer, Search, SlidersHorizontal, Wrench } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

type ResourceType = "Guides" | "Tools" | "Printables";

type Resource = {
  title: string;
  href: string;
  description: string;
  type: ResourceType;
  hub?: string;
};

const resources: Resource[] = [
  { title: "Getting Started: Your First Support Steps", href: "/guides/getting-started", description: "A calm starting guide for a new diagnosis or meaningful change in support needs.", type: "Guides", hub: "Parents & Families" },
  { title: "Disability Benefits Guide", href: "/benefits-guide", description: "A practical overview of benefits, records, and questions to take to official programs.", type: "Guides", hub: "Funding & Benefits" },
  { title: "School Options Parent Guide", href: "/education/school-options-guide", description: "Compare school options and prepare questions for a family or school conversation.", type: "Guides", hub: "Education & School Support" },
  { title: "Legal & Advocacy Navigator", href: "/advocates/legal-navigator", description: "Organize a rights or advocacy question and choose an appropriate next step.", type: "Guides", hub: "Rights & Advocacy" },
  { title: "Accessible Dental Visit Guide", href: "/dentistry/sensory-friendly", description: "Plan communication, sensory, mobility, and comfort questions before a visit.", type: "Guides", hub: "Accessible Dental Care" },
  { title: "Postpartum Support & Emergency Contacts", href: "/womens-health/postpartum-checklist", description: "A one-page printable support and emergency-contact checklist for postpartum care.", type: "Printables", hub: "Women’s Health & Maternal Support" },
  { title: "Care Information Sheet", href: "/tools/care-information-sheet", description: "Prepare a printable summary of care preferences, contacts, and practical information.", type: "Tools", hub: "Caregivers" },
  { title: "Appointment Preparation", href: "/tools/appointment-preparation", description: "Organize questions, access needs, and follow-up notes for a health appointment.", type: "Tools", hub: "Health & Wellbeing" },
  { title: "IEP Meeting Preparation", href: "/iep-prep", description: "Build a focused list of questions and prepare for a school support meeting.", type: "Tools", hub: "Education & School Support" },
  { title: "My Life Plan", href: "/tools/my-life-plan", description: "A private planning tool for goals, preferences, and next conversations.", type: "Tools", hub: "Self-Advocacy & Adult Neurodiversity" },
  { title: "Housing Comparison Planner", href: "/tools/housing-comparison-planner", description: "Compare housing options against person-defined goals and practical questions.", type: "Tools", hub: "Housing & Independent Living" },
  { title: "Assistive Technology Needs Guide", href: "/tools/assistive-technology-needs-guide", description: "Start with a daily task or access need before looking at specific products.", type: "Tools", hub: "Assistive Technology & Communication" },
  { title: "Questions to Ask a School", href: "/education/school-questions-checklist", description: "A printable question list for conversations about school support.", type: "Printables", hub: "Education & School Support" },
  { title: "Questions to Ask a Housing Provider", href: "/housing/provider-checklist", description: "A printable comparison checklist for housing and support conversations.", type: "Printables", hub: "Housing & Independent Living" },
  { title: "Veterans Resource Pack", href: "/veterans/resource-pack", description: "A concise collection of benefits, contact, and transition resources.", type: "Printables", hub: "Veterans & Military Families" },
];

const filters: Array<"All" | ResourceType> = ["All", "Guides", "Tools", "Printables"];
const filterIcons = { Guides: BookOpen, Tools: Wrench, Printables: Printer } as const;

export default function ResourcesPage() {
  const [filter, setFilter] = useState<"All" | ResourceType>("All");
  const [query, setQuery] = useState("");
  const visibleResources = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return resources.filter((resource) => (filter === "All" || resource.type === filter) && (!normalized || [resource.title, resource.description, resource.hub ?? ""].join(" ").toLowerCase().includes(normalized)));
  }, [filter, query]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <SEO title="Resources & Tools | Ability Village" description="Find guides, practical tools, printables, articles, and podcast resources from Ability Village." url="/resources" breadcrumbs={[{ name: "Resources & Tools", url: "https://abilityvillage.com/resources" }]} />
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="border-b border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 py-12 text-white md:py-16">
          <div className="container max-w-6xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-100"><BookOpen className="h-4 w-4" /> Resources & Tools</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>Helpful resources for the questions in front of you.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">Browse guides, practical tools, and printables. Each resource stays connected to the hub where you can learn more.</p>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white py-5">
          <div className="container max-w-6xl" aria-label="Filter resources">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <label className="relative block w-full max-w-xl"><Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" /><input value={query} onChange={(event) => setQuery(event.target.value)} className="min-h-12 w-full rounded-xl border border-slate-300 py-3 pl-12 pr-4 text-sm text-slate-900 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/25" placeholder="Search guides, tools, and printables" aria-label="Search resources" /></label>
              <p className="text-sm font-semibold text-slate-700" aria-live="polite">{visibleResources.length} resources shown</p>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2"><span className="mr-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-slate-500"><SlidersHorizontal className="h-3.5 w-3.5" /> Type</span>{filters.map((item) => { const Icon = item === "All" ? BookOpen : filterIcons[item]; return <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)} className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2 ${filter === item ? "border-teal-700 bg-teal-700 text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-teal-50"}`}><Icon className="h-3.5 w-3.5" /> {item}</button>; })}</div>
          </div>
        </section>

        <div className="container max-w-6xl py-10 md:py-14">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleResources.map((resource) => <Link key={resource.href} href={resource.href} className="group flex min-h-52 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2"><p className="text-xs font-bold uppercase tracking-[0.13em] text-teal-800">{resource.type}</p><h2 className="mt-3 text-xl font-bold text-slate-950 group-hover:text-teal-800" style={{ fontFamily: "'Playfair Display', serif" }}>{resource.title}</h2><p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{resource.description}</p>{resource.hub && <p className="mt-4 text-xs font-semibold text-slate-500">Related hub: {resource.hub}</p>}<span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4">Open resource <ArrowRight className="h-4 w-4" /></span></Link>)}
          </div>
          {visibleResources.length === 0 && <section className="rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center"><Search className="mx-auto h-9 w-9 text-teal-700" /><h2 className="mt-4 text-2xl font-bold text-slate-950">No resources match that search.</h2><p className="mt-3 text-sm leading-6 text-slate-600">Try a broader word or browse all resources.</p><button type="button" onClick={() => { setFilter("All"); setQuery(""); }} className="mt-6 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white">Reset filters</button></section>}

          <section className="mt-12 grid gap-5 md:grid-cols-3">
            <Link href="/blog" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-teal-300 hover:shadow-md"><FileText className="h-7 w-7 text-teal-700" /><h2 className="mt-4 text-xl font-bold text-slate-950">Articles & Stories</h2><p className="mt-2 text-sm leading-6 text-slate-600">Read current articles and explore them by topic.</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-teal-800">Browse articles <ArrowRight className="h-4 w-4" /></span></Link>
            <Link href="/podcasts" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-teal-300 hover:shadow-md"><Headphones className="h-7 w-7 text-teal-700" /><h2 className="mt-4 text-xl font-bold text-slate-950">Podcasts & Video</h2><p className="mt-2 text-sm leading-6 text-slate-600">Listen to published shows, episodes, and hub media at your own pace.</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-teal-800">Explore media <ArrowRight className="h-4 w-4" /></span></Link>
            <Link href="/hubs" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-teal-300 hover:shadow-md"><CheckSquare className="h-7 w-7 text-teal-700" /><h2 className="mt-4 text-xl font-bold text-slate-950">Explore by Hub</h2><p className="mt-2 text-sm leading-6 text-slate-600">Continue into the hub that matches the life area you want to explore.</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-teal-800">Explore hubs <ArrowRight className="h-4 w-4" /></span></Link>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

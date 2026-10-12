import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { ArrowRight, Compass, ExternalLink, Layers3, Link2, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "wouter";
import { getGroupedPublishedHubs, HUB_ARCHITECTURE_BY_ID, type HubArchitectureRecord } from "@shared/hubArchitecture";

function HubLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  if (/^https?:\/\//.test(href)) {
    return <a href={href} target="_blank" rel="noreferrer" className={className}>{children}</a>;
  }
  return <Link href={href} className={className}>{children}</Link>;
}

function HubCard({ hub }: { hub: HubArchitectureRecord }) {
  const destinationFor = (href: string) => href.replace(/#topic-\d+$/, "");
  const relatedHubs = hub.relatedHubIds
    .map((hubId) => HUB_ARCHITECTURE_BY_ID.get(hubId))
    .filter((relatedHub): relatedHub is HubArchitectureRecord => Boolean(relatedHub));

  return (
    <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md md:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold leading-snug text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>{hub.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{hub.description}</p>
        </div>
        <span className="shrink-0 rounded-full bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-800">Hub</span>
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
              <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>Support Hubs, organized around the next thing you need to do.</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">Choose a broad life area, then start with one task. The guides, tools, directory searches, and resource pages stay where they already live—this page makes their paths clearer.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/start-with-your-situation" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-teal-900 transition-colors hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-950"><Compass className="h-4 w-4" /> Start with my situation</Link>
                <Link href="/directory" className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-950">Search the directory <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white py-5">
          <div className="container flex flex-wrap gap-3 text-sm font-semibold text-slate-700" aria-label="Support Hub groups">
            {groups.map((group) => <a key={group.id} href={`#${group.id}`} className="rounded-full border border-slate-200 px-3 py-2 transition-colors hover:border-teal-300 hover:bg-teal-50 hover:text-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">{group.title}</a>)}
          </div>
        </section>

        <div className="container max-w-6xl py-10 md:py-14">
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
            <div className="flex gap-3"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" /><p><strong>Clear scope, no duplicate pages:</strong> this directory organizes published Ability Village pathways. When a requested topic needs more source review, it is identified as an editorial item instead of being presented as complete.</p></div>
          </div>

          <div className="mt-10 space-y-14">
            {groups.map((group) => (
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
        </div>
      </main>
      <Footer />
    </>
  );
}

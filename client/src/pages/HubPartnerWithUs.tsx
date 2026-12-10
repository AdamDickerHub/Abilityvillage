import UnetworksCta from "@/components/UnetworksCta";
import { Link, useLocation } from "wouter";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Handshake,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";
import PageLayout from "@/components/PageLayout";
import SEO from "@/components/SEO";
import { HUB_PARTNERSHIP_PROFILES } from "@shared/hubPartnershipProfiles";

const LISTING_BOUNDARY =
  "A listing shares general information and direct sources. It is not an endorsement, referral, guarantee of availability or outcomes, or individualized professional, legal, medical, financial, or crisis advice.";

export default function HubPartnerWithUs() {
  const [location] = useLocation();
  const pagePath = (location.split("?")[0] || "/").replace(/\/$/, "") || "/";
  const profile = HUB_PARTNERSHIP_PROFILES.find((item) => item.pagePath === pagePath);

  if (!profile) return null;

  return (
    <>
      <SEO
        title={`Partner with the ${profile.hubLabel} | Ability Village`}
        description={`${profile.shortTagline} Learn how organizations and contributors can share clear public information for a thoughtful, review-first partnership.`}
        url={profile.pagePath}
        keywords={`${profile.hubLabel}, Ability Village partnership, community resource review, disability resource partnership`}
        breadcrumbs={[
          { name: profile.hubLabel, url: `https://abilityvillage.com${profile.rootPath}` },
          { name: "Partner with us", url: `https://abilityvillage.com${profile.pagePath}` },
        ]}
      />
      <PageLayout
        section="community"
        title={`Partner with the ${profile.hubLabel}`}
        subtitle={profile.shortTagline}
        badge={profile.eyebrow}
        heroColor={profile.accent}
        accentColor={profile.accent}
        breadcrumb={[
          { label: profile.hubLabel, href: profile.rootPath },
          { label: "Partner with us", href: profile.pagePath },
        ]}
      >
        <article className="container max-w-6xl py-10 md:py-14">
          <section data-testid={`hub-partnership-intro-${profile.id}`} className="rounded-3xl bg-slate-950 p-6 text-white shadow-sm md:p-9">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-end">
              <div>
                <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-teal-200">
                  <Handshake className="h-5 w-5" /> Review-first partnership
                </div>
                <h2 className="mt-3 max-w-3xl font-serif text-4xl font-bold leading-tight md:text-5xl">{profile.headline}</h2>
                <p className="mt-5 max-w-3xl text-base leading-7 text-slate-200 md:text-lg">{profile.purpose}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="#review-standards" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-teal-300 px-5 py-3 text-sm font-extrabold text-slate-950 transition-colors hover:bg-teal-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-950">
                    Review partnership questions <ArrowRight className="h-4 w-4" />
                  </a>
                  <Link href="/contact" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/35 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-950">
                    Contact Ability Village <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <aside className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <p className="text-sm font-bold text-white">What partnership means here</p>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-200">
                  {[
                    "Private review before a public listing",
                    "Clear access, fit, and safeguard information",
                    "No automatic endorsement, certification, or badge",
                  ].map((item) => (
                    <li key={item} className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-200" />
                      {item}
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </section>

          <section className="mt-10" aria-labelledby="partnership-path-heading">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.16em]" style={{ color: profile.accent }}>A fair, review-first approach</p>
              <h2 id="partnership-path-heading" className="mt-2 font-serif text-3xl font-bold text-slate-950">Clear public information helps people decide what to explore next.</h2>
              <p className="mt-3 text-base leading-7 text-slate-700">Ability Village uses practical questions to understand a resource’s purpose, access, safeguards, and real-world fit. They guide a listing review; they are not a scorecard, and not every resource will receive every question.</p>
            </div>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {profile.steps.map(({ title, text }, index) => {
                const Icon = index === 0 ? FileText : index === 1 ? ShieldCheck : ClipboardCheck;
                return (
                  <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <Icon className="h-6 w-6" style={{ color: profile.accent }} />
                    <h3 className="mt-4 text-lg font-bold text-slate-950">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  </article>
                );
              })}
            </div>
          </section>

          <section id="review-standards" data-testid={`hub-partnership-review-${profile.id}`} className="mt-12 scroll-mt-28 rounded-3xl border border-slate-200 bg-slate-50 p-5 md:p-8">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.16em]" style={{ color: profile.accent }}>What we may ask</p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-slate-950">Partnership review questions for this hub.</h2>
              <p className="mt-3 text-base leading-7 text-slate-700">These questions reflect the work people come to this hub to do. They help us describe a resource accurately and thoughtfully, without treating every organization or contribution as the same kind of service.</p>
            </div>
            <div className="mt-7 grid gap-4 lg:grid-cols-2">
              {profile.reviewAreas.map((area, index) => (
                <article key={area.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white" style={{ backgroundColor: profile.accent }}>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-lg font-bold text-slate-950">{area.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{area.description}</p>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-3 border-t border-slate-100 pt-4">
                    {area.questions.map((question) => (
                      <li key={question} className="flex gap-2 text-sm leading-6 text-slate-700">
                        <ChevronRight className="mt-1 h-4 w-4 shrink-0" style={{ color: profile.accent }} />
                        {question}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)]">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <p className="text-sm font-bold uppercase tracking-[0.16em]" style={{ color: profile.accent }}>What happens next</p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-slate-950">Start a conversation with clear information.</h2>
              <ol className="mt-6 space-y-5">
                {[
                  ["Share public information", "Use the contact path to introduce the resource and a link people can check directly. Do not send private client, patient, student, or participant records."],
                  ["We review fit and public details", "An Ability Village team member may review purpose, access, safeguards, source material, and whether follow-up would help us describe the resource clearly."],
                  ["We may request clarification", "Some resources need clearer information about eligibility, cost, geography, accessibility, credentials, privacy, safety, or service boundaries."],
                  ["A listing remains a separate decision", LISTING_BOUNDARY],
                ].map(([title, text], index) => (
                  <li key={title} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white" style={{ backgroundColor: profile.accent }}>{index + 1}</span>
                    <div><h3 className="font-bold text-slate-950">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{text}</p></div>
                  </li>
                ))}
              </ol>
            </div>
            <aside className="rounded-3xl border border-teal-200 bg-teal-50 p-6 md:p-8">
              <HeartHandshake className="h-8 w-8 text-teal-800" />
              <h2 className="mt-4 font-serif text-2xl font-bold text-slate-950">Information that people can act on</h2>
              <p className="mt-3 text-sm leading-6 text-slate-700">The best public resource descriptions explain what a person can expect, how to make first contact, and when another pathway may be more appropriate.</p>
              <div className="mt-6 border-t border-teal-200 pt-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-900">Ready to begin?</p>
                <Link href="/contact" className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-teal-800 px-4 py-3 text-sm font-extrabold text-white transition-colors hover:bg-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-800 focus:ring-offset-2">
                  Contact Ability Village <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </section>

          <section className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-5" aria-labelledby={`hub-partnership-safety-${profile.id}`}>
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-800" />
              <div>
                <h2 id={`hub-partnership-safety-${profile.id}`} className="font-bold text-amber-950">For partnership and resource information—not urgent support</h2>
                <p className="mt-1 text-sm leading-6 text-amber-900">{profile.urgentBoundary}</p>
                <Link href="/crisis-support" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-amber-950 underline underline-offset-4">Open crisis and safety support <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </section>

          <section className="mt-10 rounded-3xl border border-indigo-100 bg-indigo-50 p-6 md:p-8" aria-labelledby={`hub-partnership-sources-${profile.id}`}>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-900">How these questions were shaped</p>
            <h2 id={`hub-partnership-sources-${profile.id}`} className="mt-2 font-serif text-2xl font-bold text-slate-950">Review context from established public guidance</h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-indigo-950">These sources informed the hub-specific themes above. They are starting points for verification, not endorsements of any prospective partner.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {profile.sources.map((source) => <a key={source.href} href={source.href} target="_blank" rel="noreferrer" className="rounded-xl bg-white px-4 py-3 text-sm font-bold text-indigo-800 shadow-sm ring-1 ring-indigo-100 transition-colors hover:bg-indigo-100">{source.label} <span aria-hidden="true">↗</span></a>)}
            </div>
          </section>

          <UnetworksCta className="mt-10" />
        </article>
      </PageLayout>
    </>
  );
}

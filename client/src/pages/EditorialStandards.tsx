import { Link } from "wouter";
import { BadgeCheck, BookOpenCheck, ClipboardCheck, ExternalLink, MessageSquareWarning, ShieldCheck } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import SEO from "@/components/SEO";

const standards = [
  {
    icon: BookOpenCheck,
    title: "Original, practical guidance",
    body: "We publish practical explanations, planning tools, and navigation guidance designed to help people take a next step. We do not treat a collection of links, a product card, or a directory result as a substitute for original context.",
  },
  {
    icon: ClipboardCheck,
    title: "Source-aware research",
    body: "When a topic involves benefits, law, education, health, or public programs, we aim to use primary government sources, established disability organizations, recognized professional associations, and clearly identified research. Readers should follow source links and verify time-sensitive program details directly.",
  },
  {
    icon: BadgeCheck,
    title: "Clear responsibility",
    body: "Ability Village identifies the article author when one is supplied and describes the site-wide editorial process here. We do not imply that a person is a clinical, legal, or financial reviewer unless that role is specifically named on the page.",
  },
  {
    icon: MessageSquareWarning,
    title: "Corrections and updates",
    body: "We welcome correction requests, broken-link reports, and source updates. Tell us the page URL, the specific concern, and a supporting source when available. We review reports before changing published information.",
  },
  {
    icon: ShieldCheck,
    title: "Independent editorial judgment",
    body: "Sponsors and commercial links do not control our editorial conclusions. Product and service references are general information, not endorsements or professional recommendations. We separate sponsor placement from editorial content.",
  },
];

export default function EditorialStandards() {
  return (
    <>
      <SEO
        title="Editorial Standards & Corrections"
        description="Learn how Ability Village develops, updates, sources, and corrects disability and special-needs resources."
        url="/editorial-standards"
        breadcrumbs={[{ name: "Editorial Standards", url: "/editorial-standards" }]}
      />
      <PageLayout
        title="Editorial Standards & Corrections"
        subtitle="How Ability Village approaches original guidance, source use, updates, commercial transparency, and reader feedback."
        heroColor="oklch(0.40 0.10 192)"
        badge="Trust · Transparency · Accountability"
        breadcrumb={[{ label: "Editorial Standards", href: "/editorial-standards" }]}
      >
        <div className="container py-12 md:py-16">
          <section className="max-w-4xl">
            <p className="text-lg leading-relaxed text-slate-700">
              Ability Village is an informational disability and special-needs resource hub. Our goal is to make complex pathways easier to understand while being clear about what we know, what can change, and when readers should go directly to a qualified professional or official source.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              This page describes our site-wide standards. Individual articles may include additional sources, publication dates, or named contributors when available.
            </p>
          </section>

          <section className="mt-12 grid gap-5 md:grid-cols-2">
            {standards.map(({ icon: Icon, title, body }) => (
              <article key={title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-800">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{body}</p>
              </article>
            ))}
          </section>

          <section className="mt-12 grid gap-6 rounded-3xl border border-amber-200 bg-amber-50 p-7 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>High-stakes information</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Medical, legal, educational, financial, benefits, and crisis information can change by location and circumstance. Ability Village does not diagnose, determine eligibility, offer legal advice, or replace emergency services. Use the original source and consult a qualified professional for decisions about your situation.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Partner and commercial material</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                We may display sponsor placements and product links. Those placements do not change the purpose of our editorial pages. Partner-provided material is not a substitute for Ability Village&apos;s own guidance and should be evaluated with the same care as any external source.
              </p>
            </div>
          </section>

          <section className="mt-12 rounded-3xl bg-slate-900 p-7 text-white md:p-9">
            <h2 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Request a correction or ask an editorial question</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200">
              Email <a className="font-semibold underline" href="mailto:info@abilityvillage.com?subject=Ability%20Village%20correction%20request">info@abilityvillage.com</a> with the page URL, the information you believe needs attention, and a source or explanation. You can also use our contact form.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/contact" className="rounded-xl bg-white px-4 py-3 text-sm font-bold text-slate-900">Contact the editorial team</Link>
              <Link href="/about" className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-4 py-3 text-sm font-bold text-white">About Ability Village <ExternalLink className="h-4 w-4" /></Link>
            </div>
          </section>
        </div>
      </PageLayout>
    </>
  );
}

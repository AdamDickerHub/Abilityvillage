import { Link } from "wouter";
import { FileCheck2, Scale, TriangleAlert } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import SEO from "@/components/SEO";

const terms = [
  ["Informational use", "Ability Village provides general information, directories, guides, and planning tools. It does not provide medical, legal, financial, therapeutic, emergency, or benefits-eligibility advice. Use qualified professionals and official agencies for decisions about an individual situation."],
  ["Directory and resource accuracy", "We work to keep listings and links useful, but availability, qualifications, benefits rules, prices, and program requirements can change. A listing or resource link is not a guarantee, endorsement, or verification of fit. Confirm material details directly with the provider or source."],
  ["User submissions", "You are responsible for information you submit. Do not submit unlawful, deceptive, infringing, or private information about someone else. Ability Village may review, decline, remove, or request clarification for submissions before publication."],
  ["External links, products, and sponsors", "External sites, products, and sponsors are responsible for their own information and practices. Commercial placement does not control Ability Village editorial content. Product and resource references are general information, not personalized recommendations."],
  ["Account and site access", "Use the site lawfully and do not interfere with its security, availability, forms, accounts, or directory data. We may change, suspend, or remove features when needed to protect visitors, comply with law, or maintain the service."],
];

export default function TermsOfUse() {
  return (
    <>
      <SEO title="Terms of Use" description="Read the terms for using Ability Village's directories, guides, planning tools, submissions, and external resource links." url="/terms" breadcrumbs={[{ name: "Terms of Use", url: "/terms" }]} />
      <PageLayout title="Terms of Use" subtitle="The rules and important limitations that apply when using Ability Village resources, directories, and planning tools." heroColor="oklch(0.30 0.08 240)" badge="Terms · Visitor Guidance" breadcrumb={[{ label: "Terms of Use", href: "/terms" }]}>
        <div className="container py-12 md:py-16"><div className="max-w-4xl"><div className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-700"><div className="flex items-center gap-2 font-bold text-slate-900"><FileCheck2 className="h-5 w-5 text-teal-700" /> Last updated August 18, 2026</div><p className="mt-2 leading-relaxed">These terms are written in plain language. They work alongside our <Link className="font-semibold underline" href="/privacy">Privacy Policy</Link> and <Link className="font-semibold underline" href="/editorial-standards">Editorial Standards</Link>.</p></div><div className="mt-10 space-y-9">{terms.map(([title, body]) => <section key={title}><h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h2><p className="mt-3 text-sm leading-relaxed text-slate-600">{body}</p></section>)}</div><section className="mt-12 rounded-3xl border border-amber-200 bg-amber-50 p-7"><div className="flex items-center gap-2 text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}><TriangleAlert className="h-5 w-5 text-amber-700" /> Emergencies and urgent concerns</div><p className="mt-3 text-sm leading-relaxed text-slate-700">If someone is in immediate danger, contact local emergency services. In the United States and Canada, call or text 988 for crisis support. Ability Village cannot respond as an emergency service.</p></section><section className="mt-10 rounded-3xl bg-slate-900 p-7 text-white"><div className="flex items-center gap-2 text-lg font-bold"><Scale className="h-5 w-5" /> Questions about these terms</div><p className="mt-2 text-sm text-slate-200">Email <a className="font-semibold underline" href="mailto:info@abilityvillage.com?subject=Ability%20Village%20terms%20question">info@abilityvillage.com</a> or use the <Link className="font-semibold underline" href="/contact">contact form</Link>.</p></section></div></div>
      </PageLayout>
    </>
  );
}

import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, ExternalLink, Scale, ShieldAlert, Search } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { hubWebsiteContent } from "@shared/hubWebsiteContent";
import {
  LEGAL_RIGHTS_PATH, LEGAL_RIGHTS_TITLE, LEGAL_RIGHTS_DESCRIPTION,
  LEGAL_RIGHTS_REVIEWED, LEGAL_RIGHTS_TOPICS, legalRightsPathways,
  filterLegalRightsResources, legalHelpDirectories, type LegalRightsResource,
} from "@shared/legalRightsResources";

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-800 focus-visible:ring-offset-4";

function LegalResourceCard({ resource }: { resource: LegalRightsResource }) {
  return <article className="rounded-2xl bg-white p-5 ring-1 ring-stone-200 md:p-6" data-testid="legal-resource-card">
    <h3 className="text-xl font-bold"><a href={resource.url} target="_blank" rel="noopener noreferrer" className={`text-teal-900 underline decoration-teal-300 underline-offset-4 ${focus}`}>{resource.name}<ExternalLink aria-hidden="true" className="ml-2 inline h-4 w-4" /><span className="sr-only"> (opens a new tab)</span></a></h3>
    <p className="mt-3 text-base leading-relaxed">{resource.summary}</p>
    <dl className="mt-4 space-y-3 text-base leading-relaxed">
      {[["Jurisdiction", resource.jurisdiction], ["Cost", resource.cost], ["Authorship", resource.authorship], ["Commercial connections", resource.commercial]].map(([label, value]) => <div key={label}><dt className="font-bold text-slate-900">{label}</dt><dd className="text-slate-700">{value}</dd></div>)}
      <div><dt className="font-bold">Source checked</dt><dd><time dateTime={LEGAL_RIGHTS_REVIEWED}>November 5, 2026</time> · Check the publisher for changes.</dd></div>
    </dl>
  </article>;
}

export default function LegalRightsResources() {
  const [jurisdiction, setJurisdiction] = useState("all");
  const [query, setQuery] = useState("");
  const filtered = legalRightsPathways.map(pathway => ({ pathway, resources: filterLegalRightsResources(pathway, jurisdiction, query) }));
  const count = filtered.reduce((sum, row) => sum + row.resources.length, 0);
  const filteredView = jurisdiction !== "all" || Boolean(query.trim());
  const website = hubWebsiteContent.advocates;

  return <div className="min-h-screen bg-stone-50 text-slate-900">
    <SEO title={LEGAL_RIGHTS_TITLE} description={LEGAL_RIGHTS_DESCRIPTION} url={LEGAL_RIGHTS_PATH} image={website.image} imageAlt={website.imageAlt} imageWidth={1440} imageHeight={960} />
    <Header hubWebsiteKey="advocates" />
    <main className="pt-[88px]" data-testid="legal-rights-resources">
      <section className="border-b border-stone-200 bg-white py-8 md:py-12" aria-labelledby="legal-rights-heading">
        <div className="container max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap gap-2 text-base text-teal-900">
            <Link href="/advocates" className={`underline underline-offset-4 ${focus}`}>Rights & Advocacy hub</Link><span aria-hidden="true">/</span><span aria-current="page">Legal rights & resources</span>
          </nav>
          <a href="/crisis-support" className={`mb-6 inline-flex items-center gap-2 rounded-md border border-red-200 bg-red-50 px-3 py-2 font-semibold text-red-900 ${focus}`}><ShieldAlert className="h-4 w-4" />Immediate danger? Go straight to urgent support</a>
          <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="mb-3 flex items-center gap-2 text-base font-semibold text-teal-800"><Scale className="h-5 w-5" />Ability Village · Rights & Advocacy</p>
              <h1 id="legal-rights-heading" className="text-4xl font-bold leading-tight md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>{LEGAL_RIGHTS_TITLE}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed">Understand the question, find help that serves your jurisdiction, and choose a next step. Official information and nonprofit support come first—not a sales pitch.</p>
              <p className="mt-4 text-base leading-relaxed text-slate-700">General education, not legal or medical advice. Reading this page does not create an attorney-client relationship. Laws, deadlines, eligibility and fees depend on your location and situation.</p>
              <p className="mt-4 text-base leading-relaxed text-slate-700">Initial verified collection: United States, with North Carolina-specific options. For other locations, use the <Link href="/advocates/international" className={`font-semibold text-teal-900 underline ${focus}`}>existing international-rights guide</Link> and qualified local help. We do not apply U.S. rules to other countries.</p>
            </div>
            <figure><img src={website.image} alt={website.imageAlt} className="aspect-[3/2] w-full rounded-[2rem] object-cover" /><figcaption className="mt-2 text-base text-slate-600">Illustrative image · A clearer path to informed choices.</figcaption></figure>
          </div>
          <nav aria-label="Six legal-rights pathways" className="mt-8 flex flex-wrap gap-3">
            {LEGAL_RIGHTS_TOPICS.map(topic => <a key={topic.id} href={`#${topic.id}`} className={`rounded-lg border border-teal-200 bg-teal-50 px-4 py-3 text-base font-semibold text-teal-950 ${focus}`}>{topic.name}</a>)}
          </nav>
        </div>
      </section>

      <div className="container max-w-6xl py-10 md:py-14">
        <section aria-labelledby="legal-help-first" className="mb-10 border-l-4 border-teal-800 pl-5 md:pl-7">
          <h2 id="legal-help-first" className="text-2xl font-bold">Start with free or low-cost help</h2>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed">A legal-aid organization or a disability Protection & Advocacy organization may help you understand your options. Their acceptance rules, priorities and capacity vary; a directory entry is not a promise of representation.</p>
          <p className="mt-3 max-w-3xl text-base leading-relaxed">Before using a resource, check its jurisdiction below. Before hiring anyone, verify their licensing and ask for a written explanation of fees, expenses, service scope and any referral relationship. Free information does not mean a private lawyer’s services are free.</p>
          <div className="mt-4 flex flex-wrap gap-5"><Link href="/advocates/legal-aid" className={`font-bold text-teal-900 underline underline-offset-4 ${focus}`}>Existing legal-aid guide</Link><Link href="/advocates/legal-navigator" className={`font-bold text-teal-900 underline underline-offset-4 ${focus}`}>Prepare a rights question</Link></div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">{legalHelpDirectories.map(resource => <LegalResourceCard key={resource.url} resource={resource} />)}</div>
        </section>

        <section className="mb-10 rounded-2xl bg-white p-5 ring-1 ring-stone-200 md:p-6" aria-labelledby="legal-resource-search">
          <h2 id="legal-resource-search" className="text-xl font-bold">Find a resource that fits</h2>
          <p className="mt-2 text-base text-slate-700">This is a curated starting list, not comprehensive legal coverage. No verified resource for your location? Use the source directory to locate qualified local help; do not apply another jurisdiction’s rules.</p>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="text-base">
              <label htmlFor="legal-resource-jurisdiction" className="block font-semibold">Jurisdiction</label>
              <select id="legal-resource-jurisdiction" value={jurisdiction} onChange={event => setJurisdiction(event.target.value)} className={`mt-2 min-h-12 w-full min-w-0 rounded-lg border border-slate-400 bg-white px-3 text-base font-normal ${focus}`}>
                <option value="all">All jurisdictions — read each resource’s scope</option>
                <option value="us-national">U.S. national or federal resources</option>
                <option value="north-carolina">North Carolina-specific resources</option>
              </select>
            </div>
            <div className="text-base">
              <label htmlFor="legal-resource-query" className="block font-semibold">Search this resource list</label>
              <span className="relative mt-2 block"><Search aria-hidden="true" className="pointer-events-none absolute left-3 top-4 h-4 w-4 text-slate-500" /><input id="legal-resource-query" value={query} onChange={event => setQuery(event.target.value)} placeholder="e.g., North Carolina, insurance, education" type="search" className={`min-h-12 w-full rounded-lg border border-slate-400 bg-white py-3 pl-10 pr-3 text-base font-normal ${focus}`} /></span>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><p aria-live="polite" role="status" className="text-base font-semibold">{count} source-reviewed resource{count === 1 ? "" : "s"} match</p><button onClick={() => { setJurisdiction("all"); setQuery(""); }} type="button" className={`rounded-lg border border-slate-400 px-4 py-2 text-base font-semibold ${focus}`}>Reset filters</button></div>
          {count === 0 && <p className="mt-4 rounded-lg bg-amber-50 p-4 text-base text-amber-950">No verified resource in this curated list matches those filters. Reset the filters or use a listed national directory to search for local help. We have not substituted another jurisdiction’s advice.</p>}
          <p className="mt-4 text-base text-slate-600">Search stays in this page’s memory. No account, saved answers, case details or document upload is required. Do not enter private legal or medical information.</p>
        </section>

        <div className="space-y-12">
          {filtered.map(({ pathway, resources }) => {
            const topic = LEGAL_RIGHTS_TOPICS.find(item => item.id === pathway.id)!;
            return <section key={pathway.id} id={pathway.id} className="scroll-mt-28 border-t border-stone-300 pt-8" aria-labelledby={`${pathway.id}-heading`}>
              <div className="mb-6 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
                <div><h2 id={`${pathway.id}-heading`} className="text-2xl font-bold md:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>{topic.name}</h2><p className="mt-3 text-lg leading-relaxed">{pathway.intro}</p></div>
                <div><h3 className="font-bold">Prepare your next conversation</h3><ol className="mt-3 list-decimal space-y-2 pl-5 text-base leading-relaxed">{pathway.steps.map(step => <li key={step}>{step}</li>)}</ol></div>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                {resources.map(resource => <LegalResourceCard key={resource.url} resource={resource} />)}
              </div>
              {resources.length === 0 && <p className="rounded-lg bg-stone-100 p-4 text-base">{filteredView ? "No resource in this pathway matches your current filters. The preparation prompts below are not jurisdiction-specific legal instructions." : "No verified resource is available in this pathway yet."}</p>}
              <ul className="mt-5 space-y-2 text-base leading-relaxed text-slate-700">{pathway.cautions.map(caution => <li key={caution} className="flex gap-2"><span aria-hidden="true">•</span><span>{caution}</span></li>)}</ul>
              <Link href={topic.guideHref} className={`mt-5 inline-flex items-center gap-2 text-base font-bold text-teal-900 underline underline-offset-4 ${focus}`}>{topic.guideLabel}<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
              {pathway.id === "housing-employment" && <Link href="/advocates/employment" className={`ml-0 mt-5 inline-block text-base font-bold text-teal-900 underline underline-offset-4 sm:ml-5 ${focus}`}>Existing employment-rights guide</Link>}
            </section>;
          })}
        </div>

        <section className="mt-12 rounded-2xl border border-amber-200 bg-amber-50 p-6 md:p-8" aria-labelledby="legal-contributor-standard">
          <h2 id="legal-contributor-standard" className="text-2xl font-bold">How we handle private providers and contributed articles</h2>
          <p className="mt-3 text-base leading-relaxed">This source-reviewed collection contains official and nonprofit resources. No private provider is approved or endorsed by inclusion here. Future private-provider material must identify the individual author, law firm, relevant jurisdiction, fees or consultation terms, and sponsorship or referral connections, with free or low-cost alternatives alongside it.</p>
          <p className="mt-3 text-base leading-relaxed">A law-firm-authored article is legal information from a commercially connected source—not independent medical guidance. Moving an article into this area does not resolve missing medical review. Any medical claims need separately documented qualified medical review before publication, with clinical guidance kept distinct from legal recourse.</p>
          <p className="mt-3 text-base leading-relaxed">Educational links are not legal advice, certification, a referral guarantee, or permission to contact an organization with someone else’s sensitive information. Confirm current services directly and protect the person’s choices and privacy.</p>
          <Link href="/resource-standards" className={`mt-4 inline-block text-base font-bold text-teal-900 underline underline-offset-4 ${focus}`}>Read Ability Village’s resource selection standards</Link>
        </section>
      </div>
    </main>
    <Footer hubWebsiteKey="advocates" />
  </div>;
}

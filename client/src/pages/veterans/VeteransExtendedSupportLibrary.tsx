import { useMemo, useState } from "react";
import { Link } from "wouter";
import { AlertTriangle, ArrowRight, Download, ExternalLink, FileText, Search, Shield } from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SEO from "@/components/SEO";
import {
  VETERANS_EXTENDED_SUPPORT_GUIDES,
  VETERANS_EXTENDED_SUPPORT_PATHWAYS,
  type VeteransExtendedGuideAudience,
  type VeteransExtendedSupportPathway,
} from "@/data/veteransExtendedSupportGuides";

type AudienceFilter = VeteransExtendedGuideAudience | "all";

function GuideCard({ guide }: { guide: (typeof VETERANS_EXTENDED_SUPPORT_GUIDES)[number] }) {
  return <article id={guide.slug} className="flex flex-col border border-slate-200 bg-white p-5">
    <div className="flex items-start gap-3">
      <FileText className="mt-0.5 h-5 w-5 shrink-0 text-blue-800" aria-hidden="true" />
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">For {guide.audience}</p>
        <h3 className="mt-1 text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>{guide.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{guide.description}</p>
      </div>
    </div>
    {guide.sourceLinks.length > 0 && <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
      {guide.sourceLinks.map((source) => <a key={source.href} href={source.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-900 underline underline-offset-4"><ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />{source.label}</a>)}
    </div>}
    <div className="mt-5 grid gap-2 sm:grid-cols-2">
      <Link href={`/veterans/everyday-support/${guide.slug}`} className="inline-flex items-center justify-center gap-2 bg-blue-900 px-4 py-3 text-sm font-bold text-white"><FileText className="h-4 w-4" aria-hidden="true" />Read guide online</Link>
      <a href={guide.downloadUrl} download className="inline-flex items-center justify-center gap-2 border border-blue-900 px-4 py-3 text-sm font-bold text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800"><Download className="h-4 w-4" aria-hidden="true" />Download original</a>
    </div>
  </article>;
}

export default function VeteransExtendedSupportLibrary() {
  const [query, setQuery] = useState("");
  const [activePathway, setActivePathway] = useState<VeteransExtendedSupportPathway | "all">("all");
  const [activeAudience, setActiveAudience] = useState<AudienceFilter>("all");
  const normalizedQuery = query.trim().toLowerCase();

  const visibleGuides = useMemo(() => VETERANS_EXTENDED_SUPPORT_GUIDES.filter((guide) => {
    const matchesPathway = activePathway === "all" || guide.pathway === activePathway;
    const matchesAudience = activeAudience === "all" || guide.audience === activeAudience || guide.audience === "Shared";
    const matchesQuery = !normalizedQuery || `${guide.title} ${guide.description} ${guide.audience}`.toLowerCase().includes(normalizedQuery);
    return matchesPathway && matchesAudience && matchesQuery;
  }), [activeAudience, activePathway, normalizedQuery]);

  const urgentGuides = visibleGuides.filter((guide) => guide.hasImmediateHelp);
  const ordinaryGuides = visibleGuides.filter((guide) => !guide.hasImmediateHelp);
  const ordinaryPathways = VETERANS_EXTENDED_SUPPORT_PATHWAYS.filter((pathway) => pathway.id !== "safety");

  return <>
    <SEO title="Veterans Resource Hub | Health, Stability and Advocacy Guides" description="Veterans and family guides for health changes, care coordination, housing and financial stability, advocacy, records, VA navigation, and safety-aware support." url="/veterans/everyday-support" breadcrumbs={[{ name: "Veterans Resource Hub", url: "https://abilityvillage.com/veterans" }, { name: "Veterans health, stability and advocacy", url: "https://abilityvillage.com/veterans/everyday-support" }]} />
    <Header />
    <main className="min-h-screen pt-[88px]">
      <section className="border-b border-blue-950 py-12 md:py-16" style={{ background: "linear-gradient(135deg, oklch(0.20 0.10 260), oklch(0.37 0.11 260))" }}>
        <div className="container max-w-5xl">
          <nav className="mb-5 flex flex-wrap items-center gap-2 text-sm text-white/75" aria-label="Breadcrumb"><Link href="/" className="hover:text-white">Home</Link><span>/</span><Link href="/veterans" className="hover:text-white">Veterans Resource Hub</Link><span>/</span><span className="text-white">Everyday support</span></nav>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-100">Veterans Resource Hub · Health, stability and advocacy</p>
          <h1 className="max-w-4xl text-4xl font-bold text-white md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>Health, stability and getting unstuck—one next question at a time</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/85">Find a guide for health and care changes, a household-stability concern, a VA or records problem, or urgent support. These supplied guides offer general preparation prompts and official support routes; they do not diagnose, decide benefits or legal matters, or replace professional care.</p>
        </div>
      </section>

      <div className="container max-w-5xl py-10 md:py-14">
        <section data-testid="extended-veterans-immediate-help" className="border border-red-300 bg-red-50 p-5 md:p-6" aria-labelledby="extended-immediate-help-heading">
          <div className="flex gap-3"><AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-red-800" aria-hidden="true" /><div><p className="text-sm font-bold uppercase tracking-widest text-red-900">Immediate help</p><h2 id="extended-immediate-help-heading" className="mt-1 text-2xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>If someone is in immediate danger, call 911.</h2><p className="mt-2 max-w-3xl leading-relaxed text-slate-800">For urgent support related to a Veteran or someone who supports them, contact the Veterans Crisis Line: dial <strong>988, then press 1</strong>; text <strong>838255</strong>; or use online chat. If homelessness or imminent housing loss is the concern, the VA National Call Center for Homeless Veterans is <strong>877-424-3838</strong>.</p><div className="mt-4 flex flex-wrap gap-3"><a href="https://www.veteranscrisisline.net/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-red-800 px-4 py-3 text-sm font-bold text-white"><ExternalLink className="h-4 w-4" aria-hidden="true" />Open Veterans Crisis Line</a><a href="https://www.va.gov/homeless/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-red-800 px-4 py-3 text-sm font-bold text-red-900"><ExternalLink className="h-4 w-4" aria-hidden="true" />VA housing support</a></div></div></div>
        </section>

        <section className="mt-10 border-y border-slate-200 py-7" aria-labelledby="find-everyday-guide-heading">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Find your next guide</p>
          <h2 id="find-everyday-guide-heading" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Start with the situation and perspective that fit</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-[1fr_auto]">
            <label className="relative block"><span className="sr-only">Search Veterans everyday-support guides</span><Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" aria-hidden="true" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search sleep, housing, records, care, financial pressure…" className="h-12 w-full border border-slate-300 bg-white pl-12 pr-4 text-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-blue-800" /></label>
            <span aria-live="polite" className="flex items-center text-sm font-semibold text-slate-600">{visibleGuides.length} guides shown</span>
          </div>
          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            <fieldset><legend className="text-sm font-bold text-slate-800">Situation</legend><div className="mt-2 flex flex-wrap gap-2" aria-label="Filter guides by situation"><button type="button" onClick={() => setActivePathway("all")} aria-pressed={activePathway === "all"} className={`border px-3 py-2 text-sm font-semibold ${activePathway === "all" ? "border-blue-900 bg-blue-900 text-white" : "border-slate-300 bg-white text-slate-700"}`}>All situations</button>{VETERANS_EXTENDED_SUPPORT_PATHWAYS.map((pathway) => <button key={pathway.id} type="button" onClick={() => setActivePathway(pathway.id)} aria-pressed={activePathway === pathway.id} className={`border px-3 py-2 text-sm font-semibold ${activePathway === pathway.id ? "border-blue-900 bg-blue-900 text-white" : "border-slate-300 bg-white text-slate-700"}`}>{pathway.label}</button>)}</div></fieldset>
            <fieldset><legend className="text-sm font-bold text-slate-800">Perspective</legend><div className="mt-2 flex flex-wrap gap-2" aria-label="Filter guides by audience"><button type="button" onClick={() => setActiveAudience("all")} aria-pressed={activeAudience === "all"} className={`border px-3 py-2 text-sm font-semibold ${activeAudience === "all" ? "border-blue-900 bg-blue-900 text-white" : "border-slate-300 bg-white text-slate-700"}`}>All perspectives</button>{(["Veteran", "Family", "Shared"] as const).map((audience) => <button key={audience} type="button" onClick={() => setActiveAudience(audience)} aria-pressed={activeAudience === audience} className={`border px-3 py-2 text-sm font-semibold ${activeAudience === audience ? "border-blue-900 bg-blue-900 text-white" : "border-slate-300 bg-white text-slate-700"}`}>{audience === "Family" ? "Family" : audience}</button>)}</div></fieldset>
          </div>
        </section>

        {urgentGuides.length > 0 && <section data-testid="extended-veterans-urgent-guides" className="mt-10 border-t-4 border-red-700 bg-red-50 px-5 py-8 md:px-7" aria-labelledby="extended-urgent-guides-heading"><div className="mb-5 flex items-start gap-3"><AlertTriangle className="mt-1 h-6 w-6 shrink-0 text-red-800" aria-hidden="true" /><div><p className="text-sm font-bold uppercase tracking-widest text-red-900">Urgent or safety-aware pathways</p><h2 id="extended-urgent-guides-heading" className="mt-1 text-3xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Find the fastest appropriate support route</h2><p className="mt-2 max-w-3xl leading-relaxed text-slate-700">These guides are visually separate from ordinary planning. Immediate danger is an emergency: call 911. The Veterans Crisis Line is available at 988 then press 1, by text at 838255, or online.</p></div></div><div className="grid gap-4 md:grid-cols-2">{urgentGuides.map((guide) => <GuideCard key={guide.slug} guide={guide} />)}</div></section>}

        <div className="mt-10 space-y-12">
          {ordinaryPathways.map((pathway, groupIndex) => {
            const guides = ordinaryGuides.filter((guide) => guide.pathway === pathway.id);
            if (!guides.length) return null;
            return <section key={pathway.id} data-testid={`extended-veterans-pathway-${pathway.id}`} aria-labelledby={`${pathway.id}-heading`}><div className="mb-5 border-l-4 border-blue-800 pl-4"><p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Path {String(groupIndex + 1).padStart(2, "0")}</p><h2 id={`${pathway.id}-heading`} className="mt-1 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>{pathway.label}</h2><p className="mt-2 max-w-3xl leading-relaxed text-slate-600">{pathway.description}</p></div><div className="grid gap-4 md:grid-cols-2">{guides.map((guide) => <GuideCard key={guide.slug} guide={guide} />)}</div></section>;
          })}
          {ordinaryGuides.filter((guide) => guide.pathway === "safety").length > 0 && <section className="border-t-4 border-red-700 bg-red-50 px-5 py-8 md:px-7" aria-labelledby="safety-heading"><div className="mb-5"><p className="text-sm font-bold uppercase tracking-widest text-red-900">Safety pathway</p><h2 id="safety-heading" className="mt-1 text-3xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Abuse and rebuilding safety</h2><p className="mt-2 max-w-3xl leading-relaxed text-slate-700">This survivor-first route is separate from ordinary relationship guidance. It does not require a visitor to make a reporting or relationship decision to access support.</p></div><div className="grid gap-4 md:grid-cols-2">{ordinaryGuides.filter((guide) => guide.pathway === "safety").map((guide) => <GuideCard key={guide.slug} guide={guide} />)}</div></section>}
          {!visibleGuides.length && <section className="border-y border-slate-200 py-10 text-center"><h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>No guides match these filters</h2><p className="mt-2 text-slate-600">Try a different search phrase, situation, or perspective.</p></section>}
        </div>

        <section className="mt-12 grid gap-4 border-y border-slate-200 py-8 md:grid-cols-2"><div><p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Related Ability Village pathways</p><h2 className="mt-1 text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Use another hub when the question goes beyond Veterans navigation</h2><p className="mt-2 text-slate-600">The Veterans Resource Hub remains the starting point for Veteran-specific support. These related pages offer broader planning resources without implying program eligibility.</p></div><div className="grid content-start gap-2 sm:grid-cols-2">{[{ label: "Housing Resource Hub", href: "/housing" }, { label: "Funding & Grants Resource Hub", href: "/funding" }, { label: "Caregivers Resource Hub", href: "/caregivers" }, { label: "Advocates & Legal Resource Hub", href: "/advocates" }].map((item) => <Link key={item.href} href={item.href} className="inline-flex items-center justify-between border border-slate-300 px-4 py-3 text-sm font-bold text-blue-900"><span>{item.label}</span><ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>)}</div></section>
        <section className="mt-12 border-y border-slate-200 py-8"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-center"><div><p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Return to the full path</p><h2 className="mt-1 text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Go back to the Veterans Resource Hub for transition, benefits, state help, civilian work, family reintegration, and urgent support.</h2></div><Link href="/veterans" className="inline-flex shrink-0 items-center justify-center gap-2 bg-blue-900 px-5 py-3 text-sm font-bold text-white"><Shield className="h-4 w-4" aria-hidden="true" />Veterans Resource Hub <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></div></section>
      </div>
    </main>
    <Footer />
  </>;
}

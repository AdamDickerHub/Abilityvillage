import { useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Download, ExternalLink, FileText, Search, Shield } from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SEO from "@/components/SEO";
import { CIVILIAN_GUIDE_PATHWAYS, VETERANS_CIVILIAN_GUIDES, type CivilianGuidePathway } from "@/data/veteransCivilianGuides";

export default function VeteransCivilianTransitionLibrary() {
  const [query, setQuery] = useState("");
  const [activePathway, setActivePathway] = useState<CivilianGuidePathway | "all">("all");
  const normalizedQuery = query.trim().toLowerCase();
  const visibleGuides = useMemo(() => VETERANS_CIVILIAN_GUIDES.filter((guide) => {
    const matchesPathway = activePathway === "all" || guide.pathway === activePathway;
    const matchesQuery = !normalizedQuery || `${guide.title} ${guide.description}`.toLowerCase().includes(normalizedQuery);
    return matchesPathway && matchesQuery;
  }), [activePathway, normalizedQuery]);

  return <>
    <SEO title="Veterans Resource Hub | Civilian Transition and Employment Guides" description="Practical Veterans civilian-transition guides for purpose, identity, skills, networking, work, training, and entrepreneurship." url="/veterans/civilian-transition" breadcrumbs={[{ name: "Veterans Resource Hub", url: "https://abilityvillage.com/veterans" }, { name: "Civilian transition guides", url: "https://abilityvillage.com/veterans/civilian-transition" }]} />
    <Header />
    <main className="min-h-screen pt-[88px]">
      <section className="py-12 md:py-16" style={{ background: "linear-gradient(135deg, oklch(0.20 0.10 260), oklch(0.37 0.11 260))" }}>
        <div className="container max-w-5xl">
          <nav className="mb-5 flex items-center gap-2 text-sm text-white/75" aria-label="Breadcrumb"><Link href="/" className="hover:text-white">Home</Link><span>/</span><Link href="/veterans" className="hover:text-white">Veterans Resource Hub</Link><span>/</span><span className="text-white">Civilian transition</span></nav>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-100">Veterans Resource Hub · Civilian transition</p>
          <h1 className="max-w-4xl text-4xl font-bold text-white md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>Build your next civilian chapter, one practical step at a time</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/85">Use these supplied guides to explore what fits, translate your experience, build connections, choose work and training paths, and find the next useful step. They are general information, not employment, legal, health, or benefits advice.</p>
        </div>
      </section>

      <div className="container max-w-5xl py-10 md:py-14">
        <section className="border-y border-slate-200 py-7" aria-labelledby="find-guide-heading">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Find your next guide</p>
          <h2 id="find-guide-heading" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Choose a situation, then open the original guide</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-[1fr_auto]">
            <label className="relative block"><span className="sr-only">Search civilian transition guides</span><Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search purpose, résumé, training, work, accommodations…" className="h-12 w-full rounded-xl border border-slate-300 bg-white pl-12 pr-4 text-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-blue-800" /></label>
            <span aria-live="polite" className="flex items-center text-sm font-semibold text-slate-600">{visibleGuides.length} guides shown</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Filter guides by pathway">
            <button type="button" onClick={() => setActivePathway("all")} className={`rounded-full border px-3 py-2 text-sm font-semibold ${activePathway === "all" ? "border-blue-900 bg-blue-900 text-white" : "border-slate-300 bg-white text-slate-700"}`}>All guides</button>
            {CIVILIAN_GUIDE_PATHWAYS.map((pathway) => <button key={pathway.id} type="button" onClick={() => setActivePathway(pathway.id)} className={`rounded-full border px-3 py-2 text-sm font-semibold ${activePathway === pathway.id ? "border-blue-900 bg-blue-900 text-white" : "border-slate-300 bg-white text-slate-700"}`}>{pathway.label}</button>)}
          </div>
        </section>

        <div className="mt-10 space-y-12">
          {CIVILIAN_GUIDE_PATHWAYS.map((pathway, groupIndex) => {
            const guides = visibleGuides.filter((guide) => guide.pathway === pathway.id);
            if (!guides.length) return null;
            return <section key={pathway.id} aria-labelledby={`${pathway.id}-heading`}>
              <div className="mb-5 border-l-4 border-blue-800 pl-4"><p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Path {String(groupIndex + 1).padStart(2, "0")}</p><h2 id={`${pathway.id}-heading`} className="mt-1 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>{pathway.label}</h2><p className="mt-2 max-w-3xl leading-relaxed text-slate-600">{pathway.description}</p></div>
              <div className="grid gap-4 md:grid-cols-2">
                {guides.map((guide) => <article id={guide.slug} key={guide.slug} className="flex flex-col border border-slate-200 bg-white p-5">
                  <div className="flex items-start gap-3"><FileText className="mt-0.5 h-5 w-5 shrink-0 text-blue-800" /><div><h3 className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>{guide.title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{guide.description}</p></div></div>
                  <div className="mt-5 flex flex-wrap gap-2">{guide.sourceLinks.map((source) => <a key={source.href} href={source.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-900 underline underline-offset-4"><ExternalLink className="h-3.5 w-3.5" />{source.label}</a>)}</div>
                  <div className="mt-5 grid gap-2 sm:grid-cols-2"><Link href={`/veterans/civilian-transition/${guide.slug}`} className="inline-flex items-center justify-center gap-2 bg-blue-900 px-4 py-3 text-sm font-bold text-white"><FileText className="h-4 w-4" />Read guide online</Link><a href={guide.downloadUrl} download className="inline-flex items-center justify-center gap-2 border border-blue-900 px-4 py-3 text-sm font-bold text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800"><Download className="h-4 w-4" />Download original</a></div>
                </article>)}
              </div>
            </section>;
          })}
        </div>

        <section className="mt-12 border-y border-slate-200 py-8"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-center"><div><p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Need help with another transition task?</p><h2 className="mt-1 text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Return to the Veterans Resource Hub for benefits, care, state and local resources, and urgent support.</h2></div><Link href="/veterans" className="inline-flex shrink-0 items-center justify-center gap-2 bg-blue-900 px-5 py-3 text-sm font-bold text-white"><Shield className="h-4 w-4" />Veterans Resource Hub <ArrowRight className="h-4 w-4" /></Link></div></section>
      </div>
    </main>
    <Footer />
  </>;
}

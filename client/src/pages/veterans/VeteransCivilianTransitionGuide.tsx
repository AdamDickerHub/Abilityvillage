import { Link } from "wouter";
import { ArrowLeft, Download, ExternalLink, FileText, Shield } from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SEO from "@/components/SEO";
import { MissingPublicPage } from "@/components/PublicPageStatus";
import { CIVILIAN_GUIDE_PATHWAYS, VETERANS_CIVILIAN_GUIDES } from "@/data/veteransCivilianGuides";

const pathwayPrompts = {
  fit: ["Name the part of civilian life you want to understand better.", "Write down strengths, limits, responsibilities, and values that matter to you now.", "Choose one documented resource or trusted conversation for your next step."],
  translate: ["Identify one military experience you want to explain to a civilian audience.", "Use plain language to describe the result, responsibility, or strength involved.", "Choose one small connection, résumé, profile, or follow-up action to practice next."],
  work: ["Notice the practical question you want to solve at work, in an interview, or in a job decision.", "Write down what information, support, or time would help you decide your next step.", "Use the listed resource or a qualified local professional to verify information that applies to you."],
  training: ["Identify the kind of work, learning, or business question you want to explore.", "Compare official program information, requirements, and timing before making a commitment.", "Choose one application, counselor conversation, or research action you can complete next."],
} as const;

export default function VeteransCivilianTransitionGuide({ slug }: { slug: string }) {
  const guide = VETERANS_CIVILIAN_GUIDES.find((item) => item.slug === slug);
  if (!guide) return <MissingPublicPage title="Civilian transition guide not found" description="There is no civilian transition guide at this address. Browse the available Veterans guides for source-linked planning resources and complete downloads." backHref="/veterans/civilian-transition" backLabel="All civilian transition guides" />;
  const pathway = CIVILIAN_GUIDE_PATHWAYS.find((item) => item.id === guide.pathway);
  const prompts = pathwayPrompts[guide.pathway];

  return <>
    <SEO title={`${guide.title} | Ability Village Veterans Resource Hub`} description={guide.description} url={`/veterans/civilian-transition/${guide.slug}`} breadcrumbs={[{ name: "Veterans Resource Hub", url: "https://abilityvillage.com/veterans" }, { name: "Civilian transition", url: "https://abilityvillage.com/veterans/civilian-transition" }, { name: guide.title, url: `https://abilityvillage.com/veterans/civilian-transition/${guide.slug}` }]} />
    <Header />
    <main className="min-h-screen pt-[88px]">
      <section className="py-12 md:py-16" style={{ background: "linear-gradient(135deg, oklch(0.20 0.10 260), oklch(0.37 0.11 260))" }}>
        <div className="container max-w-4xl">
          <nav className="mb-5 flex flex-wrap items-center gap-2 text-sm text-white/75" aria-label="Breadcrumb"><Link href="/" className="hover:text-white">Home</Link><span>/</span><Link href="/veterans" className="hover:text-white">Veterans Resource Hub</Link><span>/</span><Link href="/veterans/civilian-transition" className="hover:text-white">Civilian transition</Link></nav>
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-100">{pathway?.label ?? "Civilian transition"}</p>
          <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>{guide.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/85">{guide.description}</p>
        </div>
      </section>

      <div className="container max-w-4xl py-10 md:py-14">
        <section className="border-y border-slate-200 py-7" aria-labelledby="guide-use-heading">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-800">A practical way to use this guide</p>
          <h2 id="guide-use-heading" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Use it to organize your next conversation and next step</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">{prompts.map((prompt, index) => <li key={prompt} className="border border-slate-200 bg-white p-5"><span className="text-sm font-bold text-blue-800">0{index + 1}</span><p className="mt-3 leading-relaxed text-slate-700">{prompt}</p></li>)}</ol>
        </section>

        <section className="mt-10 border border-blue-100 bg-blue-50 p-6 md:p-8"><div className="flex items-start gap-3"><FileText className="mt-0.5 h-5 w-5 shrink-0 text-blue-900" /><div><p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Original supplied guide</p><h2 className="mt-1 text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Read or save the complete guide</h2><p className="mt-3 max-w-2xl leading-relaxed text-slate-700">This online page provides a quick starting point. The supplied complete guide includes its full reflection prompts and resource context.</p><a href={guide.downloadUrl} download className="mt-5 inline-flex items-center gap-2 bg-blue-900 px-5 py-3 text-sm font-bold text-white"><Download className="h-4 w-4" />Download the original guide</a></div></div></section>

        <section className="mt-10" aria-labelledby="source-heading"><p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Source-linked next steps</p><h2 id="source-heading" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Verify details with the organization that administers the program</h2><p className="mt-3 max-w-3xl leading-relaxed text-slate-600">These resources support general learning and planning. They do not determine individual job fit, program eligibility, workplace rights, health needs, or benefit outcomes.</p><div className="mt-5 grid gap-3 sm:grid-cols-2">{guide.sourceLinks.map((source) => <a key={source.href} href={source.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between border border-slate-200 bg-white p-4 font-semibold text-blue-900 underline underline-offset-4"><span>{source.label}</span><ExternalLink className="h-4 w-4" /></a>)}</div></section>

        <div className="mt-12 flex flex-wrap gap-3"><Link href="/veterans/civilian-transition" className="inline-flex items-center gap-2 border border-blue-900 px-5 py-3 text-sm font-bold text-blue-900"><ArrowLeft className="h-4 w-4" />All civilian transition guides</Link><Link href="/veterans" className="inline-flex items-center gap-2 bg-blue-900 px-5 py-3 text-sm font-bold text-white"><Shield className="h-4 w-4" />Veterans Resource Hub</Link></div>
      </div>
    </main>
    <Footer />
  </>;
}

import { Link } from "wouter";
import { AlertTriangle, ArrowLeft, Download, ExternalLink, FileText, Shield } from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SEO from "@/components/SEO";
import { MissingPublicPage } from "@/components/PublicPageStatus";
import { FAMILY_REINTEGRATION_PATHWAYS, VETERANS_FAMILY_REINTEGRATION_GUIDES, type FamilyReintegrationPathway } from "@/data/veteransFamilyReintegrationGuides";

const pathwayPrompts: Record<FamilyReintegrationPathway, readonly string[]> = {
  reconnect: [
    "Name the part of coming home or family reconnection that feels most important right now.",
    "Use the guide’s reflection prompts to prepare a calm, specific conversation rather than trying to solve everything at once.",
    "Choose one small next step, supportive conversation, or documented resource to return to when you are ready.",
  ],
  household: [
    "Identify one change in roles, routines, care, or shared responsibilities that needs a clearer conversation.",
    "Use the guide to put observations and questions into plain language without assigning a diagnosis or outcome.",
    "Decide what support, information, or qualified conversation could help with the next practical step.",
  ],
  coping: [
    "Write down the specific change, concern, or connection question you want to understand better.",
    "Use the guide to organize observations and questions without self-diagnosing or diagnosing someone else.",
    "Choose an appropriate source-linked support route or qualified health-care conversation for details that apply to you.",
  ],
  safety: [
    "If there is immediate danger, call 911 before continuing with this guide.",
    "Use the guide to identify the support question you need answered now; you do not have to resolve the whole situation at once.",
    "Connect with the Veterans Crisis Line or the relevant document-supported organization for immediate, individualized support.",
  ],
};

function ImmediateHelpPanel() {
  return <section id="immediate-help" data-testid="family-guide-immediate-help" className="border-b border-red-300 bg-red-50 py-5 scroll-mt-24" aria-labelledby="family-guide-immediate-help-heading">
    <div className="container max-w-4xl"><div className="flex gap-3"><AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-red-800" aria-hidden="true" /><div><p className="text-sm font-bold uppercase tracking-widest text-red-900">Immediate help</p><h2 id="family-guide-immediate-help-heading" className="mt-1 text-2xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>If someone is in immediate danger, call 911.</h2><p className="mt-2 max-w-3xl leading-relaxed text-slate-800">For urgent support related to a Veteran or someone who supports them, contact the Veterans Crisis Line: dial <strong>988, then press 1</strong>; text <strong>838255</strong>; or use online chat. It is free and confidential, 24/7.</p><a href="https://www.veteranscrisisline.net/" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 bg-red-800 px-4 py-3 text-sm font-bold text-white"><ExternalLink className="h-4 w-4" aria-hidden="true" />Open Veterans Crisis Line</a></div></div></div>
  </section>;
}

export default function VeteransFamilyReintegrationGuide({ slug }: { slug: string }) {
  const guide = VETERANS_FAMILY_REINTEGRATION_GUIDES.find((item) => item.slug === slug);
  if (!guide) return <MissingPublicPage title="Family and reintegration guide not found" description="There is no family and reintegration guide at this address. Browse the available Veterans guides for safety-aware reflection prompts, official resources, and complete downloads." backHref="/veterans/family-reintegration" backLabel="All family and reintegration guides" />;
  const pathway = FAMILY_REINTEGRATION_PATHWAYS.find((item) => item.id === guide.pathway);
  const prompts = pathwayPrompts[guide.pathway];

  return <>
    <SEO title={`${guide.title} for ${guide.audience} | Ability Village Veterans Resource Hub`} description={guide.description} url={`/veterans/family-reintegration/${guide.slug}`} breadcrumbs={[{ name: "Veterans Resource Hub", url: "https://abilityvillage.com/veterans" }, { name: "Family and reintegration", url: "https://abilityvillage.com/veterans/family-reintegration" }, { name: guide.title, url: `https://abilityvillage.com/veterans/family-reintegration/${guide.slug}` }]} />
    <Header />
    <main className="min-h-screen pt-[88px]">
      {guide.hasImmediateHelp && <ImmediateHelpPanel />}
      <section className="border-b border-blue-950 py-12 md:py-16" style={{ background: "linear-gradient(135deg, oklch(0.20 0.10 260), oklch(0.37 0.11 260))" }}>
        <div className="container max-w-4xl">
          <nav className="mb-5 flex flex-wrap items-center gap-2 text-sm text-white/75" aria-label="Breadcrumb"><Link href="/" className="hover:text-white">Home</Link><span>/</span><Link href="/veterans" className="hover:text-white">Veterans Resource Hub</Link><span>/</span><Link href="/veterans/family-reintegration" className="hover:text-white">Family and reintegration</Link></nav>
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-100">For {guide.audience} · {pathway?.label ?? "Family and reintegration"}</p>
          <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>{guide.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/85">{guide.description}</p>
        </div>
      </section>

      <div className="container max-w-4xl py-10 md:py-14">
        <section className="border-y border-slate-200 py-7" aria-labelledby="guide-use-heading">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-800">A practical way to use this guide</p>
          <h2 id="guide-use-heading" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Use it to organize one next conversation and next step</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">{prompts.map((prompt, index) => <li key={prompt} className="border border-slate-200 bg-white p-5"><span className="text-sm font-bold text-blue-800">0{index + 1}</span><p className="mt-3 leading-relaxed text-slate-700">{prompt}</p></li>)}</ol>
        </section>

        <section className="mt-10 border border-blue-100 bg-blue-50 p-6 md:p-8"><div className="flex items-start gap-3"><FileText className="mt-0.5 h-5 w-5 shrink-0 text-blue-900" aria-hidden="true" /><div><p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Original supplied guide</p><h2 className="mt-1 text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Read or save the complete guide</h2><p className="mt-3 max-w-2xl leading-relaxed text-slate-700">This online page provides a short, safety-aware starting point. The supplied complete guide includes its full reflection prompts and resource context.</p><a href={guide.downloadUrl} download className="mt-5 inline-flex items-center gap-2 bg-blue-900 px-5 py-3 text-sm font-bold text-white"><Download className="h-4 w-4" aria-hidden="true" />Download the original guide</a></div></div></section>

        <section className="mt-10" aria-labelledby="source-heading"><p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Document-supported resources</p><h2 id="source-heading" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>{guide.sourceLinks.length ? "Open the official resources named in this guide" : "Use the original guide to continue"}</h2>{guide.sourceLinks.length ? <><p className="mt-3 max-w-3xl leading-relaxed text-slate-600">These external links are the public resources included in or verified for the supplied guide. They provide general support information and cannot determine individual health, relationship, legal, financial, or benefits outcomes.</p><div className="mt-5 grid gap-3 sm:grid-cols-2">{guide.sourceLinks.map((source) => <a key={source.href} href={source.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between border border-slate-200 bg-white p-4 font-semibold text-blue-900 underline underline-offset-4"><span>{source.label}</span><ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" /></a>)}</div></> : <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">The supplied guide for this topic does not include an external organization link. Use its complete reflection prompts, return to the family-reintegration library, or visit the Veterans Resource Hub for other source-linked Veterans resources.</p>}</section>

        <div className="mt-12 flex flex-wrap gap-3"><Link href="/veterans/family-reintegration" className="inline-flex items-center gap-2 border border-blue-900 px-5 py-3 text-sm font-bold text-blue-900"><ArrowLeft className="h-4 w-4" aria-hidden="true" />All family and reintegration guides</Link><Link href="/veterans" className="inline-flex items-center gap-2 bg-blue-900 px-5 py-3 text-sm font-bold text-white"><Shield className="h-4 w-4" aria-hidden="true" />Veterans Resource Hub</Link></div>
      </div>
    </main>
    <Footer />
  </>;
}

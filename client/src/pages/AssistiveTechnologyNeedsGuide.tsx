import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { Accessibility, ArrowRight, CheckSquare, ChevronRight, Ear, Eye, GraduationCap, Home, Mic, Printer, RotateCcw, Save, ShieldCheck, Smartphone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useLocalDraft } from "@/hooks/useLocalDraft";

type NeedKey = "communication" | "information" | "mobility" | "learning" | "dailyLiving";
type GuideDraft = { needs: NeedKey[]; context: string; notes: string };

const NEEDS: Record<NeedKey, { title: string; prompt: string; icon: typeof Mic; links: { label: string; href: string }[]; questions: string[] }> = {
  communication: {
    title: "Communicating with other people",
    prompt: "Explore AAC, communication supports, and questions to bring to a qualified team.",
    icon: Mic,
    links: [{ label: "AAC and communication devices", href: "/technology/aac" }, { label: "AAC Research article", href: "/blog/what-aac-evidence-says-about-communication-and-access" }],
    questions: ["What communication situations feel hardest right now?", "What tools or strategies already help?", "Who should be part of a trial or evaluation conversation?"],
  },
  information: {
    title: "Seeing, hearing, or accessing information",
    prompt: "Explore vision, hearing, captioning, alerts, and accessible information pathways.",
    icon: Eye,
    links: [{ label: "Vision technology", href: "/technology/vision" }, { label: "Hearing technology", href: "/technology/hearing" }],
    questions: ["Which information is difficult to see, hear, read, or follow?", "Where does the barrier happen most often?", "Would captions, magnification, alerts, or a specialist conversation help explore options?"],
  },
  mobility: {
    title: "Moving, positioning, or managing daily tasks",
    prompt: "Explore mobility, access, environmental, and daily-living supports without choosing a device for you.",
    icon: Accessibility,
    links: [{ label: "Mobility and daily-living technology", href: "/technology/mobility" }, { label: "Housing modifications", href: "/housing/modifications" }],
    questions: ["Which task takes extra effort or support?", "What settings matter most: home, school, work, or community?", "What safety, fit, training, or funding questions should a qualified professional help answer?"],
  },
  learning: {
    title: "Learning, organizing, or participating at school or work",
    prompt: "Explore school AT, apps, access planning, and preparation for a team conversation.",
    icon: GraduationCap,
    links: [{ label: "Assistive technology in schools", href: "/technology/schools" }, { label: "IEP, 504, and transition template", href: "/tools/education-planning-template" }],
    questions: ["What school or work task would you like to make more accessible?", "What has already been tried?", "Would an evaluation, trial, accommodation, or training conversation be a useful next step?"],
  },
  dailyLiving: {
    title: "Managing home routines or daily living",
    prompt: "Explore apps, smart-home supports, routines, and funding conversations for everyday tasks.",
    icon: Home,
    links: [{ label: "Apps and software", href: "/technology/apps" }, { label: "Funding assistive technology", href: "/technology/funding" }],
    questions: ["Which routine would you most like to make easier?", "What support is already available?", "What questions about affordability, training, or device trials should you bring forward?"],
  },
};

const INITIAL_DRAFT: GuideDraft = { needs: [], context: "", notes: "" };

export default function AssistiveTechnologyNeedsGuide() {
  const { value: draft, setValue, clear, lastSavedAt } = useLocalDraft<GuideDraft>({
    key: "av-assistive-technology-needs-guide:v1",
    initialValue: INITIAL_DRAFT,
    isValid: (value): value is GuideDraft => Boolean(value && typeof value === "object" && Array.isArray((value as GuideDraft).needs)),
  });
  const [form, setForm] = useState<GuideDraft>(() => draft ?? INITIAL_DRAFT);
  const selectedNeeds = useMemo(() => form.needs.map((need) => NEEDS[need]), [form.needs]);
  const savedLabel = lastSavedAt ? `Saved locally ${new Date(lastSavedAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}` : "Saved only on this device";

  useEffect(() => { setValue(form); }, [form, setValue]);
  const toggleNeed = (need: NeedKey) => setForm((current) => ({ ...current, needs: current.needs.includes(need) ? current.needs.filter((item) => item !== need) : [...current.needs, need].slice(0, 3) }));
  const reset = () => { clear(); setForm(INITIAL_DRAFT); };

  return <div className="min-h-screen bg-slate-50 text-slate-900">
    <SEO title="Assistive Technology Functional Needs Guide" description="A private, print-ready guide for organizing functional goals and questions before exploring assistive technology options." url="https://abilityvillage.com/tools/assistive-technology-needs-guide" />
    <Header />
    <main className="pt-[88px]">
      <section className="print:hidden bg-[oklch(0.48_0.12_192)] py-12 text-white">
        <div className="container max-w-5xl">
          <nav className="mb-5 flex items-center gap-1.5 text-sm text-cyan-100"><Link href="/" className="hover:text-white">Home</Link><ChevronRight className="h-3.5 w-3.5" /><Link href="/technology" className="hover:text-white">Assistive Technology</Link><ChevronRight className="h-3.5 w-3.5" /><span>Functional needs guide</span></nav>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-100">Private planning tool</p>
          <h1 className="mt-2 font-serif text-4xl font-bold md:text-5xl">Start with the task you want to make easier</h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-cyan-50">Choose up to three functional goals to organize existing guides and questions for a qualified team. This guide does not select, prescribe, or guarantee funding for a device.</p>
        </div>
      </section>

      <section className="container max-w-5xl py-8 md:py-12">
        <div className="print:hidden mb-6 flex items-start gap-3 rounded-2xl border border-teal-100 bg-teal-50 p-4 text-sm text-teal-950"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" /><div><strong>Private by design.</strong> Your selections and notes stay only in this browser. Avoid names, account numbers, addresses, or other highly sensitive information.</div></div>
        <div className="print:hidden mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm"><span className="inline-flex items-center gap-2 text-sm text-slate-600"><Save className="h-4 w-4 text-teal-700" />{savedLabel}</span><div className="flex flex-wrap gap-2"><button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-3 py-2 text-sm font-bold text-white hover:bg-teal-800"><Printer className="h-4 w-4" /> Print guide</button><button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50"><RotateCcw className="h-4 w-4" /> Clear local draft</button></div></div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-8">
          <fieldset><legend className="text-base font-bold text-slate-900">What would you like to make easier?</legend><p className="mt-1 text-sm text-slate-600">Choose up to three areas. You can change these choices at any time.</p><div className="mt-5 grid gap-3 sm:grid-cols-2">{(Object.keys(NEEDS) as NeedKey[]).map((key) => { const need = NEEDS[key]; const Icon = need.icon; const selected = form.needs.includes(key); return <button type="button" key={key} onClick={() => toggleNeed(key)} aria-pressed={selected} className={`rounded-xl border p-4 text-left transition ${selected ? "border-teal-600 bg-teal-50 ring-2 ring-teal-100" : "border-slate-200 bg-white hover:border-teal-300 hover:bg-teal-50/40"}`}><Icon className="h-5 w-5 text-teal-700" /><h2 className="mt-2 font-bold text-slate-900">{need.title}</h2><p className="mt-1 text-sm leading-relaxed text-slate-600">{need.prompt}</p></button>; })}</div></fieldset>
          <label className="mt-7 block text-sm font-bold text-slate-800">Where does this matter most right now?<span className="mt-1 block text-xs font-normal text-slate-500">For example: home, school, work, community, or more than one setting.</span><textarea value={form.context} onChange={(event) => setForm((current) => ({ ...current, context: event.target.value }))} rows={3} className="mt-2 w-full resize-y rounded-xl border border-slate-300 px-3 py-2 font-normal leading-relaxed focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100" /></label>
          <label className="mt-5 block text-sm font-bold text-slate-800">Notes or examples to remember<span className="mt-1 block text-xs font-normal text-slate-500">What is already working, what feels difficult, or what you would like to ask.</span><textarea value={form.notes} onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))} rows={5} className="mt-2 w-full resize-y rounded-xl border border-slate-300 px-3 py-2 font-normal leading-relaxed focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100" /></label>
        </div>

        {selectedNeeds.length > 0 && <section className="mt-8 rounded-2xl border border-cyan-100 bg-cyan-50 p-5 md:p-7"><h2 className="font-serif text-2xl font-bold text-slate-900">Your next conversation starters</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">These are exploration paths and questions—not a recommendation to purchase a specific item.</p><div className="mt-5 space-y-5">{selectedNeeds.map((need) => <article key={need.title} className="rounded-xl border border-cyan-100 bg-white p-5"><h3 className="font-bold text-slate-900">{need.title}</h3><div className="mt-3 grid gap-4 md:grid-cols-[1fr_1fr]"><div><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Questions to bring forward</p><ul className="mt-2 space-y-2 text-sm text-slate-700">{need.questions.map((question) => <li key={question} className="flex gap-2"><CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />{question}</li>)}</ul></div><div><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Explore existing Ability Village guides</p><div className="mt-2 space-y-2">{need.links.map((link) => <Link key={link.href} href={link.href} className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-50">{link.label}<ArrowRight className="h-4 w-4" /></Link>)}</div></div></div></article>)}</div></section>}
        <p className="mt-6 text-xs leading-relaxed text-slate-500">This guide is informational and is not medical, educational, financial, or legal advice. A qualified professional can help assess needs, fit, safety, training, trials, and funding questions.</p>
      </section>
    </main>
    <Footer />
    <style>{`@media print { header, footer, .print\\:hidden { display: none !important; } main { padding-top: 0 !important; } textarea { border: 1px solid #94a3b8 !important; min-height: 96px !important; } }`}</style>
  </div>;
}

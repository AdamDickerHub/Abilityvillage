import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { ChevronRight, Home, Printer, RotateCcw, Save, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useLocalDraft } from "@/hooks/useLocalDraft";

type HousingOption = { name: string; setting: string; support: string; access: string; cost: string; questions: string; nextStep: string };
type HousingDraft = { options: HousingOption[]; priorities: string; notes: string };

const blankOption = (): HousingOption => ({ name: "", setting: "", support: "", access: "", cost: "", questions: "", nextStep: "" });
const INITIAL_DRAFT: HousingDraft = { options: [blankOption(), blankOption()], priorities: "", notes: "" };

const FIELDS: Array<{ key: keyof Omit<HousingOption, "name">; label: string; hint: string }> = [
  { key: "setting", label: "Setting and daily routine", hint: "What would day-to-day life look like?" },
  { key: "support", label: "Support and independence", hint: "What help is offered and when?" },
  { key: "access", label: "Access and fit", hint: "Accessibility, location, transport, community, or sensory needs." },
  { key: "cost", label: "Cost and funding questions", hint: "Questions to take to a program or benefits counselor." },
  { key: "questions", label: "Questions to ask", hint: "Availability, visit process, staff, rules, or services." },
  { key: "nextStep", label: "Next step to take", hint: "One practical follow-up task or contact." },
];

export default function HousingComparisonPlanner() {
  const { value: draft, setValue: setDraft, clear: clearDraft, lastSavedAt } = useLocalDraft<HousingDraft>({
    key: "av-housing-comparison-planner:v1",
    initialValue: INITIAL_DRAFT,
    isValid: (value): value is HousingDraft => Boolean(value && typeof value === "object" && Array.isArray((value as HousingDraft).options)),
  });
  const [form, setForm] = useState<HousingDraft>(() => draft ?? INITIAL_DRAFT);
  const savedLabel = useMemo(() => lastSavedAt ? `Saved locally ${new Date(lastSavedAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}` : "Saved only on this device", [lastSavedAt]);

  useEffect(() => { setDraft(form); }, [form, setDraft]);
  const updateOption = (index: number, key: keyof HousingOption, value: string) => setForm((current) => ({ ...current, options: current.options.map((option, optionIndex) => optionIndex === index ? { ...option, [key]: value } : option) }));
  const addOption = () => setForm((current) => current.options.length >= 3 ? current : { ...current, options: [...current.options, blankOption()] });
  const removeOption = (index: number) => setForm((current) => current.options.length <= 2 ? current : { ...current, options: current.options.filter((_, optionIndex) => optionIndex !== index) });
  const reset = () => { clearDraft(); setForm(INITIAL_DRAFT); };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <SEO title="Housing Comparison Planner" description="A private, print-ready worksheet for comparing housing options and preparing questions for providers and support teams." url="https://abilityvillage.com/tools/housing-comparison-planner" />
      <Header />
      <main className="pt-[88px]">
        <section className="print:hidden bg-[oklch(0.42_0.1_145)] py-12 text-white"><div className="container max-w-6xl"><nav className="mb-5 flex items-center gap-1.5 text-sm text-green-100"><Link href="/" className="hover:text-white">Home</Link><ChevronRight className="h-3.5 w-3.5" /><Link href="/housing" className="hover:text-white">Housing</Link><ChevronRight className="h-3.5 w-3.5" /><span>Comparison planner</span></nav><p className="text-xs font-bold uppercase tracking-[0.18em] text-green-100">Private planning tool</p><h1 className="mt-2 font-serif text-4xl font-bold md:text-5xl">Compare housing options with your own questions</h1><p className="mt-4 max-w-3xl text-base leading-relaxed text-green-50">Use this worksheet to organize options and questions before conversations with providers, family, or support teams. It does not predict availability, eligibility, cost, placement, or legal outcomes.</p></div></section>
        <section className="container max-w-6xl py-8 md:py-12">
          <div className="print:hidden mb-6 flex items-start gap-3 rounded-2xl border border-green-100 bg-green-50 p-4 text-sm text-green-950"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-green-700" /><div><strong>Private by design.</strong> The comparison remains only in this browser. Do not enter an address, full name, date of birth, benefits ID, or other highly sensitive information.</div></div>
          <div className="print:hidden mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm"><span className="inline-flex items-center gap-2 text-sm text-slate-600"><Save className="h-4 w-4 text-green-700" />{savedLabel}</span><div className="flex flex-wrap gap-2"><button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-lg bg-green-700 px-3 py-2 text-sm font-bold text-white hover:bg-green-800"><Printer className="h-4 w-4" /> Print comparison</button><button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50"><RotateCcw className="h-4 w-4" /> Clear local draft</button></div></div>
          <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><label className="block text-sm font-bold text-slate-800">Your priorities for comparing options<span className="mt-1 block text-xs font-normal text-slate-500">For example: location, routine, accessibility, family proximity, support, or affordability questions.</span><textarea value={form.priorities} onChange={(event) => setForm((current) => ({ ...current, priorities: event.target.value }))} rows={3} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2 font-normal focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-100" /></label></div>
          <div className={`grid gap-5 ${form.options.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>{form.options.map((option, index) => <article key={index} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="mb-4 flex items-center justify-between gap-3"><h2 className="inline-flex items-center gap-2 font-serif text-xl font-bold text-slate-900"><Home className="h-5 w-5 text-green-700" /> Option {index + 1}</h2>{form.options.length > 2 && <button type="button" onClick={() => removeOption(index)} className="print:hidden text-xs font-bold text-slate-500 hover:text-red-700">Remove</button>}</div><label className="block text-sm font-bold text-slate-800">General option name <input value={option.name} onChange={(event) => updateOption(index, "name", event.target.value)} placeholder="Example: supported apartment option" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal" /></label><div className="mt-4 space-y-4">{FIELDS.map(({ key, label, hint }) => <label key={key} className="block text-sm font-bold text-slate-800">{label}<span className="mt-1 block text-xs font-normal text-slate-500">{hint}</span><textarea value={option[key]} onChange={(event) => updateOption(index, key, event.target.value)} rows={3} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal leading-relaxed focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-100" /></label>)}</div></article>)}</div>
          {form.options.length < 3 && <button type="button" onClick={addOption} className="print:hidden mt-5 rounded-xl border border-green-300 bg-white px-4 py-2 text-sm font-bold text-green-800 hover:bg-green-50">Add a third option</button>}
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><label className="block text-sm font-bold text-slate-800">Comparison notes and follow-up<span className="mt-1 block text-xs font-normal text-slate-500">Record questions for a provider, housing counselor, disability agency, or trusted support person.</span><textarea value={form.notes} onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))} rows={5} className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2 font-normal focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-100" /></label></div>
          <p className="mt-6 text-xs leading-relaxed text-slate-500">This planner is informational and does not recommend a housing placement or interpret legal, benefits, tenancy, or fair-housing rules. Consider consulting qualified local housing, disability, benefits, or legal professionals as appropriate.</p>
        </section>
      </main>
      <Footer />
      <style>{`@media print { header, footer, .print\\:hidden { display: none !important; } main { padding-top: 0 !important; } textarea { border: 1px solid #94a3b8 !important; min-height: 88px !important; } }`}</style>
    </div>
  );
}

import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { CheckSquare, ChevronRight, Printer, RotateCcw, Save, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useLocalDraft } from "@/hooks/useLocalDraft";

type PlanType = "iep" | "504" | "transition";

type EducationPlanDraft = {
  planType: PlanType;
  meetingDate: string;
  strengths: string;
  priorities: string;
  requests: string;
  questions: string;
  followUp: string;
};

const PLAN_COPY: Record<PlanType, { title: string; summary: string; focus: string[] }> = {
  iep: {
    title: "IEP meeting template",
    summary: "Use this page to put your child’s strengths, your concerns, and your questions in one calm place before the meeting.",
    focus: ["What your child enjoys and does well", "What is going well and what still feels hard", "How you and the school will check progress together"],
  },
  "504": {
    title: "504 planning template",
    summary: "Use this page to describe school-day barriers and prepare questions about access and supports.",
    focus: ["Where your child is running into a barrier", "Support ideas to talk through with the school", "How the plan will be used and checked"],
  },
  transition: {
    title: "Transition planning template",
    summary: "Use this page to prepare for conversations about life after high school, work, learning, and daily life.",
    focus: ["Your young person’s interests, strengths, and hopes", "Preparation for learning, work, and daily living", "Who will do what next and when you will check in"],
  },
};

const INITIAL_DRAFT: EducationPlanDraft = {
  planType: "iep",
  meetingDate: "",
  strengths: "",
  priorities: "",
  requests: "",
  questions: "",
  followUp: "",
};

export default function EducationPlanningTemplate() {
  const { value: draft, setValue: setDraft, clear: clearDraft, lastSavedAt } = useLocalDraft<EducationPlanDraft>({
    key: "av-education-planning-template:v1",
    initialValue: INITIAL_DRAFT,
    isValid: (value): value is EducationPlanDraft => Boolean(value && typeof value === "object" && "planType" in value),
  });
  const [form, setForm] = useState<EducationPlanDraft>(() => draft ?? INITIAL_DRAFT);
  const plan = PLAN_COPY[form.planType];
  const savedLabel = useMemo(() => lastSavedAt ? `Saved locally ${new Date(lastSavedAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}` : "Saved only on this device", [lastSavedAt]);

  useEffect(() => { setDraft(form); }, [form, setDraft]);
  const update = <K extends keyof EducationPlanDraft>(key: K, value: EducationPlanDraft[K]) => setForm((current) => ({ ...current, [key]: value }));
  const reset = () => { clearDraft(); setForm(INITIAL_DRAFT); };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <SEO title="IEP, 504 & Transition Planning Template" description="A private, print-ready template for organizing questions and priorities before a school planning meeting." url="https://abilityvillage.com/tools/education-planning-template" />
      <Header />
      <main className="pt-[88px]">
        <section className="print:hidden bg-[oklch(0.22_0.06_240)] py-12 text-white">
          <div className="container max-w-5xl">
            <nav className="mb-5 flex items-center gap-1.5 text-sm text-blue-100"><Link href="/" className="hover:text-white">Home</Link><ChevronRight className="h-3.5 w-3.5" /><Link href="/education" className="hover:text-white">Education</Link><ChevronRight className="h-3.5 w-3.5" /><span>Planning template</span></nav>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-200">Private planning tool</p>
            <h1 className="mt-2 font-serif text-4xl font-bold md:text-5xl">Prepare for an IEP, 504, or transition conversation</h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-blue-50">Use this optional worksheet to organize what you want to discuss. It does not determine eligibility, accommodations, services, or legal rights.</p>
          </div>
        </section>

        <section className="container max-w-5xl py-8 md:py-12">
          <div className="print:hidden mb-6 flex items-start gap-3 rounded-2xl border border-teal-100 bg-teal-50 p-4 text-sm text-teal-950">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
            <div><strong>Private by design.</strong> Your draft is stored only in this browser. Avoid entering a student’s full name, date of birth, student ID, medical record number, or other highly sensitive information.</div>
          </div>

          <div className="print:hidden mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <span className="inline-flex items-center gap-2 text-sm text-slate-600"><Save className="h-4 w-4 text-teal-700" />{savedLabel}</span>
            <div className="flex flex-wrap gap-2"><button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-3 py-2 text-sm font-bold text-white hover:bg-teal-800"><Printer className="h-4 w-4" /> Print template</button><button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50"><RotateCcw className="h-4 w-4" /> Clear local draft</button></div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-8">
            <div className="mb-7 grid gap-4 md:grid-cols-[1fr_220px]">
              <fieldset><legend className="text-sm font-bold text-slate-800">Choose the meeting focus</legend><div className="mt-2 flex flex-wrap gap-2">{(Object.keys(PLAN_COPY) as PlanType[]).map((type) => <button type="button" key={type} onClick={() => update("planType", type)} aria-pressed={form.planType === type} className={`rounded-xl px-4 py-2 text-sm font-bold transition-colors ${form.planType === type ? "bg-teal-700 text-white" : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"}`}>{PLAN_COPY[type].title.replace(" template", "")}</button>)}</div></fieldset>
              <label className="text-sm font-bold text-slate-800">Meeting date <input type="date" value={form.meetingDate} onChange={(event) => update("meetingDate", event.target.value)} className="mt-2 block w-full rounded-lg border border-slate-300 px-3 py-2 font-normal" /></label>
            </div>

            <div className="mb-7 rounded-xl border border-blue-100 bg-blue-50 p-4"><h2 className="font-serif text-xl font-bold text-slate-900">{plan.title}</h2><p className="mt-1 text-sm text-slate-600">{plan.summary}</p><ul className="mt-3 grid gap-2 text-sm text-slate-700 md:grid-cols-3">{plan.focus.map((item) => <li key={item} className="flex gap-2"><CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />{item}</li>)}</ul></div>

            <div className="grid gap-5 md:grid-cols-2">
              <TemplateField label="What is going well for my child?" hint="Think about strengths, interests, progress, people, or routines that are helping." value={form.strengths} onChange={(value) => update("strengths", value)} />
              <TemplateField label="What feels most important to talk about?" hint="Write the one or two things you most want the team to understand or help clarify." value={form.priorities} onChange={(value) => update("priorities", value)} />
              <TemplateField label="Ideas for supports to talk through" hint="List possibilities to explore together. This page does not make a request or decide services." value={form.requests} onChange={(value) => update("requests", value)} />
              <TemplateField label="Questions I want to ask the school team" hint="For example: What does the information show? What happens next? When will we follow up?" value={form.questions} onChange={(value) => update("questions", value)} />
            </div>
            <div className="mt-5"><TemplateField label="What we agree to do next" hint="After the meeting, write the next steps, who will follow up, and when you plan to check in." value={form.followUp} onChange={(value) => update("followUp", value)} /></div>
          </div>
          <p className="mt-6 text-xs leading-relaxed text-slate-500">This planning aid is informational, not legal or educational advice. Consider reviewing questions and documents with the school team, a qualified advocate, or an attorney when appropriate.</p>
        </section>
      </main>
      <Footer />
      <style>{`@media print { header, footer, .print\\:hidden { display: none !important; } main { padding-top: 0 !important; } textarea { border: 1px solid #94a3b8 !important; min-height: 120px !important; } }`}</style>
    </div>
  );
}

function TemplateField({ label, hint, value, onChange }: { label: string; hint: string; value: string; onChange: (value: string) => void }) {
  return <label className="block text-sm font-bold text-slate-800">{label}<span className="mt-1 block text-xs font-normal text-slate-500">{hint}</span><textarea value={value} onChange={(event) => onChange(event.target.value)} rows={6} className="mt-2 w-full resize-y rounded-xl border border-slate-300 px-3 py-2 font-normal leading-relaxed focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100" /></label>;
}

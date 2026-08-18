import { useEffect, useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { ArrowLeft, Compass, Printer, RotateCcw } from "lucide-react";

type TransitionPlan = {
  voiceAndTimeline: string;
  recordsAndContacts: string;
  homeAndDailyLife: string;
  educationWorkMoney: string;
  healthAndSupport: string;
  nextSteps: string;
};

const STORAGE_KEY = "abilityvillage-foster-care-transition-plan-v1";
const EMPTY_PLAN: TransitionPlan = { voiceAndTimeline: "", recordsAndContacts: "", homeAndDailyLife: "", educationWorkMoney: "", healthAndSupport: "", nextSteps: "" };

const fields: Array<{ key: keyof TransitionPlan; title: string; prompt: string; placeholder: string }> = [
  { key: "voiceAndTimeline", title: "My voice, goals, and timeline", prompt: "What matters most to you as you prepare for the next stage? Write down important dates or deadlines you want to understand.", placeholder: "For example: where I hope to live, people I want involved, school or work goals, turning 18 or 21, or questions I want answered." },
  { key: "recordsAndContacts", title: "Records and trusted contacts", prompt: "List the documents, information, and people you want to keep connected as things change.", placeholder: "For example: identification, school records, health records, caseworker, attorney, advocate, teacher, mentor, or family contacts." },
  { key: "homeAndDailyLife", title: "Home and daily life", prompt: "What supports could make housing, transportation, food, routines, or accessibility more stable?", placeholder: "Write questions to ask about housing options, daily-living support, transportation, accessibility, and a back-up plan." },
  { key: "educationWorkMoney", title: "Education, work, and money questions", prompt: "List next steps or questions about school, job training, work supports, banking, benefits, or budgeting.", placeholder: "For example: who can explain education options, job supports, financial aid, benefit applications, or how to handle paperwork." },
  { key: "healthAndSupport", title: "Health and support team", prompt: "Think about care, medication, mental-health support, disability services, and people who can help you stay connected.", placeholder: "List providers, medication questions, counseling or peer support, accommodations, and how you want information shared." },
  { key: "nextSteps", title: "My next small steps", prompt: "Choose one to three actions you can take next. Small, specific steps are enough.", placeholder: "For example: request a document, ask for a transition meeting, call an organization, write down questions, or make an appointment." },
];

export default function FosterCareTransitionPlanner() {
  const [plan, setPlan] = useState<TransitionPlan>(EMPTY_PLAN);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setPlan({ ...EMPTY_PLAN, ...JSON.parse(saved) });
    } catch {
      // The planner remains usable when browser storage is unavailable.
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(plan)); } catch { /* optional storage */ }
  }, [loaded, plan]);

  const updateField = (key: keyof TransitionPlan, value: string) => setPlan((current) => ({ ...current, [key]: value }));
  const clearPlan = () => {
    setPlan(EMPTY_PLAN);
    try { window.localStorage.removeItem(STORAGE_KEY); } catch { /* optional storage */ }
  };

  return (
    <>
      <SEO title="Foster Care Transition Planner" description="A private, printable planning tool to help young people and supporters prepare for life after foster care." url="/tools/foster-care-transition-plan" />
      <Header />
      <main className="bg-slate-50 pb-16 pt-28 print:bg-white print:pt-0">
        <div className="container max-w-4xl">
          <div className="mb-6 flex items-center justify-between gap-4 print:hidden">
            <Link href="/foster-care" className="inline-flex items-center gap-2 text-sm font-semibold text-rose-800 hover:text-rose-950"><ArrowLeft className="h-4 w-4" /> Back to Foster Care</Link>
            <div className="flex flex-wrap justify-end gap-2">
              <button type="button" onClick={clearPlan} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:border-slate-400"><RotateCcw className="h-4 w-4" /> Clear plan</button>
              <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-xl bg-rose-700 px-4 py-2 text-sm font-bold text-white hover:bg-rose-800"><Printer className="h-4 w-4" /> Print plan</button>
            </div>
          </div>

          <section className="overflow-hidden rounded-3xl border border-rose-100 bg-white shadow-sm print:border-0 print:shadow-none">
            <div className="bg-gradient-to-br from-rose-800 to-orange-700 px-6 py-8 text-white md:px-10 md:py-10">
              <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-rose-100"><Compass className="h-4 w-4" /> Foster Care tool</p>
              <h1 className="mt-3 font-serif text-4xl font-bold leading-tight md:text-5xl">Life After Foster Care Plan</h1>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-rose-50">A private planning worksheet for young people and trusted supporters to organize questions, priorities, records, and next steps for the transition ahead.</p>
            </div>

            <div className="border-b border-amber-200 bg-amber-50 px-6 py-4 text-sm leading-relaxed text-amber-950 md:px-10 print:bg-white">
              <strong>This is an informational planning tool, not legal, housing, benefits, medical, or child-welfare advice.</strong> It does not determine eligibility or replace your caseworker, attorney, advocate, or local transition team. Your entries stay in this browser unless you print them.
            </div>

            <div className="space-y-7 px-6 py-8 md:px-10 md:py-10">
              {fields.map(({ key, title, prompt, placeholder }, index) => (
                <section key={key} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 print:border-slate-300 print:bg-white">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-rose-700 text-xs font-extrabold text-white">{index + 1}</span>
                    <div className="min-w-0 flex-1">
                      <h2 className="font-serif text-xl font-bold text-slate-900">{title}</h2>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{prompt}</p>
                      <textarea value={plan[key]} onChange={(event) => updateField(key, event.target.value)} placeholder={placeholder} rows={5} className="mt-4 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-700/20 print:min-h-28 print:border-0 print:px-0" />
                    </div>
                  </div>
                </section>
              ))}

              <section className="rounded-2xl bg-rose-50 p-5 print:bg-white">
                <h2 className="font-serif text-xl font-bold text-slate-900">Continue exploring</h2>
                <div className="mt-3 flex flex-wrap gap-3 print:hidden">
                  <Link href="/foster-care/transition" className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-rose-800 shadow-sm ring-1 ring-rose-100 hover:bg-rose-100">Transition guide</Link>
                  <Link href="/housing/aging-out" className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-rose-800 shadow-sm ring-1 ring-rose-100 hover:bg-rose-100">Housing after aging out</Link>
                  <Link href="/directory?q=foster+care+transition+support" className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-rose-800 shadow-sm ring-1 ring-rose-100 hover:bg-rose-100">Find local support</Link>
                </div>
              </section>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

import { useEffect, useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { ArrowLeft, Printer, RotateCcw, Sparkles } from "lucide-react";

type LifePlan = {
  myVoice: string;
  goals: string;
  choices: string;
  supports: string;
  nextSteps: string;
};

const STORAGE_KEY = "abilityvillage-my-life-plan-v1";
const EMPTY_PLAN: LifePlan = { myVoice: "", goals: "", choices: "", supports: "", nextSteps: "" };

const fields: Array<{ key: keyof LifePlan; title: string; prompt: string; placeholder: string }> = [
  { key: "myVoice", title: "My voice and communication", prompt: "How do you prefer to communicate? What helps people understand you?", placeholder: "For example: I prefer plain language, extra time, written choices, captions, or a support person at meetings." },
  { key: "goals", title: "My goals", prompt: "What matters to you now and later?", placeholder: "For example: work, school, friendships, health, hobbies, housing, transportation, or learning a new skill." },
  { key: "choices", title: "My choices and rights", prompt: "What decisions do you want to lead or be included in?", placeholder: "For example: where I live, who supports me, what accommodations I need, health care questions, work or school choices." },
  { key: "supports", title: "My support team", prompt: "Who do you choose to ask for information, encouragement, or practical help?", placeholder: "List trusted people, organizations, advocates, providers, or peer groups you want to contact." },
  { key: "nextSteps", title: "My next small steps", prompt: "What are one to three actions you want to take next?", placeholder: "For example: ask a question, request an accommodation, call an organization, make a checklist, or schedule time to prepare." },
];

export default function MyLifePlanOrganizer() {
  const [plan, setPlan] = useState<LifePlan>(EMPTY_PLAN);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setPlan({ ...EMPTY_PLAN, ...JSON.parse(saved) });
    } catch {
      // Local storage is optional; the planner remains usable without it.
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
    } catch {
      // Do not block use if browser storage is unavailable.
    }
  }, [loaded, plan]);

  const updateField = (key: keyof LifePlan, value: string) => setPlan((current) => ({ ...current, [key]: value }));
  const clearPlan = () => {
    setPlan(EMPTY_PLAN);
    try { window.localStorage.removeItem(STORAGE_KEY); } catch { /* optional storage */ }
  };

  return (
    <>
      <SEO title="My Life Plan Organizer" description="A private, printable self-advocacy planning organizer for goals, communication, choices, supports, and next steps." url="/tools/my-life-plan" />
      <Header />
      <main className="bg-slate-50 pb-16 pt-28 print:bg-white print:pt-0">
        <div className="container max-w-4xl">
          <div className="mb-6 flex items-center justify-between gap-4 print:hidden">
            <Link href="/self-advocates" className="inline-flex items-center gap-2 text-sm font-semibold text-teal-800 hover:text-teal-950"><ArrowLeft className="h-4 w-4" /> Back to Self-Advocates</Link>
            <div className="flex flex-wrap justify-end gap-2">
              <button type="button" onClick={clearPlan} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:border-slate-400"><RotateCcw className="h-4 w-4" /> Clear my plan</button>
              <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white hover:bg-teal-800"><Printer className="h-4 w-4" /> Print my plan</button>
            </div>
          </div>

          <section className="overflow-hidden rounded-3xl border border-teal-100 bg-white shadow-sm print:border-0 print:shadow-none">
            <div className="bg-gradient-to-br from-teal-800 to-cyan-700 px-6 py-8 text-white md:px-10 md:py-10">
              <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-teal-100"><Sparkles className="h-4 w-4" /> Self-Advocates tool</p>
              <h1 className="mt-3 font-serif text-4xl font-bold leading-tight md:text-5xl">My Life Plan Organizer</h1>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-teal-50">Use this private worksheet to put your goals, choices, communication preferences, supports, and next steps in one place. You are in charge of what you include.</p>
            </div>

            <div className="border-b border-amber-200 bg-amber-50 px-6 py-4 text-sm leading-relaxed text-amber-950 md:px-10 print:bg-white">
              <strong>This is a personal planning tool, not legal, medical, housing, benefits, or service advice.</strong> Your entries stay in this browser unless you print them. Review important decisions with people you trust and qualified local professionals when needed.
            </div>

            <div className="space-y-7 px-6 py-8 md:px-10 md:py-10">
              {fields.map(({ key, title, prompt, placeholder }, index) => (
                <section key={key} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 print:border-slate-300 print:bg-white">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xs font-extrabold text-white">{index + 1}</span>
                    <div className="min-w-0 flex-1">
                      <h2 className="font-serif text-xl font-bold text-slate-900">{title}</h2>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{prompt}</p>
                      <textarea value={plan[key]} onChange={(event) => updateField(key, event.target.value)} placeholder={placeholder} rows={5} className="mt-4 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20 print:min-h-28 print:border-0 print:px-0" />
                    </div>
                  </div>
                </section>
              ))}

              <section className="rounded-2xl bg-teal-50 p-5 print:bg-white">
                <h2 className="font-serif text-xl font-bold text-slate-900">Continue exploring</h2>
                <div className="mt-3 flex flex-wrap gap-3 print:hidden">
                  <Link href="/self-advocates/rights" className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-teal-800 shadow-sm ring-1 ring-teal-100 hover:bg-teal-100">Know your rights</Link>
                  <Link href="/self-advocates/employment" className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-teal-800 shadow-sm ring-1 ring-teal-100 hover:bg-teal-100">Work and accommodations</Link>
                  <Link href="/directory?q=self+advocacy+group" className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-teal-800 shadow-sm ring-1 ring-teal-100 hover:bg-teal-100">Find local support</Link>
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

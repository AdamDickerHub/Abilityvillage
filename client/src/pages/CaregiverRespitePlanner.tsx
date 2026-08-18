import { useEffect, useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { ArrowLeft, HeartHandshake, Printer, RotateCcw } from "lucide-react";

type CaregiverPlan = {
  pressurePoints: string;
  respiteNeeds: string;
  supportCircle: string;
  breakPlan: string;
  nextSteps: string;
};

const STORAGE_KEY = "abilityvillage-caregiver-respite-plan-v1";
const EMPTY_PLAN: CaregiverPlan = { pressurePoints: "", respiteNeeds: "", supportCircle: "", breakPlan: "", nextSteps: "" };

const fields: Array<{ key: keyof CaregiverPlan; title: string; prompt: string; placeholder: string }> = [
  { key: "pressurePoints", title: "What feels hardest right now?", prompt: "Name the routines, tasks, decisions, or moments that are taking the most energy. You do not need to solve everything here.", placeholder: "For example: overnight care, appointments, paperwork, work schedules, feeling alone, or not having enough time to rest." },
  { key: "respiteNeeds", title: "What kind of breathing room would help?", prompt: "Think about the kind of pause that would be useful—not what you think you should need.", placeholder: "For example: two uninterrupted hours, a regular evening off, help with transportation, someone to sit with my loved one, or a day to manage appointments." },
  { key: "supportCircle", title: "Who and what could be part of the support circle?", prompt: "List trusted people, programs, organizations, or professionals you could ask for information or practical help.", placeholder: "Include names, roles, contact details, or simply questions you want to ask. A small amount of help still counts." },
  { key: "breakPlan", title: "Plan one realistic break", prompt: "Write the details that could make a break feel safer and easier to arrange.", placeholder: "Who could help? What instructions, routines, medicines, devices, or contacts would they need? When could you try this?" },
  { key: "nextSteps", title: "Next small steps", prompt: "Choose one to three actions for the next few days or weeks.", placeholder: "For example: call a respite program, ask a family member for one task, make a care summary, or schedule a check-in with someone I trust." },
];

export default function CaregiverRespitePlanner() {
  const [plan, setPlan] = useState<CaregiverPlan>(EMPTY_PLAN);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setPlan({ ...EMPTY_PLAN, ...JSON.parse(saved) });
    } catch {
      // The planner still works if private browser storage is unavailable.
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(plan)); } catch { /* optional storage */ }
  }, [loaded, plan]);

  const updateField = (key: keyof CaregiverPlan, value: string) => setPlan((current) => ({ ...current, [key]: value }));
  const clearPlan = () => {
    setPlan(EMPTY_PLAN);
    try { window.localStorage.removeItem(STORAGE_KEY); } catch { /* optional storage */ }
  };

  return (
    <>
      <SEO title="Caregiver Burnout & Respite Planner" description="A private, printable caregiver planning tool for identifying support needs, planning respite, and taking manageable next steps." url="/tools/caregiver-respite-planner" />
      <Header />
      <main className="bg-slate-50 pb-16 pt-28 print:bg-white print:pt-0">
        <div className="container max-w-4xl">
          <div className="mb-6 flex items-center justify-between gap-4 print:hidden">
            <Link href="/caregivers" className="inline-flex items-center gap-2 text-sm font-semibold text-teal-800 hover:text-teal-950"><ArrowLeft className="h-4 w-4" /> Back to Caregivers</Link>
            <div className="flex flex-wrap justify-end gap-2">
              <button type="button" onClick={clearPlan} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:border-slate-400"><RotateCcw className="h-4 w-4" /> Clear plan</button>
              <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white hover:bg-teal-800"><Printer className="h-4 w-4" /> Print plan</button>
            </div>
          </div>

          <section className="overflow-hidden rounded-3xl border border-teal-100 bg-white shadow-sm print:border-0 print:shadow-none">
            <div className="bg-gradient-to-br from-teal-800 to-emerald-700 px-6 py-8 text-white md:px-10 md:py-10">
              <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-teal-100"><HeartHandshake className="h-4 w-4" /> Caregiver planning tool</p>
              <h1 className="mt-3 font-serif text-4xl font-bold leading-tight md:text-5xl">Caregiver Breathing Room Plan</h1>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-teal-50">A private place to name what is heavy, plan a realistic break, and identify the support that could make caregiving more sustainable.</p>
            </div>

            <div className="border-b border-amber-200 bg-amber-50 px-6 py-4 text-sm leading-relaxed text-amber-950 md:px-10 print:bg-white">
              <strong>This tool does not diagnose burnout or decide eligibility for respite or benefits.</strong> It is for personal planning only. Your entries stay in this browser unless you print them. If there is immediate danger, abuse, or a medical or mental-health emergency, contact local emergency services or a crisis line.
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
                  <Link href="/caregivers/respite" className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-teal-800 shadow-sm ring-1 ring-teal-100 hover:bg-teal-100">Understand respite options</Link>
                  <Link href="/caregivers/burnout" className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-teal-800 shadow-sm ring-1 ring-teal-100 hover:bg-teal-100">Caregiver wellbeing guide</Link>
                  <Link href="/directory?q=caregiver+respite+support" className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-teal-800 shadow-sm ring-1 ring-teal-100 hover:bg-teal-100">Find local support</Link>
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

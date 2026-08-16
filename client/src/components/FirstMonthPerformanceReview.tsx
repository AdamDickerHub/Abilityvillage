import { Activity, BarChart3, CalendarDays, ShieldCheck } from "lucide-react";
import { Link } from "wouter";

const reviewSteps = [
  {
    period: "Week 1",
    title: "Confirm the measurement path",
    action: "In GA4, confirm aggregate_performance, guided_start_opened, and guided_path_selected are arriving. Check a few page paths and phone versus desktop segments.",
  },
  {
    period: "Weeks 2–3",
    title: "Look for repeated friction",
    action: "Compare technical timing by page path and device. Pair a repeated slow page or weak guided-start path with the private Search Insights queue before deciding whether a content or UX change is worth planning.",
  },
  {
    period: "Day 30",
    title: "Choose one focused improvement",
    action: "Compare the first seven days with the most recent seven days. Prioritize a persistent pattern, document the decision, and test the change before treating it as successful.",
  },
];

export default function FirstMonthPerformanceReview() {
  return (
    <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-700">Administrator reference</p>
          <h3 className="mt-1 flex items-center gap-2 text-xl font-bold text-slate-900"><Activity className="h-5 w-5 text-teal-700" /> First-month aggregate performance review</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">Use this short review cycle to decide what deserves attention after the new measurement foundation has enough signal. It is a planning aid, not an automated optimization system.</p>
        </div>
        <a href="https://analytics.google.com/analytics/web/" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-800">Open GA4 <BarChart3 className="h-4 w-4" /></a>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {reviewSteps.map(step => (
          <article key={step.period} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-teal-700"><CalendarDays className="mr-1 inline h-3.5 w-3.5" />{step.period}</p>
            <h4 className="mt-2 font-bold text-slate-900">{step.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.action}</p>
          </article>
        ))}
      </div>

      <div className="mt-5 grid gap-3 lg:grid-cols-[1.1fr_1fr]">
        <div className="rounded-2xl border border-teal-100 bg-teal-50 p-4 text-sm leading-relaxed text-teal-950"><ShieldCheck className="mr-2 inline h-4 w-4 text-teal-700" /><strong>Privacy boundary:</strong> performance review uses rounded timing values, page paths, and broad guided-start category IDs only. Do not put raw AI searches, form contents, visitor names, health details, location, or account information into analytics.</div>
        <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950"><strong>Use demand carefully:</strong> the private <Link href="/admin?tab=search-analytics" className="font-bold underline">AI Search Insights</Link> queue can show recurring questions and routing gaps. Review each item individually; a recurring query is a signal to investigate, not a command to publish content.</div>
      </div>
    </section>
  );
}

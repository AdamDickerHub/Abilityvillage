import { BarChart3, ClipboardCheck, Compass, ShieldCheck } from "lucide-react";
import { Link } from "wouter";

export function GuidedStartConversionSummary() {
  return (
    <section className="mt-6 rounded-3xl border border-sky-100 bg-sky-50 p-5 md:p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-sky-800">Administrator reference</p>
          <h3 className="mt-1 flex items-center gap-2 text-xl font-bold text-slate-900"><Compass className="h-5 w-5 text-sky-700" /> Guided-start conversion summary</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">Use GA4 to compare broad guided-start signals over time. The site does not store a visitor’s situation, connect selections to a person, or treat a path selection as a completed outcome.</p>
        </div>
        <a href="https://analytics.google.com/analytics/web/" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-sky-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-sky-800">Review GA4 events <BarChart3 className="h-4 w-4" /></a>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        <div className="rounded-2xl border border-sky-100 bg-white p-4"><p className="text-xs font-bold uppercase tracking-[0.12em] text-sky-800">1. Entry</p><p className="mt-2 font-bold text-slate-900">guided_start_opened</p><p className="mt-1 text-sm leading-relaxed text-slate-600">Shows how often a hub call to action opened the guided-start page. Compare the broad origin only, such as Parents or Veterans.</p></div>
        <div className="rounded-2xl border border-sky-100 bg-white p-4"><p className="text-xs font-bold uppercase tracking-[0.12em] text-sky-800">2. Direction</p><p className="mt-2 font-bold text-slate-900">guided_path_selected</p><p className="mt-1 text-sm leading-relaxed text-slate-600">Shows which broad support path visitors chose. Review category totals by period; do not infer identity, diagnosis, or intent from a single selection.</p></div>
        <div className="rounded-2xl border border-sky-100 bg-white p-4"><p className="text-xs font-bold uppercase tracking-[0.12em] text-sky-800">3. Decision</p><p className="mt-2 font-bold text-slate-900">Plan, then test</p><p className="mt-1 text-sm leading-relaxed text-slate-600">Use a sustained pattern alongside directory-search or tool-use totals to nominate one navigation improvement. Validate it before declaring success.</p></div>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-slate-600"><ShieldCheck className="mr-1 inline h-3.5 w-3.5 text-sky-700" />Aggregate events contain a broad origin or path ID only. They do not contain typed search text, form values, visitor names, health details, location, or account identifiers.</p>
    </section>
  );
}

export function QuarterlySearchInsightsChecklist() {
  return (
    <section className="mb-6 rounded-3xl border border-violet-100 bg-violet-50 p-5 md:p-6">
      <div className="flex items-start gap-3"><ClipboardCheck className="mt-0.5 h-6 w-6 shrink-0 text-violet-700" /><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-violet-800">Quarterly administrator checklist</p><h3 className="mt-1 text-xl font-bold text-slate-900">Turn demand into careful content planning</h3><p className="mt-2 text-sm leading-relaxed text-slate-700">Complete these steps quarterly, or when the queue shows repeated no-result needs. The existing status and private note on each insight are the only decision record; this checklist never changes public content.</p></div></div>
      <ol className="mt-5 grid gap-3 md:grid-cols-2">
        <li className="rounded-2xl border border-violet-100 bg-white p-4 text-sm leading-relaxed text-slate-700"><strong className="text-slate-900">1. Prepare.</strong> Filter for <em>new</em> and <em>reviewing</em> insights, then look at no-result cards and repeated normalized themes.</li>
        <li className="rounded-2xl border border-violet-100 bg-white p-4 text-sm leading-relaxed text-slate-700"><strong className="text-slate-900">2. Check coverage.</strong> Open the stated route and determine whether the need is already covered but difficult to find, incomplete, or genuinely absent.</li>
        <li className="rounded-2xl border border-violet-100 bg-white p-4 text-sm leading-relaxed text-slate-700"><strong className="text-slate-900">3. Decide individually.</strong> Set the one insight to <em>planned</em>, <em>addressed</em>, or <em>not actionable</em>, and record a private reason. Do not treat popularity as verification.</li>
        <li className="rounded-2xl border border-violet-100 bg-white p-4 text-sm leading-relaxed text-slate-700"><strong className="text-slate-900">4. Validate later.</strong> After an approved content or routing change, recheck aggregate search demand and no-result signals in the next review cycle.</li>
      </ol>
      <p className="mt-4 text-xs leading-relaxed text-violet-950"><ShieldCheck className="mr-1 inline h-3.5 w-3.5 text-violet-700" />Respect the retention date and avoid copying search wording into public content. Use the individual private notes and <Link href="/admin?tab=analytics" className="font-bold underline">aggregate performance reference</Link> to plan evidence-based changes.</p>
    </section>
  );
}

export function QuarterlyFactualReviewChecklist() {
  return (
    <section className="mb-6 rounded-3xl border border-amber-100 bg-amber-50 p-5 md:p-6">
      <div className="flex items-start gap-3"><ClipboardCheck className="mt-0.5 h-6 w-6 shrink-0 text-amber-700" /><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-amber-800">Quarterly administrator checklist</p><h3 className="mt-1 text-xl font-bold text-slate-900">Review facts that can change</h3><p className="mt-2 text-sm leading-relaxed text-slate-700">Use this private checklist for high-stakes guide maintenance. Update public pages only after checking the current official source and recording the review in the normal CMS workflow.</p></div></div>
      <ol className="mt-5 grid gap-3 md:grid-cols-2"><li className="rounded-2xl border border-amber-100 bg-white p-4 text-sm leading-relaxed text-slate-700"><strong className="text-slate-900">1. Crisis contacts.</strong> Recheck crisis lines, emergency instructions, official referral links, and service hours.</li><li className="rounded-2xl border border-amber-100 bg-white p-4 text-sm leading-relaxed text-slate-700"><strong className="text-slate-900">2. Benefits and funding.</strong> Recheck benefit figures, application paths, agency ownership, and program availability.</li><li className="rounded-2xl border border-amber-100 bg-white p-4 text-sm leading-relaxed text-slate-700"><strong className="text-slate-900">3. Public resources.</strong> Recheck official URLs, contact channels, and eligibility language in priority guides.</li><li className="rounded-2xl border border-amber-100 bg-white p-4 text-sm leading-relaxed text-slate-700"><strong className="text-slate-900">4. Corrections.</strong> Review correction reports and feedback signals, then publish only verified changes.</li></ol>
    </section>
  );
}

import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BarChart2, ChevronLeft, Download, Eye, Loader2, MousePointerClick, ShieldCheck } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useMemo, useState } from "react";

type ExperimentRow = { hubId: string; variant: string; impressions: number; opens: number };

export default function AdminHubDescriptionExperiment() {
  const today = new Date().toISOString().slice(0, 10);
  const initialStart = new Date(Date.now() - 29 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const [startDate, setStartDate] = useState(initialStart);
  const [endDate, setEndDate] = useState(today);
  const queryInput = useMemo(() => ({ startDate, endDate }), [startDate, endDate]);
  const { data, isLoading, error } = trpc.hubDescriptionExperiment.summary.useQuery(queryInput);
  const exportCsv = trpc.hubDescriptionExperiment.exportCsv.useMutation({
    onSuccess: ({ filename, content }) => {
      const url = URL.createObjectURL(new Blob([content], { type: "text/csv;charset=utf-8" }));
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = filename;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
    },
  });
  const selectPreset = (days: number) => {
    const end = new Date().toISOString().slice(0, 10);
    const start = new Date(Date.now() - (days - 1) * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    setStartDate(start);
    setEndDate(end);
  };
  const summaries = new Map<string, { concise: { impressions: number; opens: number }; detailed: { impressions: number; opens: number } }>();
  for (const row of (data?.rows ?? []) as ExperimentRow[]) {
    const current = summaries.get(row.hubId) ?? { concise: { impressions: 0, opens: 0 }, detailed: { impressions: 0, opens: 0 } };
    const variant = row.variant === "detailed" ? "detailed" : "concise";
    current[variant].impressions += Number(row.impressions);
    current[variant].opens += Number(row.opens);
    summaries.set(row.hubId, current);
  }
  const firstObservedDate = (data?.rows ?? []).reduce<string | null>((first, row: any) => !first || row.metricDate < first ? row.metricDate : first, null);
  const reviewDate = firstObservedDate ? new Date(`${firstObservedDate}T00:00:00Z`) : null;
  if (reviewDate) reviewDate.setUTCDate(reviewDate.getUTCDate() + 30);
  const reviewReady = Boolean(reviewDate && reviewDate.getTime() <= Date.now());

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main className="container pt-28 pb-16">
        <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:text-teal-900"><ChevronLeft className="h-4 w-4" /> Back to Admin Dashboard</Link>
        <section className="mt-5 rounded-3xl bg-slate-950 px-6 py-8 text-white shadow-lg md:px-9">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div><div className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-orange-200"><BarChart2 className="h-4 w-4" /> Private experiment</div><h1 className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Hub description comparison</h1><p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">Compare concise and detailed hub descriptions using daily aggregate opens and impressions for a selected date range.</p></div>
            <div className="flex max-w-xs gap-2 rounded-2xl border border-white/15 bg-white/5 p-3 text-xs leading-relaxed text-slate-200"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />No visitor, account, device, browser, location, or individual click history is stored.</div>
          </div>
        </section>
        {isLoading && <p className="py-16 text-center text-slate-500">Loading aggregate results…</p>}
        {error && <p className="mt-8 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">The aggregate report could not be loaded.</p>}
        {!isLoading && !error && <section className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-4 text-sm text-slate-500 lg:flex-row lg:items-center lg:justify-between"><div>Daily aggregate counters from {data?.periodStart} through {data?.periodEnd}; use directional patterns rather than individual-level conclusions.</div><div className="flex flex-wrap items-end gap-2"><div className="flex gap-1"><button type="button" onClick={() => selectPreset(7)} className="rounded-md border border-slate-200 px-2 py-1 text-xs font-bold text-slate-600 hover:border-teal-300 hover:text-teal-800">7 days</button><button type="button" onClick={() => selectPreset(30)} className="rounded-md border border-slate-200 px-2 py-1 text-xs font-bold text-slate-600 hover:border-teal-300 hover:text-teal-800">30 days</button><button type="button" onClick={() => selectPreset(90)} className="rounded-md border border-slate-200 px-2 py-1 text-xs font-bold text-slate-600 hover:border-teal-300 hover:text-teal-800">90 days</button></div><label className="text-xs font-bold text-slate-600">From<input aria-label="Experiment start date" type="date" value={startDate} max={endDate} onChange={(event) => setStartDate(event.target.value)} className="ml-1 rounded-md border border-slate-200 px-2 py-1 text-xs" /></label><label className="text-xs font-bold text-slate-600">To<input aria-label="Experiment end date" type="date" value={endDate} min={startDate} max={today} onChange={(event) => setEndDate(event.target.value)} className="ml-1 rounded-md border border-slate-200 px-2 py-1 text-xs" /></label><button type="button" onClick={() => exportCsv.mutate(queryInput)} disabled={exportCsv.isPending} className="inline-flex items-center gap-1 rounded-md bg-teal-700 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-teal-800 disabled:opacity-60">{exportCsv.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}Export CSV</button></div></div><div className="overflow-x-auto"><table className="w-full min-w-[700px] text-left text-sm"><thead className="bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-500"><tr><th className="px-5 py-3">Hub</th><th className="px-5 py-3">Concise opens / impressions</th><th className="px-5 py-3">Detailed opens / impressions</th><th className="px-5 py-3">Open rate</th></tr></thead><tbody>{Array.from(summaries.entries()).length === 0 ? <tr><td className="px-5 py-12 text-center text-slate-500" colSpan={4}>No aggregate data has been collected yet.</td></tr> : Array.from(summaries.entries()).sort(([a], [b]) => a.localeCompare(b)).map(([hubId, values]) => { const conciseRate = values.concise.impressions ? (values.concise.opens / values.concise.impressions) * 100 : 0; const detailedRate = values.detailed.impressions ? (values.detailed.opens / values.detailed.impressions) * 100 : 0; return <tr key={hubId} className="border-t border-slate-100"><td className="px-5 py-4 font-bold capitalize text-slate-900">{hubId.replaceAll("-", " ")}</td><td className="px-5 py-4"><span className="inline-flex items-center gap-1 text-slate-700"><MousePointerClick className="h-3.5 w-3.5 text-teal-700" />{values.concise.opens}</span><span className="mx-1 text-slate-300">/</span><span className="inline-flex items-center gap-1 text-slate-500"><Eye className="h-3.5 w-3.5" />{values.concise.impressions}</span></td><td className="px-5 py-4"><span className="inline-flex items-center gap-1 text-slate-700"><MousePointerClick className="h-3.5 w-3.5 text-orange-600" />{values.detailed.opens}</span><span className="mx-1 text-slate-300">/</span><span className="inline-flex items-center gap-1 text-slate-500"><Eye className="h-3.5 w-3.5" />{values.detailed.impressions}</span></td><td className="px-5 py-4 text-slate-600">Concise {conciseRate.toFixed(1)}% · Detailed {detailedRate.toFixed(1)}%</td></tr>; })}</tbody></table></div></section>}
        {!isLoading && !error && <section className="mt-7 rounded-2xl border border-teal-100 bg-teal-50/70 p-5"><h2 className="text-lg font-bold text-slate-900">30-day review guide</h2><p className="mt-1 text-sm text-slate-600">{reviewDate ? reviewReady ? "The initial 30-day window is complete. Review aggregate results before selecting a permanent description." : `Continue collecting until ${reviewDate.toLocaleDateString()} before choosing a permanent description.` : "The 30-day window begins when the first aggregate homepage data is recorded."}</p><ol className="mt-4 grid gap-3 text-sm leading-relaxed text-slate-700 md:grid-cols-3"><li><strong>1. Check coverage.</strong> Confirm both variants received enough aggregate impressions across multiple days.</li><li><strong>2. Compare directionally.</strong> Review opens per impression by hub; avoid claiming a winner from a small difference.</li><li><strong>3. Choose or continue.</strong> Record a simple decision only when the pattern is stable and the description remains clear and accessible.</li></ol></section>}
      </main>
      <Footer />
    </div>
  );
}

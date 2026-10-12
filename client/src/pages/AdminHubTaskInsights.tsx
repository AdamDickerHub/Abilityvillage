import { Link } from "wouter";
import { BarChart3, CheckCircle2, Compass, Loader2, MousePointerClick, ShieldCheck, ShieldAlert } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";

type HubSummaryRow = { hubId: string; hubTitle: string; count: number };
type HubTaskSummaryRow = { hubId: string; hubTitle: string; taskPosition: number; taskLabel: string; count: number };

function RankedBar({ label, detail, count, maxCount, tone = "teal" }: { label: string; detail?: string; count: number; maxCount: number; tone?: "teal" | "blue" }) {
  const width = maxCount > 0 ? Math.max(5, Math.round((count / maxCount) * 100)) : 0;
  const colors = tone === "blue"
    ? { track: "bg-blue-100", fill: "bg-blue-600", text: "text-blue-900" }
    : { track: "bg-teal-100", fill: "bg-teal-700", text: "text-teal-900" };
  return (
    <li className="px-5 py-4">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-bold text-slate-900">{label}</p>
          {detail && <p className="mt-1 text-xs leading-5 text-slate-600">{detail}</p>}
        </div>
        <span className={`shrink-0 text-lg font-extrabold tabular-nums ${colors.text}`}>{count}</span>
      </div>
      <div className={`mt-3 h-2 overflow-hidden rounded-full ${colors.track}`} aria-label={`${label}: ${count} task-card clicks`}>
        <div className={`h-full rounded-full ${colors.fill}`} style={{ width: `${width}%` }} />
      </div>
    </li>
  );
}

export default function AdminHubTaskInsights() {
  const { user, loading, isAuthenticated } = useAuth();
  const enabled = isAuthenticated && user?.role === "admin";
  const summary = trpc.hubTaskInsights.adminSummary.useQuery(undefined, { enabled });

  if (loading) {
    return <><SEO title="Hub Task Insights — Ability Village" description="Administrator hub task insights." url="/admin/hub-task-insights" noindex /><div className="min-h-screen bg-slate-50"><Header /><main className="flex min-h-screen items-center justify-center pt-24"><Loader2 className="h-8 w-8 animate-spin text-teal-700" /></main><Footer /></div></>;
  }

  if (!enabled) {
    return <div className="min-h-screen bg-slate-50"><SEO title="Hub Task Insights — Ability Village" description="Administrator hub task insights." url="/admin/hub-task-insights" noindex /><Header /><main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 pt-24 text-center"><ShieldAlert className="h-12 w-12 text-rose-500" /><h1 className="mt-5 font-serif text-3xl font-bold text-slate-950">Administrator access required</h1><p className="mt-3 text-slate-600">Hub task trends are restricted to Ability Village administrators.</p><Link href="/" className="mt-6 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800">Return home</Link></main><Footer /></div>;
  }

  const data = summary.data;
  const maxHubCount = Math.max(0, ...(data?.byHub.map((row: HubSummaryRow) => row.count) ?? []));
  const maxTaskCount = Math.max(0, ...(data?.byTask.map((row: HubTaskSummaryRow) => row.count) ?? []));

  return <div className="min-h-screen bg-slate-50"><SEO title="Hub Task Insights — Ability Village" description="Administrator hub task insights." url="/admin/hub-task-insights" noindex /><Header /><main className="pt-[88px]">
    <section className="border-b border-slate-800 bg-slate-950 px-4 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300"><Link href="/admin" className="font-semibold text-teal-200 hover:text-white">Admin dashboard</Link><span aria-hidden="true">/</span><span>Hub task insights</span></div>
        <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div><div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-400/15 text-teal-200"><BarChart3 className="h-6 w-6" /></span><h1 className="font-serif text-4xl font-bold tracking-tight">Hub task insights</h1></div><p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">See which practical hub tasks visitors choose, so editorial attention can follow real demand.</p></div>
          <Link href="/hubs" className="rounded-xl border border-slate-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/10">Open Support Hubs</Link>
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-4 py-8">
      <div className="rounded-2xl border border-teal-200 bg-teal-50 p-5 text-teal-950"><div className="flex gap-3"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-800" /><div><h2 className="font-bold">Aggregate and privacy-minimized</h2><p className="mt-1 text-sm leading-6 text-teal-900">Each record contains only a validated hub ID, task position, fixed action, and timestamp. This report never stores names, emails, accounts, IP addresses, browser or session identifiers, referrers, or individual histories.</p></div></div></div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <article className="rounded-2xl border border-teal-100 bg-teal-50 p-5 text-teal-950"><MousePointerClick className="h-5 w-5" /><p className="mt-4 text-3xl font-extrabold tabular-nums">{data?.totalInteractions ?? 0}</p><p className="mt-1 text-sm font-bold">Task-card clicks</p><p className="mt-1 text-xs text-teal-800">Last {data?.periodDays ?? 90} days</p></article>
        <article className="rounded-2xl border border-blue-100 bg-blue-50 p-5 text-blue-950"><Compass className="h-5 w-5" /><p className="mt-4 text-3xl font-extrabold tabular-nums">{data?.activeHubs ?? 0}</p><p className="mt-1 text-sm font-bold">Hubs with activity</p><p className="mt-1 text-xs text-blue-800">Across the 16 canonical hubs</p></article>
        <article className="rounded-2xl border border-amber-100 bg-amber-50 p-5 text-amber-950"><CheckCircle2 className="h-5 w-5" /><p className="mt-4 text-3xl font-extrabold tabular-nums">{data?.activeTasks ?? 0}</p><p className="mt-1 text-sm font-bold">Task paths used</p><p className="mt-1 text-xs text-amber-900">Task labels are derived from the hub registry</p></article>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="border-b border-slate-100 px-5 py-5"><h2 className="font-serif text-2xl font-bold text-slate-950">Most-used hub tasks</h2><p className="mt-1 text-sm text-slate-600">Ranked practical steps across all Resource Hubs.</p></div>{summary.isLoading ? <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-teal-700" /></div> : !data?.byTask.length ? <div className="px-6 py-16 text-center"><MousePointerClick className="mx-auto h-10 w-10 text-slate-300" /><p className="mt-4 font-bold text-slate-800">No task-card activity yet</p><p className="mt-2 text-sm text-slate-600">Results will appear here as visitors choose practical next steps.</p></div> : <ol className="divide-y divide-slate-100">{data.byTask.map((row: HubTaskSummaryRow) => <RankedBar key={`${row.hubId}-${row.taskPosition}`} label={`Step ${row.taskPosition}: ${row.taskLabel}`} detail={row.hubTitle} count={row.count} maxCount={maxTaskCount} />)}</ol>}</section>
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="border-b border-slate-100 px-5 py-5"><h2 className="font-serif text-2xl font-bold text-slate-950">Hub activity</h2><p className="mt-1 text-sm text-slate-600">Aggregate task-card clicks grouped by Resource Hub.</p></div>{summary.isLoading ? <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-blue-700" /></div> : !data?.byHub.length ? <div className="px-6 py-16 text-center"><Compass className="mx-auto h-10 w-10 text-slate-300" /><p className="mt-4 font-bold text-slate-800">No hub activity yet</p><p className="mt-2 text-sm text-slate-600">The first aggregate results appear after a visitor chooses a task card.</p></div> : <ol className="divide-y divide-slate-100">{data.byHub.map((row: HubSummaryRow) => <RankedBar key={row.hubId} label={row.hubTitle} count={row.count} maxCount={maxHubCount} tone="blue" />)}</ol>}</section>
      </div>
    </section>
  </main><Footer /></div>;
}

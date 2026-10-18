import { Link } from "wouter";
import { BarChart3, Compass, Eye, Loader2, ShieldAlert, ShieldCheck, TrendingUp } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";

type SurfaceRow = { surface: string; count: number };
type HubRow = { hubId: string; hubTitle: string; count: number };

const surfaceLabels: Record<string, string> = {
  home: "Home",
  support_hubs: "Explore Our Hubs",
  hub_root: "Resource Hub landings",
};

function BarRow({ label, count, maxCount, detail }: { label: string; count: number; maxCount: number; detail?: string }) {
  const width = maxCount > 0 ? Math.max(5, Math.round((count / maxCount) * 100)) : 0;
  return <li className="px-5 py-4"><div className="flex items-start justify-between gap-4"><div className="min-w-0"><p className="text-sm font-bold text-slate-900">{label}</p>{detail && <p className="mt-1 text-xs leading-5 text-slate-600">{detail}</p>}</div><span className="shrink-0 text-lg font-extrabold tabular-nums text-teal-900">{count}</span></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-teal-100" aria-label={`${label}: ${count} aggregate page-interest entries`}><div className="h-full rounded-full bg-teal-700" style={{ width: `${width}%` }} /></div></li>;
}

export default function AdminPageInterest() {
  const { user, loading, isAuthenticated } = useAuth();
  const enabled = isAuthenticated && user?.role === "admin";
  const summary = trpc.pageInterest.adminSummary.useQuery(undefined, { enabled });

  if (loading) return <><SEO title="Page Interest — Ability Village" description="Administrator aggregate page-interest reporting." url="/admin/page-interest" noindex /><div className="min-h-screen bg-slate-50"><Header /><main className="flex min-h-screen items-center justify-center pt-24"><Loader2 className="h-8 w-8 animate-spin text-teal-700" /></main><Footer /></div></>;
  if (!enabled) return <div className="min-h-screen bg-slate-50"><SEO title="Page Interest — Ability Village" description="Administrator aggregate page-interest reporting." url="/admin/page-interest" noindex /><Header /><main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 pt-24 text-center"><ShieldAlert className="h-12 w-12 text-rose-500" /><h1 className="mt-5 font-serif text-3xl font-bold text-slate-950">Administrator access required</h1><p className="mt-3 text-slate-600">Aggregate page-interest reporting is restricted to Ability Village administrators.</p><Link href="/" className="mt-6 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800">Return home</Link></main><Footer /></div>;

  const data = summary.data;
  const surfaceRows = (data?.bySurface ?? []) as SurfaceRow[];
  const hubRows = (data?.byHub ?? []) as HubRow[];
  const maxSurface = Math.max(0, ...surfaceRows.map((row) => row.count));
  const maxHub = Math.max(0, ...hubRows.map((row) => row.count));
  const activeHubCount = hubRows.length;

  return <div className="min-h-screen bg-slate-50"><SEO title="Page Interest — Ability Village" description="Administrator aggregate page-interest reporting." url="/admin/page-interest" noindex /><Header /><main className="pt-[88px]">
    <section className="border-b border-slate-800 bg-slate-950 px-4 py-10 text-white"><div className="mx-auto max-w-6xl"><div className="flex flex-wrap items-center gap-3 text-sm text-slate-300"><Link href="/admin" className="font-semibold text-teal-200 hover:text-white">Admin dashboard</Link><span aria-hidden="true">/</span><span>Page interest</span></div><div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-400/15 text-teal-200"><BarChart3 className="h-6 w-6" /></span><h1 className="font-serif text-4xl font-bold tracking-tight">Page interest</h1></div><p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">See which broad public entry surfaces and Resource Hub landings receive the most aggregate interest, so content planning can focus on real demand.</p></div><Link href="/hubs" className="rounded-xl border border-slate-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/10">Open Support Hubs</Link></div></div></section>
    <section className="mx-auto max-w-6xl px-4 py-8"><div className="rounded-2xl border border-teal-200 bg-teal-50 p-5 text-teal-950"><div className="flex gap-3"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-800" /><div><h2 className="font-bold">Daily aggregate, never visitor analytics</h2><p className="mt-1 text-sm leading-6 text-teal-900">Each entry increments a server-side daily counter for Home, Explore Our Hubs, or one canonical Resource Hub landing. The report never stores names, emails, accounts, IP addresses, session or browser identifiers, full paths, queries, referrers, timestamps, or visitor histories. It is a directional planning signal—not unique visitors, sessions, or a journey/funnel report.</p></div></div></div>
      <div className="mt-6 grid gap-4 sm:grid-cols-3"><article className="rounded-2xl border border-teal-100 bg-teal-50 p-5 text-teal-950"><Eye className="h-5 w-5" /><p className="mt-4 text-3xl font-extrabold tabular-nums">{data?.totalEntries ?? 0}</p><p className="mt-1 text-sm font-bold">Deduplicated page-interest entries</p><p className="mt-1 text-xs text-teal-800">Last {data?.periodDays ?? 90} days</p></article><article className="rounded-2xl border border-blue-100 bg-blue-50 p-5 text-blue-950"><Compass className="h-5 w-5" /><p className="mt-4 text-3xl font-extrabold tabular-nums">{activeHubCount}</p><p className="mt-1 text-sm font-bold">Hub landings with interest</p><p className="mt-1 text-xs text-blue-800">Across the 16 canonical hubs</p></article><article className="rounded-2xl border border-amber-100 bg-amber-50 p-5 text-amber-950"><TrendingUp className="h-5 w-5" /><p className="mt-4 text-3xl font-extrabold tabular-nums">{data?.daily.length ?? 0}</p><p className="mt-1 text-sm font-bold">Days with aggregate entries</p><p className="mt-1 text-xs text-amber-900">No individual viewing history</p></article></div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2"><section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="border-b border-slate-100 px-5 py-5"><h2 className="font-serif text-2xl font-bold text-slate-950">Public entry surfaces</h2><p className="mt-1 text-sm text-slate-600">Broad public surfaces only; no detail, search, private, or admin pages are included.</p></div>{summary.isLoading ? <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-teal-700" /></div> : <ol className="divide-y divide-slate-100">{surfaceRows.map((row) => <BarRow key={row.surface} label={surfaceLabels[row.surface] ?? row.surface} count={row.count} maxCount={maxSurface} />)}</ol>}</section><section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="border-b border-slate-100 px-5 py-5"><h2 className="font-serif text-2xl font-bold text-slate-950">Resource Hub landings</h2><p className="mt-1 text-sm text-slate-600">Ranked daily aggregate entries by canonical hub, for editorial planning only.</p></div>{summary.isLoading ? <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-teal-700" /></div> : !hubRows.length ? <div className="px-6 py-16 text-center"><Compass className="mx-auto h-10 w-10 text-slate-300" /><p className="mt-4 font-bold text-slate-800">No hub-interest entries yet</p><p className="mt-2 text-sm text-slate-600">Results appear after visitors open a canonical Resource Hub landing.</p></div> : <ol className="divide-y divide-slate-100">{hubRows.map((row) => <BarRow key={row.hubId} label={row.hubTitle} count={row.count} maxCount={maxHub} />)}</ol>}</section></div>
    </section>
  </main><Footer /></div>;
}

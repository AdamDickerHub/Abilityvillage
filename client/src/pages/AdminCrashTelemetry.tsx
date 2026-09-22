import { Link } from "wouter";
import { AlertTriangle, CheckCircle2, Clock3, Loader2, RefreshCw, ShieldAlert, TriangleAlert } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";

const sourceLabels: Record<string, string> = {
  "error-boundary": "Page recovery boundary",
  "window-error": "Browser script error",
  "unhandled-rejection": "Unhandled async error",
};

function dateTime(value: Date | string | null | undefined) {
  if (!value) return "—";
  return new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

export default function AdminCrashTelemetry() {
  const { user, loading, isAuthenticated } = useAuth();
  const utils = trpc.useUtils();
  const enabled = isAuthenticated && user?.role === "admin";
  const summary = trpc.clientTelemetry.adminSummary.useQuery(undefined, { enabled });
  const events = trpc.clientTelemetry.adminList.useQuery({ openOnly: false, limit: 50 }, { enabled });
  const acknowledge = trpc.clientTelemetry.acknowledge.useMutation({
    onSuccess: () => {
      void utils.clientTelemetry.adminSummary.invalidate();
      void utils.clientTelemetry.adminList.invalidate();
    },
  });

  if (loading) {
    return <><SEO title="Crash Monitoring — Ability Village" description="Administrator crash monitoring workspace." url="/admin/crash-telemetry" noindex /><div className="min-h-screen bg-slate-50"><Header /><main className="flex min-h-screen items-center justify-center pt-24"><Loader2 className="h-8 w-8 animate-spin text-teal-700" /></main><Footer /></div></>;
  }

  if (!enabled) {
    return <div className="min-h-screen bg-slate-50"><Header /><main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 pt-24 text-center"><ShieldAlert className="h-12 w-12 text-rose-500" /><h1 className="mt-5 font-serif text-3xl font-bold text-slate-950">Administrator access required</h1><p className="mt-3 text-slate-600">Crash reports are restricted to Ability Village administrators.</p><Link href="/" className="mt-6 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800">Return home</Link></main><Footer /></div>;
  }

  const cards = [
    { label: "Unique events", value: summary.data?.uniqueEvents ?? "—", icon: TriangleAlert, tone: "text-rose-700 bg-rose-50 border-rose-100" },
    { label: "Open for review", value: summary.data?.openEvents ?? "—", icon: AlertTriangle, tone: "text-amber-800 bg-amber-50 border-amber-100" },
    { label: "Occurrences", value: summary.data?.occurrences ?? "—", icon: RefreshCw, tone: "text-blue-800 bg-blue-50 border-blue-100" },
    { label: "Seen in 24 hours", value: summary.data?.recentEvents ?? "—", icon: Clock3, tone: "text-teal-800 bg-teal-50 border-teal-100" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <SEO title="Crash Monitoring — Ability Village" description="Administrator crash monitoring workspace." url="/admin/crash-telemetry" noindex />
      <Header />
      <main className="pt-[88px]">
        <section className="border-b border-slate-800 bg-slate-950 px-4 py-10 text-white">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300"><Link href="/admin" className="font-semibold text-teal-200 hover:text-white">Admin dashboard</Link><span aria-hidden="true">/</span><span>Crash monitoring</span></div>
            <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-400/15 text-rose-200"><TriangleAlert className="h-6 w-6" /></span><h1 className="font-serif text-4xl font-bold tracking-tight">Crash monitoring</h1></div><p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">Review sanitized client crash summaries and recurring routes. Reports never include stacks, form entries, account details, query parameters, or visitor identifiers.</p></div><Link href="/admin" className="rounded-xl border border-slate-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/10">Back to admin</Link></div>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-4 py-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map(({ label, value, icon: Icon, tone }) => <article key={label} className={`rounded-2xl border p-5 ${tone}`}><div className="flex items-center justify-between gap-3"><span className="text-sm font-bold">{label}</span><Icon className="h-5 w-5" /></div><p className="mt-4 text-3xl font-extrabold tabular-nums">{value}</p></article>)}
          </div>
          <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" aria-labelledby="crash-list-heading">
            <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between"><div><h2 id="crash-list-heading" className="font-serif text-2xl font-bold text-slate-950">Recent crash events</h2><p className="mt-1 text-sm text-slate-600">A repeated matching error increases its count and reopens it for review.</p></div><button type="button" onClick={() => { void summary.refetch(); void events.refetch(); }} className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50"><RefreshCw className="h-4 w-4" />Refresh</button></div>
            {events.isLoading ? <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-teal-700" /></div> : !events.data?.length ? <div className="px-6 py-16 text-center"><CheckCircle2 className="mx-auto h-11 w-11 text-teal-600" /><h3 className="mt-4 text-lg font-bold text-slate-900">No client crashes reported</h3><p className="mt-2 text-sm text-slate-600">New production errors will appear here as short, redacted summaries.</p></div> : <ul className="divide-y divide-slate-100">{events.data.map(event => <li key={event.id} className="px-5 py-5"><div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><p className="font-mono text-sm font-bold text-slate-950">{event.message}</p>{event.acknowledgedAt ? <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-800">Acknowledged</span> : <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-900">Needs review</span>}</div><dl className="mt-3 grid gap-x-6 gap-y-1 text-sm text-slate-600 sm:grid-cols-2"><div><dt className="inline font-semibold text-slate-700">Route: </dt><dd className="inline font-mono">{event.route}</dd></div><div><dt className="inline font-semibold text-slate-700">Source: </dt><dd className="inline">{sourceLabels[event.errorSource] ?? event.errorSource}</dd></div><div><dt className="inline font-semibold text-slate-700">Occurrences: </dt><dd className="inline">{event.occurrenceCount}</dd></div><div><dt className="inline font-semibold text-slate-700">Last seen: </dt><dd className="inline">{dateTime(event.lastSeenAt)}</dd></div></dl></div>{!event.acknowledgedAt && <button type="button" onClick={() => acknowledge.mutate({ id: event.id })} disabled={acknowledge.isPending} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-teal-200 bg-teal-50 px-3 py-2 text-sm font-bold text-teal-800 hover:bg-teal-100 disabled:opacity-60"><CheckCircle2 className="h-4 w-4" />Acknowledge</button>}</div></li>)}</ul>}
          </section>
        </section>
      </main>
      <Footer />
    </div>
  );
}

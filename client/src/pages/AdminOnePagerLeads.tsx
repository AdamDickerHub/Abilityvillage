import { useMemo, useState } from "react";
import { Link } from "wouter";
import { CheckCircle2, Clock, Loader2, Mail, MessageSquareText, ShieldAlert, UsersRound, XCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import type { OnePagerAudienceKey } from "@shared/onePagerAudiences";

const STATUS_OPTIONS = ["new", "contacted", "closed"] as const;
type LeadStatus = (typeof STATUS_OPTIONS)[number];

const STATUS_LABELS: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  closed: "Closed",
};

const AUDIENCE_LABELS: Record<OnePagerAudienceKey, string> = {
  families: "Families",
  veterans: "Veterans & military families",
  professionals: "Professionals & community partners",
};

function StatusPill({ status }: { status: LeadStatus }) {
  const style = status === "new"
    ? "border-amber-200 bg-amber-50 text-amber-900"
    : status === "contacted"
      ? "border-blue-200 bg-blue-50 text-blue-900"
      : "border-emerald-200 bg-emerald-50 text-emerald-900";
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-bold ${style}`}>{STATUS_LABELS[status]}</span>;
}

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "—";
  return new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

export default function AdminOnePagerLeads() {
  const { user, loading, isAuthenticated } = useAuth();
  const enabled = isAuthenticated && user?.role === "admin";
  const [statusFilter, setStatusFilter] = useState<LeadStatus | "all">("new");
  const [notes, setNotes] = useState<Record<number, string>>({});
  const utils = trpc.useUtils();
  const leads = trpc.onePagerLeads.adminList.useQuery({ status: statusFilter === "all" ? undefined : statusFilter }, { enabled });
  const allLeads = trpc.onePagerLeads.adminList.useQuery(undefined, { enabled });
  const updateLead = trpc.onePagerLeads.adminUpdate.useMutation({ onSuccess: () => utils.onePagerLeads.adminList.invalidate() });
  const visibleLeads = leads.data ?? [];
  const counts = useMemo(() => {
    const rows = allLeads.data ?? [];
    return {
      new: rows.filter(lead => lead.status === "new").length,
      contacted: rows.filter(lead => lead.status === "contacted").length,
      closed: rows.filter(lead => lead.status === "closed").length,
      all: rows.length,
    };
  }, [allLeads.data]);

  const save = (id: number, status: LeadStatus, currentNotes?: string | null) => {
    updateLead.mutate({ id, status, adminNotes: notes[id] ?? currentNotes ?? undefined });
  };

  if (loading) return <><SEO title="Overview Leads — Ability Village" description="Administrator overview lead review." url="/admin/one-pager-leads" noindex /><div className="min-h-screen bg-slate-50"><Header /><main className="flex min-h-screen items-center justify-center pt-24"><Loader2 className="h-8 w-8 animate-spin text-teal-700" /></main><Footer /></div></>;
  if (!enabled) return <div className="min-h-screen bg-slate-50"><Header /><main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 pt-24 text-center"><ShieldAlert className="h-12 w-12 text-rose-500" /><h1 className="mt-5 font-serif text-3xl font-bold text-slate-950">Administrator access required</h1><p className="mt-3 text-slate-600">Overview lead details are private and restricted to Ability Village administrators.</p><Link href="/" className="mt-6 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800">Return home</Link></main><Footer /></div>;

  return (
    <div className="min-h-screen bg-slate-50">
      <SEO title="Overview Leads — Ability Village" description="Private administrator review of tailored overview lead requests." url="/admin/one-pager-leads" noindex />
      <Header />
      <main className="pt-[88px]">
        <section className="border-b border-slate-800 bg-slate-950 px-4 py-10 text-white">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300"><Link href="/admin" className="font-semibold text-teal-200 hover:text-white">Admin dashboard</Link><span aria-hidden="true">/</span><span>Overview leads</span></div>
            <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-400/15 text-teal-200"><UsersRound className="h-6 w-6" /></span><h1 className="font-serif text-4xl font-bold tracking-tight">Overview leads</h1></div>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">Review private requests submitted from the family, Veterans, and professional one-pager pages. Use notes for internal follow-up only.</p>
              </div>
              <Link href="/about/one-pager" className="rounded-xl border border-slate-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/10">Open public overview</Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-8">
          <div className="grid gap-4 sm:grid-cols-4">
            {["new", "contacted", "closed", "all"].map(option => (
              <button key={option} type="button" onClick={() => setStatusFilter(option as LeadStatus | "all")} className={`rounded-2xl border p-4 text-left shadow-sm transition ${statusFilter === option ? "border-teal-600 bg-teal-50 text-teal-950" : "border-slate-200 bg-white text-slate-800 hover:border-teal-200"}`}>
                <p className="text-2xl font-extrabold tabular-nums">{counts[option as keyof typeof counts] ?? 0}</p>
                <p className="mt-1 text-sm font-bold capitalize">{option === "all" ? "All leads" : STATUS_LABELS[option as LeadStatus]}</p>
              </button>
            ))}
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-5 py-5">
              <h2 className="font-serif text-2xl font-bold text-slate-950">Private lead queue</h2>
              <p className="mt-1 text-sm text-slate-600">Names and emails are visible here only for direct follow-up.</p>
            </div>
            {leads.isLoading ? <div className="flex justify-center py-16"><Loader2 className="h-7 w-7 animate-spin text-teal-700" /></div> : !visibleLeads.length ? <div className="px-6 py-16 text-center"><MessageSquareText className="mx-auto h-10 w-10 text-slate-300" /><p className="mt-4 font-bold text-slate-800">No leads in this view</p><p className="mt-2 text-sm text-slate-600">New requests will appear here after visitors submit the one-pager forms.</p></div> : <div className="divide-y divide-slate-100">{visibleLeads.map(lead => (
              <article key={lead.id} className="grid gap-5 px-5 py-5 lg:grid-cols-[1fr_20rem]">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2"><StatusPill status={lead.status as LeadStatus} /><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">{AUDIENCE_LABELS[lead.audience as OnePagerAudienceKey]}</span><span className="text-xs text-slate-500">Submitted {formatDate(lead.createdAt)}</span></div>
                  <h3 className="mt-3 text-xl font-bold text-slate-950">{lead.name}</h3>
                  <div className="mt-2 flex flex-wrap gap-3 text-sm text-slate-600"><a href={`mailto:${lead.email}`} className="inline-flex items-center gap-1 font-semibold text-teal-800 hover:underline"><Mail className="h-4 w-4" />{lead.email}</a>{lead.organization && <span>{lead.organization}</span>}</div>
                  {lead.message && <p className="mt-4 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700">{lead.message}</p>}
                  <p className="mt-3 text-xs text-slate-500">Consent recorded {formatDate(lead.consentedAt)}.</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <label className="text-xs font-bold uppercase tracking-wide text-slate-600">Private admin notes<textarea value={notes[lead.id] ?? lead.adminNotes ?? ""} onChange={event => setNotes(current => ({ ...current, [lead.id]: event.target.value }))} rows={4} className="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm normal-case tracking-normal text-slate-900 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100" /></label>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button type="button" onClick={() => save(lead.id, "contacted", lead.adminNotes)} disabled={updateLead.isPending} className="inline-flex items-center gap-1 rounded-lg bg-blue-700 px-3 py-2 text-xs font-bold text-white hover:bg-blue-800 disabled:opacity-60"><Clock className="h-3.5 w-3.5" />Mark contacted</button>
                    <button type="button" onClick={() => save(lead.id, "closed", lead.adminNotes)} disabled={updateLead.isPending} className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-800 disabled:opacity-60"><CheckCircle2 className="h-3.5 w-3.5" />Close</button>
                    {lead.status !== "new" && <button type="button" onClick={() => save(lead.id, "new", lead.adminNotes)} disabled={updateLead.isPending} className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-60"><XCircle className="h-3.5 w-3.5" />Reopen</button>}
                  </div>
                </div>
              </article>
            ))}</div>}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

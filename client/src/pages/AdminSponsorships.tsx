import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { Link } from "wouter";
import { toast } from "sonner";
import { CheckCircle2, CircleDollarSign, Clock3, Download, Search, ShieldCheck, XCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

function money(cents: number, currency = "usd") {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: currency.toUpperCase(), maximumFractionDigits: 0 }).format(cents / 100);
}

const STATUS_OPTIONS = [
  { value: "all", label: "All statuses" },
  { value: "pending_approval", label: "Pending approval" },
  { value: "purchased", label: "Purchased" },
  { value: "pending_payment", label: "Pending payment" },
  { value: "draft", label: "Draft" },
  { value: "approved", label: "Approved" },
  { value: "active", label: "Active" },
  { value: "paused", label: "Paused" },
  { value: "rejected", label: "Rejected" },
  { value: "cancelled", label: "Cancelled" },
] as const;

function statusMeta(status: string) {
  const normalized = status.toLowerCase();
  const styles: Record<string, string> = {
    pending_approval: "bg-amber-100 text-amber-900 ring-amber-200",
    purchased: "bg-sky-100 text-sky-900 ring-sky-200",
    pending_payment: "bg-violet-100 text-violet-900 ring-violet-200",
    draft: "bg-slate-100 text-slate-700 ring-slate-200",
    approved: "bg-emerald-100 text-emerald-900 ring-emerald-200",
    active: "bg-teal-100 text-teal-900 ring-teal-200",
    paused: "bg-orange-100 text-orange-900 ring-orange-200",
    rejected: "bg-rose-100 text-rose-900 ring-rose-200",
    cancelled: "bg-red-100 text-red-900 ring-red-200",
  };
  return { label: normalized.replaceAll("_", " "), className: styles[normalized] ?? "bg-slate-100 text-slate-700 ring-slate-200" };
}

function csvCell(value: unknown) {
  const text = String(value ?? "").replaceAll('"', '""');
  return `"${text}"`;
}

export default function AdminSponsorships() {
  const { user, loading } = useAuth();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [rejectionTarget, setRejectionTarget] = useState<any | null>(null);
  const [rejectionNote, setRejectionNote] = useState("");
  const campaigns = trpc.sponsorship.adminCampaigns.useQuery(undefined, { enabled: user?.role === "admin" });
  const review = trpc.sponsorship.adminReviewCampaign.useMutation({
    onSuccess: async () => {
      await campaigns.refetch();
      toast.success("Sponsorship decision saved.");
      setRejectionTarget(null);
      setRejectionNote("");
    },
    onError: error => toast.error(error.message),
  });

  const rows = campaigns.data ?? [];
  const pending = rows.filter((row: any) => ["purchased", "pending_approval"].includes(String(row.status)));
  const filteredRows = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();
    return rows.filter((row: any) => {
      const matchesStatus = statusFilter === "all" || String(row.status) === statusFilter;
      if (!matchesStatus) return false;
      if (!searchTerm) return true;
      return [row.id, row.name, row.organization_name, row.contact_name, row.contact_email, row.placements, row.status]
        .some(value => String(value ?? "").toLowerCase().includes(searchTerm));
    });
  }, [rows, search, statusFilter]);

  const exportFilteredCsv = () => {
    const headers = ["Campaign ID", "Campaign", "Status", "Organization", "Contact", "Email", "Placements", "Quote", "Currency", "Created", "Reviewed"];
    const values = filteredRows.map((campaign: any) => [
      campaign.id,
      campaign.name,
      statusMeta(String(campaign.status)).label,
      campaign.organization_name,
      campaign.contact_name,
      campaign.contact_email,
      campaign.placements,
      Number(campaign.quote_cents || 0) / 100,
      String(campaign.currency || "usd").toUpperCase(),
      campaign.created_at ? new Date(campaign.created_at).toISOString() : "",
      campaign.reviewed_at ? new Date(campaign.reviewed_at).toISOString() : "",
    ]);
    const csv = [headers, ...values].map(row => row.map(csvCell).join(",")).join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `ability-village-sponsorship-campaigns-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${filteredRows.length} campaign${filteredRows.length === 1 ? "" : "s"} to CSV.`);
  };

  useEffect(() => {
    if (!rejectionTarget) setRejectionNote("");
  }, [rejectionTarget]);

  if (loading) return <div className="min-h-screen bg-slate-50" />;
  if (user?.role !== "admin") return <><Header /><main className="container min-h-[60vh] pt-32"><h1 className="text-3xl font-bold">Administrator access required</h1><p className="mt-3 text-slate-600">Sponsorship approval controls are restricted to AbilityVillage administrators.</p></main><Footer /></>;

  return <div className="min-h-screen bg-slate-50">
    <SEO title="Sponsorship Approvals — AbilityVillage Admin" description="Private sponsor campaign review workspace." url="/admin/sponsorships" />
    <Header />
    <main className="container pt-32 pb-16">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div><p className="text-sm font-bold uppercase tracking-[.16em] text-teal-700">Administrator workspace</p><h1 className="mt-2 text-4xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Sponsorship approvals</h1><p className="mt-3 max-w-2xl text-slate-600">Checkout never activates a campaign automatically. Review the sponsor, placement choices, creative, and relevance before approving any public display.</p></div>
        <Link href="/admin" className="inline-flex rounded-xl border border-teal-700 bg-white px-4 py-2.5 text-sm font-bold text-teal-800">Back to Admin Dashboard</Link>
      </div>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 shadow-sm"><Clock3 className="h-6 w-6 text-orange-600" /><p className="mt-3 text-3xl font-bold">{pending.length}</p><p className="text-sm text-slate-600">Awaiting review</p></div>
        <div className="rounded-2xl bg-white p-5 shadow-sm"><CircleDollarSign className="h-6 w-6 text-teal-700" /><p className="mt-3 text-3xl font-bold">{rows.length}</p><p className="text-sm text-slate-600">Campaign records</p></div>
        <div className="rounded-2xl bg-white p-5 shadow-sm"><ShieldCheck className="h-6 w-6 text-indigo-700" /><p className="mt-3 text-sm font-bold">Approval-first</p><p className="mt-1 text-sm text-slate-600">No public display before your decision.</p></div>
      </section>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" aria-label="Campaign list controls">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
          <label className="block flex-1"><span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Search campaigns</span><span className="relative block"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Campaign, sponsor, contact, placement, or status" className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100" /></span></label>
          <label className="block lg:w-56"><span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Campaign status</span><select value={statusFilter} onChange={event => setStatusFilter(event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100">{STATUS_OPTIONS.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>
          <button type="button" onClick={exportFilteredCsv} disabled={filteredRows.length === 0} className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"><Download className="h-4 w-4" />Export to CSV</button>
        </div>
        <p className="mt-3 text-sm text-slate-600">Showing <strong>{filteredRows.length}</strong> of <strong>{rows.length}</strong> campaign records. CSV export respects the current search and status filter.</p>
      </section>

      <section className="mt-4 space-y-4" aria-live="polite">
        {campaigns.isLoading ? <div className="rounded-2xl bg-white p-8 text-slate-500">Loading private campaign records…</div> : rows.length === 0 ? <div className="rounded-2xl bg-white p-8 text-slate-500">No sponsorship campaigns have been created yet.</div> : filteredRows.length === 0 ? <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center"><Search className="mx-auto h-8 w-8 text-slate-300" /><p className="mt-3 font-semibold text-slate-700">No campaigns match this search or status filter.</p><button type="button" onClick={() => { setSearch(""); setStatusFilter("all"); }} className="mt-3 text-sm font-bold text-teal-800 underline">Clear filters</button></div> : filteredRows.map((campaign: any) => {
          const actionable = ["purchased", "pending_approval"].includes(String(campaign.status));
          const badge = statusMeta(String(campaign.status));
          return <article key={campaign.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><span className={`rounded-full px-2.5 py-1 text-xs font-bold capitalize ring-1 ${badge.className}`}>{badge.label}</span><span className="text-xs text-slate-500">Campaign #{campaign.id}</span></div><h2 className="mt-3 text-xl font-bold text-slate-950">{campaign.name}</h2><p className="mt-1 text-sm text-slate-600"><strong>{campaign.organization_name}</strong> · {campaign.contact_name} · {campaign.contact_email}</p><p className="mt-3 text-sm leading-6 text-slate-700"><strong>Selected placements:</strong> {campaign.placements || "No placements recorded"}</p><p className="mt-2 text-sm text-slate-700"><strong>Paid or quoted:</strong> {money(Number(campaign.quote_cents || 0), String(campaign.currency || "usd"))}</p>{campaign.admin_notes && <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-700"><strong>Decision note:</strong> {campaign.admin_notes}</p>}</div>{actionable && <div className="flex shrink-0 flex-wrap gap-2"><button onClick={() => review.mutate({ campaignId: Number(campaign.id), decision: "approve" })} disabled={review.isPending} className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-60"><CheckCircle2 className="h-4 w-4" />Approve</button><button onClick={() => setRejectionTarget(campaign)} disabled={review.isPending} className="inline-flex items-center gap-2 rounded-xl border border-red-300 px-4 py-2.5 text-sm font-bold text-red-700 disabled:opacity-60"><XCircle className="h-4 w-4" />Reject</button></div>}</div></article>;
        })}
      </section>
    </main>

    <Dialog open={!!rejectionTarget} onOpenChange={open => { if (!open) setRejectionTarget(null); }}><DialogContent><DialogHeader><DialogTitle>Reject sponsorship campaign</DialogTitle><DialogDescription>Add a private reason before rejecting {rejectionTarget?.name ? `“${rejectionTarget.name}”` : "this campaign"}. The note is stored with the decision.</DialogDescription></DialogHeader><label className="text-sm font-semibold text-slate-800">Rejection note<textarea value={rejectionNote} onChange={event => setRejectionNote(event.target.value)} className="mt-2 min-h-28 w-full rounded-lg border border-slate-300 p-3 text-sm font-normal text-slate-800 outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-100" placeholder="Explain why this campaign was rejected." maxLength={3000} autoFocus /></label><DialogFooter><button type="button" onClick={() => setRejectionTarget(null)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700">Cancel</button><button type="button" disabled={!rejectionNote.trim() || review.isPending} onClick={() => review.mutate({ campaignId: Number(rejectionTarget.id), decision: "reject", adminNotes: rejectionNote.trim() })} className="rounded-lg bg-rose-700 px-4 py-2 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">Confirm rejection</button></DialogFooter></DialogContent></Dialog>
    <Footer />
  </div>;
}

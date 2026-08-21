import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { Link } from "wouter";
import { toast } from "sonner";
import { CheckCircle2, ChevronLeft, ChevronRight, CircleDollarSign, Clock3, Download, Eye, Search, ShieldCheck, Square, XCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const PAGE_SIZE = 12;

function money(cents: number, currency = "usd") {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: currency.toUpperCase(), maximumFractionDigits: 0 }).format(cents / 100);
}

function readableDate(value: unknown) {
  if (!value) return "Not recorded";
  const date = new Date(String(value));
  return Number.isNaN(date.getTime()) ? "Not recorded" : date.toLocaleString();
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

function isActionable(campaign: any) {
  return ["purchased", "pending_approval"].includes(String(campaign.status));
}

export default function AdminSponsorships() {
  const { user, loading } = useAuth();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [detailTarget, setDetailTarget] = useState<any | null>(null);
  const [rejectionTarget, setRejectionTarget] = useState<any | null>(null);
  const [bulkRejectOpen, setBulkRejectOpen] = useState(false);
  const [rejectionNote, setRejectionNote] = useState("");
  const campaigns = trpc.sponsorship.adminCampaigns.useQuery(undefined, { enabled: user?.role === "admin" });
  const details = trpc.sponsorship.adminCampaignDetails.useQuery({ campaignId: Number(detailTarget?.id ?? 1) }, { enabled: !!detailTarget && user?.role === "admin" });
  const review = trpc.sponsorship.adminReviewCampaign.useMutation({
    onSuccess: async () => {
      await campaigns.refetch();
      toast.success("Sponsorship decision saved.");
      setRejectionTarget(null);
      setRejectionNote("");
    },
    onError: error => toast.error(error.message),
  });
  const bulkReview = trpc.sponsorship.adminBulkReviewCampaigns.useMutation({
    onSuccess: async result => {
      await campaigns.refetch();
      setSelectedIds([]);
      setBulkRejectOpen(false);
      setRejectionNote("");
      toast.success(`${result.count} campaign${result.count === 1 ? "" : "s"} ${result.status}.`);
    },
    onError: error => toast.error(error.message),
  });

  const rows = campaigns.data ?? [];
  const pending = rows.filter((row: any) => isActionable(row));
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
  const totalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE));
  const page = Math.min(currentPage, totalPages);
  const paginatedRows = filteredRows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const actionablePageIds = paginatedRows.filter(isActionable).map((campaign: any) => Number(campaign.id));
  const allVisibleActionableSelected = actionablePageIds.length > 0 && actionablePageIds.every(id => selectedIds.includes(id));
  const rejectionDialogOpen = !!rejectionTarget || bulkRejectOpen;

  const exportFilteredCsv = () => {
    const headers = ["Campaign ID", "Campaign", "Status", "Organization", "Contact", "Email", "Placements", "Quote", "Currency", "Created", "Reviewed"];
    const values = filteredRows.map((campaign: any) => [
      campaign.id, campaign.name, statusMeta(String(campaign.status)).label, campaign.organization_name, campaign.contact_name, campaign.contact_email,
      campaign.placements, Number(campaign.quote_cents || 0) / 100, String(campaign.currency || "usd").toUpperCase(),
      campaign.created_at ? new Date(campaign.created_at).toISOString() : "", campaign.reviewed_at ? new Date(campaign.reviewed_at).toISOString() : "",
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

  const toggleCampaign = (campaignId: number) => setSelectedIds(current => current.includes(campaignId) ? current.filter(id => id !== campaignId) : [...current, campaignId]);
  const toggleVisibleActionables = () => setSelectedIds(current => allVisibleActionableSelected ? current.filter(id => !actionablePageIds.includes(id)) : Array.from(new Set([...current, ...actionablePageIds])));

  useEffect(() => { setCurrentPage(1); }, [search, statusFilter]);
  useEffect(() => { if (currentPage > totalPages) setCurrentPage(totalPages); }, [currentPage, totalPages]);
  useEffect(() => { setSelectedIds(current => current.filter(id => rows.some((campaign: any) => Number(campaign.id) === id && isActionable(campaign)))); }, [rows]);
  useEffect(() => { if (!rejectionDialogOpen) setRejectionNote(""); }, [rejectionDialogOpen]);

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

      {selectedIds.length > 0 && <section className="mt-4 flex flex-col gap-3 rounded-2xl border border-teal-200 bg-teal-50 p-4 sm:flex-row sm:items-center sm:justify-between" aria-label="Bulk sponsorship campaign actions"><p className="text-sm font-semibold text-teal-950"><strong>{selectedIds.length}</strong> awaiting-approval campaign{selectedIds.length === 1 ? "" : "s"} selected.</p><div className="flex flex-wrap gap-2"><button type="button" disabled={bulkReview.isPending} onClick={() => bulkReview.mutate({ campaignIds: selectedIds, decision: "approve" })} className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-3.5 py-2 text-sm font-bold text-white disabled:opacity-50"><CheckCircle2 className="h-4 w-4" />Approve selected</button><button type="button" disabled={bulkReview.isPending} onClick={() => setBulkRejectOpen(true)} className="inline-flex items-center gap-2 rounded-xl border border-rose-300 bg-white px-3.5 py-2 text-sm font-bold text-rose-800 disabled:opacity-50"><XCircle className="h-4 w-4" />Reject selected</button><button type="button" onClick={() => setSelectedIds([])} className="rounded-xl px-3.5 py-2 text-sm font-bold text-teal-800 underline">Clear</button></div></section>}

      <section className="mt-4 space-y-4" aria-live="polite">
        {campaigns.isLoading ? <div className="rounded-2xl bg-white p-8 text-slate-500">Loading private campaign records…</div> : rows.length === 0 ? <div className="rounded-2xl bg-white p-8 text-slate-500">No sponsorship campaigns have been created yet.</div> : filteredRows.length === 0 ? <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center"><Search className="mx-auto h-8 w-8 text-slate-300" /><p className="mt-3 font-semibold text-slate-700">No campaigns match this search or status filter.</p><button type="button" onClick={() => { setSearch(""); setStatusFilter("all"); }} className="mt-3 text-sm font-bold text-teal-800 underline">Clear filters</button></div> : <>
          {actionablePageIds.length > 0 && <div className="flex items-center gap-2 px-1 text-sm text-slate-600"><button type="button" onClick={toggleVisibleActionables} className="inline-flex items-center gap-2 font-semibold text-teal-800 hover:text-teal-950" aria-pressed={allVisibleActionableSelected}>{allVisibleActionableSelected ? <CheckCircle2 className="h-4 w-4" /> : <Square className="h-4 w-4" />}{allVisibleActionableSelected ? "Clear page selection" : "Select all awaiting-approval campaigns on this page"}</button></div>}
          {paginatedRows.map((campaign: any) => {
            const actionable = isActionable(campaign);
            const badge = statusMeta(String(campaign.status));
            const selected = selectedIds.includes(Number(campaign.id));
            return <article key={campaign.id} className={`rounded-2xl border bg-white p-6 shadow-sm ${selected ? "border-teal-400 ring-2 ring-teal-100" : "border-slate-200"}`}><div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2">{actionable && <label className="inline-flex cursor-pointer items-center gap-2 rounded-md px-1 py-1 text-xs font-bold text-teal-800"><input type="checkbox" checked={selected} onChange={() => toggleCampaign(Number(campaign.id))} className="h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600" aria-label={`Select campaign ${campaign.name} for bulk review`} />Select</label>}<span className={`rounded-full px-2.5 py-1 text-xs font-bold capitalize ring-1 ${badge.className}`}>{badge.label}</span><span className="text-xs text-slate-500">Campaign #{campaign.id}</span></div><h2 className="mt-3 text-xl font-bold text-slate-950">{campaign.name}</h2><p className="mt-1 text-sm text-slate-600"><strong>{campaign.organization_name}</strong> · {campaign.contact_name} · {campaign.contact_email}</p><p className="mt-3 text-sm leading-6 text-slate-700"><strong>Selected placements:</strong> {campaign.placements || "No placements recorded"}</p><p className="mt-2 text-sm text-slate-700"><strong>Paid or quoted:</strong> {money(Number(campaign.quote_cents || 0), String(campaign.currency || "usd"))}</p>{campaign.admin_notes && <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-700"><strong>Decision note:</strong> {campaign.admin_notes}</p>}</div><div className="flex shrink-0 flex-wrap gap-2"><button type="button" onClick={() => setDetailTarget(campaign)} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-bold text-slate-700 hover:border-teal-600 hover:text-teal-800"><Eye className="h-4 w-4" />View details</button>{actionable && <><button onClick={() => review.mutate({ campaignId: Number(campaign.id), decision: "approve" })} disabled={review.isPending} className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-3.5 py-2 text-sm font-bold text-white disabled:opacity-60"><CheckCircle2 className="h-4 w-4" />Approve</button><button onClick={() => setRejectionTarget(campaign)} disabled={review.isPending} className="inline-flex items-center gap-2 rounded-xl border border-red-300 px-3.5 py-2 text-sm font-bold text-red-700 disabled:opacity-60"><XCircle className="h-4 w-4" />Reject</button></>}</div></div></article>;
          })}
          <nav className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between" aria-label="Sponsorship campaign pagination"><p className="text-sm text-slate-600">Page <strong>{page}</strong> of <strong>{totalPages}</strong> · displaying {paginatedRows.length} campaign{paginatedRows.length === 1 ? "" : "s"} per page</p><div className="flex gap-2"><button type="button" disabled={page === 1} onClick={() => setCurrentPage(page - 1)} className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"><ChevronLeft className="h-4 w-4" />Previous</button><button type="button" disabled={page === totalPages} onClick={() => setCurrentPage(page + 1)} className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-50">Next<ChevronRight className="h-4 w-4" /></button></div></nav>
        </>}
      </section>
    </main>

    <Dialog open={!!detailTarget} onOpenChange={open => { if (!open) setDetailTarget(null); }}><DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-3xl"><DialogHeader><DialogTitle>Campaign details</DialogTitle><DialogDescription>Private sponsor, placement, payment, and moderation information for this campaign.</DialogDescription></DialogHeader>{details.isLoading ? <p className="py-8 text-sm text-slate-500">Loading private campaign details…</p> : details.data ? <CampaignDetails data={details.data} /> : <p className="py-8 text-sm text-rose-700">Campaign details could not be loaded.</p>}<DialogFooter><button type="button" onClick={() => setDetailTarget(null)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700">Close</button></DialogFooter></DialogContent></Dialog>
    <Dialog open={rejectionDialogOpen} onOpenChange={open => { if (!open) { setRejectionTarget(null); setBulkRejectOpen(false); } }}><DialogContent><DialogHeader><DialogTitle>{bulkRejectOpen ? "Reject selected sponsorship campaigns" : "Reject sponsorship campaign"}</DialogTitle><DialogDescription>{bulkRejectOpen ? `Add one private reason that will be stored with all ${selectedIds.length} selected campaign decisions.` : `Add a private reason before rejecting ${rejectionTarget?.name ? `“${rejectionTarget.name}”` : "this campaign"}. The note is stored with the decision.`}</DialogDescription></DialogHeader><label className="text-sm font-semibold text-slate-800">Rejection note<textarea value={rejectionNote} onChange={event => setRejectionNote(event.target.value)} className="mt-2 min-h-28 w-full rounded-lg border border-slate-300 p-3 text-sm font-normal text-slate-800 outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-100" placeholder="Explain why this campaign was rejected." maxLength={3000} autoFocus /></label><DialogFooter><button type="button" onClick={() => { setRejectionTarget(null); setBulkRejectOpen(false); }} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700">Cancel</button><button type="button" disabled={!rejectionNote.trim() || review.isPending || bulkReview.isPending} onClick={() => bulkRejectOpen ? bulkReview.mutate({ campaignIds: selectedIds, decision: "reject", adminNotes: rejectionNote.trim() }) : review.mutate({ campaignId: Number(rejectionTarget.id), decision: "reject", adminNotes: rejectionNote.trim() })} className="rounded-lg bg-rose-700 px-4 py-2 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">Confirm rejection</button></DialogFooter></DialogContent></Dialog>
    <Footer />
  </div>;
}

function CampaignDetails({ data }: { data: any }) {
  const { campaign, placements } = data;
  const badge = statusMeta(String(campaign.status));
  return <div className="space-y-6 text-sm text-slate-700"><section><div className="flex flex-wrap items-center gap-2"><span className={`rounded-full px-2.5 py-1 text-xs font-bold capitalize ring-1 ${badge.className}`}>{badge.label}</span><span className="text-xs text-slate-500">Campaign #{campaign.id}</span></div><h3 className="mt-3 text-xl font-bold text-slate-950">{campaign.name}</h3><dl className="mt-4 grid gap-3 sm:grid-cols-2"><Detail label="Quoted amount" value={money(Number(campaign.quote_cents || 0), String(campaign.currency || "usd"))} /><Detail label="Billing period" value={`${campaign.billing_months ?? 1} month${Number(campaign.billing_months ?? 1) === 1 ? "" : "s"}`} /><Detail label="Created" value={readableDate(campaign.created_at)} /><Detail label="Reviewed" value={readableDate(campaign.reviewed_at)} /><Detail label="Requested end" value={readableDate(campaign.requested_end_at)} /><Detail label="Discount code" value={campaign.discount_code || "None"} /></dl>{campaign.admin_notes && <div className="mt-4 rounded-xl bg-slate-50 p-4"><p className="font-bold text-slate-900">Private moderation note</p><p className="mt-1 whitespace-pre-wrap leading-6">{campaign.admin_notes}</p></div>}</section><section className="border-t border-slate-200 pt-5"><h4 className="font-bold text-slate-950">Sponsor contact</h4><dl className="mt-3 grid gap-3 sm:grid-cols-2"><Detail label="Organization" value={campaign.organization_name} /><Detail label="Contact" value={campaign.contact_name} /><Detail label="Email" value={campaign.contact_email} /><Detail label="Country" value={campaign.country} /><Detail label="Phone" value={campaign.phone || "Not supplied"} /><Detail label="Website" value={campaign.website_url || "Not supplied"} /></dl>{campaign.description && <p className="mt-4 rounded-xl bg-slate-50 p-4 leading-6"><strong>Organization description:</strong> {campaign.description}</p>}</section><section className="border-t border-slate-200 pt-5"><h4 className="font-bold text-slate-950">Selected placement details</h4><div className="mt-3 space-y-3">{placements.length === 0 ? <p className="text-slate-500">No placement records were found.</p> : placements.map((placement: any) => <div key={placement.id} className="rounded-xl border border-slate-200 p-4"><div className="flex flex-wrap items-center gap-2"><p className="font-bold text-slate-900">{placement.inventory_label}</p><span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700">{String(placement.status).replaceAll("_", " ")}</span></div><p className="mt-1 text-slate-600">{placement.inventory_description || placement.target_path}</p><p className="mt-2 text-xs text-slate-500">{placement.placement_type?.replaceAll("_", " ")} · {placement.target_path}</p>{placement.headline && <p className="mt-3"><strong>Creative headline:</strong> {placement.headline}</p>}{placement.short_description && <p className="mt-1"><strong>Creative text:</strong> {placement.short_description}</p>}{placement.admin_notes && <p className="mt-3 rounded-lg bg-slate-50 p-3"><strong>Placement note:</strong> {placement.admin_notes}</p>}</div>)}</div></section></div>;
}

function Detail({ label, value }: { label: string; value: unknown }) {
  return <div><dt className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</dt><dd className="mt-1 break-words font-medium text-slate-900">{String(value || "Not supplied")}</dd></div>;
}

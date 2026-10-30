import { useEffect, useMemo, useState } from "react";
import { Link, useSearch } from "wouter";
import { AlertTriangle, CheckCircle2, ChevronLeft, ClipboardCheck, ExternalLink, FileCheck2, Loader2, ShieldCheck, Stethoscope, XCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";

const candidateStatuses = [
  "intake_only",
  "needs_follow_up",
  "substantiated_for_draft",
  "not_substantiated",
  "do_not_publish",
  "ready_for_final_approval",
  "published",
  "unpublished",
] as const;

type CandidateStatus = (typeof candidateStatuses)[number];
type DisplayStatus = CandidateStatus | "all";
type EvidenceStatus = "intake_only" | "needs_follow_up" | "substantiated_for_draft" | "not_substantiated" | "do_not_publish";
const sourceStatusFieldKeys = ["special_needs", "new_patients", "waitlist", "hygienist", "accessibility", "sedation", "hospital_privileges"] as const;

const candidateLabels: Record<CandidateStatus, string> = {
  intake_only: "Intake only",
  needs_follow_up: "Needs follow-up",
  substantiated_for_draft: "Substantiated for private draft",
  not_substantiated: "Not substantiated",
  do_not_publish: "Do not publish",
  ready_for_final_approval: "Ready for final approval",
  published: "Published",
  unpublished: "Unpublished",
};

const candidateTone: Record<CandidateStatus, string> = {
  intake_only: "border-slate-200 bg-slate-100 text-slate-800",
  needs_follow_up: "border-amber-200 bg-amber-50 text-amber-900",
  substantiated_for_draft: "border-sky-200 bg-sky-50 text-sky-900",
  not_substantiated: "border-red-200 bg-red-50 text-red-900",
  do_not_publish: "border-rose-300 bg-rose-50 text-rose-900",
  ready_for_final_approval: "border-violet-200 bg-violet-50 text-violet-900",
  published: "border-emerald-200 bg-emerald-50 text-emerald-900",
  unpublished: "border-slate-300 bg-slate-100 text-slate-700",
};

const evidenceLabels: Record<EvidenceStatus, string> = {
  intake_only: "Intake only",
  needs_follow_up: "Needs follow-up",
  substantiated_for_draft: "Substantiated for private draft",
  not_substantiated: "Not substantiated",
  do_not_publish: "Do not publish",
};

const evidenceTone: Record<EvidenceStatus, string> = {
  intake_only: "border-slate-200 bg-slate-100 text-slate-800",
  needs_follow_up: "border-amber-200 bg-amber-50 text-amber-900",
  substantiated_for_draft: "border-sky-200 bg-sky-50 text-sky-900",
  not_substantiated: "border-red-200 bg-red-50 text-red-900",
  do_not_publish: "border-rose-300 bg-rose-50 text-rose-900",
};

function dateLabel(value: unknown) {
  if (!value) return "—";
  const date = new Date(value as string | Date);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

function claimLabel(value: unknown) {
  const labels: Record<string, string> = {
    reported_yes: "Source reported yes",
    reported_no: "Source reported no",
    not_mentioned: "Not mentioned on reviewed source",
    not_verified: "Not verified",
    requires_confirmation: "Requires confirmation",
  };
  return labels[String(value)] ?? "Not verified";
}

function parseList(value: unknown): string[] {
  if (Array.isArray(value)) return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
  if (typeof value !== "string" || !value.trim()) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string" && item.trim().length > 0) : [];
  } catch {
    return [];
  }
}

export default function AdminNewYorkDentalCandidates() {
  const { user, loading } = useAuth();
  const isAdmin = user?.role === "admin";
  const search = useSearch();
  const requestedCandidateId = Number(new URLSearchParams(search).get("candidate"));
  const [status, setStatus] = useState<DisplayStatus>("intake_only");
  const [query, setQuery] = useState("");
  const [offset, setOffset] = useState(0);
  const [selectedId, setSelectedId] = useState<number | null>(() => Number.isInteger(requestedCandidateId) && requestedCandidateId > 0 ? requestedCandidateId : null);
  const isFocusedCandidate = Number.isInteger(requestedCandidateId) && requestedCandidateId > 0;
  const summary = trpc.dentistryReview.adminSummary.useQuery(undefined, { enabled: isAdmin });
  const list = trpc.dentistryReview.adminListCandidates.useQuery({ status, query: query.trim() || undefined, offset, limit: 20 }, { enabled: isAdmin });

  if (loading) return <LoadingShell />;
  if (!isAdmin) return <AccessRequired />;

  const records = list.data?.records ?? [];
  const total = list.data?.total ?? 0;
  return <div className="min-h-screen bg-slate-50"><SEO title="New York Dentistry Review — Ability Village Admin" description="Private source-evidence review workspace for New York dentistry candidates." noindex url="/admin/dental-candidates/new-york" /><Header /><main className="pb-16 pt-28"><div className="container max-w-7xl"><Link href="/admin" className="inline-flex items-center gap-1 text-sm font-bold text-teal-800 underline underline-offset-4"><ChevronLeft className="h-4 w-4" />Admin Dashboard</Link>
    <section className="mt-5 rounded-2xl bg-slate-950 px-6 py-8 text-white sm:px-8"><div className="flex flex-wrap items-start justify-between gap-5"><div><p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-teal-200"><ShieldCheck className="h-4 w-4" />Private evidence review</p><h1 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">New York dentistry candidates</h1><p className="mt-3 max-w-3xl text-sm leading-6 text-slate-200">This workspace is deliberately private. A candidate, source capture, or review decision does not contact a practice, establish clinical fit, or create a public listing. A final approver must make a separate explicit publication decision.</p></div><div className="max-w-sm rounded-xl border border-amber-200/30 bg-amber-300/10 p-4 text-sm leading-6 text-amber-50"><p className="font-bold">Firebase intake remains private; application intake is disabled</p><p className="mt-1 text-amber-50/90">A small manual administrator-console intake set is stored privately in Firebase. Direct browser access remains denied and this application has no hosted workload identity, so this workspace does not read or write Firestore.</p></div></div><div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8"><Metric label="Intake" value={summary.data?.intakeOnly ?? 0} /><Metric label="Follow-up" value={summary.data?.followUp ?? 0} /><Metric label="Substantiated" value={summary.data?.substantiated ?? 0} /><Metric label="Do not publish" value={summary.data?.doNotPublish ?? 0} /><Metric label="Ready" value={summary.data?.ready ?? 0} /><Metric label="Published" value={summary.data?.published ?? 0} /><Metric label="Total" value={summary.data?.total ?? 0} /><Metric label="Evidence review" value={summary.data?.evidenceNeedingReview ?? 0} /></div></section>
    <section className="mt-7 grid gap-7"><div className={isFocusedCandidate ? "hidden" : "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"}><div className="flex flex-wrap items-end justify-between gap-4"><div><h2 className="text-xl font-bold text-slate-950">Private candidate queue</h2><p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">Filter candidates by review state. The facility ZIP is an internal deduplication key; it is not public-search data.</p></div><div className="flex flex-wrap gap-3"><label className="block text-sm font-bold text-slate-700"><span className="sr-only">Candidate status</span><select value={status} onChange={event => { setStatus(event.target.value as DisplayStatus); setOffset(0); setSelectedId(null); }} className="mt-1 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800"><option value="intake_only">Intake only</option><option value="needs_follow_up">Needs follow-up</option><option value="substantiated_for_draft">Substantiated</option><option value="not_substantiated">Not substantiated</option><option value="do_not_publish">Do not publish</option><option value="ready_for_final_approval">Ready for final approval</option><option value="published">Published</option><option value="unpublished">Unpublished</option><option value="all">All states</option></select></label><label className="block text-sm font-bold text-slate-700"><span className="sr-only">Find a private candidate</span><input value={query} onChange={event => { setQuery(event.target.value); setOffset(0); }} placeholder="Name, city, or ZIP" className="mt-1 w-48 max-w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm" /></label></div></div>
      {list.isLoading ? <div className="flex justify-center py-16"><Loader2 className="h-7 w-7 animate-spin text-teal-700" /></div> : records.length === 0 ? <EmptyQueue status={status} /> : <div className="mt-5 space-y-3">{records.map((record: any) => <CandidateRow key={record.id} record={record} selected={selectedId === Number(record.id)} onSelect={() => setSelectedId(Number(record.id))} />)}</div>}
      <div className="mt-6 flex items-center justify-between gap-4 text-sm"><span className="text-slate-600">{total.toLocaleString()} private candidates</span><div className="flex gap-2"><button type="button" disabled={offset === 0} onClick={() => setOffset(Math.max(0, offset - 20))} className="rounded-lg border border-slate-300 px-3 py-2 font-bold text-slate-800 disabled:opacity-40">Previous</button><button type="button" disabled={offset + 20 >= total} onClick={() => setOffset(offset + 20)} className="rounded-lg border border-slate-300 px-3 py-2 font-bold text-slate-800 disabled:opacity-40">Next</button></div></div>
    </div><CandidateDetails candidateId={selectedId} /></section>
  </div></main><Footer /></div>;
}

function CandidateRow({ record, selected, onSelect }: { record: any; selected: boolean; onSelect: () => void }) {
  const current = record.record_status as CandidateStatus;
  return <button type="button" onClick={onSelect} className={`w-full rounded-xl border p-4 text-left transition-colors ${selected ? "border-teal-500 bg-teal-50 ring-2 ring-teal-100" : "border-slate-200 bg-slate-50 hover:border-teal-300 hover:bg-teal-50/50"}`}><div className="flex flex-wrap items-start justify-between gap-3"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><StatusChip status={current} /><span className="text-xs font-semibold text-slate-500">{record.record_type === "provider_facility" ? "Provider + facility" : "Practice + facility"}</span></div><h3 className="mt-2 break-words text-base font-bold text-slate-950">{record.subject_name}</h3><p className="mt-1 text-sm text-slate-600">{[record.facility_name, record.facility_city, record.facility_state, record.facility_zip].filter(Boolean).join(" · ")}</p></div><div className="text-right text-xs leading-5 text-slate-500"><p>{Number(record.evidence_count ?? 0)} evidence item{Number(record.evidence_count ?? 0) === 1 ? "" : "s"}</p><p>{Number(record.substantiated_evidence_count ?? 0)} substantiated</p></div></div></button>;
}

function CandidateDetails({ candidateId }: { candidateId: number | null }) {
  const utils = trpc.useUtils();
  const [candidateNote, setCandidateNote] = useState("");
  const [publishConfirmation, setPublishConfirmation] = useState("");
  const [repairConfirmation, setRepairConfirmation] = useState("");
  const [feedback, setFeedback] = useState("");
  const candidateQuery = trpc.dentistryReview.adminGetCandidate.useQuery({ id: candidateId ?? 0 }, { enabled: candidateId !== null });
  const reviewCandidate = trpc.dentistryReview.adminReviewCandidate.useMutation({ onSuccess: result => { setFeedback(result.notice); utils.dentistryReview.adminSummary.invalidate(); utils.dentistryReview.adminListCandidates.invalidate(); candidateQuery.refetch(); }, onError: error => setFeedback(error.message) });
  const ready = trpc.dentistryReview.adminReadyForFinalApproval.useMutation({ onSuccess: result => { setFeedback(result.notice); utils.dentistryReview.adminSummary.invalidate(); utils.dentistryReview.adminListCandidates.invalidate(); candidateQuery.refetch(); }, onError: error => setFeedback(error.message) });
  const publish = trpc.dentistryReview.adminPublishApprovedCandidate.useMutation({ onSuccess: result => { setFeedback(result.notice); setPublishConfirmation(""); utils.dentistryReview.adminSummary.invalidate(); utils.dentistryReview.adminListCandidates.invalidate(); candidateQuery.refetch(); }, onError: error => setFeedback(error.message) });
  const repairClassification = trpc.dentistryReview.adminRepairPublishedClassification.useMutation({ onSuccess: result => { setFeedback(result.notice); setRepairConfirmation(""); candidateQuery.refetch(); }, onError: error => setFeedback(error.message) });

  useEffect(() => {
    const anchor = window.location.hash.slice(1);
    if (!candidateId || !candidateQuery.data || !anchor) return;
    const frame = window.requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ block: "start" }));
    return () => window.cancelAnimationFrame(frame);
  }, [candidateId, candidateQuery.data]);

  if (candidateId === null) return <section className="xl:col-span-2 rounded-2xl border border-dashed border-slate-300 bg-white p-6 shadow-sm"><ClipboardCheck className="h-8 w-8 text-slate-400" /><h2 className="mt-3 text-xl font-bold text-slate-950">Select a private candidate</h2><p className="mt-2 text-sm leading-6 text-slate-600">The detail panel shows claim-by-claim evidence, reviewer decisions, and the final publication gate only after a candidate is selected.</p></section>;
  if (candidateQuery.isLoading) return <section className="xl:col-span-2 flex min-h-[20rem] items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm"><Loader2 className="h-7 w-7 animate-spin text-teal-700" /></section>;
  const detail = candidateQuery.data;
  if (!detail) return <section className="xl:col-span-2 rounded-2xl border border-red-200 bg-red-50 p-6"><h2 className="font-bold text-red-950">Candidate unavailable</h2><p className="mt-2 text-sm text-red-800">The selected private record is no longer available.</p></section>;
  const candidate: any = detail.candidate;
  const current = candidate.record_status as CandidateStatus;
  const fieldStatuses = [
    ["Special needs", candidate.special_needs_status], ["Insurance", candidate.insurance_status], ["New patients", candidate.new_patient_status], ["Waitlist", candidate.waitlist_status], ["Hygienist information", candidate.hygienist_status], ["Accessibility", candidate.accessibility_status], ["Sedation", candidate.sedation_status], ["Hospital privileges", candidate.hospital_privileges_status],
  ];
  const canRequestFinalApproval = current === "substantiated_for_draft";
  const canPublish = current === "ready_for_final_approval";
  return <aside className="xl:col-span-2 min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex flex-wrap items-start justify-between gap-4"><div className="min-w-0"><p className="text-xs font-bold uppercase tracking-[.14em] text-teal-800">Private candidate detail</p><h2 className="mt-1 break-words text-xl font-bold text-slate-950">{candidate.subject_name}</h2><p className="mt-1 text-sm leading-6 text-slate-600">{[candidate.facility_name, candidate.facility_address, candidate.facility_city, candidate.facility_state, candidate.facility_zip].filter(Boolean).join(", ")}</p></div><StatusChip status={current} /></div>
    {feedback && <div role="status" className="mt-5 rounded-xl border border-teal-100 bg-teal-50 p-3 text-sm leading-6 text-teal-950">{feedback}</div>}
    <section className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4"><h3 className="text-sm font-bold text-slate-950">Source-status summary</h3><p className="mt-1 text-xs leading-5 text-slate-600">These labels are private claim states, not provider ratings. They must never turn silence into an unsupported negative public claim.</p><dl className="mt-3 grid gap-2 text-sm">{fieldStatuses.map(([label, value]) => <div key={String(label)} className="flex items-start justify-between gap-4"><dt className="font-medium text-slate-700">{String(label)}</dt><dd className="max-w-[60%] text-right text-slate-600">{claimLabel(value)}</dd></div>)}</dl></section>
    <section id="candidate-evidence" className="mt-5 scroll-mt-28"><div className="flex items-center justify-between gap-3"><div><h3 className="text-base font-bold text-slate-950">Claim-specific evidence</h3><p className="mt-1 text-xs leading-5 text-slate-600">Only a dated source URL, scope, and reviewer decision may support a public label.</p></div><span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-bold text-slate-700">{detail.evidence.length}</span></div>{detail.evidence.length === 0 ? <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm leading-6 text-amber-950">No evidence records are attached. This candidate cannot advance to final approval.</p> : <div className="mt-3 space-y-3">{detail.evidence.map((evidence: any) => <EvidenceCard key={evidence.id} evidence={evidence} candidateId={candidate.id} candidateStatus={current} onSaved={() => { utils.dentistryReview.adminSummary.invalidate(); utils.dentistryReview.adminListCandidates.invalidate(); candidateQuery.refetch(); }} onFeedback={setFeedback} />)}</div>}</section>
    {current !== "published" && current !== "unpublished" && <CaptureSourceEvidence candidateId={candidate.id} onSaved={() => { utils.dentistryReview.adminSummary.invalidate(); utils.dentistryReview.adminListCandidates.invalidate(); candidateQuery.refetch(); }} onFeedback={setFeedback} />}
    {current !== "published" && current !== "unpublished" && <ApplySubstantiatedSourceStatus candidateId={candidate.id} evidence={detail.evidence} onSaved={() => { utils.dentistryReview.adminSummary.invalidate(); utils.dentistryReview.adminListCandidates.invalidate(); candidateQuery.refetch(); }} onFeedback={setFeedback} />}
    <section className="mt-5 rounded-xl border border-slate-200 p-4"><h3 className="text-sm font-bold text-slate-950">Private candidate decision</h3><label className="mt-3 block text-sm font-semibold text-slate-700">Reviewer note <span className="font-normal text-slate-500">(required when not substantiated or do not publish)</span><textarea value={candidateNote} onChange={event => setCandidateNote(event.target.value)} rows={3} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Record what was checked and why this state is appropriate…" /></label><div className="mt-3 flex flex-wrap gap-2"><button type="button" disabled={reviewCandidate.isPending || current === "published"} onClick={() => reviewCandidate.mutate({ id: candidate.id, status: "needs_follow_up", reviewNotes: candidateNote || undefined })} className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm font-bold text-amber-900 disabled:opacity-50">Needs follow-up</button><button type="button" disabled={reviewCandidate.isPending || current === "published"} onClick={() => reviewCandidate.mutate({ id: candidate.id, status: "substantiated_for_draft", reviewNotes: candidateNote || undefined })} className="rounded-lg border border-sky-300 bg-sky-50 px-3 py-2 text-sm font-bold text-sky-900 disabled:opacity-50">Substantiate for draft</button><button type="button" disabled={reviewCandidate.isPending || current === "published"} onClick={() => reviewCandidate.mutate({ id: candidate.id, status: "not_substantiated", reviewNotes: candidateNote })} className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm font-bold text-red-800 disabled:opacity-50">Not substantiated</button><button type="button" disabled={reviewCandidate.isPending || current === "published"} onClick={() => reviewCandidate.mutate({ id: candidate.id, status: "do_not_publish", reviewNotes: candidateNote })} className="rounded-lg border border-rose-300 bg-rose-50 px-3 py-2 text-sm font-bold text-rose-900 disabled:opacity-50">Do not publish</button></div></section>
    <section className="mt-5 rounded-xl border border-violet-200 bg-violet-50 p-4"><div className="flex items-start gap-3"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-violet-800" /><div><h3 className="font-bold text-violet-950">Final approval gate</h3><p className="mt-1 text-sm leading-6 text-violet-900">Requires a substantiated candidate, a numbered address, a public website, and a separately substantiated facility-address evidence record with a dated public label. It cannot publish clinical or insurance claims merely because they are present in intake.</p></div></div>{canRequestFinalApproval && <button type="button" disabled={ready.isPending} onClick={() => ready.mutate({ id: candidate.id })} className="mt-3 inline-flex items-center gap-2 rounded-lg bg-violet-800 px-3 py-2 text-sm font-bold text-white hover:bg-violet-900 disabled:opacity-60"><FileCheck2 className="h-4 w-4" />Request final approval</button>}{canPublish && <div className="mt-4 border-t border-violet-200 pt-4"><label className="block text-sm font-bold text-violet-950">Type <code className="rounded bg-white px-1.5 py-0.5">PUBLISH</code> to create the reviewed public listing<input value={publishConfirmation} onChange={event => setPublishConfirmation(event.target.value)} className="mt-2 w-full rounded-lg border border-violet-300 bg-white px-3 py-2 text-sm text-slate-900" /></label><button type="button" disabled={publishConfirmation !== "PUBLISH" || publish.isPending} onClick={() => publish.mutate({ id: candidate.id, confirmation: "PUBLISH" })} className="mt-3 inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-3 py-2 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-50"><CheckCircle2 className="h-4 w-4" />Publish reviewed listing</button></div>}{current === "published" && <p className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm leading-6 text-emerald-950">A source-dated public directory listing was created. It remains subject to recheck and does not certify suitability, availability, coverage, or care.</p>}{current === "published" && candidate.record_type === "practice_facility" && <div className="mt-4 border-t border-violet-200 pt-4"><h4 className="font-bold text-violet-950">Repair public profession classification</h4><p className="mt-1 text-sm leading-6 text-violet-900">Use only when this reviewed dental practice was incorrectly classified outside the Dentist professional filter. This changes only its public type, category, and specialty to <strong>Professional / Dentist</strong>; it never changes source claims.</p><label className="mt-3 block text-sm font-bold text-violet-950">Type <code className="rounded bg-white px-1.5 py-0.5">REPAIR CLASSIFICATION</code> to apply this narrow correction<input value={repairConfirmation} onChange={event => setRepairConfirmation(event.target.value)} className="mt-2 w-full rounded-lg border border-violet-300 bg-white px-3 py-2 text-sm text-slate-900" /></label><button type="button" disabled={repairConfirmation !== "REPAIR CLASSIFICATION" || repairClassification.isPending} onClick={() => repairClassification.mutate({ id: candidate.id, confirmation: "REPAIR CLASSIFICATION" })} className="mt-3 inline-flex items-center gap-2 rounded-lg bg-violet-800 px-3 py-2 text-sm font-bold text-white hover:bg-violet-900 disabled:opacity-50"><CheckCircle2 className="h-4 w-4" />Repair Dentist classification</button></div>}</section>
    {detail.events.length > 0 && <section className="mt-5 border-t border-slate-200 pt-5"><h3 className="text-sm font-bold text-slate-950">Private audit history</h3><ol className="mt-3 space-y-2">{detail.events.slice(0, 8).map((event: any) => <li key={event.id} className="rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-700"><p className="font-bold text-slate-900">{String(event.action).replaceAll("_", " ")}</p><p>{event.details || "No detail recorded."}</p><p className="mt-1 text-slate-500">{dateLabel(event.created_at)}</p></li>)}</ol></section>}
  </aside>;
}

function CaptureSourceEvidence({ candidateId, onSaved, onFeedback }: { candidateId: number; onSaved: () => void; onFeedback: (value: string) => void }) {
  const [fieldKey, setFieldKey] = useState<"special_needs" | "insurance" | "new_patients" | "waitlist" | "hygienist" | "accessibility" | "sedation" | "hospital_privileges" | "condition" | "facility_address">("sedation");
  const [claimValue, setClaimValue] = useState("");
  const [claimScope, setClaimScope] = useState("");
  const [sourceOrganization, setSourceOrganization] = useState("");
  const [sourceTitle, setSourceTitle] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [sourceText, setSourceText] = useState("");
  const capture = trpc.dentistryReview.adminCaptureEvidence.useMutation({
    onSuccess: result => {
      onFeedback(result.notice);
      setClaimValue(""); setClaimScope(""); setSourceOrganization(""); setSourceTitle(""); setSourceUrl(""); setSourceText("");
      onSaved();
    },
    onError: error => onFeedback(error.message),
  });
  const canCapture = [claimValue, claimScope, sourceOrganization, sourceTitle, sourceUrl, sourceText].every(value => value.trim().length > 0);
  return <section className="mt-5 rounded-xl border border-teal-200 bg-teal-50/60 p-4"><h3 className="text-sm font-bold text-teal-950">Capture another reviewed source fact</h3><p className="mt-1 text-xs leading-5 text-teal-900">Administrator-only. This creates an intake-only evidence item. It cannot update the candidate, Firebase, or any public listing until it is separately substantiated.</p><div className="mt-3 grid gap-3 sm:grid-cols-2"><label className="text-xs font-bold text-slate-700">Field<select value={fieldKey} onChange={event => setFieldKey(event.target.value as typeof fieldKey)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-normal text-slate-900"><option value="special_needs">Special-needs support</option><option value="condition">Condition</option><option value="facility_address">Facility address</option><option value="accessibility">Accessibility</option><option value="sedation">Sedation</option><option value="new_patients">New patients</option><option value="waitlist">Waitlist</option><option value="hygienist">Hygienist information</option><option value="hospital_privileges">Hospital privileges</option><option value="insurance">Insurance / plan directory</option></select></label><label className="text-xs font-bold text-slate-700">Source organization<input value={sourceOrganization} onChange={event => setSourceOrganization(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-normal text-slate-900" placeholder="For example: practice or payer name" /></label></div><label className="mt-3 block text-xs font-bold text-slate-700">Claim value<input value={claimValue} onChange={event => setClaimValue(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-normal text-slate-900" placeholder="Exact, narrow fact only" /></label><label className="mt-3 block text-xs font-bold text-slate-700">Scope<label className="sr-only">Claim scope</label><input value={claimScope} onChange={event => setClaimScope(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-normal text-slate-900" placeholder="Practice-level, facility-level, or named provider scope" /></label><div className="mt-3 grid gap-3 sm:grid-cols-2"><label className="text-xs font-bold text-slate-700">Source title<input value={sourceTitle} onChange={event => setSourceTitle(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-normal text-slate-900" /></label><label className="text-xs font-bold text-slate-700">Source URL<input type="url" value={sourceUrl} onChange={event => setSourceUrl(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-normal text-slate-900" placeholder="https://" /></label></div><label className="mt-3 block text-xs font-bold text-slate-700">Exact supporting source text<textarea value={sourceText} onChange={event => setSourceText(event.target.value)} rows={3} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-normal text-slate-900" placeholder="Retain only the minimum exact supporting text allowed by the source terms." /></label><button type="button" disabled={!canCapture || capture.isPending} onClick={() => capture.mutate({ candidateId, fieldKey, claimValue, claimScope, sourceOrganization, sourceTitle, sourceUrl, selectionContext: "Manually captured by an Ability Village administrator after source-by-source review.", verbatimSourceText: sourceText })} className="mt-3 rounded-lg bg-teal-800 px-3 py-2 text-sm font-bold text-white hover:bg-teal-900 disabled:opacity-50">Save private source evidence</button></section>;
}

function ApplySubstantiatedSourceStatus({ candidateId, evidence, onSaved, onFeedback }: { candidateId: number; evidence: any[]; onSaved: () => void; onFeedback: (value: string) => void }) {
  const eligible = evidence.filter(item => item.evidence_status === "substantiated_for_draft" && sourceStatusFieldKeys.includes(item.field_key));
  const [selectedId, setSelectedId] = useState("");
  const apply = trpc.dentistryReview.adminApplySubstantiatedSourceStatus.useMutation({ onSuccess: result => { onFeedback(result.notice); setSelectedId(""); onSaved(); }, onError: error => onFeedback(error.message) });
  if (eligible.length === 0) return null;
  const selected = eligible.find(item => String(item.id) === selectedId);
  return <section className="mt-5 rounded-xl border border-sky-200 bg-sky-50/70 p-4"><h3 className="text-sm font-bold text-sky-950">Apply substantiated source status</h3><p className="mt-1 text-xs leading-5 text-sky-900">This can only set “Source reported yes” for a matching substantiated evidence item. It cannot set a negative status or an insurance-network claim.</p><div className="mt-3 flex flex-wrap items-end gap-3"><label className="min-w-0 flex-1 text-xs font-bold text-slate-700">Substantiated evidence<select value={selectedId} onChange={event => setSelectedId(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-normal text-slate-900"><option value="">Select evidence</option>{eligible.map(item => <option key={item.id} value={String(item.id)}>#{item.id} · {item.field_key} · {String(item.claim_value || "source fact").slice(0, 90)}</option>)}</select></label><button type="button" disabled={!selected || apply.isPending} onClick={() => selected && apply.mutate({ candidateId, evidenceId: Number(selected.id), fieldKey: selected.field_key })} className="rounded-lg bg-sky-800 px-3 py-2 text-sm font-bold text-white hover:bg-sky-900 disabled:opacity-50">Apply reported yes</button></div></section>;
}

function EvidenceCard({ evidence, candidateId, candidateStatus, onSaved, onFeedback }: { evidence: any; candidateId: number; candidateStatus: CandidateStatus; onSaved: () => void; onFeedback: (value: string) => void }) {
  const [notes, setNotes] = useState(evidence.reviewer_notes ?? "");
  const [publicLabel, setPublicLabel] = useState(evidence.public_label ?? "");
  const review = trpc.dentistryReview.adminReviewEvidence.useMutation({ onSuccess: result => { onFeedback(result.notice); onSaved(); }, onError: error => onFeedback(error.message) });
  const current = evidence.evidence_status as EvidenceStatus;
  const reviewEvidence = (status: Exclude<EvidenceStatus, "intake_only">) => review.mutate({ id: evidence.id, status, reviewerNotes: notes || undefined, publicLabel: publicLabel || undefined });
  return <article id={`evidence-${evidence.id}`} className="scroll-mt-28 rounded-xl border border-slate-200 bg-slate-50 p-3"><div className="flex flex-wrap items-start justify-between gap-3"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><EvidenceChip status={current} /><span className="text-xs font-bold uppercase tracking-wide text-slate-600">{evidence.field_key}</span></div><p className="mt-2 break-words text-sm font-semibold text-slate-900">{evidence.claim_value || "No claim value recorded"}</p><p className="mt-1 text-xs leading-5 text-slate-600">{evidence.claim_scope || "Scope not recorded"}</p></div>{evidence.source_url && <a href={evidence.source_url} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-teal-800 underline"><span className="sr-only">Open source for {evidence.field_key}</span>Source <ExternalLink className="h-3.5 w-3.5" /></a>}</div><p className="mt-3 text-xs text-slate-500">Checked {dateLabel(evidence.source_checked_at)} · {evidence.source_organization || "Source organization not recorded"}</p><label className="mt-3 block text-xs font-bold text-slate-700">Dated public label<textarea value={publicLabel} onChange={event => setPublicLabel(event.target.value)} rows={2} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-normal text-slate-900" placeholder="For example: Source states [exact claim] as of [date]." /></label><label className="mt-2 block text-xs font-bold text-slate-700">Private reviewer note<textarea value={notes} onChange={event => setNotes(event.target.value)} rows={2} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-normal text-slate-900" /></label><div className="mt-3 flex flex-wrap gap-2"><button type="button" disabled={review.isPending} onClick={() => reviewEvidence("needs_follow_up")} className="rounded-md border border-amber-300 bg-white px-2.5 py-1.5 text-xs font-bold text-amber-900 disabled:opacity-50">Follow up</button><button type="button" disabled={review.isPending} onClick={() => reviewEvidence("substantiated_for_draft")} className="rounded-md border border-sky-300 bg-white px-2.5 py-1.5 text-xs font-bold text-sky-900 disabled:opacity-50">Substantiate</button><button type="button" disabled={review.isPending} onClick={() => reviewEvidence("not_substantiated")} className="rounded-md border border-red-300 bg-white px-2.5 py-1.5 text-xs font-bold text-red-800 disabled:opacity-50">Not substantiated</button><button type="button" disabled={review.isPending} onClick={() => reviewEvidence("do_not_publish")} className="rounded-md border border-rose-300 bg-white px-2.5 py-1.5 text-xs font-bold text-rose-900 disabled:opacity-50">Do not publish</button></div></article>;
}

function StatusChip({ status }: { status: CandidateStatus }) { return <span className={`rounded-full border px-2 py-1 text-xs font-bold ${candidateTone[status]}`}>{candidateLabels[status]}</span>; }
function EvidenceChip({ status }: { status: EvidenceStatus }) { return <span className={`rounded-full border px-2 py-1 text-xs font-bold ${evidenceTone[status]}`}>{evidenceLabels[status]}</span>; }
function Metric({ label, value }: { label: string; value: number }) { return <div className="rounded-xl border border-white/15 bg-white/10 p-3"><p className="text-xl font-bold">{value.toLocaleString()}</p><p className="mt-1 text-[10px] font-bold uppercase tracking-wide text-slate-300">{label}</p></div>; }
function EmptyQueue({ status }: { status: DisplayStatus }) { const label = status === "all" ? "No private dental candidates yet" : `No ${candidateLabels[status].toLowerCase()} candidates`; return <div className="py-16 text-center"><Stethoscope className="mx-auto h-10 w-10 text-slate-300" /><h3 className="mt-4 text-lg font-bold text-slate-800">{label}</h3><p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600">This application queue has no records. A small manual Firebase intake set remains private and separate because the application mediator is intentionally disabled; no public listing is created from it.</p></div>; }
function LoadingShell() { return <div className="min-h-screen bg-slate-50"><Header /><main className="flex min-h-[70vh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-teal-700" /></main><Footer /></div>; }
function AccessRequired() { return <div className="min-h-screen bg-slate-50"><SEO title="New York Dentistry Review — Administrator Access Required" noindex /><Header /><main className="container max-w-3xl py-32"><section className="rounded-2xl border border-amber-200 bg-amber-50 p-7"><AlertTriangle className="h-7 w-7 text-amber-800" /><h1 className="mt-3 font-serif text-3xl font-bold text-slate-950">Administrator access required</h1><p className="mt-3 text-sm leading-6 text-slate-700">New York dentistry candidates and source evidence are private research records. They are never available through public directory pages.</p><Link href="/dentistry" className="mt-5 inline-flex rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white">Open Dentistry Resource Hub</Link></section></main><Footer /></div>; }

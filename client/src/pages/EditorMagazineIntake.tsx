import { FormEvent, useMemo, useState } from "react";
import { Link } from "wouter";
import {
  AlertCircle,
  BookOpenCheck,
  CheckCircle2,
  ClipboardCheck,
  FileLock2,
  Loader2,
  Plus,
  RefreshCw,
  ShieldAlert,
} from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { trpc } from "@/lib/trpc";

const statuses = ["received", "consent_review", "opsec_review", "safety_review", "editorial_review", "fact_quote_check", "final_approval", "scheduled", "published", "declined_removed"] as const;
const statusLabels: Record<(typeof statuses)[number], string> = {
  received: "Received",
  consent_review: "Consent review",
  opsec_review: "OPSEC review",
  safety_review: "Safety review",
  editorial_review: "Editorial review",
  fact_quote_check: "Fact & quote check",
  final_approval: "Final approval",
  scheduled: "Scheduled",
  published: "Published elsewhere",
  declined_removed: "Declined / removed",
};

const sectionLabels = {
  santas_corner: "Santa’s Corner",
  across_the_miles: "Across the Miles",
  veteran_voices: "Still Here: Veteran Voices",
  heroes_among_us: "Heroes Among Us",
  we_remember: "We Remember",
  prevention_resource: "Prevention resource panel",
} as const;

const consentLabels = {
  guardian_editorial_review: "Guardian permission for editorial review",
  guardian_publication: "Guardian permission to publish",
  contributor_publication: "Contributor permission to publish",
  featured_subject_publication: "Featured subject permission",
  media_release: "Media release",
  withdrawal_request: "Withdrawal request",
} as const;

type IntakeRow = {
  id: number;
  issueKey: string;
  section: keyof typeof sectionLabels;
  submissionKind: string;
  contributorName: string;
  contributorEmail: string;
  contributorRelationship: string | null;
  proposedDisplayName: string | null;
  contentSummary: string;
  sourceMaterialReference: string | null;
  mediaReference: string | null;
  containsChildMaterial: boolean;
  containsActiveDutyInformation: boolean;
  containsRemembranceMaterial: boolean;
  requiresConsentReview: boolean;
  requiresOpsecReview: boolean;
  requiresSafetyReview: boolean;
  consentReviewCompletedAt: Date | null;
  opsecReviewCompletedAt: Date | null;
  safetyReviewCompletedAt: Date | null;
  status: (typeof statuses)[number];
  privateEditorNotes: string | null;
  createdAt: Date;
  consents: Array<{ id: number; consentType: keyof typeof consentLabels; affirmed: boolean; recordedAt: Date; withdrawnAt: Date | null }>;
};

const emptyDraft = {
  section: "santas_corner" as keyof typeof sectionLabels,
  submissionKind: "internal_pitch",
  contributorName: "",
  contributorEmail: "",
  contributorRelationship: "",
  proposedDisplayName: "",
  contentSummary: "",
  sourceMaterialReference: "",
  mediaReference: "",
  containsChildMaterial: false,
  containsActiveDutyInformation: false,
  containsRemembranceMaterial: false,
};

export default function EditorMagazineIntake() {
  const { user, loading, isAuthenticated } = useAuth();
  const canEdit = user?.role === "admin" || user?.role === "editor";
  const [showCreate, setShowCreate] = useState(false);
  const [draft, setDraft] = useState(emptyDraft);
  const [formError, setFormError] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [statusDrafts, setStatusDrafts] = useState<Record<number, (typeof statuses)[number]>>({});
  const [reviewFlags, setReviewFlags] = useState<Record<number, { consent: boolean; opsec: boolean; safety: boolean }>>({});
  const [consentNotes, setConsentNotes] = useState<Record<number, string>>({});
  const [consentSelections, setConsentSelections] = useState<Record<number, keyof typeof consentLabels>>({});
  const { data, isLoading, refetch } = trpc.magazineEditorialIntake.list.useQuery(undefined, { enabled: isAuthenticated && canEdit });
  const create = trpc.magazineEditorialIntake.createInternal.useMutation({
    onSuccess: () => {
      setDraft(emptyDraft);
      setShowCreate(false);
      setFormError(null);
      void refetch();
    },
    onError: error => setFormError(error.message),
  });
  const review = trpc.magazineEditorialIntake.review.useMutation({ onSuccess: () => void refetch() });
  const recordConsent = trpc.magazineEditorialIntake.recordConsent.useMutation({ onSuccess: () => void refetch() });
  const records = (data ?? []) as IntakeRow[];
  const activeRecords = useMemo(() => records.filter(record => record.status !== "published" && record.status !== "declined_removed"), [records]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    create.mutate({
      issueKey: "season-of-belonging-2026",
      section: draft.section,
      submissionKind: draft.submissionKind as "internal_pitch" | "guardian_submission" | "veteran_submission" | "military_family_submission" | "nomination" | "remembrance" | "holiday_greeting",
      contributorName: draft.contributorName,
      contributorEmail: draft.contributorEmail,
      contributorRelationship: draft.contributorRelationship || undefined,
      proposedDisplayName: draft.proposedDisplayName || undefined,
      contentSummary: draft.contentSummary,
      sourceMaterialReference: draft.sourceMaterialReference || undefined,
      mediaReference: draft.mediaReference || undefined,
      containsChildMaterial: draft.containsChildMaterial,
      containsActiveDutyInformation: draft.containsActiveDutyInformation,
      containsRemembranceMaterial: draft.containsRemembranceMaterial,
    });
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-teal-700" /></div>;
  if (!isAuthenticated || !canEdit) {
    return <div className="min-h-screen flex flex-col bg-[oklch(0.98_0.02_80)]"><Header /><main className="flex flex-1 items-center justify-center px-4 pt-24"><div className="max-w-md text-center"><AlertCircle className="mx-auto mb-4 h-12 w-12 text-red-500" /><h1 className="font-serif text-3xl font-bold text-slate-900">Magazine editor access required</h1><p className="mt-3 leading-relaxed text-slate-700">This private intake workspace is available only to authorized Ability Village editors and administrators.</p><Link href="/" className="mt-6 inline-flex font-bold text-teal-800 underline underline-offset-4">Return to home</Link></div></main><Footer /></div>;
  }

  return <div className="min-h-screen flex flex-col bg-[oklch(0.98_0.02_80)]"><SEO title="Magazine Editorial Intake | Ability Village Editor" description="Private Magazine editorial intake and moderation workspace." url="/editors/magazine-intake" noindex /><Header /><main className="flex-1 pt-[88px]">
    <section className="bg-slate-950 px-4 py-10 text-white"><div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-teal-200">Private editorial workspace</p><h1 className="mt-2 font-serif text-3xl font-bold">A Season of Belonging Intake</h1><p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-200">Record staff-received material, consent evidence, and safety reviews. This workspace has no public submission route and never publishes automatically.</p></div><Link href="/magazine" className="inline-flex items-center gap-2 text-sm font-bold text-teal-100 underline underline-offset-4"><BookOpenCheck className="h-4 w-4" />View public Magazine</Link></div></section>
    <section className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="mb-6 grid gap-4 lg:grid-cols-[1.2fr_.8fr]"><div className="border-l-4 border-amber-500 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950"><div className="flex gap-3"><ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" /><div><h2 className="font-bold">Sensitive-material boundary</h2><p className="mt-1">Only trained adult editors may use this queue. Do not add private-message exchanges, unreviewed child media, active-duty details, or crisis narratives. A status change records review work; it does not publish content.</p></div></div></div><div className="border border-teal-100 bg-white p-5 text-sm text-slate-700"><p className="font-bold text-slate-900">Queue snapshot</p><div className="mt-3 grid grid-cols-2 gap-3"><div><p className="text-2xl font-bold text-teal-800">{activeRecords.length}</p><p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Open records</p></div><div><p className="text-2xl font-bold text-slate-800">{records.length}</p><p className="text-xs font-semibold uppercase tracking-wide text-slate-500">All records</p></div></div></div></div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-serif text-2xl font-bold text-slate-950">Internal intake queue</h2><p className="mt-1 text-sm text-slate-600">Use this only for material already received through an approved staff channel.</p></div><div className="flex gap-3"><button type="button" onClick={() => void refetch()} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50"><RefreshCw className="h-4 w-4" />Refresh</button><button type="button" onClick={() => setShowCreate(current => !current)} className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-900"><Plus className="h-4 w-4" />{showCreate ? "Close intake" : "Record internal intake"}</button></div></div>
      {showCreate && <form onSubmit={submit} className="mb-8 border border-slate-200 bg-white p-5 shadow-sm md:p-6"><div className="flex items-start gap-3 border-b border-slate-100 pb-5"><FileLock2 className="mt-0.5 h-5 w-5 text-teal-800" /><div><h2 className="font-serif text-xl font-bold text-slate-950">Record staff-received material</h2><p className="mt-1 text-sm leading-relaxed text-slate-600">Creating a record starts a private review. It does not create a public contributor profile, a public form entry, or a publication.</p></div></div>{formError && <p role="alert" className="mt-4 border-l-4 border-red-500 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">{formError}</p>}<div className="mt-5 grid gap-4 md:grid-cols-2"><label className="text-sm font-bold text-slate-800">Issue<select value="season-of-belonging-2026" disabled className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-100 px-3 py-2.5 font-normal text-slate-700"><option>A Season of Belonging · 2026</option></select></label><label className="text-sm font-bold text-slate-800">Editorial section<select value={draft.section} onChange={event => setDraft(current => ({ ...current, section: event.target.value as keyof typeof sectionLabels }))} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-200">{Object.entries(sectionLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label><label className="text-sm font-bold text-slate-800">Record type<select value={draft.submissionKind} onChange={event => setDraft(current => ({ ...current, submissionKind: event.target.value }))} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-200">{[["internal_pitch", "Internal editorial pitch"], ["guardian_submission", "Guardian-led material"], ["veteran_submission", "Veteran material"], ["military_family_submission", "Military family material"], ["nomination", "Profile nomination"], ["remembrance", "Family-authorized remembrance"], ["holiday_greeting", "Holiday greeting"]].map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label><label className="text-sm font-bold text-slate-800">Contributor / contact name<input required value={draft.contributorName} onChange={event => setDraft(current => ({ ...current, contributorName: event.target.value }))} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal focus:outline-none focus:ring-2 focus:ring-teal-200" /></label><label className="text-sm font-bold text-slate-800">Contributor / contact email<input required type="email" value={draft.contributorEmail} onChange={event => setDraft(current => ({ ...current, contributorEmail: event.target.value }))} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal focus:outline-none focus:ring-2 focus:ring-teal-200" /></label><label className="text-sm font-bold text-slate-800">Relationship to material <span className="font-normal text-slate-500">(optional)</span><input value={draft.contributorRelationship} onChange={event => setDraft(current => ({ ...current, contributorRelationship: event.target.value }))} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal focus:outline-none focus:ring-2 focus:ring-teal-200" placeholder="For example: parent, self, spouse, nominator" /></label><label className="text-sm font-bold text-slate-800">Proposed display name <span className="font-normal text-slate-500">(optional)</span><input value={draft.proposedDisplayName} onChange={event => setDraft(current => ({ ...current, proposedDisplayName: event.target.value }))} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal focus:outline-none focus:ring-2 focus:ring-teal-200" placeholder="Initials or display name only" /></label><label className="text-sm font-bold text-slate-800">Private source/material URL <span className="font-normal text-slate-500">(optional)</span><input type="url" value={draft.sourceMaterialReference} onChange={event => setDraft(current => ({ ...current, sourceMaterialReference: event.target.value }))} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal focus:outline-none focus:ring-2 focus:ring-teal-200" placeholder="https://" /></label></div><label className="mt-4 block text-sm font-bold text-slate-800">Editorial summary<textarea required minLength={20} maxLength={12000} value={draft.contentSummary} onChange={event => setDraft(current => ({ ...current, contentSummary: event.target.value }))} rows={5} className="mt-2 w-full resize-y rounded-lg border border-slate-300 px-3 py-2.5 font-normal leading-relaxed focus:outline-none focus:ring-2 focus:ring-teal-200" placeholder="Record only what the adult editorial team needs to begin private review. Do not copy sensitive deployment/location details or crisis narrative detail." /></label><fieldset className="mt-5 grid gap-3 border-t border-slate-100 pt-5 md:grid-cols-3"><legend className="text-sm font-bold text-slate-800">Required review flags</legend>{[["containsChildMaterial", "Child or guardian-led material"], ["containsActiveDutyInformation", "Active-duty information"], ["containsRemembranceMaterial", "Remembrance material"]].map(([key, label]) => <label key={key} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700"><input type="checkbox" checked={draft[key as keyof typeof draft] as boolean} onChange={event => setDraft(current => ({ ...current, [key]: event.target.checked }))} className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600" />{label}</label>)}</fieldset><button disabled={create.isPending} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-800 px-5 py-3 text-sm font-bold text-white hover:bg-teal-900 disabled:opacity-60"><ClipboardCheck className="h-4 w-4" />{create.isPending ? "Saving private record…" : "Start private review"}</button></form>}
      {isLoading ? <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-teal-700" /></div> : records.length === 0 ? <div className="border-y border-slate-200 bg-white px-6 py-16 text-center"><ClipboardCheck className="mx-auto h-10 w-10 text-slate-300" /><h2 className="mt-4 font-serif text-2xl font-bold text-slate-900">No private intake records yet</h2><p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600">When an approved staff channel receives material, an authorized editor can create its first private review record here.</p></div> : <div className="space-y-5">{records.map(record => {
        const flagState = reviewFlags[record.id] ?? { consent: false, opsec: false, safety: false };
        const selectedStatus = statusDrafts[record.id] ?? record.status;
        const selectedConsent = consentSelections[record.id] ?? "contributor_publication";
        const safeToMove = !record.requiresConsentReview || Boolean(record.consentReviewCompletedAt || flagState.consent);
        const opsecSafe = !record.requiresOpsecReview || Boolean(record.opsecReviewCompletedAt || flagState.opsec);
        const safetySafe = !record.requiresSafetyReview || Boolean(record.safetyReviewCompletedAt || flagState.safety);
        return <article key={record.id} className="border border-slate-200 bg-white p-5 shadow-sm md:p-6"><div className="flex flex-col justify-between gap-4 sm:flex-row"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-teal-100 px-2.5 py-1 text-xs font-bold text-teal-900">{sectionLabels[record.section]}</span><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">{statusLabels[record.status]}</span>{record.containsChildMaterial && <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900">Guardian review</span>}{record.containsActiveDutyInformation && <span className="rounded-full bg-sky-100 px-2.5 py-1 text-xs font-bold text-sky-900">OPSEC review</span>}{record.containsRemembranceMaterial && <span className="rounded-full bg-rose-100 px-2.5 py-1 text-xs font-bold text-rose-900">Safety review</span>}</div><h2 className="mt-3 text-xl font-bold text-slate-900">{record.proposedDisplayName || record.contributorName}</h2><p className="mt-1 text-sm text-slate-600">{record.submissionKind.replaceAll("_", " ")} · {record.contributorRelationship || "relationship not recorded"}</p><p className="mt-4 whitespace-pre-wrap leading-relaxed text-slate-700">{record.contentSummary}</p>{record.sourceMaterialReference && <a href={record.sourceMaterialReference} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block break-all text-sm font-bold text-teal-800 underline underline-offset-4">Open private source reference</a>}</div><div className="shrink-0 text-sm text-slate-600"><p><strong>Contact:</strong> {record.contributorName}</p><p className="mt-1 break-all"><strong>Email:</strong> {record.contributorEmail}</p><p className="mt-3"><strong>Recorded:</strong> {new Date(record.createdAt).toLocaleString()}</p></div></div>
          <div className="mt-5 grid gap-5 border-t border-slate-200 pt-5 lg:grid-cols-2"><div><h3 className="font-bold text-slate-900">Required review gates</h3><div className="mt-3 space-y-2 text-sm text-slate-700">{record.requiresConsentReview && <label className="flex items-center gap-2"><input type="checkbox" checked={Boolean(record.consentReviewCompletedAt || flagState.consent)} onChange={event => setReviewFlags(current => ({ ...current, [record.id]: { ...flagState, consent: event.target.checked } }))} />Consent review completed</label>}{record.requiresOpsecReview && <label className="flex items-center gap-2"><input type="checkbox" checked={Boolean(record.opsecReviewCompletedAt || flagState.opsec)} onChange={event => setReviewFlags(current => ({ ...current, [record.id]: { ...flagState, opsec: event.target.checked } }))} />OPSEC review completed</label>}{record.requiresSafetyReview && <label className="flex items-center gap-2"><input type="checkbox" checked={Boolean(record.safetyReviewCompletedAt || flagState.safety)} onChange={event => setReviewFlags(current => ({ ...current, [record.id]: { ...flagState, safety: event.target.checked } }))} />Safety review completed</label>}{!record.requiresConsentReview && !record.requiresOpsecReview && !record.requiresSafetyReview && <p>No additional gate is currently required for this record.</p>}</div><div className="mt-4 border-t border-slate-100 pt-4"><p className="text-sm font-bold text-slate-900">Consent record</p><div className="mt-2 flex flex-col gap-2 sm:flex-row"><select value={selectedConsent} onChange={event => setConsentSelections(current => ({ ...current, [record.id]: event.target.value as keyof typeof consentLabels }))} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">{Object.entries(consentLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select><button disabled={recordConsent.isPending || !consentNotes[record.id]?.trim()} onClick={() => recordConsent.mutate({ intakeId: record.id, consentType: selectedConsent, privateSourceNote: consentNotes[record.id] ?? "" })} className="rounded-lg border border-teal-700 px-3 py-2 text-sm font-bold text-teal-800 disabled:opacity-50">Record</button></div><textarea value={consentNotes[record.id] ?? ""} onChange={event => setConsentNotes(current => ({ ...current, [record.id]: event.target.value }))} placeholder="Private source of permission, date, and scope — 10 characters minimum." rows={2} className="mt-2 w-full resize-y rounded-lg border border-slate-300 px-3 py-2 text-sm" /><div className="mt-2 flex flex-wrap gap-2">{record.consents.map(consent => <span key={consent.id} className={`rounded-full px-2 py-1 text-xs font-semibold ${consent.affirmed && !consent.withdrawnAt ? "bg-emerald-100 text-emerald-900" : "bg-rose-100 text-rose-900"}`}>{consentLabels[consent.consentType]}{consent.withdrawnAt ? " · withdrawn" : ""}</span>)}</div></div></div><div><h3 className="font-bold text-slate-900">Private editorial decision</h3><label className="mt-3 block text-sm font-semibold text-slate-700">Next status<select value={selectedStatus} onChange={event => setStatusDrafts(current => ({ ...current, [record.id]: event.target.value as (typeof statuses)[number] }))} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal">{statuses.map(status => <option key={status} value={status}>{statusLabels[status]}</option>)}</select></label><label className="mt-3 block text-sm font-semibold text-slate-700">Private note<textarea value={notes[record.id] ?? record.privateEditorNotes ?? ""} onChange={event => setNotes(current => ({ ...current, [record.id]: event.target.value }))} rows={3} maxLength={8000} className="mt-2 w-full resize-y rounded-lg border border-slate-300 px-3 py-2 font-normal leading-relaxed" placeholder="Evidence reviewed, safety follow-up, or decision rationale. A note is required for final, scheduled, published, or removal decisions." /></label>{selectedStatus !== "received" && selectedStatus !== "consent_review" && selectedStatus !== "opsec_review" && selectedStatus !== "safety_review" && (!safeToMove || !opsecSafe || !safetySafe) && <p role="alert" className="mt-3 text-sm font-bold text-red-700">Complete each required review gate before moving into editorial review.</p>}<button disabled={review.isPending} onClick={() => review.mutate({ id: record.id, status: selectedStatus, privateEditorNotes: notes[record.id] ?? record.privateEditorNotes ?? undefined, confirmConsentReview: flagState.consent, confirmOpsecReview: flagState.opsec, confirmSafetyReview: flagState.safety })} className="mt-4 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-60"><CheckCircle2 className="h-4 w-4" />Save private decision</button>{review.error && review.variables?.id === record.id && <p role="alert" className="mt-3 text-sm font-semibold text-red-700">{review.error.message}</p>}</div></div>
        </article>;
      })}</div>}</section>
  </main><Footer /></div>;
}

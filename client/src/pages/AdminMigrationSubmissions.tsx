import { useMemo, useState } from "react";
import { Check, Clock3, FileWarning, Search, ShieldCheck, TriangleAlert, X } from "lucide-react";
import { useSearch } from "wouter";
import PageLayout from "@/components/PageLayout";
import { trpc } from "@/lib/trpc";

type Tab = "stories" | "jobs" | "removals";

const normalized = (value: unknown) => String(value ?? "").toLocaleLowerCase();
const isAwaitingAttention = (status: string) => status === "pending_review" || status === "needs_follow_up";

export default function AdminMigrationSubmissions() {
  const queryString = useSearch();
  const requestedTab = new URLSearchParams(queryString).get("queue");
  const [tab, setTab] = useState<Tab>(() => requestedTab === "jobs" || requestedTab === "removals" ? requestedTab : "stories");
  const [search, setSearch] = useState("");
  const [pendingOnly, setPendingOnly] = useState(true);
  const utils = trpc.useUtils();
  const stories = trpc.migrationCommunity.stories.adminList.useQuery();
  const jobs = trpc.migrationCommunity.employment.adminList.useQuery();
  const removals = trpc.migrationCommunity.stories.adminRemovalRequests.useQuery();
  const updateStory = trpc.migrationCommunity.stories.updateStatus.useMutation({ onSuccess: () => utils.migrationCommunity.stories.adminList.invalidate() });
  const updateJob = trpc.migrationCommunity.employment.updateStatus.useMutation({ onSuccess: () => utils.migrationCommunity.employment.adminList.invalidate() });
  const updateRemoval = trpc.migrationCommunity.stories.updateRemoval.useMutation({ onSuccess: () => utils.migrationCommunity.stories.adminRemovalRequests.invalidate() });
  const loading = stories.isLoading || jobs.isLoading || removals.isLoading;
  const unauthorized = [stories.error, jobs.error, removals.error].some(error => error?.data?.code === "FORBIDDEN");
  const term = search.trim().toLocaleLowerCase();

  const visibleStories = useMemo(() => [...(stories.data ?? [])].filter(story =>
    (!pendingOnly || isAwaitingAttention(story.status)) &&
    (!term || [story.title, story.content, story.displayName, story.contactEmail, story.authorRole, story.status].some(value => normalized(value).includes(term)))
  ).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()), [stories.data, term, pendingOnly]);
  const visibleJobs = useMemo(() => [...(jobs.data ?? [])].filter(job =>
    (!pendingOnly || isAwaitingAttention(job.status)) &&
    (!term || [job.title, job.description, job.organizationName, job.submitterEmail, job.country, job.status].some(value => normalized(value).includes(term)))
  ).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()), [jobs.data, term, pendingOnly]);
  const visibleRemovals = useMemo(() => [...(removals.data ?? [])].filter(request =>
    (!pendingOnly || isAwaitingAttention(request.status)) &&
    (!term || [request.requesterEmail, request.reason, request.storyId, request.status].some(value => normalized(value).includes(term)))
  ).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()), [removals.data, term, pendingOnly]);
  const counts = {
    stories: (stories.data ?? []).filter(item => isAwaitingAttention(item.status)).length,
    jobs: (jobs.data ?? []).filter(item => isAwaitingAttention(item.status)).length,
    removals: (removals.data ?? []).filter(item => isAwaitingAttention(item.status)).length,
  };
  const totalPending = counts.stories + counts.jobs + counts.removals;

  if (unauthorized) return <PageLayout title="Administrator Review" subtitle="Administrator access is required." heroColor="oklch(0.42 0.16 28)"><div className="container py-16"><p className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-800">You do not have permission to access the moderated submissions workspace.</p></div></PageLayout>;

  return <PageLayout title="Migration Submissions" subtitle="Review family stories, removal requests, and employment opportunities before anything becomes public." heroColor="oklch(0.48 0.12 192)" badge="Administrator only"><div className="container space-y-6 py-10">
    <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5"><div className="flex gap-3"><ShieldCheck className="h-6 w-6 shrink-0 text-amber-700" /><p className="text-sm leading-relaxed text-slate-700"><strong className="text-slate-900">Publication safeguard:</strong> submissions remain private unless you explicitly approve them. <strong className="text-slate-900">Needs follow-up</strong> keeps an individual record private and requires a private note; it never contacts a submitter or publishes content. Editorial approval does not create a verification, accessibility, endorsement, or hiring guarantee.</p></div></section>

    <section className="grid gap-4 md:grid-cols-4">
      <QueueMetric label="Total pending" value={totalPending} tone="teal" />
      <QueueMetric label="Stories" value={counts.stories} tone="rose" />
      <QueueMetric label="Employment" value={counts.jobs} tone="sky" />
      <QueueMetric label="Removal requests" value={counts.removals} tone="amber" />
    </section>

    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"><div><h2 className="font-bold text-slate-900">Review checklist</h2><p className="mt-1 text-sm leading-relaxed text-slate-600">Confirm consent and identity preference for stories. For opportunities, check that the application URL, date, description, and organization information are sufficiently clear. Do not approve claims that cannot be supported by the submitted information.</p></div><div className="relative w-full md:max-w-sm"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search queue" className="w-full rounded-xl border border-slate-300 py-2.5 pl-9 pr-3 text-sm" /></div></div></section>

    <div className="flex flex-wrap items-center gap-2">{([ ["stories", "Stories", counts.stories], ["jobs", "Employment", counts.jobs], ["removals", "Removal requests", counts.removals] ] as const).map(([id, label, count]) => <button key={id} onClick={() => setTab(id)} className={`rounded-xl px-4 py-2 text-sm font-bold ${tab === id ? "bg-slate-900 text-white" : "border border-slate-300 bg-white text-slate-700"}`}>{label} ({count})</button>)}<span className="mx-1 hidden h-7 border-l border-slate-200 sm:block" /><button onClick={() => setPendingOnly(true)} className={`rounded-xl px-4 py-2 text-sm font-bold ${pendingOnly ? "bg-teal-700 text-white" : "border border-slate-300 bg-white text-slate-700"}`}>Pending first</button><button onClick={() => setPendingOnly(false)} className={`rounded-xl px-4 py-2 text-sm font-bold ${!pendingOnly ? "bg-slate-800 text-white" : "border border-slate-300 bg-white text-slate-700"}`}>All decisions</button><span className="text-xs text-slate-500">Oldest submissions appear first. Every decision remains individual.</span></div>
    {loading && <p className="text-slate-600">Loading moderation queue…</p>}

    {tab === "stories" && <section className="space-y-4">{visibleStories.length ? visibleStories.map(story => <article key={story.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">{story.status.replaceAll("_", " ")} · {story.authorRole.replace("_", " ")}</p><h2 className="mt-1 text-xl font-bold text-slate-900">{story.title}</h2><p className="mt-1 text-sm text-slate-600">Private contact: {story.contactEmail} · Display: {story.identityPreference === "anonymous" ? "Anonymous" : story.displayName}</p></div><ReviewActions pending={updateStory.isPending} onFollowUp={adminNotes => updateStory.mutate({ id: story.id, status: "needs_follow_up", adminNotes })} onApprove={adminNotes => updateStory.mutate({ id: story.id, status: "approved", adminNotes })} onReject={adminNotes => updateStory.mutate({ id: story.id, status: "rejected", adminNotes })} onRemove={adminNotes => updateStory.mutate({ id: story.id, status: "removed", adminNotes })} /></div><QualityCues cues={[story.publicationConsent ? "Publication consent recorded" : "Consent missing — do not approve", `Identity: ${story.identityPreference.replace("_", " ")}`, `${story.content.length.toLocaleString()} characters`, story.photoPermission ? "Photo permission recorded" : "No photo permission"]} /><p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">{story.content}</p><p className="mt-3 text-xs text-slate-500">Submitted {new Date(story.createdAt).toLocaleDateString()}{story.adminNotes ? ` · Last review note: ${story.adminNotes}` : ""}</p></article>) : <EmptyQueue search={search} label="stories" />}</section>}

    {tab === "jobs" && <section className="space-y-4">{visibleJobs.length ? visibleJobs.map(job => { const expired = job.expiresAt < new Date().toISOString().slice(0, 10); return <article key={job.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">{job.status.replaceAll("_", " ")} · Expires {job.expiresAt}</p><h2 className="mt-1 text-xl font-bold text-slate-900">{job.title}</h2><p className="mt-1 text-sm text-slate-600">{job.organizationName} · {job.country} · Private contact: {job.submitterEmail}</p></div><ReviewActions pending={updateJob.isPending} onFollowUp={adminNotes => updateJob.mutate({ id: job.id, status: "needs_follow_up", adminNotes })} onApprove={adminNotes => updateJob.mutate({ id: job.id, status: "approved", adminNotes })} onReject={adminNotes => updateJob.mutate({ id: job.id, status: "rejected", adminNotes })} onRemove={adminNotes => updateJob.mutate({ id: job.id, status: "expired", adminNotes })} /></div><QualityCues cues={[expired ? "Expired — do not approve" : "Current expiration date", `Application URL: ${job.applyUrl ? "provided" : "missing"}`, `Arrangement: ${job.workArrangement.replace("_", " ")}`, job.industry ? `Industry: ${job.industry}` : "Industry not specified"]} /><p className="mt-4 text-sm leading-relaxed text-slate-700">{job.description}</p><a href={job.applyUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-bold text-teal-800 underline">Open stated application route</a>{job.adminNotes && <p className="mt-3 text-xs text-slate-500">Last review note: {job.adminNotes}</p>}</article>; }) : <EmptyQueue search={search} label="employment opportunities" />}</section>}

    {tab === "removals" && <section className="space-y-4">{visibleRemovals.length ? visibleRemovals.map(request => <article key={request.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700">{request.status.replace("_", " ")} · Story #{request.storyId}</p><h2 className="mt-1 text-lg font-bold text-slate-900">Removal request from {request.requesterEmail}</h2></div><div className="flex gap-2"><button onClick={() => updateRemoval.mutate({ id: request.id, status: "completed" })} className="rounded-lg bg-teal-700 px-3 py-2 text-sm font-bold text-white">Mark completed</button><button onClick={() => updateRemoval.mutate({ id: request.id, status: "rejected" })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700">Reject</button></div></div><p className="mt-4 text-sm leading-relaxed text-slate-700">{request.reason}</p></article>) : <EmptyQueue search={search} label="removal requests" />}</section>}
  </div></PageLayout>;
}

function QueueMetric({ label, value, tone }: { label: string; value: number; tone: "teal" | "rose" | "sky" | "amber" }) {
  const colors = { teal: "border-teal-200 bg-teal-50 text-teal-900", rose: "border-rose-200 bg-rose-50 text-rose-900", sky: "border-sky-200 bg-sky-50 text-sky-900", amber: "border-amber-200 bg-amber-50 text-amber-900" };
  return <div className={`rounded-2xl border p-4 ${colors[tone]}`}><p className="text-xs font-bold uppercase tracking-[0.12em]">{label}</p><p className="mt-1 text-3xl font-bold">{value}</p><p className="mt-1 text-xs">Awaiting review</p></div>;
}

function QualityCues({ cues }: { cues: string[] }) { return <div className="mt-4 flex flex-wrap gap-2">{cues.map(cue => <span key={cue} className={`rounded-full px-2.5 py-1 text-xs font-semibold ${cue.includes("missing") || cue.includes("Expired") ? "bg-amber-100 text-amber-900" : "bg-slate-100 text-slate-700"}`}>{cue}</span>)}</div>; }

function EmptyQueue({ search, label }: { search: string; label: string }) { return <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">{search ? `No ${label} match “${search}”.` : `No ${label} are waiting in this queue.`}</div>; }

function ReviewActions({ pending, onFollowUp, onApprove, onReject, onRemove }: { pending: boolean; onFollowUp: (notes: string) => void; onApprove: (notes?: string) => void; onReject: (notes?: string) => void; onRemove: (notes?: string) => void }) {
  const [notes, setNotes] = useState("");
  const value = notes.trim() || undefined;
  return <div className="w-full space-y-2 md:w-72"><label className="block text-xs font-bold text-slate-600">Review note (private)<textarea value={notes} onChange={event => setNotes(event.target.value)} maxLength={2000} placeholder="Why this was approved, rejected, expired, or needs follow-up…" className="mt-1 min-h-20 w-full rounded-lg border border-slate-300 p-2 text-sm font-normal" /></label><div className="flex flex-wrap gap-2"><button disabled={pending || !value} onClick={() => value && onFollowUp(value)} className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm font-bold text-amber-900 disabled:opacity-60"><Clock3 className="h-4 w-4" /> Needs follow-up</button><button disabled={pending} onClick={() => onApprove(value)} className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-3 py-2 text-sm font-bold text-white disabled:opacity-60"><Check className="h-4 w-4" /> Approve</button><button disabled={pending} onClick={() => onReject(value)} className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 disabled:opacity-60"><X className="h-4 w-4" /> Reject</button><button disabled={pending} onClick={() => onRemove(value)} className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-bold text-red-800 disabled:opacity-60"><FileWarning className="h-4 w-4" /> Remove/expire</button></div><p className="text-xs text-slate-500">Needs follow-up stays private and requires this note. It never contacts the submitter or publishes content.</p></div>;
}

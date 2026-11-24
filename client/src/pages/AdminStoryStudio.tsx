import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Home, LayoutDashboard, LockKeyhole, MessageSquare, PlayCircle, Trash2 } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";

const navigation = [
  { icon: MessageSquare, label: "Private story review", path: "/admin/story-studio" },
  { icon: LayoutDashboard, label: "Admin dashboard", path: "/admin" },
  { icon: Home, label: "Ability Village", path: "/" },
];
const statusLabels: Record<string, string> = { received: "Received — private", needs_follow_up: "Needs clarification", ready_for_contact: "Ready for permission conversation", declined: "Declined — private", withdrawn: "Withdrawn" };
export default function AdminStoryStudio() {
  const { user, loading } = useAuth();
  const utils = trpc.useUtils();
  const queue = trpc.storyStudio.adminList.useQuery(undefined, { enabled: user?.role === "admin", refetchOnWindowFocus: false, retry: false });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<"needs_follow_up" | "ready_for_contact" | "declined">("needs_follow_up");
  const [filter, setFilter] = useState("all");
  const [message, setMessage] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [mediaMime, setMediaMime] = useState("");
  const review = trpc.storyStudio.review.useMutation({ onSuccess: () => { void utils.storyStudio.adminList.invalidate(); setMessage("Review saved. The story is still private."); window.scrollTo({ top: 0, behavior: "instant" }); }, onError: () => setMessage("Review could not be saved. Check the record, consent choice and private note, then retry.") });
  const remove = trpc.storyStudio.adminWithdraw.useMutation({ onSuccess: () => { setMediaUrl(""); void utils.storyStudio.adminList.invalidate(); setMessage("Submission withdrawn. Story, contact details and recording access removed."); window.scrollTo({ top: 0, behavior: "instant" }); }, onError: () => setMessage("The submission could not be withdrawn. Please retry.") });
  const media = trpc.storyStudio.getMedia.useMutation({ onError: () => setMessage("This recording is unavailable, or the submission has been withdrawn.") });
  useEffect(() => () => { void utils.storyStudio.adminList.reset(); }, [utils]);
  useEffect(() => {
    setMediaUrl(""); setMessage("");
  }, [selectedId]);
  useEffect(() => { if (!mediaUrl) return; return () => URL.revokeObjectURL(mediaUrl); }, [mediaUrl]);
  const selected = queue.data?.find(row => row.id === selectedId);
  const openMedia = async () => {
    if (!selected) return;
    setMessage("");
    try {
      const result = await media.mutateAsync({ id: selected.id });
      const raw = atob(result.base64); const bytes = new Uint8Array(raw.length);
      for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
      const url = URL.createObjectURL(new Blob([bytes], { type: result.mime }));
      setMediaMime(result.mime); setMediaUrl(url); media.reset();
    } catch { /* The mutation presents a privacy-safe message. */ }
  };
  const pick = (id: string) => { setSelectedId(id); setNotes(""); setStatus("needs_follow_up"); };
  const visible = (queue.data ?? []).filter(row => filter === "all" || row.status === filter);
  return <><SEO title="Private story review" description="Authorized administration of private Ability Village story submissions." url="/admin/story-studio" noindex />
    {loading ? <p role="status" className="p-8">Checking access…</p> : user && user.role !== "admin" ? <main className="mx-auto max-w-xl p-8"><h1 className="font-serif text-3xl font-bold">Administrator access required</h1><p className="mt-4 leading-7">Private stories are not available to this account. No access changes have been made.</p><Link href="/" className="mt-5 inline-block font-bold text-teal-800 underline">Back to Ability Village</Link></main> : <DashboardLayout navigation={navigation}>
      <section className="mx-auto max-w-6xl p-2 sm:p-5"><div className="flex items-start gap-3"><LockKeyhole aria-hidden="true" className="mt-1 h-7 w-7 shrink-0 text-teal-700" /><div><h1 className="font-serif text-3xl font-bold">Private story review</h1><p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">This is the separate, adult first-person Story Studio queue. It does not publish stories or activate Magazine intake. Featuring a story requires a separate documented release and an approved public copy, outside this workflow. Never treat optional interest as a release.</p></div></div>
      <div className="mt-6 flex flex-wrap items-center gap-3"><label className="text-sm font-bold">Status <select value={filter} onChange={event => setFilter(event.target.value)} className="ml-2 rounded-lg border border-slate-300 bg-white p-2"><option value="all">All recent submissions</option>{Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label><Button variant="outline" onClick={() => void queue.refetch()}>Refresh</Button></div><p className="mt-2 text-xs text-slate-500">Shows up to 100 recent submissions; this is not a complete historical export.</p>
      {queue.isLoading ? <p role="status" className="py-10">Loading private submissions…</p> : queue.isError ? <div role="alert" className="mt-6 rounded-xl bg-red-50 p-5 text-red-900">The private queue could not be loaded. Try Refresh.</div> : <div className="mt-6 grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]"><section aria-label="Private submissions" className="space-y-3">{!visible.length && <p className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600">No recent submissions match this status.</p>}{visible.map(row => <button type="button" key={row.id} aria-pressed={selectedId === row.id} onClick={() => pick(row.id)} className={`w-full rounded-xl border p-4 text-left focus-visible:ring-2 focus-visible:ring-teal-700 ${selectedId === row.id ? "border-teal-700 bg-teal-50" : "border-slate-200 bg-white"}`}><span className="block break-words font-bold">{row.title || "Withdrawn submission"}</span><span className="mt-2 block text-xs text-slate-600">{row.format} · {statusLabels[row.status]}</span><span className="mt-1 block text-xs text-slate-500">{new Date(row.createdAtMs).toLocaleString()}</span></button>)}</section>
        <section aria-label="Selected story" className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5">{!selected ? <p className="text-slate-600">Select a submission to review privately.</p> : <><h2 className="break-words font-serif text-2xl font-bold">{selected.title || "Withdrawn submission"}</h2><p className="mt-3 text-sm text-slate-700">{statusLabels[selected.status]} · {selected.format}</p>{selected.status === "withdrawn" ? <p className="mt-5 text-sm leading-7 text-slate-600">Story and contact information were removed. This record cannot be returned to review.</p> : <><dl className="mt-5 space-y-2 break-words text-sm"><div><dt className="inline font-bold">Display identity: </dt><dd className="inline">{selected.displayName} ({selected.identityPreference})</dd></div><div><dt className="inline font-bold">Private contact: </dt><dd className="inline">{selected.contactEmail}</dd></div><div><dt className="inline font-bold">Topic: </dt><dd className="inline">{selected.topic ?? "general"}</dd></div><div><dt className="inline font-bold">Featuring interest: </dt><dd className="inline">{selected.consideration ? "Yes — contact only, not publication permission" : "No — private review only"}</dd></div><div><dt className="inline font-bold">Review-consent version: </dt><dd className="inline">{selected.consentVersion}</dd></div></dl>{selected.content && <p className="mt-5 whitespace-pre-wrap break-words rounded-xl bg-slate-50 p-4 text-sm leading-7">{selected.content}</p>}
          {selected.format !== "text" && <div className="mt-5">{mediaUrl ? <>{mediaMime.startsWith("video/") ? <video aria-label="Private review video" controls playsInline src={mediaUrl} className="max-h-96 w-full rounded-xl" /> : <audio aria-label="Private review audio" controls src={mediaUrl} className="w-full" />}<Button variant="outline" className="mt-3" onClick={() => setMediaUrl("")}>Close recording</Button></> : <Button variant="outline" disabled={media.isPending} onClick={openMedia}><PlayCircle aria-hidden="true" className="h-4 w-4" />{media.isPending ? "Opening privately…" : "Open encrypted recording for review"}</Button>}</div>}
          {selected.adminNotes && <p className="mt-5 whitespace-pre-wrap break-words text-sm leading-7"><strong>Previous private note:</strong> {selected.adminNotes}</p>}
          <form className="mt-6 space-y-4 border-t border-slate-200 pt-5" onSubmit={event => { event.preventDefault(); review.mutate({ id: selected.id, status, adminNotes: notes.trim() }); }}><label className="block text-sm font-bold">Review decision<select value={status} onChange={event => setStatus(event.target.value as typeof status)} className="mt-2 w-full rounded-xl border border-slate-300 p-3 font-normal"><option value="needs_follow_up">Needs clarification — private</option><option value="ready_for_contact" disabled={!selected.consideration}>Ready for separate permission conversation</option><option value="declined">Declined — private</option></select></label><label className="block text-sm font-bold">Private review note (required, 10–4,000 characters)<textarea required minLength={10} maxLength={4000} rows={4} value={notes} onChange={event => setNotes(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 p-3 font-normal" /></label><div className="flex flex-wrap gap-3"><Button type="submit" disabled={review.isPending || remove.isPending}>Save private review</Button><Button type="button" variant="outline" disabled={review.isPending || remove.isPending} className="text-red-800" onClick={() => { if (window.confirm("Withdraw this submission and remove its story, contact details and recording access? This cannot be undone.")) remove.mutate({ id: selected.id, confirm: true }); }}><Trash2 aria-hidden="true" className="h-4 w-4" />Withdraw & remove content</Button></div></form>
        </>}</>}{message && <p role="status" className="mt-5 rounded-xl bg-teal-50 p-4 text-sm text-teal-950">{message}</p>}</section>
      </div>}
    </section></DashboardLayout>}
  </>;
}

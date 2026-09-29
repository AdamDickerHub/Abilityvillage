import { useState } from "react";
import { Link } from "wouter";
import { Archive, BellRing, CheckCircle2, Clock3, ExternalLink, Loader2, Pencil, Plus, Save, ShieldAlert, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";

type Tone = "teal" | "blue" | "amber" | "rose";
type Placement = "sitewide" | "homepage";
type Audience = "all" | "signed_in" | "signed_out";
type Status = "draft" | "published" | "archived";

type NoticeForm = {
  title: string;
  message: string;
  ctaLabel: string;
  ctaUrl: string;
  placement: Placement;
  audience: Audience;
  tone: Tone;
  dismissible: boolean;
  status: Status;
  startsAt: string;
  endsAt: string;
};

const initialForm: NoticeForm = { title: "", message: "", ctaLabel: "", ctaUrl: "", placement: "sitewide", audience: "all", tone: "teal", dismissible: true, status: "draft", startsAt: "", endsAt: "" };
const labelForStatus: Record<Status, string> = { draft: "Draft", published: "Published", archived: "Archived" };
const statusTone: Record<Status, string> = { draft: "bg-slate-100 text-slate-700", published: "bg-emerald-50 text-emerald-800", archived: "bg-slate-100 text-slate-500" };

function toInputDate(value: Date | string | null | undefined) {
  if (!value) return "";
  const date = new Date(value);
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 16);
}

function toDate(value: string) { return value ? new Date(value) : null; }
function dateLabel(value: Date | string | null | undefined) { return value ? new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }) : "No schedule limit"; }

export default function AdminSiteNotifications() {
  const { user, loading, isAuthenticated } = useAuth();
  const utils = trpc.useUtils();
  const isAdmin = isAuthenticated && user?.role === "admin";
  const announcements = trpc.siteAnnouncements.adminList.useQuery(undefined, { enabled: isAdmin });
  const [form, setForm] = useState<NoticeForm>(initialForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [feedback, setFeedback] = useState("");
  const [formError, setFormError] = useState("");

  const invalidate = () => {
    void utils.siteAnnouncements.adminList.invalidate();
    void utils.siteAnnouncements.active.invalidate();
  };
  const create = trpc.siteAnnouncements.create.useMutation({ onSuccess: () => { invalidate(); setForm(initialForm); setFeedback("Notification saved."); setFormError(""); }, onError: error => setFormError(error.message) });
  const update = trpc.siteAnnouncements.update.useMutation({ onSuccess: () => { invalidate(); setForm(initialForm); setEditingId(null); setFeedback("Notification updated."); setFormError(""); }, onError: error => setFormError(error.message) });
  const archive = trpc.siteAnnouncements.archive.useMutation({ onSuccess: () => { invalidate(); setFeedback("Notification archived. It is no longer visible to visitors."); } });

  const edit = (announcement: any) => {
    setEditingId(announcement.id);
    setForm({
      title: announcement.title,
      message: announcement.message,
      ctaLabel: announcement.ctaLabel ?? "",
      ctaUrl: announcement.ctaUrl ?? "",
      placement: announcement.placement,
      audience: announcement.audience,
      tone: announcement.tone,
      dismissible: announcement.dismissible,
      status: announcement.status,
      startsAt: toInputDate(announcement.startsAt),
      endsAt: toInputDate(announcement.endsAt),
    });
    setFormError("");
    setFeedback("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    setFeedback("");
    setFormError("");
    const payload = { ...form, ctaLabel: form.ctaLabel.trim() || null, ctaUrl: form.ctaUrl.trim() || null, startsAt: toDate(form.startsAt), endsAt: toDate(form.endsAt) };
    if (editingId) update.mutate({ id: editingId, ...payload });
    else create.mutate(payload);
  };

  if (loading) return <div className="min-h-screen bg-slate-50"><Header /><main className="flex min-h-screen items-center justify-center pt-24"><Loader2 className="h-8 w-8 animate-spin text-teal-700" /></main><Footer /></div>;
  if (!isAdmin) return <div className="min-h-screen bg-slate-50"><Header /><main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 pt-24 text-center"><ShieldAlert className="h-12 w-12 text-rose-500" /><h1 className="mt-5 font-serif text-3xl font-bold text-slate-950">Administrator access required</h1><p className="mt-3 text-slate-600">Site notifications are managed by Ability Village administrators.</p><Link href="/" className="mt-6 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800">Return home</Link></main><Footer /></div>;

  const busy = create.isPending || update.isPending;
  return <div className="min-h-screen bg-slate-50"><SEO title="Site Notifications — Ability Village" description="Administrator workspace for Ability Village site notifications." url="/admin/site-notifications" noindex /><Header /><main className="pt-[88px]"><section className="border-b border-slate-800 bg-slate-950 px-4 py-10 text-white"><div className="mx-auto max-w-6xl"><div className="flex flex-wrap items-center gap-2 text-sm text-slate-300"><Link href="/admin" className="font-semibold text-teal-200 hover:text-white">Admin dashboard</Link><span aria-hidden="true">/</span><span>Site notifications</span></div><div className="mt-5 flex flex-wrap items-end justify-between gap-4"><div><div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-400/15 text-teal-200"><BellRing className="h-6 w-6" /></span><h1 className="font-serif text-4xl font-bold tracking-tight">Site notifications</h1></div><p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">Create accessible, targeted announcements for the public site. Schedule them, choose who sees them, and retire them without changing code.</p></div><Link href="/admin" className="rounded-xl border border-slate-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/10">Back to admin</Link></div></div></section><section className="mx-auto grid max-w-6xl gap-7 px-4 py-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.35fr)]"><form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between gap-3"><div><h2 className="font-serif text-2xl font-bold text-slate-950">{editingId ? "Edit notification" : "Create notification"}</h2><p className="mt-1 text-sm text-slate-600">The message appears as a visible banner, not a browser push alert.</p></div>{editingId && <button type="button" onClick={() => { setEditingId(null); setForm(initialForm); setFormError(""); }} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Cancel notification edit"><X className="h-5 w-5" /></button>}</div>{feedback && <p className="mt-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-800">{feedback}</p>}{formError && <p role="alert" className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm font-medium text-rose-800">{formError}</p>}<label className="mt-5 block text-sm font-bold text-slate-800">Heading<input required maxLength={160} value={form.title} onChange={event => setForm(previous => ({ ...previous, title: event.target.value }))} placeholder="New support resource available" className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-teal-700 focus:ring-4 focus:ring-teal-100" /></label><label className="mt-4 block text-sm font-bold text-slate-800">Message<textarea required maxLength={600} value={form.message} onChange={event => setForm(previous => ({ ...previous, message: event.target.value }))} rows={4} placeholder="Share the most important information in plain language." className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-teal-700 focus:ring-4 focus:ring-teal-100" /></label><div className="mt-4 grid gap-4 sm:grid-cols-2"><label className="block text-sm font-bold text-slate-800">Button label<input maxLength={80} value={form.ctaLabel} onChange={event => setForm(previous => ({ ...previous, ctaLabel: event.target.value }))} placeholder="Learn more" className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-teal-700 focus:ring-4 focus:ring-teal-100" /></label><label className="block text-sm font-bold text-slate-800">Button link<input maxLength={1024} value={form.ctaUrl} onChange={event => setForm(previous => ({ ...previous, ctaUrl: event.target.value }))} placeholder="/resources or https://…" className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-teal-700 focus:ring-4 focus:ring-teal-100" /></label></div><div className="mt-4 grid gap-4 sm:grid-cols-2"><FieldSelect label="Visibility" value={form.status} onChange={value => setForm(previous => ({ ...previous, status: value as Status }))} options={[["draft", "Draft — administrators only"], ["published", "Published — show when scheduled"], ["archived", "Archived — hidden"]]} /><FieldSelect label="Placement" value={form.placement} onChange={value => setForm(previous => ({ ...previous, placement: value as Placement }))} options={[["sitewide", "Site-wide banner"], ["homepage", "Homepage only"]]} /><FieldSelect label="Audience" value={form.audience} onChange={value => setForm(previous => ({ ...previous, audience: value as Audience }))} options={[["all", "Everyone"], ["signed_in", "Signed-in visitors"], ["signed_out", "Visitors not signed in"]]} /><FieldSelect label="Style" value={form.tone} onChange={value => setForm(previous => ({ ...previous, tone: value as Tone }))} options={[["teal", "Teal"], ["blue", "Blue"], ["amber", "Amber"], ["rose", "Rose"]]} /></div><div className="mt-4 grid gap-4 sm:grid-cols-2"><label className="block text-sm font-bold text-slate-800">Start time <span className="font-normal text-slate-500">(optional)</span><input type="datetime-local" value={form.startsAt} onChange={event => setForm(previous => ({ ...previous, startsAt: event.target.value }))} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-teal-700 focus:ring-4 focus:ring-teal-100" /></label><label className="block text-sm font-bold text-slate-800">End time <span className="font-normal text-slate-500">(optional)</span><input type="datetime-local" value={form.endsAt} onChange={event => setForm(previous => ({ ...previous, endsAt: event.target.value }))} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-teal-700 focus:ring-4 focus:ring-teal-100" /></label></div><label className="mt-4 flex items-start gap-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-700"><input type="checkbox" checked={form.dismissible} onChange={event => setForm(previous => ({ ...previous, dismissible: event.target.checked }))} className="mt-0.5 h-4 w-4 accent-teal-700" /><span><strong>Allow dismissal for this browser session</strong><br /><span className="text-xs text-slate-500">Any material edit shows the notice again because it creates a new notification version.</span></span></label><button disabled={busy} className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-60"><Save className="h-4 w-4" />{busy ? "Saving…" : editingId ? "Save notification" : "Create notification"}</button></form><section className="rounded-2xl border border-slate-200 bg-white shadow-sm" aria-labelledby="managed-notifications-heading"><div className="border-b border-slate-100 px-5 py-5"><h2 id="managed-notifications-heading" className="font-serif text-2xl font-bold text-slate-950">Managed notifications</h2><p className="mt-1 text-sm text-slate-600">Published notifications appear only during their configured schedule. Archiving is reversible: edit and publish a new message when ready.</p></div>{announcements.isLoading ? <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-teal-700" /></div> : !announcements.data?.length ? <div className="px-6 py-16 text-center"><BellRing className="mx-auto h-11 w-11 text-slate-300" /><h3 className="mt-4 text-lg font-bold text-slate-900">No notifications yet</h3><p className="mt-2 text-sm text-slate-600">Create a draft or publish a time-sensitive site notice from the form.</p></div> : <ul className="divide-y divide-slate-100">{announcements.data.map((announcement: any) => <li key={announcement.id} className="p-5"><div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${statusTone[announcement.status as Status]}`}>{labelForStatus[announcement.status as Status]}</span><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">{announcement.placement === "sitewide" ? "Site-wide" : "Homepage"}</span><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">{String(announcement.audience).replace("_", " ")}</span></div><h3 className="mt-3 text-lg font-bold text-slate-950">{announcement.title}</h3><p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">{announcement.message}</p><dl className="mt-3 grid gap-x-5 gap-y-1 text-xs text-slate-500 sm:grid-cols-2"><div><dt className="inline font-semibold text-slate-700">Starts: </dt><dd className="inline">{dateLabel(announcement.startsAt)}</dd></div><div><dt className="inline font-semibold text-slate-700">Ends: </dt><dd className="inline">{dateLabel(announcement.endsAt)}</dd></div>{announcement.ctaUrl && <div className="sm:col-span-2"><dt className="inline font-semibold text-slate-700">Action: </dt><dd className="inline"><a href={announcement.ctaUrl} target={announcement.ctaUrl.startsWith("/") ? undefined : "_blank"} rel="noreferrer" className="font-bold text-teal-800 underline">{announcement.ctaLabel} <ExternalLink className="inline h-3 w-3" /></a></dd></div>}</dl></div><div className="flex shrink-0 flex-wrap gap-2"><button type="button" onClick={() => edit(announcement)} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50"><Pencil className="h-3.5 w-3.5" />Edit</button>{announcement.status !== "archived" && <button type="button" disabled={archive.isPending} onClick={() => archive.mutate({ id: announcement.id })} className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-bold text-rose-800 hover:bg-rose-100 disabled:opacity-60"><Archive className="h-3.5 w-3.5" />Archive</button>}</div></div></li>)}</ul>}</section></section></main><Footer /></div>;
}

function FieldSelect({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: [string, string][] }) {
  return <label className="block text-sm font-bold text-slate-800">{label}<select value={value} onChange={event => onChange(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal outline-none focus:border-teal-700 focus:ring-4 focus:ring-teal-100">{options.map(([optionValue, optionLabel]) => <option key={optionValue} value={optionValue}>{optionLabel}</option>)}</select></label>;
}

import { ChangeEvent, useState } from "react";
import { Link } from "wouter";
import {
  AlertCircle,
  BarChart3,
  Bot,
  CheckCircle2,
  ChevronRight,
  FileImage,
  FileText,
  Flag,
  LayoutDashboard,
  Link2,
  Loader2,
  Menu,
  Pencil,
  Plus,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  UploadCloud,
  Users,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { HOME_HERO_IMAGE_CHOICES, getHomeHeroImageChoice } from "@/data/homeHeroImages";

type Tab = "dashboard" | "pages" | "content" | "media" | "navigation" | "seo" | "affiliates" | "forms" | "events" | "workflow" | "ai" | "access";
type PageStatus = "draft" | "review" | "published" | "scheduled" | "archived" | "deleted";

const editorScopeOptions = [
  { id: "pages", label: "Pages & sections", detail: "Create, edit, schedule, and manage CMS pages." },
  { id: "site_content", label: "Live site content", detail: "Edit approved text and image content blocks." },
  { id: "media", label: "Media library", detail: "Upload and organize approved images with alt text." },
  { id: "affiliates", label: "Affiliate links", detail: "Manage approved affiliate destinations and campaigns." },
  { id: "ai_drafts", label: "AI drafts", detail: "Create private content drafts for review before publishing." },
] as const;

const statusStyles: Record<PageStatus, string> = {
  draft: "bg-slate-100 text-slate-700",
  review: "bg-amber-50 text-amber-700",
  published: "bg-emerald-50 text-emerald-700",
  scheduled: "bg-sky-50 text-sky-700",
  archived: "bg-gray-100 text-gray-600",
  deleted: "bg-red-50 text-red-700",
};

const sectionTypes = [
  "hero", "text", "rich_text", "image", "image_text", "video", "cta",
  "cards", "features", "comparison", "faq", "statistics", "logo_grid",
  "team", "blog_feed", "resources", "form", "newsletter", "contact", "embed",
] as const;

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-2xl border border-slate-100 bg-white p-5 shadow-sm ${className}`}>{children}</section>;
}

function Button({ children, onClick, disabled = false, kind = "primary" }: { children: React.ReactNode; onClick?: () => void; disabled?: boolean; kind?: "primary" | "secondary" | "danger" }) {
  const styles = {
    primary: "bg-teal-700 text-white hover:bg-teal-800",
    secondary: "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
    danger: "border border-red-100 bg-red-50 text-red-700 hover:bg-red-100",
  };
  return <button type="button" onClick={onClick} disabled={disabled} className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${styles[kind]}`}>{children}</button>;
}

function Input({ label, value, onChange, placeholder = "", help = "" }: { label: string; value: string; onChange: (value: string) => void; placeholder?: string; help?: string }) {
  return <label className="block"><span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">{label}</span><input value={value} onChange={event => onChange(event.target.value)} placeholder={placeholder} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100" />{help && <span className="mt-1 block text-xs text-slate-500">{help}</span>}</label>;
}

function TextArea({ label, value, onChange, rows = 4, help = "" }: { label: string; value: string; onChange: (value: string) => void; rows?: number; help?: string }) {
  return <label className="block"><span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">{label}</span><textarea value={value} onChange={event => onChange(event.target.value)} rows={rows} className="w-full resize-y rounded-xl border border-slate-200 px-3 py-2.5 text-sm leading-relaxed outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100" />{help && <span className="mt-1 block text-xs text-slate-500">{help}</span>}</label>;
}

export default function CMSWorkspace() {
  const { user, loading, isAuthenticated } = useAuth();
  const role = user?.role ?? "user";
  const canAuthor = role === "author" || role === "editor" || role === "admin";
  const canEditor = role === "editor" || role === "admin";
  const canAdmin = role === "admin";
  const [tab, setTab] = useState<Tab>("dashboard");
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pageId, setPageId] = useState<number | null>(null);
  const [pageTitle, setPageTitle] = useState("");
  const [pageSlug, setPageSlug] = useState("");
  const [pageStatus, setPageStatus] = useState<PageStatus>("draft");
  const [scheduledAt, setScheduledAt] = useState("");
  const [pageTemplate, setPageTemplate] = useState("standard");
  const [seoTitle, setSeoTitle] = useState("");
  const [description, setDescription] = useState("");
  const [socialImage, setSocialImage] = useState("");
  const [schemaType, setSchemaType] = useState("WebPage");
  const [customSchema, setCustomSchema] = useState("");
  const [sectionType, setSectionType] = useState<(typeof sectionTypes)[number]>("hero");
  const [sectionData, setSectionData] = useState('{\n  "heading": "",\n  "body": ""\n}');
  const [contentDrafts, setContentDrafts] = useState<Record<string, string>>({});
  const [mediaAlt, setMediaAlt] = useState("");
  const [mediaFolder, setMediaFolder] = useState("general");
  const [menu, setMenu] = useState<"main" | "footer" | "utility">("main");
  const [navLabel, setNavLabel] = useState("");
  const [navHref, setNavHref] = useState("/");
  const [settingKey, setSettingKey] = useState("");
  const [settingGroup, setSettingGroup] = useState("general");
  const [settingLabel, setSettingLabel] = useState("");
  const [settingValue, setSettingValue] = useState("");
  const [redirectFrom, setRedirectFrom] = useState("");
  const [redirectTo, setRedirectTo] = useState("");
  const [affiliateName, setAffiliateName] = useState("");
  const [affiliateDestination, setAffiliateDestination] = useState("");
  const [affiliateUrl, setAffiliateUrl] = useState("");
  const [affiliateNetwork, setAffiliateNetwork] = useState("Amazon");
  const [aiTask, setAiTask] = useState<"improve" | "rewrite" | "faq" | "seo" | "schema" | "related">("improve");
  const [aiSource, setAiSource] = useState("");
  const [aiOutput, setAiOutput] = useState("");
  const [seriesTitle, setSeriesTitle] = useState("");
  const [seriesDescription, setSeriesDescription] = useState("");
  const [seriesOrganizer, setSeriesOrganizer] = useState("Ability Village");
  const [seriesFirstDate, setSeriesFirstDate] = useState("");
  const [seriesTime, setSeriesTime] = useState("7:00 PM Central");
  const [seriesCount, setSeriesCount] = useState("12");
  const [seriesInterval, setSeriesInterval] = useState("1");
  const [seriesRegistrationUrl, setSeriesRegistrationUrl] = useState("");

  const dashboard = trpc.cms.dashboard.useQuery(undefined, { enabled: isAuthenticated && canAuthor });
  const pages = trpc.cms.pages.list.useQuery({ includeDeleted: false }, { enabled: isAuthenticated && canAuthor });
  const sections = trpc.cms.sections.list.useQuery({ pageId: pageId ?? 0 }, { enabled: isAuthenticated && pageId !== null });
  const revisions = trpc.cms.revisions.list.useQuery({ entityType: "page", entityId: String(pageId ?? "") }, { enabled: isAuthenticated && canEditor && pageId !== null });
  const media = trpc.cms.media.list.useQuery(undefined, { enabled: isAuthenticated && canAuthor });
  const content = trpc.siteContent.getAll.useQuery(undefined, { enabled: isAuthenticated && canEditor });
  const navigation = trpc.cms.navigation.list.useQuery(undefined, { enabled: isAuthenticated && canAdmin });
  const settings = trpc.cms.settings.list.useQuery(undefined, { enabled: isAuthenticated && canAdmin });
  const redirects = trpc.cms.redirects.list.useQuery(undefined, { enabled: isAuthenticated && canAdmin });
  const affiliates = trpc.cms.affiliates.list.useQuery(undefined, { enabled: isAuthenticated && canEditor });
  const leads = trpc.cms.leads.useQuery(undefined, { enabled: isAuthenticated && canAdmin });
  const formOverview = trpc.cms.forms.overview.useQuery(undefined, { enabled: isAuthenticated && canAdmin });
  const myPermissions = trpc.cms.permissions.mine.useQuery(undefined, { enabled: isAuthenticated && canAuthor });
  const editorPermissions = trpc.cms.permissions.list.useQuery(undefined, { enabled: isAuthenticated && canAdmin });
  const hasScope = (scope: (typeof editorScopeOptions)[number]["id"]) => canAdmin || Boolean(myPermissions.data?.scopes.includes(scope));

  const success = (text: string) => { setError(null); setNotice(text); window.setTimeout(() => setNotice(current => current === text ? null : current), 3200); };
  const failure = (text: string) => { setNotice(null); setError(text); };
  const resetPage = () => { setPageId(null); setPageTitle(""); setPageSlug(""); setPageStatus("draft"); setScheduledAt(""); setPageTemplate("standard"); setSeoTitle(""); setDescription(""); setSocialImage(""); setSchemaType("WebPage"); setCustomSchema(""); };

  const pageSave = trpc.cms.pages.save.useMutation({ onSuccess: result => { setPageId(result.id); success("Page saved. A revision was recorded."); void pages.refetch(); }, onError: result => failure(result.message) });
  const pageArchive = trpc.cms.pages.softDelete.useMutation({ onSuccess: () => { resetPage(); success("Page archived."); void pages.refetch(); }, onError: result => failure(result.message) });
  const sectionsSave = trpc.cms.sections.replace.useMutation({ onSuccess: () => { success("Sections saved with a revision."); void sections.refetch(); }, onError: result => failure(result.message) });
  const mediaUpload = trpc.cms.media.upload.useMutation({ onSuccess: result => { success("Image uploaded. Its URL was copied for use in page content."); navigator.clipboard?.writeText(result.url).catch(() => undefined); setMediaAlt(""); void media.refetch(); }, onError: result => failure(result.message) });
  const mediaArchive = trpc.cms.media.remove.useMutation({ onSuccess: () => { success("Media archived safely."); void media.refetch(); }, onError: result => failure(result.message) });
  const contentSave = trpc.siteContent.update.useMutation({ onSuccess: () => { success("Live content saved."); void content.refetch(); }, onError: result => failure(result.message) });
  const navigationSave = trpc.cms.navigation.save.useMutation({ onSuccess: () => { setNavLabel(""); setNavHref("/"); success("Navigation item saved."); void navigation.refetch(); }, onError: result => failure(result.message) });
  const navigationRemove = trpc.cms.navigation.remove.useMutation({ onSuccess: () => { success("Navigation item removed."); void navigation.refetch(); }, onError: result => failure(result.message) });
  const settingSave = trpc.cms.settings.save.useMutation({ onSuccess: () => { setSettingKey(""); setSettingLabel(""); setSettingValue(""); success("Site setting saved."); void settings.refetch(); }, onError: result => failure(result.message) });
  const redirectSave = trpc.cms.redirects.save.useMutation({ onSuccess: () => { setRedirectFrom(""); setRedirectTo(""); success("Redirect saved."); void redirects.refetch(); }, onError: result => failure(result.message) });
  const redirectRemove = trpc.cms.redirects.remove.useMutation({ onSuccess: () => { success("Redirect removed."); void redirects.refetch(); }, onError: result => failure(result.message) });
  const affiliateSave = trpc.cms.affiliates.save.useMutation({ onSuccess: () => { setAffiliateName(""); setAffiliateDestination(""); setAffiliateUrl(""); success("Affiliate link saved."); void affiliates.refetch(); }, onError: result => failure(result.message) });
  const practiceReview = trpc.cms.forms.reviewPractice.useMutation({ onSuccess: () => { success("Practice submission updated and recorded in the CMS workflow."); void formOverview.refetch(); void leads.refetch(); }, onError: result => failure(result.message) });
  const aiDraft = trpc.cms.aiDraft.useMutation({ onSuccess: result => { setAiOutput(result.draft); success("Review draft ready. It has not been published."); }, onError: result => failure(result.message) });
  const seriesCreate = trpc.cms.eventSeries.createOnline.useMutation({ onSuccess: result => { setSeriesTitle(""); setSeriesDescription(""); setSeriesFirstDate(""); setSeriesRegistrationUrl(""); success(`${result.count} online event occurrences created as one reusable series.`); }, onError: result => failure(result.message) });
  const editorPermissionSave = trpc.cms.permissions.save.useMutation({ onSuccess: () => { success("Editor access saved."); void editorPermissions.refetch(); }, onError: result => failure(result.message) });

  const selectPage = (page: any) => {
    setPageId(page.id);
    setPageTitle(page.title);
    setPageSlug(page.slug);
    setPageStatus(page.status);
    setScheduledAt(page.scheduledAt ? new Date(page.scheduledAt).toISOString().slice(0, 16) : "");
    setPageTemplate(page.template);
    setSeoTitle(page.seoTitle ?? "");
    setDescription(page.metaDescription ?? "");
    setSocialImage(page.socialImage ?? "");
    setSchemaType(page.schemaType ?? "WebPage");
    setCustomSchema(page.customSchema ?? "");
  };

  const saveCurrentPage = () => {
    pageSave.mutate({ id: pageId ?? undefined, title: pageTitle, slug: pageSlug, template: pageTemplate, status: pageStatus, scheduledAt: scheduledAt ? new Date(scheduledAt) : null, seoTitle: seoTitle || null, metaDescription: description || null, canonicalUrl: null, indexable: true, followLinks: true, ogTitle: null, ogDescription: null, socialImage: socialImage || null, schemaType, customSchema: customSchema || null, breadcrumbEnabled: true });
  };

  const addSection = () => {
    if (!pageId) return;
    const existing = (sections.data ?? []).map(section => ({ id: section.id, sectionType: section.sectionType, visible: section.visible, data: section.data }));
    sectionsSave.mutate({ pageId, sections: [...existing, { sectionType, visible: true, data: sectionData }] });
  };

  const onMediaFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.type)) return failure("Choose a JPG, PNG, WebP, or GIF image.");
    if (file.size > 3_500_000) return failure("Choose an image smaller than 3.5 MB.");
    const reader = new FileReader();
    reader.onload = () => {
      const base64Data = String(reader.result).split(",")[1];
      if (base64Data) mediaUpload.mutate({ filename: file.name, mimeType: file.type as "image/jpeg" | "image/png" | "image/webp" | "image/gif", base64Data, folder: mediaFolder, altText: mediaAlt || undefined });
    };
    reader.readAsDataURL(file);
  };

  if (loading) return <div className="flex min-h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-teal-700" /></div>;
  if (!isAuthenticated || !canAuthor) return <div className="min-h-screen bg-slate-50"><Header /><main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 pt-28 text-center"><ShieldCheck className="mb-4 h-12 w-12 text-teal-700" /><h1 className="font-serif text-3xl font-bold text-slate-900">CMS access required</h1><p className="mt-3 text-slate-600">This workspace is available to approved authors, editors, and administrators.</p><Link href="/" className="mt-6 font-semibold text-teal-700">Return to Ability Village</Link></main></div>;

  const allTabs: { id: Tab; label: string; icon: React.ElementType; scope?: (typeof editorScopeOptions)[number]["id"]; editor?: boolean; admin?: boolean }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "pages", label: "Pages", icon: FileText, scope: "pages" },
    { id: "content", label: "Site Content", icon: Pencil, scope: "site_content" },
    { id: "media", label: "Media", icon: FileImage, scope: "media" },
    { id: "navigation", label: "Navigation", icon: Menu, admin: true },
    { id: "seo", label: "SEO & Redirects", icon: Link2, admin: true },
    { id: "affiliates", label: "Affiliate Links", icon: Link2, scope: "affiliates" },
    { id: "forms", label: "Forms & Leads", icon: Users, admin: true },
    { id: "events", label: "Event Series", icon: Menu, admin: true },
    { id: "access", label: "Editor Access", icon: ShieldCheck, admin: true },
    { id: "workflow", label: "Workflow", icon: Users },
    { id: "ai", label: "AI Drafts", icon: Sparkles, scope: "ai_drafts" },
  ];
  const tabs = allTabs.filter(item => (!item.editor || canEditor) && (!item.scope || hasScope(item.scope)) && (!item.admin || canAdmin));

  return <div className="min-h-screen bg-slate-50">
    <SEO title="Ability Village CMS" description="Secure Ability Village content management workspace." url="/editors" noindex />
    <Header />
    <main className="pt-[88px]">
      <section className="border-b border-slate-800 bg-[oklch(0.22_0.06_240)] px-4 py-7 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-200">Ability Village CMS</p><h1 className="mt-1 font-serif text-3xl font-bold">Content & Administration</h1><p className="mt-2 text-sm text-slate-200">Signed in as <strong>{user?.name ?? user?.email}</strong> · {role}</p></div>
          <div className="flex flex-wrap gap-2"><Link href="/editors/articles" className="inline-flex items-center gap-2 rounded-xl bg-[oklch(0.72_0.15_55)] px-4 py-2.5 text-sm font-semibold text-white"><FileText className="h-4 w-4" /> Articles</Link>{canEditor && <><Link href="/editors/hub-pathways" className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-white"><Menu className="h-4 w-4" /> Hub pathways</Link><Link href="/editors/resource-concerns" className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-white"><Flag className="h-4 w-4" /> Resource concerns</Link><Link href="/editors/dental-access" className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-white"><Users className="h-4 w-4" /> Dental Access</Link></>}{canAdmin && <Link href="/admin" className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-white"><ShieldCheck className="h-4 w-4" /> Admin Hub</Link>}</div>
        </div>
      </section>
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-7 lg:grid-cols-[228px_minmax(0,1fr)]">
        <aside className="h-fit rounded-2xl border border-slate-100 bg-white p-3 shadow-sm lg:sticky lg:top-28"><nav className="flex gap-1 overflow-x-auto lg:flex-col">{tabs.map(item => { const Icon = item.icon; return <button key={item.id} onClick={() => setTab(item.id)} className={`inline-flex min-w-max items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${tab === item.id ? "bg-teal-700 text-white" : "text-slate-600 hover:bg-teal-50 hover:text-teal-800"}`}><Icon className="h-4 w-4" />{item.label}</button>; })}</nav><Link href="/admin" className="mt-3 flex items-center gap-2 border-t border-slate-100 px-3 pt-3 text-xs font-semibold text-slate-500 hover:text-teal-700"><ShieldCheck className="h-4 w-4" /> Approval queues</Link></aside>
        <section className="min-w-0">
          {notice && <div role="status" className="mb-5 flex gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-800"><CheckCircle2 className="h-5 w-5 flex-none" />{notice}</div>}
          {error && <div role="alert" className="mb-5 flex gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-800"><AlertCircle className="h-5 w-5 flex-none" />{error}</div>}
          {tab === "dashboard" && <Dashboard data={dashboard.data} loading={dashboard.isLoading} canAdmin={canAdmin} leads={leads.data} />}
          {tab === "pages" && <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4"><div><h2 className="font-serif text-2xl font-bold text-slate-900">Pages</h2><p className="mt-1 text-sm text-slate-600">Create, edit, schedule, publish, archive, and organize CMS-managed pages.</p></div><Button onClick={resetPage}><Plus className="h-4 w-4" />New page</Button></div>
            <div className="grid gap-6 xl:grid-cols-[0.78fr_1.22fr]">
              <Card><div className="space-y-2">{(pages.data ?? []).map(page => <button key={page.id} onClick={() => selectPage(page)} className={`w-full rounded-xl p-3 text-left transition ${pageId === page.id ? "bg-teal-50 ring-1 ring-teal-200" : "hover:bg-slate-50"}`}><div className="flex items-start justify-between gap-2"><div><p className="font-semibold text-slate-900">{page.title}</p><p className="mt-1 text-xs text-slate-500">/{page.slug}</p></div><span className={`rounded-full px-2 py-1 text-[11px] font-bold ${statusStyles[page.status]}`}>{page.status}</span></div></button>)}{(pages.data ?? []).length === 0 && <p className="py-8 text-center text-sm text-slate-500">Create your first CMS page.</p>}</div></Card>
              <div className="space-y-5">
                <Card><h3 className="font-semibold text-slate-900">{pageId ? "Edit page" : "New page"}</h3><div className="mt-4 grid gap-4 md:grid-cols-2"><Input label="Page title" value={pageTitle} onChange={value => { setPageTitle(value); if (!pageId) setPageSlug(slugify(value)); }} placeholder="Family Support Guide" /><Input label="Slug" value={pageSlug} onChange={setPageSlug} placeholder="family-support-guide" /></div><div className="mt-4 grid gap-4 md:grid-cols-2"><label><span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Template</span><select value={pageTemplate} onChange={event => setPageTemplate(event.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"><option value="standard">Standard</option><option value="landing">Landing page</option><option value="resource">Resource page</option><option value="campaign">Campaign page</option></select></label><label><span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Publishing state</span><select value={pageStatus} onChange={event => setPageStatus(event.target.value as PageStatus)} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"><option value="draft">Draft</option><option value="review">Review</option><option value="published">Published</option><option value="scheduled">Scheduled</option><option value="archived">Archived</option></select></label></div>{pageStatus === "scheduled" && <label className="mt-4 block"><span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Schedule for</span><input type="datetime-local" value={scheduledAt} onChange={event => setScheduledAt(event.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm" /></label>}<details className="mt-5 rounded-xl border border-slate-100 bg-slate-50 p-4"><summary className="cursor-pointer text-sm font-semibold text-slate-800">SEO, AEO & social controls</summary><div className="mt-4 grid gap-4"><Input label="SEO title" value={seoTitle} onChange={setSeoTitle} help="Recommended 30–60 characters." /><TextArea label="Meta description" value={description} onChange={setDescription} rows={2} help="Recommended 50–160 characters." /><Input label="Social image URL" value={socialImage} onChange={setSocialImage} /><label><span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Schema type</span><select value={schemaType} onChange={event => setSchemaType(event.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"><option value="WebPage">WebPage</option><option value="Article">Article</option><option value="FAQPage">FAQPage</option><option value="Service">Service</option><option value="HowTo">HowTo</option></select></label><TextArea label="Custom JSON-LD (optional)" value={customSchema} onChange={setCustomSchema} rows={5} help="Valid JSON-LD replaces the generated schema for this page." /></div></details><div className="mt-5 flex flex-wrap gap-2"><Button onClick={saveCurrentPage} disabled={!pageTitle || !pageSlug || pageSave.isPending}><Save className="h-4 w-4" />Save page</Button>{pageId && <a href={`/cms-preview/${pageId}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Preview page</a>}{pageId && <Button kind="danger" onClick={() => pageArchive.mutate({ id: pageId })}><Trash2 className="h-4 w-4" />Archive</Button>}</div></Card>
                {pageId && <Card><h3 className="font-semibold text-slate-900">Structured sections</h3><p className="mt-1 text-sm text-slate-600">Add revisioned page-builder sections in order.</p><div className="mt-4 space-y-2">{(sections.data ?? []).map((section, index) => <div key={section.id} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-sm"><span><strong>{index + 1}.</strong> {section.sectionType}</span><span className="text-xs text-slate-500">{section.visible ? "Visible" : "Hidden"}</span></div>)}</div><div className="mt-4 grid gap-4 md:grid-cols-[180px_1fr]"><label><span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Section type</span><select value={sectionType} onChange={event => setSectionType(event.target.value as (typeof sectionTypes)[number])} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm">{sectionTypes.map(type => <option key={type}>{type}</option>)}</select></label><TextArea label="Section JSON" value={sectionData} onChange={setSectionData} rows={3} /></div><div className="mt-3"><Button onClick={addSection}><Plus className="h-4 w-4" />Add section & save</Button></div></Card>}
                {pageId && canEditor && <Card><h3 className="font-semibold text-slate-900">Revision history</h3><div className="mt-3 space-y-2">{(revisions.data ?? []).slice(0, 8).map(item => <div key={item.id} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-sm"><span className="font-medium text-slate-800">{item.action}</span><span className="text-xs text-slate-500">{new Date(item.createdAt).toLocaleString()}</span></div>)}{(revisions.data ?? []).length === 0 && <p className="text-sm text-slate-500">Save this page to create its first revision.</p>}</div></Card>}
              </div>
            </div>
          </div>}
          {tab === "content" && hasScope("site_content") && <ContentBlocks blocks={content.data ?? []} drafts={contentDrafts} setDrafts={setContentDrafts} save={(key: string, value: string) => contentSave.mutate({ contentKey: key, value })} pending={contentSave.isPending} />}
          {tab === "media" && hasScope("media") && <MediaBlocks rows={media.data ?? []} alt={mediaAlt} folder={mediaFolder} setAlt={setMediaAlt} setFolder={setMediaFolder} onFile={onMediaFile} uploading={mediaUpload.isPending} archive={(id: number) => mediaArchive.mutate({ id })} />}
          {tab === "navigation" && canAdmin && <NavigationBlocks rows={navigation.data ?? []} label={navLabel} href={navHref} menu={menu} setLabel={setNavLabel} setHref={setNavHref} setMenu={setMenu} save={() => navigationSave.mutate({ menu, label: navLabel, href: navHref, sortOrder: 0, external: false })} remove={(id: number) => navigationRemove.mutate({ id })} />}
          {tab === "seo" && canAdmin && <SeoBlocks settings={settings.data ?? []} redirects={redirects.data ?? []} settingKey={settingKey} settingGroup={settingGroup} settingLabel={settingLabel} settingValue={settingValue} redirectFrom={redirectFrom} redirectTo={redirectTo} setSettingKey={setSettingKey} setSettingGroup={setSettingGroup} setSettingLabel={setSettingLabel} setSettingValue={setSettingValue} setRedirectFrom={setRedirectFrom} setRedirectTo={setRedirectTo} saveSetting={() => settingSave.mutate({ settingKey, settingGroup, label: settingLabel, value: settingValue })} saveRedirect={() => redirectSave.mutate({ sourcePath: redirectFrom, destinationPath: redirectTo, statusCode: "301" })} removeRedirect={(id: number) => redirectRemove.mutate({ id })} />}
          {tab === "affiliates" && hasScope("affiliates") && <AffiliateBlocks rows={affiliates.data ?? []} name={affiliateName} destination={affiliateDestination} affiliateUrl={affiliateUrl} network={affiliateNetwork} setName={setAffiliateName} setDestination={setAffiliateDestination} setAffiliateUrl={setAffiliateUrl} setNetwork={setAffiliateNetwork} save={() => affiliateSave.mutate({ name: affiliateName, destinationUrl: affiliateDestination, affiliateUrl, network: affiliateNetwork, campaign: null })} />}
          {tab === "forms" && canAdmin && <FormsLeadsBlocks data={formOverview.data} review={(id: number, status: "approved" | "rejected") => practiceReview.mutate({ id, status })} pending={practiceReview.isPending} />}
          {tab === "events" && canAdmin && <EventSeriesBlocks title={seriesTitle} description={seriesDescription} organizer={seriesOrganizer} firstDate={seriesFirstDate} time={seriesTime} count={seriesCount} interval={seriesInterval} registrationUrl={seriesRegistrationUrl} setTitle={setSeriesTitle} setDescription={setSeriesDescription} setOrganizer={setSeriesOrganizer} setFirstDate={setSeriesFirstDate} setTime={setSeriesTime} setCount={setSeriesCount} setInterval={setSeriesInterval} setRegistrationUrl={setSeriesRegistrationUrl} create={() => seriesCreate.mutate({ title: seriesTitle, description: seriesDescription, organizer: seriesOrganizer || undefined, firstDate: seriesFirstDate, timeDisplay: seriesTime, occurrenceCount: Number(seriesCount), intervalWeeks: Number(seriesInterval), registrationUrl: seriesRegistrationUrl, tags: [], conditions: [], featured: false })} pending={seriesCreate.isPending} />}
          {tab === "access" && canAdmin && <EditorAccessBlocks people={editorPermissions.data ?? []} save={(userId: number, scopes: string[]) => editorPermissionSave.mutate({ userId, scopes: scopes as (typeof editorScopeOptions)[number]["id"][] })} saving={editorPermissionSave.isPending} />}
          {tab === "workflow" && <WorkflowBlocks canAdmin={canAdmin} leads={leads.data} />}
          {tab === "ai" && hasScope("ai_drafts") && <AiBlocks task={aiTask} source={aiSource} output={aiOutput} setTask={setAiTask} setSource={setAiSource} run={() => aiDraft.mutate({ task: aiTask, content: aiSource, context: "Ability Village disability and special needs support website" })} pending={aiDraft.isPending} />}
        </section>
      </div>
    </main>
    <Footer />
  </div>;
}

function Dashboard({ data, loading, canAdmin, leads }: { data: any; loading: boolean; canAdmin: boolean; leads: any }) {
  const stats = [{ label: "Managed pages", value: data?.pages ?? 0, icon: FileText }, { label: "Drafts", value: data?.drafts ?? 0, icon: Pencil }, { label: "Media assets", value: data?.media ?? 0, icon: FileImage }, { label: "Redirects", value: data?.redirects ?? 0, icon: Link2 }, ...(canAdmin ? [{ label: "Pending approvals", value: data?.pendingApprovals ?? 0, icon: ShieldCheck }] : [])];
  return <div className="space-y-6"><div><h2 className="font-serif text-2xl font-bold text-slate-900">CMS dashboard</h2><p className="mt-1 text-sm text-slate-600">Publishing, media, SEO, workflow, and controlled site configuration.</p></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map(stat => { const Icon = stat.icon; return <Card key={stat.label}><div className="flex items-center justify-between"><div><p className="text-sm text-slate-500">{stat.label}</p><p className="mt-2 text-3xl font-bold text-slate-900">{loading ? "—" : stat.value}</p></div><span className="rounded-xl bg-teal-50 p-3 text-teal-700"><Icon className="h-5 w-5" /></span></div></Card>; })}</div><div className="grid gap-5 lg:grid-cols-2"><Card><h3 className="font-semibold text-slate-900">Publishing lifecycle</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">Authors prepare drafts and request review. Editors manage approved text and images. Administrators control global settings, redirects, navigation, users, and approval queues.</p></Card><Card><h3 className="font-semibold text-slate-900">Forms, leads & analytics</h3><p className="mt-3 text-sm text-slate-600">Subscribers: {canAdmin ? leads?.newsletter ?? 0 : "administrator access required"}</p><Link href="/admin" className="mt-4 inline-flex items-center text-sm font-semibold text-teal-700">Open moderation & analytics <ChevronRight className="h-4 w-4" /></Link></Card></div></div>;
}

function EditorAccessBlocks({ people, save, saving }: { people: any[]; save: (userId: number, scopes: string[]) => void; saving: boolean }) {
  return <div className="space-y-6"><div><h2 className="font-serif text-2xl font-bold text-slate-900">Editor access</h2><p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-600">Assign the exact CMS areas each author or editor can use. Administrators always retain full access. Saving an empty set safely removes a non-administrator’s CMS workspace permissions.</p></div><Card><div className="grid gap-3 md:grid-cols-5">{editorScopeOptions.map(scope => <div key={scope.id} className="rounded-xl bg-slate-50 p-3"><p className="text-sm font-semibold text-slate-900">{scope.label}</p><p className="mt-1 text-xs leading-relaxed text-slate-500">{scope.detail}</p></div>)}</div></Card><div className="space-y-4">{people.map(person => <EditorAccessRow key={person.id} person={person} save={save} saving={saving} />)}{people.length === 0 && <Card><p className="text-sm text-slate-500">No author or editor accounts are available yet.</p></Card>}</div></div>;
}

function EditorAccessRow({ person, save, saving }: { person: any; save: (userId: number, scopes: string[]) => void; saving: boolean }) {
  const [scopes, setScopes] = useState<string[]>(person.scopes ?? []);
  const changed = JSON.stringify([...scopes].sort()) !== JSON.stringify([...(person.scopes ?? [])].sort());
  const toggle = (scope: string) => setScopes(current => current.includes(scope) ? current.filter(value => value !== scope) : [...current, scope]);
  return <Card><div className="flex flex-wrap items-start justify-between gap-4"><div><h3 className="font-semibold text-slate-900">{person.name || person.email || `User ${person.id}`}</h3><p className="mt-1 text-sm text-slate-500">{person.email || "No email on file"} · <span className="capitalize">{person.role}</span>{person.hasCustomPermissions ? " · custom access" : " · default access"}</p></div><Button onClick={() => save(person.id, scopes)} disabled={!changed || saving}><Save className="h-4 w-4" />Save access</Button></div><div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{editorScopeOptions.map(scope => <label key={scope.id} className={`cursor-pointer rounded-xl border p-3 transition ${scopes.includes(scope.id) ? "border-teal-300 bg-teal-50" : "border-slate-200 bg-white"}`}><span className="flex items-start gap-2"><input type="checkbox" checked={scopes.includes(scope.id)} onChange={() => toggle(scope.id)} className="mt-0.5 h-4 w-4 accent-teal-700" /><span><span className="block text-sm font-semibold text-slate-900">{scope.label}</span><span className="mt-1 block text-xs leading-relaxed text-slate-500">{scope.detail}</span></span></span></label>)}</div></Card>;
}

function ContentBlocks({ blocks, drafts, setDrafts, save, pending }: any) {
  return <div className="space-y-5"><div><h2 className="font-serif text-2xl font-bold text-slate-900">Site content blocks</h2><p className="mt-1 text-sm text-slate-600">Edit approved live text and image fields without changing code.</p></div><div className="grid gap-5 lg:grid-cols-2">{blocks.map((block: any) => { const value = drafts[block.contentKey] ?? block.value; const isHomeHeroImage = block.contentKey === "home.hero.image"; const selectedHeroImage = isHomeHeroImage ? getHomeHeroImageChoice(value) : undefined; return <Card key={block.contentKey}><div className="mb-3 flex items-start justify-between"><div><h3 className="font-semibold text-slate-900">{block.label}</h3><p className="mt-1 text-xs text-slate-500">{block.page} · {block.contentType}</p></div><span className="rounded-full bg-teal-50 px-2 py-1 text-[11px] font-bold text-teal-700">Live</span></div>{block.contentType === "image" ? <><img src={value} alt={selectedHeroImage?.alt ?? block.label} className="mb-3 h-32 w-full rounded-xl object-cover" />{isHomeHeroImage && <label className="mb-3 block"><span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Available homepage hero images</span><select value={selectedHeroImage ? value : "custom"} onChange={event => { if (event.target.value !== "custom") setDrafts((current: Record<string, string>) => ({ ...current, [block.contentKey]: event.target.value })); }} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"><option value="custom">Custom approved image URL</option>{HOME_HERO_IMAGE_CHOICES.map(choice => <option key={choice.value} value={choice.value}>{choice.label}</option>)}</select>{selectedHeroImage && <p className="mt-2 text-xs leading-relaxed text-slate-500">Public image description: {selectedHeroImage.alt}</p>}</label>}<Input label="Image URL" value={value} onChange={(next) => setDrafts((current: Record<string, string>) => ({ ...current, [block.contentKey]: next }))} /></> : <TextArea label="Content" value={value} onChange={(next) => setDrafts((current: Record<string, string>) => ({ ...current, [block.contentKey]: next }))} rows={block.contentKey.includes("description") ? 5 : 3} />}<div className="mt-3"><Button onClick={() => save(block.contentKey, value)} disabled={pending || value === block.value}><Save className="h-4 w-4" />Save live change</Button></div></Card>; })}</div></div>;
}

function MediaBlocks({ rows, alt, folder, setAlt, setFolder, onFile, uploading, archive }: any) {
  return <div className="space-y-5"><div className="flex flex-wrap items-end justify-between gap-4"><div><h2 className="font-serif text-2xl font-bold text-slate-900">Media library</h2><p className="mt-1 text-sm text-slate-600">Upload images with alt text, organize them, and archive safely.</p></div><div className="flex flex-wrap gap-2"><div className="w-36"><Input label="Folder" value={folder} onChange={setFolder} /></div><div className="w-52"><Input label="Alt text" value={alt} onChange={setAlt} /></div><label className="inline-flex cursor-pointer items-center gap-2 self-end rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white"><UploadCloud className="h-4 w-4" />{uploading ? "Uploading..." : "Upload image"}<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="sr-only" onChange={onFile} /></label></div></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{rows.map((item: any) => <Card key={item.id}><img src={item.url} alt={item.altText ?? item.filename} className="h-36 w-full rounded-xl object-cover" /><p className="mt-3 truncate font-semibold text-slate-900">{item.filename}</p><p className="mt-1 text-xs text-slate-500">{item.folder} · {item.mimeType}</p><div className="mt-3 flex items-center justify-between"><a href={item.url} target="_blank" rel="noreferrer" className="text-xs font-semibold text-teal-700">Open file</a><button onClick={() => archive(item.id)} className="inline-flex items-center gap-1 text-xs font-semibold text-red-600"><Trash2 className="h-3.5 w-3.5" />Archive</button></div></Card>)}{rows.length === 0 && <Card><p className="text-center text-sm text-slate-500">No CMS media files yet.</p></Card>}</div></div>;
}

function NavigationBlocks({ rows, label, href, menu, setLabel, setHref, setMenu, save, remove }: any) {
  return <div className="space-y-5"><div><h2 className="font-serif text-2xl font-bold text-slate-900">Navigation</h2><p className="mt-1 text-sm text-slate-600">Prepare database-backed menus without affecting the live menu until intentionally migrated.</p></div><Card><div className="grid gap-4 md:grid-cols-4"><label><span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Menu</span><select value={menu} onChange={event => setMenu(event.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"><option value="main">Main</option><option value="footer">Footer</option><option value="utility">Utility</option></select></label><Input label="Label" value={label} onChange={setLabel} /><Input label="Destination" value={href} onChange={setHref} /><div className="flex items-end"><Button onClick={save} disabled={!label || !href}><Plus className="h-4 w-4" />Save item</Button></div></div></Card><Card><div className="space-y-2">{rows.map((row: any) => <div key={row.id} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2"><p className="text-sm"><strong>{row.label}</strong> <span className="ml-2 text-xs text-slate-500">{row.menu} · {row.href}</span></p><button onClick={() => remove(row.id)} className="text-xs font-semibold text-red-600">Remove</button></div>)}{rows.length === 0 && <p className="text-sm text-slate-500">No CMS navigation items yet.</p>}</div></Card></div>;
}

function SeoBlocks(props: any) {
  return <div className="space-y-6"><div><h2 className="font-serif text-2xl font-bold text-slate-900">SEO, redirects & settings</h2><p className="mt-1 text-sm text-slate-600">Centralize metadata defaults, site settings, and permanent redirects.</p></div><div className="grid gap-6 xl:grid-cols-2"><Card><h3 className="font-semibold text-slate-900">Global site setting</h3><div className="mt-4 grid gap-3"><Input label="Key" value={props.settingKey} onChange={props.setSettingKey} placeholder="brand.default_title" /><Input label="Group" value={props.settingGroup} onChange={props.setSettingGroup} /><Input label="Label" value={props.settingLabel} onChange={props.setSettingLabel} /><TextArea label="Value" value={props.settingValue} onChange={props.setSettingValue} rows={3} /><Button onClick={props.saveSetting} disabled={!props.settingKey || !props.settingLabel}><Save className="h-4 w-4" />Save setting</Button></div></Card><Card><h3 className="font-semibold text-slate-900">301 redirect</h3><div className="mt-4 grid gap-3"><Input label="From path" value={props.redirectFrom} onChange={props.setRedirectFrom} placeholder="/old-url" /><Input label="To destination" value={props.redirectTo} onChange={props.setRedirectTo} placeholder="/new-url" /><Button onClick={props.saveRedirect} disabled={!props.redirectFrom || !props.redirectTo}><Link2 className="h-4 w-4" />Save redirect</Button></div></Card></div><Card><h3 className="font-semibold text-slate-900">Active redirects</h3><div className="mt-3 space-y-2">{props.redirects.map((redirect: any) => <div key={redirect.id} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2"><p className="min-w-0 truncate text-sm"><strong>{redirect.sourcePath}</strong> <span className="mx-1 text-slate-400">→</span>{redirect.destinationPath}</p><button onClick={() => props.removeRedirect(redirect.id)} className="text-xs font-semibold text-red-600">Remove</button></div>)}{props.redirects.length === 0 && <p className="text-sm text-slate-500">No CMS redirects yet.</p>}</div></Card></div>;
}

function AffiliateBlocks({ rows, name, destination, affiliateUrl, network, setName, setDestination, setAffiliateUrl, setNetwork, save }: any) {
  return <div className="space-y-5"><div><h2 className="font-serif text-2xl font-bold text-slate-900">Affiliate links</h2><p className="mt-1 text-sm text-slate-600">Centralize approved affiliate destinations so content stays consistent.</p></div><Card><div className="grid gap-4 md:grid-cols-2"><Input label="Link name" value={name} onChange={setName} /><Input label="Network" value={network} onChange={setNetwork} /><Input label="Destination URL" value={destination} onChange={setDestination} /><Input label="Affiliate URL" value={affiliateUrl} onChange={setAffiliateUrl} /></div><div className="mt-4"><Button onClick={save} disabled={!name || !destination || !affiliateUrl}><Save className="h-4 w-4" />Save affiliate link</Button></div></Card><Card><div className="space-y-2">{rows.map((row: any) => <div key={row.id} className="rounded-xl bg-slate-50 p-3"><p className="font-semibold text-slate-900">{row.name}</p><p className="mt-1 truncate text-xs text-slate-500">{row.network ?? "Affiliate"} · {row.affiliateUrl}</p></div>)}{rows.length === 0 && <p className="text-sm text-slate-500">No centrally managed affiliate links yet.</p>}</div></Card></div>;
}

function FormsLeadsBlocks({ data, review, pending }: { data: any; review: (id: number, status: "approved" | "rejected") => void; pending: boolean }) {
  const newsletter = data?.newsletter ?? [];
  const practice = data?.practice ?? [];
  return <div className="space-y-6"><div><h2 className="font-serif text-2xl font-bold text-slate-900">Forms, leads & approvals</h2><p className="mt-1 text-sm text-slate-600">Review real newsletter leads and route practice submissions through the existing approval workflow.</p></div><div className="grid gap-6 xl:grid-cols-2"><Card><div className="flex items-center justify-between"><h3 className="font-semibold text-slate-900">Newsletter leads</h3><span className="rounded-full bg-teal-50 px-2 py-1 text-xs font-bold text-teal-700">{newsletter.length} recent</span></div><div className="mt-4 space-y-2">{newsletter.map((lead: any) => <div key={lead.id} className="rounded-xl bg-slate-50 p-3"><p className="font-semibold text-slate-900">{lead.name || lead.email}</p><p className="mt-1 text-xs text-slate-600">{lead.email} · {lead.region} · {lead.confirmed ? "Confirmed" : "Awaiting confirmation"}</p></div>)}{newsletter.length === 0 && <p className="text-sm text-slate-500">No active newsletter leads yet.</p>}</div></Card><Card><div className="flex items-center justify-between"><h3 className="font-semibold text-slate-900">Practice submissions</h3><span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-bold text-amber-700">{practice.filter((row: any) => row.status === "pending").length} pending</span></div><div className="mt-4 space-y-3">{practice.map((row: any) => <div key={row.id} className="rounded-xl border border-slate-100 bg-slate-50 p-3"><div className="flex flex-wrap items-start justify-between gap-2"><div><p className="font-semibold text-slate-900">{row.organization || `${row.firstName} ${row.lastName}`}</p><p className="mt-1 text-xs text-slate-600">{row.email} · {row.practiceType} · {new Date(row.createdAt).toLocaleDateString()}</p></div><span className={`rounded-full px-2 py-1 text-xs font-bold ${row.status === "approved" ? "bg-emerald-50 text-emerald-700" : row.status === "rejected" ? "bg-red-50 text-red-700" : "bg-amber-50 text-amber-700"}`}>{row.status}</span></div>{row.status === "pending" && <div className="mt-3 flex gap-2"><Button onClick={() => review(row.id, "approved")} disabled={pending}>Approve</Button><Button kind="danger" onClick={() => review(row.id, "rejected")} disabled={pending}>Reject</Button></div>}</div>)}{practice.length === 0 && <p className="text-sm text-slate-500">No practice submissions yet.</p>}</div></Card></div><Card><h3 className="font-semibold text-slate-900">Approval handoff</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">Community questions, reviews, events, sponsor inquiries, organization suggestions, and all other moderation queues remain available in the existing approval dashboard so they retain their current submission and audit history.</p><Link href="/admin" className="mt-4 inline-flex items-center text-sm font-semibold text-teal-700">Open all approval queues <ChevronRight className="h-4 w-4" /></Link></Card></div>;
}

function EventSeriesBlocks(props: any) {
  return <div className="space-y-6"><div><h2 className="font-serif text-2xl font-bold text-slate-900">Recurring online event series</h2><p className="mt-1 text-sm text-slate-600">Create a reusable set of virtual event occurrences with one registration link and a shared series ID.</p></div><Card><div className="grid gap-4 md:grid-cols-2"><Input label="Series title" value={props.title} onChange={props.setTitle} placeholder="Weekly Family Support Circle" /><Input label="Organizer" value={props.organizer} onChange={props.setOrganizer} placeholder="Ability Village" /><Input label="First occurrence" value={props.firstDate} onChange={props.setFirstDate} placeholder="2026-09-02" help="Use YYYY-MM-DD." /><Input label="Time display" value={props.time} onChange={props.setTime} placeholder="7:00 PM Central" /><Input label="Number of occurrences" value={props.count} onChange={props.setCount} placeholder="12" help="Between 2 and 52." /><Input label="Repeat every (weeks)" value={props.interval} onChange={props.setInterval} placeholder="1" help="Use 1 for weekly." /></div><div className="mt-4"><Input label="Online registration or join URL" value={props.registrationUrl} onChange={props.setRegistrationUrl} placeholder="https://example.com/register" /></div><div className="mt-4"><TextArea label="Series description" value={props.description} onChange={props.setDescription} rows={5} help="This is used for every generated online occurrence." /></div><div className="mt-5 flex flex-wrap items-center gap-3"><Button onClick={props.create} disabled={props.pending || !props.title || !props.description || !props.firstDate || !props.registrationUrl}><Plus className="h-4 w-4" />{props.pending ? "Creating series..." : "Create online event series"}</Button><span className="text-xs text-slate-500">All occurrences are marked Free, Online, and Virtual by default.</span></div></Card><Card><h3 className="font-semibold text-slate-900">What this creates</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">Each occurrence receives the same series ID, description, organizer, time display, and registration link. You can then manage individual events in the existing Events approval dashboard without rebuilding the full series.</p></Card></div>;
}

function WorkflowBlocks({ canAdmin, leads }: { canAdmin: boolean; leads: any }) {
  return <div className="space-y-5"><div><h2 className="font-serif text-2xl font-bold text-slate-900">Workflow & approvals</h2><p className="mt-1 text-sm text-slate-600">Existing admin queues manage forms, submissions, sponsors, reviews, leads, and community moderation.</p></div><div className="grid gap-5 md:grid-cols-3"><Card><Users className="h-6 w-6 text-teal-700" /><h3 className="mt-3 font-semibold">Leads & forms</h3><p className="mt-1 text-sm text-slate-600">Subscribers: {canAdmin ? leads?.newsletter ?? 0 : "administrator access required"}</p><Link href="/admin" className="mt-4 inline-flex items-center text-sm font-semibold text-teal-700">Manage leads <ChevronRight className="h-4 w-4" /></Link></Card><Card><ShieldCheck className="h-6 w-6 text-teal-700" /><h3 className="mt-3 font-semibold">Approval queues</h3><p className="mt-1 text-sm text-slate-600">Review listings, events, questions, reviews, and suggestions before publication.</p><Link href="/admin" className="mt-4 inline-flex items-center text-sm font-semibold text-teal-700">Open approvals <ChevronRight className="h-4 w-4" /></Link></Card><Card><BarChart3 className="h-6 w-6 text-teal-700" /><h3 className="mt-3 font-semibold">Analytics</h3><p className="mt-1 text-sm text-slate-600">Review search and conversion activity in the existing dashboard.</p><Link href="/admin" className="mt-4 inline-flex items-center text-sm font-semibold text-teal-700">Open analytics <ChevronRight className="h-4 w-4" /></Link></Card></div></div>;
}

function AiBlocks({ task, source, output, setTask, setSource, run, pending }: any) {
  return <div className="space-y-5"><div><h2 className="font-serif text-2xl font-bold text-slate-900">AI draft assistant</h2><p className="mt-1 text-sm text-slate-600">Prepare editorial drafts, metadata, FAQs, schema suggestions, and related topics. Human review is required before publishing.</p></div><Card><div className="grid gap-4 md:grid-cols-[220px_1fr]"><label><span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Task</span><select value={task} onChange={event => setTask(event.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"><option value="improve">Improve copy</option><option value="rewrite">Rewrite for families</option><option value="faq">Create FAQ draft</option><option value="seo">SEO metadata</option><option value="schema">Schema suggestion</option><option value="related">Related topics</option></select></label><TextArea label="Source content" value={source} onChange={setSource} rows={7} /></div><div className="mt-4"><Button onClick={run} disabled={pending || source.trim().length < 10}><Bot className="h-4 w-4" />{pending ? "Drafting..." : "Generate review draft"}</Button></div></Card>{output && <Card><div className="mb-3 flex items-center justify-between"><h3 className="font-semibold text-slate-900">Review draft</h3><span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-bold text-amber-700">Not published</span></div><pre className="whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">{output}</pre></Card>}</div>;
}

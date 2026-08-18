import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, ChevronLeft, Loader2, Pin, Plus, Save, Sparkles, Trash2 } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { COMMUNITY_HUB_REGISTRY } from "@shared/communityHubs";
import { DEFAULT_HUB_FEATURED_RESOURCES, type HubFeaturedResource } from "@shared/hubFeaturedResources";
import { HUB_RESOURCE_SHELVES } from "@shared/hubResources";

const PRIORITY_HUBS = [
  { key: "/funding", name: "Funding & Grants", sections: [{ href: "#prepare", label: "Prepare for funding decisions" }] },
  { key: "/education", name: "Education", sections: [{ href: "#start-here", label: "Choose an education pathway" }] },
  { key: "/housing", name: "Housing", sections: [{ href: "#start-here", label: "Choose a housing starting point" }, { href: "#housing-options", label: "Housing options" }, { href: "#housing-funding", label: "Funding and benefits" }, { href: "#housing-rights", label: "Housing rights" }, { href: "#waitlist-planning", label: "Waitlist planning" }] },
  { key: "/technology", name: "Assistive Technology", sections: [{ href: "#start-here", label: "Start with a functional goal" }] },
  { key: "/veterans", name: "Veterans", sections: [{ href: "#hub-explore-every-veterans-topic", label: "Explore Veterans topics" }, { href: "#hub-local-help", label: "Local help and directory" }] },
  { key: "/dentistry", name: "Inclusive Dentistry", sections: [{ href: "#hub-everything-you-need-in-one-place", label: "Explore dentistry resources" }, { href: "#hub-find-an-inclusive-dentist", label: "Find inclusive dental care" }] },
] as const;

const ALL_HUBS = COMMUNITY_HUB_REGISTRY.map((hub) => ({ key: hub.href, name: hub.label }));
type SidebarPin = { label: string; href: string };

export default function EditorHubPathways() {
  const { user, loading, isAuthenticated } = useAuth();
  const canEdit = user?.role === "admin" || user?.role === "editor";
  const [priorityHubKey, setPriorityHubKey] = useState<typeof PRIORITY_HUBS[number]["key"]>("/funding");
  const priorityHub = PRIORITY_HUBS.find((item) => item.key === priorityHubKey)!;
  const orderQuery = trpc.hubPathways.getOrder.useQuery({ hubKey: priorityHubKey }, { enabled: isAuthenticated && canEdit });
  const updateRecommendations = trpc.hubPathways.updateRecommendations.useMutation({ onSuccess: () => orderQuery.refetch() });
  const [recommended, setRecommended] = useState<string[]>([]);
  const [recommendationsSaved, setRecommendationsSaved] = useState(false);

  const [managedHubKey, setManagedHubKey] = useState("/parents");
  const managedHub = ALL_HUBS.find((item) => item.key === managedHubKey)!;
  const featuredQuery = trpc.hubPathways.getFeaturedResource.useQuery({ hubKey: managedHubKey }, { enabled: isAuthenticated && canEdit });
  const selectionQuery = trpc.hubPathways.getResourceSelection.useQuery({ hubKey: managedHubKey }, { enabled: isAuthenticated && canEdit });
  const pinsQuery = trpc.hubPathways.getSidebarPins.useQuery({ hubKey: managedHubKey }, { enabled: isAuthenticated && canEdit });
  const updateFeatured = trpc.hubPathways.updateFeaturedResource.useMutation({ onSuccess: () => featuredQuery.refetch() });
  const updateSelection = trpc.hubPathways.updateResourceSelection.useMutation({ onSuccess: () => selectionQuery.refetch() });
  const updatePins = trpc.hubPathways.updateSidebarPins.useMutation({ onSuccess: () => pinsQuery.refetch() });
  const [featuredResource, setFeaturedResource] = useState<HubFeaturedResource>(DEFAULT_HUB_FEATURED_RESOURCES[managedHubKey]);
  const [visibleIndexes, setVisibleIndexes] = useState<number[]>([0, 1, 2]);
  const [pins, setPins] = useState<SidebarPin[]>([]);
  const [pinLabel, setPinLabel] = useState("");
  const [pinHref, setPinHref] = useState("");
  const [managedSaved, setManagedSaved] = useState(false);

  useEffect(() => {
    setRecommended(orderQuery.data?.recommendedHrefs.length ? orderQuery.data.recommendedHrefs : priorityHub.sections.slice(0, 2).map((section) => section.href));
  }, [orderQuery.data?.recommendedHrefs, priorityHub]);
  useEffect(() => {
    setFeaturedResource(featuredQuery.data?.resource ?? DEFAULT_HUB_FEATURED_RESOURCES[managedHubKey]);
    setVisibleIndexes(selectionQuery.data?.visibleIndexes ?? [0, 1, 2]);
    setPins(pinsQuery.data?.pins ?? []);
  }, [featuredQuery.data?.resource, managedHubKey, pinsQuery.data?.pins, selectionQuery.data?.visibleIndexes]);

  const shelf = HUB_RESOURCE_SHELVES[managedHubKey];
  const toggleRecommended = (href: string) => setRecommended((current) => current.includes(href) ? current.filter((item) => item !== href) : current.length < 4 ? [...current, href] : current);
  const toggleResource = (index: number) => setVisibleIndexes((current) => current.includes(index) ? (current.length > 1 ? current.filter((value) => value !== index) : current) : [...current, index].sort());
  const addPin = () => {
    const label = pinLabel.trim();
    const href = pinHref.trim();
    if (!label || !/^(#|\/(?!\/))/.test(href) || pins.length >= 4 || pins.some((pin) => pin.href === href)) return;
    setPins((current) => [...current, { label, href }]);
    setPinLabel("");
    setPinHref("");
  };
  const savePriority = async () => {
    await updateRecommendations.mutateAsync({ hubKey: priorityHubKey, hrefs: recommended });
    setRecommendationsSaved(true);
    window.setTimeout(() => setRecommendationsSaved(false), 2500);
  };
  const saveManaged = async () => {
    await Promise.all([
      updateFeatured.mutateAsync({ hubKey: managedHubKey, resource: featuredResource }),
      updateSelection.mutateAsync({ hubKey: managedHubKey, visibleIndexes }),
      updatePins.mutateAsync({ hubKey: managedHubKey, pins }),
    ]);
    setManagedSaved(true);
    window.setTimeout(() => setManagedSaved(false), 2500);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-teal-700" /></div>;
  if (!isAuthenticated || !canEdit) return <div className="min-h-screen flex flex-col bg-slate-50"><Header /><main className="flex flex-1 items-center justify-center px-4 pt-24"><div className="max-w-md text-center"><AlertCircle className="mx-auto mb-4 h-12 w-12 text-red-400" /><h1 className="text-2xl font-bold">Editor Access Required</h1><p className="mt-2 text-slate-600">This workspace is available to approved editors and administrators.</p></div></main><Footer /></div>;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <SEO title="Edit Hub Resources and Navigation" description="Editor controls for hub featured resources, resource shelves, and sidebar pins." url="/editors/hub-pathways" />
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="bg-[oklch(0.22_0.06_240)] px-4 py-10 text-white">
          <div className="mx-auto max-w-5xl"><Link href="/editors" className="inline-flex items-center gap-1 text-sm text-teal-100 hover:text-white"><ChevronLeft className="h-4 w-4" />Editor Workspace</Link><p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-teal-200">Hub editor controls</p><h1 className="mt-2 font-serif text-3xl font-bold">Resources, highlights, and navigation</h1><p className="mt-2 max-w-2xl text-sm text-slate-200">Manage featured cards, resource shelves, and important desktop side-navigation links without removing existing hub content.</p></div>
        </section>
        <section className="mx-auto w-full max-w-5xl px-4 py-10">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-8">
            <div className="mb-5 flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4 text-sm text-amber-950"><Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" /><p><strong>Recommended means useful starting point, not a professional endorsement.</strong> Select up to four priority-hub links to highlight in the hero.</p></div>
            <h2 className="font-serif text-2xl font-bold text-slate-900">Recommended priority links</h2>
            <div className="mt-5 grid gap-2 sm:grid-cols-3">{PRIORITY_HUBS.map((item) => <button key={item.key} type="button" onClick={() => setPriorityHubKey(item.key)} className={`rounded-xl border px-4 py-3 text-left text-sm font-bold transition ${priorityHubKey === item.key ? "border-teal-700 bg-teal-700 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-teal-300"}`}>{item.name}</button>)}</div>
            {orderQuery.isLoading ? <div className="py-10 text-center"><Loader2 className="mx-auto h-6 w-6 animate-spin text-teal-700" /></div> : <div className="mt-6 space-y-3">{priorityHub.sections.map((section) => { const checked = recommended.includes(section.href); return <label key={section.href} className={`flex cursor-pointer items-center justify-between gap-4 rounded-xl border p-4 transition ${checked ? "border-teal-300 bg-teal-50" : "border-slate-200 hover:bg-slate-50"}`}><span><span className="block font-bold text-slate-900">{section.label}</span><span className="mt-1 block text-xs text-slate-500">{section.href}</span></span><input type="checkbox" checked={checked} onChange={() => toggleRecommended(section.href)} className="h-5 w-5 accent-teal-700" /></label>; })}</div>}
            <div className="mt-6 flex flex-wrap items-center gap-3"><button type="button" onClick={savePriority} disabled={updateRecommendations.isPending} className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-50"><Save className="h-4 w-4" />{updateRecommendations.isPending ? "Saving..." : "Save recommended links"}</button>{recommendationsSaved && <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700"><CheckCircle2 className="h-4 w-4" />Saved to the live hub</span>}</div>
          </section>

          <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-8">
            <div className="mb-5 flex items-start gap-3 rounded-xl border border-indigo-100 bg-indigo-50 p-4 text-sm text-indigo-950"><Pin className="mt-0.5 h-5 w-5 shrink-0 text-indigo-700" /><p><strong>Choose one hub at a time.</strong> Select its shelf cards and pin up to four internal destinations in its desktop side menu.</p></div>
            <h2 className="font-serif text-2xl font-bold text-slate-900">All-hub resource and sidebar controls</h2>
            <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{ALL_HUBS.map((item) => <button key={item.key} type="button" onClick={() => setManagedHubKey(item.key)} className={`rounded-xl border px-4 py-3 text-left text-sm font-bold transition ${managedHubKey === item.key ? "border-indigo-700 bg-indigo-700 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300"}`}>{item.name}</button>)}</div>
            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">Editing</p><h3 className="font-serif text-xl font-bold text-slate-900">{managedHub.name}</h3></div><Link href={managedHubKey} className="text-sm font-semibold text-indigo-800 hover:underline">Preview hub</Link></div>
              <div className="grid gap-7 lg:grid-cols-2">
                <div className="space-y-4"><h4 className="font-bold text-slate-900">Featured resource card</h4><label className="grid gap-1.5 text-sm font-semibold text-slate-800">Title<input value={featuredResource.title} onChange={(event) => setFeaturedResource((current) => ({ ...current, title: event.target.value }))} maxLength={100} className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-normal" /></label><label className="grid gap-1.5 text-sm font-semibold text-slate-800">Description<textarea value={featuredResource.description} onChange={(event) => setFeaturedResource((current) => ({ ...current, description: event.target.value }))} maxLength={300} rows={3} className="resize-y rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-normal" /></label><div className="grid gap-3 sm:grid-cols-2"><label className="grid gap-1.5 text-sm font-semibold text-slate-800">Site link<input value={featuredResource.href} onChange={(event) => setFeaturedResource((current) => ({ ...current, href: event.target.value }))} className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-normal" /></label><label className="grid gap-1.5 text-sm font-semibold text-slate-800">Button label<input value={featuredResource.ctaLabel} onChange={(event) => setFeaturedResource((current) => ({ ...current, ctaLabel: event.target.value }))} maxLength={60} className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-normal" /></label></div></div>
                <div className="space-y-5"><div><h4 className="font-bold text-slate-900">Resource shelf selection</h4><p className="mt-1 text-xs text-slate-500">Keep at least one of the three curated cards visible.</p><div className="mt-3 space-y-2">{shelf?.items.map((resource, index) => <label key={resource.title} className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3"><span><span className="block text-sm font-bold text-slate-900">{resource.title}</span><span className="text-xs text-slate-500">{resource.kind === "book" ? "Book" : "Practical item"}</span></span><input type="checkbox" checked={visibleIndexes.includes(index)} onChange={() => toggleResource(index)} className="h-5 w-5 accent-indigo-700" /></label>)}</div></div><div><h4 className="font-bold text-slate-900">Pinned sidebar links</h4><p className="mt-1 text-xs text-slate-500">Use internal links only: <code>#section</code> or <code>/path</code>.</p><div className="mt-3 space-y-2">{pins.map((pin) => <div key={pin.href} className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-3"><span className="min-w-0"><span className="block truncate text-sm font-bold text-slate-900">{pin.label}</span><span className="block truncate text-xs text-slate-500">{pin.href}</span></span><button type="button" onClick={() => setPins((current) => current.filter((item) => item.href !== pin.href))} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600" aria-label={`Remove ${pin.label}`}><Trash2 className="h-4 w-4" /></button></div>)}</div><div className="mt-3 grid gap-2 sm:grid-cols-[1fr_1fr_auto]"><input value={pinLabel} onChange={(event) => setPinLabel(event.target.value)} placeholder="Link label" maxLength={56} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm" /><input value={pinHref} onChange={(event) => setPinHref(event.target.value)} placeholder="#section or /path" className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm" /><button type="button" onClick={addPin} disabled={pins.length >= 4} className="inline-flex items-center justify-center gap-1 rounded-lg border border-indigo-200 px-3 py-2 text-sm font-bold text-indigo-800 hover:bg-indigo-50 disabled:opacity-50"><Plus className="h-4 w-4" />Add</button></div></div></div>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3"><button type="button" onClick={saveManaged} disabled={updateFeatured.isPending || updateSelection.isPending || updatePins.isPending} className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-800 disabled:opacity-50"><Save className="h-4 w-4" />Save hub controls</button>{managedSaved && <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700"><CheckCircle2 className="h-4 w-4" />Saved to the live hub</span>}</div>
            </div>
          </section>
        </section>
      </main>
      <Footer />
    </div>
  );
}

import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, ChevronLeft, Loader2, Save, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { COMMUNITY_HUB_REGISTRY } from "@shared/communityHubs";
import { DEFAULT_HUB_FEATURED_RESOURCES, type HubFeaturedResource } from "@shared/hubFeaturedResources";

const PRIORITY_HUBS = [
  { key: "/funding", name: "Funding & Grants", sections: [{ href: "#prepare", label: "Prepare for funding decisions" }] },
  { key: "/education", name: "Education", sections: [{ href: "#start-here", label: "Choose an education pathway" }] },
  { key: "/housing", name: "Housing", sections: [{ href: "#start-here", label: "Choose a housing starting point" }, { href: "#housing-options", label: "Housing options" }, { href: "#housing-funding", label: "Funding and benefits" }, { href: "#housing-rights", label: "Housing rights" }, { href: "#waitlist-planning", label: "Waitlist planning" }] },
  { key: "/technology", name: "Assistive Technology", sections: [{ href: "#start-here", label: "Start with a functional goal" }] },
  { key: "/veterans", name: "Veterans", sections: [{ href: "#hub-explore-every-veterans-topic", label: "Explore Veterans topics" }, { href: "#hub-local-help", label: "Local help and directory" }] },
  { key: "/dentistry", name: "Inclusive Dentistry", sections: [{ href: "#hub-everything-you-need-in-one-place", label: "Explore dentistry resources" }, { href: "#hub-find-an-inclusive-dentist", label: "Find inclusive dental care" }] },
] as const;

const FEATURED_HUBS = COMMUNITY_HUB_REGISTRY.map((hub) => ({ key: hub.href, name: hub.label }));

export default function EditorHubPathways() {
  const { user, loading, isAuthenticated } = useAuth();
  const canEdit = user?.role === "admin" || user?.role === "editor";
  const [hubKey, setHubKey] = useState<typeof PRIORITY_HUBS[number]["key"]>("/funding");
  const hub = PRIORITY_HUBS.find((item) => item.key === hubKey)!;
  const { data, isLoading, refetch } = trpc.hubPathways.getOrder.useQuery({ hubKey }, { enabled: isAuthenticated && canEdit });
  const [recommended, setRecommended] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);
  const updateMutation = trpc.hubPathways.updateRecommendations.useMutation({ onSuccess: () => { setSaved(true); refetch(); window.setTimeout(() => setSaved(false), 2500); } });
  const [featuredHubKey, setFeaturedHubKey] = useState("/parents");
  const featuredHub = FEATURED_HUBS.find((item) => item.key === featuredHubKey)!;
  const featuredQuery = trpc.hubPathways.getFeaturedResource.useQuery({ hubKey: featuredHubKey }, { enabled: isAuthenticated && canEdit });
  const [featuredResource, setFeaturedResource] = useState<HubFeaturedResource>(DEFAULT_HUB_FEATURED_RESOURCES[featuredHubKey]);
  const [featuredSaved, setFeaturedSaved] = useState(false);
  const updateFeaturedMutation = trpc.hubPathways.updateFeaturedResource.useMutation({ onSuccess: () => { setFeaturedSaved(true); featuredQuery.refetch(); window.setTimeout(() => setFeaturedSaved(false), 2500); } });

  useEffect(() => { setRecommended(data?.recommendedHrefs.length ? data.recommendedHrefs : hub.sections.slice(0, 2).map((section) => section.href)); }, [data?.recommendedHrefs, hub]);
  useEffect(() => { setFeaturedResource(featuredQuery.data?.resource ?? DEFAULT_HUB_FEATURED_RESOURCES[featuredHubKey]); }, [featuredQuery.data?.resource, featuredHubKey]);
  const toggle = (href: string) => setRecommended((current) => current.includes(href) ? current.filter((item) => item !== href) : current.length < 4 ? [...current, href] : current);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-teal-700" /></div>;
  if (!isAuthenticated || !canEdit) return <div className="min-h-screen flex flex-col bg-slate-50"><Header /><main className="flex flex-1 items-center justify-center px-4 pt-24"><div className="max-w-md text-center"><AlertCircle className="mx-auto mb-4 h-12 w-12 text-red-400" /><h1 className="text-2xl font-bold">Editor Access Required</h1><p className="mt-2 text-slate-600">This workspace is available to approved editors and administrators.</p></div></main><Footer /></div>;

  return <div className="min-h-screen flex flex-col bg-slate-50"><SEO title="Edit Hub Recommendations" description="Editor controls for featured resources and recommended priority-hub pathways." url="/editors/hub-pathways" /><Header /><main className="flex-1 pt-[88px]">
    <section className="bg-[oklch(0.22_0.06_240)] px-4 py-10 text-white"><div className="mx-auto max-w-5xl"><Link href="/editors" className="inline-flex items-center gap-1 text-sm text-teal-100 hover:text-white"><ChevronLeft className="h-4 w-4" /> Editor Workspace</Link><p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-teal-200">Hub editor controls</p><h1 className="mt-2 font-serif text-3xl font-bold">Featured resources and recommended links</h1><p className="mt-2 max-w-2xl text-sm text-slate-200">Set one featured resource card for every community hub, then choose up to four recommended in-page links for the priority hubs. These controls highlight existing information and tools without changing core hub content.</p></div></section>
    <section className="mx-auto w-full max-w-5xl px-4 py-10"><div className="mb-6 grid gap-2 sm:grid-cols-4">{PRIORITY_HUBS.map((item) => <button key={item.key} onClick={() => setHubKey(item.key)} className={`rounded-xl border px-4 py-3 text-left text-sm font-bold transition ${hubKey === item.key ? "border-teal-700 bg-teal-700 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-teal-300"}`}>{item.name}</button>)}</div>
	      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-8"><div className="mb-5 flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4 text-sm text-amber-950"><Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" /><p><strong>Recommended means useful starting point, not a professional endorsement.</strong> You can select up to four. The live public panel updates when you save.</p></div><h2 className="font-serif text-2xl font-bold text-slate-900">{hub.name}</h2><p className="mt-1 text-sm text-slate-600">Select the sections you want visitors to see first.</p>
        {isLoading ? <div className="py-10 text-center"><Loader2 className="mx-auto h-6 w-6 animate-spin text-teal-700" /></div> : <div className="mt-6 space-y-3">{hub.sections.map((section) => { const checked = recommended.includes(section.href); return <label key={section.href} className={`flex cursor-pointer items-center justify-between gap-4 rounded-xl border p-4 transition ${checked ? "border-teal-300 bg-teal-50" : "border-slate-200 hover:bg-slate-50"}`}><span><span className="block font-bold text-slate-900">{section.label}</span><span className="mt-1 block text-xs text-slate-500">{section.href}</span></span><input type="checkbox" checked={checked} onChange={() => toggle(section.href)} className="h-5 w-5 accent-teal-700" aria-label={`Recommend ${section.label}`} /></label>; })}</div>}
        <div className="mt-7 flex flex-wrap items-center gap-3"><button onClick={() => updateMutation.mutate({ hubKey, hrefs: recommended })} disabled={updateMutation.isPending} className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-50"><Save className="h-4 w-4" />{updateMutation.isPending ? "Saving..." : "Save recommended links"}</button>{saved && <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700"><CheckCircle2 className="h-4 w-4" />Saved to the live hub</span>}<Link href={hubKey} className="text-sm font-semibold text-teal-800 hover:underline">Preview {hub.name}</Link></div>
	      </div>

          <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-8">
            <div className="mb-5 flex items-start gap-3 rounded-xl border border-indigo-100 bg-indigo-50 p-4 text-sm text-indigo-950"><Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-indigo-700" /><p><strong>Featured resources are visible near the top of every public hub.</strong> Use a clear, informational title and a site-relative link to an existing guide, tool, or trusted pathway. Each hub has a safe default until you customize it.</p></div>
            <h2 className="font-serif text-2xl font-bold text-slate-900">Featured resource cards</h2><p className="mt-1 text-sm text-slate-600">Choose a hub, then edit the one resource card displayed to visitors.</p>
            <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{FEATURED_HUBS.map((item) => <button key={item.key} type="button" onClick={() => setFeaturedHubKey(item.key)} className={`rounded-xl border px-4 py-3 text-left text-sm font-bold transition ${featuredHubKey === item.key ? "border-indigo-700 bg-indigo-700 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300"}`}>{item.name}</button>)}</div>
            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5"><div className="mb-4 flex items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">Editing</p><h3 className="font-serif text-xl font-bold text-slate-900">{featuredHub.name}</h3></div><Link href={featuredHubKey} className="text-sm font-semibold text-indigo-800 hover:underline">Preview hub</Link></div>
              {featuredQuery.isLoading ? <div className="py-6 text-center"><Loader2 className="mx-auto h-6 w-6 animate-spin text-indigo-700" /></div> : <div className="grid gap-4"><label className="grid gap-1.5 text-sm font-semibold text-slate-800">Title<input value={featuredResource.title} onChange={(event) => setFeaturedResource((current) => ({ ...current, title: event.target.value }))} maxLength={100} className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal text-slate-900 focus:border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-700/20" /></label><label className="grid gap-1.5 text-sm font-semibold text-slate-800">Description<textarea value={featuredResource.description} onChange={(event) => setFeaturedResource((current) => ({ ...current, description: event.target.value }))} maxLength={300} rows={3} className="resize-y rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal text-slate-900 focus:border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-700/20" /></label><div className="grid gap-4 md:grid-cols-2"><label className="grid gap-1.5 text-sm font-semibold text-slate-800">Site-relative link<input value={featuredResource.href} onChange={(event) => setFeaturedResource((current) => ({ ...current, href: event.target.value }))} placeholder="/tools/example" className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal text-slate-900 focus:border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-700/20" /></label><label className="grid gap-1.5 text-sm font-semibold text-slate-800">Button label<input value={featuredResource.ctaLabel} onChange={(event) => setFeaturedResource((current) => ({ ...current, ctaLabel: event.target.value }))} maxLength={60} className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal text-slate-900 focus:border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-700/20" /></label></div></div>}
              <div className="mt-5 flex flex-wrap items-center gap-3"><button type="button" onClick={() => updateFeaturedMutation.mutate({ hubKey: featuredHubKey, resource: featuredResource })} disabled={updateFeaturedMutation.isPending} className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-800 disabled:opacity-50"><Save className="h-4 w-4" />{updateFeaturedMutation.isPending ? "Saving..." : "Save featured resource"}</button>{featuredSaved && <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700"><CheckCircle2 className="h-4 w-4" />Saved to the live hub</span>}</div>
            </div>
          </section>
	    </section>
  </main><Footer /></div>;
}

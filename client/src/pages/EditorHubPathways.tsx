import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, ChevronLeft, Loader2, Save, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const PRIORITY_HUBS = [
  { key: "/funding", name: "Funding & Grants", sections: [{ href: "#prepare", label: "Prepare for funding decisions" }] },
  { key: "/education", name: "Education", sections: [{ href: "#start-here", label: "Choose an education pathway" }] },
  { key: "/housing", name: "Housing", sections: [{ href: "#start-here", label: "Choose a housing starting point" }, { href: "#housing-options", label: "Housing options" }, { href: "#housing-funding", label: "Funding and benefits" }, { href: "#housing-rights", label: "Housing rights" }, { href: "#waitlist-planning", label: "Waitlist planning" }] },
  { key: "/technology", name: "Assistive Technology", sections: [{ href: "#start-here", label: "Start with a functional goal" }] },
  { key: "/veterans", name: "Veterans", sections: [{ href: "#hub-explore-every-veterans-topic", label: "Explore Veterans topics" }, { href: "#hub-local-help", label: "Local help and directory" }] },
  { key: "/dentistry", name: "Inclusive Dentistry", sections: [{ href: "#hub-everything-you-need-in-one-place", label: "Explore dentistry resources" }, { href: "#hub-find-an-inclusive-dentist", label: "Find inclusive dental care" }] },
] as const;

export default function EditorHubPathways() {
  const { user, loading, isAuthenticated } = useAuth();
  const canEdit = user?.role === "admin" || user?.role === "editor";
  const [hubKey, setHubKey] = useState<typeof PRIORITY_HUBS[number]["key"]>("/funding");
  const hub = PRIORITY_HUBS.find((item) => item.key === hubKey)!;
  const { data, isLoading, refetch } = trpc.hubPathways.getOrder.useQuery({ hubKey }, { enabled: isAuthenticated && canEdit });
  const [recommended, setRecommended] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);
  const updateMutation = trpc.hubPathways.updateRecommendations.useMutation({ onSuccess: () => { setSaved(true); refetch(); window.setTimeout(() => setSaved(false), 2500); } });

  useEffect(() => { setRecommended(data?.recommendedHrefs.length ? data.recommendedHrefs : hub.sections.slice(0, 2).map((section) => section.href)); }, [data?.recommendedHrefs, hub]);
  const toggle = (href: string) => setRecommended((current) => current.includes(href) ? current.filter((item) => item !== href) : current.length < 4 ? [...current, href] : current);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-teal-700" /></div>;
  if (!isAuthenticated || !canEdit) return <div className="min-h-screen flex flex-col bg-slate-50"><Header /><main className="flex flex-1 items-center justify-center px-4 pt-24"><div className="max-w-md text-center"><AlertCircle className="mx-auto mb-4 h-12 w-12 text-red-400" /><h1 className="text-2xl font-bold">Editor Access Required</h1><p className="mt-2 text-slate-600">This workspace is available to approved editors and administrators.</p></div></main><Footer /></div>;

  return <div className="min-h-screen flex flex-col bg-slate-50"><SEO title="Edit Hub Recommendations" description="Editor controls for recommended priority-hub pathways." url="/editors/hub-pathways" /><Header /><main className="flex-1 pt-[88px]">
    <section className="bg-[oklch(0.22_0.06_240)] px-4 py-10 text-white"><div className="mx-auto max-w-5xl"><Link href="/editors" className="inline-flex items-center gap-1 text-sm text-teal-100 hover:text-white"><ChevronLeft className="h-4 w-4" /> Editor Workspace</Link><p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-teal-200">Priority hub controls</p><h1 className="mt-2 font-serif text-3xl font-bold">Recommended hub links</h1><p className="mt-2 max-w-2xl text-sm text-slate-200">Choose up to four section links to show with a Recommended badge. These links remain in-page navigation and never change the hub’s core content.</p></div></section>
    <section className="mx-auto w-full max-w-5xl px-4 py-10"><div className="mb-6 grid gap-2 sm:grid-cols-4">{PRIORITY_HUBS.map((item) => <button key={item.key} onClick={() => setHubKey(item.key)} className={`rounded-xl border px-4 py-3 text-left text-sm font-bold transition ${hubKey === item.key ? "border-teal-700 bg-teal-700 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-teal-300"}`}>{item.name}</button>)}</div>
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-8"><div className="mb-5 flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4 text-sm text-amber-950"><Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" /><p><strong>Recommended means useful starting point, not a professional endorsement.</strong> You can select up to four. The live public panel updates when you save.</p></div><h2 className="font-serif text-2xl font-bold text-slate-900">{hub.name}</h2><p className="mt-1 text-sm text-slate-600">Select the sections you want visitors to see first.</p>
        {isLoading ? <div className="py-10 text-center"><Loader2 className="mx-auto h-6 w-6 animate-spin text-teal-700" /></div> : <div className="mt-6 space-y-3">{hub.sections.map((section) => { const checked = recommended.includes(section.href); return <label key={section.href} className={`flex cursor-pointer items-center justify-between gap-4 rounded-xl border p-4 transition ${checked ? "border-teal-300 bg-teal-50" : "border-slate-200 hover:bg-slate-50"}`}><span><span className="block font-bold text-slate-900">{section.label}</span><span className="mt-1 block text-xs text-slate-500">{section.href}</span></span><input type="checkbox" checked={checked} onChange={() => toggle(section.href)} className="h-5 w-5 accent-teal-700" aria-label={`Recommend ${section.label}`} /></label>; })}</div>}
        <div className="mt-7 flex flex-wrap items-center gap-3"><button onClick={() => updateMutation.mutate({ hubKey, hrefs: recommended })} disabled={updateMutation.isPending} className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-50"><Save className="h-4 w-4" />{updateMutation.isPending ? "Saving..." : "Save recommended links"}</button>{saved && <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700"><CheckCircle2 className="h-4 w-4" />Saved to the live hub</span>}<Link href={hubKey} className="text-sm font-semibold text-teal-800 hover:underline">Preview {hub.name}</Link></div>
      </div>
    </section>
  </main><Footer /></div>;
}

import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ChevronDown, Save, Settings2 } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { COMMUNITY_HUBS } from "@/data/communityHubs";

export type HubHeroContentsItem = {
  label: string;
  href: string;
};

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 72) || "section";
}

function ordered(items: HubHeroContentsItem[], hrefs: string[]) {
  const positions = new Map(hrefs.map((href, index) => [href, index]));
  return [...items].sort((a, b) => (positions.get(a.href) ?? Number.MAX_SAFE_INTEGER) - (positions.get(b.href) ?? Number.MAX_SAFE_INTEGER));
}

const HUB_PATH_LABELS: Record<string, [string, string, string]> = {
  "/parents": ["Start with your family’s question", "Find parent support near you", "Use a practical family guide"],
  "/caregivers": ["Tell us what is happening", "Make a private care plan", "Prepare for a care-team visit"],
  "/funding": ["Find a possible funding path", "Prepare for a benefits conversation", "Explore grants and planning guides"],
  "/education": ["Start with school support", "Prepare for an IEP or 504 meeting", "Explore education guides"],
  "/self-advocates": ["Start with your goal", "Build your private life plan", "Explore self-advocacy guides"],
  "/housing": ["Compare housing pathways", "Plan your next housing conversation", "Explore housing supports"],
  "/foster-care": ["Choose the foster care decision ahead", "Find foster support near you", "Explore guides for every stage"],
  "/dentistry": ["Plan the next dental visit", "Find inclusive dental care", "Explore oral-health guides"],
  "/advocates": ["Understand your next rights question", "Find advocacy support", "Explore legal and advocacy guides"],
  "/veterans": ["Start with a veteran support need", "Find veteran resources near you", "Explore benefits and transition guides"],
  "/technology": ["Start with an everyday task", "Compare support technology", "Explore technology guides"],
  "/medical-tourism": ["Plan the care journey", "Find destination support", "Explore travel and care guides"],
  "/mens-health": ["Start with today’s health concern", "Find local support", "Explore men’s health guides"],
  "/womens-health": ["Start with today’s health concern", "Find local support", "Explore women’s health guides"],
  "/volunteers": ["Choose how you want to help", "Find local opportunities", "Explore volunteer guidance"],
  "/history": ["Choose a story to explore", "Start a simple learning activity", "Explore history resources"],
};

export default function HubHeroTableOfContents({ items, hubKey }: { items: HubHeroContentsItem[] | "auto"; hubKey?: string }) {
  const [autoItems, setAutoItems] = useState<HubHeroContentsItem[]>([]);
  const { user } = useAuth();
  const canEdit = user?.role === "admin" || user?.role === "editor";
  const orderQuery = trpc.hubPathways.getOrder.useQuery({ hubKey: hubKey ?? "/parents" }, { enabled: Boolean(hubKey) });
  const updateOrder = trpc.hubPathways.updateOrder.useMutation({ onSuccess: () => orderQuery.refetch() });
  const updateRecommendations = trpc.hubPathways.updateRecommendations.useMutation({ onSuccess: () => orderQuery.refetch() });
  const [editing, setEditing] = useState(false);
  const [draftOrder, setDraftOrder] = useState<string[] | null>(null);
  const [draftRecommendations, setDraftRecommendations] = useState<string[] | null>(null);
  useEffect(() => {
    if (items !== "auto") return;
    const seen = new Set<string>();
    const scopedHeadings = document.querySelectorAll<HTMLElement>("[data-hub-content] h2");
    const headings = Array.from(scopedHeadings.length ? scopedHeadings : document.querySelectorAll<HTMLElement>("main h2"));
    const next = headings.map((heading, index) => {
      const label = heading.textContent?.replace(/\s+/g, " ").trim() ?? "";
      if (!label) return null;
      const baseId = heading.id || `hub-${slugify(label)}`;
      let id = baseId;
      while (seen.has(id)) id = `${baseId}-${index + 1}`;
      seen.add(id);
      heading.id = id;
      heading.classList.add("scroll-mt-28");
      return { label: label.length > 46 ? `${label.slice(0, 43)}…` : label, href: `#${id}` };
    }).filter((item): item is HubHeroContentsItem => Boolean(item)).slice(0, 8);
    setAutoItems(next);
  }, [items]);
  const resolvedItems = items === "auto" ? autoItems : items;
  const publicItems = useMemo(() => ordered(resolvedItems, orderQuery.data?.hrefs ?? []), [resolvedItems, orderQuery.data?.hrefs]);
  const editorItems = useMemo(() => ordered(resolvedItems, draftOrder ?? orderQuery.data?.hrefs ?? []), [resolvedItems, draftOrder, orderQuery.data?.hrefs]);
  const starterRecommendations = useMemo(() => publicItems.slice(0, 2).map((item) => item.href), [publicItems]);
  const publicRecommendations = orderQuery.data?.hasSavedRecommendations ? orderQuery.data.recommendedHrefs : starterRecommendations;
  const primaryItems = useMemo(() => {
    const recommended = publicRecommendations.map((href) => publicItems.find((item) => item.href === href)).filter((item): item is HubHeroContentsItem => Boolean(item));
    const isSecondary = (item: HubHeroContentsItem) => /^(books|products|podcasts|related resources|people also ask)/i.test(item.label.trim());
    const candidates = publicItems.filter((item) => !recommended.some((primary) => primary.href === item.href) && !isSecondary(item));
    return [...recommended.filter((item) => !isSecondary(item)), ...candidates].slice(0, 3);
  }, [publicItems, publicRecommendations]);
  const remainingItems = useMemo(() => publicItems.filter((item) => !primaryItems.some((primary) => primary.href === item.href)), [publicItems, primaryItems]);
  const displayedPrimaryItems = useMemo(() => primaryItems.map((item, index) => ({ ...item, label: HUB_PATH_LABELS[hubKey ?? ""]?.[index] ?? item.label })), [hubKey, primaryItems]);
  const hubPurpose = useMemo(() => COMMUNITY_HUBS.find((hub) => hub.href === hubKey)?.description, [hubKey]);
  const beginEditing = () => {
    setDraftOrder(publicItems.map((item) => item.href));
    setDraftRecommendations(publicRecommendations);
    setEditing(true);
  };
  const move = (href: string, direction: -1 | 1) => setDraftOrder((current) => {
    const next = [...(current ?? publicItems.map((item) => item.href))];
    const index = next.indexOf(href);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= next.length) return next;
    [next[index], next[target]] = [next[target], next[index]];
    return next;
  });
  const toggleRecommendation = (href: string) => setDraftRecommendations((current) => {
    const next = current ?? orderQuery.data?.recommendedHrefs ?? [];
    if (next.includes(href)) return next.filter((item) => item !== href);
    return next.length >= 4 ? next : [...next, href];
  });
  const save = async () => {
    if (!hubKey || !draftOrder) return;
    await updateOrder.mutateAsync({ hubKey, hrefs: draftOrder });
    await updateRecommendations.mutateAsync({ hubKey, hrefs: draftRecommendations ?? [] });
    setEditing(false);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };
  if (!publicItems.length) return null;
  return <div className="mt-6">
    <nav data-testid="hub-hero-start-paths" aria-label="Choose a starting path in this hub" className="border-y border-white/25 py-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2"><p className="text-xs font-bold uppercase tracking-[0.15em] text-white/75">Start here</p><p className="text-xs text-white/65">Choose the path closest to your next step</p></div>
      <div className="mt-3 grid divide-y divide-white/15 border-t border-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {displayedPrimaryItems.map((item, index) => <a key={item.href} href={item.href} className="group flex min-h-[64px] items-center gap-3 px-3 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"><span className="text-xs font-bold text-white/55">{String(index + 1).padStart(2, "0")}</span><span className="flex-1 leading-snug">{item.label}</span><span className="text-xs font-semibold text-amber-200 group-hover:text-amber-100">Start →</span></a>)}
      </div>
      {hubPurpose && <div className="mt-3 border-t border-white/15 pt-3 text-sm leading-relaxed text-white/85"><span className="mr-2 font-bold text-white">Why use this hub?</span>{hubPurpose}</div>}
      {remainingItems.length > 0 && <details className="group mt-3 border-t border-white/15 pt-3"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-white/90 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"><span>See all {publicItems.length} hub topics</span><ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" /></summary><div className="mt-3 grid gap-x-6 border-t border-white/15 pt-3 sm:grid-cols-2">{remainingItems.map((item) => <a key={item.href} href={item.href} className="border-b border-white/10 py-2 text-sm text-white/80 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">{item.label}</a>)}</div></details>}
    </nav>
    {canEdit && hubKey && <details className="mt-3 border-t border-white/15 pt-3 text-white/85">
      <summary className="cursor-pointer text-xs font-semibold hover:text-white">Editor: manage path order and recommendations</summary>
      <div className="mt-3 rounded-xl border border-white/20 bg-slate-950/30 p-3 text-white">
      <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-xs font-semibold text-white/85"><Settings2 className="mr-1 inline h-3.5 w-3.5" /> Editor controls: order &amp; recommendations</p>{!editing && <button type="button" onClick={beginEditing} className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-bold hover:bg-white/25">Edit pathways</button>}</div>
      {editing && <div className="mt-3 space-y-2">
        {editorItems.map((item, index) => <div key={item.href} className="flex items-center justify-between gap-3 rounded-lg bg-white/10 px-3 py-2"><span className="text-xs font-semibold">{item.label}</span><span className="flex items-center gap-2"><button type="button" onClick={() => toggleRecommendation(item.href)} aria-pressed={draftRecommendations?.includes(item.href)} className={`rounded px-2 py-1 text-[11px] font-bold ${draftRecommendations?.includes(item.href) ? "bg-amber-300 text-slate-900" : "bg-white/10 hover:bg-white/20"}`}>{draftRecommendations?.includes(item.href) ? "Recommended" : "Mark recommended"}</button><span className="flex gap-1"><button type="button" onClick={() => move(item.href, -1)} disabled={index === 0} aria-label={`Move ${item.label} earlier`} className="rounded p-1 hover:bg-white/20 disabled:opacity-35"><ArrowUp className="h-3.5 w-3.5" /></button><button type="button" onClick={() => move(item.href, 1)} disabled={index === editorItems.length - 1} aria-label={`Move ${item.label} later`} className="rounded p-1 hover:bg-white/20 disabled:opacity-35"><ArrowDown className="h-3.5 w-3.5" /></button></span></span></div>)}
        <div className="flex flex-wrap gap-2"><button type="button" onClick={() => setDraftRecommendations(starterRecommendations)} className="rounded-lg border border-white/25 px-3 py-2 text-xs font-bold text-white hover:bg-white/10">Restore hub starter set</button><button type="button" onClick={save} disabled={updateOrder.isPending || updateRecommendations.isPending} className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-2 text-xs font-bold text-slate-900 disabled:opacity-60"><Save className="h-3.5 w-3.5" /> {updateOrder.isPending || updateRecommendations.isPending ? "Saving..." : "Save changes"}</button><button type="button" onClick={() => { setEditing(false); setDraftOrder(null); setDraftRecommendations(null); }} className="rounded-lg px-3 py-2 text-xs font-bold text-white/85 hover:bg-white/10">Cancel</button></div>
      </div>}
      </div>
    </details>}
  </div>;
}

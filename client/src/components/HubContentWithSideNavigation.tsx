import { type ReactNode, useEffect, useMemo, useState } from "react";
import { Home, ListTree, MapPin, PackageOpen, Pin } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";

type HubNavItem = { label: string; href: string; icon: "section" | "resource" | "local" | "pin" };

function slugify(value: string) { return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 72) || "section"; }
function labelForHeading(heading: string) { return heading.length > 42 ? `${heading.slice(0, 39)}…` : heading; }

export default function HubContentWithSideNavigation({ hubName, hubHref, children }: { hubName: string; hubHref: string; children: ReactNode }) {
  const [sectionItems, setSectionItems] = useState<HubNavItem[]>([]);
  const [activeHref, setActiveHref] = useState(hubHref);
  const { isAuthenticated } = useAuth();
  const pinsQuery = trpc.hubPathways.getSidebarPins.useQuery({ hubKey: hubHref });
  const recordVisit = trpc.hubResources.recordVisit.useMutation();
  const items = useMemo(() => {
    const pins = (pinsQuery.data?.pins ?? []).map((pin) => ({ ...pin, icon: "pin" as const }));
    const unpinned = sectionItems.filter((item) => !pins.some((pin) => pin.href === item.href));
    return [{ label: hubName, href: hubHref, icon: "section" as const }, { label: "Resources", href: "#hub-resources", icon: "resource" as const }, ...pins, ...unpinned];
  }, [hubHref, hubName, pinsQuery.data?.pins, sectionItems]);

  useEffect(() => {
    const scope = document.querySelector("[data-hub-content]");
    const headings = Array.from((scope ?? document).querySelectorAll<HTMLElement>("h2"));
    const seen = new Set<string>();
    setSectionItems(headings.map((heading, index) => { const fullLabel = heading.textContent?.replace(/\s+/g, " ").trim() ?? ""; if (!fullLabel) return null; const base = heading.id || `hub-${slugify(fullLabel)}`; let id = base; while (seen.has(id)) id = `${base}-${index + 1}`; seen.add(id); heading.id = id; heading.classList.add("scroll-mt-32"); return { label: labelForHeading(fullLabel), href: `#${id}`, icon: fullLabel.toLowerCase().includes("near you") || fullLabel.toLowerCase().includes("local") ? "local" : "section" } as HubNavItem; }).filter((item): item is HubNavItem => Boolean(item)).slice(0, 9));
  }, [hubHref]);

  useEffect(() => { if (isAuthenticated) recordVisit.mutate({ hubKey: hubHref }); }, [hubHref, isAuthenticated]);
  useEffect(() => { const anchors = items.filter((item) => item.href.startsWith("#") && item.href !== "#hub-resources"); const observers = anchors.map((item) => { const element = document.getElementById(item.href.slice(1)); if (!element) return null; const observer = new IntersectionObserver(([entry]) => { if (entry?.isIntersecting) setActiveHref(item.href); }, { rootMargin: "-24% 0px -66% 0px", threshold: 0 }); observer.observe(element); return observer; }).filter((observer): observer is IntersectionObserver => Boolean(observer)); return () => observers.forEach((observer) => observer.disconnect()); }, [items]);
  const navigate = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => { setActiveHref(href); if (!href.startsWith("#")) return; const target = document.getElementById(href.slice(1)); if (!target) return; event.preventDefault(); const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches; target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" }); window.history.replaceState(null, "", href); };

  return <div data-hub-content className="container py-8 lg:py-10"><div className="lg:grid lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:items-start lg:gap-8"><aside className="hidden lg:block"><nav aria-label={`${hubName} sections`} className="sticky top-28 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="border-b border-teal-100 bg-teal-50 px-4 py-4"><p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-teal-800">{hubName}</p><h2 className="mt-1 font-serif text-lg font-bold text-slate-950">Explore this hub</h2></div><div className="space-y-1 p-2">{items.map((item) => { const Icon = item.icon === "resource" ? PackageOpen : item.icon === "local" ? MapPin : item.icon === "pin" ? Pin : item.href === hubHref ? Home : ListTree; const active = activeHref === item.href; return <a key={item.href} href={item.href} onClick={(event) => navigate(event, item.href)} className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${active ? "bg-teal-700 text-white shadow-sm" : "text-slate-700 hover:bg-teal-50 hover:text-teal-900"}`}><Icon className="h-4 w-4 shrink-0" /><span className="min-w-0">{item.label}</span></a>; })}</div></nav></aside><div className="min-w-0">{children}</div></div></div>;
}

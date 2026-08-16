import { ListTree, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { HUB_SECTION_NAVIGATION } from "@/data/hubSectionNavigation";

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function HubSectionNavigator({ path }: { path: string }) {
  const config = HUB_SECTION_NAVIGATION[path];
  const [open, setOpen] = useState(false);
  const ids = useMemo(() => config?.items.map(item => `hub-section-${slugify(item.label)}`) ?? [], [config]);

  useEffect(() => {
    if (!config) return;
    const candidates = Array.from(document.querySelectorAll<HTMLElement>("main [data-hub-section], main section, main h2, main h3"));
    const usedCandidates = new Set<HTMLElement>();
    config.items.forEach((item, index) => {
      const labelledMatch = candidates.find(candidate => !candidate.id && !usedCandidates.has(candidate) && item.match.some(term => candidate.textContent?.toLowerCase().includes(term.toLowerCase())));
      const match = labelledMatch ?? candidates.find(candidate => !candidate.id && !usedCandidates.has(candidate));
      if (match) {
        usedCandidates.add(match);
        match.id = ids[index];
        match.style.scrollMarginTop = "7.5rem";
      }
    });
    const requested = window.location.hash.slice(1);
    if (requested && ids.includes(requested)) window.requestAnimationFrame(() => document.getElementById(requested)?.scrollIntoView());
  }, [config, ids]);

  if (!config) return null;
  const links = config.items.map((item, index) => ({ ...item, href: `#${ids[index]}` }));
  const navigate = () => setOpen(false);

  return (
    <>
      <aside aria-label={`${config.label} contents`} className="fixed right-3 top-28 z-[110] hidden w-60 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur lg:block">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-teal-700">In this hub</p>
        <h2 className="mb-3 text-sm font-bold text-slate-900">{config.label}</h2>
        <ol className="space-y-1.5 border-l border-slate-200 pl-3">
          {links.map((item, index) => <li key={item.label}><a href={item.href} onClick={navigate} className="block text-xs leading-snug text-slate-600 hover:text-teal-700 hover:underline">{index + 1}. {item.label}</a></li>)}
        </ol>
      </aside>
      <div className="fixed right-3 top-[5.75rem] z-[215] lg:hidden">
        {open && <div className="mb-2 w-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl"><div className="mb-3 flex items-center justify-between"><span className="text-sm font-bold text-slate-900">In this hub</span><button onClick={() => setOpen(false)} aria-label="Close hub contents" className="rounded-lg p-1 text-slate-600 hover:bg-slate-100"><X className="h-4 w-4" /></button></div><ol className="max-h-[60vh] space-y-2 overflow-y-auto"><li className="text-xs font-semibold text-teal-700">{config.label}</li>{links.map(item => <li key={item.label}><a href={item.href} onClick={navigate} className="block text-sm text-slate-700 hover:text-teal-700">{item.label}</a></li>)}</ol></div>}
        <button onClick={() => setOpen(value => !value)} className="inline-flex items-center gap-2 rounded-xl border border-teal-200 bg-white px-3 py-2 text-sm font-bold text-teal-800 shadow-lg hover:bg-teal-50" aria-expanded={open}><ListTree className="h-4 w-4" /> This hub</button>
      </div>
    </>
  );
}

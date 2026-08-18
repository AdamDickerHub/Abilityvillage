import { useEffect, useState } from "react";

export type HubHeroContentsItem = {
  label: string;
  href: string;
};

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 72) || "section";
}

export default function HubHeroTableOfContents({ items }: { items: HubHeroContentsItem[] | "auto" }) {
  const [autoItems, setAutoItems] = useState<HubHeroContentsItem[]>([]);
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
  if (!resolvedItems.length) return null;
  return <nav aria-label="Jump to a section of this hub" className="mt-6 rounded-2xl border border-white/20 bg-slate-950/20 p-3 backdrop-blur-sm">
    <p className="px-2 text-xs font-bold uppercase tracking-[0.15em] text-white/75">Explore this hub</p>
    <div className="mt-2 flex flex-wrap gap-2">{resolvedItems.map(item => <a key={item.href} href={item.href} className="rounded-xl bg-white/10 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white">{item.label}</a>)}</div>
  </nav>;
}

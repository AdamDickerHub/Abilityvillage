import { useEffect, useState } from "react";
import { Link2 } from "lucide-react";

type HubNavItem = { label: string; href: string };

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 72) || "section";
}

/**
 * Shared compact hub navigation that appears beneath a top-level hub hero.
 * It uses the hub's existing H2 structure, so it never duplicates or replaces
 * the underlying resource content.
 */
export default function HubSecondaryNavigation({ title = "On this hub" }: { title?: string }) {
  const [items, setItems] = useState<HubNavItem[]>([]);

  useEffect(() => {
    const scope = document.querySelector("[data-hub-content]");
    const headings = Array.from((scope ?? document).querySelectorAll<HTMLElement>("h2"));
    const seen = new Set<string>();
    const next = headings.map((heading, index) => {
      const label = heading.textContent?.replace(/\s+/g, " ").trim() ?? "";
      if (!label) return null;
      const base = heading.id || `hub-${slugify(label)}`;
      let id = base;
      while (seen.has(id)) id = `${base}-${index + 1}`;
      seen.add(id);
      heading.id = id;
      heading.classList.add("scroll-mt-32");
      return { label: label.length > 42 ? `${label.slice(0, 39)}…` : label, href: `#${id}` };
    }).filter((item): item is HubNavItem => Boolean(item)).slice(0, 8);
    setItems(next);
  }, []);

  if (!items.length) return null;

  return (
    <nav aria-label={`Navigate ${title.toLowerCase()}`} className="sticky top-[88px] z-30 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur lg:hidden">
      <div className="container flex items-center gap-3 py-3">
        <span className="hidden shrink-0 items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-slate-600 md:flex">
          <Link2 className="h-3.5 w-3.5 text-teal-700" /> {title}
        </span>
        <div className="flex min-w-0 gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none]">
          {items.map((item) => (
            <a key={item.href} href={item.href} className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-600">
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

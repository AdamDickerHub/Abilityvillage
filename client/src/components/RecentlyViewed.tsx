import { useEffect, useMemo, useState } from "react";
import { Clock3, FileText, MapPinned, Stethoscope, Trash2 } from "lucide-react";
import { Link } from "wouter";
import {
  clearRecentlyViewed,
  readRecentlyViewed,
  RECENTLY_VIEWED_EVENT,
  type RecentlyViewedItem,
} from "@/lib/recentlyViewed";

type RecentlyViewedProps = {
  excludeHref?: string;
  variant?: "light" | "dark";
  className?: string;
  onOpenProfile?: (item: RecentlyViewedItem) => void;
};

function normalizedHref(href?: string) {
  return (href ?? "").split("#")[0];
}

function ItemIcon({ kind }: { kind: RecentlyViewedItem["kind"] }) {
  if (kind === "condition") return <FileText className="h-3.5 w-3.5" aria-hidden="true" />;
  if (kind === "profile") return <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />;
  return <MapPinned className="h-3.5 w-3.5" aria-hidden="true" />;
}

export default function RecentlyViewed({
  excludeHref,
  variant = "dark",
  className = "",
  onOpenProfile,
}: RecentlyViewedProps) {
  const [items, setItems] = useState<RecentlyViewedItem[]>([]);
  const isLight = variant === "light";

  useEffect(() => {
    const refresh = () => setItems(readRecentlyViewed());
    refresh();
    const onRecent = (event: Event) => setItems((event as CustomEvent<RecentlyViewedItem[]>).detail ?? readRecentlyViewed());
    window.addEventListener(RECENTLY_VIEWED_EVENT, onRecent);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(RECENTLY_VIEWED_EVENT, onRecent);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const visibleItems = useMemo(
    () => items.filter((item) => normalizedHref(item.href) !== normalizedHref(excludeHref)).slice(0, 4),
    [excludeHref, items],
  );

  if (visibleItems.length === 0) return null;

  const mutedText = isLight ? "text-white/65" : "text-gray-500";
  const itemClass = isLight
    ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
    : "border-teal-100 bg-white text-gray-700 hover:border-teal-300 hover:bg-teal-50";

  return (
    <section aria-label="Recently viewed" className={`flex flex-wrap items-center gap-2 ${className}`}>
      <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${mutedText}`}>
        <Clock3 className="h-3.5 w-3.5" aria-hidden="true" /> Recently viewed
      </span>
      <div className="flex min-w-0 flex-wrap items-center gap-1.5">
        {visibleItems.map((item) => (
          item.kind === "profile" && onOpenProfile ? (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenProfile(item)}
              className={`inline-flex max-w-[190px] items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors ${itemClass}`}
            >
              <ItemIcon kind={item.kind} />
              <span className="truncate">{item.title}</span>
            </button>
          ) : (
            <Link
              key={item.id}
              href={item.href}
              className={`inline-flex max-w-[190px] items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors ${itemClass}`}
            >
              <ItemIcon kind={item.kind} />
              <span className="truncate">{item.title}</span>
            </Link>
          )
        ))}
      </div>
      <button
        type="button"
        onClick={() => { clearRecentlyViewed(); setItems([]); }}
        className={`inline-flex items-center gap-1 text-xs underline transition-colors ${mutedText} ${isLight ? "hover:text-white" : "hover:text-gray-800"}`}
      >
        <Trash2 className="h-3 w-3" aria-hidden="true" /> Clear
      </button>
      <span className={`basis-full text-[11px] ${mutedText}`}>Stored only in this browser.</span>
    </section>
  );
}

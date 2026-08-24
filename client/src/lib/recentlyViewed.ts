export type RecentlyViewedKind = "condition" | "profile" | "directory";

export type RecentlyViewedItem = {
  id: string;
  kind: RecentlyViewedKind;
  title: string;
  subtitle?: string;
  href: string;
  viewedAt: number;
  data?: Record<string, unknown>;
};

const STORAGE_KEY = "abilityvillage_recently_viewed_v1";
const MAX_ITEMS = 6;
export const RECENTLY_VIEWED_EVENT = "abilityvillage:recently-viewed";

function isRecentItem(value: unknown): value is RecentlyViewedItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === "string"
    && typeof item.title === "string"
    && typeof item.href === "string"
    && typeof item.viewedAt === "number"
    && (item.kind === "condition" || item.kind === "profile" || item.kind === "directory");
}

export function readRecentlyViewed(): RecentlyViewedItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter(isRecentItem).slice(0, MAX_ITEMS) : [];
  } catch {
    return [];
  }
}

export function trackRecentlyViewed(item: Omit<RecentlyViewedItem, "viewedAt">) {
  if (typeof window === "undefined") return;
  const nextItem: RecentlyViewedItem = { ...item, viewedAt: Date.now() };
  const next = [nextItem, ...readRecentlyViewed().filter((entry) => entry.id !== item.id)].slice(0, MAX_ITEMS);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent<RecentlyViewedItem[]>(RECENTLY_VIEWED_EVENT, { detail: next }));
  } catch {
    // Browser-local navigation remains optional when storage is unavailable.
  }
}

export function clearRecentlyViewed() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new CustomEvent<RecentlyViewedItem[]>(RECENTLY_VIEWED_EVENT, { detail: [] }));
  } catch {
    // Browser-local navigation remains optional when storage is unavailable.
  }
}

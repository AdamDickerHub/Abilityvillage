/**
 * useBookmarks — localStorage-backed bookmark store.
 * Bookmarks are keyed by a unique id (e.g. org name or guide title).
 */
import { useState, useCallback, useEffect } from "react";

export type BookmarkType = "org" | "guide" | "listing" | "podcast" | "episode";

export interface Bookmark {
  id: string;           // unique key (org name or guide title)
  type: BookmarkType;
  title: string;
  subtitle?: string;    // e.g. region for orgs, page name for guides
  url?: string;         // external link for orgs
  href?: string;        // internal link for guides
  tags?: string[];
  savedAt: number;      // UTC ms timestamp
}

const STORAGE_KEY = "abilityhub_bookmarks";

function loadFromStorage(): Bookmark[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Bookmark[];
  } catch {
    return [];
  }
}

function saveToStorage(bookmarks: Bookmark[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
  } catch {
    // Storage quota exceeded or unavailable — fail silently
  }
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(() => loadFromStorage());

  // Keep storage in sync whenever bookmarks change
  useEffect(() => {
    saveToStorage(bookmarks);
  }, [bookmarks]);

  // Composite key: type + id prevents collisions between orgs and guides with the same name
  const compositeKey = (type: BookmarkType, id: string) => `${type}::${id}`;

  const isBookmarked = useCallback(
    (id: string, type?: BookmarkType) =>
      type
        ? bookmarks.some((b) => compositeKey(b.type, b.id) === compositeKey(type, id))
        : bookmarks.some((b) => b.id === id),
    [bookmarks]
  );

  const addBookmark = useCallback((item: Omit<Bookmark, "savedAt">) => {
    setBookmarks((prev) => {
      const key = compositeKey(item.type, item.id);
      if (prev.some((b) => compositeKey(b.type, b.id) === key)) return prev;
      return [{ ...item, savedAt: Date.now() }, ...prev];
    });
  }, []);

  const removeBookmark = useCallback((id: string, type?: BookmarkType) => {
    setBookmarks((prev) =>
      type
        ? prev.filter((b) => compositeKey(b.type, b.id) !== compositeKey(type, id))
        : prev.filter((b) => b.id !== id)
    );
  }, []);

  const toggleBookmark = useCallback(
    (item: Omit<Bookmark, "savedAt">) => {
      setBookmarks((prev) => {
        const key = compositeKey(item.type, item.id);
        if (prev.some((b) => compositeKey(b.type, b.id) === key)) {
          return prev.filter((b) => compositeKey(b.type, b.id) !== key);
        }
        return [{ ...item, savedAt: Date.now() }, ...prev];
      });
    },
    []
  );

  const clearAll = useCallback(() => setBookmarks([]), []);

  return { bookmarks, isBookmarked, addBookmark, removeBookmark, toggleBookmark, clearAll };
}

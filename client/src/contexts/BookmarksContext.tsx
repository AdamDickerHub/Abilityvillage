/**
 * BookmarksContext — provides a single shared bookmark store to the whole app.
 * Wrap the app root with <BookmarksProvider> and consume with useBookmarksContext().
 */
import { createContext, useContext, ReactNode } from "react";
import { useBookmarks } from "@/hooks/useBookmarks";
import type { Bookmark } from "@/hooks/useBookmarks";

type BookmarksContextValue = ReturnType<typeof useBookmarks>;

const BookmarksContext = createContext<BookmarksContextValue | null>(null);

export function BookmarksProvider({ children }: { children: ReactNode }) {
  const value = useBookmarks();
  return (
    <BookmarksContext.Provider value={value}>
      {children}
    </BookmarksContext.Provider>
  );
}

export function useBookmarksContext(): BookmarksContextValue {
  const ctx = useContext(BookmarksContext);
  if (!ctx) throw new Error("useBookmarksContext must be used inside <BookmarksProvider>");
  return ctx;
}

export type { Bookmark };

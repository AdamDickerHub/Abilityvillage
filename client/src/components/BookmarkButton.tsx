/**
 * BookmarkButton — a heart/bookmark toggle that saves items to localStorage.
 * Uses the global BookmarksContext so all instances share the same store.
 */
import { Bookmark } from "lucide-react";
import { useBookmarksContext } from "@/contexts/BookmarksContext";
import type { Bookmark as BookmarkItem } from "@/hooks/useBookmarks";

interface BookmarkButtonProps {
  item: Omit<BookmarkItem, "savedAt">;
  accentColor?: string;
  size?: "sm" | "md";
  className?: string;
}

export default function BookmarkButton({
  item,
  accentColor = "oklch(0.48 0.12 192)",
  size = "md",
  className = "",
}: BookmarkButtonProps) {
  const { isBookmarked, toggleBookmark } = useBookmarksContext();
  const saved = isBookmarked(item.id);

  const iconSize = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";
  const btnSize = size === "sm" ? "p-1.5" : "p-2";

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleBookmark(item);
      }}
      aria-label={saved ? `Remove "${item.title}" from saved resources` : `Save "${item.title}"`}
      title={saved ? "Remove from saved resources" : "Save to My Resources"}
      className={`rounded-lg transition-all duration-200 ${btnSize} ${className}`}
      style={{
        backgroundColor: saved ? `${accentColor}15` : "transparent",
        color: saved ? accentColor : "#9ca3af",
      }}
    >
      <Bookmark
        className={`${iconSize} transition-all duration-200`}
        fill={saved ? accentColor : "none"}
        stroke={saved ? accentColor : "currentColor"}
        strokeWidth={2}
      />
    </button>
  );
}

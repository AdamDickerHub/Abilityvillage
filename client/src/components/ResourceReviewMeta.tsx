import { CalendarCheck2 } from "lucide-react";

/** This is the current editorial selection review date, not a claim about an outside organization's own updates. */
export const FEATURED_RESOURCE_SELECTION_REVIEW = {
  dateTime: "2026-09-15",
  label: "September 15, 2026",
} as const;

export function ResourceReviewMeta({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-slate-600 ${compact ? "text-[11px]" : "text-xs"}`} data-testid="featured-resource-reviewed-date">
      <CalendarCheck2 className="h-3.5 w-3.5 shrink-0 text-teal-800" aria-hidden="true" />
      <span>Featured selection last reviewed: <time dateTime={FEATURED_RESOURCE_SELECTION_REVIEW.dateTime}>{FEATURED_RESOURCE_SELECTION_REVIEW.label}</time></span>
    </span>
  );
}

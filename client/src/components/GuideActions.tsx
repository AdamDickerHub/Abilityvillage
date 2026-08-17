/**
 * GuideActions — reusable component for hub sub-pages.
 * Renders:
 *  1. A "Save to Favorites" button (toggles bookmark via BookmarksContext)
 *  2. A "Related Professionals" section linking to the directory with relevant search terms
 */
import { Bookmark, BookmarkCheck, ExternalLink, Users, Search, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useBookmarksContext } from "@/contexts/BookmarksContext";
import SponsorPlacement from "@/components/SponsorPlacement";
import { useState } from "react";

export interface RelatedProfessional {
  label: string;
  searchQuery: string;
  description: string;
}

interface GuideActionsProps {
  /** Unique ID for the bookmark (e.g. "veterans-mental-health") */
  guideId: string;
  /** Display title for the bookmark */
  guideTitle: string;
  /** Current page URL for the bookmark href */
  guideHref: string;
  /** Hub name for the bookmark subtitle (e.g. "Veterans Hub") */
  hubName: string;
  /** Accent color for buttons and highlights */
  accentColor: string;
  /** List of related professional types to link to the directory */
  relatedProfessionals: RelatedProfessional[];
}

export default function GuideActions({
  guideId,
  guideTitle,
  guideHref,
  hubName,
  accentColor,
  relatedProfessionals,
}: GuideActionsProps) {
  const { isBookmarked, toggleBookmark } = useBookmarksContext();
  const saved = isBookmarked(guideId, "guide");
  const [justSaved, setJustSaved] = useState(false);

  function handleToggle() {
    toggleBookmark({
      id: guideId,
      type: "guide",
      title: guideTitle,
      subtitle: hubName,
      href: guideHref,
    });
    if (!saved) {
      setJustSaved(true);
      setTimeout(() => setJustSaved(false), 2000);
    }
  }

  return (
    <div className="mt-12 space-y-8">
      {/* Save to Favorites */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-gray-900 mb-1">Save This Guide</h3>
          <p className="text-sm text-gray-500">Add to your Saved Resources to find it quickly later.</p>
        </div>
        <button
          onClick={handleToggle}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 shrink-0"
          style={
            saved
              ? { backgroundColor: accentColor, color: "#fff" }
              : { border: `2px solid ${accentColor}`, color: accentColor, backgroundColor: "transparent" }
          }
        >
          {saved ? (
            <><BookmarkCheck className="h-4 w-4" />{justSaved ? "Saved!" : "Saved to Favorites"}</>
          ) : (
            <><Bookmark className="h-4 w-4" />Save to Favorites</>
          )}
        </button>
      </div>

      {/* Related Professionals */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ backgroundColor: `color-mix(in oklch, ${accentColor} 15%, white)` }}>
            <Users className="h-4 w-4" style={{ color: accentColor }} />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Related Professionals</h3>
            <p className="text-xs text-gray-500">Find specialists in our directory who can help with this topic</p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
          {relatedProfessionals.map((prof) => (
            <Link
              key={prof.searchQuery}
              href={`/directory?q=${encodeURIComponent(prof.searchQuery)}`}
              className="group flex items-start gap-3 rounded-xl border border-gray-100 p-3 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg shrink-0" style={{ backgroundColor: `color-mix(in oklch, ${accentColor} 12%, white)` }}>
                <Search className="h-3.5 w-3.5" style={{ color: accentColor }} />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-gray-900 text-sm group-hover:underline">{prof.label}</p>
                <p className="text-xs text-gray-500 leading-relaxed">{prof.description}</p>
              </div>
            </Link>
          ))}
        </div>
        <Link
          href="/directory"
          className="inline-flex items-center gap-2 text-sm font-semibold"
          style={{ color: accentColor }}
        >
          Browse the full directory <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <SponsorPlacement context={guideTitle} targetPath={guideHref} />
    </div>
  );
}

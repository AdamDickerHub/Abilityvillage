/**
 * DbListingDetailModal — full-detail overlay for a DB-backed directory listing.
 * Shows: name, type, verified badge, description, full address, phone, email,
 * website, specialties, insurance accepted, languages, and a save/bookmark button.
 */
import { X, MapPin, Phone, Mail, Globe, Shield, Bookmark, Star, Languages, Heart } from "lucide-react";
import { useBookmarksContext } from "@/contexts/BookmarksContext";
import { getRecordedProviderWebsite } from "@/lib/directorySourceProvenance";
import { getPrimarySpecialty } from "@/lib/directoryPresentation";
import NyDentalWorkbookEvidence from "@/components/NyDentalWorkbookEvidence";
import type { NyDentalWorkbookRecord } from "@shared/nyDentalWorkbook";
import { useEffect, useRef, useId } from "react";

interface DbListing {
  id: number;
  name: string;
  type?: string;
  description?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  country?: string;
  phone?: string;
  email?: string;
  website?: string;
  sourceUrl?: string;
  category?: string;
  verified?: boolean;
  specialties?: string[];
  insurance?: string[];
  languages?: string[];
  createdAt?: string | number;
  workbookEvidence?: NyDentalWorkbookRecord | null;
}

interface Props {
  listing: DbListing | null;
  onClose: () => void;
  distanceLabel?: string;
  showDistancePrompt?: boolean;
  onSignInForDistance?: () => void;
  onUpdateLocation?: () => void;
}

export default function DbListingDetailModal({ listing, onClose, distanceLabel, showDistancePrompt, onSignInForDistance, onUpdateLocation }: Props) {
  const { bookmarks, addBookmark, removeBookmark } = useBookmarksContext();
  const dialogRef = useRef<HTMLDivElement>(null);
  const headingId = useId();
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!listing) return;
    const previous = document.activeElement as HTMLElement | null;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("button")?.focus();
    const keys = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); closeRef.current(); }
      if (event.key !== "Tab") return;
      const nodes = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input, select, textarea, [tabindex="0"]') ?? []).filter(node => node.getClientRects().length > 0);
      const first = nodes[0]; const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", keys);
    return () => { document.body.style.overflow = oldOverflow; document.removeEventListener("keydown", keys); previous?.focus({ preventScroll: true }); };
  }, [listing?.id]);

  if (!listing) return null;

  const bookmarkId = `db-${listing.id}`;
  const isBookmarked = bookmarks.some(b => b.id === bookmarkId);

  const toggleBookmark = () => {
    if (isBookmarked) {
      removeBookmark(bookmarkId);
    } else {
      addBookmark({
        id: bookmarkId,
        type: "listing",
        title: listing.name,
        subtitle: listing.city
          ? `${listing.city}${listing.state ? `, ${listing.state}` : ""}`
          : listing.category,
        url: listing.website,
      });
    }
  };

  const fullAddress = [listing.address, listing.city, listing.state, listing.zip, listing.country]
    .filter(Boolean)
    .join(", ");

  const specialties: string[] = (() => {
    if (!listing.specialties) return [];
    if (Array.isArray(listing.specialties)) return listing.specialties as string[];
    try { return JSON.parse(listing.specialties as unknown as string); } catch { return []; }
  })();

  const insurance: string[] = (() => {
    if (!listing.insurance) return [];
    if (Array.isArray(listing.insurance)) return listing.insurance as string[];
    try { return JSON.parse(listing.insurance as unknown as string); } catch { return []; }
  })();

  const languages: string[] = (() => {
    if (!listing.languages) return [];
    if (Array.isArray(listing.languages)) return listing.languages as string[];
    try { return JSON.parse(listing.languages as unknown as string); } catch { return []; }
  })();
  const primarySpecialty = getPrimarySpecialty(listing);
  const recordedWebsite = getRecordedProviderWebsite(listing);
  const sourceLink = getRecordedProviderWebsite({ website: listing.sourceUrl });

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={headingId}
      className="fixed inset-0 z-[240] flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        style={{ animation: "scale-in 0.18s cubic-bezier(0.23,1,0.32,1)" }}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 p-6 border-b border-gray-100">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              {listing.verified && (
                <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
                  <Shield className="h-3 w-3" /> Verified
                </span>
              )}
              {listing.category && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-100">
                  {listing.category}
                </span>
              )}
              {distanceLabel && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full text-indigo-700 bg-indigo-50 border border-indigo-100">
                  <MapPin className="h-3 w-3" /> {distanceLabel}
                </span>
              )}
            </div>
            <h2 id={headingId} className="text-xl font-bold text-gray-900 leading-snug" style={{ fontFamily: "'Playfair Display', serif" }}>
              {listing.name}
            </h2>
            <p className="text-sm text-teal-700 font-semibold mt-0.5">{listing.workbookEvidence ? listing.workbookEvidence.recordType : `Primary specialty: ${primarySpecialty}`}</p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Save button */}
            <button
              onClick={toggleBookmark}
              title={isBookmarked ? "Remove from saved" : "Save for later"}
              className={`p-2 rounded-xl transition-all duration-150 ${
                isBookmarked
                  ? "text-orange-500 bg-orange-50 hover:bg-orange-100"
                  : "text-gray-400 hover:text-orange-500 hover:bg-orange-50"
              }`}
            >
              <Bookmark className={`h-5 w-5 ${isBookmarked ? "fill-current" : ""}`} />
            </button>
            <button
              onClick={onClose}
              aria-label="Close listing details"
              className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col gap-5">
          {listing.workbookEvidence && <NyDentalWorkbookEvidence record={listing.workbookEvidence} />}
          {/* Description */}
          {listing.description && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">About</h3>
              <p className="text-sm text-gray-700 leading-relaxed">{listing.description}</p>
            </div>
          )}

          {/* Contact info */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Contact & Location</h3>
            <div className="flex flex-col gap-2.5">
              {fullAddress && (
                <div className="flex items-start gap-2.5 text-sm text-gray-700">
                  <MapPin className="h-4 w-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span>{fullAddress}</span>
                </div>
              )}
              {distanceLabel && (
                <div className="flex flex-wrap items-start justify-between gap-2.5 rounded-xl border border-indigo-100 bg-indigo-50 px-3 py-2 text-sm text-indigo-800">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                    <span><strong>{distanceLabel}</strong> from your selected ZIP or location. Approximate straight-line distance, not driving distance.</span>
                  </div>
                  {onUpdateLocation && (
                    <button
                      type="button"
                      onClick={onUpdateLocation}
                      className="text-xs font-bold text-indigo-800 underline underline-offset-2 hover:text-indigo-950"
                    >
                      Update Location
                    </button>
                  )}
                </div>
              )}
              {showDistancePrompt && (
                <button
                  type="button"
                  onClick={onSignInForDistance}
                  className="flex items-start gap-2.5 rounded-xl border border-indigo-100 bg-indigo-50 px-3 py-2 text-left text-sm font-semibold text-indigo-800 hover:bg-indigo-100 transition-colors"
                >
                  <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                  <span>Enter a U.S. ZIP code to see distance where source-backed address coordinates are available. No account required.</span>
                </button>
              )}
              {listing.phone && (
                <a href={`tel:${listing.phone}`} className="flex items-center gap-2.5 text-sm text-gray-700 hover:text-teal-700 transition-colors">
                  <Phone className="h-4 w-4 text-teal-600 flex-shrink-0" />
                  <span>{listing.phone}</span>
                </a>
              )}
              {listing.email && (
                <a href={`mailto:${listing.email}`} className="flex items-center gap-2.5 text-sm text-gray-700 hover:text-teal-700 transition-colors">
                  <Mail className="h-4 w-4 text-teal-600 flex-shrink-0" />
                  <span>{listing.email}</span>
                </a>
              )}
              {recordedWebsite && (
                <a
                  href={recordedWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm font-semibold text-teal-700 hover:text-teal-900 transition-colors"
                >
                  <Globe className="h-4 w-4 flex-shrink-0" />
                  <span className="truncate">{recordedWebsite.replace(/^https?:\/\//, "")}</span>
                </a>
              )}
              {sourceLink && (
                <a
                  href={sourceLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm font-semibold text-slate-600 hover:text-teal-800 transition-colors"
                >
                  <Shield className="h-4 w-4 text-teal-600 flex-shrink-0" />
                  <span>Published address source</span>
                </a>
              )}
            </div>
          </div>

          {/* Specialties */}
          {specialties.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2 flex items-center gap-1.5">
                <Star className="h-3.5 w-3.5" /> Specialties
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {specialties.map((s, i) => (
                  <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-100 font-medium">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Insurance */}
          {insurance.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2 flex items-center gap-1.5">
                <Heart className="h-3.5 w-3.5" /> Insurance Accepted
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {insurance.map((ins, i) => (
                  <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-100 font-medium">
                    {ins}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2 flex items-center gap-1.5">
                <Languages className="h-3.5 w-3.5" /> Languages
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {languages.map((lang, i) => (
                  <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-purple-50 text-purple-800 border border-purple-100 font-medium">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="px-6 pb-6 flex gap-3">
          {recordedWebsite && (
            <a
              href={recordedWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-3 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 hover:-translate-y-0.5"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              Visit Website
            </a>
          )}
          {listing.phone && (
            <a
              href={`tel:${listing.phone}`}
              className="flex-1 text-center py-3 rounded-xl text-sm font-semibold text-teal-700 border border-teal-200 hover:bg-teal-50 transition-all"
            >
              Call Now
            </a>
          )}
          <button
            onClick={onClose}
            className="px-5 py-3 rounded-xl text-sm font-semibold text-gray-600 border border-gray-200 hover:bg-gray-50 transition-all"
          >
            Close
          </button>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.95); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}

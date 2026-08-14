/**
 * DbListingDetailModal — full-detail overlay for a DB-backed directory listing.
 * Shows: name, type, verified badge, description, full address, phone, email,
 * website, specialties, insurance accepted, languages, and a save/bookmark button.
 */
import { X, MapPin, Phone, Mail, Globe, Shield, Bookmark, Star, Languages, Heart } from "lucide-react";
import { useBookmarksContext } from "@/contexts/BookmarksContext";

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
  category?: string;
  verified?: boolean;
  specialties?: string[];
  insurance?: string[];
  languages?: string[];
  createdAt?: string | number;
}

interface Props {
  listing: DbListing | null;
  onClose: () => void;
}

export default function DbListingDetailModal({ listing, onClose }: Props) {
  const { bookmarks, addBookmark, removeBookmark } = useBookmarksContext();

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
  const actionColumns = listing.website && listing.phone ? "grid-cols-3" : "grid-cols-2";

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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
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
            </div>
            <h2 className="text-xl font-bold text-gray-900 leading-snug" style={{ fontFamily: "'Playfair Display', serif" }}>
              {listing.name}
            </h2>
            {listing.type && (
              <p className="text-sm text-teal-700 font-semibold mt-0.5">{listing.type}</p>
            )}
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
              className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col gap-5">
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
              {listing.website && (
                <a
                  href={listing.website.startsWith("http") ? listing.website : `https://${listing.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm font-semibold text-teal-700 hover:text-teal-900 transition-colors"
                >
                  <Globe className="h-4 w-4 flex-shrink-0" />
                  <span className="truncate">{listing.website.replace(/^https?:\/\//, "")}</span>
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
        <div className={`grid ${actionColumns} items-stretch gap-3 px-6 pb-6`}>
          {listing.website && (
            <a
              href={listing.website.startsWith("http") ? listing.website : `https://${listing.website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[76px] w-full items-center justify-center rounded-xl px-2 py-3 text-center text-sm font-semibold leading-tight text-white transition-all hover:-translate-y-0.5 hover:opacity-90"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              Visit Website
            </a>
          )}
          {listing.phone && (
            <a
              href={`tel:${listing.phone}`}
              className="inline-flex min-h-[76px] w-full items-center justify-center rounded-xl border border-teal-200 px-2 py-3 text-center text-sm font-semibold leading-tight text-teal-700 transition-all hover:bg-teal-50"
            >
              Call Now
            </a>
          )}
          <button
            onClick={onClose}
            className="inline-flex min-h-[76px] w-full items-center justify-center rounded-xl border border-gray-200 px-2 py-3 text-center text-sm font-semibold leading-tight text-gray-600 transition-all hover:bg-gray-50"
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

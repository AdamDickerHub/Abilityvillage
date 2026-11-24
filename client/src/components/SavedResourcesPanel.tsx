/**
 * SavedResourcesPanel — slide-in drawer showing all bookmarked orgs and guides.
 * Triggered from the nav bookmark icon button.
 */
import { X, Bookmark, ExternalLink, BookOpen, Trash2, Building2, Headphones } from "lucide-react";
import { useBookmarksContext } from "@/contexts/BookmarksContext";
import { Link } from "wouter";
import { useEffect, useId, useRef } from "react";

interface SavedResourcesPanelProps {
  open: boolean;
  onClose: () => void;
}

export default function SavedResourcesPanel({ open, onClose }: SavedResourcesPanelProps) {
  const { bookmarks, removeBookmark, clearAll } = useBookmarksContext();

  const drawerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const headingId = useId();
  useEffect(() => { onCloseRef.current = onClose; }, [onClose]);
  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
      } else if (event.key === "Tab") {
        const controls = Array.from(drawerRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []).filter(el => el.getClientRects().length > 0);
        const first = controls[0], last = controls[controls.length - 1];
        if (event.shiftKey && (document.activeElement === first || !drawerRef.current?.contains(document.activeElement))) {
          event.preventDefault(); last?.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !drawerRef.current?.contains(document.activeElement))) {
          event.preventDefault(); first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      if (previousFocus?.isConnected && !previousFocus.closest("[inert]")) previousFocus.focus();
      else document.querySelector<HTMLButtonElement>('[data-testid="mobile-menu-toggle"]')?.focus();
    };
  }, [open]);

  const orgs = bookmarks.filter((b) => b.type === "org");
  const guides = bookmarks.filter((b) => b.type === "guide");
  const podcasts = bookmarks.filter((b) => b.type === "podcast" || b.type === "episode");

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[240] bg-black/30 transition-opacity duration-300"
        style={{ opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none" }}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal={open ? true : undefined}
        aria-labelledby={headingId}
        aria-hidden={!open}
        inert={!open}
        className="fixed top-0 right-0 z-[240] h-full w-full max-w-md bg-white shadow-2xl flex flex-col transition-transform duration-300"
        style={{ transform: open ? "translateX(0)" : "translateX(100%)" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.1)" }}
            >
              <Bookmark className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} fill="oklch(0.48 0.12 192)" />
            </div>
            <div>
              <h2 id={headingId} className="font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                Saved Resources
              </h2>
              <p className="text-xs text-gray-500">
                {bookmarks.length === 0
                  ? "No saved items yet"
                  : `${bookmarks.length} item${bookmarks.length !== 1 ? "s" : ""} saved`}
              </p>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            aria-label="Close saved resources"
            onClick={onClose}
            className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {bookmarks.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center pb-16">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.08)" }}
              >
                <Bookmark className="h-8 w-8" style={{ color: "oklch(0.48 0.12 192)" }} />
              </div>
              <h3 className="font-semibold text-gray-700 mb-2">No saved resources yet</h3>
              <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
                Click the bookmark icon on any organization card or guide section to save it here for quick access.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Organizations */}
              {orgs.length > 0 && (
                <section>
                  <div className="flex items-center gap-2 mb-3">
                    <Building2 className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
                    <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500">
                      Organizations ({orgs.length})
                    </h3>
                  </div>
                  <div className="space-y-2">
                    {orgs.map((b) => (
                      <div
                        key={b.id}
                        className="flex items-start gap-3 p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-sm transition-all"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-sm text-gray-900 leading-tight truncate">
                            {b.title}
                          </div>
                          {b.subtitle && (
                            <div className="text-xs text-gray-500 mt-0.5">{b.subtitle}</div>
                          )}
                          {b.tags && b.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {b.tags.slice(0, 3).map((t) => (
                                <span
                                  key={t}
                                  className="text-xs px-2 py-0.5 rounded-full"
                                  style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.08)", color: "oklch(0.48 0.12 192)" }}
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-1 flex-shrink-0">
                          {b.url && (
                            <a
                              href={b.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-200 transition-colors"
                              title="Visit website"
                              aria-label={`Visit website for ${b.title}`}
                            >
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                          <button
                            onClick={() => removeBookmark(b.id)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                            title="Remove bookmark"
                            aria-label={`Remove ${b.title} from saved resources`}
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Guides */}
              {guides.length > 0 && (
                <section>
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen className="h-4 w-4" style={{ color: "oklch(0.72 0.15 55)" }} />
                    <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500">
                      Guides ({guides.length})
                    </h3>
                  </div>
                  <div className="space-y-2">
                    {guides.map((b) => (
                      <div
                        key={b.id}
                        className="flex items-start gap-3 p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-sm transition-all"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-sm text-gray-900 leading-tight">
                            {b.title}
                          </div>
                          {b.subtitle && (
                            <div className="text-xs text-gray-500 mt-0.5">{b.subtitle}</div>
                          )}
                        </div>
                        <div className="flex items-center gap-1 flex-shrink-0">
                          {b.href && (
                            <Link
                              href={b.href}
                              onClick={onClose}
                              className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-200 transition-colors"
                              title="Go to guide"
                              aria-label={`Go to guide: ${b.title}`}
                            >
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          )}
                          <button
                            onClick={() => removeBookmark(b.id)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                            title="Remove bookmark"
                            aria-label={`Remove ${b.title} from saved resources`}
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
              {podcasts.length > 0 && (
                <section>
                  <div className="flex items-center gap-2 mb-3">
                    <Headphones className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
                    <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500">Listening List ({podcasts.length})</h3>
                  </div>
                  <div className="space-y-2">
                    {podcasts.map((b) => (
                      <div key={`${b.type}-${b.id}`} className="flex items-start gap-3 p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-sm transition-all">
                        <div className="flex-1 min-w-0"><div className="font-semibold text-sm text-gray-900 leading-tight">{b.title}</div>{b.subtitle && <div className="text-xs text-gray-500 mt-0.5">{b.subtitle}</div>}</div>
                        <div className="flex items-center gap-1 flex-shrink-0">{b.href && <Link href={b.href} onClick={onClose} className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-200" title="Open podcast" aria-label={`Open podcast: ${b.title}`}><ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /></Link>}<button onClick={() => removeBookmark(b.id, b.type)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50" title="Remove from listening list" aria-label={`Remove ${b.title} from listening list`}><Trash2 className="h-3.5 w-3.5" aria-hidden="true" /></button></div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {bookmarks.length > 0 && (
          <div className="px-6 py-4 border-t border-gray-100">
            <button
              onClick={() => { if (confirm("Clear all saved resources?")) clearAll(); }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm text-gray-500 hover:text-red-500 hover:bg-red-50 border border-gray-200 hover:border-red-200 transition-all"
            >
              <Trash2 className="h-4 w-4" />
              Clear all saved resources
            </button>
          </div>
        )}
      </div>
    </>
  );
}

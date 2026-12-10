/* Floating Ask AI Button — appears on all pages, bottom-right corner
 * Opens the AI Search Assistant modal
 */
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useLocation } from "wouter";
const AISearchAssistant = lazy(() => import("./AISearchAssistant"));

export default function FloatingAskAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [assistantLoaded, setAssistantLoaded] = useState(false);
  useEffect(() => { if (isOpen) setAssistantLoaded(true); }, [isOpen]);
  const [showLabel, setShowLabel] = useState(true);
  const [hubStartPathsClear, setHubStartPathsClear] = useState(true);
  const [location] = useLocation();
  const triggerRef = useRef<HTMLButtonElement>(null);

  const closeAssistant = () => {
    setIsOpen(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

  // This sits to the left of the external bottom-right accessibility launcher on
  // every public page, including Community Hub heroes. Keep it out of account and
  // administrative workflows, where those views have their own controls. The
  // location check must remain below all hooks: this component stays mounted while
  // Wouter changes routes, and returning before useLayoutEffect caused React #300
  // (a different number of hooks after navigating from a public page to /account).
  const isHiddenRoute = location === "/account" || location.startsWith("/admin");
  const isHomepage = location === "/";

  useLayoutEffect(() => {
    if (isHiddenRoute) {
      setHubStartPathsClear(true);
      return;
    }
    const updateVisibility = () => {
      const isPhoneLayout = window.matchMedia("(max-width: 639px)").matches;
      const startPaths = document.querySelector<HTMLElement>("[data-testid='hub-hero-start-paths']");
      if (!isPhoneLayout || !startPaths) {
        setHubStartPathsClear(true);
        return;
      }
      // Keep all hub Start Here links freely tappable while the hero is in view.
      // The assistant returns as soon as the visitor scrolls into the hub content.
      const pathsRect = startPaths.getBoundingClientRect();
      const startPathsAreVisible = pathsRect.top < window.innerHeight && pathsRect.bottom > 0;
      setHubStartPathsClear(!startPathsAreVisible);
    };
    updateVisibility();
    // HubHeroTableOfContents builds its automatic path list after its first
    // render. Recheck once that list has entered the DOM so the mobile safe
    // area is applied on a fresh hub load as well as after scrolling.
    const postRenderCheck = window.setTimeout(updateVisibility, 100);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    return () => {
      window.clearTimeout(postRenderCheck);
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, [isHiddenRoute, location]);

  if (isHiddenRoute) return null;

  return (
    <>
      {/* Floating button */}
      <div
        className="fixed right-24 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex items-center gap-2 sm:right-28 sm:bottom-6"
        style={{ filter: "drop-shadow(0 4px 16px rgba(0,0,0,0.18))" }}
        aria-hidden={!hubStartPathsClear}
      >
        {/* Label pill — dismissible */}
        {false && showLabel && !isOpen && (
          <div
            className="hidden items-center gap-1.5 px-3 py-2 rounded-full text-white text-xs font-semibold animate-in slide-in-from-right-4 duration-300 md:flex"
            style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
          >
            <span>Ask AI anything</span>
            <button
              onClick={(e) => { e.stopPropagation(); setShowLabel(false); }}
              className="ml-1 opacity-70 hover:opacity-100 transition-opacity"
              aria-label="Dismiss"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}

        {/* Main button */}
        <button
          ref={triggerRef}
          onClick={() => { setIsOpen(true); setShowLabel(false); }}
          disabled={!hubStartPathsClear}
          className={`flex items-center justify-center rounded-full border-2 border-[oklch(0.34_0.11_192)] bg-white text-[oklch(0.34_0.11_192)] shadow-md transition-all duration-200 hover:scale-110 hover:bg-[oklch(0.97_0.02_192)] active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-400 focus-visible:ring-offset-4 sm:h-14 sm:w-14 ${isHomepage ? "h-10 w-10" : "h-12 w-12"} ${hubStartPathsClear ? "opacity-100" : "pointer-events-none opacity-0"}`}
          aria-label="Ask Anything"
          data-testid="floating-ask-anything"
        >
          <span aria-hidden="true" className={`${isHomepage ? "text-xl" : "text-2xl"} font-extrabold leading-none sm:text-3xl`}>?</span>
        </button>
      </div>

      {/* AI Search modal */}
      {/* Loaded on first open, so its code stays out of every page's first download. */}
      {(isOpen || assistantLoaded) && (
        <Suspense fallback={null}>
          <AISearchAssistant
            isOpen={isOpen}
            onClose={closeAssistant}
            initialQuery=""
          />
        </Suspense>
      )}
    </>
  );
}

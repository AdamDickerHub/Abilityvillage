/* Floating Ask AI Button — appears on all pages, bottom-right corner
 * Opens the AI Search Assistant modal
 */
import { useRef, useState } from "react";
import { X } from "lucide-react";
import { useLocation } from "wouter";
import AISearchAssistant from "./AISearchAssistant";

export default function FloatingAskAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [showLabel, setShowLabel] = useState(true);
  const [location] = useLocation();
  const triggerRef = useRef<HTMLButtonElement>(null);

  const closeAssistant = () => {
    setIsOpen(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

  // This sits above and to the left of the external bottom-right accessibility
  // launcher on every public page, including the homepage. Keep it out of account
  // and administrative workflows, where those views have their own controls.
  const hiddenPaths = ["/account", "/admin"];
  if (hiddenPaths.includes(location)) return null;
  const isHomepage = location === "/";

  return (
    <>
      {/* Floating button */}
      <div
        className={`fixed right-24 z-40 flex items-center gap-2 sm:right-28 ${isHomepage ? "bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-6" : "bottom-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.5rem))] sm:bottom-6"}`}
        style={{ filter: "drop-shadow(0 4px 16px rgba(0,0,0,0.18))" }}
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
          className={`flex items-center justify-center rounded-full border-2 border-[oklch(0.34_0.11_192)] bg-white text-[oklch(0.34_0.11_192)] shadow-md transition-all duration-200 hover:scale-110 hover:bg-[oklch(0.97_0.02_192)] active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-400 focus-visible:ring-offset-4 sm:h-14 sm:w-14 ${isHomepage ? "h-10 w-10" : "h-12 w-12"}`}
          aria-label="Ask Anything"
          data-testid="floating-ask-anything"
        >
          <span aria-hidden="true" className={`${isHomepage ? "text-xl" : "text-2xl"} font-extrabold leading-none sm:text-3xl`}>?</span>
        </button>
      </div>

      {/* AI Search modal */}
      <AISearchAssistant
        isOpen={isOpen}
        onClose={closeAssistant}
        initialQuery=""
      />
    </>
  );
}

/* Floating Ask AI Button — appears on all pages, bottom-right corner
 * Opens the AI Search Assistant modal
 */
import { useRef, useState } from "react";
import { Sparkles, X } from "lucide-react";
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

  // Don't show on the homepage (it already has the hero search bar)
  // Also don't show on the admin dashboard or account page
  const hiddenPaths = ["/", "/account", "/admin"];
  if (hiddenPaths.includes(location)) return null;

  return (
    <>
      {/* Floating button */}
      <div
        className="fixed bottom-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.5rem))] right-24 z-40 flex items-center gap-2 sm:bottom-6 sm:right-28"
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
          className="h-12 w-12 rounded-full text-white flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-400 focus-visible:ring-offset-4 sm:h-14 sm:w-14"
          style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
          aria-label="Ask Anything"
        >
          <Sparkles className="h-5 w-5 sm:h-6 sm:w-6" />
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

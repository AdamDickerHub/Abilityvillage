/* Floating Ask AI Button — appears on all pages, bottom-right corner
 * Opens the AI Search Assistant modal
 */
import { useState } from "react";
import { Sparkles, X } from "lucide-react";
import { useLocation } from "wouter";
import AISearchAssistant from "./AISearchAssistant";

export default function FloatingAskAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [showLabel, setShowLabel] = useState(true);
  const [location] = useLocation();

  // Don't show on the homepage (it already has the hero search bar)
  // Also don't show on the admin dashboard or account page
  const hiddenPaths = ["/", "/account", "/admin"];
  if (hiddenPaths.includes(location)) return null;

  return (
    <>
      {/* Floating button */}
      <div
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2"
        style={{ filter: "drop-shadow(0 4px 16px rgba(0,0,0,0.18))" }}
      >
        {/* Label pill — dismissible */}
        {showLabel && !isOpen && (
          <div
            className="flex items-center gap-1.5 px-3 py-2 rounded-full text-white text-xs font-semibold animate-in slide-in-from-right-4 duration-300"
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
          onClick={() => { setIsOpen(true); setShowLabel(false); }}
          className="w-14 h-14 rounded-full text-white flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
          style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
          aria-label="Ask AI"
        >
          <Sparkles className="h-6 w-6" />
        </button>
      </div>

      {/* AI Search modal */}
      <AISearchAssistant
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        initialQuery=""
      />
    </>
  );
}

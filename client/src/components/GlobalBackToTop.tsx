import { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";
import { useLocation } from "wouter";

// Pages that already have their own back-to-top (condition detail)
// Pages that already have their own back-to-top (condition detail pages)
const EXCLUDED_PREFIXES = ["/conditions/"];

export default function GlobalBackToTop() {
  const [visible, setVisible] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    setVisible(window.scrollY > 400);
    return () => window.removeEventListener("scroll", onScroll);
  }, [location]);

  // Don't render on condition detail pages (they have their own back-to-top)
  const isExcluded = EXCLUDED_PREFIXES.some(
    (prefix) => location.startsWith(prefix) && location.length > prefix.length
  );

  if (isExcluded || !visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-[max(5.75rem,calc(env(safe-area-inset-bottom)+4.5rem))] left-4 z-40 flex items-center justify-center w-10 h-10 rounded-full text-white shadow-lg transition-all duration-200 hover:scale-110 hover:shadow-xl sm:bottom-20"
      style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
      aria-label="Back to top"
      title="Back to top"
    >
      <ChevronUp className="h-5 w-5" />
    </button>
  );
}

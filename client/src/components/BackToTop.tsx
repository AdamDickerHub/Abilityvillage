/* BackToTop — floating button that appears after scrolling 400px */
import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

interface BackToTopProps {
  accentColor?: string;
  threshold?: number;
}

export default function BackToTop({
  accentColor = "oklch(0.48 0.12 192)",
  threshold = 400,
}: BackToTopProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > threshold);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      className="fixed bottom-[max(5.75rem,calc(env(safe-area-inset-bottom)+4.5rem))] right-4 z-50 w-11 h-11 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 sm:bottom-6 sm:right-6"
      style={{
        backgroundColor: accentColor,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(16px) scale(0.85)",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <ArrowUp className="h-5 w-5 text-white" />
    </button>
  );
}

/**
 * PrintShareBar — "Print Guide", "Share", and "Bookmark" buttons for step-by-step guide sections.
 * Used on all Community pages next to numbered guide sections.
 */
import { useState } from "react";
import { Printer, Share2, Check, Bookmark } from "lucide-react";
import { useBookmarksContext } from "@/contexts/BookmarksContext";

interface PrintShareBarProps {
  title: string;
  accentColor?: string;
  /** Optional custom URL to share; defaults to current page */
  shareUrl?: string;
  /** Page name for bookmark subtitle, e.g. "Advocates" */
  pageName?: string;
}

export default function PrintShareBar({
  title,
  accentColor = "oklch(0.48 0.12 192)",
  shareUrl,
  pageName,
}: PrintShareBarProps) {
  const [copied, setCopied] = useState(false);
  const { isBookmarked, toggleBookmark } = useBookmarksContext();

  const bookmarkId = `guide-${title}`;
  const saved = isBookmarked(bookmarkId);

  // Hub accents can be too light for control text; preserve them in the tint,
  // while using the existing navy for a consistently readable foreground.
  const controlInk = "#17324a";
  const controlBorder = `color-mix(in srgb, ${accentColor} 50%, ${controlInk})`;
  const controlTint = `color-mix(in srgb, ${accentColor} 6%, white)`;

  const handlePrint = () => {
    const url = shareUrl ?? window.location.href;
    const printWindow = window.open(url, "_blank");
    if (printWindow) {
      printWindow.addEventListener("load", () => {
        printWindow.print();
      });
    } else {
      window.print();
    }
  };

  const handleShare = async () => {
    const url = shareUrl ?? window.location.href;
    const shareData = {
      title: `Ability Village — ${title}`,
      text: `Check out this guide on Ability Village: ${title}`,
      url,
    };

    if (navigator.share && navigator.canShare?.(shareData)) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or not supported — fall through to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard not available
    }
  };

  const handleBookmark = () => {
    toggleBookmark({
      id: bookmarkId,
      type: "guide",
      title,
      subtitle: pageName ? `Guide — ${pageName}` : "Guide",
      href: shareUrl ?? window.location.pathname,
    });
  };

  const btnBase =
    "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border-2 transition-all duration-150 active:scale-95";

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <button
        type="button"
        onClick={handlePrint}
        className={btnBase}
        style={{
          borderColor: controlBorder,
          color: controlInk,
          backgroundColor: controlTint,
        }}
        title="Print this guide"
      >
        <Printer className="h-3.5 w-3.5" aria-hidden="true" />
        Print Guide
      </button>
      <button
        type="button"
        onClick={handleShare}
        className={btnBase}
        style={{
          borderColor: copied ? "oklch(0.45 0.15 140)" : controlBorder,
          color: copied ? "oklch(0.45 0.15 140)" : controlInk,
          backgroundColor: copied ? "oklch(0.55 0.15 140 / 0.08)" : controlTint,
        }}
        title="Share this guide"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            Link Copied!
          </>
        ) : (
          <>
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            Share
          </>
        )}
      </button>
      <button
        type="button"
        onClick={handleBookmark}
        className={btnBase}
        style={{
          borderColor: controlBorder,
          color: controlInk,
          backgroundColor: saved ? `color-mix(in srgb, ${accentColor} 12%, white)` : controlTint,
        }}
        title={saved ? "Remove from saved resources" : "Save this guide"}
      >
        <Bookmark
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-all duration-200"
          fill={saved ? controlInk : "none"}
          stroke={controlInk}
          strokeWidth={2}
        />
        {saved ? "Saved" : "Save Guide"}
      </button>
    </div>
  );
}

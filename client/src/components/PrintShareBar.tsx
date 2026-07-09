/**
 * PrintShareBar — "Print Guide" and "Share" buttons for step-by-step guide sections.
 * Used on all Community pages next to numbered guide sections.
 */
import { useState } from "react";
import { Printer, Share2, Check, Link } from "lucide-react";

interface PrintShareBarProps {
  title: string;
  accentColor?: string;
  /** Optional custom URL to share; defaults to current page */
  shareUrl?: string;
}

export default function PrintShareBar({
  title,
  accentColor = "oklch(0.48 0.12 192)",
  shareUrl,
}: PrintShareBarProps) {
  const [copied, setCopied] = useState(false);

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
      title: `AbilityHub — ${title}`,
      text: `Check out this guide on AbilityHub: ${title}`,
      url,
    };

    // Try native Web Share API first (mobile)
    if (navigator.share && navigator.canShare?.(shareData)) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or not supported — fall through to clipboard
      }
    }

    // Fallback: copy link to clipboard
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard not available
    }
  };

  const btnBase =
    "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border-2 transition-all duration-150 active:scale-95";

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <button
        onClick={handlePrint}
        className={btnBase}
        style={{
          borderColor: `${accentColor}30`,
          color: accentColor,
          backgroundColor: `${accentColor}08`,
        }}
        title="Print this guide"
      >
        <Printer className="h-3.5 w-3.5" />
        Print Guide
      </button>
      <button
        onClick={handleShare}
        className={btnBase}
        style={{
          borderColor: copied ? "oklch(0.55 0.15 140 / 0.4)" : `${accentColor}30`,
          color: copied ? "oklch(0.45 0.15 140)" : accentColor,
          backgroundColor: copied ? "oklch(0.55 0.15 140 / 0.08)" : `${accentColor}08`,
        }}
        title="Share this guide"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5" />
            Link Copied!
          </>
        ) : (
          <>
            <Share2 className="h-3.5 w-3.5" />
            Share
          </>
        )}
      </button>
    </div>
  );
}

/**
 * AdSenseUnit — Reusable Google AdSense ad placement component
 * Usage: <AdSenseUnit slot="SLOT_ID" format="auto" />
 *
 * Slots to create in AdSense dashboard:
 *  - Sidebar rectangle: 300x250 or responsive
 *  - In-content banner: 728x90 or responsive
 *  - Between-sections: responsive auto
 *
 * NOTE: Replace SLOT_IDs with real values from your AdSense account
 * at https://adsense.google.com/adsense/app#myads
 */
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

type AdFormat = "auto" | "rectangle" | "horizontal" | "vertical";

interface AdSenseUnitProps {
  /** Ad slot ID from your AdSense account (create in My Ads → Ad units) */
  slot: string;
  format?: AdFormat;
  /** Optional label shown above the ad */
  label?: string;
  className?: string;
  /** Set to true for full-width responsive ads */
  fullWidth?: boolean;
}

export default function AdSenseUnit({
  slot,
  format = "auto",
  label = "Advertisement",
  className = "",
  fullWidth = false,
}: AdSenseUnitProps) {
  const adRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // AdSense not loaded yet — safe to ignore
    }
  }, []);

  return (
    <div className={`adsense-unit ${className}`}>
      {label && (
        <p className="text-[10px] text-gray-400 uppercase tracking-widest text-center mb-1 select-none">
          {label}
        </p>
      )}
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-6031700177764051"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={fullWidth ? "true" : "false"}
      />
    </div>
  );
}

/**
 * Preset placements — import the one you need:
 *
 *   <AdSenseSidebar />          — 300×250 sidebar rectangle
 *   <AdSenseInContent />        — responsive in-content banner
 *   <AdSenseBetweenSections />  — full-width between-sections unit
 *
 * Replace the slot prop values with real IDs from your AdSense account.
 */

export function AdSenseSidebar({ className = "" }: { className?: string }) {
  return (
    <AdSenseUnit
      slot="SIDEBAR_SLOT_ID"
      format="rectangle"
      label="Advertisement"
      className={`my-4 ${className}`}
    />
  );
}

export function AdSenseInContent({ className = "" }: { className?: string }) {
  return (
    <AdSenseUnit
      slot="IN_CONTENT_SLOT_ID"
      format="auto"
      label="Advertisement"
      fullWidth
      className={`my-6 ${className}`}
    />
  );
}

export function AdSenseBetweenSections({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full py-4 ${className}`} style={{ backgroundColor: "oklch(0.97 0.01 192)" }}>
      <div className="container max-w-4xl mx-auto">
        <AdSenseUnit
          slot="BETWEEN_SECTIONS_SLOT_ID"
          format="horizontal"
          label="Sponsored"
          fullWidth
        />
      </div>
    </div>
  );
}

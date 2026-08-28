/* GeoDetectionToast — Appears once per session when the visitor's country is auto-detected.
 * Shows the detected country with a flag, a "Change" button (opens CountrySelector),
 * and a "Dismiss" button. Never shown again once dismissed or after manual change.
 */
import { useEffect, useState, useRef } from "react";
import { X, MapPin } from "lucide-react";
import { useGeo, REGION_INFO } from "@/contexts/GeoContext";

const SESSION_KEY = "abilityhub_geo_toast_shown";

export default function GeoDetectionToast() {
  const { detectedRegion, country, isDetecting } = useGeo();
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shownRef = useRef(false);

  useEffect(() => {
    // Only show once per session and only when detection finishes with a result
    if (isDetecting) return;
    if (!detectedRegion || detectedRegion === "all") return;
    if (!country) return;
    if (shownRef.current) return;
    if (sessionStorage.getItem(SESSION_KEY)) return;

    shownRef.current = true;
    sessionStorage.setItem(SESSION_KEY, "1");

    // Small delay so the page has settled before the toast appears
    timerRef.current = setTimeout(() => setVisible(true), 800);

    // Auto-dismiss after 8 seconds
    const autoTimer = setTimeout(() => dismiss(), 8800);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      clearTimeout(autoTimer);
    };
  }, [isDetecting, detectedRegion, country]);

  const dismiss = () => {
    setExiting(true);
    setTimeout(() => setVisible(false), 350);
  };

  if (!visible) return null;

  const regionInfo = detectedRegion ? REGION_INFO[detectedRegion] : null;

  return (
    <>
    <div
      className="hidden"
      style={{ transform: "translateX(-50%)" }}
    >
      <div
        className="pointer-events-auto flex items-center gap-3 bg-white rounded-2xl shadow-2xl border border-gray-100 px-4 py-3 max-w-sm"
        style={{
          animation: exiting
            ? "geoToastOut 0.35s cubic-bezier(0.23,1,0.32,1) forwards"
            : "geoToastIn 0.4s cubic-bezier(0.23,1,0.32,1) forwards",
        }}
      >
        {/* Flag + icon */}
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
          style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.1)" }}
        >
          {regionInfo?.flag ?? "🌍"}
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            <MapPin className="h-3 w-3 flex-shrink-0" style={{ color: "oklch(0.48 0.12 192)" }} />
            <span className="text-xs font-semibold" style={{ color: "oklch(0.22 0.06 240)" }}>
              We detected you're in {country}
            </span>
          </div>
          <p className="text-xs text-gray-500 leading-snug">
            Showing resources for <span className="font-medium text-gray-700">{regionInfo?.label}</span>.{" "}
            <button
              onClick={() => {
                dismiss();
                // Open the CountrySelector by clicking the header trigger
                setTimeout(() => {
                  const btn = document.querySelector<HTMLButtonElement>('[aria-label="Select your location"]');
                  btn?.click();
                }, 400);
              }}
              className="underline font-medium hover:no-underline transition-colors"
              style={{ color: "oklch(0.48 0.12 192)" }}
            >
              Change
            </button>
          </p>
        </div>

        {/* Dismiss */}
        <button
          onClick={dismiss}
          className="flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
          aria-label="Dismiss"
        >
          <X className="h-3.5 w-3.5 text-gray-400" />
        </button>
      </div>

      <style>{`
        @keyframes geoToastIn {
          from { opacity: 0; transform: translateY(16px) scale(0.95); }
          to   { opacity: 1; transform: translateY(0)    scale(1); }
        }
        @keyframes geoToastOut {
          from { opacity: 1; transform: translateY(0)    scale(1); }
          to   { opacity: 0; transform: translateY(8px)  scale(0.97); }
        }
      `}</style>
    </div>
    <p className="sr-only" role="status">Location set to {country}. You can change it from the location selector in the site header.</p>
    </>
  );
}

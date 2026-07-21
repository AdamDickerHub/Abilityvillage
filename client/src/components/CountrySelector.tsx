/* Special Needs Directory CountrySelector — Geo-detected region picker
   Shows in the header top bar, auto-detects visitor country via ipapi.co
   Allows manual override with persistent localStorage preference
*/
import { useState, useRef, useEffect } from "react";
import { Globe, ChevronDown, Check, MapPin } from "lucide-react";
import { useGeo, REGION_INFO, type Region } from "@/contexts/GeoContext";

const REGIONS: Region[] = ["all", "usa", "canada", "uk", "europe", "africa", "south-america", "middle-east", "asia-pacific"];

export default function CountrySelector() {
  const { region, setRegion, isDetecting, country } = useGeo();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const current = REGION_INFO[region];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 text-xs font-medium text-white/90 hover:text-white transition-colors py-0.5 px-2 rounded-md hover:bg-white/10"
        aria-label="Select your region"
      >
        {isDetecting ? (
          <Globe className="h-3 w-3 animate-pulse" />
        ) : (
          <span className="text-sm leading-none">{current.flag}</span>
        )}
        <span className="hidden sm:inline">{current.short}</span>
        <ChevronDown className={`h-3 w-3 transition-transform duration-150 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">
          <div className="px-3 py-2 border-b border-gray-50">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Your Region</p>
            {country && (
              <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                <MapPin className="h-3 w-3" /> Detected: {country}
              </p>
            )}
          </div>
          <div className="py-1 max-h-72 overflow-y-auto">
            {REGIONS.map(r => {
              const info = REGION_INFO[r];
              const isActive = region === r;
              return (
                <button
                  key={r}
                  onClick={() => { setRegion(r); setOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? "bg-teal-50 text-teal-700"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span className="text-base w-5 text-center">{info.flag}</span>
                  <span className="flex-1 text-left font-medium">{info.label}</span>
                  {isActive && <Check className="h-3.5 w-3.5 text-teal-600" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

import { useMemo, useState } from "react";
import { Link } from "wouter";
import { Globe2, MapPin, Search } from "lucide-react";

type HubLocalDiscoveryProps = {
  hubName: string;
  directoryCategory?: string;
  directoryQuery: string;
  description: string;
};

const COUNTRIES = ["United States", "Canada", "United Kingdom", "Australia", "Other country"];

/** A client-only directory launcher. It collects no profile data or search history. */
export default function HubLocalDiscovery({ hubName, directoryCategory, directoryQuery, description }: HubLocalDiscoveryProps) {
  const [country, setCountry] = useState("United States");
  const [region, setRegion] = useState("");
  const [city, setCity] = useState("");

  const href = useMemo(() => {
    const params = new URLSearchParams();
    params.set("q", directoryQuery);
    if (directoryCategory) params.set("category", directoryCategory);
    if (country === "United States") params.set("region", "usa");
    else if (country === "Canada") params.set("region", "canada");
    else if (country === "United Kingdom") params.set("region", "uk");
    else if (country !== "Other country") params.set("country", country);
    if (region.trim()) params.set(country === "Canada" ? "province" : "state", region.trim());
    if (city.trim()) params.set("city", city.trim());
    return `/directory?${params.toString()}`;
  }, [city, country, directoryCategory, directoryQuery, region]);

  return (
    <section aria-label={`Find ${hubName.toLowerCase()} support near you`} className="container py-8">
      <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5 shadow-sm md:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-teal-800"><MapPin className="h-4 w-4" /> Local pathways</p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-slate-900">Find {hubName.toLowerCase()} support near you</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{description} Choose a country and optional state, province, or city to open the existing directory with those filters. Your choices stay in this browser until you leave the page.</p>
          </div>
          <Link href={href} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-teal-800">
            <Search className="h-4 w-4" /> Search the directory
          </Link>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <label className="text-xs font-bold text-slate-700">Country<select value={country} onChange={(event) => setCountry(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/25"><option value="United States">United States</option>{COUNTRIES.slice(1).map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
          <label className="text-xs font-bold text-slate-700">State / province <span className="font-normal text-slate-500">(optional)</span><input value={region} onChange={(event) => setRegion(event.target.value)} placeholder={country === "Canada" ? "e.g., Ontario" : "e.g., Florida"} className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/25" /></label>
          <label className="text-xs font-bold text-slate-700">City <span className="font-normal text-slate-500">(optional)</span><input value={city} onChange={(event) => setCity(event.target.value)} placeholder="e.g., Toronto" className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/25" /></label>
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500"><Globe2 className="h-3.5 w-3.5" /> Directory results vary by published coverage. This is a discovery aid, not a recommendation or availability guarantee.</p>
      </div>
    </section>
  );
}

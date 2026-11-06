import { useMemo, useState } from "react";
import { Link } from "wouter";
import { ChevronDown, Globe2, MapPin, Search } from "lucide-react";

type HubLocalDiscoveryProps = {
  hubName: string;
  directoryCategory?: string;
  directoryQuery: string;
  description: string;
  professionalOnly?: boolean;
  defaultProfession?: string;
  defaultCountry?: string;
  defaultStateOrProvince?: string;
  defaultInsurance?: string;
  nyDentalWorkbookOnly?: boolean;
};

const COUNTRIES = ["United States", "Canada", "United Kingdom", "Australia", "Other country"];
const PROFESSIONS = ["Dentist", "Oral surgeon", "Pediatric dentist", "Dental hygienist", "Speech therapist", "Occupational therapist", "Psychologist", "Social worker"];
const CONDITIONS = ["Autism", "ADHD", "Down syndrome", "Cerebral palsy", "Intellectual disability", "Sensory processing"];
const INSURANCE = ["Medicaid", "Medicare", "Private insurance", "Self-pay"];

/** A client-only directory launcher. It collects no profile data or search history. */
export default function HubLocalDiscovery({ hubName, directoryCategory, directoryQuery, description, professionalOnly = false, defaultProfession = "", defaultCountry = "United States", defaultStateOrProvince = "", defaultInsurance = "", nyDentalWorkbookOnly = false }: HubLocalDiscoveryProps) {
  const [country, setCountry] = useState(defaultCountry);
  const [region, setRegion] = useState(defaultStateOrProvince);
  const [city, setCity] = useState("");
  const [profession, setProfession] = useState(defaultProfession);
  const [condition, setCondition] = useState("");
  const [insurance, setInsurance] = useState(defaultInsurance);
  const [ageGroup, setAgeGroup] = useState("");
  const [telehealth, setTelehealth] = useState("");
  const [adaAccessible, setAdaAccessible] = useState("");
  const isNyWorkbook = nyDentalWorkbookOnly && country === "United States" && ["ny", "new york"].includes(region.trim().toLowerCase());

  const href = useMemo(() => {
    const params = new URLSearchParams();
    if (nyDentalWorkbookOnly && country === "United States" && ["ny", "new york"].includes(region.trim().toLowerCase())) {
      if (city.trim()) params.set("location", city.trim());
      if (condition) params.set("specificNeed", condition);
      if (insurance) params.set("insurance", insurance);
      if (ageGroup) params.set("age", ageGroup === "all_ages" ? "all" : ageGroup);
      if (telehealth) params.set("telehealth", telehealth);
      if (adaAccessible) params.set("wheelchairAccess", adaAccessible);
      return `/dentistry/new-york${params.size ? `?${params.toString()}` : ""}`;
    }
    if (nyDentalWorkbookOnly) params.set("via", "dental-hub");
    if (directoryQuery.trim()) params.set("q", directoryQuery);
    if (directoryCategory) params.set("category", directoryCategory);
    if (professionalOnly) params.set("type", "Professional");
    if (country === "United States") params.set("region", "usa");
    else if (country === "Canada") params.set("region", "canada");
    else if (country === "United Kingdom") params.set("region", "uk");
    else if (country !== "Other country") params.set("country", country);
    if (region.trim()) params.set(country === "Canada" ? "province" : "state", region.trim());
    if (city.trim()) params.set("city", city.trim());
    if (profession) params.set("profession", profession);
    if (condition) params.set("condition", condition);
    if (insurance) params.set("insurance", insurance);
    if (ageGroup) params.set("ageGroup", ageGroup);
    if (telehealth) params.set("telehealth", telehealth);
    if (adaAccessible) params.set("adaAccessible", adaAccessible);
    return `/directory?${params.toString()}`;
  }, [adaAccessible, ageGroup, city, condition, country, directoryCategory, directoryQuery, insurance, profession, professionalOnly, region, telehealth, nyDentalWorkbookOnly]);

  return (
    <section aria-label={`Find ${hubName.toLowerCase()} support near you`} className="container py-8">
      <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5 shadow-sm md:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-teal-800"><MapPin className="h-4 w-4" /> Local pathways</p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-slate-900">Find {hubName.toLowerCase()} support near you</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{description} Begin with a country. Add a state, province, or city only when you want to narrow the results further.</p>
          </div>
          <Link href={href} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-teal-800">
            <Search className="h-4 w-4" /> Browse local support
          </Link>
        </div>
        <div className="mt-5 max-w-md">
          <label className="text-xs font-bold text-slate-700">Country or region
            <select value={country} onChange={(event) => setCountry(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/25"><option value="United States">United States</option>{COUNTRIES.slice(1).map((item) => <option key={item} value={item}>{item}</option>)}</select>
          </label>
        </div>
        <details className="group mt-4 border-t border-teal-100 pt-3">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2">
            <span>Narrow your local search <span className="font-normal text-slate-500">(optional)</span></span>
            <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
          </summary>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="text-xs font-bold text-slate-700">State or province<input value={region} onChange={(event) => setRegion(event.target.value)} placeholder={country === "Canada" ? "e.g., Ontario" : "e.g., Florida"} className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/25" /></label>
            <label className="text-xs font-bold text-slate-700">City<input value={city} onChange={(event) => setCity(event.target.value)} placeholder="e.g., Toronto" className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/25" /></label>
          </div>
          {professionalOnly && (
            <fieldset className="mt-4 border-t border-teal-100 pt-4">
              <legend className="text-sm font-bold text-slate-900">{isNyWorkbook ? "New York workbook filters" : "Dental professional filters"} <span className="font-normal text-slate-600">(optional)</span></legend>
              <p className="mt-1 text-xs leading-5 text-slate-600">{isNyWorkbook ? "New York entries are practices, locations and programs, not individual profession claims. Insurance and telehealth are unconfirmed; choose a needs category on the collection page." : "Filters apply only to published professional details. They never infer insurance, telehealth, or accessibility from incomplete listings."}</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {!isNyWorkbook && <label className="text-xs font-bold text-slate-700">Profession<select value={profession} onChange={(event) => setProfession(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/25"><option value="">Any profession</option>{PROFESSIONS.map(item => <option key={item} value={item}>{item}</option>)}</select></label>}
                <label className="text-xs font-bold text-slate-700">Condition<select value={condition} onChange={(event) => setCondition(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/25"><option value="">Any condition</option>{CONDITIONS.map(item => <option key={item} value={item}>{item}</option>)}</select></label>
                <label className="text-xs font-bold text-slate-700">Insurance<select value={insurance} onChange={(event) => setInsurance(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/25"><option value="">{isNyWorkbook ? "All source statuses" : "Any published insurance"}</option>{isNyWorkbook && <option value="unknown">Unknown — not supplied</option>}{INSURANCE.map(item => <option key={item} value={item}>{item}{isNyWorkbook ? " — not confirmed in workbook" : ""}</option>)}</select></label>
                <label className="text-xs font-bold text-slate-700">Ages served<select value={ageGroup} onChange={(event) => setAgeGroup(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/25"><option value="">Any ages served</option><option value="children">Children</option><option value="teens">Teens</option><option value="adults">Adults</option><option value="all_ages">{isNyWorkbook ? "All age source statuses" : "All ages"}</option></select></label>
                <label className="text-xs font-bold text-slate-700">Telehealth<select value={telehealth} onChange={(event) => setTelehealth(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/25"><option value="">Any published option</option><option value="yes">Yes — published</option><option value="no">No — published</option></select></label>
                <label className="text-xs font-bold text-slate-700">{isNyWorkbook ? "Wheelchair access — not ADA certification" : "ADA accessible"}<select value={adaAccessible} onChange={(event) => setAdaAccessible(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/25"><option value="">Any published detail</option><option value="yes">Yes — source mentions accessibility</option><option value="no">No — source states unavailable</option></select></label>
              </div>
            </fieldset>
          )}
        </details>
        <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500"><Globe2 className="h-3.5 w-3.5" /> Directory results vary by published coverage. This is a discovery aid, not a recommendation or availability guarantee.</p>
      </div>
    </section>
  );
}

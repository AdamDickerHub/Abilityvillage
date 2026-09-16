import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SEO from "@/components/SEO";
import { VETERANS_STATE_NAVIGATOR, VETERANS_STATE_NAVIGATOR_LAST_REVIEWED } from "@/data/veteransStateNavigator";
import {
  getVeteransHelpCategories,
  matchesVeteransStateSearch,
  VETERANS_HELP_CATEGORIES,
  type VeteransHelpCategory,
} from "@/lib/veteransStateNavigator";
import { Link } from "wouter";
import { ArrowRight, ExternalLink, Landmark, MapPin, Scale, Search, Shield, Users, X } from "lucide-react";
import { useMemo, useState } from "react";

export default function VeteransStateBenefitsNavigator() {
  const [stateName, setStateName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<VeteransHelpCategory | "all">("all");
  const [comparisonLeft, setComparisonLeft] = useState("");
  const [comparisonRight, setComparisonRight] = useState("");
  const selected = useMemo(() => VETERANS_STATE_NAVIGATOR.find((item) => item.state === stateName), [stateName]);
  const matchingStates = useMemo(
    () => VETERANS_STATE_NAVIGATOR.filter((entry) => {
      const matchesCategory = activeCategory === "all" || getVeteransHelpCategories(entry).includes(activeCategory);
      return matchesCategory && matchesVeteransStateSearch(entry, searchTerm);
    }),
    [activeCategory, searchTerm],
  );
  const comparisonEntries = useMemo(
    () => [comparisonLeft, comparisonRight]
      .map((state) => VETERANS_STATE_NAVIGATOR.find((entry) => entry.state === state))
      .filter((entry): entry is (typeof VETERANS_STATE_NAVIGATOR)[number] => Boolean(entry)),
    [comparisonLeft, comparisonRight],
  );

  const chooseState = (state: string) => {
    setStateName(state);
    document.getElementById("veterans-state-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <SEO title="50-State Veterans Benefits Navigator | Ability Village Veterans Resource Hub" description="Find the official state Veterans agency and a documented local Veteran service locator for every U.S. state." url="/veterans/state-benefits" breadcrumbs={[{ name: "Veterans Resource Hub", url: "https://abilityvillage.com/veterans" }, { name: "50-State Benefits Navigator", url: "https://abilityvillage.com/veterans/state-benefits" }]} />
      <Header />
      <main className="min-h-screen pt-[88px]">
        <section className="py-12 md:py-16" style={{ background: "linear-gradient(135deg, oklch(0.2 0.1 260), oklch(0.31 0.1 245))" }}>
          <div className="container max-w-4xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-100">Veterans Resource Hub · 50-state resource</p>
            <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>50-State Veterans Benefits Navigator</h1>
            <p className="max-w-3xl text-lg leading-relaxed text-white/85">Choose a state to open two starting points: the official state Veterans agency and the closest documented local, county, parish, regional, or Tribal-service locator.</p>
          </div>
        </section>

        <div className="container max-w-4xl py-10 md:py-14">
          <section aria-labelledby="find-state-heading" className="rounded-2xl border border-blue-100 bg-blue-50 p-6 md:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-blue-800">Find a starting point</p>
                <h2 id="find-state-heading" className="mt-1 text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Search or filter the 50-state navigator</h2>
              </div>
              <p aria-live="polite" className="text-sm font-medium text-slate-700">{matchingStates.length} {matchingStates.length === 1 ? "state" : "states"} shown</p>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-[minmax(0,1fr)_220px]">
              <div>
                <label htmlFor="veterans-state-search" className="mb-2 block font-semibold text-slate-900">Search by state or help model</label>
                <div className="relative">
                  <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                  <input id="veterans-state-search" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="For example: New York, county, Tribal" className="min-h-12 w-full rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-11 text-base text-slate-900 shadow-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-800" />
                  {searchTerm ? <button type="button" onClick={() => setSearchTerm("")} aria-label="Clear state navigator search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-800"><X className="h-5 w-5" /></button> : null}
                </div>
              </div>
              <div>
                <label htmlFor="veterans-state" className="mb-2 block font-semibold text-slate-900">Choose a state</label>
                <select id="veterans-state" value={stateName} onChange={(event) => chooseState(event.target.value)} className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-800">
                  <option value="">Select a state</option>
                  {matchingStates.map((entry) => <option key={entry.state} value={entry.state}>{entry.state}</option>)}
                </select>
              </div>
            </div>

            <fieldset className="mt-5">
              <legend className="mb-2 font-semibold text-slate-900">Filter by documented local help model</legend>
              <div className="flex flex-wrap gap-2">
                <button type="button" aria-pressed={activeCategory === "all"} onClick={() => setActiveCategory("all")} className={`min-h-10 rounded-full border px-4 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-800 ${activeCategory === "all" ? "border-blue-900 bg-blue-900 text-white" : "border-blue-200 bg-white text-blue-900 hover:bg-blue-100"}`}>All help models</button>
                {VETERANS_HELP_CATEGORIES.map((category) => <button key={category} type="button" aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)} className={`min-h-10 rounded-full border px-4 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-800 ${activeCategory === category ? "border-blue-900 bg-blue-900 text-white" : "border-blue-200 bg-white text-blue-900 hover:bg-blue-100"}`}>{category}</button>)}
              </div>
            </fieldset>

            <div aria-label="Matching state results" className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {matchingStates.map((entry) => <button key={entry.state} type="button" onClick={() => chooseState(entry.state)} className="rounded-xl border border-blue-100 bg-white px-4 py-3 text-left text-slate-900 hover:border-blue-400 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-800"><span className="block font-semibold">{entry.state}</span><span className="mt-1 block text-xs leading-relaxed text-slate-600">{getVeteransHelpCategories(entry).join(" · ")}</span></button>)}
            </div>
            {matchingStates.length === 0 ? <p className="mt-5 rounded-xl border border-dashed border-slate-300 bg-white p-4 text-slate-700">No state matched that search or help model. Clear a filter or search by a state name.</p> : null}
            <p className="mt-5 text-sm leading-relaxed text-slate-700">Use the state agency to review state-level programs. Use the local link to find an office or service officer who may help you understand federal, state, local, caregiver, and family benefits together.</p>
          </section>

          {selected ? <section id="veterans-state-result" data-testid="veterans-state-navigator-result" className="mt-6 scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
            <div className="mb-5 flex items-start gap-3"><MapPin className="mt-1 h-6 w-6 shrink-0 text-blue-800" /><div><p className="text-sm font-semibold uppercase tracking-widest text-blue-800">{selected.state}</p><h2 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>State and local benefits help</h2></div></div>
            <p className="mb-6 leading-relaxed text-slate-700">{selected.localModel}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <a href={selected.benefitsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl bg-blue-900 p-5 font-semibold text-white"><span><Landmark className="mb-2 h-5 w-5" />Open {selected.state} benefits</span><ExternalLink className="h-4 w-4" /></a>
              <a href={selected.localHelpUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl border border-blue-200 bg-white p-5 font-semibold text-blue-900"><span><Users className="mb-2 h-5 w-5" />Find local help</span><ExternalLink className="h-4 w-4" /></a>
            </div>
          </section> : <section className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600"><Shield className="mx-auto mb-3 h-7 w-7 text-blue-800" />Select a state to see its documented state-benefits and local-service links.</section>}

          <section aria-labelledby="state-comparison-heading" className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-6 md:p-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="flex items-center gap-2 text-amber-900"><Scale className="h-5 w-5" /><p className="text-sm font-semibold uppercase tracking-widest">Compare states</p></div>
                <h2 id="state-comparison-heading" className="mt-2 text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Compare documented benefits-access pathways</h2>
                <p className="mt-2 max-w-3xl leading-relaxed text-slate-700">Choose up to two states to compare their official benefits-agency entry points and documented local-help models. This does not compare benefit amounts, eligibility, wait times, or service availability.</p>
              </div>
              <p className="shrink-0 text-sm font-medium text-slate-700">Source links reviewed {VETERANS_STATE_NAVIGATOR_LAST_REVIEWED}</p>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {(["left", "right"] as const).map((side, index) => {
                const value = side === "left" ? comparisonLeft : comparisonRight;
                const setValue = side === "left" ? setComparisonLeft : setComparisonRight;
                return <div key={side}><label htmlFor={`veterans-comparison-${side}`} className="mb-2 block font-semibold text-slate-900">{index === 0 ? "First state" : "Second state"}</label><select id={`veterans-comparison-${side}`} value={value} onChange={(event) => setValue(event.target.value)} className="min-h-12 w-full rounded-xl border border-amber-300 bg-white px-4 text-base text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-800"><option value="">Choose a state</option>{VETERANS_STATE_NAVIGATOR.map((entry) => <option key={entry.state} value={entry.state} disabled={entry.state === (side === "left" ? comparisonRight : comparisonLeft)}>{entry.state}</option>)}</select></div>;
              })}
            </div>

            {comparisonEntries.length > 0 ? <div data-testid="veterans-state-comparison" className="mt-6 overflow-x-auto rounded-xl border border-amber-200 bg-white">
              <table className="w-full min-w-[620px] text-left text-sm">
                <caption className="sr-only">Comparison of documented state Veterans benefits entry points and local help models</caption>
                <thead className="bg-amber-100 text-slate-900"><tr><th scope="col" className="w-48 px-4 py-3 font-bold">Documented information</th>{comparisonEntries.map((entry) => <th key={entry.state} scope="col" className="px-4 py-3 font-bold">{entry.state}</th>)}</tr></thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  <tr><th scope="row" className="bg-slate-50 px-4 py-4 font-semibold text-slate-900">Help model categories</th>{comparisonEntries.map((entry) => <td key={entry.state} className="px-4 py-4">{getVeteransHelpCategories(entry).join(" · ")}</td>)}</tr>
                  <tr><th scope="row" className="bg-slate-50 px-4 py-4 font-semibold text-slate-900">Local help model</th>{comparisonEntries.map((entry) => <td key={entry.state} className="px-4 py-4 leading-relaxed">{entry.localModel}</td>)}</tr>
                  <tr><th scope="row" className="bg-slate-50 px-4 py-4 font-semibold text-slate-900">Official state agency</th>{comparisonEntries.map((entry) => <td key={entry.state} className="px-4 py-4"><a href={entry.benefitsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-blue-900 underline underline-offset-4">Open agency <ExternalLink className="h-3.5 w-3.5" /></a></td>)}</tr>
                  <tr><th scope="row" className="bg-slate-50 px-4 py-4 font-semibold text-slate-900">Local-service finder</th>{comparisonEntries.map((entry) => <td key={entry.state} className="px-4 py-4"><a href={entry.localHelpUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-blue-900 underline underline-offset-4">Find local help <ExternalLink className="h-3.5 w-3.5" /></a></td>)}</tr>
                </tbody>
              </table>
            </div> : <p className="mt-6 rounded-xl border border-dashed border-amber-300 bg-white p-4 text-slate-700">Choose one or two states to compare their documented benefits-access starting points.</p>}
          </section>

          <section className="mt-10 grid gap-4 md:grid-cols-3">
            <a href="https://discover.va.gov/external-resources/?_per_page=100&_resource_type=state-veterans-affairs-office" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 hover:bg-slate-50"><Landmark className="mb-3 h-5 w-5 text-blue-800" /><h2 className="font-bold">VA state-agency directory</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">A national fallback for official state Veterans Affairs offices.</p></a>
            <a href="https://www.va.gov/get-help-from-accredited-representative/" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 hover:bg-slate-50"><Shield className="mb-3 h-5 w-5 text-blue-800" /><h2 className="font-bold">VA-accredited help</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">Find accredited VSOs, claims agents, and attorneys through VA.</p></a>
            <Link href="/veterans/benefits-review" className="rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 hover:bg-slate-50"><Users className="mb-3 h-5 w-5 text-blue-800" /><h2 className="font-bold">Benefits review guide</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">Prompts for federal, state, local, family, and caregiver benefits.</p></Link>
          </section>

          <p className="mt-8 text-sm leading-relaxed text-slate-600">Links in this navigator were reviewed in {VETERANS_STATE_NAVIGATOR_LAST_REVIEWED}. Addresses, office coverage, program rules, eligibility, and benefits can change. Verify details with the linked agency before acting. Ability Village does not determine eligibility or provide legal, medical, tax, or benefits advice.</p>
          <div className="mt-8"><Link href="/veterans" className="inline-flex items-center gap-2 font-semibold text-blue-900 hover:underline">Back to Veterans Resource Hub <ArrowRight className="h-4 w-4" /></Link></div>
        </div>
      </main>
      <Footer />
    </>
  );
}

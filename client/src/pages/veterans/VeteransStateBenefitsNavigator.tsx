import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SEO from "@/components/SEO";
import { VETERANS_STATE_NAVIGATOR, VETERANS_STATE_NAVIGATOR_LAST_REVIEWED } from "@/data/veteransStateNavigator";
import { Link } from "wouter";
import { ArrowRight, ExternalLink, Landmark, MapPin, Shield, Users } from "lucide-react";
import { useMemo, useState } from "react";

export default function VeteransStateBenefitsNavigator() {
  const [stateName, setStateName] = useState("");
  const selected = useMemo(() => VETERANS_STATE_NAVIGATOR.find((item) => item.state === stateName), [stateName]);

  return (
    <>
      <SEO title="50-State Veterans Benefits Navigator | Ability Village" description="Find the official state Veterans agency and a documented local Veteran service locator for every U.S. state." url="/veterans/state-benefits" breadcrumbs={[{ name: "Veterans Hub", url: "https://abilityvillage.com/veterans" }, { name: "50-State Benefits Navigator", url: "https://abilityvillage.com/veterans/state-benefits" }]} />
      <Header />
      <main className="min-h-screen pt-[88px]">
        <section className="py-12 md:py-16" style={{ background: "linear-gradient(135deg, oklch(0.2 0.1 260), oklch(0.31 0.1 245))" }}>
          <div className="container max-w-4xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-100">Veterans Hub · 50-state resource</p>
            <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>50-State Veterans Benefits Navigator</h1>
            <p className="max-w-3xl text-lg leading-relaxed text-white/85">Choose a state to open two starting points: the official state Veterans agency and the closest documented local, county, parish, regional, or Tribal-service locator.</p>
          </div>
        </section>

        <div className="container max-w-4xl py-10 md:py-14">
          <section className="rounded-2xl border border-blue-100 bg-blue-50 p-6 md:p-8">
            <label htmlFor="veterans-state" className="mb-3 block text-lg font-bold text-slate-900">Choose your state</label>
            <select id="veterans-state" value={stateName} onChange={(event) => setStateName(event.target.value)} className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-800">
              <option value="">Select a state</option>
              {VETERANS_STATE_NAVIGATOR.map((entry) => <option key={entry.state} value={entry.state}>{entry.state}</option>)}
            </select>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">Use the state agency to review state-level programs. Use the local link to find an office or service officer who may help you understand federal, state, local, caregiver, and family benefits together.</p>
          </section>

          {selected ? <section data-testid="veterans-state-navigator-result" className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
            <div className="mb-5 flex items-start gap-3"><MapPin className="mt-1 h-6 w-6 shrink-0 text-blue-800" /><div><p className="text-sm font-semibold uppercase tracking-widest text-blue-800">{selected.state}</p><h2 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>State and local benefits help</h2></div></div>
            <p className="mb-6 leading-relaxed text-slate-700">{selected.localModel}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <a href={selected.benefitsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl bg-blue-900 p-5 font-semibold text-white"><span><Landmark className="mb-2 h-5 w-5" />Open {selected.state} benefits</span><ExternalLink className="h-4 w-4" /></a>
              <a href={selected.localHelpUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl border border-blue-200 bg-white p-5 font-semibold text-blue-900"><span><Users className="mb-2 h-5 w-5" />Find local help</span><ExternalLink className="h-4 w-4" /></a>
            </div>
          </section> : <section className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600"><Shield className="mx-auto mb-3 h-7 w-7 text-blue-800" />Select a state to see its documented state-benefits and local-service links.</section>}

          <section className="mt-10 grid gap-4 md:grid-cols-3">
            <a href="https://discover.va.gov/external-resources/?_per_page=100&_resource_type=state-veterans-affairs-office" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 hover:bg-slate-50"><Landmark className="mb-3 h-5 w-5 text-blue-800" /><h2 className="font-bold">VA state-agency directory</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">A national fallback for official state Veterans Affairs offices.</p></a>
            <a href="https://www.va.gov/get-help-from-accredited-representative/" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 hover:bg-slate-50"><Shield className="mb-3 h-5 w-5 text-blue-800" /><h2 className="font-bold">VA-accredited help</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">Find accredited VSOs, claims agents, and attorneys through VA.</p></a>
            <Link href="/veterans/benefits-review" className="rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 hover:bg-slate-50"><Users className="mb-3 h-5 w-5 text-blue-800" /><h2 className="font-bold">Benefits review guide</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">Prompts for federal, state, local, family, and caregiver benefits.</p></Link>
          </section>

          <p className="mt-8 text-sm leading-relaxed text-slate-600">Links in this navigator were reviewed in {VETERANS_STATE_NAVIGATOR_LAST_REVIEWED}. Addresses, office coverage, program rules, eligibility, and benefits can change. Verify details with the linked agency before acting. Ability Village does not determine eligibility or provide legal, medical, tax, or benefits advice.</p>
          <div className="mt-8"><Link href="/veterans" className="inline-flex items-center gap-2 font-semibold text-blue-900 hover:underline">Back to Veterans Hub <ArrowRight className="h-4 w-4" /></Link></div>
        </div>
      </main>
      <Footer />
    </>
  );
}

import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { DollarSign, MapPin, Building2, PiggyBank, Gift, Globe, BookOpen, CheckCircle, ExternalLink, ChevronRight } from "lucide-react";
import SEO from "@/components/SEO";

const FUNDING_NAV: HubNavItem[] = [
  { label: "Funding Hub", href: "/funding", icon: DollarSign },
  { label: "Federal Benefits (USA)", href: "/funding/federal", icon: DollarSign },
  { label: "State-by-State (USA)", href: "/funding/states", icon: MapPin },
  { label: "Medicaid Waivers", href: "/funding/waivers", icon: Building2 },
  { label: "ABLE Accounts & Trusts", href: "/funding/able-trusts", icon: PiggyBank },
  { label: "Grants Database", href: "/funding/grants", icon: Gift },
  { label: "Canada — Provinces", href: "/funding/canada", icon: Globe },
  { label: "UK & Europe", href: "/funding/uk-europe", icon: BookOpen },
  { label: "International", href: "/funding/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.55 0.15 10)";
const HUB_BG = "oklch(0.98 0.02 10)";

export default function FundingUKEurope() {
  return (
    <>
    <SEO title="UK & European Disability Funding" description="Disability financial support in the UK, EU, and Europe — PIP, DLA, and European programs." url="/funding/uk-europe" 
        breadcrumbs={[
          { name: "Funding & Grants Resource Hub", url: "https://abilityvillage.com/funding" },
          { name: "UK & European Disability Funding", url: "https://abilityvillage.com/funding/uk-europe" },
        ]}
      />
<HubLayout hubTitle="UK & European Disability Funding" hubTagline="Personal Independence Payment, DLA, Employment Support Allowance, and European disability benefits" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={BookOpen} navItems={FUNDING_NAV} rootLabel="Funding Hub" rootHref="/funding">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇬🇧 United Kingdom — Key Benefits</h2>
        <p className="text-gray-600 mb-5">The UK has a comprehensive disability benefits system.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Personal Independence Payment (PIP)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Personal Independence Payment (PIP)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The main disability benefit for working-age adults (16–64) in England, Wales, and Scotland. Two components: daily living (up to £108.55/week) and mobility (up to £75.75/week). Assessed by a healthcare professional. gov.uk/pip</p>
            </div>
            <div key="Disability Living Allowance (DLA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability Living Allowance (DLA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">For children under 16 and some adults who claimed before PIP was introduced. Care component (up to £108.55/week) and mobility component (up to £75.75/week). gov.uk/dla</p>
            </div>
            <div key="Employment and Support Allowance (ESA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Employment and Support Allowance (ESA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">For people who cannot work due to illness or disability. Up to £138.20/week. Being replaced by Universal Credit for new claimants. gov.uk/esa</p>
            </div>
            <div key="Universal Credit" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Universal Credit</h4>
              <p className="text-xs text-gray-500 leading-relaxed">New benefit replacing several existing benefits. Includes a disability element. gov.uk/universal-credit</p>
            </div>
            <div key="Attendance Allowance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Attendance Allowance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">For people 65+ who need help with personal care due to disability or illness. Up to £108.55/week. No mobility component. gov.uk/attendance-allowance</p>
            </div>
            <div key="Carer's Allowance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Carer's Allowance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">For people who spend at least 35 hours/week caring for someone with a disability. £81.90/week. gov.uk/carers-allowance</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇬🇧 UK — Additional Support</h2>
        <p className="text-gray-600 mb-5">Additional UK disability support programs.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Disabled Facilities Grant" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disabled Facilities Grant</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Up to £30,000 for home adaptations for people with disabilities. Mandatory grant from local councils. gov.uk/disabled-facilities-grants</p>
            </div>
            <div key="Access to Work" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Access to Work</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Government grant for workplace adjustments for people with disabilities. Can fund support workers, equipment, and travel. gov.uk/access-to-work</p>
            </div>
            <div key="Blue Badge Scheme" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Blue Badge Scheme</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Parking concessions for people with disabilities. Allows parking in restricted areas. Apply through your local council. gov.uk/blue-badge-scheme-information-council</p>
            </div>
            <div key="Motability Scheme" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Motability Scheme</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Lease a car, scooter, or powered wheelchair using PIP or DLA mobility component. motability.co.uk</p>
            </div>
            <div key="Free Prescriptions" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Free Prescriptions</h4>
              <p className="text-xs text-gray-500 leading-relaxed">People receiving DLA, PIP, or other qualifying benefits are entitled to free NHS prescriptions.</p>
            </div>
            <div key="Council Tax Reduction" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Council Tax Reduction</h4>
              <p className="text-xs text-gray-500 leading-relaxed">People with disabilities may be entitled to a reduction in council tax. Contact your local council.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇪🇺 European Disability Benefits</h2>
        <p className="text-gray-600 mb-5">Key disability benefits in major European countries.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Germany — Schwerbehindertenausweis" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Germany — Schwerbehindertenausweis</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Severely disabled person's ID card for people with 50%+ disability. Provides tax benefits, public transport discounts, and employment protections. Apply at your local Versorgungsamt.</p>
            </div>
            <div key="France — AAH (Allocation aux Adultes Handicapés)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">France — AAH (Allocation aux Adultes Handicapés)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Monthly benefit for adults with disabilities in France. Up to €1,016/month (2024). Apply through your local MDPH (Maison Départementale des Personnes Handicapées).</p>
            </div>
            <div key="Netherlands — WIA (Work and Income according to Labour Capacity Act)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Netherlands — WIA (Work and Income according to Labour Capacity Act)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Benefit for people who cannot work due to disability. Amount depends on previous income and degree of incapacity.</p>
            </div>
            <div key="Sweden — Disability Allowance (Handikappersättning)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Sweden — Disability Allowance (Handikappersättning)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Monthly benefit for people with significant disability-related costs. Up to SEK 11,652/month. Apply through Försäkringskassan.</p>
            </div>
            <div key="Spain — LISMI Benefits" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Spain — LISMI Benefits</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Employment quota system requiring companies with 50+ employees to hire 2% people with disabilities. Disability pension (PNC) for those who cannot work.</p>
            </div>
            <div key="EU Disability Card" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">EU Disability Card</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Being rolled out across EU member states. Provides recognition of disability status and access to benefits across EU countries.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

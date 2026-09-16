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

export default function FundingCanada() {
  return (
    <>
    <SEO title="Canadian Disability Funding — Funding Hub" description="Disability funding and financial support in Canada — ODSP, DTC, RDSP, and provincial programs." url="/funding/canada" 
        breadcrumbs={[
          { name: "Funding & Grants Resource Hub", url: "https://abilityvillage.com/funding" },
          { name: "Canadian Disability Funding", url: "https://abilityvillage.com/funding/canada" },
        ]}
      />
<HubLayout hubTitle="Canada — Disability Funding by Province" hubTagline="All 13 provinces and territories — RDSP, provincial disability benefits, autism funding, and more" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Globe} navItems={FUNDING_NAV} rootLabel="Funding Hub" rootHref="/funding">

      <section className="mb-10 rounded-2xl border border-teal-200 bg-teal-50 p-6">
        <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Find the official pathway for your province or territory</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-700">Program rules change. Use our province-by-province guide for current official benefits and disability-service navigation links, then confirm your eligibility with the responsible public program.</p>
        <a href="/guides/canada-benefits" className="mt-4 inline-flex rounded-lg bg-teal-700 px-4 py-2 text-sm font-bold text-white">Open Canada Benefits by Province →</a>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Federal Programs (All Provinces)</h2>
        <p className="text-gray-600 mb-5">Federal disability benefits available to all Canadians.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Disability Tax Credit (DTC)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability Tax Credit (DTC)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Non-refundable federal tax credit for people with severe and prolonged impairments. Gateway to other federal programs. Apply with Form T2201 signed by a medical practitioner. canada.ca/dtc</p>
            </div>
            <div key="Registered Disability Savings Plan (RDSP)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Registered Disability Savings Plan (RDSP)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Tax-advantaged savings plan for people with disabilities who qualify for the DTC. Government contributes up to $3,500/year in Canada Disability Savings Grants (CDSG) and up to $1,000/year in Canada Disability Savings Bonds (CDSB) for low-income families.</p>
            </div>
            <div key="Canada Pension Plan Disability (CPP-D)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Canada Pension Plan Disability (CPP-D)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Monthly benefit for people who have made CPP contributions and have a severe and prolonged disability. Up to $1,606/month (2024). Apply at Service Canada.</p>
            </div>
            <div key="Employment Insurance Sickness Benefits" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Employment Insurance Sickness Benefits</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Up to 26 weeks of EI benefits for people unable to work due to illness or disability. Must have paid into EI. Apply at Service Canada.</p>
            </div>
            <div key="Canada Caregiver Credit" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Canada Caregiver Credit</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Non-refundable tax credit for people who support a spouse, common-law partner, or dependent with a physical or mental impairment.</p>
            </div>
            <div key="Disability Supports Deduction" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability Supports Deduction</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Deduction for disability supports needed to earn employment or business income or attend school. Includes attendant care, sign language interpretation, and other supports.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Provincial Programs</h2>
        <p className="text-gray-600 mb-5">Key provincial disability programs across Canada.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Ontario Disability Support Program (ODSP)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Ontario Disability Support Program (ODSP)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Monthly income support for people with disabilities in Ontario. Up to $1,228/month (2024) for a single person. Also covers health benefits. ontario.ca/odsp</p>
            </div>
            <div key="BC Disability Assistance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">BC Disability Assistance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Monthly income and health benefits for people with disabilities in BC. Up to $1,358/month (2024). gov.bc.ca/disability-assistance</p>
            </div>
            <div key="Alberta AISH (Assured Income for the Severely Handicapped)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Alberta AISH (Assured Income for the Severely Handicapped)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Monthly income support for Albertans with permanent disabilities. $1,685/month (2024). alberta.ca/aish</p>
            </div>
            <div key="Quebec Social Solidarity Program" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Quebec Social Solidarity Program</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Income support for people with severely limited capacity for employment in Quebec. revenuquebec.ca</p>
            </div>
            <div key="Manitoba Employment and Income Assistance (EIA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Manitoba Employment and Income Assistance (EIA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Income support for Manitobans with disabilities. gov.mb.ca/eia</p>
            </div>
            <div key="Saskatchewan Assured Income for Disability (SAID)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Saskatchewan Assured Income for Disability (SAID)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Monthly income support for people with significant disabilities in Saskatchewan. saskatchewan.ca/said</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Autism Funding by Province</h2>
        <p className="text-gray-600 mb-5">Provincial autism funding programs.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Ontario Autism Program (OAP)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Ontario Autism Program (OAP)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Childhood budget for children with autism: up to $140,000 for children under 6, up to $55,000 for children 6+. autism.gov.on.ca</p>
            </div>
            <div key="BC Autism Funding Program" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">BC Autism Funding Program</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Annual funding for children with autism: up to $22,000/year for children under 6, up to $6,000/year for children 6–18. gov.bc.ca/autism</p>
            </div>
            <div key="Alberta Autism Services Funding" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Alberta Autism Services Funding</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Funding for autism services for children and youth. alberta.ca/autism-services</p>
            </div>
            <div key="Quebec CRDI Services" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Quebec CRDI Services</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Intellectual disability and autism spectrum disorder services through regional CRDIs. crdi.ca</p>
            </div>
            <div key="Other Provinces" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Other Provinces</h4>
              <p className="text-xs text-gray-500 leading-relaxed">All provinces have some form of autism support. Contact your provincial disability services office for current programs and funding amounts.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

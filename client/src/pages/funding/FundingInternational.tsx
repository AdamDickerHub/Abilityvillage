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

export default function FundingInternational() {
  return (
    <>
    <SEO title="International Disability Funding" description="Disability financial support in UK, Australia, and globally." url="/funding/international" 
        breadcrumbs={[
          { name: "Funding & Grants Resource Hub", url: "https://abilityvillage.com/funding" },
          { name: "International Disability Funding", url: "https://abilityvillage.com/funding/international" },
        ]}
      />
<HubLayout hubTitle="International Disability Funding" hubTagline="Disability benefits and funding programs in Australia, New Zealand, Japan, and other countries worldwide" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Globe} navItems={FUNDING_NAV} rootLabel="Funding Hub" rootHref="/funding">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇦🇺 Australia</h2>
        <p className="text-gray-600 mb-5">Australia's comprehensive disability support system.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="NDIS — National Disability Insurance Scheme" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">NDIS — National Disability Insurance Scheme</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Australia's landmark disability support system. Provides individualized funding for supports and services for Australians with significant disabilities. Average plan: ~$55,000/year. ndis.gov.au</p>
            </div>
            <div key="NDIS Eligibility" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">NDIS Eligibility</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Must be under 65, an Australian citizen or permanent resident, and have a permanent and significant disability. Apply through the NDIS.</p>
            </div>
            <div key="NDIS Plan Categories" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">NDIS Plan Categories</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Core Supports (daily activities), Capital Supports (equipment and home modifications), Capacity Building Supports (skills and independence). Plans are reviewed annually.</p>
            </div>
            <div key="Disability Support Pension (DSP)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability Support Pension (DSP)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Income support for Australians with permanent disability who cannot work. Up to $1,116/fortnight (2024) for a single person. Apply through Centrelink.</p>
            </div>
            <div key="Carer Payment and Carer Allowance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Carer Payment and Carer Allowance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Income support and supplement for people who provide constant care to someone with a disability. Apply through Centrelink.</p>
            </div>
            <div key="State Disability Services" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">State Disability Services</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Each state and territory has disability services for people not yet on the NDIS or not eligible. Contact your state's disability services department.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇳🇿 New Zealand & 🇯🇵 Japan</h2>
        <p className="text-gray-600 mb-5">Disability funding in New Zealand and Japan.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="NZ Supported Living Payment" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">NZ Supported Living Payment</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Income support for New Zealanders with a health condition or disability that limits their ability to work. Up to NZD $422/week. Apply through Work and Income.</p>
            </div>
            <div key="NZ Disability Allowance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">NZ Disability Allowance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Weekly payment for ongoing disability-related costs. Up to NZD $76.28/week. Apply through Work and Income.</p>
            </div>
            <div key="NZ Carer Support" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">NZ Carer Support</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Respite care funding for family caregivers. Funded by the Ministry of Health. Apply through your local DHB.</p>
            </div>
            <div key="Japan Disability Welfare Services" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Japan Disability Welfare Services</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Comprehensive system of disability welfare services funded by national and local governments. Includes personal care, day services, supported employment, and residential services.</p>
            </div>
            <div key="Japan Disability Basic Pension" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Japan Disability Basic Pension</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Monthly pension for people with disabilities. Grade 1 (most severe): ¥99,712/month. Grade 2: ¥79,473/month (2024). Apply through your local municipal office.</p>
            </div>
            <div key="Japan Special Child Rearing Allowance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Japan Special Child Rearing Allowance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Monthly allowance for parents of children with disabilities. Grade 1: ¥55,350/month. Grade 2: ¥36,860/month (2024).</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🌍 Global Resources</h2>
        <p className="text-gray-600 mb-5">International organizations and resources for disability funding.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="UN CRPD" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">UN CRPD</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The UN Convention on the Rights of Persons with Disabilities requires states to provide adequate standard of living and social protection for people with disabilities. Use it to advocate for better benefits in your country.</p>
            </div>
            <div key="Disability Rights Fund" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability Rights Fund</h4>
              <p className="text-xs text-gray-500 leading-relaxed">disabilityrightsfund.org — Funds disability rights organizations in developing countries.</p>
            </div>
            <div key="International Disability Alliance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">International Disability Alliance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">internationaldisabilityalliance.org — Global network of disability organizations.</p>
            </div>
            <div key="World Bank Disability Inclusion" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">World Bank Disability Inclusion</h4>
              <p className="text-xs text-gray-500 leading-relaxed">worldbank.org/disability — Research and resources on disability inclusion in development.</p>
            </div>
            <div key="WHO Disability and Health" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">WHO Disability and Health</h4>
              <p className="text-xs text-gray-500 leading-relaxed">who.int/disabilities — Global data and resources on disability.</p>
            </div>
            <div key="Global Disability Innovation Hub" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Global Disability Innovation Hub</h4>
              <p className="text-xs text-gray-500 leading-relaxed">disabilityinnovation.com — Research and innovation for disability inclusion globally.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

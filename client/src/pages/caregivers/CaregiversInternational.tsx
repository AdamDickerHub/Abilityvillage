import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, Briefcase, Brain, Scale, DollarSign, BookOpen, Globe, Coffee, ExternalLink, CheckCircle, ChevronRight, AlertTriangle, Phone, Users } from "lucide-react";
import SEO from "@/components/SEO";

const CAREGIVERS_NAV: HubNavItem[] = [
  { label: "Caregivers Resource Hub", href: "/caregivers", icon: Home },
  { label: "Family Caregiver Guide", href: "/caregivers/family", icon: Heart },
  { label: "Professional Caregivers", href: "/caregivers/professional", icon: Briefcase },
  { label: "Burnout & Self-Care", href: "/caregivers/burnout", icon: Brain },
  { label: "Respite Care", href: "/caregivers/respite", icon: Coffee },
  { label: "Legal & Financial", href: "/caregivers/legal-financial", icon: Scale },
  { label: "Paid Caregiver Programs", href: "/caregivers/paid-programs", icon: DollarSign },
  { label: "End of Life Planning", href: "/caregivers/end-of-life", icon: BookOpen },
  { label: "International Resources", href: "/caregivers/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.48 0.12 192)";
const HUB_BG = "oklch(0.97 0.02 192)";

export default function CaregiversInternational() {
  return (
    <>
    <SEO title="International Caregiver Resources" description="Caregiver support resources in Canada, UK, Australia, and globally." url="/caregivers/international" 
        breadcrumbs={[
          { name: "Caregivers Resource Hub", url: "https://abilityvillage.com/caregivers" },
          { name: "International Caregiver Resources", url: "https://abilityvillage.com/caregivers/international" },
        ]}
      />
<HubLayout hubTitle="International Caregiver Resources" hubTagline="Caregiver support systems in Canada, UK, Australia, and around the world" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Globe} navItems={CAREGIVERS_NAV} rootLabel="Caregivers Resource Hub" rootHref="/caregivers">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇨🇦 Canada</h2>
        <p className="text-gray-600 mb-5">Resources for Canadian caregivers.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Caregiver Recognition Act" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Caregiver Recognition Act</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Several provinces have enacted Caregiver Recognition Acts that acknowledge the vital role of family caregivers and commit governments to supporting them.</p>
            </div>
            <div key="Employment Insurance (EI) Caregiving Benefits" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Employment Insurance (EI) Caregiving Benefits</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Canada's EI program provides up to 35 weeks of benefits for people who leave work to provide care for a critically ill or injured family member. Apply through Service Canada.</p>
            </div>
            <div key="Family Caregiver Tax Credit" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Family Caregiver Tax Credit</h4>
              <p className="text-xs text-gray-500 leading-relaxed">A non-refundable tax credit for Canadians who support a dependent with a physical or mental impairment. Apply through the CRA.</p>
            </div>
            <div key="Provincial Caregiver Support Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Provincial Caregiver Support Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Each province has its own caregiver support programs. Contact your provincial government's health and social services department for local programs.</p>
            </div>
            <div key="Caregiver Exchange Network" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Caregiver Exchange Network</h4>
              <p className="text-xs text-gray-500 leading-relaxed">caregiverexchange.ca — Canadian resource for family caregivers providing information, tools, and peer support.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇬🇧 United Kingdom</h2>
        <p className="text-gray-600 mb-5">Resources for UK caregivers.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Carer's Allowance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Carer's Allowance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Weekly benefit of £81.90 (2024) for people who care for someone with a disability for at least 35 hours per week. Apply through the DWP.</p>
            </div>
            <div key="Carer's Assessment" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Carer's Assessment</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Local authorities must offer carers a Carer's Assessment to identify their needs and what support they need. This can lead to funded support services.</p>
            </div>
            <div key="Carers UK" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Carers UK</h4>
              <p className="text-xs text-gray-500 leading-relaxed">carersuk.org — The leading charity for carers in the UK. Provides information, advice, and campaigning for carer rights.</p>
            </div>
            <div key="NHS Carer Support" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">NHS Carer Support</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The NHS has a responsibility to identify and support carers. Ask your GP to be recorded as a carer — this can unlock additional support.</p>
            </div>
            <div key="Carer's Credit" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Carer's Credit</h4>
              <p className="text-xs text-gray-500 leading-relaxed">National Insurance credit for carers who aren't working or earning enough to pay NI contributions. Protects your State Pension entitlement.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇦🇺 Australia</h2>
        <p className="text-gray-600 mb-5">Resources for Australian caregivers.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Carer Payment" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Carer Payment</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Income support payment for people who provide constant care to someone with a disability or medical condition. Apply through Centrelink.</p>
            </div>
            <div key="Carer Allowance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Carer Allowance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Supplementary payment for people who provide daily care and attention to someone with a disability or medical condition. Apply through Centrelink.</p>
            </div>
            <div key="Carer Gateway" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Carer Gateway</h4>
              <p className="text-xs text-gray-500 leading-relaxed">carergateway.gov.au — Australia's national service for carers. Provides practical information, resources, and connections to local support services.</p>
            </div>
            <div key="NDIS Carer Support" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">NDIS Carer Support</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The NDIS includes supports for carers, including respite care (Short Term Accommodation), carer training, and peer support programs.</p>
            </div>
            <div key="Carers Australia" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Carers Australia</h4>
              <p className="text-xs text-gray-500 leading-relaxed">carersaustralia.com.au — National peak body representing carers. Provides advocacy, information, and connections to state/territory carer organizations.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

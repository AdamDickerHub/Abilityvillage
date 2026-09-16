import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Smile, Search, Heart, BookOpen, DollarSign, Globe, CheckCircle, ExternalLink, ChevronRight } from "lucide-react";
import SEO from "@/components/SEO";

const DENTISTRY_NAV: HubNavItem[] = [
  { label: "Dentistry Resource Hub", href: "/dentistry", icon: Smile },
  { label: "Find a Sensory-Friendly Dentist", href: "/dentistry/sensory-friendly", icon: Search },
  { label: "Sedation Dentistry", href: "/dentistry/sedation", icon: Heart },
  { label: "Oral Health by Condition", href: "/dentistry/oral-health", icon: BookOpen },
  { label: "Insurance & Funding", href: "/dentistry/insurance", icon: DollarSign },
  { label: "International Dental Care", href: "/dentistry/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.60 0.15 200)";
const HUB_BG = "oklch(0.97 0.02 200)";

export default function DentryInternational() {
  return (
    <>
    <SEO title="International Dental Care — Dentistry Resource Hub" description="Dental care rights and resources for people with disabilities in Canada, UK, Australia, and globally." url="/dentistry/international" 
        breadcrumbs={[
          { name: "Dentistry Resource Hub", url: "https://abilityvillage.com/dentistry" },
          { name: "International Dental Care", url: "https://abilityvillage.com/dentistry/international" },
        ]}
      />
<HubLayout hubTitle="International Dental Care for People with Disabilities" hubTagline="Dental care rights and resources for people with disabilities in Canada, UK, Australia, and globally" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Globe} navItems={DENTISTRY_NAV} rootLabel="Dentistry Resource Hub" rootHref="/dentistry">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇨🇦 Canada</h2>
        <p className="text-gray-600 mb-5">Dental care for people with disabilities in Canada.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Provincial Dental Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Provincial Dental Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Each province has its own dental programs. Most provinces provide some dental coverage for children and low-income adults. Coverage for people with disabilities varies.</p>
            </div>
            <div key="Canadian Dental Care Plan (CDCP)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Canadian Dental Care Plan (CDCP)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">New federal program launched in 2024 providing dental coverage for Canadians without dental insurance with family income under $90,000. canada.ca/cdcp</p>
            </div>
            <div key="Medicaid (Provincial)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicaid (Provincial)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Provincial health insurance covers dental care in some circumstances (e.g., dental surgery in hospital). Routine dental care is generally not covered.</p>
            </div>
            <div key="Special Needs Dentistry (Canada)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Special Needs Dentistry (Canada)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many dental schools and some community health centers in Canada have special needs dentistry programs. Contact your provincial dental association for referrals.</p>
            </div>
            <div key="Disability Tax Credit (DTC)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability Tax Credit (DTC)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Dental expenses for people with disabilities may be eligible for the Medical Expense Tax Credit. Keep all receipts.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇬🇧 United Kingdom</h2>
        <p className="text-gray-600 mb-5">NHS dental care for people with disabilities in the UK.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="NHS Dental Care" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">NHS Dental Care</h4>
              <p className="text-xs text-gray-500 leading-relaxed">NHS dental care is available to everyone in the UK. Charges apply for most adults (Band 1: £26.80, Band 2: £73.50, Band 3: £319.10 in 2024). Some people are exempt from charges.</p>
            </div>
            <div key="NHS Charge Exemptions" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">NHS Charge Exemptions</h4>
              <p className="text-xs text-gray-500 leading-relaxed">People receiving certain benefits (Universal Credit, Income Support, etc.) are exempt from NHS dental charges. Children and pregnant women are also exempt.</p>
            </div>
            <div key="Community Dental Services (CDS)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Community Dental Services (CDS)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">NHS services for people who cannot access mainstream dental care due to disability, anxiety, or complex medical conditions. Referral from your GP or dentist.</p>
            </div>
            <div key="Domiciliary Dental Services" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Domiciliary Dental Services</h4>
              <p className="text-xs text-gray-500 leading-relaxed">NHS dental care provided at home for people who cannot travel to a dental practice. Contact your local NHS dental service.</p>
            </div>
            <div key="Finding an NHS Dentist" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Finding an NHS Dentist</h4>
              <p className="text-xs text-gray-500 leading-relaxed">nhs.uk/find-a-dentist — Find NHS dentists accepting new patients in your area.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇦🇺 Australia & 🌍 Global</h2>
        <p className="text-gray-600 mb-5">Dental care in Australia and globally.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Medicare and Dental (Australia)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicare and Dental (Australia)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Medicare generally does not cover routine dental care. The Child Dental Benefits Schedule (CDBS) provides up to $1,095 over 2 years for eligible children ages 2-17.</p>
            </div>
            <div key="NDIS and Dental (Australia)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">NDIS and Dental (Australia)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The NDIS does not fund routine dental care. However, NDIS may fund dental-related supports (e.g., oral hygiene assistance, desensitization therapy) as part of a participant's plan.</p>
            </div>
            <div key="Public Dental Services (Australia)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Public Dental Services (Australia)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Each state and territory has public dental services for eligible people (low income, pensioners, children). Waitlists can be long. Contact your state health department.</p>
            </div>
            <div key="Special Needs Dentistry (Australia)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Special Needs Dentistry (Australia)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The Australian Society of Special Care in Dentistry (ASOCD) has a directory of special care dentists. asocd.com.au</p>
            </div>
            <div key="WHO Oral Health" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">WHO Oral Health</h4>
              <p className="text-xs text-gray-500 leading-relaxed">who.int/oral_health — Global oral health data and resources. The WHO advocates for universal access to oral health care.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

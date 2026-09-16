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

export default function DentryInsurance() {
  return (
    <>
    <SEO title="Dental Insurance & Funding — Dentistry Resource Hub" description="How to pay for dental care — Medicaid, insurance, grants, and low-cost options for people with disabilities." url="/dentistry/insurance" 
        breadcrumbs={[
          { name: "Dentistry Resource Hub", url: "https://abilityvillage.com/dentistry" },
          { name: "Dental Insurance & Funding", url: "https://abilityvillage.com/dentistry/insurance" },
        ]}
      />
<HubLayout hubTitle="Dental Insurance & Funding" hubTagline="How to pay for dental care — Medicaid, insurance, grants, and low-cost options for people with disabilities" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={DollarSign} navItems={DENTISTRY_NAV} rootLabel="Dentistry Resource Hub" rootHref="/dentistry">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Medicaid Dental Coverage</h2>
        <p className="text-gray-600 mb-5">Medicaid dental benefits for people with disabilities.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Children's Dental Coverage (EPSDT)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Children's Dental Coverage (EPSDT)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Medicaid must cover dental care for children under 21 through the Early and Periodic Screening, Diagnostic, and Treatment (EPSDT) benefit. This includes preventive care, restorative care, and dental sedation.</p>
            </div>
            <div key="Adult Dental Coverage" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Adult Dental Coverage</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Adult dental coverage varies significantly by state. Some states provide comprehensive coverage; others provide emergency-only coverage. Check your state's Medicaid dental benefits.</p>
            </div>
            <div key="Dental Sedation Coverage" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Dental Sedation Coverage</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Medicaid covers dental sedation for children in most states. Adult coverage for sedation varies. Prior authorization is typically required with documentation of medical necessity.</p>
            </div>
            <div key="Managed Care Plans" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Managed Care Plans</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many Medicaid beneficiaries are enrolled in managed care plans with their own dental networks. Check your plan's dental benefits and provider directory.</p>
            </div>
            <div key="Medicaid Waiver Dental Benefits" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicaid Waiver Dental Benefits</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Some Medicaid HCBS waivers include dental benefits. Check with your state's DD agency or Medicaid office.</p>
            </div>
            <div key="How to Find a Medicaid Dentist" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">How to Find a Medicaid Dentist</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Contact your state Medicaid office for a list of participating dental providers. Many areas have limited Medicaid dental providers — call ahead to confirm they are accepting new patients.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Private Insurance and Other Options</h2>
        <p className="text-gray-600 mb-5">Additional funding sources for dental care.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Private Dental Insurance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Private Dental Insurance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Coverage varies widely. Most plans cover preventive care (100%), basic restorative care (80%), and major restorative care (50%). Annual maximums are typically $1,000-$2,000.</p>
            </div>
            <div key="Dental Discount Plans" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Dental Discount Plans</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Not insurance — a membership program providing discounts at participating dentists. No waiting periods, no annual maximums. Useful for people without dental insurance.</p>
            </div>
            <div key="Community Health Centers (FQHCs)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Community Health Centers (FQHCs)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Federally Qualified Health Centers provide dental care on a sliding-fee scale based on income. Find one at findahealthcenter.hrsa.gov.</p>
            </div>
            <div key="Dental Schools" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Dental Schools</h4>
              <p className="text-xs text-gray-500 leading-relaxed">University dental schools provide care at significantly reduced cost. Treatment is supervised by experienced faculty. Find dental schools at ada.org/en/education-careers/dental-schools.</p>
            </div>
            <div key="Special Olympics Special Smiles" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Special Olympics Special Smiles</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free dental screenings and oral health education at Special Olympics events. specialolympics.org/specialsmiles</p>
            </div>
            <div key="Donated Dental Services (DDS)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Donated Dental Services (DDS)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free comprehensive dental care for people with disabilities and elderly people who cannot afford dental care. Find a participating dentist at ddsprograms.com.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Dental Grants and Programs</h2>
        <p className="text-gray-600 mb-5">Grants and charitable programs for dental care.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Oral Health America" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Oral Health America</h4>
              <p className="text-xs text-gray-500 leading-relaxed">oralhealthamerica.org — Advocacy and programs for oral health equity.</p>
            </div>
            <div key="Give Kids a Smile" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Give Kids a Smile</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free dental care for underserved children. Sponsored by the American Dental Association. ada.org/givekidsasmile</p>
            </div>
            <div key="Smiles Change Lives" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Smiles Change Lives</h4>
              <p className="text-xs text-gray-500 leading-relaxed">smileschangelives.org — Orthodontic treatment for children from low-income families.</p>
            </div>
            <div key="State Children's Health Insurance Program (CHIP)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">State Children's Health Insurance Program (CHIP)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">CHIP covers dental care for children in families that earn too much for Medicaid but can't afford private insurance. Dental benefits vary by state.</p>
            </div>
            <div key="Veterans Dental Benefits" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Veterans Dental Benefits</h4>
              <p className="text-xs text-gray-500 leading-relaxed">VA dental benefits for eligible veterans. Coverage varies based on service-connected disability rating. va.gov/dental</p>
            </div>
            <div key="Indian Health Service (IHS)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Indian Health Service (IHS)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Dental care for eligible American Indian and Alaska Native people. ihs.gov/dental</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

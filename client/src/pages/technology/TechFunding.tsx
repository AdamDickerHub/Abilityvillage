import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, MessageSquare, Ear, Eye, Accessibility, Smartphone, DollarSign, GraduationCap, CheckCircle, ExternalLink, ChevronRight, Home as HomeIcon } from "lucide-react";
import SEO from "@/components/SEO";

const TECH_NAV: HubNavItem[] = [
  { label: "Assistive Technology Resource Hub", href: "/technology", icon: Home },
  { label: "AAC Devices", href: "/technology/aac", icon: MessageSquare },
  { label: "Hearing Aids & Cochlear", href: "/technology/hearing", icon: Ear },
  { label: "Vision Aids", href: "/technology/vision", icon: Eye },
  { label: "Mobility Technology", href: "/technology/mobility", icon: Accessibility },
  { label: "Smart Home & Independence", href: "/technology/smart-home", icon: HomeIcon },
  { label: "Apps & Software", href: "/technology/apps", icon: Smartphone },
  { label: "Funding AT", href: "/technology/funding", icon: DollarSign },
  { label: "AT in Schools", href: "/technology/schools", icon: GraduationCap },
];
const COLOR = "oklch(0.48 0.12 192)";
const BG = "oklch(0.97 0.02 192)";

export default function TechFunding() {
  return (
    <>
    <SEO title="AT Funding — Assistive Technology Resource Hub" description="How to fund assistive technology — Medicaid, vocational rehab, grants, and insurance." url="/technology/funding" 
        breadcrumbs={[
          { name: "Assistive Technology Resource Hub", url: "https://abilityvillage.com/technology" },
          { name: "AT Funding", url: "https://abilityvillage.com/technology/funding" },
        ]}
      />
<HubLayout hubTitle="Funding Assistive Technology" hubTagline="How to pay for AT devices and services — Medicaid, insurance, vocational rehabilitation, and grants" hubColor={COLOR} hubBg={BG} hubIcon={DollarSign} navItems={TECH_NAV} rootLabel="Assistive Technology Resource Hub" rootHref="/technology">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Medicaid and Insurance Funding</h2>
        <p className="text-gray-600 mb-5">Government programs that fund assistive technology.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Medicaid HCBS Waivers" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicaid HCBS Waivers</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many states' Medicaid waivers cover AT as a service. Contact your state's Medicaid office or DD agency. Documentation of medical necessity from a qualified professional is required.</p>
            </div>
            <div key="Medicaid State Plan" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicaid State Plan</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Some AT is covered under the Medicaid state plan as durable medical equipment (DME). Coverage varies by state and device type.</p>
            </div>
            <div key="Medicare Part B" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicare Part B</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Covers durable medical equipment including power wheelchairs, communication devices, and hearing devices. Requires a physician's order and documentation of medical necessity.</p>
            </div>
            <div key="Private Insurance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Private Insurance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Coverage varies widely. Many plans cover DME with prior authorization. Always get a letter of medical necessity from your doctor or therapist. Appeal denials.</p>
            </div>
            <div key="Children's Health Insurance Program (CHIP)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Children's Health Insurance Program (CHIP)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Covers AT for children in families that earn too much for Medicaid but can't afford private insurance.</p>
            </div>
            <div key="School Districts (IDEA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">School Districts (IDEA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">School districts must provide AT as part of a student's IEP if needed for the student to benefit from special education. The AT belongs to the school district.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Vocational Rehabilitation and Other Programs</h2>
        <p className="text-gray-600 mb-5">Additional funding sources for AT.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Vocational Rehabilitation (VR)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Vocational Rehabilitation (VR)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">State VR programs can fund AT needed for employment or education. Contact your state's VR agency and request an AT evaluation.</p>
            </div>
            <div key="State AT Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">State AT Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Every state has an AT program funded by the Assistive Technology Act. Services include AT demonstrations, device loans, and funding assistance. Find yours at ataporg.org.</p>
            </div>
            <div key="AT Lending Libraries" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">AT Lending Libraries</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many state AT programs have lending libraries where you can borrow devices for free before purchasing. Great for trying before buying.</p>
            </div>
            <div key="Device Reuse Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Device Reuse Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many state AT programs have device reuse programs where refurbished AT is available at low or no cost.</p>
            </div>
            <div key="Veterans Affairs (VA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Veterans Affairs (VA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The VA provides AT to eligible veterans through the Prosthetics and Sensory Aids Service. va.gov/health-care/about-va-health-benefits/prosthetics</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Grants and Nonprofit Funding</h2>
        <p className="text-gray-600 mb-5">Grants and charitable programs for AT.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="United Cerebral Palsy (UCP)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">United Cerebral Palsy (UCP)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">ucp.org — Many local UCP affiliates provide AT grants and equipment loans.</p>
            </div>
            <div key="Easter Seals" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Easter Seals</h4>
              <p className="text-xs text-gray-500 leading-relaxed">easterseals.com — AT equipment and funding assistance programs.</p>
            </div>
            <div key="Muscular Dystrophy Association (MDA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Muscular Dystrophy Association (MDA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">mda.org — Equipment assistance program for people with neuromuscular diseases.</p>
            </div>
            <div key="Communication First" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Communication First</h4>
              <p className="text-xs text-gray-500 leading-relaxed">communicationfirst.org — Advocacy and some funding assistance for AAC users.</p>
            </div>
            <div key="Challenged Athletes Foundation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Challenged Athletes Foundation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">challengedathletes.org — Grants for adaptive sports equipment.</p>
            </div>
            <div key="Disability:IN" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability:IN</h4>
              <p className="text-xs text-gray-500 leading-relaxed">disabilityin.org — Corporate disability inclusion resources including AT funding information.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

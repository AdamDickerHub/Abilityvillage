import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Building2, Users, Heart, Medal, Wrench, Globe, CheckCircle, ExternalLink, DollarSign, Phone } from "lucide-react";
import SEO from "@/components/SEO";

const HOUSING_NAV: HubNavItem[] = [
  { label: "Housing Resource Hub", href: "/housing", icon: Home },
  { label: "Section 8 & HUD", href: "/housing/section-8", icon: Building2 },
  { label: "Supported Living", href: "/housing/supported-living", icon: Home },
  { label: "Group Homes", href: "/housing/group-homes", icon: Users },
  { label: "Aging Out of Foster Care", href: "/housing/aging-out", icon: Heart },
  { label: "Veterans Housing", href: "/housing/veterans", icon: Medal },
  { label: "Senior Housing", href: "/housing/senior", icon: Heart },
  { label: "Home Modifications", href: "/housing/modifications", icon: Wrench },
  { label: "International Housing", href: "/housing/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.48 0.15 145)";
const HUB_BG = "oklch(0.97 0.02 145)";

export default function HousingSupportedLiving() {
  return (
    <>
    <SEO title="Supported Living — Housing Resource Hub" description="Supported living arrangements for people with disabilities — independent living with support services." url="/housing/supported-living" 
        breadcrumbs={[
          { name: "Housing Resource Hub", url: "https://abilityvillage.com/housing" },
          { name: "Supported Living", url: "https://abilityvillage.com/housing/supported-living" },
        ]}
      />
<HubLayout hubTitle="Supported Living for People with Disabilities" hubTagline="Living in your own home with individualized support — what it is, how to access it, and how it differs from group homes" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Home} navItems={HOUSING_NAV} rootLabel="Housing Resource Hub" rootHref="/housing">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>What is Supported Living?</h2>
        <p className="text-gray-600 mb-5">Supported living is a philosophy and service model that supports people with disabilities to live in their own homes.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="The Core Principle" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">The Core Principle</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Supported living is based on the belief that everyone, regardless of disability, can live in their own home with the right supports. The person owns or rents their home and receives individualized support services.</p>
            </div>
            <div key="How It Differs from Group Homes" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">How It Differs from Group Homes</h4>
              <p className="text-xs text-gray-500 leading-relaxed">In supported living, the person lives in their own home (not a provider-owned facility), chooses their roommates (if any), and receives individualized supports tailored to their needs and goals.</p>
            </div>
            <div key="Types of Supported Living" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Types of Supported Living</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Supported living can look many ways: living alone with daily support visits, living with a roommate of your choice, living with a host family, or living in an apartment building with other people who receive support.</p>
            </div>
            <div key="Supported Living vs. Supported Employment" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Supported Living vs. Supported Employment</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Supported living provides support for daily living. Supported employment provides support for working. Many people receive both.</p>
            </div>
            <div key="Person-Centered Planning" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Person-Centered Planning</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Supported living is based on person-centered planning — the person with a disability drives decisions about where they live, who supports them, and how they spend their time.</p>
            </div>
            <div key="Olmstead and Supported Living" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Olmstead and Supported Living</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The Supreme Court's Olmstead decision (1999) requires states to provide community-based services including supported living to people with disabilities who want them.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Funding Supported Living</h2>
        <p className="text-gray-600 mb-5">How to pay for supported living services.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Medicaid HCBS Waivers" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicaid HCBS Waivers</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The primary funding source for supported living. Most states have waivers that fund personal care, supported living, and other home and community-based services. Contact your state's DD agency.</p>
            </div>
            <div key="ICF/IID vs. HCBS" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ICF/IID vs. HCBS</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Intermediate Care Facilities for Individuals with Intellectual Disabilities (ICF/IID) are institutional settings. HCBS waivers fund community-based alternatives. The Olmstead decision requires states to offer HCBS alternatives.</p>
            </div>
            <div key="Self-Direction" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Self-Direction</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many states allow people to self-direct their Medicaid waiver services — choosing their own support workers, setting their own schedules, and managing their own budget.</p>
            </div>
            <div key="Supplemental Security Income (SSI)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Supplemental Security Income (SSI)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">SSI provides income that can be used for rent and living expenses. Most people in supported living receive SSI.</p>
            </div>
            <div key="Section 8 Housing Vouchers" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Section 8 Housing Vouchers</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Section 8 vouchers can be used in supported living arrangements. The person rents their own unit and receives support services separately.</p>
            </div>
            <div key="State DD Agency Funding" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">State DD Agency Funding</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Some states have state-funded supported living programs separate from Medicaid. Contact your state's developmental disability agency.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Finding Supported Living</h2>
        <p className="text-gray-600 mb-5">How to access supported living services.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Contact Your State's DD Agency" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Contact Your State's DD Agency</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The state developmental disability agency administers Medicaid waivers and can connect you with supported living providers. Find your state's agency at nasddds.org.</p>
            </div>
            <div key="Apply for the Medicaid Waiver" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Apply for the Medicaid Waiver</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Apply for your state's HCBS waiver as soon as possible. Waitlists can be years long. You can decline services when offered if you don't need them yet.</p>
            </div>
            <div key="Find a Supported Living Provider" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Find a Supported Living Provider</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Your state's DD agency can provide a list of supported living providers. Interview multiple providers and choose one that aligns with your values and goals.</p>
            </div>
            <div key="Independent Living Centers" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Independent Living Centers</h4>
              <p className="text-xs text-gray-500 leading-relaxed">ILCs can help you navigate the supported living system and advocate for your rights. Find your local ILC at ilru.org.</p>
            </div>
            <div key="Self-Advocacy Organizations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Self-Advocacy Organizations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Organizations like ASAN, ADAPT, and The Arc can connect you with peers who have experience with supported living.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

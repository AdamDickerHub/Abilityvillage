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

export default function FundingWaivers() {
  return (
    <>
    <SEO title="Medicaid Waivers — Funding Hub" description="Guide to Medicaid HCBS waivers — eligibility, services covered, waitlists, and how to apply." url="/funding/waivers" 
        breadcrumbs={[
          { name: "Funding & Grants Resource Hub", url: "https://abilityvillage.com/funding" },
          { name: "Medicaid Waivers", url: "https://abilityvillage.com/funding/waivers" },
        ]}
      />
<HubLayout hubTitle="Medicaid HCBS Waivers" hubTagline="Home and Community-Based Services waivers — what they fund, how to apply, and how to navigate waitlists" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Building2} navItems={FUNDING_NAV} rootLabel="Funding Hub" rootHref="/funding">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>What Are Medicaid HCBS Waivers?</h2>
        <p className="text-gray-600 mb-5">HCBS waivers fund community-based services that allow people with disabilities to live at home instead of in institutions.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="What HCBS Waivers Fund" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">What HCBS Waivers Fund</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Personal care, respite care, supported living, day programs, supported employment, assistive technology, home modifications, transportation, behavioral supports, and more. Services vary by state and waiver.</p>
            </div>
            <div key="Why 'Waiver'?" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Why 'Waiver'?</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Federal Medicaid law normally requires services to be provided in institutions. States must get a 'waiver' from CMS to provide the same services in the community. Hence the name.</p>
            </div>
            <div key="Types of Waivers" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Types of Waivers</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Most states have multiple waivers targeting different populations: DD/ID waiver (intellectual/developmental disabilities), TBI waiver, elderly waiver, children's waiver, mental health waiver, and more.</p>
            </div>
            <div key="1915(c) Waivers" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">1915(c) Waivers</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The most common type. States design their own waivers within federal guidelines. Services, eligibility, and funding levels vary significantly by state.</p>
            </div>
            <div key="1915(k) Community First Choice" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">1915(k) Community First Choice</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Optional Medicaid state plan benefit (not a waiver) providing personal care and related services. Simpler to access than waivers — no waitlist required.</p>
            </div>
            <div key="Money Follows the Person (MFP)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Money Follows the Person (MFP)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Federal program helping people transition from institutions to the community. Provides enhanced Medicaid funding for transition services.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Applying for a Medicaid Waiver</h2>
        <p className="text-gray-600 mb-5">How to access HCBS waiver services.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Step 1: Contact Your State's DD Agency" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Step 1: Contact Your State's DD Agency</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The state developmental disability agency administers DD/ID waivers. Find your state's agency at nasddds.org. For other waivers, contact your state Medicaid agency.</p>
            </div>
            <div key="Step 2: Complete an Eligibility Determination" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Step 2: Complete an Eligibility Determination</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You must meet both financial eligibility (income and assets) and functional eligibility (level of care). The eligibility determination process varies by state.</p>
            </div>
            <div key="Step 3: Apply for the Waitlist" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Step 3: Apply for the Waitlist</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Most states have waitlists for HCBS waivers. Apply as early as possible — waitlists can be 5–10+ years. You can decline services when offered if you don't need them yet.</p>
            </div>
            <div key="Step 4: Develop a Person-Centered Plan" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Step 4: Develop a Person-Centered Plan</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Once you reach the top of the waitlist, you work with a case manager to develop a person-centered plan identifying your support needs and goals.</p>
            </div>
            <div key="Step 5: Choose Your Providers" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Step 5: Choose Your Providers</h4>
              <p className="text-xs text-gray-500 leading-relaxed">In most states, you can choose your own service providers. In self-direction programs, you can hire your own workers.</p>
            </div>
            <div key="Step 6: Begin Services" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Step 6: Begin Services</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Services begin according to your plan. Your case manager monitors your plan and helps you make changes as needed.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Navigating Waitlists</h2>
        <p className="text-gray-600 mb-5">Strategies for managing long waits for HCBS services.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Apply Now, Even If You Don't Need Services" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Apply Now, Even If You Don't Need Services</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Waitlists are based on application date. Apply now and decline services when offered if you don't need them. You can accept when you do need them.</p>
            </div>
            <div key="Check Your State's Waitlist Status" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Check Your State's Waitlist Status</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Some states have open waitlists; others are closed. Check your state's DD agency website or call to find out.</p>
            </div>
            <div key="Ask About Emergency Slots" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Ask About Emergency Slots</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Most states have emergency slots for people in crisis situations (e.g., primary caregiver has died or become incapacitated). Ask your state's DD agency about emergency eligibility.</p>
            </div>
            <div key="Explore Other Medicaid Options" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Explore Other Medicaid Options</h4>
              <p className="text-xs text-gray-500 leading-relaxed">While waiting for a waiver, explore other Medicaid services: Medicaid state plan personal care, community mental health services, and early intervention (for children under 3).</p>
            </div>
            <div key="Contact Your State Legislators" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Contact Your State Legislators</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Waiver waitlists are a policy choice. Contacting your state legislators about the waitlist crisis can lead to increased funding and shorter waits.</p>
            </div>
            <div key="Connect with Advocacy Organizations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Connect with Advocacy Organizations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The Arc, ASAN, and other organizations advocate for increased HCBS funding. Joining these efforts can help both you and others.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

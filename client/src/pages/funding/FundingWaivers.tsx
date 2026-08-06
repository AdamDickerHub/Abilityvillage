import { Link } from "wouter";
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { DollarSign, MapPin, Globe, Building2, Gift, PiggyBank, BookOpen, CheckCircle, ChevronRight, AlertCircle } from "lucide-react";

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
const HUB_COLOR = "oklch(0.55 0.15 200)";
const HUB_BG = "oklch(0.97 0.02 200)";

export default function FundingWaivers() {
  return (
    <HubLayout hubTitle="Medicaid HCBS Waivers" hubTagline="Home and Community Based Services waivers — what they cover, how to apply, and waitlists" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Building2} navItems={FUNDING_NAV} rootLabel="Funding Hub" rootHref="/funding">
      <div className="rounded-2xl border-2 border-blue-200 bg-blue-50 p-5 mb-8">
        <div className="flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-blue-700 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-blue-900 mb-1">Apply for Medicaid waivers as early as possible — waitlists can be 5–15 years long in some states.</p>
            <p className="text-sm text-blue-800">You can be on multiple waitlists simultaneously. Getting on the list early is critical even if you don't need services immediately.</p>
          </div>
        </div>
      </div>

      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Medicaid Home and Community Based Services (HCBS) waivers allow states to provide long-term services and supports to people with disabilities in their homes and communities — rather than in nursing homes or institutions. Waivers fund services that regular Medicaid doesn't cover: personal care attendants, respite care, day programs, supported employment, home modifications, and more.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>What HCBS Waivers Cover</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {[
            { service: "Personal Care Attendant (PCA)", desc: "Help with activities of daily living — bathing, dressing, grooming, meal preparation, and mobility assistance. One of the most common waiver services." },
            { service: "Respite Care", desc: "Temporary relief for family caregivers. Can be in-home, at a respite center, or overnight. Typically 14–30 days per year depending on the waiver." },
            { service: "Supported Employment", desc: "Job coaching, job development, and on-the-job support for people with disabilities who want to work in the community." },
            { service: "Day Habilitation Programs", desc: "Community-based programs that provide skill-building, socialization, and structured activities during the day." },
            { service: "Residential Habilitation", desc: "Support for people living in group homes or their own homes — help with daily living skills, community integration, and safety." },
            { service: "Home Modifications", desc: "Ramps, grab bars, widened doorways, accessible bathrooms, and other modifications to make the home safe and accessible." },
            { service: "Assistive Technology", desc: "AAC devices, adapted computers, environmental controls, and other technology that supports independence." },
            { service: "Transportation", desc: "Non-emergency medical transportation and community transportation for waiver-funded activities." },
            { service: "Behavioral Support", desc: "Positive behavior support plans, crisis intervention, and behavior analysis services." },
          ].map(s => (
            <div key={s.service} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{s.service}</h4>
              <p className="text-xs text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Types of HCBS Waivers</h2>
        <div className="space-y-4">
          {[
            { name: "Intellectual/Developmental Disability (ID/DD) Waivers", desc: "The most common type — for people with intellectual disabilities, autism, cerebral palsy, Down syndrome, and other developmental disabilities. Every state has at least one. Often have the longest waitlists.", eligibility: "Intellectual disability or related condition, Medicaid-eligible, need for institutional level of care" },
            { name: "Autism-Specific Waivers", desc: "Several states have waivers specifically for autism spectrum disorder, often with different eligibility criteria and service packages than the general ID/DD waiver.", eligibility: "Autism diagnosis, varies by state — some have no IQ cutoff" },
            { name: "Children's Waivers", desc: "Waivers specifically for children with disabilities, often with less restrictive eligibility than adult waivers. May include family support services and respite.", eligibility: "Children under 18 (or 21) with significant disabilities" },
            { name: "Traumatic Brain Injury (TBI) Waivers", desc: "For adults with acquired brain injuries. Focus on community reintegration, cognitive rehabilitation, and supported living.", eligibility: "Acquired brain injury, need for institutional level of care" },
            { name: "Physical Disability / Aged and Disabled Waivers", desc: "For adults with physical disabilities and older adults. Focus on personal care, home modifications, and community living.", eligibility: "Physical disability or age 65+, need for nursing home level of care" },
            { name: "Self-Direction Waivers", desc: "Allow individuals and families to direct their own services — hire their own workers (including family members in some states), manage their own budget, and choose their own providers.", eligibility: "Varies — usually must already qualify for another waiver" },
          ].map(w => (
            <div key={w.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{w.name}</h4>
              <p className="text-sm text-gray-600 mb-2">{w.desc}</p>
              <p className="text-xs text-gray-400"><strong>Typical eligibility:</strong> {w.eligibility}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>How to Apply for a Medicaid Waiver</h2>
        <div className="space-y-2 mb-6">
          {[
            { step: "1", title: "Contact your state's DD agency", desc: "Find your state's Developmental Disabilities agency using our State-by-State guide. Call or visit to request an intake assessment." },
            { step: "2", title: "Complete an intake/eligibility assessment", desc: "A caseworker will assess your functional needs, disability documentation, and Medicaid eligibility. Bring medical records, diagnosis documentation, and school records (for children)." },
            { step: "3", title: "Get placed on the waitlist", desc: "If you're eligible but no slots are available, you'll be placed on a waitlist. Waitlist times vary enormously — from months to 15+ years. Apply as early as possible." },
            { step: "4", title: "Develop a Person-Centered Plan", desc: "When a slot becomes available, you'll work with a support coordinator to develop a plan that identifies your goals and the services you need." },
            { step: "5", title: "Choose your providers", desc: "Select Medicaid-approved providers for each service in your plan. In self-direction waivers, you may be able to hire your own workers." },
          ].map(s => (
            <div key={s.step} className="flex gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
              <div className="flex h-7 w-7 items-center justify-center rounded-full text-white font-bold text-xs shrink-0" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div><span className="font-semibold text-gray-900 text-sm">{s.title}: </span><span className="text-sm text-gray-600">{s.desc}</span></div>
            </div>
          ))}
        </div>
        <Link href="/funding/states" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold" style={{ backgroundColor: HUB_COLOR }}>
          Find my state's waiver programs <ChevronRight className="h-4 w-4" />
        </Link>
      </section>

      <GuideActions guideId="funding-waivers" guideTitle="Medicaid HCBS Waivers" guideHref="/funding/waivers" hubName="Funding & Grants Hub" accentColor={HUB_COLOR} relatedProfessionals={[{ label: "Medicaid Waiver Case Manager", searchQuery: "Medicaid waiver case manager", description: "Case managers for HCBS waiver services" }, { label: "Support Coordinator", searchQuery: "support coordinator developmental disabilities", description: "Coordinators who help manage waiver services" }]} />
      <RelatedGuides accentColor={HUB_COLOR} guides={[{ title: "State-by-State Funding", description: "Find your state's specific waiver programs.", href: "/funding/states" }, { title: "Federal Benefits (SSI/SSDI)", description: "Federal benefits that qualify you for Medicaid.", href: "/funding/federal" }, { title: "ABLE Accounts & Trusts", description: "Protect benefits eligibility while saving money.", href: "/funding/able-trusts" }]} />
    </HubLayout>
  );
}

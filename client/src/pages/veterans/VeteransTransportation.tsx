import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Brain, DollarSign, Building2, Car, Briefcase, Scale, Heart, Users, Globe, ExternalLink, CheckCircle, ChevronRight, AlertTriangle, MapPin } from "lucide-react";
import SEO from "@/components/SEO";

const VETERANS_NAV: HubNavItem[] = [
  { label: "Veterans Resource Hub", href: "/veterans", icon: Home },
  { label: "Mental Health", href: "/veterans/mental-health", icon: Brain },
  { label: "Benefits & Compensation", href: "/veterans/benefits", icon: DollarSign },
  { label: "Housing & Homelessness", href: "/veterans/housing", icon: Building2 },
  { label: "Transportation", href: "/veterans/transportation", icon: Car },
  { label: "Employment", href: "/veterans/employment", icon: Briefcase },
  { label: "Legal Rights", href: "/veterans/legal", icon: Scale },
  { label: "Women Veterans", href: "/veterans/women", icon: Heart },
  { label: "Caregiver Support", href: "/veterans/caregivers", icon: Users },
  { label: "International Resources", href: "/veterans/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.45 0.12 260)";
const HUB_BG = "oklch(0.97 0.02 260)";

export default function VeteransTransportation() {
  return (
    <>
    <SEO title="Veteran Transportation — Veterans Resource Hub" description="Transportation resources for veterans with disabilities — DAV, VA travel pay, and community transportation." url="/veterans/transportation" 
        breadcrumbs={[
          { name: "Veterans Resource Hub", url: "https://abilityvillage.com/veterans" },
          { name: "Veteran Transportation", url: "https://abilityvillage.com/veterans/transportation" },
        ]}
      />
<HubLayout hubTitle="Veteran Transportation Resources" hubTagline="VA travel pay, DAV transportation, ride programs, adapted vehicles, and getting to medical appointments" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Car} navItems={VETERANS_NAV} rootLabel="Veterans Resource Hub" rootHref="/veterans">

      <div className="prose prose-gray max-w-none mb-10">
        <p className="text-gray-700 text-lg leading-relaxed">Transportation is one of the most significant barriers to healthcare for veterans, particularly older veterans and those with disabilities. Missing medical appointments leads to worse health outcomes and can jeopardize VA benefits. This guide covers every transportation resource available to veterans.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>VA Beneficiary Travel Program</h2>
        <p className="text-gray-600 mb-5">The VA Beneficiary Travel program reimburses eligible veterans for travel costs to and from VA medical appointments.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-5">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">Who Qualifies for Travel Pay</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Veterans with service-connected disability rating of 30% or more", "Veterans traveling for treatment of a service-connected condition", "Veterans receiving VA pension", "Veterans with annual income below the maximum pension rate", "Veterans traveling for VA-authorized care", "Veterans who need special mode transportation (ambulance, wheelchair van)"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">What Travel Pay Covers</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Mileage reimbursement for personal vehicle (currently $0.415/mile)", "Tolls and parking fees", "Public transportation costs", "Taxi or rideshare costs (if approved)", "Meals and lodging for long-distance travel", "Ambulance or wheelchair van (with prior authorization)", "Lodging near VA facility for next-day appointments"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}
            </ul>
          </div>
        </div>
        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
          <p className="text-sm text-blue-700"><strong>How to claim travel pay:</strong> Submit your claim through the Beneficiary Travel Self Service System (BTSSS) at va.gov/travel-pay or at the travel pay office at your VA facility. Claims must be submitted within 30 days of the appointment.</p>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>DAV Transportation Network</h2>
        <p className="text-gray-600 mb-5">The Disabled American Veterans (DAV) operates one of the largest free transportation networks for veterans in the country.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">DAV Volunteer Driver Program</h4>
            <p className="text-sm text-gray-600 mb-3">DAV volunteers provide free transportation to veterans who need rides to VA medical appointments. The program operates at most VA medical centers.</p>
            <ul className="space-y-1.5 text-sm text-gray-600">
              {["Free rides to VA medical appointments", "Available at most VA medical centers", "Volunteer drivers — schedule in advance", "Contact your local DAV chapter or VA to schedule"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">How to Use the DAV Transportation Network</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Call your local VA medical center's transportation coordinator", "Contact your local DAV chapter (dav.org/find-a-chapter/)", "Schedule at least 2–3 days in advance", "Provide your appointment date, time, and location", "Service is free — no payment required", "Available to all veterans regardless of DAV membership"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Adapted Vehicle Grants</h2>
        <p className="text-gray-600 mb-5">Veterans with certain service-connected disabilities can receive grants to purchase or modify a vehicle for their disability.</p>
        <div className="space-y-3">
          {[
            { grant: "Automobile Adaptive Equipment (AAE) Grant", amount: "Up to $23,444 (2024)", desc: "For veterans with service-connected loss of use of one or both hands or feet, or permanent impairment of vision. Covers adaptive equipment like hand controls, wheelchair lifts, and modified steering.", badge: "Adaptive Equipment" },
            { grant: "Automobile Allowance", amount: "One-time $23,444 (2024)", desc: "For veterans with service-connected loss of use of one or both feet or hands, or ankylosis of one or both knees or hips. A one-time payment toward the purchase of a vehicle.", badge: "Vehicle Purchase" },
          ].map(g => (
            <div key={g.grant} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="font-semibold text-gray-900 text-sm">{g.grant}</h4>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: HUB_COLOR }}>{g.badge}</span>
                  <span className="text-xs font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">{g.amount}</span>
                </div>
                <p className="text-sm text-gray-600">{g.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Other Transportation Resources</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: "VA Community Care Transportation", desc: "If you're approved for community care (non-VA healthcare), the VA may cover transportation to those appointments as well. Ask your VA care coordinator." },
            { title: "Telehealth / Virtual Appointments", desc: "The VA has significantly expanded telehealth services. Many appointments can now be done by video or phone, eliminating the need for transportation entirely." },
            { title: "State Veterans Transportation Programs", desc: "Many states have dedicated transportation programs for veterans. Contact your State Veterans Affairs office for local programs." },
            { title: "Uber Health / Lyft Concierge", desc: "Some VA facilities partner with Uber Health or Lyft to provide subsidized rides for veterans. Ask your VA social worker or care coordinator if this is available at your facility." },
            { title: "Area Agency on Aging (AAA)", desc: "For older veterans, the local Area Agency on Aging often provides transportation to medical appointments. Find your local AAA at eldercare.acl.gov." },
            { title: "211 Transportation Resources", desc: "Call 211 or visit 211.org to find local transportation resources including medical transportation programs, volunteer driver programs, and public transit assistance." },
          ].map(r => (
            <div key={r.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{r.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "VA Beneficiary Travel", url: "https://va.gov/health-care/get-reimbursed-for-travel-pay/", desc: "Learn about and apply for VA travel pay reimbursement." },
            { title: "DAV Transportation Network", url: "https://dav.org/programs/transportation-network/", desc: "Find free DAV volunteer driver transportation to VA appointments." },
            { title: "VA Automobile Adaptive Equipment", url: "https://va.gov/disability/eligibility/special-claims/automobile-allowance-adaptive-equipment/", desc: "Apply for adapted vehicle grants and automobile allowance." },
            { title: "Eldercare Locator", url: "https://eldercare.acl.gov", desc: "Find transportation and other services for older veterans in your area." },
          ].map(r => (
            <a key={r.title} href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md transition-all group">
              <ExternalLink className="h-4 w-4 shrink-0 mt-0.5 text-gray-400 group-hover:text-gray-600" />
              <div><div className="font-semibold text-sm text-gray-900 group-hover:underline">{r.title}</div><div className="text-xs text-gray-500 mt-0.5">{r.desc}</div></div>
            </a>
          ))}
        </div>
      </section>
    </HubLayout>
    </>
  );
}

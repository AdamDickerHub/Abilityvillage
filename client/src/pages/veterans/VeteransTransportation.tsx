// Veterans Transportation Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Brain, DollarSign, Car, Briefcase, Scale, Heart, Users, Globe, Building2, Phone, ExternalLink, CheckCircle, ChevronRight } from "lucide-react";
import GuideActions from "@/components/GuideActions";


const VETERANS_NAV: HubNavItem[] = [
  { label: "Veterans Hub", href: "/veterans", icon: Home },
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
    <HubLayout hubTitle="Veterans Transportation" hubTagline="Free rides to VA, adaptive vehicles, rural solutions, and transportation for older veterans" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Car} navItems={VETERANS_NAV} rootLabel="Veterans Hub" rootHref="/veterans">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Transportation is one of the most significant barriers to healthcare access for veterans, particularly those who are older, live in rural areas, or have mobility disabilities. The VA and partner organizations offer multiple free and subsidized transportation programs — but many veterans don't know they exist. This guide covers every transportation option available to veterans.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>VA Beneficiary Travel Program</h2>
        <p className="text-gray-700 mb-4">The VA Beneficiary Travel program reimburses eligible veterans for travel costs to and from VA-approved healthcare appointments. This includes mileage reimbursement for personal vehicles and payment for special transportation modes.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Who Qualifies for Mileage Reimbursement</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["Veterans with 30%+ service-connected disability rating", "Veterans traveling for service-connected condition treatment", "Veterans receiving VA pension", "Veterans with income below the VA means test threshold", "Veterans in certain rural areas"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Reimbursement Rates & Process</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["Mileage rate: $0.415 per mile (2024)", "Deductible: $3 one-way, $6 round-trip (waived for 30%+ SC disability)", "Submit claims within 30 days of appointment", "Use AccessVA or VA Form 10-3542", "Special mode transport (ambulance, wheelchair van) covered when medically necessary"].map(i => <li key={i} className="flex items-start gap-2"><ChevronRight className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>DAV Transportation Network</h2>
        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 mb-4">
          <h4 className="font-bold text-blue-900 mb-1">Free Rides to VA Medical Centers</h4>
          <p className="text-sm text-blue-800 mb-2">The Disabled American Veterans (DAV) Transportation Network provides <strong>free rides</strong> to and from VA medical centers for veterans who cannot drive themselves. The service is operated by volunteer drivers.</p>
          <p className="text-sm text-blue-800"><strong>To schedule a ride:</strong> Contact your local VA medical center's DAV Transportation coordinator, or call DAV at <a href="tel:18002388387" className="font-bold underline">1-800-DAV-VETS (1-800-238-8387)</a></p>
        </div>
        <p className="text-sm text-gray-600">DAV Transportation is available at most VA medical centers. Rides must typically be scheduled 24-48 hours in advance. The service is free to veterans — DAV relies on volunteer drivers and donations.</p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Adaptive Vehicle Programs</h2>
        <div className="space-y-3 mb-4">
          {[
            { name: "Automobile Allowance", amount: "Up to $21,058.69 (2024)", desc: "One-time payment to purchase a vehicle adapted for a service-connected disability affecting your ability to drive. Available to veterans with loss of use of hands/feet, loss of limbs, permanent impairment of vision, or severe burn injuries." },
            { name: "Adaptive Equipment Grant", amount: "Up to $5,000", desc: "Pays for adaptive equipment (hand controls, wheelchair lifts, modified steering) needed to operate a vehicle safely. Can be used multiple times — not a one-time benefit." },
          ].map(g => (
            <div key={g.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h4 className="font-semibold text-gray-900">{g.name}</h4>
                <span className="text-sm font-bold shrink-0" style={{ color: HUB_COLOR }}>{g.amount}</span>
              </div>
              <p className="text-sm text-gray-600">{g.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-600"><strong>Apply:</strong> VA Form 21-4502 for automobile allowance; VA Form 10-1394 for adaptive equipment. Contact your VA prosthetics department for adaptive equipment evaluations.</p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Transportation for Older Veterans</h2>
        <p className="text-gray-700 mb-4">Older veterans — particularly those 65+ who can no longer drive — face significant transportation challenges that can lead to social isolation, missed medical appointments, and declining health. Multiple programs specifically address this need.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {[
            { title: "Veterans Transportation Service (VTS)", desc: "VA-operated van services at many VA medical centers. Provides scheduled transportation for veterans who cannot use public transit. Contact your VA to check availability." },
            { title: "Lyft/Uber Partnerships", desc: "The VA has partnered with Lyft and Uber in some regions to provide subsidized rides to VA appointments. Ask your VA social worker about ride-sharing programs in your area." },
            { title: "Area Agency on Aging (AAA)", desc: "Local AAAs provide transportation for older adults including veterans. Find your local AAA at eldercare.acl.gov or call 1-800-677-1116." },
            { title: "Volunteer Driver Programs", desc: "Many communities have volunteer driver programs specifically for veterans. NVTSP (National Volunteer Transportation Service Program) coordinates volunteer drivers nationwide." },
            { title: "Paratransit Services", desc: "Under the ADA, public transit agencies must provide paratransit for people with disabilities. Veterans with mobility disabilities qualify. Contact your local transit authority." },
            { title: "Telehealth as Alternative", desc: "VA Video Connect allows many appointments to be conducted from home, eliminating transportation needs entirely. Ask your VA provider if your appointment can be done via telehealth." },
          ].map(t => (
            <div key={t.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{t.title}</h4>
              <p className="text-xs text-gray-600">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>State-Specific Veteran Transportation Programs</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead><tr style={{ backgroundColor: HUB_BG }}><th className="text-left px-4 py-2 font-semibold text-gray-700">State</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Program</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Contact</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["California", "CalVet Transportation Assistance", "calvet.ca.gov"],
                ["Texas", "Texas Veterans Commission Transportation", "tvc.texas.gov"],
                ["Florida", "Florida Veterans Transportation Network", "floridavets.org"],
                ["New York", "NY State Division of Veterans Services", "veterans.ny.gov"],
                ["Pennsylvania", "PA Department of Military & Veterans Affairs", "dmva.pa.gov"],
                ["Illinois", "Illinois Department of Veterans Affairs", "veterans.illinois.gov"],
                ["Ohio", "Ohio Department of Veterans Services", "dvs.ohio.gov"],
                ["Georgia", "Georgia Department of Veterans Service", "veterans.georgia.gov"],
                ["North Carolina", "NC Division of Veterans Affairs", "milvets.nc.gov"],
                ["Virginia", "Virginia Department of Veterans Services", "dvs.virginia.gov"],
              ].map(([state, program, contact]) => (
                <tr key={state} className="bg-white even:bg-gray-50"><td className="px-4 py-2 font-medium">{state}</td><td className="px-4 py-2 text-gray-600">{program}</td><td className="px-4 py-2 text-gray-500 text-xs">{contact}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>International Transportation Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { country: "🇬🇧 United Kingdom", items: ["Motability Scheme — lease a car using your PIP/DLA mobility component", "Blue Badge parking scheme for disabled veterans", "Veterans' Gateway transport assistance referrals", "NHS Patient Transport Service for medical appointments"] },
            { country: "🇨🇦 Canada", items: ["Veterans Affairs Canada transportation benefits for medical appointments", "Disabled Parking Permit through provincial programs", "Canadian Red Cross transportation for veterans", "Community volunteer driver programs through Legion branches"] },
            { country: "🇦🇺 Australia", items: ["DVA transport for treatment program — free transport to approved treatment", "Taxi subsidy schemes in each state/territory", "RSL transport assistance programs", "NDIS transport funding for veterans with disabilities"] },
            { country: "🇮🇱 Israel", items: ["Ministry of Defense transportation allowance for disabled veterans", "Beit Halochem transportation to rehabilitation centers", "Special parking permits for disabled veterans", "Public transit discounts for disabled veterans"] },
          ].map(c => (
            <div key={c.country} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">{c.country}</h4>
              <ul className="space-y-1">{c.items.map(i => <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5"><ChevronRight className="h-3 w-3 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
          <GuideActions
        guideId="veterans-transportation"
        guideTitle="Veterans Transportation Resources"
        guideHref="/veterans/transportation"
        hubName="Veterans Hub"
        accentColor="oklch(0.45 0.12 260)"
    relatedProfessionals={[
      { label: "VA Transportation Coordinator", searchQuery: "VA transportation coordinator", description: "VA staff who arrange medical transportation" },
      { label: "Mobility Specialist", searchQuery: "mobility specialist veteran", description: "Specialists in mobility aids and adaptive driving" },
      { label: "Adaptive Driving Instructor", searchQuery: "adaptive driving instructor", description: "Instructors for veterans with physical disabilities" },
      { label: "Occupational Therapist (Driving)", searchQuery: "occupational therapist driving rehabilitation", description: "OTs specializing in driving rehabilitation" },
    ]}
      />
    </HubLayout>
  );
}

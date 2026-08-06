// Veterans Caregivers Hub Page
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

export default function VeteransCaregivers() {
  return (
    <HubLayout hubTitle="Veteran Caregiver Support" hubTagline="PCAFC stipend, healthcare, respite care, and support for those caring for veterans" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Users} navItems={VETERANS_NAV} rootLabel="Veterans Hub" rootHref="/veterans">
      <div className="rounded-2xl border border-gray-100 bg-white p-4 mb-6 shadow-sm">
        <div className="flex items-center gap-3">
          <Phone className="h-5 w-5 shrink-0" style={{ color: HUB_COLOR }} />
          <div>
            <span className="font-bold text-gray-900">VA Caregiver Support Line: </span>
            <a href="tel:18552603274" className="font-bold underline" style={{ color: HUB_COLOR }}>1-855-260-3274</a>
            <span className="text-sm text-gray-500 ml-2">Monday–Friday 8am–10pm ET, Saturday 8am–5pm ET</span>
          </div>
        </div>
      </div>

      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">More than <strong>5.5 million Americans</strong> provide unpaid care to a veteran. Caregivers of veterans with serious service-connected injuries face unique challenges — managing complex medical needs, navigating the VA system, and often sacrificing their own careers and health to provide care. The VA offers significant support for these caregivers, including a monthly stipend, healthcare coverage, and respite care.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Program of Comprehensive Assistance for Family Caregivers (PCAFC)</h2>
        <p className="text-gray-700 mb-4">PCAFC is the VA's primary caregiver support program, providing substantial financial and healthcare benefits to caregivers of eligible veterans with serious service-connected injuries.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Eligibility (Veteran)</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["Serious injury incurred or aggravated in the line of duty on or after September 11, 2001 (expanded to pre-9/11 veterans in 2022)", "Requires personal care services for 6+ months", "Enrolled in VA healthcare", "Inability to perform activities of daily living independently"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">PCAFC Benefits for Caregivers</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["Monthly stipend (up to $2,700+ depending on care level and location)", "CHAMPVA health insurance if not otherwise covered", "Mental health counseling and services", "Respite care (up to 30 days per year)", "Caregiver training and education", "Travel benefits for veteran's medical appointments", "Access to VA Caregiver Support Coordinators"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
          </div>
        </div>
        <p className="text-sm text-gray-600"><strong>To apply:</strong> Submit VA Form 10-10CG online at VA.gov/family-member-benefits/comprehensive-assistance-for-family-caregivers or call 1-855-260-3274. The veteran and caregiver must apply together.</p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Program of General Caregiver Support Services (PGCSS)</h2>
        <p className="text-gray-700 mb-4">For caregivers of veterans who don't qualify for PCAFC, PGCSS provides education, training, peer support, and referrals. Available to caregivers of any enrolled veteran.</p>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { title: "REACH VA", desc: "Online and telephone-based caregiver education and skill-building program. Evidence-based program to reduce caregiver burden and improve wellbeing." },
            { title: "Peer Support Mentoring", desc: "Connects caregivers with trained peer mentors who have experience caring for a veteran. Available by phone, video, or in person." },
            { title: "Caregiver Support Groups", desc: "In-person and virtual support groups at VA medical centers and Vet Centers. Connect with other caregivers facing similar challenges." },
          ].map(s => (
            <div key={s.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{s.title}</h4>
              <p className="text-xs text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Respite Care Options</h2>
        <p className="text-gray-700 mb-4">Respite care gives caregivers a temporary break from caregiving responsibilities. PCAFC provides up to 30 days of respite care per year. Additional options include:</p>
        <div className="space-y-3">
          {[
            { name: "In-Home Respite Care", desc: "A trained caregiver comes to the veteran's home to provide care while the primary caregiver takes a break. Available through VA Community Care." },
            { name: "Adult Day Health Care (ADHC)", desc: "Veterans attend a VA or community program during the day, providing caregivers with daytime respite. Includes health monitoring, activities, and socialization." },
            { name: "Inpatient Respite Care", desc: "Short-term inpatient stays at VA facilities or community nursing homes. Allows caregivers to take extended breaks for vacations, medical needs, or emergencies." },
            { name: "ARCH National Respite Network", desc: "Connects caregivers to respite resources nationwide, including programs specifically for military/veteran caregivers. archrespite.org" },
          ].map(r => (
            <div key={r.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{r.name}</h4>
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Caregiver Organizations & Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "Elizabeth Dole Foundation", url: "elizabethdolefoundation.org", desc: "Advocates for military caregivers. Hidden Heroes campaign raises awareness. Provides grants and community support." },
            { name: "Rosalynn Carter Institute for Caregivers", url: "rosalynncarter.org", desc: "Research, training, and advocacy for all caregivers including military/veteran caregivers." },
            { name: "RAND Caregiver Research", url: "rand.org", desc: "Research on military caregiver needs and policy recommendations." },
            { name: "Caregiver Action Network", url: "caregiveraction.org", desc: "Resources, education, and peer support for all caregivers including veteran caregivers." },
          ].map(r => (
            <div key={r.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{r.name}</h4>
              <p className="text-xs text-gray-500 mb-1">{r.url}</p>
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>
          <GuideActions
        guideId="veterans-caregivers"
        guideTitle="Caregivers of Veterans"
        guideHref="/veterans/caregivers"
        hubName="Veterans Hub"
        accentColor="oklch(0.45 0.12 260)"
    relatedProfessionals={[
      { label: "VA Caregiver Support Coordinator", searchQuery: "VA caregiver support coordinator", description: "VA staff who support caregivers of veterans" },
      { label: "Respite Care Provider", searchQuery: "respite care provider veteran", description: "Providers offering relief care for veteran caregivers" },
      { label: "Mental Health Therapist (Caregiver)", searchQuery: "therapist caregiver stress burnout", description: "Therapists specializing in caregiver mental health" },
      { label: "Social Worker (VA)", searchQuery: "VA social worker caregiver", description: "VA social workers who support veteran families" },
    ]}
      />
    </HubLayout>
  );
}

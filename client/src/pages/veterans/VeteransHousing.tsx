import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Brain, DollarSign, Building2, Car, Briefcase, Scale, Heart, Users, Globe, ExternalLink, CheckCircle, ChevronRight, AlertTriangle, Phone } from "lucide-react";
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

export default function VeteransHousing() {
  return (
    <>
    <SEO title="Veteran Housing — Veterans Resource Hub" description="Housing resources for veterans with disabilities — HUD-VASH, adapted housing grants, and transitional housing." url="/veterans/housing" 
        breadcrumbs={[
          { name: "Veterans Resource Hub", url: "https://abilityvillage.com/veterans" },
          { name: "Veteran Housing", url: "https://abilityvillage.com/veterans/housing" },
        ]}
      />
<HubLayout hubTitle="Veteran Housing & Homelessness Resources" hubTagline="VA home loans, adapted housing grants, HUD-VASH vouchers, transitional housing, and homelessness prevention" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Building2} navItems={VETERANS_NAV} rootLabel="Veterans Resource Hub" rootHref="/veterans">

      <div className="prose prose-gray max-w-none mb-10">
        <p className="text-gray-700 text-lg leading-relaxed">Veterans with disabilities face unique housing challenges — from needing accessible homes to navigating homelessness after service. The VA and federal government offer extensive housing programs that many veterans don't know about. This guide covers every housing resource available, from home loans to emergency shelter.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { value: "33,000", label: "Veterans experiencing homelessness" },
          { value: "$0", label: "Down payment with VA home loan" },
          { value: "$117,014", label: "Max adapted housing grant (SAH)" },
          { value: "87%", label: "Reduction in veteran homelessness since 2010" },
        ].map(s => (
          <div key={s.label} className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
            <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
            <div className="text-xs text-gray-500 leading-tight">{s.label}</div>
          </div>
        ))}
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>VA Home Loan Guaranty Program</h2>
        <p className="text-gray-600 mb-5">The VA Home Loan is one of the most powerful benefits available to veterans. It allows eligible veterans to buy a home with no down payment and no private mortgage insurance (PMI).</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-5">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">Key Benefits</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["No down payment required", "No private mortgage insurance (PMI)", "Competitive interest rates", "Limited closing costs", "No prepayment penalty", "Can be used multiple times", "Assumable by another eligible veteran", "Refinancing options (IRRRL)"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">Eligibility</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["90 days active duty during wartime", "181 days active duty during peacetime", "6 years in the National Guard or Reserves", "Surviving spouse of veteran who died in service or from service-connected disability", "Must have satisfactory credit and sufficient income", "Property must be primary residence"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Adapted Housing Grants for Disabled Veterans</h2>
        <p className="text-gray-600 mb-5">Veterans with certain service-connected disabilities can receive grants to build, buy, or modify a home to meet their disability-related needs.</p>
        <div className="space-y-3">
          {[
            { grant: "Specially Adapted Housing (SAH) Grant", amount: "Up to $117,014 (2024)", desc: "For veterans with severe service-connected disabilities such as loss of limbs, blindness, or severe burns. Funds building, buying, or remodeling an adapted home.", badge: "Severe Disability" },
            { grant: "Special Home Adaptation (SHA) Grant", amount: "Up to $23,444 (2024)", desc: "For veterans with specific service-connected disabilities including blindness in both eyes, loss of use of both hands, or certain severe burns. Funds adapting an existing home.", badge: "Home Adaptation" },
            { grant: "Temporary Residence Adaptation (TRA) Grant", amount: "Up to $47,130 (2024)", desc: "For veterans who are temporarily living in a family member's home that needs modifications. Provides funding for temporary adaptations.", badge: "Temporary" },
            { grant: "Home Improvements and Structural Alterations (HISA) Grant", amount: "Up to $6,800 (service-connected) / $2,000 (non-service-connected)", desc: "For veterans who need home improvements for disability-related medical purposes. Easier to qualify for than SAH/SHA grants.", badge: "Home Improvement" },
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
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>HUD-VASH: Rental Assistance for Homeless Veterans</h2>
        <p className="text-gray-600 mb-5">HUD-Veterans Affairs Supportive Housing (HUD-VASH) combines Housing Choice Vouchers (Section 8) with VA case management services for homeless veterans.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">What HUD-VASH Provides</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Long-term rental assistance (Section 8 voucher)", "VA case management and supportive services", "Help finding and securing housing", "Ongoing support to maintain housing stability", "Mental health and substance use treatment", "Employment and benefits assistance"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">How to Access HUD-VASH</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Contact your local VA medical center's homeless program", "Call the National Call Center for Homeless Veterans: 1-877-4AID-VET (1-877-424-3838)", "Visit a VA Stand Down event in your area", "Contact a local VA-funded homeless service provider", "Eligibility: must be homeless and enrolled in VA healthcare"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Transitional and Supportive Housing Programs</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: "Grant and Per Diem (GPD) Program", desc: "VA-funded transitional housing operated by community organizations. Provides temporary housing and supportive services for homeless veterans. Up to 24 months." },
            { title: "Supportive Services for Veteran Families (SSVF)", desc: "Rapid rehousing and homelessness prevention services. Provides financial assistance, case management, and connections to VA and community resources." },
            { title: "Veterans Service Organizations (VSOs)", desc: "Many VSOs (DAV, VFW, American Legion) operate or fund transitional housing programs for veterans. Contact your local VSO for available programs." },
            { title: "Volunteers of America", desc: "Operates transitional housing programs for veterans in many cities. Provides housing, case management, and employment services." },
            { title: "Salvation Army", desc: "Operates emergency shelters and transitional housing for veterans in many communities. Programs vary by location." },
            { title: "U.S. VETS", desc: "Largest nonprofit provider of comprehensive services to homeless and at-risk veterans. Operates in 10 cities across the US.", url: "https://usvets.org" },
          ].map(p => (
            <div key={p.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{p.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="rounded-2xl border border-red-100 bg-red-50 p-5 mb-8">
        <div className="flex items-start gap-3">
          <Phone className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-red-800 mb-1">Homeless Veterans Crisis Line</h4>
            <p className="text-sm text-red-700">If you or a veteran you know is experiencing homelessness or is at risk, call the <strong>National Call Center for Homeless Veterans: 1-877-4AID-VET (1-877-424-3838)</strong>. Available 24/7. Connects veterans with local VA homeless programs and emergency resources.</p>
          </div>
        </div>
      </div>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "VA Home Loans", url: "https://va.gov/housing-assistance/home-loans/", desc: "Apply for a VA-backed home loan and learn about eligibility." },
            { title: "VA Adapted Housing Grants", url: "https://va.gov/housing-assistance/disability-housing-grants/", desc: "Apply for SAH, SHA, or HISA grants for disability-related home modifications." },
            { title: "National Call Center for Homeless Veterans", url: "tel:18774243838", desc: "1-877-4AID-VET — 24/7 crisis line for homeless veterans." },
            { title: "HUD-VASH Program", url: "https://va.gov/homeless/hud-vash.asp", desc: "Learn about HUD-VASH rental assistance and how to access it." },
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

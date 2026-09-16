import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Brain, DollarSign, Building2, Car, Briefcase, Scale, Heart, Users, Globe, ExternalLink, CheckCircle, ChevronRight, Phone, AlertTriangle, HandHeart, Shield } from "lucide-react";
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

export default function VeteransCaregivers() {
  return (
    <>
    <SEO title="Caregivers of Veterans — Veterans Resource Hub" description="Support for caregivers of veterans — PCAFC stipends, respite care, and mental health resources." url="/veterans/caregivers" 
        breadcrumbs={[
          { name: "Veterans Resource Hub", url: "https://abilityvillage.com/veterans" },
          { name: "Caregivers of Veterans", url: "https://abilityvillage.com/veterans/caregivers" },
        ]}
      />
<HubLayout hubTitle="Veteran Caregiver Support" hubTagline="Benefits, respite care, training, mental health support, and community for those caring for veterans with disabilities" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Users} navItems={VETERANS_NAV} rootLabel="Veterans Resource Hub" rootHref="/veterans">

      <div className="prose prose-gray max-w-none mb-10">
        <p className="text-gray-700 text-lg leading-relaxed">More than <strong>5.5 million Americans serve as caregivers for veterans</strong>. They help with daily activities, manage complex medical needs, provide emotional support, and often sacrifice their own careers, health, and wellbeing. The VA and other organizations offer significant support specifically for veteran caregivers — but many caregivers don't know these benefits exist.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { value: "5.5M", label: "Americans caring for veterans" },
          { value: "96%", label: "Are family members" },
          { value: "40%", label: "Report high emotional stress" },
          { value: "$36B", label: "Annual value of unpaid care" },
        ].map(s => (
          <div key={s.label} className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
            <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
            <div className="text-xs text-gray-500 leading-tight">{s.label}</div>
          </div>
        ))}
      </div>

      {/* PCAFC */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Program of Comprehensive Assistance for Family Caregivers (PCAFC)</h2>
        <p className="text-gray-600 mb-5">The PCAFC is the VA's most comprehensive caregiver support program. It provides significant financial and support benefits to eligible caregivers of post-9/11 veterans — and was expanded in 2022 to include veterans of all eras.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-5">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">PCAFC Benefits</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {[
                "Monthly stipend (based on the veteran's disability level and geographic area)",
                "Health insurance through CHAMPVA (if not otherwise covered)",
                "Mental health counseling and services",
                "Respite care — up to 30 days per year",
                "Caregiver education and training",
                "Travel benefits for veteran's medical appointments",
                "Access to VA caregiver support coordinators",
              ].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">Eligibility Requirements</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {[
                "Veteran must have a serious injury or illness incurred or aggravated in the line of duty",
                "Veteran must need personal care services for at least 6 months",
                "Veteran must be enrolled in VA healthcare",
                "Caregiver must be at least 18 years old",
                "Caregiver must be a family member or someone who lives with the veteran",
                "Caregiver must complete VA caregiver training",
                "Caregiver must be approved by the VA through an application process",
              ].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}
            </ul>
          </div>
        </div>
        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
          <p className="text-sm text-blue-700"><strong>How to apply:</strong> Contact your local VA Caregiver Support Coordinator or call the Caregiver Support Line at <strong>1-855-260-3274</strong>. You can also apply online at va.gov/family-member-benefits/comprehensive-assistance-for-family-caregivers/</p>
        </div>
      </section>

      {/* PGCSS */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Program of General Caregiver Support Services (PGCSS)</h2>
        <p className="text-gray-600 mb-5">For caregivers who don't qualify for PCAFC, the PGCSS provides education, support, and resources for all caregivers of enrolled veterans.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: "REACH VA", desc: "A skills training program for caregivers of veterans with dementia, TBI, or mental health conditions. Provides practical strategies for managing caregiving challenges." },
            { title: "Building Better Caregivers", desc: "A 6-week online workshop that helps caregivers develop skills to manage stress, communicate effectively, and maintain their own health." },
            { title: "Caregiver Support Groups", desc: "In-person and virtual support groups facilitated by VA social workers. Connect with other caregivers who understand the unique challenges of caring for veterans." },
            { title: "Peer Support Mentoring", desc: "Connect with trained veteran caregiver peer mentors who have lived experience and can provide guidance and emotional support." },
            { title: "Caregiver Support Coordinators", desc: "Every VA medical center has a Caregiver Support Coordinator who can help you navigate VA benefits and connect you with community resources." },
            { title: "Online Resources", desc: "The VA Caregiver Support Program website (caregiver.va.gov) provides educational materials, self-assessment tools, and resource directories." },
          ].map(s => (
            <div key={s.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{s.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Respite Care */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Respite Care for Veteran Caregivers</h2>
        <p className="text-gray-600 mb-5">Respite care provides temporary relief for caregivers. The VA offers several respite care options.</p>
        <div className="space-y-3">
          {[
            { title: "PCAFC Respite Care", desc: "PCAFC participants are entitled to up to 30 days of respite care per year. This can be provided in the veteran's home, at a VA facility, or at a community-based provider.", badge: "PCAFC" },
            { title: "Adult Day Health Care (ADHC)", desc: "The VA funds Adult Day Health Care programs where veterans can receive health monitoring, social activities, and therapeutic services during the day, giving caregivers a break.", badge: "Day Programs" },
            { title: "VA Inpatient Respite Care", desc: "Veterans can be admitted to a VA Community Living Center (nursing home) for short-term respite care, allowing the caregiver to take a break of up to 30 days per year.", badge: "Inpatient" },
            { title: "Home-Based Primary Care (HBPC)", desc: "For veterans with complex medical needs, HBPC brings a VA healthcare team to the veteran's home. This reduces the caregiver's burden and provides professional support.", badge: "In-Home" },
            { title: "Community Respite Programs", desc: "Many communities have respite programs specifically for veteran caregivers. Contact your local VA Caregiver Support Coordinator or Area Agency on Aging for local options.", badge: "Community" },
          ].map(r => (
            <div key={r.title} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="font-semibold text-gray-900 text-sm">{r.title}</h4>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: HUB_COLOR }}>{r.badge}</span>
                </div>
                <p className="text-sm text-gray-600">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mental Health */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Mental Health Support for Caregivers</h2>
        <p className="text-gray-600 mb-5">Caregiver burnout, depression, and anxiety are extremely common. Your mental health matters — and there are resources specifically for you.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">Signs of Caregiver Burnout</h4>
            <ul className="space-y-1.5 text-sm text-gray-600">
              {["Feeling exhausted even after sleeping", "Withdrawing from friends and family", "Feeling resentful toward the veteran", "Neglecting your own health needs", "Feeling hopeless or trapped", "Increased use of alcohol or medications", "Difficulty concentrating or making decisions", "Feeling like caregiving is your only identity"].map(s => <li key={s} className="flex items-start gap-2"><ChevronRight className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{s}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">Mental Health Resources</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {[
                "PCAFC mental health counseling (free for eligible caregivers)",
                "VA Caregiver Support Line: 1-855-260-3274",
                "988 Suicide & Crisis Lifeline: call or text 988",
                "Caregiver Action Network: caregiveraction.org",
                "NAMI Caregiver Support Groups",
                "VA Caregiver Support Coordinator (at your local VA)",
                "Employee Assistance Programs (if you're employed)",
              ].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Financial Support */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Financial Support for Caregivers</h2>
        <div className="space-y-3">
          {[
            { title: "PCAFC Monthly Stipend", desc: "The PCAFC provides a monthly stipend to eligible caregivers. The amount is based on the veteran's disability level and the local cost of care. In 2024, stipends range from approximately $700 to $2,400/month.", badge: "Monthly" },
            { title: "CHAMPVA Health Insurance", desc: "PCAFC caregivers who are not otherwise covered by health insurance are eligible for CHAMPVA, the VA's health insurance program for family members. Covers most medical services.", badge: "Health Insurance" },
            { title: "Social Security Benefits", desc: "If caregiving has prevented you from working, you may qualify for Social Security Disability Insurance (SSDI) or Supplemental Security Income (SSI) if you have your own disability. Contact SSA for an evaluation.", badge: "Social Security" },
            { title: "FMLA / Leave Protections", desc: "The Family and Medical Leave Act (FMLA) provides up to 26 weeks of unpaid leave per year for military caregivers — significantly more than the standard 12 weeks. Your employer must hold your job.", badge: "Employment" },
            { title: "Tax Deductions", desc: "Caregiving expenses may be tax-deductible. The Dependent Care Tax Credit may apply if you pay for care while you work. Consult a tax professional familiar with military family tax issues.", badge: "Tax" },
          ].map(f => (
            <div key={f.title} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="font-semibold text-gray-900 text-sm">{f.title}</h4>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: HUB_COLOR }}>{f.badge}</span>
                </div>
                <p className="text-sm text-gray-600">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Resources */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "VA Caregiver Support Program", url: "https://caregiver.va.gov", desc: "Official VA resource for all caregiver programs, benefits, and support." },
            { title: "VA Caregiver Support Line", url: "tel:18552603274", desc: "Call 1-855-260-3274 for help navigating VA caregiver benefits and programs." },
            { title: "Caregiver Action Network", url: "https://caregiveraction.org", desc: "National organization supporting family caregivers, including veteran caregivers." },
            { title: "Elizabeth Dole Foundation", url: "https://elizabethdolefoundation.org", desc: "Leading organization supporting military and veteran caregivers." },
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

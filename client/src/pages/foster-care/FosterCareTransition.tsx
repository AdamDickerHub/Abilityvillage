// Foster Care Aging Out & Transition Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Baby, Building2, ExternalLink, CheckCircle, ChevronRight, AlertTriangle } from "lucide-react";
import GuideActions from "@/components/GuideActions";


const FOSTER_NAV: HubNavItem[] = [
  { label: "Foster Care Hub", href: "/foster-care", icon: Home },
  { label: "Becoming a Foster Parent", href: "/foster-care/parents", icon: Heart },
  { label: "Children with Disabilities", href: "/foster-care/children-disabilities", icon: Baby },
  { label: "Financial Support", href: "/foster-care/financial", icon: DollarSign },
  { label: "Agencies & Choosing", href: "/foster-care/agencies", icon: Building2 },
  { label: "Legal Rights", href: "/foster-care/legal", icon: Scale },
  { label: "Aging Out & Transition", href: "/foster-care/transition", icon: BookOpen },
  { label: "Foster-to-Adopt", href: "/foster-care/adoption", icon: Users },
  { label: "International Systems", href: "/foster-care/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.55 0.15 30)";
const HUB_BG = "oklch(0.98 0.02 30)";

export default function FosterCareTransition() {
  return (
    <HubLayout hubTitle="Aging Out & Transition" hubTagline="Extended foster care, Chafee funds, housing, education, and support for youth leaving care" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={BookOpen} navItems={FOSTER_NAV} rootLabel="Foster Care Hub" rootHref="/foster-care">
      <div className="rounded-2xl border-2 border-orange-200 bg-orange-50 p-4 mb-8">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-orange-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-orange-900">The "Services Cliff" is Real</p>
            <p className="text-sm text-orange-800">Each year, approximately <strong>20,000 young people age out of foster care</strong> in the United States. Within 2-4 years, studies show that 40-50% experience homelessness, 60% of young men have been convicted of a crime, and fewer than 3% earn a college degree. Early planning and connection to extended services is critical.</p>
          </div>
        </div>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Extended Foster Care (Ages 18-21)</h2>
        <p className="text-gray-700 mb-4">The Fostering Connections to Success Act allows states to extend foster care to age 21. As of 2024, most states offer extended foster care. Youth who remain in extended care have dramatically better outcomes.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Who Qualifies for Extended Care</h4>
            <p className="text-sm text-gray-600 mb-2">Requirements vary by state, but youth typically must be:</p>
            <ul className="space-y-1 text-sm text-gray-600">{["Enrolled in school or a GED program", "Working at least part-time", "Enrolled in a vocational training program", "Participating in an activity designed to remove barriers to employment", "Unable to do any of the above due to a medical condition"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Benefits of Extended Care</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["Continued monthly stipend", "Medicaid coverage", "Housing assistance", "Case management support", "Connection to independent living services", "Continued access to education support"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Chafee Foster Care Independence Program</h2>
        <p className="text-gray-700 mb-4">The John H. Chafee Foster Care Program for Successful Transition to Adulthood provides funding to states for independent living services for current and former foster youth.</p>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { title: "Education & Training Vouchers (ETV)", desc: "Up to $5,000/year for post-secondary education or vocational training. Available to youth who aged out of foster care, up to age 23." },
            { title: "Independent Living Services", desc: "Life skills training, financial literacy, housing support, employment assistance, and mentoring for youth in care and those who have aged out." },
            { title: "Room & Board", desc: "States can use Chafee funds to provide room and board assistance for youth ages 18-21 who have aged out of foster care." },
          ].map(s => (
            <div key={s.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{s.title}</h4>
              <p className="text-xs text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Education Support for Foster Youth</h2>
        <div className="space-y-3">
          {[
            { name: "Free College Tuition (Many States)", desc: "Over 20 states offer free or reduced tuition at public colleges and universities for youth who aged out of foster care. Check your state's child welfare agency for details." },
            { name: "FAFSA Foster Youth Status", desc: "Foster youth are considered independent students on the FAFSA, which typically results in maximum financial aid. Check the 'unaccompanied homeless youth' or 'ward of the court' status." },
            { name: "Campus Support Programs", desc: "Many colleges have dedicated support programs for foster youth including priority registration, emergency funds, housing during breaks, and peer mentoring." },
            { name: "Pell Grant", desc: "Foster youth who aged out of care are eligible for the maximum Pell Grant regardless of family income. This can be up to $7,395/year (2024-25)." },
          ].map(e => (
            <div key={e.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{e.name}</h4>
              <p className="text-sm text-gray-600">{e.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Organizations for Transition-Age Youth</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "Foster Club", url: "fosterclub.com", desc: "National network of foster youth. Peer support, advocacy, and resources for current and former foster youth." },
            { name: "Foster Care Alumni of America", url: "fostercarealumni.org", desc: "Alumni network providing peer support, advocacy, and connection for people who have experienced foster care." },
            { name: "Jim Casey Youth Opportunities Initiative", url: "jimcaseyyouth.org", desc: "Advocates for policy and practice changes to improve outcomes for youth transitioning from foster care." },
            { name: "Youth Villages LifeSet", url: "youthvillages.org", desc: "Intensive support program for young people transitioning from foster care. Available in multiple states." },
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
        guideId="foster-care-transition"
        guideTitle="Aging Out of Foster Care"
        guideHref="/foster-care/transition"
        hubName="Foster Care Hub"
        accentColor="oklch(0.55 0.15 30)"
    relatedProfessionals={[
      { label: "Independent Living Specialist", searchQuery: "independent living specialist foster youth", description: "Specialists who help foster youth transition to independence" },
      { label: "Youth Mentor", searchQuery: "youth mentor foster care", description: "Mentors who support foster youth aging out of care" },
      { label: "Housing Case Manager", searchQuery: "housing case manager youth", description: "Case managers who help youth find stable housing" },
      { label: "Vocational Counselor (Youth)", searchQuery: "vocational counselor youth", description: "Counselors who help youth with employment and education" },
    ]}
      />
    </HubLayout>
  );
}

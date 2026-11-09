import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Baby, Building2, ExternalLink, CheckCircle, ChevronRight, AlertTriangle, HandHeart, Brain, Stethoscope, GraduationCap, Briefcase, Home as HomeIcon } from "lucide-react";
import SEO from "@/components/SEO";
import FosteringFutureResources from "@/components/FosteringFutureResources";

const FOSTER_NAV: HubNavItem[] = [
  { label: "Foster Care Resource Hub", href: "/foster-care", icon: Home },
  { label: "Becoming a Foster Parent", href: "/foster-care/parents", icon: Heart },
  { label: "Children with Disabilities", href: "/foster-care/children-disabilities", icon: Baby },
  { label: "Financial Support", href: "/foster-care/financial", icon: DollarSign },
  { label: "Agencies & Choosing", href: "/foster-care/agencies", icon: Building2 },
  { label: "Legal Rights", href: "/foster-care/legal", icon: Scale },
  { label: "Aging Out & Transition", href: "/foster-care/transition", icon: BookOpen },
  { label: "Foster-to-Adopt", href: "/foster-care/adoption", icon: Users },
  { label: "International Systems", href: "/foster-care/international", icon: Globe },
  { label: "Support & Respite Care", href: "/foster-care/support", icon: HandHeart },
  { label: "Trauma-Informed Parenting", href: "/foster-care/trauma", icon: Brain },
  { label: "Child Mental Health", href: "/foster-care/mental-health", icon: Stethoscope },
];
const HUB_COLOR = "oklch(0.55 0.15 30)";
const HUB_BG = "oklch(0.98 0.02 30)";

export default function FosterCareTransition() {
  return (
    <>
    <SEO title="Aging Out of Foster Care — Foster Care Resource Hub" description="Resources for youth aging out of foster care — housing, education, employment, and independent living." url="/foster-care/transition" 
        breadcrumbs={[
          { name: "Foster Care Resource Hub", url: "https://abilityvillage.com/foster-care" },
          { name: "Aging Out of Foster Care", url: "https://abilityvillage.com/foster-care/transition" },
        ]}
      />
<HubLayout hubTitle="Aging Out & Transition from Foster Care" hubTagline="Independent living, extended foster care, education vouchers, housing, and support for youth transitioning out of the system" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={BookOpen} navItems={FOSTER_NAV} rootLabel="Foster Care Resource Hub" rootHref="/foster-care">

      <div className="prose prose-gray max-w-none mb-10">
        <p className="text-gray-700 text-lg leading-relaxed">Each year, approximately <strong>20,000 young people "age out" of foster care</strong> in the United States — meaning they leave the system at age 18 (or older in states with extended care) without being reunified with family or adopted. Without support, these young adults face disproportionate rates of homelessness, unemployment, incarceration, and poverty. This guide covers every resource available to help them succeed.</p>
      </div>

      <FosteringFutureResources />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { value: "20,000", label: "Youth age out annually (USA)" },
          { value: "40%", label: "Experience homelessness within 2 years" },
          { value: "50%", label: "Unemployed at age 24" },
          { value: "3%", label: "Earn a college degree" },
        ].map(s => (
          <div key={s.label} className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
            <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
            <div className="text-xs text-gray-500 leading-tight">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Extended Foster Care */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Extended Foster Care (Ages 18–21)</h2>
        <p className="text-gray-600 mb-5">The Fostering Connections Act (2008) allowed states to extend foster care to age 21 with federal funding. Most states now offer extended care. This is one of the most important benefits available to transitioning youth.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-5">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">Who Qualifies for Extended Care</h4>
            <p className="text-sm text-gray-600 mb-3">To remain in extended foster care, youth must meet at least one of these conditions:</p>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Enrolled in high school or GED program", "Enrolled in post-secondary education or vocational training", "Employed at least 80 hours per month", "Participating in a program designed to remove barriers to employment", "Unable to do any of the above due to a medical condition"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">Benefits of Extended Care</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Continued monthly stipend for living expenses", "Continued Medicaid coverage", "Continued case management support", "Access to independent living services", "Continued connection to foster family (if desired)", "More time to develop life skills and stability", "Better outcomes — studies show extended care significantly improves adult outcomes"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}
            </ul>
          </div>
        </div>
        <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
          <div className="flex items-start gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-700"><strong>State Variation:</strong> Not all states have extended care to age 21. Check your state's current policy. Youth must opt in to extended care — they are not automatically enrolled.</p>
          </div>
        </div>
      </section>

      {/* Chafee Program */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>The Chafee Independent Living Program</h2>
        <p className="text-gray-600 mb-5">The John H. Chafee Foster Care Program for Successful Transition to Adulthood provides federal funding to states for independent living services for current and former foster youth.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: GraduationCap, title: "Education & Training Vouchers (ETV)", desc: "Up to $5,000 per year for post-secondary education, vocational training, or job training. Available to youth in foster care and former foster youth up to age 26." },
            { icon: HomeIcon, title: "Housing Assistance", desc: "Transitional housing programs, rental assistance, and housing navigation services. Many states have specific housing programs for former foster youth." },
            { icon: Briefcase, title: "Employment Services", desc: "Job training, resume writing, interview skills, career counseling, and connections to employers who prioritize hiring foster youth." },
            { icon: Brain, title: "Life Skills Training", desc: "Budgeting, cooking, cleaning, time management, healthcare navigation, and other practical skills for independent living." },
            { icon: Users, title: "Mentoring Programs", desc: "Connections to adult mentors who provide guidance, support, and networking opportunities. Research shows mentoring significantly improves outcomes for foster youth." },
            { icon: Heart, title: "Emotional Support", desc: "Mental health services, peer support groups, and connections to other former foster youth who understand the unique challenges of transitioning out of care." },
          ].map(s => (
            <div key={s.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.55 0.15 30 / 0.12)" }}>
                  <s.icon className="h-4 w-4" style={{ color: HUB_COLOR }} />
                </div>
                <h4 className="font-semibold text-sm text-gray-900">{s.title}</h4>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Education Benefits */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Education Benefits for Former Foster Youth</h2>
        <div className="space-y-3">
          {[
            { title: "College Tuition Waivers", desc: "Over 40 states offer free or reduced tuition at public colleges and universities for youth who were in foster care. Eligibility ages and requirements vary by state. This is one of the most underutilized benefits available.", badge: "Most States" },
            { title: "Federal Pell Grant", desc: "Former foster youth who are independent students (which most are) qualify for the maximum Pell Grant ($7,395/year in 2024). File the FAFSA as an independent student — you don't need parental information.", badge: "Federal" },
            { title: "FAFSA Independent Status", desc: "Youth who were in foster care or emancipated minors are automatically considered independent students on the FAFSA, regardless of age. This typically results in significantly more financial aid.", badge: "Financial Aid" },
            { title: "Campus Support Programs", desc: "Many colleges have dedicated programs for foster youth — housing during breaks, emergency funds, priority registration, dedicated advisors, and peer support groups. Search for 'foster youth college program' at your target schools.", badge: "Campus" },
            { title: "Education and Training Vouchers (ETV)", desc: "Up to $5,000/year for post-secondary education or vocational training. Available to youth in foster care and former foster youth up to age 26. Apply through your state's child welfare agency.", badge: "Chafee" },
          ].map(b => (
            <div key={b.title} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="font-semibold text-gray-900 text-sm">{b.title}</h4>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: HUB_COLOR }}>{b.badge}</span>
                </div>
                <p className="text-sm text-gray-600">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Housing */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Housing Resources for Transitioning Youth</h2>
        <p className="text-gray-600 mb-5">Housing instability is the most immediate crisis facing youth who age out of foster care. These resources can help.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "Transitional Living Programs (TLP)", desc: "Supervised housing programs for youth ages 16–21 that provide housing, life skills training, and support services while youth develop independence. Typically 18–24 months." },
            { title: "Rapid Rehousing Programs", desc: "Short-term rental assistance and services to help youth quickly exit homelessness and stabilize in permanent housing. Available through local homeless service providers." },
            { title: "HUD Youth Homelessness Demonstration Program", desc: "Federal program funding local communities to end youth homelessness. Find your local Continuum of Care at hudexchange.info." },
            { title: "Section 8 / Housing Choice Vouchers", desc: "Former foster youth may receive priority for Section 8 vouchers in many jurisdictions. Contact your local housing authority and specifically ask about foster youth priority." },
            { title: "College Housing During Breaks", desc: "Many colleges with foster youth programs offer housing during winter and summer breaks when dorms would otherwise close. Ask about this when evaluating colleges." },
            { title: "Covenant House", desc: "The largest provider of housing and support services for homeless youth in North America. Serves youth up to age 24 in 31 cities across the US, Canada, and Latin America." },
          ].map(h => (
            <div key={h.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{h.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Role of Foster Parents */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>How Foster Parents Can Support Transitioning Youth</h2>
        <p className="text-gray-600 mb-5">The relationship between a foster parent and a transitioning young adult can be life-changing — even after the formal placement ends.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">During the Transition (Ages 14–18)</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Teach practical life skills: cooking, budgeting, laundry, healthcare navigation", "Help them open a bank account and build credit", "Ensure they have all vital documents: birth certificate, Social Security card, state ID", "Connect them with a mentor or supportive adult outside the foster care system", "Discuss their goals and help them create a concrete plan", "Make sure they know about all available benefits and programs", "Attend their transition planning meetings and advocate for comprehensive services"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">After the Placement Ends</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Stay in contact — a simple text or call can make a huge difference", "Offer your home as a safe place during holidays and breaks", "Be a reference for jobs, housing, and college applications", "Help them navigate crises without taking over", "Celebrate their milestones — graduations, first jobs, birthdays", "Connect them with your community and social network", "Be patient — the relationship may be rocky before it becomes stable"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Resources for Transitioning Youth</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "Foster Club", url: "https://fosterclub.com", desc: "Resources, peer support, and advocacy for current and former foster youth." },
            { title: "Youth.gov — Foster Youth Resources", url: "https://youth.gov/youth-topics/foster-youth", desc: "Federal resource hub for foster youth transition programs and benefits." },
            { title: "National Youth in Transition Database", url: "https://www.acf.hhs.gov/cb/data-research/nytd", desc: "Federal data and resources on youth transitioning out of foster care." },
            { title: "Covenant House", url: "https://covenanthouse.org", desc: "Housing and support services for homeless youth up to age 24." },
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

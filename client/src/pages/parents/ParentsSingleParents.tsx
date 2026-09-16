import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Baby, BookOpen, Brain, DollarSign, Heart, Users, Scale, Globe, ExternalLink, CheckCircle, AlertTriangle, Phone, Shield, Clock, ArrowRight, Star } from "lucide-react";
import SEO from "@/components/SEO";
import { Link } from "wouter";

const PARENTS_NAV: HubNavItem[] = [
  { label: "Parents Resource Hub", href: "/parents", icon: Home },
  { label: "Newly Diagnosed", href: "/parents/newly-diagnosed", icon: Baby },
  { label: "School & IEP Rights", href: "/parents/school-rights", icon: BookOpen },
  { label: "Therapy Guide", href: "/parents/therapy", icon: Brain },
  { label: "Financial Resources", href: "/parents/financial", icon: DollarSign },
  { label: "Emotional Support", href: "/parents/emotional", icon: Heart },
  { label: "Sibling Support", href: "/parents/siblings", icon: Users },
  { label: "Single Parents", href: "/parents/single-parents", icon: Scale },
  { label: "International Resources", href: "/parents/international", icon: Globe },
];

const HUB_COLOR = "oklch(0.55 0.15 140)";
const HUB_BG = "oklch(0.97 0.02 140)";

const FINANCIAL_BENEFITS = [
  {
    title: "SSI (Supplemental Security Income)",
    amount: "Up to $943/month (2024)",
    desc: "Your child may qualify for SSI if they have a disability and your household income is limited. As a single parent, only your income is counted — not a second parent's — which often makes it easier to qualify. Apply at ssa.gov or call 1-800-772-1213.",
    link: "https://www.ssa.gov/ssi/",
    tag: "Federal",
  },
  {
    title: "Medicaid / CHIP",
    amount: "Full health coverage",
    desc: "Single-parent households with lower incomes often qualify for free or low-cost Medicaid for their child. CHIP covers children in families that earn too much for Medicaid but can't afford private insurance. Apply at healthcare.gov or your state Medicaid office.",
    link: "https://www.healthcare.gov/medicaid-chip/",
    tag: "Federal",
  },
  {
    title: "SNAP (Food Stamps)",
    amount: "Avg. $230/month per person",
    desc: "Single parents with limited income often qualify for SNAP food assistance. Having a child with a disability may increase your benefit amount. Apply at your local SNAP office or benefits.gov.",
    link: "https://www.fns.usda.gov/snap/recipient/eligibility",
    tag: "Federal",
  },
  {
    title: "TANF (Temporary Assistance for Needy Families)",
    amount: "Varies by state ($200–$900/month)",
    desc: "Cash assistance for single parents with children. Eligibility and amounts vary by state. Contact your state's Department of Social Services. Single parents of children with disabilities may qualify for extended benefits.",
    link: "https://www.acf.hhs.gov/ofa/programs/tanf",
    tag: "Federal",
  },
  {
    title: "Child Support Enforcement",
    amount: "Varies",
    desc: "If the other parent is not paying child support, your state's child support enforcement agency can help. Child support payments do not reduce SSI benefits for your child. Contact your state's IV-D agency.",
    link: "https://www.acf.hhs.gov/css",
    tag: "Legal Right",
  },
  {
    title: "Head Start / Early Head Start",
    amount: "Free early education",
    desc: "Free comprehensive early childhood education, health, nutrition, and parent involvement services for low-income families. Children with disabilities receive priority enrollment. Find a program at eclkc.ohs.acf.hhs.gov.",
    link: "https://eclkc.ohs.acf.hhs.gov/",
    tag: "Education",
  },
  {
    title: "LIHEAP (Energy Assistance)",
    amount: "Avg. $500/year",
    desc: "Low Income Home Energy Assistance Program helps with heating and cooling bills. Single parents with children with disabilities may receive priority. Apply through your local community action agency.",
    link: "https://www.acf.hhs.gov/ocs/programs/liheap",
    tag: "Federal",
  },
  {
    title: "WIC (Women, Infants, Children)",
    amount: "Food vouchers + support",
    desc: "If your child is under 5, you may qualify for WIC nutritional support. WIC provides food vouchers, nutrition education, and breastfeeding support. Children with disabilities or special dietary needs receive additional support.",
    link: "https://www.fns.usda.gov/wic",
    tag: "Federal",
  },
];

const RESPITE_OPTIONS = [
  { title: "ARCH National Respite Network", desc: "Find respite care in your state through the ARCH National Respite Locator. Many programs offer free or subsidized respite for single parents.", link: "https://archrespite.org/respitelocator" },
  { title: "Medicaid HCBS Waiver Respite", desc: "If your child has a Medicaid waiver, respite care is often a covered service. Contact your child's waiver coordinator to add respite to their service plan.", link: "https://www.medicaid.gov/medicaid/home-community-based-services/index.html" },
  { title: "LIFESPAN Respite Care Program", desc: "Federal grants fund state LIFESPAN Respite programs that help caregivers access and coordinate respite services. Find your state program at archrespite.org.", link: "https://archrespite.org/lifespan-respite-care-program" },
  { title: "Easter Seals Respite", desc: "Easter Seals provides respite care in many communities. Contact your local Easter Seals chapter for availability and eligibility.", link: "https://www.easterseals.com" },
  { title: "The Arc Respite Programs", desc: "Many Arc chapters offer respite care, sibling programs, and family support services. Find your local Arc at thearc.org.", link: "https://thearc.org" },
  { title: "Faith-Based Respite", desc: "Many churches, synagogues, and mosques offer respite programs or can connect you with volunteers. Ask your local religious community about disability ministry programs.", link: "https://www.joni.com/ministry-resources/church-and-disability" },
];

const LEGAL_RIGHTS = [
  { right: "FMLA (Family and Medical Leave Act)", desc: "If you work for an employer with 50+ employees, you're entitled to 12 weeks of unpaid, job-protected leave per year for your child's serious health condition. You can take it intermittently — a few hours at a time for therapy appointments." },
  { right: "ADA Reasonable Accommodations at Work", desc: "If you have a disability yourself, your employer must provide reasonable accommodations. If you're a caregiver, some courts have found that caregiver discrimination (being treated differently because you care for a disabled person) may violate the ADA." },
  { right: "IDEA (Individuals with Disabilities Education Act)", desc: "Your child has the right to a Free Appropriate Public Education (FAPE) in the Least Restrictive Environment (LRE). You have the right to participate in all IEP meetings, review all records, and request independent evaluations." },
  { right: "Section 504 of the Rehabilitation Act", desc: "If your child doesn't qualify for special education under IDEA, they may still be protected under Section 504, which requires schools to provide accommodations for students with disabilities." },
  { right: "Child Support and Disability Benefits", desc: "Child support payments do not reduce your child's SSI benefits. If the other parent is not paying, contact your state's child support enforcement agency — they can garnish wages, intercept tax refunds, and suspend licenses." },
  { right: "Guardianship Planning", desc: "As a single parent, planning for guardianship is especially urgent. If something happens to you, who will care for your child? Create a will, designate a guardian, and consider a Special Needs Trust to protect your child's benefits." },
];

const EMOTIONAL_SUPPORT = [
  { title: "Single Mothers of Children with Disabilities (Facebook Group)", desc: "Large, active community of single mothers sharing experiences, advice, and support.", link: "https://www.facebook.com/groups/singlemothersofchildrenwithdisabilities" },
  { title: "Special Needs Alliance", desc: "Network of attorneys specializing in special needs planning. Many offer free consultations for single parents.", link: "https://www.specialneedsalliance.org" },
  { title: "Parent to Parent USA", desc: "Matches parents of children with disabilities with trained parent volunteers who have a child with a similar disability.", link: "https://www.p2pusa.org" },
  { title: "NAMI (National Alliance on Mental Illness)", desc: "Support groups and resources for parents dealing with their own mental health challenges while caregiving.", link: "https://www.nami.org" },
  { title: "Caregiver Action Network", desc: "Resources and community for family caregivers, including single parents.", link: "https://www.caregiveraction.org" },
  { title: "Therapy for Caregivers", desc: "Many therapists specialize in caregiver burnout and parenting children with disabilities. Open Path Collective offers therapy at $30–$80/session for those who can't afford full rates.", link: "https://openpathcollective.org" },
];

const PLANNING_STEPS = [
  { step: 1, title: "Create a will and designate a guardian immediately", desc: "As a single parent, this is the most urgent planning step. Without a will naming a guardian, a court will decide who raises your child if something happens to you. This may not be the person you would choose. Consult a special needs attorney." },
  { step: 2, title: "Establish a Special Needs Trust (SNT)", desc: "An SNT protects your child's inheritance without disqualifying them from SSI and Medicaid. Assets left directly to a person with a disability can disqualify them from benefits. An SNT holds the money for their benefit without counting as their asset." },
  { step: 3, title: "Write a Letter of Intent", desc: "A Letter of Intent is a detailed document describing your child's daily routines, medical needs, preferences, and what makes them happy. It's not legally binding but is invaluable for future caregivers. Use our interactive Letter of Intent builder." },
  { step: 4, title: "Apply for HCBS waiver waitlists now", desc: "Housing and support service waitlists can be 5–15 years long. Apply as early as possible through your state's developmental disability agency, even if your child is young." },
  { step: 5, title: "Build your support network intentionally", desc: "Identify 3–5 people who could step in for your child in an emergency. Talk to them explicitly about your child's needs. Consider a 'circle of support' — a group of people committed to your child's wellbeing." },
  { step: 6, title: "Review and update your plan annually", desc: "Your child's needs change. Your financial situation changes. Review your will, SNT, Letter of Intent, and benefit applications every year — especially after major life events." },
];

const QUICK_WINS = [
  "Call 211 today — they can connect you with local emergency assistance, food banks, and respite care",
  "Apply for SSI for your child at ssa.gov — even if you think you earn too much, apply and let SSA decide",
  "Request an IEP meeting if your child's school isn't meeting their needs — you have the right to call one at any time",
  "Ask your child's pediatrician for a referral to a social worker — they know local resources you don't",
  "Join a single parent support group online — you don't have to figure this out alone",
  "Set up a free consultation with a special needs attorney — many offer 30-minute free consultations",
  "Apply for Medicaid waiver waitlists through your state's DD agency — the sooner you're on the list, the better",
  "Check if your employer offers an Employee Assistance Program (EAP) — many include free counseling and legal consultations",
];

export default function ParentsSingleParents() {
  return (
    <>
      <SEO
        title="Single Parents of Children with Disabilities"
        description="Comprehensive guide for single parents raising children with disabilities — financial benefits, respite care, legal rights, future planning, and emotional support."
        url="/parents/single-parents"
        breadcrumbs={[
          { name: "Parents Resource Hub", url: "https://abilityvillage.com/parents" },
          { name: "Single Parent Resources", url: "https://abilityvillage.com/parents/single-parents" },
        ]}
      />
      <HubLayout
        hubTitle="Single Parents of Children with Disabilities"
        hubTagline="You're doing the work of two parents. Here's every resource, benefit, and support network available to you."
        hubColor={HUB_COLOR}
        hubBg={HUB_BG}
        hubIcon={Heart}
        navItems={PARENTS_NAV}
        rootLabel="Parents Resource Hub"
        rootHref="/parents"
      >
        {/* URGENT CALLOUT */}
        <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-6 mb-10">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-amber-900 text-lg mb-2">If You Haven't Done These Yet — Do Them This Week</h3>
              <p className="text-sm text-amber-800 mb-4">Single parents of children with disabilities face unique urgency around planning. These three steps are the most critical:</p>
              <div className="grid sm:grid-cols-3 gap-3">
                {[
                  { num: "1", title: "Write a will & name a guardian", desc: "Without this, a court decides who raises your child" },
                  { num: "2", title: "Apply for SSI for your child", desc: "Up to $943/month — many single parents qualify" },
                  { num: "3", title: "Get on HCBS waiver waitlists", desc: "Waitlists are 5–15 years — apply today" },
                ].map(({ num, title, desc }) => (
                  <div key={num} className="bg-white rounded-xl p-4 border border-amber-200">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold text-white mb-2" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>{num}</div>
                    <div className="font-bold text-sm text-gray-900 mb-1">{title}</div>
                    <div className="text-xs text-gray-600">{desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* STATS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {[
            { stat: "1 in 4", label: "Single mothers live in poverty — higher when raising a child with a disability" },
            { stat: "60%", label: "Of single parents of children with disabilities report caregiver burnout" },
            { stat: "$943/mo", label: "Maximum SSI benefit your child may qualify for (2024)" },
            { stat: "12 weeks", label: "FMLA unpaid leave you're entitled to for your child's medical needs" },
          ].map(({ stat, label }) => (
            <div key={label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
              <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR }}>{stat}</div>
              <div className="text-xs text-gray-500 leading-tight">{label}</div>
            </div>
          ))}
        </div>

        {/* FINANCIAL BENEFITS */}
        <section className="mb-14">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-1 w-8 rounded-full" style={{ backgroundColor: HUB_COLOR }} />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Money & Benefits</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Financial Benefits for Single Parents</h2>
            <p className="text-gray-600 text-sm max-w-2xl">As a single parent, you may qualify for more benefits than you realize. Many programs give priority to single-parent households. Apply for everything you might qualify for — the worst they can say is no.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {FINANCIAL_BENEFITS.map(({ title, amount, desc, link, tag }) => (
              <a key={title} href={link} target="_blank" rel="noopener noreferrer" className="group p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-gray-900 text-sm group-hover:text-green-700 transition-colors leading-snug pr-2">{title}</h3>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0" style={{ backgroundColor: HUB_BG, color: HUB_COLOR }}>{tag}</span>
                </div>
                <div className="text-xs font-bold text-green-700 mb-2">{amount}</div>
                <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
              </a>
            ))}
          </div>
        </section>

        {/* RESPITE CARE */}
        <section className="mb-14">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-1 w-8 rounded-full" style={{ backgroundColor: HUB_COLOR }} />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Respite Care</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Finding Respite Care as a Single Parent</h2>
            <p className="text-gray-600 text-sm max-w-2xl">Respite care — temporary relief from caregiving — is not a luxury. It's a necessity. Without a second parent to share the load, finding regular respite is critical to your wellbeing and your ability to keep caring for your child.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {RESPITE_OPTIONS.map(({ title, desc, link }) => (
              <a key={title} href={link} target="_blank" rel="noopener noreferrer" className="group p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all">
                <h3 className="font-bold text-sm text-gray-900 group-hover:text-green-700 transition-colors mb-2">{title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
              </a>
            ))}
          </div>
          <div className="mt-5 p-5 rounded-2xl" style={{ backgroundColor: HUB_BG }}>
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />
              <div>
                <h3 className="font-bold text-gray-900 mb-1">You Cannot Pour from an Empty Cup</h3>
                <p className="text-sm text-gray-600">Caregiver burnout is real and serious. Single parents of children with disabilities have significantly higher rates of depression, anxiety, and physical health problems than two-parent families. Seeking respite is not selfish — it's essential for your child's wellbeing too. If you're in crisis, call 988 (Suicide & Crisis Lifeline) or text HOME to 741741 (Crisis Text Line).</p>
              </div>
            </div>
          </div>
        </section>

        {/* LEGAL RIGHTS */}
        <section className="mb-14">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-1 w-8 rounded-full" style={{ backgroundColor: HUB_COLOR }} />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Know Your Rights</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Legal Rights for Single Parents</h2>
            <p className="text-gray-600 text-sm max-w-2xl">You have more legal protections than you may know. Understanding these rights can protect your job, your child's education, and your family's financial security.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {LEGAL_RIGHTS.map(({ right, desc }) => (
              <div key={right} className="p-5 rounded-2xl bg-white border border-gray-100 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Scale className="h-4 w-4 flex-shrink-0" style={{ color: HUB_COLOR }} />
                  <h3 className="font-bold text-sm text-gray-900">{right}</h3>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FUTURE PLANNING */}
        <section className="mb-14">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-1 w-8 rounded-full" style={{ backgroundColor: HUB_COLOR }} />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Future Planning</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Planning for Your Child's Future as a Single Parent</h2>
            <p className="text-gray-600 text-sm max-w-2xl">Without a second parent, planning for your child's future is more urgent. These steps can give you peace of mind and protect your child no matter what happens.</p>
          </div>
          <div className="space-y-4">
            {PLANNING_STEPS.map(({ step, title, desc }) => (
              <div key={step} className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-gray-100 shadow-sm">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-lg font-bold text-white" style={{ backgroundColor: HUB_COLOR }}>{step}</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <Link href="/plan-ahead" className="group p-5 rounded-2xl border-2 border-gray-200 hover:border-green-300 bg-white hover:shadow-md transition-all">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="h-5 w-5" style={{ color: HUB_COLOR }} />
                <h3 className="font-bold text-gray-900 group-hover:text-green-700 transition-colors">Planning Ahead Guide</h3>
              </div>
              <p className="text-sm text-gray-600">Comprehensive guide to SNTs, guardianship, Letter of Intent, ABLE accounts, and housing waitlists.</p>
            </Link>
            <Link href="/iep-prep" className="group p-5 rounded-2xl border-2 border-gray-200 hover:border-green-300 bg-white hover:shadow-md transition-all">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="h-5 w-5" style={{ color: HUB_COLOR }} />
                <h3 className="font-bold text-gray-900 group-hover:text-green-700 transition-colors">IEP Meeting Prep Wizard</h3>
              </div>
              <p className="text-sm text-gray-600">Prepare for your child's IEP meeting with our step-by-step wizard — especially important when attending alone.</p>
            </Link>
          </div>
        </section>

        {/* EMOTIONAL SUPPORT */}
        <section className="mb-14">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-1 w-8 rounded-full" style={{ backgroundColor: HUB_COLOR }} />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Community & Support</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Emotional Support & Community</h2>
            <p className="text-gray-600 text-sm max-w-2xl">Isolation is one of the biggest challenges for single parents of children with disabilities. These organizations and communities can help you feel less alone.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {EMOTIONAL_SUPPORT.map(({ title, desc, link }) => (
              <a key={title} href={link} target="_blank" rel="noopener noreferrer" className="group p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all">
                <h3 className="font-bold text-sm text-gray-900 group-hover:text-green-700 transition-colors mb-2">{title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
              </a>
            ))}
          </div>
        </section>

        {/* QUICK WINS */}
        <section className="mb-10">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-1 w-8 rounded-full" style={{ backgroundColor: HUB_COLOR }} />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Take Action Now</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>8 Things You Can Do This Week</h2>
            <p className="text-gray-600 text-sm max-w-2xl">Small steps that can make a big difference. Pick one and do it today.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {QUICK_WINS.map((tip, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-white border border-gray-100 shadow-sm">
                <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-white" style={{ backgroundColor: HUB_COLOR }}>{i + 1}</div>
                <p className="text-sm text-gray-700 leading-relaxed">{tip}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CRISIS RESOURCES */}
        <div className="rounded-2xl border-2 border-red-100 bg-red-50 p-6 mb-10">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Phone className="h-5 w-5 text-red-600" /> If You're in Crisis
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { name: "988 Suicide & Crisis Lifeline", number: "Call or text 988", desc: "24/7 support for mental health crises, including caregiver burnout" },
              { name: "Crisis Text Line", number: "Text HOME to 741741", desc: "Free, 24/7 crisis counseling via text message" },
              { name: "National Domestic Violence Hotline", number: "1-800-799-7233", desc: "If you're in an unsafe situation — confidential support 24/7" },
              { name: "211 (USA)", number: "Dial 211", desc: "Local emergency assistance, food, housing, and childcare resources" },
            ].map(c => (
              <div key={c.name} className="bg-white rounded-xl p-4 shadow-sm">
                <h4 className="font-semibold text-gray-900 text-sm mb-1">{c.name}</h4>
                <p className="text-lg font-bold mb-1" style={{ color: "oklch(0.55 0.20 27)" }}>{c.number}</p>
                <p className="text-xs text-gray-500">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* AFFILIATE BOOKS */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Books for Single Parents</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: "The Explosive Child", author: "Ross W. Greene", desc: "Collaborative problem-solving approach for children with challenging behaviors. Essential for parents managing alone.", asin: "B00ACJQBP2" },
              { title: "Wrightslaw: From Emotions to Advocacy", author: "Pam Wright & Pete Wright", desc: "The complete guide to special education law and IEP advocacy — critical for single parents navigating schools alone.", asin: "1892320169" },
              { title: "The Special Needs Planning Guide", author: "John Nadworny & Cynthia Haddad", desc: "Step-by-step guide to financial and life planning for families of children with disabilities.", asin: "1557669430" },
              { title: "Raising a Child with Autism", author: "Shira Richman", desc: "Practical strategies for parents, including single parents, raising children on the autism spectrum.", asin: "1853029661" },
              { title: "No More Meltdowns", author: "Jed Baker", desc: "Positive strategies for managing and preventing out-of-control behavior — practical for solo parenting.", asin: "1932565221" },
              { title: "The Caregiver's Survival Handbook", author: "Alexis Abramson", desc: "Self-care and practical strategies for caregivers who are doing it all themselves.", asin: "0399529780" },
            ].map(({ title, author, desc, asin }) => (
              <a key={asin} href={`https://www.amazon.com/dp/${asin}?tag=specialnee06a-20`} target="_blank" rel="noopener noreferrer" className="group p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center gap-1 mb-2">
                  {[1,2,3,4,5].map(s => <Star key={s} className="h-3 w-3 fill-amber-400 text-amber-400" />)}
                </div>
                <h3 className="font-bold text-sm text-gray-900 group-hover:text-green-700 transition-colors mb-1">{title}</h3>
                <p className="text-xs text-gray-500 mb-2">{author}</p>
                <p className="text-xs text-gray-600 leading-relaxed mb-3">{desc}</p>
                <span className="text-xs font-semibold text-white px-3 py-1.5 rounded-lg" style={{ backgroundColor: HUB_COLOR }}>View on Amazon →</span>
              </a>
            ))}
          </div>
        </section>
      </HubLayout>
    </>
  );
}

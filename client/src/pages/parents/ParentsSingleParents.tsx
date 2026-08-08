import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Baby, BookOpen, Brain, DollarSign, Heart, Users, Scale, Globe, ExternalLink, CheckCircle, ChevronRight } from "lucide-react";
import SEO from "@/components/SEO";

const PARENTS_NAV: HubNavItem[] = [
  { label: "Parents Hub", href: "/parents", icon: Home },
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

export default function ParentsSingleParents() {
  return (
    <>
    <SEO title="Single Parent Resources — Parents Hub" description="Resources for single parents of children with disabilities — financial support, respite care, and community." url="/parents/single-parents" 
        breadcrumbs={[
          { name: "Parents Hub", url: "https://abilityvillage.com/parents" },
          { name: "Single Parent Resources", url: "https://abilityvillage.com/parents/single-parents" },
        ]}
      />
<HubLayout hubTitle="Single Parent Resources" hubTagline="Navigating disability parenting alone — benefits, support networks, respite care, and practical strategies" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Scale} navItems={PARENTS_NAV} rootLabel="Parents Hub" rootHref="/parents">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Financial Support for Single Parents</h2>
        <p className="text-gray-600 mb-5">Single parents often qualify for additional benefits.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="SSI for Your Child" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">SSI for Your Child</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If your child has a disability and your family income is limited, your child may qualify for SSI. As a single parent, your income is the only income counted — which may make it easier to qualify.</p>
            </div>
            <div key="Medicaid and CHIP" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicaid and CHIP</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Single-parent households often qualify for Medicaid or CHIP for their child. Apply through your state's Medicaid office or healthcare.gov.</p>
            </div>
            <div key="SNAP and WIC" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">SNAP and WIC</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Food assistance programs that can significantly reduce food costs. Apply through your state's social services office.</p>
            </div>
            <div key="Child Support" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Child Support</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If you receive child support, it may affect SSI eligibility. Consult with a benefits counselor to understand the interaction.</p>
            </div>
            <div key="Head Start / Early Head Start" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Head Start / Early Head Start</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free early childhood education and care for income-eligible families. Includes children with disabilities. Contact your local Head Start program.</p>
            </div>
            <div key="Childcare Subsidies" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Childcare Subsidies</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many states provide childcare subsidies for low-income families. Some have special provisions for children with disabilities. Contact your state's childcare agency.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Building Your Support Network</h2>
        <p className="text-gray-600 mb-5">Single parents need a village.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Family and Friends" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Family and Friends</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Be specific about what you need. 'Can you watch the kids for 3 hours on Saturday so I can sleep?' is more effective than 'I could use some help.'</p>
            </div>
            <div key="Parent Support Groups" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Parent Support Groups</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Connecting with other parents — especially other single parents of children with disabilities — provides practical advice and emotional support.</p>
            </div>
            <div key="Faith Communities" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Faith Communities</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many faith communities provide practical support including childcare, meals, and transportation. Even if you're not religious, some communities welcome all families.</p>
            </div>
            <div key="Respite Care Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Respite Care Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many states have respite care programs specifically for single parents or families in crisis. Ask your case manager or contact your state's DD agency.</p>
            </div>
            <div key="Online Communities" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Online Communities</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Online support groups are available 24/7 — important for parents who can't easily leave home for in-person meetings.</p>
            </div>
            <div key="Disability-Specific Organizations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability-Specific Organizations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many diagnosis-specific organizations (Autism Society, United Cerebral Palsy, etc.) have local chapters that provide support and resources.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Practical Strategies</h2>
        <p className="text-gray-600 mb-5">Making it work day to day.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Build Systems" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Build Systems</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Create routines and systems that reduce decision fatigue. Meal planning, medication schedules, and consistent routines reduce the cognitive load of single parenting.</p>
            </div>
            <div key="Prioritize Ruthlessly" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Prioritize Ruthlessly</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You cannot do everything. Identify the 3-5 things that matter most for your child's wellbeing and focus your energy there. Let the rest go.</p>
            </div>
            <div key="Use Technology" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Use Technology</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Telehealth appointments, online IEP meetings, and digital communication with providers can save significant time and transportation costs.</p>
            </div>
            <div key="Know Your Legal Rights" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Know Your Legal Rights</h4>
              <p className="text-xs text-gray-500 leading-relaxed">As a single parent, you have full rights to participate in IEP meetings, access records, and make educational decisions for your child.</p>
            </div>
            <div key="Plan for Emergencies" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Plan for Emergencies</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Have a plan for who will care for your child if you are ill or unavailable. Identify at least 2-3 backup caregivers who understand your child's needs.</p>
            </div>
            <div key="Take Care of Yourself" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Take Care of Yourself</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You are the only parent your child has. Your health and wellbeing are not optional — they are essential to your child's wellbeing.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

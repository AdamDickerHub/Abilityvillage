// Parents: Financial Resources Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, BookOpen, DollarSign, Brain, Users, Globe, Baby, Scale, ExternalLink, CheckCircle, ChevronRight } from "lucide-react";
import GuideActions from "@/components/GuideActions";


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

export default function ParentsFinancial() {
  return (
    <HubLayout hubTitle="Financial Resources for Parents" hubTagline="SSI for children, Medicaid waivers, tax credits, grants, and disability-related financial planning" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={DollarSign} navItems={PARENTS_NAV} rootLabel="Parents Hub" rootHref="/parents">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Raising a child with a disability is significantly more expensive than raising a typically developing child — studies estimate the additional lifetime cost at <strong>$1-3 million</strong> depending on the disability. But there are substantial financial resources available that many families don't know about. This guide covers every major financial support program for families of children with disabilities.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Supplemental Security Income (SSI) for Children</h2>
        <p className="text-gray-700 mb-4">Children with disabilities may qualify for SSI — a monthly cash payment from Social Security. The maximum SSI payment for a child in 2024 is <strong>$943/month</strong>.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Eligibility Requirements</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["Child must be under 18 (or under 22 if still in school)", "Must have a physical or mental condition that severely limits activities", "Condition must be expected to last at least 12 months or result in death", "Family income and resources must be below SSA limits", "Must be a US citizen or qualified alien"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">What SSI Provides</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["Monthly cash payment (up to $943/month in 2024)", "Automatic Medicaid eligibility in most states", "Access to state-specific additional benefits", "Continued eligibility review — report changes promptly", "At age 18, child is re-evaluated under adult disability rules"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
          </div>
        </div>
        <p className="text-sm text-gray-600"><strong>To apply:</strong> Call Social Security at 1-800-772-1213 or visit SSA.gov. Bring medical records, school records, and financial information. The process takes 3-6 months — apply as early as possible.</p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Medicaid Home and Community-Based Services (HCBS) Waivers</h2>
        <p className="text-gray-700 mb-4">Medicaid HCBS waivers fund services that help children with disabilities live in their homes and communities rather than institutions. These waivers cover services that regular Medicaid doesn't — including respite care, behavioral support, assistive technology, home modifications, and more.</p>
        <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm mb-4">
          <h4 className="font-semibold text-gray-900 mb-2">Common Waiver Services</h4>
          <div className="grid sm:grid-cols-2 gap-2">
            {["Respite care (in-home and out-of-home)", "Personal care assistance", "Behavioral support services", "Assistive technology and equipment", "Home modifications (ramps, grab bars, lifts)", "Specialized therapies not covered by regular Medicaid", "Day programs and community activities", "Transportation to services", "Family training and support", "Crisis intervention services"].map(s => (
              <div key={s} className="flex items-start gap-2 text-sm text-gray-600"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{s}</div>
            ))}
          </div>
        </div>
        <p className="text-sm text-gray-600"><strong>Important:</strong> Most waivers have waiting lists — some are years long. Apply as early as possible, even before you think you need the services. Contact your state's Medicaid agency or developmental disabilities agency to apply.</p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Tax Benefits for Families</h2>
        <div className="space-y-3">
          {[
            { name: "Medical Expense Deduction", desc: "You can deduct medical expenses exceeding 7.5% of your adjusted gross income. For families of children with disabilities, this can include therapy, medical equipment, home modifications, special schools, and more." },
            { name: "Child and Dependent Care Credit", desc: "Credit for childcare expenses while you work or look for work. For a child with disabilities, there is no age limit (unlike the standard age 13 limit)." },
            { name: "ABLE Account", desc: "Tax-advantaged savings account for people with disabilities (including children). Up to $18,000/year can be contributed without affecting SSI eligibility. Funds can be used for disability-related expenses." },
            { name: "Special Needs Trust", desc: "A legal trust that holds assets for a person with a disability without affecting their eligibility for SSI and Medicaid. Essential for families who receive inheritances or settlements." },
          ].map(t => (
            <div key={t.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{t.name}</h4>
              <p className="text-sm text-gray-600">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Grants for Families</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "Family Voices", url: "familyvoices.org", desc: "Connects families to financial assistance programs and grants for children with special health care needs." },
            { name: "Patient Advocate Foundation", url: "patientadvocate.org", desc: "Financial assistance for families dealing with chronic illness and disability. Copay relief and access to assistance programs." },
            { name: "Variety — The Children's Charity", url: "variety.org", desc: "Grants for mobility equipment, adaptive technology, and other needs for children with disabilities." },
            { name: "United Healthcare Children's Foundation", url: "uhccf.org", desc: "Medical grants for children with disabilities whose health insurance doesn't cover needed services." },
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
        guideId="parents-financial-resources"
        guideTitle="Financial Resources for Parents"
        guideHref="/parents/financial"
        hubName="Parents Hub"
        accentColor="oklch(0.55 0.15 140)"
    relatedProfessionals={[
      { label: "Special Needs Financial Planner", searchQuery: "special needs financial planner", description: "Financial planners specializing in disability planning" },
      { label: "Special Needs Attorney", searchQuery: "special needs attorney trust", description: "Attorneys who set up special needs trusts" },
      { label: "SSI Benefits Counselor", searchQuery: "SSI benefits counselor disability", description: "Counselors who help families access SSI and Medicaid" },
      { label: "Medicaid Waiver Specialist", searchQuery: "Medicaid waiver specialist", description: "Specialists who help families access waiver programs" },
    ]}
      />
    </HubLayout>
  );
}

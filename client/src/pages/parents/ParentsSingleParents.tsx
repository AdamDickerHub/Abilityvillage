// Parents: Single Parents Hub Page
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

export default function ParentsSingleParents() {
  return (
    <HubLayout hubTitle="Single Parents" hubTagline="Resources, respite, legal rights, financial support, and community for single parents of children with disabilities" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Scale} navItems={PARENTS_NAV} rootLabel="Parents Hub" rootHref="/parents">
      <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5 mb-8">
        <p className="text-teal-800 text-sm leading-relaxed"><strong>You are doing one of the hardest jobs in the world — and you're doing it alone.</strong> Single parents of children with disabilities face extraordinary challenges, but there are resources specifically designed to help. You don't have to do this alone.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Financial Resources for Single Parents</h2>
        <div className="space-y-3 mb-4">
          {[
            { name: "Child Support", desc: "If your child has another parent, child support is a legal right. Contact your state's child support enforcement agency for help establishing and collecting child support. Disability-related expenses can be factored into support calculations." },
            { name: "Head of Household Tax Status", desc: "Single parents who pay more than half the cost of maintaining a home for a qualifying child can file as Head of Household, which provides a higher standard deduction and lower tax rates." },
            { name: "Child and Dependent Care Credit", desc: "Single parents who pay for childcare while working can claim this credit. For a child with disabilities, there is no age limit." },
            { name: "SNAP (Food Stamps)", desc: "Single-parent families with low income may qualify for SNAP food assistance. Apply through your state's social services agency." },
            { name: "TANF (Temporary Assistance for Needy Families)", desc: "Cash assistance for low-income families with children. Contact your state's social services agency." },
            { name: "Medicaid and CHIP", desc: "Low-income single parents and their children may qualify for Medicaid or CHIP health coverage. Apply through your state's Medicaid agency or Healthcare.gov." },
          ].map(r => (
            <div key={r.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{r.name}</h4>
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Respite Care for Single Parents</h2>
        <p className="text-gray-700 mb-4">Respite care is especially critical for single parents who have no built-in backup. Without breaks, burnout is inevitable. Here's how to find respite:</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "Medicaid HCBS Waiver Respite", desc: "If your child qualifies for a Medicaid waiver, respite care is often a covered service. Apply for the waiver as early as possible — waiting lists can be years long." },
            { name: "ARCH National Respite Network", url: "archrespite.org", desc: "Connects families to respite resources in their area. Includes a respite locator tool." },
            { name: "Lifespan Respite Programs", desc: "Many states have Lifespan Respite programs that fund respite care for families who don't qualify for Medicaid waivers. Contact your state's respite coalition." },
            { name: "Faith Community Respite", desc: "Many churches, synagogues, and mosques offer respite care programs. Ask your local faith community." },
            { name: "Volunteer Respite", desc: "Organizations like Volunteers of America and local disability organizations sometimes provide volunteer respite care." },
            { name: "Reciprocal Respite", desc: "Connect with other special needs parents and take turns providing respite for each other. Parent support groups are a good place to find reciprocal respite partners." },
          ].map(r => (
            <div key={r.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{r.name}</h4>
              {r.url && <p className="text-xs text-gray-500 mb-1">{r.url}</p>}
              <p className="text-xs text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Legal Protections and Planning</h2>
        <div className="space-y-3">
          {[
            { title: "Guardianship Planning", desc: "As a single parent, it's critical to designate a guardian for your child in your will — someone who understands your child's disability and is prepared to care for them if something happens to you." },
            { title: "Letter of Intent", desc: "A non-legal document that describes your child's needs, preferences, routines, and care requirements. Essential for any future caregiver or guardian." },
            { title: "Special Needs Trust", desc: "A legal trust that holds assets for your child without affecting their SSI and Medicaid eligibility. Consult a special needs attorney to set one up." },
            { title: "ABLE Account", desc: "Tax-advantaged savings account for your child's disability-related expenses. Can be used alongside SSI without affecting eligibility." },
          ].map(l => (
            <div key={l.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{l.title}</h4>
              <p className="text-sm text-gray-600">{l.desc}</p>
            </div>
          ))}
        </div>
      </section>
          <GuideActions
        guideId="parents-single-parents"
        guideTitle="Single Parents Guide"
        guideHref="/parents/single-parents"
        hubName="Parents Hub"
        accentColor="oklch(0.55 0.15 140)"
    relatedProfessionals={[
      { label: "Social Worker (Family Support)", searchQuery: "social worker family support single parent", description: "Social workers who help single parents access resources" },
      { label: "Respite Care Provider", searchQuery: "respite care provider children", description: "Providers offering relief care for single parents" },
      { label: "Special Needs Attorney", searchQuery: "special needs attorney guardianship", description: "Attorneys who help with guardianship planning" },
      { label: "Benefits Counselor", searchQuery: "benefits counselor SSI Medicaid", description: "Counselors who help single parents access financial benefits" },
    ]}
      />
    </HubLayout>
  );
}

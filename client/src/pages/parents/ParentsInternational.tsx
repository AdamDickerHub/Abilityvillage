import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Baby, BookOpen, Brain, DollarSign, Heart, Users, Scale, Globe, ExternalLink, CheckCircle, ChevronRight } from "lucide-react";
import SEO from "@/components/SEO";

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

export default function ParentsInternational() {
  return (
    <>
    <SEO title="International Parent Resources — Parents Resource Hub" description="Parenting a child with a disability in Canada, UK, Australia, and globally." url="/parents/international" 
        breadcrumbs={[
          { name: "Parents Resource Hub", url: "https://abilityvillage.com/parents" },
          { name: "International Parent Resources", url: "https://abilityvillage.com/parents/international" },
        ]}
      />
<HubLayout hubTitle="International Resources for Parents" hubTagline="Support systems for parents of children with disabilities in Canada, UK, Australia, and around the world" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Globe} navItems={PARENTS_NAV} rootLabel="Parents Resource Hub" rootHref="/parents">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇨🇦 Canada</h2>
        <p className="text-gray-600 mb-5">Resources for Canadian families.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Disability Tax Credit (DTC)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability Tax Credit (DTC)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">A non-refundable tax credit that reduces the amount of income tax you may have to pay. Can be transferred to a supporting family member. Apply through the CRA.</p>
            </div>
            <div key="Canada Child Benefit (CCB) — Disability Supplement" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Canada Child Benefit (CCB) — Disability Supplement</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Additional monthly payments for families caring for children with disabilities who qualify for the DTC.</p>
            </div>
            <div key="Registered Disability Savings Plan (RDSP)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Registered Disability Savings Plan (RDSP)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Long-term savings plan for people with disabilities. Government provides matching grants and bonds. Similar to an ABLE account in the US.</p>
            </div>
            <div key="Provincial Disability Support Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Provincial Disability Support Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Each province has its own disability support programs. Contact your provincial government for details on programs in your area.</p>
            </div>
            <div key="Autism Funding (BC, Alberta, Ontario)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Autism Funding (BC, Alberta, Ontario)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Several provinces provide direct funding for autism services. BC provides up to $22,000/year for children under 6 and $6,000/year for older children.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇬🇧 United Kingdom</h2>
        <p className="text-gray-600 mb-5">Resources for UK families.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Education, Health and Care (EHC) Plan" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Education, Health and Care (EHC) Plan</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The UK equivalent of an IEP. Covers children and young people ages 0-25 with special educational needs and disabilities (SEND). Request an EHC needs assessment from your local authority.</p>
            </div>
            <div key="Disability Living Allowance (DLA) for Children" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability Living Allowance (DLA) for Children</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Tax-free benefit for children under 16 who need more care or supervision than a child of the same age without a disability. Apply through the DWP.</p>
            </div>
            <div key="Carer's Allowance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Carer's Allowance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Weekly benefit for people who care for someone with a disability for at least 35 hours per week. Currently £81.90/week (2024).</p>
            </div>
            <div key="Short Breaks (Respite Care)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Short Breaks (Respite Care)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Local authorities must provide short breaks for disabled children and their families. Contact your local authority's children's services.</p>
            </div>
            <div key="Contact — For Families with Disabled Children" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Contact — For Families with Disabled Children</h4>
              <p className="text-xs text-gray-500 leading-relaxed">UK charity providing information, advice, and support for families with disabled children. helpline.contact.org.uk</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇦🇺 Australia</h2>
        <p className="text-gray-600 mb-5">Resources for Australian families.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="National Disability Insurance Scheme (NDIS)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">National Disability Insurance Scheme (NDIS)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Australia's flagship disability support program. Provides individualized funding for supports and services. Children under 7 access early intervention supports through the NDIS Early Childhood approach.</p>
            </div>
            <div key="Carer Payment and Carer Allowance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Carer Payment and Carer Allowance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Financial support for people who provide constant care to someone with a disability. Contact Centrelink for eligibility and application.</p>
            </div>
            <div key="Carer Gateway" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Carer Gateway</h4>
              <p className="text-xs text-gray-500 leading-relaxed">National service providing practical information, resources, and support services for carers. carergateway.gov.au</p>
            </div>
            <div key="State Disability Services" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">State Disability Services</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Each state and territory has its own disability services that complement the NDIS. Contact your state's disability services department.</p>
            </div>
            <div key="Raising Children Network" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Raising Children Network</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Australia's trusted parenting website with extensive resources for parents of children with disabilities. raisingchildren.net.au</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

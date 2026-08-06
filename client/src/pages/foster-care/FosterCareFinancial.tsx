// Foster Care Financial Support Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Baby, Building2, ExternalLink, CheckCircle, ChevronRight } from "lucide-react";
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

export default function FosterCareFinancial() {
  return (
    <HubLayout hubTitle="Foster Care Financial Support" hubTagline="Monthly stipends, clothing allowances, Medicaid, adoption subsidies, and tax benefits" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={DollarSign} navItems={FOSTER_NAV} rootLabel="Foster Care Hub" rootHref="/foster-care">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Foster parents receive financial support to cover the costs of caring for a foster child. This is not income — it is reimbursement for the child's expenses. The goal is to ensure that financial concerns never prevent a qualified person from fostering. This guide covers every financial support available to foster families.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Monthly Foster Care Stipend</h2>
        <p className="text-gray-700 mb-4">Foster parents receive a monthly board rate (stipend) to cover the child's food, clothing, shelter, and basic needs. Rates vary significantly by state and the child's age and needs.</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr style={{ backgroundColor: HUB_BG }}><th className="text-left px-4 py-2 font-semibold text-gray-700">State</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Age 0-5</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Age 6-12</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Age 13-17</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["California", "$1,000-$1,300", "$1,100-$1,400", "$1,200-$1,500"],
                ["New York", "$700-$900", "$750-$950", "$800-$1,000"],
                ["Texas", "$400-$600", "$450-$650", "$500-$700"],
                ["Florida", "$500-$700", "$550-$750", "$600-$800"],
                ["Illinois", "$450-$650", "$500-$700", "$550-$750"],
                ["National Average", "$400-$600", "$450-$650", "$500-$700"],
              ].map(([state, ...rates]) => (
                <tr key={state} className="bg-white even:bg-gray-50"><td className="px-4 py-2 font-medium">{state}</td>{rates.map((r, i) => <td key={i} className="px-4 py-2 text-gray-600">{r}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-gray-500">Note: Rates vary widely. Therapeutic foster care, medically complex, and special needs placements receive significantly higher rates. Contact your state's child welfare agency for current rates.</p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Medicaid / CHIP Coverage</h2>
        <p className="text-gray-700 mb-4">All children in foster care are automatically enrolled in Medicaid, regardless of income. This covers:</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">What Medicaid Covers</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["All medical care (doctor visits, hospital, surgery)", "Dental care", "Vision care and glasses", "Mental health treatment and therapy", "Prescription medications", "Physical, occupational, and speech therapy", "Specialty care", "Medical equipment and supplies"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Extended Medicaid Coverage</h4>
            <p className="text-sm text-gray-600 mb-2">Under the Fostering Connections Act, youth who age out of foster care can maintain Medicaid coverage until age 26 in most states — regardless of income.</p>
            <p className="text-sm text-gray-600">Children adopted from foster care who had special needs may qualify for adoption assistance Medicaid coverage.</p>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Additional Financial Supports</h2>
        <div className="space-y-3">
          {[
            { name: "Clothing Allowance", desc: "Most states provide an initial clothing allowance when a child is first placed (typically $100-$300) and an annual clothing allowance thereafter." },
            { name: "Child Care Assistance", desc: "Foster parents who work may qualify for subsidized child care for foster children. Contact your agency about child care assistance programs." },
            { name: "Respite Care", desc: "Most agencies provide or fund respite care — temporary care by another approved caregiver — to give foster parents a break. Typically 5-14 days per month." },
            { name: "Mileage Reimbursement", desc: "Many agencies reimburse mileage for transporting foster children to appointments, visits, and activities." },
            { name: "Special Needs Supplement", desc: "Children with disabilities or special needs qualify for higher monthly rates. The supplement covers additional costs related to the child's disability." },
            { name: "Tax Benefits", desc: "Foster care stipends are generally not taxable income. Foster parents may also qualify for the Child Tax Credit, Earned Income Tax Credit, and Dependent Care Credit for foster children." },
          ].map(s => (
            <div key={s.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{s.name}</h4>
              <p className="text-sm text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Adoption Assistance (Title IV-E)</h2>
        <p className="text-gray-700 mb-4">When a child with special needs is adopted from foster care, the adoptive family may qualify for ongoing financial assistance through the federal Title IV-E Adoption Assistance Program.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">What Adoption Assistance Provides</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["Monthly subsidy payment (negotiated with the state)", "Medicaid coverage for the child", "Non-recurring adoption expenses (legal fees, home study costs) up to $2,000", "Access to post-adoption services"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Who Qualifies</h4>
            <p className="text-sm text-gray-600 mb-2">Children with "special needs" as defined by the state — which typically includes children with disabilities, older children (usually 8+), sibling groups, and children of certain racial/ethnic backgrounds.</p>
            <p className="text-sm text-gray-600"><strong>Important:</strong> Negotiate your adoption assistance agreement BEFORE finalization. You cannot renegotiate upward after adoption is finalized.</p>
          </div>
        </div>
      </section>
          <GuideActions
        guideId="foster-care-financial"
        guideTitle="Foster Care Financial Support"
        guideHref="/foster-care/financial"
        hubName="Foster Care Hub"
        accentColor="oklch(0.55 0.15 30)"
    relatedProfessionals={[
      { label: "Foster Care Benefits Specialist", searchQuery: "foster care benefits specialist", description: "Specialists in foster care financial programs" },
      { label: "Adoption Attorney", searchQuery: "adoption attorney foster care", description: "Attorneys specializing in foster-to-adopt cases" },
      { label: "Social Worker (Child Welfare)", searchQuery: "child welfare social worker", description: "Social workers who navigate foster care benefits" },
    ]}
      />
    </HubLayout>
  );
}

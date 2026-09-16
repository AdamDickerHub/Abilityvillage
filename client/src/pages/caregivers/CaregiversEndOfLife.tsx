import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, Briefcase, Brain, Scale, DollarSign, BookOpen, Globe, Coffee, ExternalLink, CheckCircle, ChevronRight, AlertTriangle, Phone, Users } from "lucide-react";
import SEO from "@/components/SEO";

const CAREGIVERS_NAV: HubNavItem[] = [
  { label: "Caregivers Resource Hub", href: "/caregivers", icon: Home },
  { label: "Family Caregiver Guide", href: "/caregivers/family", icon: Heart },
  { label: "Professional Caregivers", href: "/caregivers/professional", icon: Briefcase },
  { label: "Burnout & Self-Care", href: "/caregivers/burnout", icon: Brain },
  { label: "Respite Care", href: "/caregivers/respite", icon: Coffee },
  { label: "Legal & Financial", href: "/caregivers/legal-financial", icon: Scale },
  { label: "Paid Caregiver Programs", href: "/caregivers/paid-programs", icon: DollarSign },
  { label: "End of Life Planning", href: "/caregivers/end-of-life", icon: BookOpen },
  { label: "International Resources", href: "/caregivers/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.48 0.12 192)";
const HUB_BG = "oklch(0.97 0.02 192)";

export default function CaregiversEndOfLife() {
  return (
    <>
    <SEO title="End of Life Care — Caregivers Resource Hub" description="Guide for caregivers navigating end of life care for a loved one with a disability — hospice, advance directives, and grief support." url="/caregivers/end-of-life" 
        breadcrumbs={[
          { name: "Caregivers Resource Hub", url: "https://abilityvillage.com/caregivers" },
          { name: "End of Life Care", url: "https://abilityvillage.com/caregivers/end-of-life" },
        ]}
      />
<HubLayout hubTitle="End of Life Planning for Caregivers" hubTagline="Advance directives, hospice care, grief support, and planning for the end of life with dignity" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={BookOpen} navItems={CAREGIVERS_NAV} rootLabel="Caregivers Resource Hub" rootHref="/caregivers">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Advance Care Planning</h2>
        <p className="text-gray-600 mb-5">Planning for end-of-life care is one of the most important things you can do for the person you care for.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Why Advance Care Planning Matters" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Why Advance Care Planning Matters</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Without advance directives, medical decisions are made by doctors based on medical protocols — not the person's values and wishes. Advance care planning ensures that the person's wishes are known and honored.</p>
            </div>
            <div key="Advance Directives" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Advance Directives</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Legal documents that specify a person's wishes for medical treatment. Includes a living will (specific treatment preferences) and a healthcare proxy/medical power of attorney (designates a decision-maker).</p>
            </div>
            <div key="POLST / MOLST Forms" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">POLST / MOLST Forms</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Physician Orders for Life-Sustaining Treatment (POLST) or Medical Orders for Life-Sustaining Treatment (MOLST) are medical orders that travel with the patient and guide emergency responders. More immediately actionable than advance directives.</p>
            </div>
            <div key="DNR / DNI Orders" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">DNR / DNI Orders</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Do Not Resuscitate (DNR) and Do Not Intubate (DNI) orders specify that certain life-sustaining interventions should not be performed. These are medical orders, not just preferences.</p>
            </div>
            <div key="The Conversation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">The Conversation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Having conversations about end-of-life wishes is difficult but essential. The Conversation Project (theconversationproject.org) provides guides for starting these conversations.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Hospice and Palliative Care</h2>
        <p className="text-gray-600 mb-5">Understanding the options for end-of-life care.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Palliative Care" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Palliative Care</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Specialized medical care focused on providing relief from pain, symptoms, and the stress of serious illness. Can be provided alongside curative treatment. Available at any stage of illness.</p>
            </div>
            <div key="Hospice Care" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Hospice Care</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Specialized care for people who are expected to live 6 months or less if the illness runs its normal course. Focuses on comfort rather than cure. Covered by Medicare, Medicaid, and most private insurance.</p>
            </div>
            <div key="What Hospice Provides" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">What Hospice Provides</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Hospice provides medical care, pain management, emotional and spiritual support, and practical assistance for the person and their family. Includes 24/7 on-call support and bereavement services after death.</p>
            </div>
            <div key="Home Hospice vs. Inpatient Hospice" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Home Hospice vs. Inpatient Hospice</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Most hospice care is provided in the home. Inpatient hospice is available for people whose symptoms cannot be managed at home. Respite care is also available through hospice.</p>
            </div>
            <div key="Choosing a Hospice Provider" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Choosing a Hospice Provider</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Ask your doctor for a referral. Interview multiple providers. Ask about their experience with your loved one's specific condition, their staffing ratios, and their after-hours support.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Grief and Bereavement</h2>
        <p className="text-gray-600 mb-5">Supporting yourself and others through loss.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Anticipatory Grief" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Anticipatory Grief</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Grief that occurs before a death, in anticipation of the loss. Common among caregivers of people with terminal or progressive conditions. Valid and deserving of support.</p>
            </div>
            <div key="Caregiver Grief" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Caregiver Grief</h4>
              <p className="text-xs text-gray-500 leading-relaxed">After a caregiving relationship ends — whether through death, placement in a facility, or other transitions — caregivers often experience profound grief, loss of identity, and disorientation.</p>
            </div>
            <div key="Complicated Grief" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Complicated Grief</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Some people experience grief that is prolonged, intense, and interferes with daily functioning. Professional support is important for complicated grief.</p>
            </div>
            <div key="Bereavement Support Resources" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Bereavement Support Resources</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Hospice bereavement services (usually 13 months after death), grief support groups, individual therapy, and online communities are all valuable resources.</p>
            </div>
            <div key="The Dougy Center" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">The Dougy Center</h4>
              <p className="text-xs text-gray-500 leading-relaxed">dougy.org — National organization providing grief support for children, teens, young adults, and families.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

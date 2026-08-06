// Caregivers: Legal & Financial Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Brain, Leaf, ExternalLink, CheckCircle, ChevronRight } from "lucide-react";
import GuideActions from "@/components/GuideActions";


const CAREGIVERS_NAV: HubNavItem[] = [
  { label: "Caregivers Hub", href: "/caregivers", icon: Home },
  { label: "Family Caregivers", href: "/caregivers/family", icon: Heart },
  { label: "Professional Caregivers", href: "/caregivers/professional", icon: Users },
  { label: "Burnout & Self-Care", href: "/caregivers/burnout", icon: Leaf },
  { label: "Respite Care", href: "/caregivers/respite", icon: Brain },
  { label: "Legal & Financial", href: "/caregivers/legal-financial", icon: Scale },
  { label: "Paid Caregiver Programs", href: "/caregivers/paid-programs", icon: DollarSign },
  { label: "End of Life", href: "/caregivers/end-of-life", icon: BookOpen },
  { label: "International Resources", href: "/caregivers/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.55 0.15 200)";
const HUB_BG = "oklch(0.97 0.02 200)";

export default function CaregiversLegalFinancial() {
  return (
    <HubLayout hubTitle="Legal & Financial Guide for Caregivers" hubTagline="Guardianship, POA, supported decision-making, advance directives, and financial planning" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Scale} navItems={CAREGIVERS_NAV} rootLabel="Caregivers Hub" rootHref="/caregivers">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Having the legal authority to make decisions on behalf of the person you care for is essential — without it, you may be unable to access their medical records, make healthcare decisions, or manage their finances in an emergency. This guide covers every legal tool available to caregivers and the financial protections you need to know about.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Legal Authority: Your Options</h2>
        <div className="space-y-3 mb-4">
          {[
            { name: "Healthcare Proxy / Healthcare Power of Attorney", when: "Person can currently make decisions", desc: "A legal document designating someone to make healthcare decisions if the person becomes unable to do so. Every adult should have one. Can be done without an attorney in most states." },
            { name: "Durable Power of Attorney (Financial)", when: "Person can currently make decisions", desc: "Authorizes someone to manage financial affairs. 'Durable' means it remains in effect if the person becomes incapacitated. Essential for managing bank accounts, paying bills, and handling legal matters." },
            { name: "HIPAA Authorization", when: "Person can currently make decisions", desc: "Authorizes healthcare providers to share medical information with designated individuals. Without this, providers may refuse to discuss the patient's condition with you." },
            { name: "Supported Decision-Making Agreement", when: "Person with intellectual/developmental disability", desc: "A less restrictive alternative to guardianship. The person retains their legal rights but has a support network to help them understand and make decisions. Recognized in most states." },
            { name: "Guardianship", when: "Person cannot make decisions and has no prior documents", desc: "A court-ordered arrangement giving a guardian legal authority to make decisions for an incapacitated person. The most restrictive option — removes the person's legal rights. Should be a last resort." },
            { name: "Conservatorship", when: "Person cannot manage finances and has no prior documents", desc: "Court-ordered authority to manage another person's financial affairs. Separate from guardianship in most states. Requires ongoing court oversight and accounting." },
          ].map(l => (
            <div key={l.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h4 className="font-semibold text-gray-900">{l.name}</h4>
                <span className="text-xs font-semibold px-2 py-1 rounded-full shrink-0" style={{ backgroundColor: HUB_BG, color: HUB_COLOR }}>When: {l.when}</span>
              </div>
              <p className="text-sm text-gray-600">{l.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Advance Directives</h2>
        <p className="text-gray-700 mb-4">Advance directives are legal documents that specify a person's wishes for medical care if they become unable to communicate. Every adult should have these documents — not just people with disabilities.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "Living Will", desc: "Specifies the person's wishes about life-sustaining treatment, resuscitation, artificial nutrition, and other end-of-life decisions. Guides healthcare providers and family members." },
            { name: "POLST / MOLST", desc: "Physician Orders for Life-Sustaining Treatment (POLST) or Medical Orders for Life-Sustaining Treatment (MOLST) — medical orders that translate the person's wishes into actionable instructions for emergency responders and healthcare providers." },
            { name: "DNR (Do Not Resuscitate)", desc: "A specific medical order instructing healthcare providers not to perform CPR if the person's heart stops. Must be signed by a physician." },
            { name: "Mental Health Advance Directive", desc: "Specifies the person's wishes for psychiatric treatment if they become unable to make decisions due to a mental health crisis." },
          ].map(a => (
            <div key={a.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{a.name}</h4>
              <p className="text-sm text-gray-600">{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Financial Planning for Caregivers</h2>
        <div className="space-y-3">
          {[
            { title: "Special Needs Trust", desc: "A legal trust that holds assets for a person with a disability without affecting their eligibility for SSI and Medicaid. Essential for families who receive inheritances, settlements, or want to leave money to a family member with a disability." },
            { title: "ABLE Account", desc: "Tax-advantaged savings account for people with disabilities. Up to $18,000/year can be contributed without affecting SSI eligibility. Funds can be used for disability-related expenses including housing, transportation, education, and healthcare." },
            { title: "Letter of Intent", desc: "A non-legal document describing the person's needs, preferences, routines, and care requirements. Essential for any future caregiver or guardian. Update it regularly." },
            { title: "Caregiver's Own Financial Planning", desc: "Caregiving often requires reducing work hours or leaving the workforce, which affects Social Security benefits, retirement savings, and career advancement. Plan ahead and explore options like FMLA, flexible work arrangements, and caregiver tax credits." },
          ].map(f => (
            <div key={f.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{f.title}</h4>
              <p className="text-sm text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
          <GuideActions
        guideId="caregivers-legal-financial"
        guideTitle="Legal & Financial Guide for Caregivers"
        guideHref="/caregivers/legal-financial"
        hubName="Caregivers Hub"
        accentColor="oklch(0.55 0.15 200)"
    relatedProfessionals={[
      { label: "Special Needs Attorney", searchQuery: "special needs attorney trust guardianship", description: "Attorneys specializing in special needs trusts and guardianship" },
      { label: "Elder Law Attorney", searchQuery: "elder law attorney", description: "Attorneys specializing in elder law and disability planning" },
      { label: "Special Needs Financial Planner", searchQuery: "special needs financial planner", description: "Financial planners specializing in disability and caregiving" },
      { label: "Benefits Counselor", searchQuery: "benefits counselor disability", description: "Counselors who help caregivers access financial benefits" },
    ]}
      />
    </HubLayout>
  );
}

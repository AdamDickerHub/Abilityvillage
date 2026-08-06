// Caregivers: Professional Caregivers Hub Page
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

export default function CaregiversProfessional() {
  return (
    <HubLayout hubTitle="Professional Caregivers" hubTagline="Becoming a paid caregiver, training, certification, worker rights, and career development" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Users} navItems={CAREGIVERS_NAV} rootLabel="Caregivers Hub" rootHref="/caregivers">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Professional caregiving is one of the fastest-growing occupations in the United States, with over <strong>4.5 million home health and personal care aides</strong> employed nationally. The field offers meaningful work, flexible schedules, and growing demand — but also faces challenges including low wages, high turnover, and limited career advancement. This guide covers everything you need to know about entering and advancing in the professional caregiving field.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Types of Professional Caregiving Roles</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr style={{ backgroundColor: HUB_BG }}><th className="text-left px-4 py-2 font-semibold text-gray-700">Role</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Training Required</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Typical Pay</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Scope</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["Personal Care Aide (PCA)", "On-the-job training, varies by state", "$13-18/hour", "Personal care, companionship, light housekeeping"],
                ["Home Health Aide (HHA)", "75+ hours training + competency test", "$14-19/hour", "Personal care + basic health monitoring"],
                ["Certified Nursing Assistant (CNA)", "4-12 weeks training + state exam", "$16-22/hour", "Personal care + clinical tasks under RN supervision"],
                ["Direct Support Professional (DSP)", "Varies by state, typically 40+ hours", "$15-20/hour", "Support for people with intellectual/developmental disabilities"],
                ["Companion/Homemaker", "Minimal formal training", "$12-16/hour", "Companionship, errands, light housekeeping — no personal care"],
              ].map(([role, training, pay, scope]) => (
                <tr key={role} className="bg-white even:bg-gray-50"><td className="px-4 py-2 font-medium">{role}</td><td className="px-4 py-2 text-gray-600">{training}</td><td className="px-4 py-2 text-gray-600">{pay}</td><td className="px-4 py-2 text-gray-500 text-xs">{scope}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Getting Started as a Professional Caregiver</h2>
        <div className="space-y-3 mb-4">
          {[
            { step: "1", title: "Choose your path", desc: "Decide whether you want to work for an agency (more structure, benefits, training) or independently (more flexibility, higher pay, but you handle your own taxes and client finding)." },
            { step: "2", title: "Complete required training", desc: "Requirements vary by state and role. At minimum, most states require a background check and basic training. CNA certification requires a formal training program and state exam." },
            { step: "3", title: "Get certified in first aid and CPR", desc: "Required by most employers and essential for safety. American Red Cross and American Heart Association offer affordable courses." },
            { step: "4", title: "Pass background checks", desc: "Criminal background check and abuse registry check are required for most caregiving positions. Be prepared to disclose any prior convictions." },
            { step: "5", title: "Find employment", desc: "Home care agencies, nursing homes, assisted living facilities, and disability service organizations are major employers. Online platforms like Care.com and CareLinx connect caregivers with families directly." },
          ].map(s => (
            <div key={s.step} className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-full text-white font-bold text-sm shrink-0" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div><h4 className="font-semibold text-gray-900 mb-1">{s.title}</h4><p className="text-sm text-gray-600">{s.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Professional Caregiver Rights</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {["Right to minimum wage and overtime pay (FLSA covers most home care workers)", "Right to a safe working environment (OSHA protections apply)", "Right to workers' compensation if injured on the job", "Right to be free from discrimination based on race, gender, religion, national origin, disability", "Right to organize and join a union", "Right to refuse unsafe work assignments", "Right to be paid for all hours worked, including travel time between clients", "Right to meal and rest breaks as required by state law"].map(r => (
            <div key={r} className="flex items-start gap-2 rounded-xl border border-gray-100 bg-white p-3 shadow-sm text-sm text-gray-700">
              <CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />{r}
            </div>
          ))}
        </div>
      </section>
          <GuideActions
        guideId="caregivers-professional"
        guideTitle="Professional Caregivers Guide"
        guideHref="/caregivers/professional"
        hubName="Caregivers Hub"
        accentColor="oklch(0.55 0.15 200)"
    relatedProfessionals={[
      { label: "Home Care Agency", searchQuery: "home care agency", description: "Agencies that employ and place professional caregivers" },
      { label: "CNA Training Program", searchQuery: "CNA certified nursing assistant training", description: "Programs that train and certify nursing assistants" },
      { label: "Direct Support Professional", searchQuery: "direct support professional DSP", description: "DSPs who support people with intellectual disabilities" },
      { label: "Personal Care Aide", searchQuery: "personal care aide PCA", description: "PCAs who provide personal care and daily living support" },
    ]}
      />
    </HubLayout>
  );
}

// Caregivers: Family Caregiver Guide Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Brain, Leaf, ExternalLink, CheckCircle, ChevronRight, Phone } from "lucide-react";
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

export default function CaregiversFamily() {
  return (
    <HubLayout hubTitle="Family Caregiver Guide" hubTagline="Everything a family caregiver needs to know — from getting started to sustaining yourself" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Heart} navItems={CAREGIVERS_NAV} rootLabel="Caregivers Hub" rootHref="/caregivers">
      <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5 mb-8">
        <div className="flex items-start gap-3">
          <Phone className="h-5 w-5 text-teal-700 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-teal-900">Caregiver Action Network Helpline: <a href="tel:18552272731" className="underline">1-855-227-3640</a></p>
            <p className="text-sm text-teal-700">Free support and resources for family caregivers. Monday–Friday 8am–7pm ET.</p>
          </div>
        </div>
      </div>

      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">There are approximately <strong>53 million family caregivers</strong> in the United States — people who provide unpaid care to a family member or friend with a disability, chronic illness, or age-related condition. Family caregivers provide an estimated <strong>$470 billion</strong> in unpaid care annually. Yet most caregivers receive little training, support, or recognition for this essential work. This guide is for you.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Getting Started as a Family Caregiver</h2>
        <div className="space-y-3 mb-4">
          {[
            { step: "1", title: "Assess the care needs", desc: "Start with a comprehensive assessment of what your family member needs — medical care, personal care (bathing, dressing, toileting), household tasks, transportation, medication management, and emotional support." },
            { step: "2", title: "Gather legal authority", desc: "Make sure you have the legal authority to make decisions on behalf of your family member. This may require a healthcare proxy, durable power of attorney, or guardianship, depending on the situation." },
            { step: "3", title: "Understand the diagnosis", desc: "Learn everything you can about your family member's condition — the trajectory, what to expect, and how to provide the best care. Condition-specific organizations are invaluable resources." },
            { step: "4", title: "Identify and access benefits", desc: "Determine what financial assistance and services your family member is entitled to — Medicaid, Medicare, SSI/SSDI, VA benefits, state programs, and nonprofit resources." },
            { step: "5", title: "Build your support network", desc: "Caregiving is not a solo job. Identify family members, friends, neighbors, and community resources who can help. Be specific when asking for help — people respond better to specific requests." },
            { step: "6", title: "Take care of yourself", desc: "Your health matters. Caregiver burnout is real and serious. Build self-care into your routine from the beginning — it's much harder to recover from burnout than to prevent it." },
          ].map(s => (
            <div key={s.step} className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-full text-white font-bold text-sm shrink-0" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div><h4 className="font-semibold text-gray-900 mb-1">{s.title}</h4><p className="text-sm text-gray-600">{s.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Common Caregiving Tasks and How to Do Them Safely</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {[
            { title: "Medication Management", items: ["Use a pill organizer or medication management app", "Keep an updated medication list (name, dose, frequency, purpose)", "Know the side effects and interactions of all medications", "Use a pharmacy that offers blister packs for complex regimens", "Never stop or change medications without consulting the doctor"] },
            { title: "Safe Transfers and Mobility", items: ["Learn proper body mechanics to avoid back injury", "Use assistive equipment (gait belt, transfer board, Hoyer lift)", "Ask for a physical therapy consultation for safe transfer techniques", "Remove fall hazards from the home", "Install grab bars, ramps, and other home modifications as needed"] },
            { title: "Personal Care", items: ["Respect dignity and privacy during personal care", "Use adaptive equipment (shower chair, long-handled sponge, raised toilet seat)", "Establish a consistent routine", "Watch for skin breakdown and pressure sores", "Report any changes in skin condition to the healthcare team"] },
            { title: "Communication with Healthcare Team", items: ["Keep a symptom journal to share at appointments", "Prepare questions before appointments", "Ask for written instructions and follow-up plans", "Don't be afraid to advocate for your family member", "Request a care conference if you have concerns about the care plan"] },
          ].map(t => (
            <div key={t.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">{t.title}</h4>
              <ul className="space-y-1">{t.items.map(i => <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5"><ChevronRight className="h-3 w-3 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Resources for Family Caregivers</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "Caregiver Action Network", url: "caregiveraction.org", desc: "Free resources, education, and support for family caregivers. Helpline: 1-855-227-3640." },
            { name: "Family Caregiver Alliance", url: "caregiver.org", desc: "Fact sheets, webinars, and state-by-state resource guide for family caregivers." },
            { name: "AARP Caregiver Resource Center", url: "aarp.org/caregiving", desc: "Comprehensive caregiving resources including a care guide, local resource finder, and community." },
            { name: "Eldercare Locator", url: "eldercare.acl.gov", desc: "1-800-677-1116 — connects caregivers to local services for older adults and people with disabilities." },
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
        guideId="caregivers-family-guide"
        guideTitle="Family Caregiver Guide"
        guideHref="/caregivers/family"
        hubName="Caregivers Hub"
        accentColor="oklch(0.55 0.15 200)"
    relatedProfessionals={[
      { label: "Home Health Aide", searchQuery: "home health aide", description: "Trained aides who provide in-home personal care" },
      { label: "Geriatric Care Manager", searchQuery: "geriatric care manager", description: "Managers who coordinate care for older adults" },
      { label: "Social Worker (Caregiver Support)", searchQuery: "social worker caregiver support", description: "Social workers who support family caregivers" },
      { label: "Occupational Therapist (Home Safety)", searchQuery: "occupational therapist home safety", description: "OTs who assess home safety and recommend modifications" },
      { label: "Caregiver Support Coordinator", searchQuery: "caregiver support coordinator", description: "Coordinators who connect caregivers to resources" },
    ]}
      />
    </HubLayout>
  );
}

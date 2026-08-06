// Caregivers: End of Life Hub Page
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

export default function CaregiversEndOfLife() {
  return (
    <HubLayout hubTitle="End of Life Care" hubTagline="Palliative care, hospice, grief support, and planning for the final chapter" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={BookOpen} navItems={CAREGIVERS_NAV} rootLabel="Caregivers Hub" rootHref="/caregivers">
      <div className="rounded-2xl border border-gray-100 bg-white p-4 mb-6 shadow-sm">
        <div className="flex items-center gap-3">
          <Phone className="h-5 w-5 shrink-0" style={{ color: HUB_COLOR }} />
          <div>
            <span className="font-bold text-gray-900">Hospice & Palliative Care Helpline: </span>
            <a href="tel:18004584372" className="font-bold underline" style={{ color: HUB_COLOR }}>1-800-658-8898</a>
            <span className="text-sm text-gray-500 ml-2">National Hospice and Palliative Care Organization</span>
          </div>
        </div>
      </div>

      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">End-of-life caregiving is one of the most profound and challenging experiences a person can have. Whether you are caring for someone with a terminal illness, a progressive disability, or an older adult nearing the end of life, this guide provides information about palliative care, hospice, practical planning, and grief support.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Palliative Care vs. Hospice</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr style={{ backgroundColor: HUB_BG }}><th className="text-left px-4 py-2 font-semibold text-gray-700">Factor</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Palliative Care</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Hospice Care</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["When it starts", "At any stage of serious illness", "When curative treatment is stopped; life expectancy 6 months or less"],
                ["Goal", "Improve quality of life alongside curative treatment", "Comfort and quality of life; not curative"],
                ["Curative treatment", "Can continue", "Stopped"],
                ["Who provides it", "Palliative care team alongside regular doctors", "Hospice team (nurses, aides, social workers, chaplains)"],
                ["Where provided", "Hospital, clinic, home", "Home, hospice facility, nursing home"],
                ["Insurance", "Covered by Medicare, Medicaid, most insurance", "Medicare Hospice Benefit, Medicaid, most insurance"],
              ].map(([factor, palliative, hospice]) => (
                <tr key={factor} className="bg-white even:bg-gray-50"><td className="px-4 py-2 font-medium">{factor}</td><td className="px-4 py-2 text-gray-600">{palliative}</td><td className="px-4 py-2 text-gray-600">{hospice}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>What Hospice Provides</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">For the Patient</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["Pain and symptom management", "Skilled nursing care", "Physician services", "Medical equipment and supplies", "Medications for comfort", "Physical, occupational, and speech therapy", "Spiritual care and chaplain services"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">For the Family/Caregiver</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["Caregiver education and training", "Emotional and psychological support", "Social work services", "Respite care (up to 5 days inpatient)", "Bereavement support for 13 months after death", "24/7 on-call nurse for questions and crises", "Volunteer support"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
          </div>
        </div>
        <p className="text-sm text-gray-600"><strong>To access hospice:</strong> Ask your doctor for a hospice referral, or contact a hospice organization directly. Medicare covers hospice 100% with no deductible or copay for most services.</p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Grief Support for Caregivers</h2>
        <p className="text-gray-700 mb-4">Grief begins before death — caregivers often experience anticipatory grief as they watch someone they love decline. After death, grief can be complicated by caregiver identity loss, relief mixed with guilt, and the sudden absence of the caregiving role.</p>
        <div className="space-y-3">
          {[
            { name: "Hospice Bereavement Services", desc: "All hospice programs provide bereavement support for 13 months after the patient's death. This includes counseling, support groups, and check-in calls." },
            { name: "GriefShare", url: "griefshare.org", desc: "Support groups for people grieving the death of a loved one. Available in thousands of locations and online." },
            { name: "Compassionate Friends", url: "compassionatefriends.org", desc: "Support for families after the death of a child. Chapters nationwide and online." },
            { name: "Caregiver Grief", desc: "Caregiver grief has unique features — including relief, guilt about relief, and loss of identity. A therapist who specializes in caregiver grief can be invaluable." },
          ].map(g => (
            <div key={g.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{g.name}</h4>
              {g.url && <p className="text-xs text-gray-500 mb-1">{g.url}</p>}
              <p className="text-sm text-gray-600">{g.desc}</p>
            </div>
          ))}
        </div>
      </section>
          <GuideActions
        guideId="caregivers-end-of-life"
        guideTitle="End of Life Care Guide"
        guideHref="/caregivers/end-of-life"
        hubName="Caregivers Hub"
        accentColor="oklch(0.55 0.15 200)"
    relatedProfessionals={[
      { label: "Hospice Social Worker", searchQuery: "hospice social worker", description: "Social workers who support families through end-of-life care" },
      { label: "Palliative Care Specialist", searchQuery: "palliative care specialist", description: "Specialists in comfort-focused care for serious illness" },
      { label: "Hospice Nurse", searchQuery: "hospice nurse", description: "Nurses who provide end-of-life medical care at home" },
      { label: "Grief Counselor", searchQuery: "grief counselor bereavement", description: "Counselors who support caregivers through grief and bereavement" },
      { label: "Chaplain (Hospice)", searchQuery: "hospice chaplain spiritual care", description: "Chaplains who provide spiritual support during end-of-life care" },
    ]}
      />
    </HubLayout>
  );
}

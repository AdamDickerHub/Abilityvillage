import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { Home, Building2, Users, Heart, Shield, Globe, Medal, Wrench, CheckCircle, ChevronRight, AlertCircle } from "lucide-react";

const HOUSING_NAV: HubNavItem[] = [
  { label: "Housing Hub", href: "/housing", icon: Home },
  { label: "Section 8 & HUD", href: "/housing/section-8", icon: Building2 },
  { label: "Supported Living", href: "/housing/supported-living", icon: Home },
  { label: "Group Homes", href: "/housing/group-homes", icon: Users },
  { label: "Aging Out of Foster Care", href: "/housing/aging-out", icon: Heart },
  { label: "Veterans Housing", href: "/housing/veterans", icon: Medal },
  { label: "Senior Housing", href: "/housing/senior", icon: Heart },
  { label: "Home Modifications", href: "/housing/modifications", icon: Wrench },
  { label: "International Housing", href: "/housing/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.60 0.15 260)";
const HUB_BG = "oklch(0.97 0.02 260)";

export default function HousingGroupHomes() {
  return (
    <HubLayout hubTitle="Group Homes for People with Disabilities" hubTagline="Types of residential group homes, how to evaluate quality, and how to find the right fit" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Users} navItems={HOUSING_NAV} rootLabel="Housing Hub" rootHref="/housing">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Group homes (also called Community Integrated Living Arrangements or CILAs, Intermediate Care Facilities, or Residential Habilitation homes) provide 24/7 staffed residential care for people with intellectual and developmental disabilities who need more support than supported living provides. This guide covers the types of group homes, how to evaluate quality, and how to find placement.</p>
      </div>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Types of Residential Settings</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr style={{ backgroundColor: HUB_BG }}><th className="text-left px-4 py-2 font-semibold text-gray-700">Setting</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Residents</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Support Level</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Funding</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["Community Integrated Living Arrangement (CILA)", "3–8 people", "24/7 staffing, varying intensity", "Medicaid HCBS waiver"],
                ["Intermediate Care Facility (ICF/IID)", "4–15+ people", "24/7 nursing and habilitation", "Medicaid ICF benefit"],
                ["Host Home / Shared Living", "1–2 people", "Live-in support from host family", "Medicaid HCBS waiver"],
                ["Supervised Apartment Program", "1–4 people", "Staff check-ins, not 24/7", "Medicaid HCBS waiver"],
                ["Supported Living (own home)", "Individual", "Scheduled support hours", "Medicaid HCBS waiver"],
              ].map(([setting, res, support, funding]) => (
                <tr key={setting} className="bg-white even:bg-gray-50">
                  <td className="px-4 py-2 font-medium text-xs">{setting}</td>
                  <td className="px-4 py-2 text-xs text-gray-600">{res}</td>
                  <td className="px-4 py-2 text-xs text-gray-600">{support}</td>
                  <td className="px-4 py-2 text-xs text-gray-600">{funding}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>How to Evaluate a Group Home</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Questions to Ask</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["What is the staff-to-resident ratio?", "What is the staff turnover rate?", "How are staff trained and supervised?", "What is the daily schedule like?", "How are behavioral challenges handled?", "How are medical needs managed?", "What community activities are available?", "Can residents personalize their rooms?", "What is the grievance/complaint process?", "Can family visit at any time?"].map(q => <li key={q} className="flex items-start gap-2"><ChevronRight className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{q}</li>)}</ul>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Red Flags to Watch For</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["High staff turnover or understaffing", "Residents appear sedated or over-medicated", "Residents lack personal belongings or personalization", "Staff cannot describe residents' individual preferences", "No community activities or outings", "Defensive or evasive answers to questions", "Residents appear fearful or withdrawn", "Poor cleanliness or maintenance", "No clear grievance process", "Resistance to family visits or involvement"].map(r => <li key={r} className="flex items-start gap-2"><AlertCircle className="h-3.5 w-3.5 text-red-500 shrink-0 mt-0.5" />{r}</li>)}</ul>
          </div>
        </div>
      </section>
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>How to Find a Group Home</h2>
        <div className="space-y-2">
          {[
            { step: "1", title: "Contact your state's DD agency", desc: "Your state's Developmental Disabilities agency maintains a list of licensed group homes and can help match your loved one with appropriate placements." },
            { step: "2", title: "Apply for Medicaid HCBS waiver", desc: "Most group homes are funded through Medicaid waivers. Apply through your state DD agency. Waitlists can be very long — apply as early as possible." },
            { step: "3", title: "Visit multiple homes", desc: "Visit at least 3–5 homes before making a decision. Visit at different times of day, including evenings and weekends. Talk to current residents and their families." },
            { step: "4", title: "Check state licensing and inspection records", desc: "Every licensed group home must pass state inspections. Request the most recent inspection report. Check your state's DD agency website for licensing status and any violations." },
          ].map(s => (
            <div key={s.step} className="flex gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
              <div className="flex h-7 w-7 items-center justify-center rounded-full text-white font-bold text-xs shrink-0" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div><span className="font-semibold text-gray-900 text-sm">{s.title}: </span><span className="text-sm text-gray-600">{s.desc}</span></div>
            </div>
          ))}
        </div>
      </section>
      <GuideActions guideId="housing-group-homes" guideTitle="Group Homes Guide" guideHref="/housing/group-homes" hubName="Housing Hub" accentColor={HUB_COLOR} relatedProfessionals={[{ label: "Residential Support Coordinator", searchQuery: "residential support coordinator disability", description: "Coordinators who help find residential placements" }, { label: "Disability Rights Advocate", searchQuery: "disability rights advocate housing", description: "Advocates who ensure quality residential care" }]} />
      <RelatedGuides accentColor={HUB_COLOR} guides={[{ title: "Supported Living", description: "More independent alternative to group homes.", href: "/housing/supported-living" }, { title: "Funding: Medicaid Waivers", description: "HCBS waivers that fund residential care.", href: "/funding/waivers" }, { title: "Funding: State-by-State", description: "State-specific residential programs.", href: "/funding/states" }, { title: "Advocates & Legal", description: "Your rights in residential settings.", href: "/advocates" }]} />
    </HubLayout>
  );
}


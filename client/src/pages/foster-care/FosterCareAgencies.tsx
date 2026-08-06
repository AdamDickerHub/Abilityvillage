// Foster Care Agencies Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Baby, Building2, ExternalLink, CheckCircle, ChevronRight, AlertTriangle } from "lucide-react";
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

export default function FosterCareAgencies() {
  return (
    <HubLayout hubTitle="Foster Care Agencies" hubTagline="Public vs. private agencies, how to choose, questions to ask, and red flags to watch for" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Building2} navItems={FOSTER_NAV} rootLabel="Foster Care Hub" rootHref="/foster-care">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Choosing the right foster care agency is one of the most important decisions you'll make as a prospective foster parent. Your agency will be your primary support system, and the quality of that relationship significantly affects your experience and the outcomes for children in your care.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Public vs. Private Agencies</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr style={{ backgroundColor: HUB_BG }}><th className="text-left px-4 py-2 font-semibold text-gray-700">Factor</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Public Agency (State/County)</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Private Agency</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["Who runs it", "State or county government", "Nonprofit or for-profit organization"],
                ["Licensing authority", "State child welfare agency", "Licensed by state, may contract with state"],
                ["Caseload size", "Often larger (20-30 families per worker)", "Often smaller (10-15 families per worker)"],
                ["Support level", "Variable — depends on funding and staffing", "Often more intensive support"],
                ["Specialization", "General foster care", "May specialize (therapeutic, infant, LGBTQ+, faith-based)"],
                ["Cost", "Free", "Free (funded by state contracts)"],
                ["Placement types", "All types", "May focus on specific populations"],
              ].map(([factor, pub, priv]) => (
                <tr key={factor} className="bg-white even:bg-gray-50"><td className="px-4 py-2 font-medium">{factor}</td><td className="px-4 py-2 text-gray-600">{pub}</td><td className="px-4 py-2 text-gray-600">{priv}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Questions to Ask Before Choosing an Agency</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {["What is the average caseload for your caseworkers?", "How quickly do you respond to foster parent calls and concerns?", "What training do you provide beyond the required pre-service hours?", "What respite care is available and how do I access it?", "What support is available 24/7 in a crisis?", "What is your policy on sibling placements?", "How do you handle placement disruptions?", "What is your reunification rate? What is your adoption rate?", "What post-adoption support do you provide?", "Can I speak with current foster parents about their experience?"].map(q => (
            <div key={q} className="flex items-start gap-2 rounded-xl border border-gray-100 bg-white p-3 shadow-sm text-sm text-gray-700">
              <ChevronRight className="h-4 w-4 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{q}
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Red Flags to Watch For</h2>
        <div className="rounded-2xl border-2 border-red-200 bg-red-50 p-5">
          <ul className="space-y-2">
            {["Pressure to take placements before you're ready", "Caseworkers who are unresponsive or dismissive of your concerns", "Lack of transparency about a child's history or needs", "No 24/7 crisis support", "Discouraging you from attending court hearings", "Withholding information about a child's special needs", "Excessive caseloads that prevent adequate support", "No clear grievance or complaint process", "Pressure to accept placements outside your approved age range or capacity"].map(r => (
              <li key={r} className="flex items-start gap-2 text-sm text-red-800">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-red-600" />{r}
              </li>
            ))}
          </ul>
        </div>
      </section>
          <GuideActions
        guideId="foster-care-agencies"
        guideTitle="Foster Care Agencies Guide"
        guideHref="/foster-care/agencies"
        hubName="Foster Care Hub"
        accentColor="oklch(0.55 0.15 30)"
    relatedProfessionals={[
      { label: "Licensed Foster Care Agency", searchQuery: "foster care agency licensed", description: "Licensed agencies that recruit and support foster families" },
      { label: "Foster Care Caseworker", searchQuery: "foster care caseworker", description: "Caseworkers who support foster placements" },
      { label: "Therapeutic Foster Care Agency", searchQuery: "therapeutic foster care agency", description: "Agencies specializing in therapeutic placements for children with disabilities" },
    ]}
      />
    </HubLayout>
  );
}

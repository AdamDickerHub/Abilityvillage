import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import { Home, Scale, Briefcase, Building, Heart, Vote, GraduationCap, Globe, CheckCircle, ChevronRight, ExternalLink } from "lucide-react";

const SA_NAV: HubNavItem[] = [
  { label: "Self-Advocates Hub", href: "/self-advocates", icon: Home },
  { label: "Know Your Rights", href: "/self-advocates/rights", icon: Scale },
  { label: "Employment", href: "/self-advocates/employment", icon: Briefcase },
  { label: "Housing", href: "/self-advocates/housing", icon: Building },
  { label: "Healthcare Decisions", href: "/self-advocates/healthcare", icon: Heart },
  { label: "Voting", href: "/self-advocates/voting", icon: Vote },
  { label: "College & Higher Ed", href: "/self-advocates/college", icon: GraduationCap },
  { label: "International Rights", href: "/self-advocates/international", icon: Globe },
];
const COLOR = "oklch(0.48 0.12 192)";
const BG = "oklch(0.97 0.02 192)";

export default function SelfAdvocatesHealthcare() {
  return (
    <HubLayout hubTitle="Healthcare Decisions & Rights" hubTagline="Your right to make healthcare decisions, informed consent, supported decision-making, and healthcare advocacy" hubColor={COLOR} hubBg={BG} hubIcon={Heart} navItems={SA_NAV} rootLabel="Self-Advocates Hub" rootHref="/self-advocates">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Every person has the right to make their own healthcare decisions — including people with disabilities. This right is protected by law. Healthcare providers must provide accessible information and communicate directly with you, not just your caregivers or family members.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Your Healthcare Rights</h2>
        <div className="space-y-3">
          {[
            { right: "Right to Informed Consent", desc: "You have the right to receive complete information about your diagnosis, treatment options, risks, and benefits in a way you can understand — and to make your own decision about treatment." },
            { right: "Right to Refuse Treatment", desc: "You have the right to refuse any medical treatment, including medication. Healthcare providers must respect your decision even if they disagree with it." },
            { right: "Right to Accessible Communication", desc: "Healthcare providers must communicate with you in a way you can understand. This includes providing sign language interpreters, written materials, AAC support, and easy-read documents." },
            { right: "Right to Privacy", desc: "Your medical information is private. Healthcare providers cannot share it without your consent (with limited exceptions). HIPAA protects your privacy." },
            { right: "Right to Choose Your Own Provider", desc: "You have the right to choose your own healthcare providers and to change providers if you are not satisfied with your care." },
            { right: "Right to Supported Decision-Making", desc: "If you need support to make healthcare decisions, you have the right to have a trusted person help you understand your options and communicate your wishes — without taking over your decision-making." },
          ].map(r => (
            <div key={r.right} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{r.right}</h4>
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Supported Decision-Making vs. Guardianship</h2>
        <p className="text-gray-700 mb-4">Supported Decision-Making (SDM) is an alternative to guardianship that allows people with disabilities to make their own decisions with support from trusted people. SDM is now recognized in most US states and is the preferred approach under the UN CRPD.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead><tr style={{ backgroundColor: BG }}><th className="text-left px-4 py-2 font-semibold text-gray-700">Factor</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Supported Decision-Making</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Guardianship</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["Legal rights", "Person retains all legal rights", "Person loses most or all legal rights"],
                ["Decision-making", "Person makes decisions with support", "Guardian makes decisions for person"],
                ["Who decides", "The person with a disability", "The guardian"],
                ["Court involvement", "Not required", "Required — ongoing court oversight"],
                ["Reversibility", "Can be changed anytime", "Difficult and expensive to reverse"],
                ["Best for", "People who need help understanding options", "People who cannot make decisions even with support"],
              ].map(([factor, sdm, guardianship]) => (
                <tr key={factor} className="bg-white even:bg-gray-50"><td className="px-4 py-2 font-medium">{factor}</td><td className="px-4 py-2 text-gray-600">{sdm}</td><td className="px-4 py-2 text-gray-600">{guardianship}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <GuideActions
        guideId="self-advocates-healthcare"
        guideTitle="Healthcare Decisions & Rights"
        guideHref="/self-advocates/healthcare"
        hubName="Self-Advocates Hub"
        accentColor={COLOR}
        relatedProfessionals={[
          { label: "Patient Advocate", searchQuery: "patient advocate disability healthcare", description: "Advocates who help people with disabilities navigate healthcare" },
          { label: "Disability Rights Attorney", searchQuery: "disability rights attorney healthcare", description: "Attorneys who protect healthcare rights for people with disabilities" },
          { label: "Supported Decision-Making Specialist", searchQuery: "supported decision making specialist", description: "Specialists who help set up supported decision-making agreements" },
        ]}
      />
    </HubLayout>
  );
}

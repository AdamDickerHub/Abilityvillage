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

export default function SelfAdvocatesHousing() {
  return (
    <HubLayout hubTitle="Housing Rights & Options" hubTagline="Fair housing rights, accessible housing, Section 8, supported living, and independent living resources" hubColor={COLOR} hubBg={BG} hubIcon={Building} navItems={SA_NAV} rootLabel="Self-Advocates Hub" rootHref="/self-advocates">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Every person with a disability has the right to choose where and how they live. The Fair Housing Act and the ADA protect you from housing discrimination and require reasonable accommodations and modifications. This guide covers your housing rights, options, and resources.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Your Housing Rights</h2>
        <div className="space-y-3">
          {[
            { right: "Fair Housing Act Protection", desc: "The Fair Housing Act prohibits discrimination in housing based on disability. Landlords cannot refuse to rent to you, charge higher rent, or impose different terms because of your disability." },
            { right: "Right to Reasonable Accommodations", desc: "You can request reasonable accommodations in rules, policies, or services — such as a reserved parking space, permission to have a service animal, or a different payment method." },
            { right: "Right to Reasonable Modifications", desc: "You have the right to make reasonable modifications to your home (at your expense) to accommodate your disability — such as installing grab bars, ramps, or wider doorways." },
            { right: "Service and Assistance Animals", desc: "Landlords must allow service animals and emotional support animals as a reasonable accommodation, even in no-pet buildings. They cannot charge a pet deposit for service animals." },
            { right: "Right to Accessible Design", desc: "New multifamily housing built after 1991 must meet accessibility design requirements, including accessible common areas and adaptable units." },
          ].map(r => (
            <div key={r.right} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{r.right}</h4>
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Housing Options for People with Disabilities</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { type: "Independent Living", desc: "Living in your own apartment or home with or without support services. The goal for many people with disabilities. Supported by personal care assistants, home modifications, and community services." },
            { type: "Supported Living", desc: "Living in your own home with individualized support services. You choose your support workers and how you live. Funded through Medicaid waivers in most states." },
            { type: "Section 8 / Housing Choice Voucher", desc: "Federal rental assistance program. Vouchers cover the difference between 30% of your income and the fair market rent. People with disabilities have priority in many areas." },
            { type: "HUD 811 Program", desc: "Provides rental assistance specifically for people with disabilities. Links housing to supportive services. Contact your local HUD office." },
            { type: "Group Homes", desc: "Shared living with support staff. Appropriate for people who need more intensive support. Quality varies — visit and ask questions before choosing." },
            { type: "Intentional Communities", desc: "Communities designed for people with disabilities to live alongside people without disabilities. Examples: L'Arche communities, Camphill communities." },
          ].map(h => (
            <div key={h.type} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{h.type}</h4>
              <p className="text-sm text-gray-600">{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <GuideActions
        guideId="self-advocates-housing"
        guideTitle="Housing Rights & Options"
        guideHref="/self-advocates/housing"
        hubName="Self-Advocates Hub"
        accentColor={COLOR}
        relatedProfessionals={[
          { label: "Fair Housing Specialist", searchQuery: "fair housing specialist disability", description: "Specialists who help people with disabilities assert fair housing rights" },
          { label: "Independent Living Specialist", searchQuery: "independent living specialist disability", description: "Specialists who help people with disabilities live independently" },
          { label: "Housing Case Manager", searchQuery: "housing case manager disability", description: "Case managers who help find and secure accessible housing" },
        ]}
      />
    </HubLayout>
  );
}

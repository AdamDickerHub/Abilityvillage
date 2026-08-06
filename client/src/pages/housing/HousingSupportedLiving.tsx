import { Link } from "wouter";
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { Home, Building2, Users, Heart, Shield, Globe, DollarSign, Medal, Wrench, CheckCircle, ChevronRight } from "lucide-react";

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
const HUB_COLOR = "oklch(0.55 0.15 200)";
const HUB_BG = "oklch(0.97 0.02 200)";

export default function HousingSupportedLiving() {
  return (
    <HubLayout hubTitle="Supported Living for Adults with Disabilities" hubTagline="What supported living is, how to find it, how to fund it, and how to make it work" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Home} navItems={HOUSING_NAV} rootLabel="Housing Hub" rootHref="/housing">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Supported living means living in your own home or apartment with the support you need — rather than in a group home or institution. It's the most integrated, person-centered housing option for adults with disabilities. Support can range from a few hours per week to 24/7 staffing, depending on the person's needs.</p>
      </div>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Types of Supported Living</h2>
        <div className="space-y-3 mb-6">
          {[
            { name: "Independent Living with Support Services", desc: "The person lives in their own apartment or home and receives support services (personal care, cooking, cleaning, medication management) from a support worker who comes in for scheduled hours. Most integrated option.", funding: "Medicaid HCBS waiver, Self-directed funding" },
            { name: "Shared Living / Host Home", desc: "The person with a disability lives with a trained host family or individual who provides support in their home. The host receives a stipend. Good option for people who want a family environment.", funding: "Medicaid HCBS waiver, state DD agency" },
            { name: "Intentional Community", desc: "A community of people with and without disabilities living together — sharing common spaces while maintaining private living areas. Examples: L'Arche communities, Camphill communities.", funding: "Private, Medicaid waiver, grants" },
            { name: "Supported Living in Apartment Complex", desc: "An apartment complex where multiple people with disabilities live in their own units with shared support staff on-site. Combines independence with on-site support availability.", funding: "Medicaid HCBS waiver, Section 8" },
            { name: "Self-Directed Supported Living", desc: "The person with a disability (or their family) directs their own support — hiring their own workers, setting their own schedule, and managing their own budget. Available through self-direction waivers.", funding: "Self-direction Medicaid waiver" },
          ].map(t => (
            <div key={t.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h4 className="font-semibold text-gray-900">{t.name}</h4>
                <span className="text-xs px-2 py-0.5 rounded-full shrink-0" style={{ backgroundColor: `${HUB_COLOR}15`, color: HUB_COLOR }}>Funding: {t.funding}</span>
              </div>
              <p className="text-sm text-gray-600">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>How to Find and Fund Supported Living</h2>
        <div className="space-y-2 mb-6">
          {[
            { step: "1", title: "Register with your state's DD agency", desc: "Contact your state's Developmental Disabilities agency and register for services. This starts the process of getting on waiver waitlists. Apply as early as possible — waitlists can be 5–15 years." },
            { step: "2", title: "Apply for Medicaid HCBS waivers", desc: "Most supported living is funded through Medicaid Home and Community Based Services (HCBS) waivers. Your state DD agency will help you apply. The waiver pays for support services — not rent." },
            { step: "3", title: "Apply for Section 8 for the housing itself", desc: "The waiver pays for support services, but you still need to pay rent. Apply for Section 8 (Housing Choice Voucher) to help cover rent costs. Apply early — waitlists are long." },
            { step: "4", title: "Find a supported living provider", desc: "Your state DD agency maintains a list of approved supported living providers. Interview several providers and choose one that matches the person's needs and preferences." },
            { step: "5", title: "Develop a Person-Centered Plan", desc: "Work with your support coordinator to develop a plan that identifies the person's goals, preferences, and the specific support services needed." },
          ].map(s => (
            <div key={s.step} className="flex gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
              <div className="flex h-7 w-7 items-center justify-center rounded-full text-white font-bold text-xs shrink-0" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div><span className="font-semibold text-gray-900 text-sm">{s.title}: </span><span className="text-sm text-gray-600">{s.desc}</span></div>
            </div>
          ))}
        </div>
      </section>
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Planning for Supported Living: What Families Need to Know</h2>
        <div className="space-y-2">
          {["Start planning early — ideally by age 14 when the IEP transition plan begins", "Get on waiver waitlists as early as possible — in some states you can apply at birth", "Build a financial plan: Special Needs Trust + ABLE account + Section 8 + Medicaid waiver", "Visit multiple housing options before making a decision", "Involve the person with a disability in all planning decisions", "Consider a Letter of Intent to document the person's preferences for future caregivers", "Connect with other families who have navigated this process — their experience is invaluable"].map(t => (
            <div key={t} className="flex items-start gap-2 text-sm text-gray-700 rounded-xl border border-gray-100 bg-white p-3 shadow-sm"><CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />{t}</div>
          ))}
        </div>
      </section>
      <GuideActions guideId="housing-supported-living" guideTitle="Supported Living Guide" guideHref="/housing/supported-living" hubName="Housing Hub" accentColor={HUB_COLOR} relatedProfessionals={[{ label: "Supported Living Coordinator", searchQuery: "supported living coordinator disability", description: "Coordinators who help find and manage supported living" }, { label: "Special Needs Financial Planner", searchQuery: "special needs financial planner housing", description: "Financial planners who help fund supported living" }]} />
      <RelatedGuides accentColor={HUB_COLOR} guides={[{ title: "Section 8 & HUD Housing", description: "Rental assistance to help pay for housing.", href: "/housing/section-8" }, { title: "Funding: Medicaid Waivers", description: "HCBS waivers that fund support services.", href: "/funding/waivers" }, { title: "Group Homes", description: "Alternative to supported living for those who need more support.", href: "/housing/group-homes" }, { title: "Future Care Planning", description: "Plan for your loved one's housing future.", href: "/future-care-plan" }, { title: "Planning Ahead", description: "What happens to housing when parents can no longer provide care.", href: "/planning-ahead" }]} />
    </HubLayout>
  );
}

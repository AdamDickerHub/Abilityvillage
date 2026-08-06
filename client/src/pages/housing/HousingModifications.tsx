import { Link } from "wouter";
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { Home, Building2, Users, Heart, Globe, Medal, Wrench, CheckCircle, ChevronRight, DollarSign, ExternalLink } from "lucide-react";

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
const HUB_COLOR = "oklch(0.60 0.15 55)";
const HUB_BG = "oklch(0.98 0.02 55)";

export default function HousingModifications() {
  return (
    <HubLayout hubTitle="Accessible Home Modifications" hubTagline="Ramps, grab bars, widened doorways, accessible bathrooms — grants, funding, and contractors" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Wrench} navItems={HOUSING_NAV} rootLabel="Housing Hub" rootHref="/housing">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Home modifications make homes safer and more accessible for people with disabilities and seniors. From simple grab bars to full bathroom renovations, modifications can allow people to remain in their homes longer and more safely. Multiple grant programs can help fund these modifications at little or no cost.</p>
      </div>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Common Home Modifications</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {[
            { mod: "Ramps & Entry Access", items: ["Wheelchair ramp at entrance", "Zero-step entry", "Widened doorways (36\" minimum)", "Lever door handles", "Automatic door openers"] },
            { mod: "Bathroom Modifications", items: ["Roll-in shower or walk-in shower", "Grab bars by toilet and shower", "Raised toilet seat or comfort-height toilet", "Handheld showerhead", "Non-slip flooring"] },
            { mod: "Kitchen Modifications", items: ["Lowered countertops", "Pull-out shelves", "Lever faucets", "Side-by-side refrigerator", "Accessible appliance controls"] },
            { mod: "Mobility & Navigation", items: ["Stair lift or elevator", "Widened hallways", "Smooth flooring transitions", "Adequate turning radius (60\" circle)", "Lowered light switches and outlets"] },
            { mod: "Safety Features", items: ["Handrails on all stairs", "Motion-sensor lighting", "Emergency alert system", "Smoke and CO detectors with visual alerts", "Secured rugs and trip hazards removed"] },
            { mod: "Bedroom Modifications", items: ["Accessible closet organization", "Adjustable bed height", "Adequate space for wheelchair transfer", "Intercom or call system", "Blackout curtains for sensory needs"] },
          ].map(c => (
            <div key={c.mod} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2 text-sm">{c.mod}</h4>
              <ul className="space-y-1">{c.items.map(i => <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5"><CheckCircle className="h-3 w-3 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Funding for Home Modifications</h2>
        <div className="space-y-3">
          {[
            { name: "VA Specially Adapted Housing (SAH) Grant", amount: "Up to $109,986", who: "Veterans with service-connected disabilities", desc: "For veterans with severe mobility impairments to build, buy, or modify a home." },
            { name: "VA Special Housing Adaptation (SHA) Grant", amount: "Up to $22,036", who: "Veterans with specific service-connected disabilities", desc: "For veterans with blindness, loss of hands, or certain respiratory conditions." },
            { name: "USDA Section 504 Home Repair Grant", amount: "Up to $10,000", who: "Very low-income homeowners 62+", desc: "Grants for elderly homeowners to remove health and safety hazards including accessibility modifications." },
            { name: "Medicaid HCBS Waiver (Home Modifications)", amount: "Varies by state", who: "Medicaid waiver recipients", desc: "Many HCBS waivers include home modification funding. Check with your state DD agency or waiver case manager." },
            { name: "HUD Community Development Block Grant (CDBG)", amount: "Varies by locality", who: "Low-income homeowners", desc: "Local governments use CDBG funds for housing rehabilitation including accessibility modifications. Contact your city or county." },
            { name: "Rebuilding Together", amount: "Free modifications", who: "Low-income homeowners, seniors, veterans", desc: "National nonprofit that provides free home repairs and modifications through volunteer labor. Find local affiliate at rebuildingtogether.org." },
            { name: "National Aging in Place Council", amount: "Varies", who: "Seniors and people with disabilities", desc: "Connects homeowners with contractors, funding sources, and resources for aging in place modifications. naipc.org" },
          ].map(f => (
            <div key={f.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h4 className="font-semibold text-gray-900">{f.name}</h4>
                <span className="text-sm font-bold shrink-0" style={{ color: HUB_COLOR }}>{f.amount}</span>
              </div>
              <p className="text-xs text-gray-400 mb-1">{f.who}</p>
              <p className="text-sm text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <GuideActions guideId="housing-modifications" guideTitle="Accessible Home Modifications" guideHref="/housing/modifications" hubName="Housing Hub" accentColor={HUB_COLOR} relatedProfessionals={[{ label: "Certified Aging in Place Specialist (CAPS)", searchQuery: "certified aging in place specialist contractor", description: "Contractors certified in accessible home modifications" }, { label: "Occupational Therapist (Home Assessment)", searchQuery: "occupational therapist home assessment accessibility", description: "OTs who assess homes for accessibility needs" }]} />
      <RelatedGuides accentColor={HUB_COLOR} guides={[{ title: "Veterans Housing", description: "SAH/SHA grants for veterans.", href: "/housing/veterans" }, { title: "Senior Housing", description: "Aging in place and senior housing options.", href: "/housing/senior" }, { title: "Assistive Technology Hub", description: "Technology that supports independence at home.", href: "/technology" }, { title: "Funding: Medicaid Waivers", description: "HCBS waivers that fund home modifications.", href: "/funding/waivers" }]} />
    </HubLayout>
  );
}

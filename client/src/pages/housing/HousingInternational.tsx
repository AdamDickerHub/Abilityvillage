import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { Home, Building2, Users, Heart, Globe, Medal, Wrench, ChevronRight } from "lucide-react";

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
const HUB_COLOR = "oklch(0.48 0.12 145)";
const HUB_BG = "oklch(0.97 0.02 145)";

export default function HousingInternational() {
  return (
    <HubLayout hubTitle="International Disability Housing" hubTagline="Disability housing programs in Canada, UK, Australia, Israel, and worldwide" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Globe} navItems={HOUSING_NAV} rootLabel="Housing Hub" rootHref="/housing">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Disability housing systems vary significantly around the world. This guide covers the key housing programs and rights for people with disabilities in the countries served by AbilityHub.</p>
      </div>
      {[
        { flag: "🇨🇦", country: "Canada", programs: [["Rent Supplement Programs", "Provincial programs that subsidize rent for low-income households including people with disabilities. Apply through your provincial housing authority."], ["Supportive Housing", "Provincially funded housing with support services for people with disabilities. Apply through your provincial DD or mental health agency."], ["CMHC Accessible Housing Programs", "Canada Mortgage and Housing Corporation programs for accessible housing construction and renovation. cmhc-schl.gc.ca"], ["Home Adaptations for Seniors' Independence (HASI)", "Up to $3,500 for minor home adaptations for seniors. Apply through CMHC."], ["Residential Rehabilitation Assistance Program (RRAP)", "Funding for accessibility modifications for low-income homeowners with disabilities."]] },
        { flag: "🇬🇧", country: "United Kingdom", programs: [["Disabled Facilities Grant (DFG)", "Up to £30,000 (England) for home adaptations — ramps, grab rails, accessible bathrooms, stair lifts. Apply through your local council."], ["Social Housing Priority", "People with disabilities get priority for social housing. Register with your local council's housing register."], ["Supported Housing", "Housing with care and support for people with disabilities. Funded through local authority and NHS. Contact your local council's adult social care team."], ["Care and Repair / Foundations", "Free advice and assistance with home adaptations for older and disabled homeowners. foundations.uk.com"], ["Housing Benefit / Universal Credit Housing Element", "Rental assistance for low-income households including people with disabilities."]] },
        { flag: "🇦🇺", country: "Australia", programs: [["NDIS Specialist Disability Accommodation (SDA)", "NDIS funding for purpose-built accessible housing for participants with extreme functional impairment. ndis.gov.au/sda"], ["NDIS Supported Independent Living (SIL)", "NDIS funding for support workers in shared or individual housing. Apply through NDIS."], ["Commonwealth Rent Assistance (CRA)", "Rental assistance for low-income households including NDIS participants."], ["State Housing Authorities", "Each state has a housing authority that provides social housing and rental assistance. Priority for people with disabilities."], ["Home Modification Funding", "NDIS can fund home modifications as Assistive Technology or Capital Supports."]] },
        { flag: "🇮🇱", country: "Israel", programs: [["Ministry of Housing Disability Housing Program", "Subsidized housing for people with disabilities. Apply through the Ministry of Housing."], ["Group Homes (Bayit Meshutaf)", "Supported group living for people with intellectual disabilities. Funded by the Ministry of Social Affairs."], ["Supported Living (Diur Natmach)", "Support services for people with disabilities living independently. Apply through the National Insurance Institute."], ["Home Modification Grants", "Grants for accessibility modifications through the Ministry of Equality and local municipalities."], ["Beit Halochem", "Housing and rehabilitation services for disabled veterans."]] },
        { flag: "🇨🇷", country: "Costa Rica", programs: [["BANHVI Housing Bonds (Bono de Vivienda)", "Housing subsidy priority for families with disabled members. Apply through BANHVI."], ["CNREE Housing Support", "National Council for Persons with Disabilities provides housing guidance and advocacy."], ["IMAS Social Assistance", "Social assistance including housing support for low-income families with disabilities."], ["CCSS Home Care Programs", "Home care services that support independent living for people with disabilities."]] },
      ].map(c => (
        <section key={c.country} className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>{c.flag} {c.country}</h2>
          <div className="space-y-2">
            {c.programs.map(([name, desc]) => (
              <div key={name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                <h4 className="font-semibold text-gray-900 mb-1 text-sm">{name}</h4>
                <p className="text-sm text-gray-600">{desc}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
      <GuideActions guideId="housing-international" guideTitle="International Disability Housing" guideHref="/housing/international" hubName="Housing Hub" accentColor={HUB_COLOR} relatedProfessionals={[{ label: "International Housing Advocate", searchQuery: "disability housing advocate international", description: "Advocates who navigate international housing systems" }]} />
      <RelatedGuides accentColor={HUB_COLOR} guides={[{ title: "Funding: Canada — Provinces", description: "Provincial disability funding including housing.", href: "/funding/canada" }, { title: "Funding: UK & Europe", description: "UK and European disability housing benefits.", href: "/funding/uk-europe" }, { title: "Funding: International", description: "International disability funding programs.", href: "/funding/international" }, { title: "International Disability Rights", description: "UN CRPD and housing rights worldwide.", href: "/advocates/international" }]} />
    </HubLayout>
  );
}


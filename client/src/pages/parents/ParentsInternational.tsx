// Parents: International Resources Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, BookOpen, DollarSign, Brain, Users, Globe, Baby, Scale, ChevronRight } from "lucide-react";
import GuideActions from "@/components/GuideActions";


const PARENTS_NAV: HubNavItem[] = [
  { label: "Parents Hub", href: "/parents", icon: Home },
  { label: "Newly Diagnosed", href: "/parents/newly-diagnosed", icon: Baby },
  { label: "School & IEP Rights", href: "/parents/school-rights", icon: BookOpen },
  { label: "Therapy Guide", href: "/parents/therapy", icon: Brain },
  { label: "Financial Resources", href: "/parents/financial", icon: DollarSign },
  { label: "Emotional Support", href: "/parents/emotional", icon: Heart },
  { label: "Sibling Support", href: "/parents/siblings", icon: Users },
  { label: "Single Parents", href: "/parents/single-parents", icon: Scale },
  { label: "International Resources", href: "/parents/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.55 0.15 140)";
const HUB_BG = "oklch(0.97 0.02 140)";

export default function ParentsInternational() {
  return (
    <HubLayout hubTitle="International Parent Resources" hubTagline="UK, Canada, Australia, Costa Rica, Israel, and global resources for parents of children with disabilities" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Globe} navItems={PARENTS_NAV} rootLabel="Parents Hub" rootHref="/parents">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Parents of children with disabilities around the world share the same love, challenges, and determination. This guide covers the key support systems, financial programs, and organizations available to parents in the UK, Canada, Australia, Costa Rica, Israel, and beyond.</p>
      </div>

      {[
        {
          flag: "🇬🇧", country: "United Kingdom", sections: [
            { title: "Education Rights", items: ["Education, Health and Care (EHC) Plan — equivalent to IEP. Request from your local authority.", "SEND (Special Educational Needs and Disabilities) Code of Practice governs children's rights", "Local Offer — each local authority must publish available services for children with SEND", "IPSEA (Independent Provider of Special Education Advice): ipsea.org.uk — free legal advice"] },
            { title: "Financial Support", items: ["Disability Living Allowance (DLA) for children — up to £172.75/week for care and mobility", "Carer's Allowance — £81.90/week for parents who provide 35+ hours/week of care", "Child Benefit — universal payment for all children", "Council Tax reduction for households with disabled children"] },
            { title: "Key Organizations", items: ["Contact (formerly Contact a Family): contact.org.uk — support for families of disabled children", "Mencap: mencap.org.uk — learning disability support", "National Autistic Society: autism.org.uk", "Cerebra: cerebra.org.uk — brain conditions in children"] },
          ]
        },
        {
          flag: "🇨🇦", country: "Canada", sections: [
            { title: "Education Rights", items: ["Special education is a provincial responsibility — each province has its own legislation", "Individual Education Plan (IEP) available in all provinces", "Ontario: Education Act requires IEP for students with exceptionalities", "BC: Individual Education Plan (IEP) under School Act", "Alberta: Program Planning for Students with Special Needs"] },
            { title: "Financial Support", items: ["Canada Child Benefit (CCB) — monthly payment for all families with children", "Child Disability Benefit (CDB) — additional monthly payment for children with severe disabilities", "Disability Tax Credit (DTC) — reduces income tax for families of children with disabilities", "Registered Disability Savings Plan (RDSP) — long-term savings plan for people with disabilities"] },
            { title: "Key Organizations", items: ["Autism Canada: autismcanada.org", "Down Syndrome Canada: dscanada.org", "Canadian Association for Community Living: cacl.ca", "Inclusion Canada: inclusioncanada.ca"] },
          ]
        },
        {
          flag: "🇦🇺", country: "Australia", sections: [
            { title: "NDIS (National Disability Insurance Scheme)", items: ["NDIS provides funding for supports and services for Australians with permanent and significant disability", "Children can access NDIS from birth if they have a permanent disability", "NDIS funds therapy, equipment, support workers, and more", "Apply at ndis.gov.au or call 1800 800 110"] },
            { title: "Education Rights", items: ["Disability Standards for Education 2005 — schools must make reasonable adjustments", "Individual Learning Plan (ILP) or Individual Education Plan (IEP) available in all states", "Early childhood early intervention (ECEI) for children under 7 through NDIS"] },
            { title: "Key Organizations", items: ["Raising Children Network: raisingchildren.net.au — evidence-based parenting resources", "Autism Spectrum Australia (Aspect): autismspectrum.org.au", "Down Syndrome Australia: downsyndrome.org.au", "Cerebral Palsy Alliance: cerebralpalsy.org.au"] },
          ]
        },
        {
          flag: "🇨🇷", country: "Costa Rica & Central America", sections: [
            { title: "Costa Rica", items: ["CONAPDIS (Consejo Nacional de Personas con Discapacidad): conapdis.go.cr — national disability council", "Law 7600 — equal opportunities for persons with disabilities", "CNREE provides vocational rehabilitation and support services", "Caja Costarricense de Seguro Social (CCSS) covers medical care for all residents"] },
            { title: "Other Central American Countries", items: ["Guatemala: CONADI (Consejo Nacional para la Atención de las Personas con Discapacidad)", "Honduras: CODEL (Consejo Nacional de Discapacidad)", "El Salvador: CONAIPD (Consejo Nacional de Atención Integral a la Persona con Discapacidad)", "Nicaragua: CONARE (Consejo Nacional de Rehabilitación)"] },
          ]
        },
        {
          flag: "🇮🇱", country: "Israel", sections: [
            { title: "Education Rights", items: ["Special Education Law (1988) — right to special education for children with disabilities", "Individual Education Program (תכנית חינוכית יחידנית) available for all eligible children", "Integration in regular schools with support is the preferred approach", "Ministry of Education special education department: education.gov.il"] },
            { title: "Financial Support & Services", items: ["National Insurance Institute (Bituach Leumi) disability benefits for children", "Akim Israel: akim.org.il — support for people with intellectual disabilities and their families", "ALUT: alut.org.il — autism support organization", "Beit Issie Shapiro: beitissie.org.il — comprehensive disability services"] },
          ]
        },
      ].map(country => (
        <section key={country.country} className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            {country.flag} {country.country}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {country.sections.map(section => (
              <div key={section.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                <h4 className="font-semibold text-gray-900 mb-2">{section.title}</h4>
                <ul className="space-y-1">{section.items.map(i => <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5"><ChevronRight className="h-3 w-3 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>
      ))}
          <GuideActions
        guideId="parents-international-resources"
        guideTitle="International Parent Resources"
        guideHref="/parents/international"
        hubName="Parents Hub"
        accentColor="oklch(0.55 0.15 140)"
    relatedProfessionals={[
      { label: "Developmental Pediatrician", searchQuery: "developmental pediatrician", description: "Pediatricians specializing in developmental disabilities" },
      { label: "Special Education Advocate", searchQuery: "special education advocate", description: "Advocates who help parents navigate education systems" },
      { label: "International Disability Consultant", searchQuery: "disability consultant international", description: "Consultants who navigate international disability systems" },
    ]}
      />
    </HubLayout>
  );
}


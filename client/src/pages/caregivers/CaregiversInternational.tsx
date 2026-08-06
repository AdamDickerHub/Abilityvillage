// Caregivers: International Resources Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Brain, Leaf, ChevronRight } from "lucide-react";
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

export default function CaregiversInternational() {
  return (
    <HubLayout hubTitle="International Caregiver Resources" hubTagline="UK, Canada, Australia, New Zealand, Costa Rica, and Israel caregiver support systems" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Globe} navItems={CAREGIVERS_NAV} rootLabel="Caregivers Hub" rootHref="/caregivers">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Caregivers around the world provide essential support to family members with disabilities, chronic illness, and age-related conditions. This guide covers the caregiver support systems in the UK, Canada, Australia, New Zealand, Costa Rica, and Israel — including financial support, respite care, and key organizations.</p>
      </div>

      {[
        {
          flag: "🇬🇧", country: "United Kingdom", sections: [
            { title: "Financial Support", items: ["Carer's Allowance — £81.90/week for carers who provide 35+ hours/week of care to someone receiving certain disability benefits", "Carer's Credit — National Insurance credits for carers who don't qualify for Carer's Allowance", "Council Tax reduction for carers in some circumstances", "Universal Credit carer element for carers on low income"] },
            { title: "Carer's Assessment", items: ["All carers have the right to a free Carer's Assessment from their local council", "Assessment identifies your needs as a carer and what support is available", "Can result in respite care, counseling, support groups, and other services", "Contact your local council to request an assessment"] },
            { title: "Key Organizations", items: ["Carers UK: carersuk.org — 0808 808 7777 (helpline)", "Carers Trust: carers.org — support and services for carers", "Age UK: ageuk.org.uk — support for older carers and those caring for older people", "Contact: contact.org.uk — for carers of disabled children"] },
          ]
        },
        {
          flag: "🇨🇦", country: "Canada", sections: [
            { title: "Financial Support", items: ["Canada Caregiver Credit — non-refundable tax credit for caregivers", "Employment Insurance Compassionate Care Benefit — up to 26 weeks of EI benefits for caregivers", "Family Caregiver Benefit for Adults — up to 15 weeks of EI benefits", "Provincial caregiver support programs vary by province"] },
            { title: "Respite & Support", items: ["First Link Caregiver Education Program (Alzheimer Society)", "Caregiver support groups through provincial health authorities", "Home care services through provincial health systems", "Respite care through provincial programs and nonprofits"] },
            { title: "Key Organizations", items: ["Canadian Caregiver Coalition: ccc-ccan.ca", "Alzheimer Society of Canada: alzheimer.ca — 1-800-616-8816", "Caregiver Exchange: caregiverexchange.ca", "Carers Canada: carerscanada.ca"] },
          ]
        },
        {
          flag: "🇦🇺", country: "Australia", sections: [
            { title: "Financial Support", items: ["Carer Payment — income support for carers who provide constant care", "Carer Allowance — supplement for carers providing daily care", "Carer Supplement — annual payment for eligible carers", "Carer Adjustment Payment — one-time payment for carers of children with a new disability"] },
            { title: "Respite & Support", items: ["Carer Gateway: carergateway.gov.au — 1800 422 737 (free national service)", "NDIS provides respite care (Short Term Accommodation) for eligible individuals", "Commonwealth Home Support Programme (CHSP) — respite for older Australians", "Carer support groups through state and territory carer organizations"] },
            { title: "Key Organizations", items: ["Carers Australia: carersaustralia.com.au", "Carer Gateway: carergateway.gov.au — 1800 422 737", "Alzheimer's Australia: dementia.org.au", "Carers NSW, VIC, QLD, WA, SA, TAS, ACT, NT — state-based carer organizations"] },
          ]
        },
        {
          flag: "🇨🇷", country: "Costa Rica & Central America", sections: [
            { title: "Costa Rica", items: ["CCSS (Caja Costarricense de Seguro Social) — universal health coverage includes home care services", "CONAPDIS provides support for families of people with disabilities", "PANI (Patronato Nacional de la Infancia) — support for families with children with disabilities", "Red Cross Costa Rica: cruzroja.or.cr — home care and caregiver support"] },
            { title: "Other Central American Countries", items: ["Guatemala: Cruz Roja Guatemalteca — home care services", "Honduras: Cruz Roja Hondureña — caregiver support", "El Salvador: Cruz Roja Salvadoreña — community health programs", "Nicaragua: Cruz Roja Nicaragüense — home care services"] },
          ]
        },
        {
          flag: "🇮🇱", country: "Israel", sections: [
            { title: "Financial Support", items: ["National Insurance Institute (Bituach Leumi) long-term care benefit — monthly allowance for people who need help with daily activities", "Family members can be paid as caregivers through the long-term care benefit", "Tax credits for caregivers", "Sick leave for caregivers of seriously ill family members"] },
            { title: "Key Organizations", items: ["ESHEL — Association for Planning and Development of Services for the Elderly: eshel.org.il", "Akim Israel: akim.org.il — support for families of people with intellectual disabilities", "ALUT: alut.org.il — autism support for families", "Beit Issie Shapiro: beitissie.org.il — comprehensive disability services"] },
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
        guideId="caregivers-international-resources"
        guideTitle="International Caregiver Resources"
        guideHref="/caregivers/international"
        hubName="Caregivers Hub"
        accentColor="oklch(0.55 0.15 200)"
    relatedProfessionals={[
      { label: "Home Care Agency", searchQuery: "home care agency", description: "Agencies that provide professional in-home care" },
      { label: "Social Worker (Caregiver Support)", searchQuery: "social worker caregiver support", description: "Social workers who support family caregivers" },
      { label: "Geriatric Care Manager", searchQuery: "geriatric care manager", description: "Managers who coordinate care for older adults" },
    ]}
      />
    </HubLayout>
  );
}


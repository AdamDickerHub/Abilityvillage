// Foster Care International Systems Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Baby, Building2, ChevronRight } from "lucide-react";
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

export default function FosterCareInternational() {
  return (
    <HubLayout hubTitle="International Foster Care Systems" hubTagline="UK, Canada, Australia, Costa Rica, and global foster care resources" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Globe} navItems={FOSTER_NAV} rootLabel="Foster Care Hub" rootHref="/foster-care">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Foster care systems vary significantly around the world. This guide covers the foster care systems in the UK, Canada, Australia, and other countries — including how to become a foster parent, what financial support is available, and key organizations in each country.</p>
      </div>

      {[
        {
          flag: "🇬🇧", country: "United Kingdom", intro: "The UK has separate foster care systems in England, Scotland, Wales, and Northern Ireland, all administered by local authorities with support from independent fostering agencies (IFAs).",
          sections: [
            { title: "Becoming a Foster Parent", items: ["Apply through your local council or an independent fostering agency (IFA)", "Home assessment process takes 3-6 months", "Training required: Skills to Foster (Fostering Network)", "DBS (Disclosure and Barring Service) check required for all household members 18+", "Must have a spare bedroom for each foster child"] },
            { title: "Financial Support", items: ["Foster care allowance: £116-£200+/week depending on age and local authority", "Enhanced allowances for therapeutic and complex placements", "All foster children receive free school meals", "Foster children covered by NHS healthcare", "Staying Put allowance for young people remaining with foster carers after 18"] },
            { title: "Key Organizations", items: ["Fostering Network: thefosteringnetwork.org.uk — largest fostering charity", "Coram BAAF: corambaaf.org.uk — adoption and fostering resources", "Become: becomecharity.org.uk — charity for care-experienced young people", "Who Cares? Scotland: whocaresscotland.org — advocacy for care-experienced young people"] },
          ]
        },
        {
          flag: "🇨🇦", country: "Canada", intro: "Foster care in Canada is administered provincially. Each province has its own child welfare legislation, requirements, and support systems.",
          sections: [
            { title: "Becoming a Foster Parent", items: ["Apply through your provincial child welfare agency", "Requirements vary by province but generally include: background checks, home study, training", "Ontario: Apply through Children's Aid Society (CAS)", "British Columbia: Apply through Ministry of Children and Family Development", "Alberta: Apply through Alberta Children's Services"] },
            { title: "Financial Support", items: ["Monthly board rate varies by province: $800-$1,500+/month", "Enhanced rates for children with special needs", "All foster children covered by provincial health insurance", "Clothing allowance and special needs supplements available", "Extended care support to age 21 in most provinces"] },
            { title: "Key Organizations", items: ["Foster Parents Society of Ontario: fosterparentssociety.org", "BC Federation of Foster Parent Associations: bcfosterparents.ca", "Foster Care Council of Canada: fostercare.ca", "First Nations Child & Family Caring Society: fncaringsociety.com"] },
          ]
        },
        {
          flag: "🇦🇺", country: "Australia", intro: "Foster care in Australia is administered by state and territory governments. The system is called 'out-of-home care' (OOHC) in most states.",
          sections: [
            { title: "Becoming a Foster Parent", items: ["Apply through your state/territory child protection agency or a non-government organization (NGO)", "Assessment process includes home study, background checks (Working with Children Check), and training", "NSW: Apply through DCJ (Department of Communities and Justice) or an NGO", "Victoria: Apply through DHHS or a community service organization", "Queensland: Apply through Department of Children, Youth Justice and Multicultural Affairs"] },
            { title: "Financial Support", items: ["Carer allowance: $500-$900+/fortnight depending on age and state", "Enhanced rates for children with complex needs", "All foster children covered by Medicare and state health programs", "Education support and clothing allowances available", "Leaving care support to age 21 in most states"] },
            { title: "Key Organizations", items: ["Foster Care Association of Australia: fostercare.org.au", "CREATE Foundation: create.org.au — advocacy for care-experienced young people", "Anglicare Australia: anglicare.asn.au — foster care services", "Berry Street: berrystreet.org.au — therapeutic foster care in Victoria"] },
          ]
        },
        {
          flag: "🇨🇷", country: "Costa Rica & Central America", intro: "Foster care in Costa Rica is administered by the PANI (Patronato Nacional de la Infancia). The system is developing, with a growing emphasis on family-based care over institutional care.",
          sections: [
            { title: "Costa Rica", items: ["PANI (Patronato Nacional de la Infancia): pani.go.cr — national child welfare agency", "Familias Sustitutas (substitute families) program — foster care equivalent", "Contact PANI at 800-800-7264 for information", "Children with disabilities have additional protections under CONAPDIS"] },
            { title: "Other Central American Countries", items: ["Guatemala: Secretaría de Bienestar Social (SBS) — child welfare agency", "Honduras: Instituto Hondureño de la Niñez y la Familia (IHNFA)", "El Salvador: Instituto Salvadoreño para el Desarrollo Integral de la Niñez y Adolescencia (ISNA)", "Nicaragua: Ministerio de la Familia, Adolescencia y Niñez (MIFAN)", "Panama: Ministerio de Desarrollo Social (MIDES)"] },
          ]
        },
      ].map(country => (
        <section key={country.country} className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            {country.flag} {country.country}
          </h2>
          <p className="text-gray-600 mb-4 text-sm">{country.intro}</p>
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
        guideId="foster-care-international"
        guideTitle="International Foster Care Resources"
        guideHref="/foster-care/international"
        hubName="Foster Care Hub"
        accentColor="oklch(0.55 0.15 30)"
    relatedProfessionals={[
      { label: "Child Welfare Social Worker", searchQuery: "child welfare social worker", description: "Social workers in child welfare and foster care systems" },
      { label: "International Adoption Attorney", searchQuery: "international adoption attorney", description: "Attorneys specializing in international adoption" },
      { label: "Child Psychologist", searchQuery: "child psychologist trauma", description: "Psychologists specializing in childhood trauma and attachment" },
    ]}
      />
    </HubLayout>
  );
}


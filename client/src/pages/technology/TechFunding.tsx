import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import { Home, MessageSquare, Ear, Eye, Accessibility, Home as HomeIcon, Smartphone, DollarSign, GraduationCap, CheckCircle, ExternalLink } from "lucide-react";

const TECH_NAV: HubNavItem[] = [
  { label: "Assistive Technology Hub", href: "/technology", icon: Home },
  { label: "AAC Devices", href: "/technology/aac", icon: MessageSquare },
  { label: "Hearing Aids & Cochlear", href: "/technology/hearing", icon: Ear },
  { label: "Vision Aids", href: "/technology/vision", icon: Eye },
  { label: "Mobility Technology", href: "/technology/mobility", icon: Accessibility },
  { label: "Smart Home & Independence", href: "/technology/smart-home", icon: HomeIcon },
  { label: "Apps & Software", href: "/technology/apps", icon: Smartphone },
  { label: "Funding AT", href: "/technology/funding", icon: DollarSign },
  { label: "AT in Schools", href: "/technology/schools", icon: GraduationCap },
];
const COLOR = "oklch(0.50 0.14 192)";
const BG = "oklch(0.97 0.02 192)";

export default function TechFunding() {
  return (
    <HubLayout hubTitle="Funding Assistive Technology" hubTagline="How to pay for AT: Medicaid, Medicare, insurance, school funding, grants, and state programs" hubColor={COLOR} hubBg={BG} hubIcon={DollarSign} navItems={TECH_NAV} rootLabel="Assistive Technology Hub" rootHref="/technology">
      <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5 mb-8">
        <p className="text-teal-800 text-sm leading-relaxed"><strong>AT doesn't have to be out of pocket.</strong> Multiple funding sources are available — often stacked together. The key is knowing which programs apply to your situation and applying to all of them simultaneously.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Funding Sources</h2>
        <div className="space-y-4">
          {[
            { source: "Medicaid", region: "🇺🇸 USA", desc: "Medicaid covers a wide range of AT including wheelchairs, AAC devices, hearing aids (for children), and home modifications. Coverage varies by state. Medicaid waivers often cover additional AT not covered by standard Medicaid.", link: "medicaid.gov" },
            { source: "Medicare", region: "🇺🇸 USA", desc: "Medicare Part B covers durable medical equipment (DME) including wheelchairs, walkers, and hospital beds. Medicare covers cochlear implants and some other AT with prior authorization. Does not cover hearing aids.", link: "medicare.gov" },
            { source: "Private Insurance", region: "🇺🇸 USA", desc: "Most private insurance covers medically necessary AT with a prescription and letter of medical necessity. AAC devices are often covered. Appeal denials — they are frequently overturned.", link: "" },
            { source: "IDEA (School Funding)", region: "🇺🇸 USA (Schools)", desc: "Schools must provide AT as part of a student's IEP if it's needed for the student to access their education. This is free to families. The AT belongs to the school but must be available to the student.", link: "sites.ed.gov/idea" },
            { source: "Vocational Rehabilitation (VR)", region: "🇺🇸 USA", desc: "State VR agencies fund AT for adults with disabilities who are working or preparing to work. Can fund computers, software, AAC devices, and other work-related AT.", link: "rsa.ed.gov" },
            { source: "State AT Programs", region: "🇺🇸 USA", desc: "Every state has an AT program (funded by the AT Act) that provides demonstrations, loans, and reutilization of AT. Many also provide low-interest loans for AT purchases.", link: "ataporg.org" },
            { source: "NDIS", region: "🇦🇺 Australia", desc: "The NDIS funds AT for eligible Australians with disabilities. AT is categorized by level of complexity. Higher complexity AT requires an AT assessor.", link: "ndis.gov.au" },
            { source: "NHS (UK)", region: "🇬🇧 UK", desc: "The NHS provides some AT free of charge, including hearing aids, wheelchairs, and communication aids. Access through your GP or specialist.", link: "nhs.uk" },
            { source: "Nonprofit Grants", region: "🌍 International", desc: "Many nonprofits provide AT grants: United Cerebral Palsy, Muscular Dystrophy Association, Autism Speaks, and condition-specific organizations. Search for grants specific to your condition.", link: "" },
          ].map(s => (
            <div key={s.source} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h4 className="font-bold text-gray-900">{s.source}</h4>
                <span className="text-xs font-semibold px-2 py-1 rounded-full shrink-0" style={{ backgroundColor: BG, color: COLOR }}>{s.region}</span>
              </div>
              <p className="text-sm text-gray-600 mb-1">{s.desc}</p>
              {s.link && <a href={`https://${s.link}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold hover:underline" style={{ color: COLOR }}><ExternalLink className="h-3 w-3" />{s.link}</a>}
            </div>
          ))}
        </div>
      </section>

      <GuideActions
        guideId="technology-funding"
        guideTitle="Funding Assistive Technology"
        guideHref="/technology/funding"
        hubName="Assistive Technology Hub"
        accentColor={COLOR}
        relatedProfessionals={[
          { label: "Assistive Technology Specialist", searchQuery: "assistive technology specialist", description: "AT specialists who evaluate needs and help navigate funding" },
          { label: "Medicaid Waiver Specialist", searchQuery: "Medicaid waiver specialist AT", description: "Specialists who help access Medicaid funding for AT" },
          { label: "Vocational Rehabilitation Counselor", searchQuery: "vocational rehabilitation counselor AT", description: "VR counselors who fund work-related AT" },
        ]}
      />
    </HubLayout>
  );
}

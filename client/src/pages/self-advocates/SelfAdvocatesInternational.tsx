import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import { Home, Scale, Briefcase, Building, Heart, Vote, GraduationCap, Globe, ChevronRight } from "lucide-react";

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

export default function SelfAdvocatesInternational() {
  return (
    <HubLayout hubTitle="International Disability Rights" hubTagline="Disability rights in the UK, Canada, Australia, Costa Rica, Israel, and worldwide" hubColor={COLOR} hubBg={BG} hubIcon={Globe} navItems={SA_NAV} rootLabel="Self-Advocates Hub" rootHref="/self-advocates">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Disability rights are human rights. The UN Convention on the Rights of Persons with Disabilities (CRPD), ratified by 185+ countries, establishes a global framework for disability rights. This guide covers the key laws and organizations in major countries.</p>
      </div>

      {[
        {
          flag: "🇬🇧", country: "United Kingdom", sections: [
            { title: "Key Laws", items: ["Equality Act 2010 — prohibits discrimination, requires reasonable adjustments", "Mental Capacity Act 2005 — protects decision-making rights", "Care Act 2014 — rights to care and support assessments", "Human Rights Act 1998 — incorporates ECHR into UK law"] },
            { title: "Key Organizations", items: ["Disability Rights UK: disabilityrightsuk.org — free advice and advocacy", "Scope: scope.org.uk — disability equality charity", "RNIB (Royal National Institute of Blind People): rnib.org.uk", "Action on Hearing Loss: actiononhearingloss.org.uk"] },
          ]
        },
        {
          flag: "🇨🇦", country: "Canada", sections: [
            { title: "Key Laws", items: ["Canadian Human Rights Act — prohibits discrimination in federal jurisdiction", "Accessible Canada Act (2019) — proactive accessibility requirements", "Provincial Human Rights Codes — cover provincial jurisdiction", "Charter of Rights and Freedoms — constitutional equality rights"] },
            { title: "Key Organizations", items: ["Council of Canadians with Disabilities: ccdonline.ca", "Canadian Disability Policy Alliance: disabilitypolicyalliance.ca", "Inclusion Canada: inclusioncanada.ca", "DisAbled Women's Network: dawncanada.net"] },
          ]
        },
        {
          flag: "🇦🇺", country: "Australia", sections: [
            { title: "Key Laws", items: ["Disability Discrimination Act 1992 — prohibits discrimination", "NDIS Act 2013 — National Disability Insurance Scheme", "Disability Standards for Education 2005", "Mental Health Act (varies by state)"] },
            { title: "Key Organizations", items: ["Australian Federation of Disability Organisations: afdo.org.au", "People with Disability Australia: pwd.org.au", "Disability Advocacy Network Australia: dana.org.au", "NDIS Quality and Safeguards Commission: ndiscommission.gov.au"] },
          ]
        },
        {
          flag: "🇨🇷", country: "Costa Rica & Central America", sections: [
            { title: "Costa Rica", items: ["Law 7600 (1996) — equal opportunities for persons with disabilities", "CONAPDIS — national disability council: conapdis.go.cr", "CNREE — vocational rehabilitation and support services", "Accessible transportation and public space requirements"] },
            { title: "Other Central American Countries", items: ["Guatemala: Decree 135-96 — disability rights law", "Honduras: Decree 160-2005 — disability rights", "El Salvador: Decree 888 — disability inclusion law", "Nicaragua: Law 763 — disability rights"] },
          ]
        },
        {
          flag: "🇮🇱", country: "Israel", sections: [
            { title: "Key Laws", items: ["Equal Rights for People with Disabilities Law 1998", "Accessibility regulations for public spaces and employment", "Special Education Law 1988", "National Insurance Institute disability benefits"] },
            { title: "Key Organizations", items: ["Bizchut — Israel Human Rights Center for People with Disabilities: bizchut.org.il", "AKIM Israel: akim.org.il — intellectual disabilities", "ALUT: alut.org.il — autism", "Yad Sarah: yadsarah.org.il — medical equipment and services"] },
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
                <ul className="space-y-1">{section.items.map(i => <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5"><ChevronRight className="h-3 w-3 shrink-0 mt-0.5" style={{ color: COLOR }} />{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>
      ))}

      <GuideActions
        guideId="self-advocates-international"
        guideTitle="International Disability Rights"
        guideHref="/self-advocates/international"
        hubName="Self-Advocates Hub"
        accentColor={COLOR}
        relatedProfessionals={[
          { label: "Disability Rights Advocate", searchQuery: "disability rights advocate international", description: "Advocates who work on international disability rights" },
          { label: "Disability Rights Attorney", searchQuery: "disability rights attorney", description: "Attorneys specializing in disability rights law" },
        ]}
      />
    </HubLayout>
  );
}


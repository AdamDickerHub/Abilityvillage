import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import { Home, Scale, GraduationCap, Briefcase, Building, Globe, FileText, ChevronRight } from "lucide-react";

const ADV_NAV: HubNavItem[] = [
  { label: "Advocates & Legal Hub", href: "/advocates", icon: Home },
  { label: "IEP Advocacy", href: "/advocates/iep", icon: GraduationCap },
  { label: "ADA / 504 / IDEA", href: "/advocates/ada", icon: Scale },
  { label: "Employment Rights", href: "/advocates/employment", icon: Briefcase },
  { label: "Housing Rights", href: "/advocates/housing", icon: Building },
  { label: "Legal Aid", href: "/advocates/legal-aid", icon: FileText },
  { label: "International Rights", href: "/advocates/international", icon: Globe },
];
const COLOR = "oklch(0.45 0.14 260)";
const BG = "oklch(0.97 0.02 260)";

export default function AdvocatesInternational() {
  return (
    <HubLayout hubTitle="International Disability Rights" hubTagline="Disability rights laws and advocacy resources in the UK, Canada, Australia, Costa Rica, Israel, and worldwide" hubColor={COLOR} hubBg={BG} hubIcon={Globe} navItems={ADV_NAV} rootLabel="Advocates & Legal Hub" rootHref="/advocates">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">The UN Convention on the Rights of Persons with Disabilities (CRPD) provides a global framework for disability rights. 185+ countries have ratified it. This guide covers the key laws and advocacy organizations in major countries served by AbilityHub.</p>
      </div>

      {[
        {
          flag: "🇬🇧", country: "United Kingdom",
          laws: ["Equality Act 2010 — comprehensive anti-discrimination law", "Mental Capacity Act 2005 — decision-making rights", "Care Act 2014 — care and support rights", "Children and Families Act 2014 — SEND (Special Educational Needs and Disabilities) rights"],
          orgs: ["Disability Rights UK: disabilityrightsuk.org", "Scope: scope.org.uk", "Mencap: mencap.org.uk", "National Autistic Society: autism.org.uk", "RNIB: rnib.org.uk"],
          howToFile: "File complaints with the Equality and Human Rights Commission (EHRC) at equalityhumanrights.com or through an employment tribunal."
        },
        {
          flag: "🇨🇦", country: "Canada",
          laws: ["Canadian Human Rights Act — federal anti-discrimination", "Accessible Canada Act 2019 — proactive accessibility", "Provincial Human Rights Codes — provincial jurisdiction", "Charter of Rights and Freedoms — constitutional equality"],
          orgs: ["Canadian Human Rights Commission: chrc-ccdp.gc.ca", "Council of Canadians with Disabilities: ccdonline.ca", "Inclusion Canada: inclusioncanada.ca", "DisAbled Women's Network: dawncanada.net"],
          howToFile: "File federal complaints with the Canadian Human Rights Commission. File provincial complaints with your provincial human rights commission."
        },
        {
          flag: "🇦🇺", country: "Australia",
          laws: ["Disability Discrimination Act 1992 — anti-discrimination", "NDIS Act 2013 — disability insurance scheme", "Disability Standards for Education 2005", "Disability Standards for Accessible Public Transport 2002"],
          orgs: ["Australian Human Rights Commission: humanrights.gov.au", "People with Disability Australia: pwd.org.au", "AFDO: afdo.org.au", "NDIS Quality and Safeguards Commission: ndiscommission.gov.au"],
          howToFile: "File complaints with the Australian Human Rights Commission at humanrights.gov.au or the NDIS Quality and Safeguards Commission."
        },
        {
          flag: "🇨🇷", country: "Costa Rica",
          laws: ["Law 7600 (1996) — equal opportunities for persons with disabilities", "Law 8661 (2008) — ratification of UN CRPD", "Regulations to Law 7600 — accessibility standards"],
          orgs: ["CONAPDIS: conapdis.go.cr — national disability council", "CNREE — vocational rehabilitation", "Disability rights organizations in each province"],
          howToFile: "File complaints with CONAPDIS or the Defensoría de los Habitantes (ombudsman) at defensoria.go.cr."
        },
        {
          flag: "🇮🇱", country: "Israel",
          laws: ["Equal Rights for People with Disabilities Law 1998", "Accessibility Regulations 2009 — public spaces and employment", "Special Education Law 1988", "National Insurance Institute disability benefits"],
          orgs: ["Bizchut: bizchut.org.il — disability rights center", "AKIM Israel: akim.org.il", "ALUT: alut.org.il — autism", "Yad Sarah: yadsarah.org.il"],
          howToFile: "File complaints with the Equal Employment Opportunities Commission or the Commissioner for Equal Rights of Persons with Disabilities."
        },
      ].map(country => (
        <section key={country.country} className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>{country.flag} {country.country}</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-3">
            <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">Key Laws</h4>
              <ul className="space-y-1">{country.laws.map(l => <li key={l} className="text-xs text-gray-600 flex items-start gap-1.5"><ChevronRight className="h-3 w-3 shrink-0 mt-0.5" style={{ color: COLOR }} />{l}</li>)}</ul>
            </div>
            <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">Key Organizations</h4>
              <ul className="space-y-1">{country.orgs.map(o => <li key={o} className="text-xs text-gray-600 flex items-start gap-1.5"><ChevronRight className="h-3 w-3 shrink-0 mt-0.5" style={{ color: COLOR }} />{o}</li>)}</ul>
            </div>
          </div>
          <p className="text-sm text-gray-600 rounded-xl border border-gray-100 bg-white p-3"><strong>How to file a complaint:</strong> {country.howToFile}</p>
        </section>
      ))}

      <GuideActions
        guideId="advocates-international-rights"
        guideTitle="International Disability Rights"
        guideHref="/advocates/international"
        hubName="Advocates & Legal Hub"
        accentColor={COLOR}
        relatedProfessionals={[
          { label: "Disability Rights Advocate", searchQuery: "disability rights advocate", description: "Advocates who work on disability rights" },
          { label: "Disability Rights Attorney", searchQuery: "disability rights attorney international", description: "Attorneys specializing in international disability rights" },
        ]}
      />
    </HubLayout>
  );
}


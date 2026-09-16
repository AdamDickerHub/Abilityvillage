import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Scale, GraduationCap, Briefcase, Building, Globe, FileText, CheckCircle, ExternalLink, ChevronRight, Phone, Shield } from "lucide-react";
import SEO from "@/components/SEO";

const ADV_NAV: HubNavItem[] = [
  { label: "Advocates & Legal Resource Hub", href: "/advocates", icon: Home },
  { label: "IEP Advocacy", href: "/advocates/iep", icon: GraduationCap },
  { label: "ADA / 504 / IDEA", href: "/advocates/ada", icon: Scale },
  { label: "Employment Rights", href: "/advocates/employment", icon: Briefcase },
  { label: "Housing Rights", href: "/advocates/housing", icon: Building },
  { label: "Legal Aid", href: "/advocates/legal-aid", icon: FileText },
  { label: "International Rights", href: "/advocates/international", icon: Globe },
];
const COLOR = "oklch(0.45 0.14 260)";
const BG = "oklch(0.97 0.02 260)";

export default function AdvocatesLegalAid() {
  return (
    <>
    <SEO title="Disability Legal Aid — Advocates Hub" description="Free and low-cost legal aid for people with disabilities — legal services, protection & advocacy organizations." url="/advocates/legal-aid" 
        breadcrumbs={[
          { name: "Advocates & Legal Resource Hub", url: "https://abilityvillage.com/advocates" },
          { name: "Disability Legal Aid", url: "https://abilityvillage.com/advocates/legal-aid" },
        ]}
      />
<HubLayout hubTitle="Free Legal Aid for People with Disabilities" hubTagline="Finding free and low-cost legal help for disability-related legal issues" hubColor={COLOR} hubBg={BG} hubIcon={FileText} navItems={ADV_NAV} rootLabel="Advocates & Legal Resource Hub" rootHref="/advocates">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Protection & Advocacy Organizations</h2>
        <p className="text-gray-600 mb-5">Every state has a federally funded Protection & Advocacy (P&A) organization providing free legal help.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="What P&A Organizations Do" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">What P&A Organizations Do</h4>
              <p className="text-xs text-gray-500 leading-relaxed">P&A organizations provide legal advocacy, representation, and information to people with disabilities. They handle cases involving abuse and neglect, education, employment, housing, healthcare, and civil rights.</p>
            </div>
            <div key="How to Find Your P&A" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">How to Find Your P&A</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Find your state's P&A organization at ndrn.org/en/find-your-panda. Services are free to people with disabilities.</p>
            </div>
            <div key="PADD — Protection & Advocacy for Developmental Disabilities" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">PADD — Protection & Advocacy for Developmental Disabilities</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Serves people with developmental disabilities including autism, intellectual disability, and cerebral palsy.</p>
            </div>
            <div key="PAIMI — Protection & Advocacy for Individuals with Mental Illness" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">PAIMI — Protection & Advocacy for Individuals with Mental Illness</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Serves people with mental illness who are in psychiatric facilities or at risk of abuse and neglect.</p>
            </div>
            <div key="PAIR — Protection & Advocacy for Individual Rights" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">PAIR — Protection & Advocacy for Individual Rights</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Serves people with disabilities not covered by other P&A programs.</p>
            </div>
            <div key="CAP — Client Assistance Program" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">CAP — Client Assistance Program</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Helps people with disabilities navigate vocational rehabilitation and other programs under the Rehabilitation Act.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Legal Aid Organizations</h2>
        <p className="text-gray-600 mb-5">Free civil legal help for low-income individuals.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Legal Services Corporation (LSC)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Legal Services Corporation (LSC)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Federally funded network of legal aid organizations providing free civil legal help to low-income Americans. Find your local legal aid at lawhelp.org.</p>
            </div>
            <div key="Law School Clinics" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Law School Clinics</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many law schools have disability law clinics providing free legal services. Contact law schools in your area.</p>
            </div>
            <div key="Pro Bono Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Pro Bono Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many bar associations have pro bono programs connecting low-income clients with volunteer attorneys. Contact your state bar association.</p>
            </div>
            <div key="Disability Rights Organizations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability Rights Organizations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Disability Rights Advocates (dralegal.org), National Disability Rights Network (ndrn.org), and Disability Rights Advocates provide free legal help for systemic disability rights cases.</p>
            </div>
            <div key="AARP Legal Hotline" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">AARP Legal Hotline</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free legal advice for people 60+ on disability, housing, and other issues. Find your state's hotline at aarp.org/legal-counsel-for-elderly.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Finding a Disability Rights Attorney</h2>
        <p className="text-gray-600 mb-5">When you need paid legal representation.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Disability Rights Bar Association" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability Rights Bar Association</h4>
              <p className="text-xs text-gray-500 leading-relaxed">disabilityrightslawyers.org — Directory of attorneys specializing in disability rights.</p>
            </div>
            <div key="Special Needs Alliance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Special Needs Alliance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">specialneedsalliance.org — National network of attorneys specializing in disability planning, special needs trusts, and government benefits.</p>
            </div>
            <div key="NOSSCR — National Organization of Social Security Claimants' Representatives" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">NOSSCR — National Organization of Social Security Claimants' Representatives</h4>
              <p className="text-xs text-gray-500 leading-relaxed">nosscr.org — Find attorneys specializing in Social Security disability claims.</p>
            </div>
            <div key="Contingency Fee Arrangements" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Contingency Fee Arrangements</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many disability rights attorneys work on contingency — they only get paid if you win. Ask about fee arrangements when you consult with an attorney.</p>
            </div>
            <div key="ADA Title III Cases" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ADA Title III Cases</h4>
              <p className="text-xs text-gray-500 leading-relaxed">In ADA public accommodations cases, the court can award attorney's fees to a prevailing plaintiff. This makes it easier to find attorneys for these cases.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

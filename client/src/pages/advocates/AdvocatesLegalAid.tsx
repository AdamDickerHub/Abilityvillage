import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import { Home, Scale, GraduationCap, Briefcase, Building, Globe, FileText, Phone, ExternalLink } from "lucide-react";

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

export default function AdvocatesLegalAid() {
  return (
    <HubLayout hubTitle="Legal Aid & Free Legal Help" hubTagline="Free and low-cost legal resources for people with disabilities and their families" hubColor={COLOR} hubBg={BG} hubIcon={FileText} navItems={ADV_NAV} rootLabel="Advocates & Legal Hub" rootHref="/advocates">
      <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5 mb-8">
        <p className="text-blue-800 text-sm leading-relaxed"><strong>You don't need money to get legal help.</strong> Many organizations provide free legal services to people with disabilities. Don't let cost stop you from asserting your rights.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Free Legal Resources</h2>
        <div className="space-y-4">
          {[
            { name: "Protection & Advocacy (P&A) Organizations", desc: "Every US state has a federally funded P&A organization that provides free legal advocacy for people with disabilities. Services include legal advice, representation, and systemic advocacy.", url: "ndrn.org/find-your-pa", phone: "Find your state's P&A at ndrn.org" },
            { name: "Disability Rights Advocates (DRA)", desc: "National nonprofit law firm that handles landmark disability rights cases. Free legal services for class action and impact litigation.", url: "dralegal.org", phone: "510-665-8644" },
            { name: "National Disability Rights Network (NDRN)", desc: "Network of P&A organizations. Find your state's P&A organization and access disability rights resources.", url: "ndrn.org", phone: "202-408-9514" },
            { name: "Legal Aid Societies", desc: "Local legal aid organizations provide free civil legal services to low-income individuals, including people with disabilities. Find your local legal aid at lawhelp.org.", url: "lawhelp.org", phone: "Find local legal aid at lawhelp.org" },
            { name: "Law School Clinics", desc: "Many law schools have disability rights clinics that provide free legal services under faculty supervision. Contact law schools in your area.", url: "lawschoolclinics.org", phone: "Contact local law schools" },
            { name: "ADA National Network", desc: "10 regional ADA centers that provide free information, training, and technical assistance on the ADA.", url: "adata.org", phone: "1-800-949-4232" },
          ].map(r => (
            <div key={r.name} className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <h4 className="font-bold text-gray-900 mb-1">{r.name}</h4>
              <p className="text-sm text-gray-600 mb-2">{r.desc}</p>
              <div className="flex flex-wrap gap-3 text-xs">
                <a href={`https://${r.url}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold hover:underline" style={{ color: COLOR }}><ExternalLink className="h-3 w-3" />{r.url}</a>
                <span className="text-gray-500 flex items-center gap-1"><Phone className="h-3 w-3" />{r.phone}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>When to Hire a Disability Rights Attorney</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {["You've been denied a reasonable accommodation after requesting it in writing", "You've been fired or demoted because of your disability", "Your child's school is refusing to provide IEP services", "You've been denied housing because of your disability", "You've filed a complaint and it wasn't resolved", "You're facing a due process hearing", "You need to sue for damages", "You're dealing with a complex benefits denial"].map(s => (
            <div key={s} className="flex items-start gap-2 rounded-xl border border-gray-100 bg-white p-3 shadow-sm text-sm text-gray-700">
              <Scale className="h-4 w-4 shrink-0 mt-0.5" style={{ color: COLOR }} />
              {s}
            </div>
          ))}
        </div>
      </section>

      <GuideActions
        guideId="advocates-legal-aid"
        guideTitle="Legal Aid & Free Legal Help"
        guideHref="/advocates/legal-aid"
        hubName="Advocates & Legal Hub"
        accentColor={COLOR}
        relatedProfessionals={[
          { label: "Disability Rights Attorney", searchQuery: "disability rights attorney", description: "Attorneys specializing in disability rights law" },
          { label: "Protection & Advocacy Specialist", searchQuery: "protection advocacy disability", description: "Free legal advocates for people with disabilities" },
          { label: "Legal Aid Attorney", searchQuery: "legal aid attorney disability", description: "Free legal services for low-income people with disabilities" },
        ]}
      />
    </HubLayout>
  );
}

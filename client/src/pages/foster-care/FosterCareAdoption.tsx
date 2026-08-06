// Foster-to-Adopt Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Baby, Building2, ExternalLink, CheckCircle, ChevronRight } from "lucide-react";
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

export default function FosterCareAdoption() {
  return (
    <HubLayout hubTitle="Foster-to-Adopt" hubTagline="Adopting from foster care: process, adoption subsidy, post-adoption support, and what to expect" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Users} navItems={FOSTER_NAV} rootLabel="Foster Care Hub" rootHref="/foster-care">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Adopting from foster care is the most affordable way to adopt and gives a permanent home to a child who truly needs one. Over <strong>100,000 children in US foster care</strong> are legally free for adoption and waiting for a family. Adoption from foster care is typically free or very low cost, and adoptive families receive ongoing financial and medical support.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Foster-to-Adopt vs. Direct Adoption</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr style={{ backgroundColor: HUB_BG }}><th className="text-left px-4 py-2 font-semibold text-gray-700">Factor</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Foster-to-Adopt</th><th className="text-left px-4 py-2 font-semibold text-gray-700">Direct Adoption from Foster Care</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["Cost", "Free to minimal", "Free to minimal"],
                ["Timeline", "Variable — depends on reunification", "6-18 months typically"],
                ["Uncertainty", "High — reunification is primary goal", "Low — child is already legally free"],
                ["Child's age", "All ages, including infants", "Often older children (8+)"],
                ["Process", "Foster first, adopt if reunification fails", "Apply specifically for waiting children"],
                ["Support", "Foster care stipend + adoption subsidy after finalization", "Adoption subsidy from day one"],
              ].map(([factor, foster, direct]) => (
                <tr key={factor} className="bg-white even:bg-gray-50"><td className="px-4 py-2 font-medium">{factor}</td><td className="px-4 py-2 text-gray-600">{foster}</td><td className="px-4 py-2 text-gray-600">{direct}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>The Adoption Process from Foster Care</h2>
        <div className="space-y-3 mb-4">
          {[
            { step: "1", title: "Get Licensed as a Foster Parent", desc: "The first step is completing foster parent licensing (home study, background checks, training). This is the same process whether you plan to foster, adopt, or both." },
            { step: "2", title: "Be Matched with a Child", desc: "For foster-to-adopt, you'll be matched with a child whose plan is reunification but who may become available for adoption. For direct adoption, you'll be matched with a child who is already legally free." },
            { step: "3", title: "Placement", desc: "The child is placed in your home. For foster-to-adopt placements, you'll work toward reunification while also being prepared to adopt if that becomes the plan." },
            { step: "4", title: "Termination of Parental Rights (TPR)", desc: "If reunification is not possible, the court terminates parental rights, legally freeing the child for adoption." },
            { step: "5", title: "Negotiate Adoption Assistance", desc: "Before finalization, negotiate your adoption assistance agreement with the state. This determines your monthly subsidy and Medicaid coverage. You cannot renegotiate upward after finalization." },
            { step: "6", title: "Finalization", desc: "A court hearing finalizes the adoption. The child receives a new birth certificate with your name. You are now legally the child's parent." },
          ].map(s => (
            <div key={s.step} className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-full text-white font-bold text-sm shrink-0" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div><h4 className="font-semibold text-gray-900 mb-1">{s.title}</h4><p className="text-sm text-gray-600">{s.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Post-Adoption Support</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "Post-Adoption Services", desc: "Many states offer post-adoption services including therapy, support groups, respite care, and crisis intervention for adoptive families." },
            { name: "North American Council on Adoptable Children (NACAC)", url: "nacac.org", desc: "Advocacy and support for adoptive families. Publishes the Adoption Subsidy Resource Center." },
            { name: "AdoptUSKids", url: "adoptuskids.org", desc: "National resource for families adopting from foster care. Photo listings of waiting children and family support resources." },
            { name: "Dave Thomas Foundation for Adoption", url: "davethomasfoundation.org", desc: "Advocates for foster care adoption. Provides grants to employers offering adoption benefits." },
          ].map(r => (
            <div key={r.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{r.name}</h4>
              {r.url && <p className="text-xs text-gray-500 mb-1">{r.url}</p>}
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>
          <GuideActions
        guideId="foster-care-adoption"
        guideTitle="Foster-to-Adopt Guide"
        guideHref="/foster-care/adoption"
        hubName="Foster Care Hub"
        accentColor="oklch(0.55 0.15 30)"
    relatedProfessionals={[
      { label: "Adoption Attorney", searchQuery: "adoption attorney foster care", description: "Attorneys specializing in foster-to-adopt cases" },
      { label: "Adoption Social Worker", searchQuery: "adoption social worker", description: "Social workers who facilitate adoptions from foster care" },
      { label: "Post-Adoption Therapist", searchQuery: "post adoption therapist", description: "Therapists specializing in post-adoption adjustment" },
      { label: "Adoption Support Group", searchQuery: "adoption support group", description: "Support groups for adoptive families" },
    ]}
      />
    </HubLayout>
  );
}

// Foster Care Legal Rights Hub Page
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

export default function FosterCareLegal() {
  return (
    <HubLayout hubTitle="Foster Care Legal Rights" hubTagline="ASFA, ICPC, sibling rights, court process, and legal protections for children and families" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Scale} navItems={FOSTER_NAV} rootLabel="Foster Care Hub" rootHref="/foster-care">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">The foster care system is governed by a complex web of federal and state laws. Understanding these laws empowers foster parents, birth families, and foster youth to advocate for children's best interests. This guide covers the key legal frameworks and rights that every foster care participant should know.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Federal Laws</h2>
        <div className="space-y-3 mb-4">
          {[
            { name: "Adoption and Safe Families Act (ASFA)", year: "1997", desc: "Establishes the 15/22 rule: if a child has been in foster care for 15 of the past 22 months, the state must file for termination of parental rights (TPR) unless the child is with a relative, there is a compelling reason not to, or the state has not provided reasonable services." },
            { name: "Fostering Connections to Success Act", year: "2008", desc: "Allows states to extend foster care to age 21, requires sibling placement together when possible, requires notification of relatives when a child enters care, and provides kinship navigator programs." },
            { name: "Every Student Succeeds Act (ESSA)", year: "2015", desc: "Requires school stability for foster children (right to remain in school of origin), immediate enrollment, and transportation to school of origin." },
            { name: "Family First Prevention Services Act", year: "2018", desc: "Prioritizes family preservation services and limits the use of congregate care. Requires states to use evidence-based prevention services before placing children in foster care." },
            { name: "Indian Child Welfare Act (ICWA)", year: "1978", desc: "Provides special protections for Native American children in foster care and adoption proceedings. Requires placement preference with extended family, tribal members, or other Native American families." },
          ].map(law => (
            <div key={law.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h4 className="font-semibold text-gray-900">{law.name}</h4>
                <span className="text-xs text-gray-500 shrink-0">{law.year}</span>
              </div>
              <p className="text-sm text-gray-600">{law.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Foster Child Rights</h2>
        <p className="text-gray-700 mb-4">Foster children have legal rights that must be respected by agencies, foster parents, and courts. Many states have a Foster Child Bill of Rights.</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {["Right to be safe and free from abuse, neglect, and exploitation", "Right to be placed with siblings whenever possible", "Right to maintain contact with birth family (unless court orders otherwise)", "Right to attend school and receive appropriate educational services", "Right to receive medical, dental, and mental health care", "Right to be placed in the least restrictive setting appropriate to their needs", "Right to be heard in court proceedings affecting them", "Right to have a consistent caseworker", "Right to know their rights and have them explained in age-appropriate language", "Right to receive independent living services if aging out of care"].map(r => (
            <div key={r} className="flex items-start gap-2 rounded-xl border border-gray-100 bg-white p-3 shadow-sm text-sm text-gray-700">
              <CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />{r}
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>The Court Process</h2>
        <div className="space-y-3">
          {[
            { stage: "Removal & Initial Hearing", desc: "When a child is removed from their home, a court hearing must be held within 24-72 hours. The court determines whether removal was necessary and whether the child should remain in care." },
            { stage: "Adjudication Hearing", desc: "The court determines whether abuse or neglect occurred. This is typically held within 30-90 days of removal." },
            { stage: "Disposition Hearing", desc: "The court decides the child's placement and the services the family must complete for reunification. A case plan is established." },
            { stage: "Review Hearings", desc: "Held every 6 months to review the case plan progress and the child's wellbeing. Foster parents have the right to be heard at these hearings." },
            { stage: "Permanency Hearing", desc: "Held within 12 months of removal. The court determines the permanent plan for the child — reunification, adoption, guardianship, or another planned permanent living arrangement." },
            { stage: "Termination of Parental Rights (TPR)", desc: "If reunification is not possible, the court may terminate parental rights, freeing the child for adoption. This is a permanent, irrevocable action." },
          ].map(s => (
            <div key={s.stage} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{s.stage}</h4>
              <p className="text-sm text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Foster Parent Legal Rights</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "Right to Be Heard in Court", desc: "Foster parents have the right to be heard at all court hearings affecting a child in their care. You can submit written statements or appear in person." },
            { title: "Right to Information", desc: "Foster parents have the right to receive information about the child's background, medical history, and case plan — to the extent it affects their ability to care for the child." },
            { title: "Right to Appeal Placement Decisions", desc: "Foster parents have the right to appeal agency decisions, including removal of a child from their home. Procedures vary by state." },
            { title: "Right to Notification", desc: "Foster parents must be notified of all court hearings, case plan changes, and significant events affecting the child in their care." },
          ].map(r => (
            <div key={r.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{r.title}</h4>
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>
          <GuideActions
        guideId="foster-care-legal"
        guideTitle="Foster Care Legal Rights"
        guideHref="/foster-care/legal"
        hubName="Foster Care Hub"
        accentColor="oklch(0.55 0.15 30)"
    relatedProfessionals={[
      { label: "Child Welfare Attorney", searchQuery: "child welfare attorney", description: "Attorneys specializing in foster care and child welfare law" },
      { label: "CASA Volunteer", searchQuery: "CASA court appointed special advocate", description: "Court-appointed advocates for foster children" },
      { label: "Foster Parent Advocate", searchQuery: "foster parent advocate", description: "Advocates who support foster parents' legal rights" },
      { label: "Adoption Attorney", searchQuery: "adoption attorney", description: "Attorneys specializing in foster-to-adopt cases" },
    ]}
      />
    </HubLayout>
  );
}

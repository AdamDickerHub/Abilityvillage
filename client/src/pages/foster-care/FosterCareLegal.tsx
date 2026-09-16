import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Baby, Building2, ExternalLink, CheckCircle, ChevronRight, AlertTriangle, HandHeart, Brain, Stethoscope, Shield, FileText } from "lucide-react";
import SEO from "@/components/SEO";

const FOSTER_NAV: HubNavItem[] = [
  { label: "Foster Care Resource Hub", href: "/foster-care", icon: Home },
  { label: "Becoming a Foster Parent", href: "/foster-care/parents", icon: Heart },
  { label: "Children with Disabilities", href: "/foster-care/children-disabilities", icon: Baby },
  { label: "Financial Support", href: "/foster-care/financial", icon: DollarSign },
  { label: "Agencies & Choosing", href: "/foster-care/agencies", icon: Building2 },
  { label: "Legal Rights", href: "/foster-care/legal", icon: Scale },
  { label: "Aging Out & Transition", href: "/foster-care/transition", icon: BookOpen },
  { label: "Foster-to-Adopt", href: "/foster-care/adoption", icon: Users },
  { label: "International Systems", href: "/foster-care/international", icon: Globe },
  { label: "Support & Respite Care", href: "/foster-care/support", icon: HandHeart },
  { label: "Trauma-Informed Parenting", href: "/foster-care/trauma", icon: Brain },
  { label: "Child Mental Health", href: "/foster-care/mental-health", icon: Stethoscope },
];
const HUB_COLOR = "oklch(0.55 0.15 30)";
const HUB_BG = "oklch(0.98 0.02 30)";

export default function FosterCareLegal() {
  return (
    <>
    <SEO title="Foster Care Legal Rights — Foster Care Resource Hub" description="Legal rights of foster parents and foster children — ICPC, ASFA, and navigating the child welfare system." url="/foster-care/legal" 
        breadcrumbs={[
          { name: "Foster Care Resource Hub", url: "https://abilityvillage.com/foster-care" },
          { name: "Foster Care Legal Rights", url: "https://abilityvillage.com/foster-care/legal" },
        ]}
      />
<HubLayout hubTitle="Legal Rights in Foster Care" hubTagline="Rights of foster parents, foster children, birth families, and how the court process works" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Scale} navItems={FOSTER_NAV} rootLabel="Foster Care Resource Hub" rootHref="/foster-care">

      <div className="prose prose-gray max-w-none mb-10">
        <p className="text-gray-700 text-lg leading-relaxed">The foster care system is governed by a complex web of federal and state laws. Understanding your legal rights — and the rights of the children in your care — is essential for effective advocacy. This guide covers the key laws, the court process, and what you can do when things go wrong.</p>
      </div>

      {/* Key Federal Laws */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Key Federal Laws Governing Foster Care</h2>
        <div className="space-y-3">
          {[
            { law: "Social Security Act — Title IV-E", year: "1980", desc: "The primary federal funding mechanism for foster care. Establishes eligibility requirements for federal foster care payments, adoption assistance, and independent living services. States must comply with Title IV-E requirements to receive federal funding.", badge: "Funding" },
            { law: "Adoption Assistance and Child Welfare Act", year: "1980", desc: "Requires states to make 'reasonable efforts' to prevent removal and to reunify families. Established the concept of 'permanency planning' — every child must have a permanent plan (reunification, adoption, guardianship, or another planned permanent living arrangement).", badge: "Permanency" },
            { law: "Adoption and Safe Families Act (ASFA)", year: "1997", desc: "Prioritizes child safety over family reunification. Requires states to file for termination of parental rights if a child has been in foster care for 15 of the most recent 22 months (with exceptions). Established adoption incentive payments to states.", badge: "Safety" },
            { law: "Foster Care Independence Act (Chafee Act)", year: "1999", desc: "Provides funding for independent living services for youth aging out of foster care. Established the Education and Training Voucher (ETV) program providing up to $5,000/year for post-secondary education. Extended Medicaid to age 21 for former foster youth.", badge: "Aging Out" },
            { law: "Fostering Connections to Success Act", year: "2008", desc: "Extended federal foster care funding to age 21 (optional for states). Required states to develop transition plans for youth aging out. Promoted kinship care and sibling connections. Required educational stability for foster children.", badge: "Extended Care" },
            { law: "Every Student Succeeds Act (ESSA)", year: "2015", desc: "Requires school districts to immediately enroll foster children, maintain school stability (right to remain in school of origin), and designate a foster care liaison at each district. Foster children must receive the same Title I services as other students.", badge: "Education" },
            { law: "Family First Prevention Services Act", year: "2018", desc: "Shifted federal funding toward prevention services to keep families together. Limited federal funding for group homes and residential placements. Expanded support for kinship caregivers. Emphasized evidence-based prevention programs.", badge: "Prevention" },
          ].map(l => (
            <div key={l.law} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="font-semibold text-gray-900 text-sm">{l.law}</h4>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: HUB_COLOR }}>{l.badge}</span>
                  <span className="text-xs text-gray-400">{l.year}</span>
                </div>
                <p className="text-sm text-gray-600">{l.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Rights of Foster Parents */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Rights of Foster Parents</h2>
        <p className="text-gray-600 mb-5">Foster parents have legal rights that many don't know about. Knowing your rights helps you advocate effectively for the children in your care.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">Information Rights</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {[
                "Right to receive information about the child's history, needs, and case plan before placement",
                "Right to be notified of all court hearings related to the child",
                "Right to attend court hearings and provide input to the judge",
                "Right to be notified before a child is removed from your home",
                "Right to receive copies of the child's medical and educational records",
                "Right to be informed of the child's case plan and permanency goal",
              ].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">Participation Rights</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {[
                "Right to participate in case planning meetings and reviews",
                "Right to provide written or verbal input to the court",
                "Right to be considered as a placement option if the child needs to be moved",
                "Right to be considered as an adoptive placement if the child becomes legally free",
                "Right to appeal a licensing decision or placement removal",
                "Right to file a complaint against your agency without retaliation",
              ].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}
            </ul>
          </div>
        </div>
        <div className="mt-4 rounded-2xl border border-amber-100 bg-amber-50 p-4">
          <div className="flex items-start gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-700"><strong>Important:</strong> Foster parent rights vary significantly by state. Many states have enacted a "Foster Parent Bill of Rights." Check your state's specific statutes and ask your agency for a written copy of your rights.</p>
          </div>
        </div>
      </section>

      {/* Rights of Foster Children */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Rights of Foster Children</h2>
        <p className="text-gray-600 mb-5">Children in foster care have extensive legal rights. As a foster parent, you are their primary advocate for these rights.</p>
        <div className="space-y-3">
          {[
            { right: "Right to Safety", desc: "Every child in foster care has the right to be free from abuse, neglect, and exploitation. If you witness or suspect abuse in another foster home or institutional setting, you are a mandated reporter and must report it." },
            { right: "Right to Education", desc: "Foster children have the right to remain in their school of origin (ESSA), receive special education services (IDEA), be immediately enrolled even without records, and have an educational surrogate if needed." },
            { right: "Right to Healthcare", desc: "All foster children are entitled to comprehensive Medicaid coverage including mental health services, dental, vision, and specialty care. They have the right to a medical examination within 30 days of placement." },
            { right: "Right to Sibling Contact", desc: "Courts must make reasonable efforts to place siblings together. If siblings are separated, they have the right to regular visitation. Foster parents should actively support sibling relationships." },
            { right: "Right to Cultural Identity", desc: "Foster children have the right to maintain their cultural, racial, religious, and linguistic identity. The Indian Child Welfare Act (ICWA) provides special protections for Native American children." },
            { right: "Right to Participate in Case Planning", desc: "Children age 14 and older must be included in their own case planning meetings and have the right to have two people of their choosing attend these meetings." },
            { right: "Right to a Court-Appointed Advocate (CASA)", desc: "Many jurisdictions appoint a Court Appointed Special Advocate (CASA) volunteer to represent the child's best interests in court. Foster parents should support and cooperate with the CASA." },
            { right: "Right to Normalcy", desc: "The Preventing Sex Trafficking and Strengthening Families Act (2014) established the 'reasonable and prudent parent standard' — foster parents can make everyday parenting decisions (sports, sleepovers, activities) without prior agency approval." },
          ].map(r => (
            <div key={r.right} className="flex gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <Shield className="h-4 w-4 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />
              <div>
                <h4 className="font-semibold text-gray-900 text-sm mb-1">{r.right}</h4>
                <p className="text-sm text-gray-600">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Court Process */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>The Court Process in Foster Care</h2>
        <p className="text-gray-600 mb-5">Understanding the court process helps you know what to expect and how to participate effectively.</p>
        <div className="space-y-3">
          {[
            { hearing: "Removal / Emergency Hearing", timing: "Within 24–72 hours of removal", desc: "The court reviews the emergency removal and decides whether the child should remain in foster care or be returned home. Parents are notified. Foster parents are typically not present at this hearing." },
            { hearing: "Detention / Shelter Care Hearing", timing: "Within 72 hours", desc: "The court determines whether there is probable cause to believe the child was abused or neglected and whether continued removal is necessary. A temporary placement order is issued." },
            { hearing: "Adjudicatory / Jurisdictional Hearing", timing: "30–90 days after removal", desc: "The court determines whether the allegations of abuse or neglect are true. This is similar to a trial. If the court finds jurisdiction, the child becomes a dependent of the court." },
            { hearing: "Dispositional Hearing", timing: "Within 30 days of adjudication", desc: "The court approves the case plan and determines the child's placement. The permanency goal is established (reunification, adoption, guardianship, etc.). Foster parents may submit written statements." },
            { hearing: "Review Hearings", timing: "Every 3–6 months", desc: "The court reviews the family's progress toward the case plan goals. Foster parents have the right to attend and provide input. This is your opportunity to inform the court about the child's needs and progress." },
            { hearing: "Permanency Hearing", timing: "Within 12 months of removal", desc: "The court determines the permanent plan for the child. If reunification is not progressing, the court may change the permanency goal to adoption, guardianship, or another planned permanent living arrangement." },
            { hearing: "Termination of Parental Rights (TPR)", timing: "If reunification fails", desc: "The most serious hearing in the process. The court permanently terminates the legal relationship between the child and birth parents. After TPR, the child is legally free for adoption. Foster parents may be called as witnesses." },
            { hearing: "Adoption Finalization", timing: "6–12 months after TPR", desc: "The legal process that creates the permanent parent-child relationship between the adoptive family and the child. Foster parents who are adopting attend this hearing, which is typically a joyful celebration." },
          ].map((h, i) => (
            <div key={h.hearing} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-full text-white font-bold text-xs shrink-0 mt-0.5" style={{ backgroundColor: HUB_COLOR }}>{i + 1}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="font-semibold text-gray-900 text-sm">{h.hearing}</h4>
                  <span className="text-xs text-gray-400">{h.timing}</span>
                </div>
                <p className="text-sm text-gray-600">{h.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* When Things Go Wrong */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>When Things Go Wrong: Your Options</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "File a Complaint with Your Agency", desc: "Every agency must have a formal grievance process. File complaints in writing and keep copies. Escalate to the agency director if the caseworker level doesn't resolve the issue." },
            { title: "Contact Your State Child Welfare Ombudsman", desc: "Many states have an independent ombudsman who investigates complaints about the child welfare system. They can advocate for you when the agency is unresponsive." },
            { title: "Speak to the Judge at a Court Hearing", desc: "Foster parents have the right to address the court at review hearings. Prepare a written statement and request time to speak. Judges take foster parent input seriously." },
            { title: "Contact Your State Legislators", desc: "State legislators oversee the child welfare system. If you're experiencing systemic problems, your state representative or senator may be able to intervene or escalate." },
            { title: "Consult a Family Law Attorney", desc: "If a child is being removed from your home without cause, or if you believe the child's rights are being violated, consult an attorney who specializes in child welfare law." },
            { title: "Contact the National Foster Parent Association", desc: "NFPA can provide guidance, connect you with advocates, and in some cases intervene with state agencies on behalf of foster families." },
          ].map(o => (
            <div key={o.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{o.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{o.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Legal Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "Child Welfare Information Gateway — Legal", url: "https://childwelfare.gov/topics/systemwide/laws-policies/", desc: "Federal and state laws governing child welfare, foster care, and adoption." },
            { title: "National Foster Parent Association", url: "https://nfpaonline.org", desc: "Advocacy, legal resources, and support for foster families." },
            { title: "Children's Defense Fund", url: "https://childrensdefense.org", desc: "Advocacy organization focused on children's rights, including foster care reform." },
            { title: "Legal Services Corporation", url: "https://lsc.gov/about-lsc/what-legal-aid/find-legal-aid", desc: "Find free legal aid in your area for foster care legal issues." },
          ].map(r => (
            <a key={r.title} href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md transition-all group">
              <ExternalLink className="h-4 w-4 shrink-0 mt-0.5 text-gray-400 group-hover:text-gray-600" />
              <div><div className="font-semibold text-sm text-gray-900 group-hover:underline">{r.title}</div><div className="text-xs text-gray-500 mt-0.5">{r.desc}</div></div>
            </a>
          ))}
        </div>
      </section>
    </HubLayout>
    </>
  );
}

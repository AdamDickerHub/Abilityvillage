// Foster Parents Guide Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Baby, Building2, ExternalLink, CheckCircle, ChevronRight, Phone, AlertTriangle } from "lucide-react";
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

export default function FosterParents() {
  return (
    <HubLayout hubTitle="Becoming a Foster Parent" hubTagline="Requirements, training, licensing, home study, and what to expect" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Heart} navItems={FOSTER_NAV} rootLabel="Foster Care Hub" rootHref="/foster-care">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Becoming a foster parent is one of the most meaningful things a person can do. There are approximately <strong>400,000 children in foster care</strong> in the United States on any given day, and over <strong>100,000 are waiting to be adopted</strong>. Foster parents provide safe, stable, and nurturing homes for children who have experienced abuse, neglect, or family crisis. This guide walks you through every step of the process.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Basic Requirements to Foster</h2>
        <p className="text-gray-700 mb-4">Requirements vary by state and agency, but most share these core criteria:</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Universal Requirements</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["Must be at least 18-21 years old (varies by state)", "Pass background checks (criminal, child abuse registry)", "Have adequate space — most states require each child to have their own bed and adequate square footage", "Be financially stable (not necessarily wealthy — foster care provides a monthly stipend)", "Complete pre-service training (typically 30-40 hours)", "Pass a home study evaluation", "Provide references (personal and professional)", "Complete first aid and CPR certification"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Who Can Foster</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["Single individuals", "Married couples", "Unmarried couples (in most states)", "Same-sex couples", "People who rent (not just homeowners)", "People with disabilities (evaluated individually)", "People who work full-time (with childcare plan)", "People of all races, religions, and backgrounds"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>The Licensing Process Step by Step</h2>
        <div className="space-y-3 mb-4">
          {[
            { step: "1", title: "Attend an Information Meeting", desc: "Most agencies require an orientation session before you begin. This is a no-commitment opportunity to learn about the process, ask questions, and meet agency staff." },
            { step: "2", title: "Submit Your Application", desc: "Complete the agency or state application. This includes personal information, household members, employment, finances, and your motivation for fostering." },
            { step: "3", title: "Background Checks", desc: "All household members 18+ will undergo criminal background checks and child abuse/neglect registry checks. Some states require fingerprinting." },
            { step: "4", title: "Pre-Service Training", desc: "Complete required training hours (typically 30-40 hours) covering child development, trauma-informed care, behavior management, cultural sensitivity, and the foster care system." },
            { step: "5", title: "Home Study", desc: "A social worker visits your home multiple times to assess your living situation, interview household members, review references, and evaluate your readiness to foster. This is not a 'white glove inspection' — it's about safety and fit." },
            { step: "6", title: "Receive Your License", desc: "Once approved, you receive a foster care license specifying the age range and number of children you're approved to care for. The process typically takes 3-6 months." },
          ].map(s => (
            <div key={s.step} className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-full text-white font-bold text-sm shrink-0" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div><h4 className="font-semibold text-gray-900 mb-1">{s.title}</h4><p className="text-sm text-gray-600">{s.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>What to Expect When a Child is Placed</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {[
            { title: "The First Days", desc: "Children entering foster care have often experienced trauma. Expect grief, anger, testing behaviors, and withdrawal. These are normal responses to loss and uncertainty — not personal attacks." },
            { title: "Trauma-Informed Parenting", desc: "Children in foster care often have developmental delays, attachment difficulties, and trauma responses. Trauma-informed parenting focuses on safety, connection, and regulation rather than compliance." },
            { title: "Working with the Birth Family", desc: "Most foster care placements are temporary, with reunification as the goal. You may be asked to facilitate visits with birth parents. This can be challenging but is essential for children's wellbeing." },
            { title: "Your Support Team", desc: "You'll have a caseworker assigned to the child and access to agency support. Don't hesitate to ask for help — foster parents who use support resources have better outcomes." },
          ].map(t => (
            <div key={t.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{t.title}</h4>
              <p className="text-sm text-gray-600">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Foster Parent Support Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "National Foster Parent Association (NFPA)", url: "nfpaonline.org", desc: "Advocacy, training, and support for foster parents nationwide. Annual conference and regional chapters." },
            { name: "Foster Club", url: "fosterclub.com", desc: "Resources for foster youth and foster families. Peer support and advocacy." },
            { name: "Therapeutic Foster Care", url: "childwelfare.gov", desc: "Specialized training and higher stipends for foster parents caring for children with significant behavioral or mental health needs." },
            { name: "Foster Parent College", url: "fosterparentcollege.com", desc: "Online training courses for foster parents. Covers trauma, attachment, behavior, and more." },
          ].map(r => (
            <div key={r.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{r.name}</h4>
              <p className="text-xs text-gray-500 mb-1">{r.url}</p>
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>
          <GuideActions
        guideId="foster-care-parents"
        guideTitle="Becoming a Foster Parent"
        guideHref="/foster-care/parents"
        hubName="Foster Care Hub"
        accentColor="oklch(0.55 0.15 30)"
    relatedProfessionals={[
      { label: "Licensed Foster Care Agency", searchQuery: "foster care agency licensed", description: "Agencies that license and support foster families" },
      { label: "Foster Care Caseworker", searchQuery: "foster care caseworker social worker", description: "Social workers who support foster placements" },
      { label: "Trauma-Informed Therapist", searchQuery: "trauma informed therapist children", description: "Therapists specializing in childhood trauma" },
      { label: "Foster Parent Trainer", searchQuery: "foster parent training", description: "Trainers who provide foster parent education" },
    ]}
      />
    </HubLayout>
  );
}

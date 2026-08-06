// Foster Children with Disabilities Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Baby, Building2, ExternalLink, CheckCircle, ChevronRight, Brain, AlertTriangle } from "lucide-react";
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

export default function FosterChildrenDisabilities() {
  return (
    <HubLayout hubTitle="Foster Children with Disabilities" hubTagline="IEP rights, trauma-informed care, therapeutic placements, and stability strategies" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Baby} navItems={FOSTER_NAV} rootLabel="Foster Care Hub" rootHref="/foster-care">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Children in foster care are <strong>disproportionately affected by disabilities</strong>. Studies show that 30-40% of children in foster care have a diagnosed disability, compared to 13% of the general child population. The intersection of trauma, disability, and placement instability creates unique challenges — but also unique opportunities for foster parents who are prepared and supported.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Common Disabilities in Foster Children</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {[
            { title: "Developmental Delays", desc: "Delays in speech, motor skills, cognitive development, or adaptive behavior — often related to prenatal substance exposure, neglect, or lack of stimulation." },
            { title: "ADHD", desc: "Attention-Deficit/Hyperactivity Disorder is significantly more prevalent in foster children. Often complicated by trauma, which can mimic ADHD symptoms." },
            { title: "PTSD & Trauma", desc: "Complex trauma (C-PTSD) from chronic abuse, neglect, or multiple placements. Manifests as hypervigilance, emotional dysregulation, and attachment difficulties." },
            { title: "Autism Spectrum Disorder", desc: "ASD is more common in foster care. Children with ASD need structured environments, consistent routines, and specialized support." },
            { title: "Fetal Alcohol Spectrum Disorder (FASD)", desc: "Caused by prenatal alcohol exposure. Affects memory, executive function, and social skills. Often misdiagnosed as ADHD or behavioral disorders." },
            { title: "Intellectual Disability", desc: "Ranges from mild to profound. Foster parents need training in adaptive communication, behavior support, and accessing special education services." },
          ].map(d => (
            <div key={d.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{d.title}</h4>
              <p className="text-xs text-gray-600">{d.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Education Rights for Foster Children with Disabilities</h2>
        <p className="text-gray-700 mb-4">Foster children with disabilities have the same education rights as all children with disabilities under IDEA (Individuals with Disabilities Education Act), plus additional protections under the Every Student Succeeds Act (ESSA) and the Fostering Connections Act.</p>
        <div className="space-y-3 mb-4">
          {[
            { title: "IEP Rights", desc: "Foster children with disabilities are entitled to a free and appropriate public education (FAPE) through an Individualized Education Program (IEP). Foster parents have the right to participate in IEP meetings and must be notified of all meetings." },
            { title: "School Stability", desc: "Under the Every Student Succeeds Act, foster children have the right to remain in their school of origin even when they change placements. The local educational agency must provide transportation." },
            { title: "Immediate Enrollment", desc: "Foster children must be immediately enrolled in school even if records are not available. Schools cannot delay enrollment due to missing immunization records or other documentation." },
            { title: "Educational Surrogate", desc: "If no parent or guardian is available to make educational decisions, the school must appoint an educational surrogate parent to advocate for the child's special education rights." },
          ].map(r => (
            <div key={r.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{r.title}</h4>
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Trauma-Informed Care for Foster Children</h2>
        <p className="text-gray-700 mb-4">Trauma-informed care recognizes that most foster children have experienced significant trauma and that their behaviors are often trauma responses, not deliberate defiance. Key principles:</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { principle: "Safety First", desc: "Create physical and emotional safety. Predictable routines, clear expectations, and a calm environment help children feel safe enough to begin healing." },
            { principle: "Trustworthiness", desc: "Be consistent and transparent. Follow through on promises. Children who have been let down by adults need to see that adults can be trusted." },
            { principle: "Peer Support", desc: "Connect children with peers who have similar experiences. Foster youth peer support groups can be transformative." },
            { principle: "Collaboration", desc: "Work with the child, not on them. Involve them in decisions about their care as much as developmentally appropriate." },
            { principle: "Empowerment", desc: "Help children develop a sense of agency and competence. Celebrate small wins. Focus on strengths, not deficits." },
            { principle: "Cultural Humility", desc: "Recognize and respect the child's cultural background, identity, and connections to their community and birth family." },
          ].map(p => (
            <div key={p.principle} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{p.principle}</h4>
              <p className="text-xs text-gray-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Therapeutic Foster Care</h2>
        <p className="text-gray-700 mb-4">Therapeutic Foster Care (TFC) is a specialized placement for children with significant behavioral, emotional, or developmental needs. TFC foster parents receive additional training, higher stipends, and more intensive support.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "What TFC Provides", items: ["Higher monthly stipend (often 2-3x standard rate)", "Intensive pre-service and ongoing training", "Regular consultation with mental health professionals", "Smaller caseloads for caseworkers", "24/7 crisis support line", "Respite care built into the program"] },
            { title: "Who TFC Serves", items: ["Children with serious emotional disturbances (SED)", "Children with significant behavioral challenges", "Children with developmental disabilities", "Children transitioning from residential treatment", "Medically complex children", "Children who have had multiple placement disruptions"] },
          ].map(s => (
            <div key={s.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">{s.title}</h4>
              <ul className="space-y-1">{s.items.map(i => <li key={i} className="text-sm text-gray-600 flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
          <GuideActions
        guideId="foster-care-children-disabilities"
        guideTitle="Foster Children with Disabilities"
        guideHref="/foster-care/children-disabilities"
        hubName="Foster Care Hub"
        accentColor="oklch(0.55 0.15 30)"
    relatedProfessionals={[
      { label: "Special Education Advocate", searchQuery: "special education advocate IEP", description: "Advocates who help foster children access IEP services" },
      { label: "Developmental Pediatrician", searchQuery: "developmental pediatrician", description: "Pediatricians specializing in developmental disabilities" },
      { label: "Trauma Therapist (Children)", searchQuery: "trauma therapist children foster", description: "Therapists specializing in foster child trauma" },
      { label: "Occupational Therapist (Pediatric)", searchQuery: "occupational therapist pediatric", description: "OTs who work with children with disabilities" },
      { label: "BCBA / ABA Therapist", searchQuery: "BCBA ABA therapist autism", description: "Behavior analysts for children with autism or behavioral needs" },
    ]}
      />
    </HubLayout>
  );
}

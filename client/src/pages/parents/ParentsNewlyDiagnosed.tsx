// Parents: Newly Diagnosed Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, BookOpen, DollarSign, Brain, Users, Globe, Baby, Scale, ExternalLink, CheckCircle, ChevronRight, AlertTriangle, Lightbulb } from "lucide-react";
import GuideActions from "@/components/GuideActions";


const PARENTS_NAV: HubNavItem[] = [
  { label: "Parents Hub", href: "/parents", icon: Home },
  { label: "Newly Diagnosed", href: "/parents/newly-diagnosed", icon: Baby },
  { label: "School & IEP Rights", href: "/parents/school-rights", icon: BookOpen },
  { label: "Therapy Guide", href: "/parents/therapy", icon: Brain },
  { label: "Financial Resources", href: "/parents/financial", icon: DollarSign },
  { label: "Emotional Support", href: "/parents/emotional", icon: Heart },
  { label: "Sibling Support", href: "/parents/siblings", icon: Users },
  { label: "Single Parents", href: "/parents/single-parents", icon: Scale },
  { label: "International Resources", href: "/parents/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.55 0.15 140)";
const HUB_BG = "oklch(0.97 0.02 140)";

export default function ParentsNewlyDiagnosed() {
  return (
    <HubLayout hubTitle="Your Child Was Just Diagnosed" hubTagline="First steps, emotional journey, building your team, and what to expect" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Baby} navItems={PARENTS_NAV} rootLabel="Parents Hub" rootHref="/parents">
      <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5 mb-8">
        <div className="flex items-start gap-3">
          <Heart className="h-5 w-5 text-teal-700 shrink-0 mt-0.5" />
          <p className="text-teal-800 text-sm leading-relaxed"><strong>You are not alone.</strong> Every year, millions of families receive a diagnosis for their child. The shock, grief, fear, and love you're feeling right now are all completely normal. This guide will help you take the next steps — one at a time.</p>
        </div>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>The First 30 Days: What to Do</h2>
        <div className="space-y-3 mb-4">
          {[
            { step: "1", title: "Take a breath — you don't need to do everything at once", desc: "The diagnosis is the beginning of a journey, not a deadline. Give yourself permission to process your emotions before diving into action. Your child is the same child they were yesterday." },
            { step: "2", title: "Get the full evaluation report", desc: "Ask for a complete written copy of the evaluation report. Read it carefully. If you don't understand something, ask the evaluator to explain. This report is the foundation for all future services." },
            { step: "3", title: "Request a second opinion if needed", desc: "If you have doubts about the diagnosis, a second opinion from a different specialist is always appropriate. This is especially important for conditions like autism, ADHD, and learning disabilities." },
            { step: "4", title: "Contact your child's school", desc: "If your child is school-age, contact the school and request an IEP (Individualized Education Program) evaluation. You have legal rights to special education services — don't wait for the school to contact you." },
            { step: "5", title: "Find your condition-specific community", desc: "Connect with other parents of children with the same diagnosis. Parent support groups, Facebook groups, and condition-specific organizations are invaluable sources of practical knowledge and emotional support." },
            { step: "6", title: "Start a binder", desc: "Create a physical or digital binder for all medical records, evaluation reports, school documents, insurance correspondence, and contact information. You'll reference this constantly." },
          ].map(s => (
            <div key={s.step} className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-full text-white font-bold text-sm shrink-0" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div><h4 className="font-semibold text-gray-900 mb-1">{s.title}</h4><p className="text-sm text-gray-600">{s.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Building Your Child's Support Team</h2>
        <p className="text-gray-700 mb-4">Your child's team will depend on their specific diagnosis and needs, but typically includes:</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {[
            { role: "Developmental Pediatrician", desc: "Specialist in child development and developmental disabilities. Often the primary coordinator of your child's medical care." },
            { role: "Speech-Language Pathologist (SLP)", desc: "Addresses communication, language, and feeding difficulties. One of the most commonly needed specialists." },
            { role: "Occupational Therapist (OT)", desc: "Helps with fine motor skills, sensory processing, self-care, and daily living skills." },
            { role: "Physical Therapist (PT)", desc: "Addresses gross motor skills, mobility, strength, and balance." },
            { role: "Behavioral Therapist / BCBA", desc: "Provides ABA therapy and behavior support. Essential for many children with autism." },
            { role: "Special Education Teacher", desc: "Works with your child in school to implement the IEP and provide specialized instruction." },
            { role: "School Psychologist", desc: "Conducts educational evaluations and supports emotional and behavioral needs in school." },
            { role: "Parent Advocate", desc: "A trained advocate who helps you navigate the special education system and ensure your child's rights are protected." },
          ].map(t => (
            <div key={t.role} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{t.role}</h4>
              <p className="text-xs text-gray-600">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>The Emotional Journey</h2>
        <p className="text-gray-700 mb-4">Receiving a diagnosis for your child often triggers a grief process similar to any significant loss. This is normal and does not mean you love your child any less.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {[
            { stage: "Shock & Denial", desc: "\"This can't be right.\" Initial disbelief and numbness are common protective responses. Give yourself time to absorb the news." },
            { stage: "Anger & Bargaining", desc: "\"Why my child? Why us?\" Anger at the situation, at doctors, at the universe — all normal. Bargaining (\"if I just do X, maybe it will go away\") is also common." },
            { stage: "Grief & Sadness", desc: "Mourning the future you imagined for your child. This grief is real and valid. It doesn't mean you're not grateful for the child you have." },
            { stage: "Acceptance & Action", desc: "Finding a new normal. Accepting the diagnosis doesn't mean giving up — it means channeling your energy into helping your child thrive." },
          ].map(s => (
            <div key={s.stage} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{s.stage}</h4>
              <p className="text-xs text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-teal-100 bg-teal-50 p-4">
          <h4 className="font-semibold text-teal-900 mb-2">Getting Support for Yourself</h4>
          <ul className="space-y-1 text-sm text-teal-800">{["Parent support groups (condition-specific and general)", "Individual therapy for parents — many therapists specialize in parenting children with disabilities", "Couples counseling — a diagnosis puts significant stress on relationships", "Online communities (Facebook groups, Reddit communities) for 24/7 peer support", "Respite care to give yourself breaks"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-teal-600 shrink-0 mt-0.5" />{i}</li>)}</ul>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Condition-Specific Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "Autism Speaks", url: "autismspeaks.org", desc: "Resources, research, and support for autism families. 100-Day Kit for newly diagnosed families." },
            { name: "CHADD (ADHD)", url: "chadd.org", desc: "National resource center for ADHD. Parent training, support groups, and advocacy." },
            { name: "National Down Syndrome Society", url: "ndss.org", desc: "Resources and support for Down syndrome families from diagnosis through adulthood." },
            { name: "United Cerebral Palsy", url: "ucp.org", desc: "Resources and advocacy for families affected by cerebral palsy." },
            { name: "Epilepsy Foundation", url: "epilepsy.com", desc: "Resources for families living with epilepsy. Seizure first aid and safety information." },
            { name: "AbilityHub Directory", url: "/directory", desc: "Find local specialists, therapists, and organizations for your child's specific condition." },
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
        guideId="parents-newly-diagnosed"
        guideTitle="Newly Diagnosed: First Steps"
        guideHref="/parents/newly-diagnosed"
        hubName="Parents Hub"
        accentColor="oklch(0.55 0.15 140)"
    relatedProfessionals={[
      { label: "Developmental Pediatrician", searchQuery: "developmental pediatrician", description: "Pediatricians specializing in developmental disabilities" },
      { label: "Speech-Language Pathologist", searchQuery: "speech language pathologist pediatric", description: "SLPs who work with children with disabilities" },
      { label: "Occupational Therapist (Pediatric)", searchQuery: "occupational therapist pediatric", description: "OTs who work with children with disabilities" },
      { label: "Parent Advocate", searchQuery: "parent advocate special education", description: "Advocates who help parents navigate the system" },
      { label: "Behavioral Therapist / BCBA", searchQuery: "BCBA behavioral therapist", description: "Behavior analysts for children with autism or behavioral needs" },
    ]}
      />
    </HubLayout>
  );
}

// Parents: Therapy Guide Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, BookOpen, DollarSign, Brain, Users, Globe, Baby, Scale, ExternalLink, CheckCircle, ChevronRight } from "lucide-react";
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

export default function ParentsTherapy() {
  return (
    <HubLayout hubTitle="Therapy Guide for Parents" hubTagline="ABA, OT, PT, speech therapy — what each does, how to find providers, and insurance tips" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Brain} navItems={PARENTS_NAV} rootLabel="Parents Hub" rootHref="/parents">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Therapy is one of the most powerful tools for helping children with disabilities reach their potential. But navigating the world of therapies — understanding what each does, finding qualified providers, and getting insurance to cover it — can be overwhelming. This guide breaks it all down.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>The Core Therapies</h2>
        <div className="space-y-4">
          {[
            { name: "Applied Behavior Analysis (ABA)", credential: "BCBA (Board Certified Behavior Analyst)", desc: "ABA is the most evidence-based therapy for autism spectrum disorder. It uses principles of learning to teach skills and reduce challenging behaviors. Modern ABA focuses on naturalistic, play-based approaches rather than the rigid drills of the past.", who: "Primarily for children with autism; also used for other developmental disabilities", insurance: "Mandated coverage in all 50 states for autism diagnosis", find: "Behavior Analyst Certification Board (bacb.com) — find a BCBA" },
            { name: "Speech-Language Therapy (SLP)", credential: "CCC-SLP (Certificate of Clinical Competence)", desc: "Addresses communication, language, articulation, fluency (stuttering), voice, and feeding/swallowing difficulties. One of the most commonly needed therapies for children with disabilities.", who: "Children with autism, Down syndrome, cerebral palsy, hearing loss, cleft palate, developmental delays, and many other conditions", insurance: "Covered by most insurance plans when medically necessary", find: "ASHA (asha.org) — find a certified SLP" },
            { name: "Occupational Therapy (OT)", credential: "OTR/L (Occupational Therapist Registered/Licensed)", desc: "Helps children develop fine motor skills, sensory processing, self-care skills (dressing, eating), handwriting, and daily living skills. Also addresses sensory processing disorder.", who: "Children with autism, sensory processing disorder, developmental delays, cerebral palsy, Down syndrome, and many other conditions", insurance: "Covered by most insurance plans when medically necessary", find: "AOTA (aota.org) — find an occupational therapist" },
            { name: "Physical Therapy (PT)", credential: "DPT (Doctor of Physical Therapy) or PT", desc: "Addresses gross motor skills, mobility, strength, balance, and coordination. Helps children with physical disabilities achieve maximum independence in movement.", who: "Children with cerebral palsy, muscular dystrophy, spina bifida, Down syndrome, developmental motor delays, and orthopedic conditions", insurance: "Covered by most insurance plans when medically necessary", find: "APTA (apta.org) — find a physical therapist" },
            { name: "Feeding Therapy", credential: "SLP or OT with feeding specialty", desc: "Addresses difficulties with eating, swallowing, food textures, and mealtime behaviors. Often provided by SLPs or OTs with specialized feeding training.", who: "Children with autism (picky eating), cerebral palsy, cleft palate, prematurity, and sensory processing issues", insurance: "Coverage varies — may require documentation of failure to thrive or medical necessity", find: "Ask your pediatrician for a referral to a feeding team" },
            { name: "Vision Therapy", credential: "Developmental Optometrist (OD)", desc: "Addresses visual processing, eye tracking, convergence insufficiency, and other visual skills that affect learning and daily functioning.", who: "Children with learning disabilities, traumatic brain injury, and visual processing disorders", insurance: "Coverage varies significantly — check with your insurance", find: "COVD (covd.org) — find a developmental optometrist" },
          ].map(t => (
            <div key={t.name} className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h4 className="font-bold text-gray-900">{t.name}</h4>
                <span className="text-xs font-semibold px-2 py-1 rounded-full shrink-0" style={{ backgroundColor: HUB_BG, color: HUB_COLOR }}>{t.credential}</span>
              </div>
              <p className="text-sm text-gray-600 mb-3">{t.desc}</p>
              <div className="grid sm:grid-cols-3 gap-2 text-xs">
                <div><span className="font-semibold text-gray-700">Who needs it: </span><span className="text-gray-600">{t.who}</span></div>
                <div><span className="font-semibold text-gray-700">Insurance: </span><span className="text-gray-600">{t.insurance}</span></div>
                <div><span className="font-semibold text-gray-700">Find a provider: </span><span className="text-gray-600">{t.find}</span></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Getting Insurance to Cover Therapy</h2>
        <div className="space-y-3">
          {[
            { title: "Get a physician referral", desc: "Most insurance plans require a referral from your child's pediatrician or specialist. Ask for a referral that specifies the diagnosis and the type of therapy needed." },
            { title: "Verify benefits before starting", desc: "Call your insurance company before the first appointment. Ask about: in-network providers, annual visit limits, prior authorization requirements, and copay/coinsurance amounts." },
            { title: "Request prior authorization", desc: "Many insurance plans require prior authorization for therapy. Your provider's office typically handles this, but follow up to ensure it's approved before services begin." },
            { title: "Appeal denials", desc: "Insurance denials are not final. You have the right to appeal. Ask your provider for supporting documentation and a letter of medical necessity. Many denials are overturned on appeal." },
            { title: "Use Medicaid as secondary insurance", desc: "If your child qualifies for Medicaid (including through a waiver program), it can cover therapy costs not covered by your primary insurance." },
            { title: "Early intervention services (ages 0-3)", desc: "Children under 3 with developmental delays qualify for free early intervention services through Part C of IDEA. These services are provided in the home or community and are free regardless of income." },
          ].map(t => (
            <div key={t.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{t.title}</h4>
              <p className="text-sm text-gray-600">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>
          <GuideActions
        guideId="parents-therapy-guide"
        guideTitle="Therapy Guide for Parents"
        guideHref="/parents/therapy"
        hubName="Parents Hub"
        accentColor="oklch(0.55 0.15 140)"
    relatedProfessionals={[
      { label: "Speech-Language Pathologist", searchQuery: "speech language pathologist pediatric", description: "SLPs who work with children with communication needs" },
      { label: "Occupational Therapist (Pediatric)", searchQuery: "occupational therapist pediatric sensory", description: "OTs who address sensory processing and fine motor skills" },
      { label: "Physical Therapist (Pediatric)", searchQuery: "physical therapist pediatric", description: "PTs who work with children's gross motor development" },
      { label: "BCBA / ABA Therapist", searchQuery: "BCBA ABA therapist autism", description: "Board Certified Behavior Analysts for ABA therapy" },
      { label: "Feeding Therapist", searchQuery: "feeding therapist pediatric", description: "SLPs or OTs specializing in pediatric feeding difficulties" },
    ]}
      />
    </HubLayout>
  );
}

import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Baby, BookOpen, Brain, DollarSign, Heart, Users, Scale, Globe, ExternalLink, CheckCircle, ChevronRight } from "lucide-react";
import SEO from "@/components/SEO";

const PARENTS_NAV: HubNavItem[] = [
  { label: "Parents Resource Hub", href: "/parents", icon: Home },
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
    <>
    <SEO title="Therapy Guide for Parents — Parents Resource Hub" description="Guide to therapies for children with disabilities — ABA, speech, OT, PT, and how to access them." url="/parents/therapy" 
        breadcrumbs={[
          { name: "Parents Resource Hub", url: "https://abilityvillage.com/parents" },
          { name: "Therapy Guide for Parents", url: "https://abilityvillage.com/parents/therapy" },
        ]}
      />
<HubLayout hubTitle="Therapy Guide for Parents" hubTagline="Speech, OT, PT, ABA, and other therapies — how to find them, what to expect, and how to maximize progress" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Brain} navItems={PARENTS_NAV} rootLabel="Parents Resource Hub" rootHref="/parents">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Types of Therapy</h2>
        <p className="text-gray-600 mb-5">Understanding which therapies your child needs is the first step.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Speech-Language Therapy (SLP)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Speech-Language Therapy (SLP)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Addresses communication, language, articulation, fluency, voice, and feeding/swallowing. Essential for autism, Down syndrome, hearing loss, cerebral palsy, and many other conditions. Look for an ASHA-certified SLP.</p>
            </div>
            <div key="Occupational Therapy (OT)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Occupational Therapy (OT)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Helps with sensory processing, fine motor skills, self-care (dressing, feeding), handwriting, and daily living skills. Critical for autism, sensory processing disorder, and cerebral palsy.</p>
            </div>
            <div key="Physical Therapy (PT)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Physical Therapy (PT)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Addresses gross motor skills, mobility, strength, balance, and coordination. Important for cerebral palsy, muscular dystrophy, spina bifida, and other physical conditions.</p>
            </div>
            <div key="Applied Behavior Analysis (ABA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Applied Behavior Analysis (ABA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The most evidence-based intervention for autism. Uses positive reinforcement to teach skills and reduce challenging behaviors. Look for a Board Certified Behavior Analyst (BCBA).</p>
            </div>
            <div key="Feeding Therapy" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Feeding Therapy</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Addresses feeding difficulties, food refusal, texture sensitivities, and swallowing disorders. Often provided by SLPs or OTs with specialized feeding training.</p>
            </div>
            <div key="Vision Therapy" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Vision Therapy</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Addresses visual processing, eye tracking, and visual-motor integration. Different from optometry — provided by developmental optometrists.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Finding and Choosing a Therapist</h2>
        <p className="text-gray-600 mb-5">Not all therapists are created equal. Here's how to find the right one.</p>
        <ul className="space-y-2">
            <li key="Ask for referrals from your pediatrician, school, or other parents in your community" className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} /><span className="text-sm text-gray-600">Ask for referrals from your pediatrician, school, or other parents in your community</span></li>
            <li key="Verify credentials: SLPs need CCC-SLP (ASHA), OTs need OTR/L, PTs need PT or DPT, BCBAs need BCBA certification" className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} /><span className="text-sm text-gray-600">Verify credentials: SLPs need CCC-SLP (ASHA), OTs need OTR/L, PTs need PT or DPT, BCBAs need BCBA certification</span></li>
            <li key="Ask about experience with your child's specific diagnosis — not all therapists specialize in all conditions" className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} /><span className="text-sm text-gray-600">Ask about experience with your child's specific diagnosis — not all therapists specialize in all conditions</span></li>
            <li key="Ask about their approach and philosophy — does it align with your values?" className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} /><span className="text-sm text-gray-600">Ask about their approach and philosophy — does it align with your values?</span></li>
            <li key="Observe a session before committing — you should feel comfortable with the therapist's style" className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} /><span className="text-sm text-gray-600">Observe a session before committing — you should feel comfortable with the therapist's style</span></li>
            <li key="Check insurance coverage and ask about sliding scale fees if needed" className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} /><span className="text-sm text-gray-600">Check insurance coverage and ask about sliding scale fees if needed</span></li>
            <li key="Use Ability Village's directory to find therapists in your area" className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} /><span className="text-sm text-gray-600">Use Ability Village's directory to find therapists in your area</span></li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Insurance and Funding</h2>
        <p className="text-gray-600 mb-5">Therapy can be expensive. Here's how to maximize coverage.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Medicaid" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicaid</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Covers therapy for children who qualify. Many states have expanded Medicaid coverage for autism therapy (ABA) specifically.</p>
            </div>
            <div key="Private Insurance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Private Insurance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The Mental Health Parity Act and ACA require coverage of mental health and developmental services. Appeal denials — many are overturned.</p>
            </div>
            <div key="School-Based Therapy" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">School-Based Therapy</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Under IDEA, schools must provide therapy as a related service if it's needed for the child to benefit from special education. This is free.</p>
            </div>
            <div key="Early Intervention (ages 0-3)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Early Intervention (ages 0-3)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free therapy services for children under 3 with developmental delays under IDEA Part C.</p>
            </div>
            <div key="Regional Center / DD Agency" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Regional Center / DD Agency</h4>
              <p className="text-xs text-gray-500 leading-relaxed">State developmental disability agencies often fund therapy for eligible individuals. Apply early — waitlists can be long.</p>
            </div>
            <div key="Grants and Scholarships" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Grants and Scholarships</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many organizations provide therapy funding grants. Check Ability Village's Funding Hub for condition-specific grants.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

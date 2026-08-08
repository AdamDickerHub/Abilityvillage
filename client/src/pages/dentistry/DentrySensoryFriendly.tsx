import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Smile, Search, Heart, BookOpen, DollarSign, Globe, CheckCircle, ExternalLink, ChevronRight } from "lucide-react";
import SEO from "@/components/SEO";

const DENTISTRY_NAV: HubNavItem[] = [
  { label: "Dentistry Hub", href: "/dentistry", icon: Smile },
  { label: "Find a Sensory-Friendly Dentist", href: "/dentistry/sensory-friendly", icon: Search },
  { label: "Sedation Dentistry", href: "/dentistry/sedation", icon: Heart },
  { label: "Oral Health by Condition", href: "/dentistry/oral-health", icon: BookOpen },
  { label: "Insurance & Funding", href: "/dentistry/insurance", icon: DollarSign },
  { label: "International Dental Care", href: "/dentistry/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.60 0.15 200)";
const HUB_BG = "oklch(0.97 0.02 200)";

export default function DentrySensoryFriendly() {
  return (
    <>
    <SEO title="Finding a Sensory-Friendly Dentist" description="How to find a dentist who specializes in treating patients with autism, sensory sensitivities, and dental anxiety." url="/dentistry/sensory-friendly" 
        breadcrumbs={[
          { name: "Dentistry Hub", url: "https://abilityvillage.com/dentistry" },
          { name: "Finding a Sensory-Friendly Dentist", url: "https://abilityvillage.com/dentistry/sensory-friendly" },
        ]}
      />
<HubLayout hubTitle="Finding a Sensory-Friendly Dentist" hubTagline="How to find a dentist who specializes in treating patients with autism, sensory sensitivities, and anxiety" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Search} navItems={DENTISTRY_NAV} rootLabel="Dentistry Hub" rootHref="/dentistry">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>What Makes a Dentist Sensory-Friendly?</h2>
        <p className="text-gray-600 mb-5">Sensory-friendly dental practices adapt their environment and approach for patients with sensory sensitivities.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Adapted Environment" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Adapted Environment</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Dimmed lighting, reduced noise, no strong scents, weighted blankets, sunglasses, noise-canceling headphones, and a calm waiting room. These modifications reduce sensory overwhelm before treatment even begins.</p>
            </div>
            <div key="Communication Adaptations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Communication Adaptations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Visual schedules showing each step of the visit, social stories about dental appointments, picture communication boards, AAC device support, and clear simple language. Patients know what to expect at every moment.</p>
            </div>
            <div key="Desensitization Visits" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Desensitization Visits</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Gradual exposure visits where the patient visits the office without receiving treatment — just to meet the staff, sit in the chair, and get comfortable with the environment. Reduces anxiety over multiple visits.</p>
            </div>
            <div key="Tell-Show-Do Technique" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Tell-Show-Do Technique</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The dentist explains each step, shows the instrument, then performs the procedure. Patients are never surprised. This technique is standard in pediatric dentistry and highly effective for adults with sensory sensitivities too.</p>
            </div>
            <div key="Flexible Scheduling" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Flexible Scheduling</h4>
              <p className="text-xs text-gray-500 leading-relaxed">First appointment of the day (quietest time), longer appointments to avoid rushing, and the ability to reschedule without penalty if the patient is having a difficult day.</p>
            </div>
            <div key="Staff Training" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Staff Training</h4>
              <p className="text-xs text-gray-500 leading-relaxed">All staff trained in disability awareness, de-escalation, and sensory-friendly techniques. A calm, patient, non-judgmental team makes all the difference.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>How to Find a Sensory-Friendly Dentist</h2>
        <p className="text-gray-600 mb-5">Resources and strategies for finding the right dental provider.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Autism Speaks Dental Provider Directory" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Autism Speaks Dental Provider Directory</h4>
              <p className="text-xs text-gray-500 leading-relaxed">autismspeaks.org — Dental provider directory with sensory-friendly practices. Search by location.</p>
            </div>
            <div key="Special Care Dentistry Association (SCDA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Special Care Dentistry Association (SCDA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">scdaonline.org — Organization for dentists specializing in patients with special needs. Provider directory available.</p>
            </div>
            <div key="American Academy of Pediatric Dentistry (AAPD)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">American Academy of Pediatric Dentistry (AAPD)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">aapd.org — Pediatric dentists are trained in behavior management and treating children with disabilities.</p>
            </div>
            <div key="Ask Your Child's Developmental Pediatrician" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Ask Your Child's Developmental Pediatrician</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Your child's developmental pediatrician or autism specialist likely has a referral list of sensory-friendly dentists in your area.</p>
            </div>
            <div key="Local Disability Organizations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Local Disability Organizations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Your local Arc chapter, autism society, or disability services organization may maintain a list of recommended dental providers.</p>
            </div>
            <div key="Hospital-Based Dental Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Hospital-Based Dental Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many children's hospitals and university dental schools have special care dentistry programs for patients with complex needs.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Preparing for the Dental Visit</h2>
        <p className="text-gray-600 mb-5">Strategies to make the dental visit successful.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Social Stories" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Social Stories</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Create a social story about the dental visit with photos of the actual office, staff, and equipment. Read it together in the days before the appointment.</p>
            </div>
            <div key="Practice at Home" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Practice at Home</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Practice opening wide, counting teeth, and tolerating a toothbrush or mirror near the mouth. Desensitize the oral area with gentle touch.</p>
            </div>
            <div key="Bring Comfort Items" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Bring Comfort Items</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Bring a favorite toy, weighted blanket, fidget tool, or other comfort item. Ask the dentist's office if these are welcome.</p>
            </div>
            <div key="Communicate in Advance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Communicate in Advance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Call the office before the appointment to explain your child's needs, sensory sensitivities, and communication style. A good dental team will appreciate this.</p>
            </div>
            <div key="Schedule Strategically" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Schedule Strategically</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Book the first appointment of the day when the office is quietest. Avoid times when the patient is typically tired or hungry.</p>
            </div>
            <div key="Reward System" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Reward System</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Plan a meaningful reward for after the appointment. Having something to look forward to can motivate cooperation.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

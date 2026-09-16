import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Smile, Search, Heart, BookOpen, DollarSign, Globe, CheckCircle, ExternalLink, ChevronRight } from "lucide-react";
import SEO from "@/components/SEO";

const DENTISTRY_NAV: HubNavItem[] = [
  { label: "Dentistry Resource Hub", href: "/dentistry", icon: Smile },
  { label: "Find a Sensory-Friendly Dentist", href: "/dentistry/sensory-friendly", icon: Search },
  { label: "Sedation Dentistry", href: "/dentistry/sedation", icon: Heart },
  { label: "Oral Health by Condition", href: "/dentistry/oral-health", icon: BookOpen },
  { label: "Insurance & Funding", href: "/dentistry/insurance", icon: DollarSign },
  { label: "International Dental Care", href: "/dentistry/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.60 0.15 200)";
const HUB_BG = "oklch(0.97 0.02 200)";

export default function DentrySedation() {
  return (
    <>
    <SEO title="Sedation Dentistry — Dentistry Resource Hub" description="Types of dental sedation, who is a candidate, how to access it, and what to expect for people with disabilities." url="/dentistry/sedation" 
        breadcrumbs={[
          { name: "Dentistry Resource Hub", url: "https://abilityvillage.com/dentistry" },
          { name: "Sedation Dentistry", url: "https://abilityvillage.com/dentistry/sedation" },
        ]}
      />
<HubLayout hubTitle="Sedation Dentistry for People with Disabilities" hubTagline="Types of dental sedation, who is a candidate, how to access it, and what to expect" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Heart} navItems={DENTISTRY_NAV} rootLabel="Dentistry Resource Hub" rootHref="/dentistry">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Types of Dental Sedation</h2>
        <p className="text-gray-600 mb-5">Different levels of sedation are available depending on the patient's needs.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Nitrous Oxide (Laughing Gas)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Nitrous Oxide (Laughing Gas)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Mild sedation inhaled through a mask. The patient remains conscious and can communicate. Effects wear off quickly. Safe for most patients. Good for mild anxiety and sensory sensitivities.</p>
            </div>
            <div key="Oral Sedation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Oral Sedation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">A sedative pill taken before the appointment. The patient is drowsy but usually conscious. Effects last several hours — someone must drive the patient home. Good for moderate anxiety.</p>
            </div>
            <div key="IV Sedation (Conscious Sedation)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">IV Sedation (Conscious Sedation)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Sedative medication delivered through an IV. The patient is deeply relaxed but can respond to commands. Allows more complex treatment in one visit. Requires monitoring by a trained provider.</p>
            </div>
            <div key="General Anesthesia" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">General Anesthesia</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The patient is completely unconscious. Used for patients who cannot cooperate with dental treatment even with other sedation methods. Performed in a hospital or surgical center. Requires pre-operative evaluation.</p>
            </div>
            <div key="Inhalation Sedation with Oxygen" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Inhalation Sedation with Oxygen</h4>
              <p className="text-xs text-gray-500 leading-relaxed">A combination of nitrous oxide and oxygen. Provides mild to moderate sedation. Adjustable in real time. Safe and widely used.</p>
            </div>
            <div key="Intramuscular (IM) Sedation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Intramuscular (IM) Sedation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Sedative medication injected into a muscle (usually the thigh or arm). Used for patients who cannot take oral medication or tolerate IV placement. Takes 15-30 minutes to take effect.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Who Needs Sedation Dentistry?</h2>
        <p className="text-gray-600 mb-5">Patients who may benefit from dental sedation.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Autism Spectrum Disorder" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Autism Spectrum Disorder</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many people with autism have significant dental anxiety, sensory sensitivities, and difficulty tolerating dental procedures. Sedation allows comprehensive dental care that would otherwise be impossible.</p>
            </div>
            <div key="Intellectual Disabilities" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Intellectual Disabilities</h4>
              <p className="text-xs text-gray-500 leading-relaxed">People with intellectual disabilities may not understand dental procedures and may be unable to cooperate. Sedation ensures safe, thorough dental care.</p>
            </div>
            <div key="Severe Dental Anxiety / Phobia" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Severe Dental Anxiety / Phobia</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Dental phobia affects 9-15% of the population. Sedation allows people with severe anxiety to receive necessary dental care.</p>
            </div>
            <div key="Cerebral Palsy / Movement Disorders" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Cerebral Palsy / Movement Disorders</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Involuntary movements can make dental treatment dangerous. Sedation reduces movement and allows safe treatment.</p>
            </div>
            <div key="Traumatic Brain Injury" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Traumatic Brain Injury</h4>
              <p className="text-xs text-gray-500 leading-relaxed">TBI can affect behavior and the ability to cooperate with dental treatment. Sedation may be necessary for comprehensive care.</p>
            </div>
            <div key="Complex Medical Conditions" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Complex Medical Conditions</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Some medical conditions (e.g., severe heart disease, respiratory conditions) require careful monitoring during dental treatment. Hospital-based dental programs provide this.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Accessing Sedation Dentistry</h2>
        <p className="text-gray-600 mb-5">How to find and fund sedation dental care.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Special Care Dentistry Association (SCDA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Special Care Dentistry Association (SCDA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">scdaonline.org — Find dentists trained in special care dentistry including sedation. Provider directory available.</p>
            </div>
            <div key="Hospital-Based Dental Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Hospital-Based Dental Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many children's hospitals and university dental schools have special care dentistry programs with sedation capabilities.</p>
            </div>
            <div key="Medicaid Coverage" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicaid Coverage</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Medicaid covers dental sedation for children in most states and for adults with disabilities in some states. Check with your state Medicaid program.</p>
            </div>
            <div key="Prior Authorization" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Prior Authorization</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Insurance and Medicaid typically require prior authorization for sedation. Your dentist will need to document medical necessity.</p>
            </div>
            <div key="Dental Schools" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Dental Schools</h4>
              <p className="text-xs text-gray-500 leading-relaxed">University dental schools often provide sedation dentistry at reduced cost. Quality is supervised by experienced faculty.</p>
            </div>
            <div key="Disability-Specific Dental Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Disability-Specific Dental Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Some disability organizations (e.g., Special Olympics Special Smiles) provide dental screenings and referrals to special care dentists.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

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

export default function DentryOralHealth() {
  return (
    <>
    <SEO title="Oral Health by Condition — Dentistry Resource Hub" description="Specific oral health challenges and dental care strategies for autism, Down syndrome, cerebral palsy, and other disabilities." url="/dentistry/oral-health" 
        breadcrumbs={[
          { name: "Dentistry Resource Hub", url: "https://abilityvillage.com/dentistry" },
          { name: "Oral Health by Condition", url: "https://abilityvillage.com/dentistry/oral-health" },
        ]}
      />
<HubLayout hubTitle="Oral Health by Condition" hubTagline="Specific oral health challenges and dental care strategies for common disabilities and conditions" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={BookOpen} navItems={DENTISTRY_NAV} rootLabel="Dentistry Resource Hub" rootHref="/dentistry">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Autism Spectrum Disorder</h2>
        <p className="text-gray-600 mb-5">Oral health considerations for people with autism.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Common Challenges" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Common Challenges</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Sensory sensitivities to toothbrush texture, toothpaste flavor, and dental instruments. Difficulty with oral hygiene routines. Bruxism (teeth grinding). High rates of dental anxiety.</p>
            </div>
            <div key="Oral Hygiene Strategies" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Oral Hygiene Strategies</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Try different toothbrush types (electric, soft, silicone). Experiment with toothpaste flavors and textures. Use visual schedules for oral hygiene routines. Consider a water flosser instead of string floss.</p>
            </div>
            <div key="Dietary Considerations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Dietary Considerations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many people with autism have restricted diets high in carbohydrates and sugar. This increases cavity risk. Fluoride supplements and sealants may be recommended.</p>
            </div>
            <div key="Finding a Dentist" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Finding a Dentist</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Look for a dentist trained in special care dentistry. Ask about sensory-friendly accommodations and desensitization visits.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Down Syndrome</h2>
        <p className="text-gray-600 mb-5">Oral health considerations for people with Down syndrome.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Common Challenges" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Common Challenges</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Delayed tooth eruption, missing teeth, small jaw with crowding, gum disease, bruxism, and dry mouth from mouth breathing. People with Down syndrome are at higher risk for periodontal disease.</p>
            </div>
            <div key="Periodontal Disease" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Periodontal Disease</h4>
              <p className="text-xs text-gray-500 leading-relaxed">People with Down syndrome have higher rates of periodontal disease due to immune system differences. Regular professional cleanings (every 3-6 months) are essential.</p>
            </div>
            <div key="Orthodontic Considerations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Orthodontic Considerations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Crowding and bite issues are common. Orthodontic treatment may be recommended. Some orthodontists specialize in treating patients with Down syndrome.</p>
            </div>
            <div key="Oral Hygiene Support" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Oral Hygiene Support</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many people with Down syndrome need assistance with oral hygiene. Caregivers should assist with brushing and flossing. Electric toothbrushes are often helpful.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Cerebral Palsy</h2>
        <p className="text-gray-600 mb-5">Oral health considerations for people with cerebral palsy.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Common Challenges" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Common Challenges</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Difficulty with oral hygiene due to motor impairments. Drooling, which can cause skin breakdown. Bruxism. Gum overgrowth from some seizure medications. Difficulty swallowing.</p>
            </div>
            <div key="Adaptive Oral Hygiene Tools" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Adaptive Oral Hygiene Tools</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Adapted toothbrush handles, electric toothbrushes, floss holders, and mouth props can make oral hygiene easier for people with motor impairments.</p>
            </div>
            <div key="Medication Side Effects" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medication Side Effects</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Phenytoin (Dilantin) and other seizure medications can cause gum overgrowth (gingival hyperplasia). Excellent oral hygiene and regular dental cleanings are essential.</p>
            </div>
            <div key="Positioning for Dental Care" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Positioning for Dental Care</h4>
              <p className="text-xs text-gray-500 leading-relaxed">People with cerebral palsy may need special positioning for dental treatment. Discuss positioning needs with your dentist in advance.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Intellectual Disabilities</h2>
        <p className="text-gray-600 mb-5">Oral health considerations for people with intellectual disabilities.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Common Challenges" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Common Challenges</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Difficulty with oral hygiene routines. High rates of dental anxiety. Medication side effects (dry mouth, gum overgrowth). Dietary issues.</p>
            </div>
            <div key="Supported Oral Hygiene" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Supported Oral Hygiene</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Caregivers should assist with or supervise oral hygiene. Use the same routine every day. Reward cooperation. Consider an electric toothbrush.</p>
            </div>
            <div key="Preventive Care" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Preventive Care</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Fluoride varnish, dental sealants, and regular professional cleanings are especially important. Prevention is much easier than treatment.</p>
            </div>
            <div key="Behavior Support" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Behavior Support</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Work with a behavior analyst to develop strategies for tolerating oral hygiene and dental visits. Desensitization programs can be very effective.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

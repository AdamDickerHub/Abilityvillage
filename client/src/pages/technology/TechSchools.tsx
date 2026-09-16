import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, MessageSquare, Ear, Eye, Accessibility, Smartphone, DollarSign, GraduationCap, CheckCircle, ExternalLink, ChevronRight, Home as HomeIcon } from "lucide-react";
import SEO from "@/components/SEO";

const TECH_NAV: HubNavItem[] = [
  { label: "Assistive Technology Resource Hub", href: "/technology", icon: Home },
  { label: "AAC Devices", href: "/technology/aac", icon: MessageSquare },
  { label: "Hearing Aids & Cochlear", href: "/technology/hearing", icon: Ear },
  { label: "Vision Aids", href: "/technology/vision", icon: Eye },
  { label: "Mobility Technology", href: "/technology/mobility", icon: Accessibility },
  { label: "Smart Home & Independence", href: "/technology/smart-home", icon: HomeIcon },
  { label: "Apps & Software", href: "/technology/apps", icon: Smartphone },
  { label: "Funding AT", href: "/technology/funding", icon: DollarSign },
  { label: "AT in Schools", href: "/technology/schools", icon: GraduationCap },
];
const COLOR = "oklch(0.48 0.12 192)";
const BG = "oklch(0.97 0.02 192)";

export default function TechSchools() {
  return (
    <>
    <SEO title="AT in Schools — Assistive Technology Resource Hub" description="Assistive technology in schools — IEP AT assessments, school-provided AT, and student rights." url="/technology/schools" 
        breadcrumbs={[
          { name: "Assistive Technology Resource Hub", url: "https://abilityvillage.com/technology" },
          { name: "AT in Schools", url: "https://abilityvillage.com/technology/schools" },
        ]}
      />
<HubLayout hubTitle="Assistive Technology in Schools" hubTagline="AT rights under IDEA, how to get AT in your child's IEP, and the most effective school AT tools" hubColor={COLOR} hubBg={BG} hubIcon={GraduationCap} navItems={TECH_NAV} rootLabel="Assistive Technology Resource Hub" rootHref="/technology">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>AT Rights Under IDEA</h2>
        <p className="text-gray-600 mb-5">Students with disabilities have the right to AT as part of their education.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="AT as an IEP Service" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">AT as an IEP Service</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Under IDEA, school districts must provide AT devices and services if needed for a student to benefit from special education. This is determined individually at the IEP meeting.</p>
            </div>
            <div key="AT Evaluation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">AT Evaluation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The IEP team must consider AT for every student with a disability. If needed, a comprehensive AT evaluation should be conducted by an AT specialist.</p>
            </div>
            <div key="AT Devices vs. AT Services" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">AT Devices vs. AT Services</h4>
              <p className="text-xs text-gray-500 leading-relaxed">AT devices are the equipment (hardware, software). AT services include evaluation, training, and technical assistance. Both must be included in the IEP if needed.</p>
            </div>
            <div key="School-Owned vs. Home Use" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">School-Owned vs. Home Use</h4>
              <p className="text-xs text-gray-500 leading-relaxed">AT provided by the school district is school property. However, the IEP can specify that the student can take the device home if needed for educational benefit.</p>
            </div>
            <div key="Transition Planning" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Transition Planning</h4>
              <p className="text-xs text-gray-500 leading-relaxed">When a student transitions out of school, AT needs for adult life must be addressed in the transition plan. VR can fund AT for employment.</p>
            </div>
            <div key="Section 504 and AT" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Section 504 and AT</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Students with 504 plans can also receive AT as an accommodation, even if they don't have an IEP.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Most Effective School AT Tools</h2>
        <p className="text-gray-600 mb-5">Technology that makes a real difference in educational outcomes.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Text-to-Speech (TTS)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Text-to-Speech (TTS)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Reads digital text aloud. Kurzweil 3000, Read&Write, NaturalReader. Supports students with dyslexia, visual impairments, and processing difficulties.</p>
            </div>
            <div key="Speech-to-Text (STT)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Speech-to-Text (STT)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Converts spoken words to text. Dragon NaturallySpeaking, Google Voice Typing. Supports students with dysgraphia, motor impairments, and writing difficulties.</p>
            </div>
            <div key="AAC Devices" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">AAC Devices</h4>
              <p className="text-xs text-gray-500 leading-relaxed">For students with complex communication needs. Must be integrated into all aspects of the school day, not just speech therapy.</p>
            </div>
            <div key="Graphic Organizers" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Graphic Organizers</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Visual tools for organizing thoughts and information. Inspiration, MindMeister. Supports students with learning disabilities and executive function challenges.</p>
            </div>
            <div key="Calculators and Math Tools" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Calculators and Math Tools</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Scientific calculators, talking calculators, and math software for students with dyscalculia or visual impairments.</p>
            </div>
            <div key="Alternative Keyboards and Mice" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Alternative Keyboards and Mice</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Ergonomic keyboards, large-key keyboards, trackballs, and joysticks for students with motor impairments.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>AT Resources for Schools</h2>
        <p className="text-gray-600 mb-5">Organizations and resources for AT in education.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="QIAT (Quality Indicators for Assistive Technology)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">QIAT (Quality Indicators for Assistive Technology)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">qiat.org — Framework for quality AT services in schools. Resources for IEP teams.</p>
            </div>
            <div key="ATIA (Assistive Technology Industry Association)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ATIA (Assistive Technology Industry Association)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">atia.org — Annual conference and resources for AT professionals.</p>
            </div>
            <div key="Wisconsin Assistive Technology Initiative (WATI)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Wisconsin Assistive Technology Initiative (WATI)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">wati.org — Free AT resources and tools for IEP teams.</p>
            </div>
            <div key="National Center on Accessible Educational Materials (AEM)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">National Center on Accessible Educational Materials (AEM)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">aem.cast.org — Resources for accessible educational materials.</p>
            </div>
            <div key="CAST (Center for Applied Special Technology)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">CAST (Center for Applied Special Technology)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">cast.org — Universal Design for Learning (UDL) framework and resources.</p>
            </div>
            <div key="Your State AT Program" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Your State AT Program</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Every state has an AT program. Find yours at ataporg.org for training, consultation, and device loans.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

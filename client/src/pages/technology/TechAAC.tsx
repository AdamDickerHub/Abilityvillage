import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, MessageSquare, Ear, Eye, Accessibility, Smartphone, DollarSign, GraduationCap, CheckCircle, ExternalLink, ChevronRight, Home as HomeIcon } from "lucide-react";
import SEO from "@/components/SEO";

const TECH_NAV: HubNavItem[] = [
  { label: "Assistive Technology Hub", href: "/technology", icon: Home },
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

export default function TechAAC() {
  return (
    <>
    <SEO title="AAC Devices & Communication Technology" description="Guide to augmentative and alternative communication (AAC) devices — types, funding, and how to get started." url="/technology/aac" 
        breadcrumbs={[
          { name: "Assistive Technology Hub", url: "https://abilityvillage.com/technology" },
          { name: "AAC Devices & Communication Technology", url: "https://abilityvillage.com/technology/aac" },
        ]}
      />
<HubLayout hubTitle="AAC Devices & Communication Technology" hubTagline="Augmentative and Alternative Communication — from low-tech picture boards to high-tech speech generating devices" hubColor={COLOR} hubBg={BG} hubIcon={MessageSquare} navItems={TECH_NAV} rootLabel="Assistive Technology Hub" rootHref="/technology">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Types of AAC</h2>
        <p className="text-gray-600 mb-5">AAC includes a wide range of tools for people who have difficulty communicating verbally.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="No-Tech AAC" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">No-Tech AAC</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Communication boards, picture cards, alphabet boards, and gestures. No batteries or devices required. Always available as a backup. Examples: PECS (Picture Exchange Communication System), core word boards.</p>
            </div>
            <div key="Low-Tech AAC" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Low-Tech AAC</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Simple, non-electronic tools. Communication books, PECS binders, choice boards. Durable, inexpensive, and easy to use. Good starting point for many AAC users.</p>
            </div>
            <div key="Mid-Tech AAC" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Mid-Tech AAC</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Simple electronic devices with recorded messages. BigMack switches, GoTalk devices, Step-by-Step communicators. Battery-operated, limited vocabulary, easy to program.</p>
            </div>
            <div key="High-Tech SGDs (Speech Generating Devices)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">High-Tech SGDs (Speech Generating Devices)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Sophisticated electronic devices that generate speech. Proloquo2Go, TouchChat, LAMP Words for Life, Snap Core First. Can hold thousands of words and phrases.</p>
            </div>
            <div key="Eye Gaze Technology" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Eye Gaze Technology</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Allows people with severe physical disabilities to control a device using eye movements. Tobii Dynavox, EyeTech. Life-changing for people with ALS, locked-in syndrome, or severe cerebral palsy.</p>
            </div>
            <div key="Partner-Assisted Scanning" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Partner-Assisted Scanning</h4>
              <p className="text-xs text-gray-500 leading-relaxed">A communication partner scans through options and the AAC user indicates their choice. Used when the person cannot directly access a device.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Choosing the Right AAC System</h2>
        <p className="text-gray-600 mb-5">AAC assessment and selection is a team process.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="AAC Assessment" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">AAC Assessment</h4>
              <p className="text-xs text-gray-500 leading-relaxed">A speech-language pathologist (SLP) with AAC expertise should conduct a comprehensive assessment. The assessment considers the person's communication needs, motor abilities, vision, and cognitive skills.</p>
            </div>
            <div key="Feature Matching" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Feature Matching</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The AAC system should be matched to the person's current abilities and future potential. Consider: access method (direct, switch, eye gaze), vocabulary, voice output, durability.</p>
            </div>
            <div key="Robust AAC" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Robust AAC</h4>
              <p className="text-xs text-gray-500 leading-relaxed">A robust AAC system has a large vocabulary, is organized for efficient communication, and grows with the user. Avoid limiting systems that restrict vocabulary.</p>
            </div>
            <div key="Trial Periods" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Trial Periods</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Most AAC apps offer trial periods. Many AT lending libraries allow you to borrow devices. Try before you buy.</p>
            </div>
            <div key="Funding AAC" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Funding AAC</h4>
              <p className="text-xs text-gray-500 leading-relaxed">AAC devices can be funded through Medicaid, insurance, Medicaid waivers, vocational rehabilitation, and school districts. An SLP's recommendation and documentation of medical necessity are essential.</p>
            </div>
            <div key="AAC Implementation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">AAC Implementation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Having an AAC device is not enough — the person needs consistent modeling and opportunities to use it. All communication partners should learn to use the system.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>AAC Resources & Support</h2>
        <p className="text-gray-600 mb-5">Organizations and resources for AAC users and families.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="ASHA (American Speech-Language-Hearing Association)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ASHA (American Speech-Language-Hearing Association)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">asha.org — Find SLPs with AAC expertise. Information on AAC for families.</p>
            </div>
            <div key="ISAAC (International Society for Augmentative and Alternative Communication)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ISAAC (International Society for Augmentative and Alternative Communication)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">isaac-online.org — Global organization for AAC. Annual conference, resources, and community.</p>
            </div>
            <div key="Speak for Yourself" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Speak for Yourself</h4>
              <p className="text-xs text-gray-500 leading-relaxed">speakforyourself.org — AAC app and resources for people with complex communication needs.</p>
            </div>
            <div key="AAC Learning Journey" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">AAC Learning Journey</h4>
              <p className="text-xs text-gray-500 leading-relaxed">aaclearningjourney.com.au — Free AAC training resources for families and professionals.</p>
            </div>
            <div key="PrAACtical AAC" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">PrAACtical AAC</h4>
              <p className="text-xs text-gray-500 leading-relaxed">praacticalaac.org — Blog and resources for AAC implementation.</p>
            </div>
            <div key="Communication First" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Communication First</h4>
              <p className="text-xs text-gray-500 leading-relaxed">communicationfirst.org — Advocacy organization for people who use AAC.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

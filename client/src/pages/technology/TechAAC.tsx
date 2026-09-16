import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { MessageSquare, Ear, Eye, Accessibility, Smartphone, DollarSign, GraduationCap, CheckCircle, Home, ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import { Link } from "wouter";

const TECH_NAV: HubNavItem[] = [
  { label: "Assistive Technology Resource Hub", href: "/technology" },
  { label: "AAC Devices", href: "/technology/aac" },
  { label: "Hearing Technology", href: "/technology/hearing" },
  { label: "Vision Technology", href: "/technology/vision" },
  { label: "Mobility & Daily Living", href: "/technology/mobility" },
  { label: "Apps & Software", href: "/technology/apps" },
  { label: "AT in Schools", href: "/technology/schools" },
  { label: "Funding AT", href: "/technology/funding" },
];

const AAC_APPS = [
  { name: "Proloquo2Go", platform: "iPad/iPhone", price: "$249.99", desc: "Symbol-based AAC app. Most widely used AAC app in schools. 14,000+ symbols. Highly customizable vocabulary.", link: "https://www.assistiveware.com/products/proloquo2go" },
  { name: "Snap Core First", platform: "iPad/Windows", price: "Subscription", desc: "Symbol-based AAC with built-in learning path. Designed for users who need structured vocabulary development.", link: "https://www.tobiidynavox.com/products/snap-core-first" },
  { name: "TouchChat HD", platform: "iPad", price: "$149.99", desc: "Flexible AAC app with multiple vocabulary sets (WordPower, MultiChat 15). Popular in school settings.", link: "https://touchchatapp.com" },
  { name: "LAMP Words for Life", platform: "iPad", price: "$299.99", desc: "Motor-learning based AAC. Consistent motor patterns for each word. Designed for users who benefit from muscle memory.", link: "https://www.aacandautism.com/lamp" },
  { name: "Cough Drop", platform: "iPad/Android/Web", price: "Free / $8/mo", desc: "Free open-source AAC app. Symbol-based. Works on any device. Good for families who need a no-cost option.", link: "https://www.mycoughdrop.com" },
  { name: "Avaz AAC", platform: "iPad/Android", price: "$99.99", desc: "Symbol and text-based AAC. Includes word prediction and learning analytics. Used in 40+ countries.", link: "https://www.avazapp.com" },
  { name: "LetMeTalk", platform: "Android", price: "Free", desc: "Free PECS-based AAC app for Android. Simple, open-source. Good for families who use Android devices.", link: "https://play.google.com/store/apps/details?id=de.appnotize.letmetalk" },
  { name: "Speak for Yourself", platform: "iPad", price: "$299.99", desc: "Motor-learning based AAC with 119-location display. Designed for users who can learn consistent motor patterns.", link: "https://speakforyourself.org" },
];

const DEDICATED_DEVICES = [
  { name: "Tobii Dynavox I-Series+", type: "Eye Gaze SGD", price: "~$8,000–$15,000", desc: "High-tech SGD with integrated eye gaze control. For users with severe physical disabilities. Medicaid-fundable with SLP documentation.", link: "https://www.tobiidynavox.com/products/i-series" },
  { name: "Tobii Dynavox T15", type: "Touchscreen SGD", price: "~$5,000–$8,000", desc: "Rugged touchscreen SGD. Runs Snap Core First. Water-resistant. For users who need a dedicated, durable device.", link: "https://www.tobiidynavox.com/products/t15" },
  { name: "PRC-Saltillo NOVA Chat", type: "Touchscreen SGD", price: "~$4,000–$7,000", desc: "Dedicated SGD running LAMP Words for Life or Unity. Highly durable. Medicaid-fundable.", link: "https://saltillo.com/products/novachat" },
  { name: "Accent 1400", type: "Touchscreen SGD", price: "~$6,000–$9,000", desc: "Large-screen dedicated SGD from PRC-Saltillo. 14-inch display. For users who need a larger target size.", link: "https://saltillo.com/products/accent-1400" },
];

const IMPLEMENTATION_TIPS = [
  "Start with a comprehensive AAC evaluation by a licensed SLP who specializes in AAC",
  "Never wait for a child to 'be ready' for AAC — research shows early introduction improves outcomes",
  "Model AAC use yourself — point to symbols when you speak so the child sees how the device is used",
  "Give robust vocabulary from day one — don't limit the device to a few words",
  "AAC does not reduce speech development — research consistently shows it supports or enhances speech",
  "Involve the whole team — parents, teachers, therapists, and aides should all know how to use the device",
  "Back up device settings regularly — losing a customized vocabulary can set back communication significantly",
  "Consider a trial period — many AT programs and vendors offer device loans before purchase",
];

export default function TechAAC() {
  return (
    <>
    <SEO
        title="AAC Devices & Communication Technology — Ability Village"
        description="Complete guide to AAC devices and apps — from PECS to high-tech speech-generating devices. Funding, implementation tips, and top-rated apps for autism, CP, ALS, and more."
        url="/technology/aac"
        keywords="AAC devices, augmentative communication, speech generating device, Proloquo2Go, PECS, communication apps"
        breadcrumbs={[
          { name: "Assistive Technology", url: "/technology" },
          { name: "AAC Devices", url: "/technology/aac" },
        ]}
      />
      <HubLayout hubTitle="AAC Devices & Communication Technology" hubTagline="Augmentative and Alternative Communication — from low-tech picture boards to high-tech speech-generating devices with eye gaze control" hubColor="oklch(0.48 0.12 192)" hubBg="oklch(0.97 0.02 192)" hubIcon={MessageSquare} navItems={TECH_NAV} rootLabel="Assistive Technology Resource Hub" rootHref="/technology">

        {/* What is AAC */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>What is AAC?</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            <strong>Augmentative and Alternative Communication (AAC)</strong> refers to any method — beyond natural speech — that helps people communicate. This includes everything from simple picture boards to sophisticated speech-generating devices (SGDs) controlled by eye gaze. AAC is used by people with autism, cerebral palsy, ALS, stroke, Down syndrome, and many other conditions.
          </p>
          <div className="p-4 rounded-xl border-l-4 bg-blue-50 border-blue-400 mb-6">
            <p className="text-sm text-blue-800 font-medium">
              Research consistently shows that AAC does not reduce speech development — in fact, it often supports or enhances natural speech. Never wait for a child to "be ready" for AAC.
            </p>
          </div>
        </section>

        {/* Types of AAC */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Types of AAC</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "No-Tech AAC", desc: "Communication boards, picture cards, alphabet boards, and gestures. No batteries required. Always available as a backup. Examples: PECS, core word boards.", suitable: "All ages, all abilities" },
              { name: "Low-Tech AAC", desc: "Simple, non-electronic tools. Communication books, PECS binders, choice boards. Durable, inexpensive, and easy to use.", suitable: "Early learners, backup systems" },
              { name: "Mid-Tech AAC", desc: "Simple electronic devices with recorded messages. BigMack switches, GoTalk devices, Step-by-Step communicators. Battery-operated, limited vocabulary.", suitable: "Single-message needs" },
              { name: "High-Tech SGDs", desc: "Sophisticated speech-generating devices. Proloquo2Go, TouchChat, LAMP Words for Life. Can hold thousands of words. Fundable through Medicaid.", suitable: "Complex communication needs" },
              { name: "Eye Gaze Technology", desc: "Controls a device using eye movements. Tobii Dynavox, EyeTech. Life-changing for people with ALS, locked-in syndrome, or severe cerebral palsy.", suitable: "Severe physical disabilities, ALS" },
              { name: "Partner-Assisted Scanning", desc: "A communication partner scans through options and the AAC user indicates their choice. Used when the person cannot directly access a device.", suitable: "Minimal motor control" },
            ].map(({ name, desc, suitable }) => (
              <div key={name} className="p-5 rounded-2xl bg-white border border-gray-100 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-2">{name}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">{desc}</p>
                <div className="text-xs font-semibold px-2.5 py-1 rounded-full inline-block" style={{ backgroundColor: "oklch(0.94 0.04 192)", color: "oklch(0.48 0.12 192)" }}>
                  Best for: {suitable}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Top AAC Apps */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Top AAC Apps</h2>
          <p className="text-gray-600 mb-6">The most widely used and clinically validated AAC apps. An SLP evaluation is recommended before purchasing to ensure the right fit.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {AAC_APPS.map(({ name, platform, price, desc, link }) => (
              <a key={name} href={link} target="_blank" rel="noopener noreferrer" className="group p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-gray-900 group-hover:text-[oklch(0.48_0.12_192)] transition-colors">{name}</h3>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full ml-2 flex-shrink-0" style={{ backgroundColor: "oklch(0.94 0.04 192)", color: "oklch(0.48 0.12 192)" }}>{price}</span>
                </div>
                <div className="text-xs text-gray-400 mb-2">{platform}</div>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Dedicated SGDs */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Dedicated Speech-Generating Devices (SGDs)</h2>
          <p className="text-gray-600 mb-6">Purpose-built communication devices — more durable than tablets, Medicaid-fundable, and designed for full-time AAC use.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DEDICATED_DEVICES.map(({ name, type, price, desc, link }) => (
              <a key={name} href={link} target="_blank" rel="noopener noreferrer" className="group p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-gray-900 group-hover:text-[oklch(0.48_0.12_192)] transition-colors">{name}</h3>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full ml-2 flex-shrink-0" style={{ backgroundColor: "oklch(0.94 0.04 192)", color: "oklch(0.48 0.12 192)" }}>{type}</span>
                </div>
                <div className="text-xs text-gray-400 mb-2">{price}</div>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Implementation Tips */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>AAC Implementation Tips</h2>
          <p className="text-gray-600 mb-6">Getting the device is only the first step. Successful AAC implementation requires consistent modeling and team support.</p>
          <ul className="space-y-3">
            {IMPLEMENTATION_TIPS.map((tip, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" style={{ color: "oklch(0.48 0.12 192)" }} />
                <span className="text-sm text-gray-700 leading-relaxed">{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Funding */}
        <section className="mb-12 p-6 rounded-2xl" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
          <div className="flex items-center gap-3 mb-4">
            <DollarSign className="h-6 w-6" style={{ color: "oklch(0.48 0.12 192)" }} />
            <h2 className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>How to Fund AAC Devices</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { source: "Medicaid (DME)", desc: "AAC devices are covered as durable medical equipment when medically necessary. Requires SLP documentation and physician prescription." },
              { source: "Private Insurance", desc: "Many private insurance plans cover AAC devices. File under DME or speech therapy with a letter of medical necessity from an SLP." },
              { source: "School Districts (IDEA)", desc: "Children are entitled to AAC as part of a free appropriate public education. Request an AT evaluation at the IEP meeting." },
              { source: "Vocational Rehabilitation", desc: "VR funds AAC for adults who are working or seeking employment. The device must be needed for workplace communication." },
              { source: "ASHA Funding Database", desc: "ASHA maintains a comprehensive AAC funding database at asha.org/public/coverage/funding-sources-for-aac/" },
              { source: "Communication Matters (UK)", desc: "UK charity providing AAC funding, training, and resources at communicationmatters.org.uk" },
            ].map(({ source, desc }) => (
              <div key={source} className="p-4 rounded-xl bg-white border border-gray-100">
                <h3 className="font-bold text-sm text-gray-900 mb-1">{source}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <Link href="/technology/funding" className="inline-flex items-center gap-1.5 text-sm font-semibold mt-4" style={{ color: "oklch(0.48 0.12 192)" }}>
            Full AT Funding Guide <ArrowRight className="h-4 w-4" />
          </Link>
        </section>

        {/* Key Organizations */}
        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Key AAC Organizations</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: "ASHA — American Speech-Language-Hearing Association", url: "https://www.asha.org/public/speech/disorders/aac/", desc: "Find an SLP, AAC funding resources, and evidence-based practice guidelines." },
              { name: "ISAAC — International Society for AAC", url: "https://www.isaac-online.org", desc: "Global AAC organization. Research, conferences, and resources in 50+ countries." },
              { name: "AssistiveWare AAC Learning Hub", url: "https://www.assistiveware.com/learn-aac", desc: "Free AAC learning resources, implementation guides, and parent training materials." },
              { name: "PrAACtical AAC Blog", url: "https://praacticalaac.org", desc: "Evidence-based AAC implementation strategies for SLPs, educators, and families." },
            ].map(({ name, url, desc }) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="group p-4 rounded-xl border border-gray-100 bg-white hover:shadow-sm transition-all">
                <h3 className="font-semibold text-sm text-gray-900 mb-1 group-hover:text-[oklch(0.48_0.12_192)] transition-colors">{name}</h3>
                <p className="text-xs text-gray-600">{desc}</p>
              </a>
            ))}
          </div>
        </section>

      </HubLayout>
    </>
  );
}

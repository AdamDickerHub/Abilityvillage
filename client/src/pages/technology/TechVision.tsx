/* Ability Village — Vision Technology Guide */
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Link } from "wouter";
import { Eye, ArrowRight, CheckCircle, ExternalLink, BookOpen, DollarSign } from "lucide-react";
import SEO from "@/components/SEO";

const SCREEN_READERS = [
  { name: "JAWS (Job Access With Speech)", platform: "Windows", price: "$90/year", desc: "Industry-standard screen reader for Windows. Reads all on-screen text aloud and supports refreshable Braille displays. Widely used in workplaces and schools.", link: "https://www.freedomscientific.com/products/software/jaws/" },
  { name: "NVDA (NonVisual Desktop Access)", platform: "Windows", price: "Free", desc: "Free, open-source screen reader for Windows. Comparable to JAWS for most everyday tasks. Supported by a global community of contributors.", link: "https://www.nvaccess.org" },
  { name: "VoiceOver", platform: "Apple (iOS/macOS)", price: "Built-in", desc: "Built into all Apple devices. Full screen reader for iPhone, iPad, and Mac. Supports Braille displays. Enable in Settings → Accessibility → VoiceOver.", link: "https://www.apple.com/accessibility/vision/" },
  { name: "TalkBack", platform: "Android", price: "Built-in", desc: "Built-in screen reader for Android devices. Reads text, describes images, and provides audio feedback for all on-screen content.", link: "https://support.google.com/accessibility/android/answer/6283677" },
  { name: "Narrator", platform: "Windows", price: "Built-in", desc: "Built-in screen reader in Windows 10/11. Less powerful than JAWS or NVDA but requires no installation. Good starting point for new users.", link: "https://support.microsoft.com/en-us/windows/complete-guide-to-narrator" },
];

const MAGNIFICATION = [
  { name: "ZoomText Magnifier/Reader", platform: "Windows", price: "$600 (one-time)", desc: "Screen magnification up to 60× with integrated speech. Industry standard for low vision users. Fundable through VR and Medicaid.", link: "https://www.zoomtext.com" },
  { name: "MAGic Screen Magnification", platform: "Windows", price: "$395", desc: "Screen magnification with speech from Freedom Scientific. Integrates with JAWS for combined magnification and screen reading.", link: "https://www.freedomscientific.com/products/software/magic/" },
  { name: "Zoom (macOS/iOS)", platform: "Apple", price: "Built-in", desc: "Built-in magnification for all Apple devices. Up to 15× magnification with smooth scrolling. Enable in Settings → Accessibility → Zoom.", link: "https://www.apple.com/accessibility/vision/" },
  { name: "Magnifier (Windows)", platform: "Windows", price: "Built-in", desc: "Built-in magnifier in Windows. Full-screen, lens, or docked modes. Good for occasional use; ZoomText recommended for full-time low vision users.", link: "https://support.microsoft.com/en-us/windows/use-magnifier-to-make-things-on-the-screen-easier-to-see" },
];

const BRAILLE_DEVICES = [
  { name: "BrailleNote Touch Plus", type: "Note-taker", desc: "Full-featured Braille note-taker running Android. 32-cell refreshable Braille display with QWERTY and Braille keyboard. For Braille readers who need a portable device.", link: "https://humanware.com/en-usa/products/blindness/braillenote_touch_plus" },
  { name: "Focus 40 Blue", type: "Display", desc: "40-cell refreshable Braille display from Freedom Scientific. Connects to computers and mobile devices via Bluetooth or USB.", link: "https://www.freedomscientific.com/products/blindness/focus-blue-braille-displays/" },
  { name: "Orbit Reader 20", type: "Display", desc: "Affordable 20-cell Braille display. Under $500. Good entry-level option for students and adults learning Braille.", link: "https://www.aph.org/product/orbit-reader-20/" },
  { name: "Perkins Brailler", type: "Embosser", desc: "Classic mechanical Braille writer. Used in schools worldwide to teach Braille writing. Durable and reliable.", link: "https://www.perkins.org/perkins-brailler/" },
];

const WEARABLE_DEVICES = [
  { name: "OrCam MyEye 2", desc: "Wearable AI camera that attaches to glasses. Reads text aloud, recognizes faces, identifies products and money. No internet required. ~$3,500.", link: "https://www.orcam.com/en/myeye2/" },
  { name: "IrisVision", desc: "VR-based low vision device. Uses Samsung Gear VR headset with custom software. Magnifies up to 14× and enhances contrast. ~$2,995.", link: "https://irisvision.com" },
  { name: "NuEyes Pro 3", desc: "Smart glasses with built-in magnification, OCR text reading, and remote assistance. FDA-registered. ~$2,495.", link: "https://nueyes.com" },
  { name: "Aira", desc: "Subscription service connecting blind users to trained sighted agents via smartphone camera. Agents describe surroundings in real time. From $29/month.", link: "https://aira.io" },
];

const FUNDING_TIPS = [
  "Medicaid covers vision AT as a medically necessary service when prescribed by an ophthalmologist or optometrist",
  "State AT programs offer free device demonstrations and short-term loans — find yours at ataporg.org",
  "Vocational Rehabilitation funds vision AT for adults who are working or seeking employment",
  "The American Foundation for the Blind (AFB) maintains a product database and funding guide at afb.org",
  "Lions Clubs International provides vision care and AT funding in many communities worldwide",
  "School districts must provide vision AT as part of a free appropriate public education under IDEA",
];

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

export default function TechVisionPage() {
  return (
    <>
      <SEO
        title="Vision Technology — Ability Village"
        description="Screen readers, magnification software, Braille displays, and wearable vision aids for people who are blind or have low vision. Funding guides included."
        url="/technology/vision"
        keywords="screen reader, JAWS, NVDA, VoiceOver, magnification software, Braille display, low vision technology, blind assistive technology"
        breadcrumbs={[
          { name: "Assistive Technology", url: "/technology" },
          { name: "Vision Technology", url: "/technology/vision" },
        ]}
      />
      <HubLayout hubTitle="Vision Technology" hubTagline="Screen readers, magnification software, Braille devices, and wearable aids for people who are blind or have low vision." hubColor="oklch(0.60 0.15 140)" hubBg="oklch(0.97 0.02 140)" hubIcon={Eye} navItems={TECH_NAV} rootLabel="Assistive Technology" rootHref="/technology">
        {/* Screen Readers */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Screen Readers</h2>
          <p className="text-gray-600 mb-6">Screen readers convert on-screen text to speech or Braille output, enabling people who are blind to use computers and smartphones independently.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SCREEN_READERS.map(({ name, platform, price, desc, link }) => (
              <a key={name} href={link} target="_blank" rel="noopener noreferrer" className="group p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-gray-900 group-hover:text-[oklch(0.60_0.15_140)] transition-colors">{name}</h3>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full ml-2 flex-shrink-0" style={{ backgroundColor: "oklch(0.94 0.04 140)", color: "oklch(0.60 0.15 140)" }}>{price}</span>
                </div>
                <div className="text-xs text-gray-400 mb-2">{platform}</div>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Magnification Software */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Magnification Software</h2>
          <p className="text-gray-600 mb-6">Screen magnification software enlarges on-screen content for people with low vision who can see with magnification but not at standard sizes.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MAGNIFICATION.map(({ name, platform, price, desc, link }) => (
              <a key={name} href={link} target="_blank" rel="noopener noreferrer" className="group p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-gray-900 group-hover:text-[oklch(0.60_0.15_140)] transition-colors">{name}</h3>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full ml-2 flex-shrink-0" style={{ backgroundColor: "oklch(0.94 0.04 140)", color: "oklch(0.60 0.15 140)" }}>{price}</span>
                </div>
                <div className="text-xs text-gray-400 mb-2">{platform}</div>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Braille Devices */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Braille Devices</h2>
          <p className="text-gray-600 mb-6">Refreshable Braille displays and note-takers allow Braille readers to access digital content and take notes independently.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BRAILLE_DEVICES.map(({ name, type, desc, link }) => (
              <a key={name} href={link} target="_blank" rel="noopener noreferrer" className="group p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-gray-900 group-hover:text-[oklch(0.60_0.15_140)] transition-colors">{name}</h3>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full ml-2 flex-shrink-0" style={{ backgroundColor: "oklch(0.94 0.04 140)", color: "oklch(0.60 0.15 140)" }}>{type}</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Wearable Devices */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Wearable Vision Devices</h2>
          <p className="text-gray-600 mb-6">AI-powered wearable devices that provide real-time visual assistance for people who are blind or have low vision.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {WEARABLE_DEVICES.map(({ name, desc, link }) => (
              <a key={name} href={link} target="_blank" rel="noopener noreferrer" className="group p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-[oklch(0.60_0.15_140)] transition-colors">{name}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Funding */}
        <section className="mb-12 p-6 rounded-2xl" style={{ backgroundColor: "oklch(0.96 0.02 140)" }}>
          <div className="flex items-center gap-3 mb-4">
            <DollarSign className="h-6 w-6" style={{ color: "oklch(0.60 0.15 140)" }} />
            <h2 className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>How to Fund Vision Technology</h2>
          </div>
          <ul className="space-y-2">
            {FUNDING_TIPS.map((tip, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: "oklch(0.60 0.15 140)" }} />
                {tip}
              </li>
            ))}
          </ul>
          <Link href="/technology/funding" className="inline-flex items-center gap-1.5 text-sm font-semibold mt-4" style={{ color: "oklch(0.60 0.15 140)" }}>
            Full AT Funding Guide <ArrowRight className="h-4 w-4" />
          </Link>
        </section>

        {/* Key Organizations */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Key Organizations</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: "American Foundation for the Blind (AFB)", url: "https://www.afb.org", desc: "AT product database, career resources, and advocacy for people who are blind or have low vision." },
              { name: "National Federation of the Blind (NFB)", url: "https://nfb.org", desc: "Largest organization of blind people in the USA. Scholarships, advocacy, and peer support." },
              { name: "Lighthouse Guild", url: "https://lighthouseguild.org", desc: "Vision rehabilitation services, low vision care, and AT training in the USA." },
              { name: "Royal National Institute of Blind People (RNIB)", url: "https://www.rnib.org.uk", desc: "UK's leading vision charity. AT advice, helpline, and product shop." },
            ].map(({ name, url, desc }) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="group p-4 rounded-xl border border-gray-100 bg-white hover:shadow-sm transition-all">
                <h3 className="font-semibold text-sm text-gray-900 mb-1 group-hover:text-[oklch(0.60_0.15_140)] transition-colors">{name}</h3>
                <p className="text-xs text-gray-600">{desc}</p>
              </a>
            ))}
          </div>
        </section>
      </HubLayout>
    </>
  );
}

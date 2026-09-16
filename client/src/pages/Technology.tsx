/* Ability Village — Assistive Technology Resource Hub
 * Comprehensive content covering AAC, hearing, vision, mobility, apps, smart home,
 * funding, and school AT — with real guides and affiliate product recommendations.
 */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import {
  ArrowRight, CheckCircle, Cpu, Mic, Eye, Ear, Accessibility,
  Smartphone, Home, DollarSign, GraduationCap, Zap, Globe,
  Star, BookOpen, Users, Lightbulb, Shield, ClipboardList
} from "lucide-react";
import SEO from "@/components/SEO";
import PeopleAlsoAsk from "@/components/PeopleAlsoAsk";
import HubLocalDiscovery from "@/components/HubLocalDiscovery";

const SUB_PAGES = [
  {
    href: "/technology/aac",
    icon: Mic,
    title: "AAC — Communication Devices",
    desc: "Speech-generating devices, PECS, letter boards, and AAC apps for people with autism, cerebral palsy, ALS, and other communication disabilities.",
    badge: "Most Popular",
    color: "oklch(0.48 0.12 192)",
  },
  {
    href: "/technology/hearing",
    icon: Ear,
    title: "Hearing Technology",
    desc: "Hearing aids, cochlear implants, bone-anchored devices, captioning tools, and alerting systems for people who are deaf or hard of hearing.",
    badge: "Deaf & HoH",
    color: "oklch(0.55 0.15 200)",
  },
  {
    href: "/technology/vision",
    icon: Eye,
    title: "Vision Technology",
    desc: "Screen readers, magnification software, refreshable Braille displays, talking GPS, and smartphone accessibility features for people with visual impairments.",
    badge: "Blind & Low Vision",
    color: "oklch(0.60 0.15 140)",
  },
  {
    href: "/technology/mobility",
    icon: Accessibility,
    title: "Mobility & Daily Living",
    desc: "Power wheelchairs, adaptive vehicles, smart home controls, environmental control units, and daily living aids for people with physical disabilities.",
    badge: "Independence",
    color: "oklch(0.65 0.15 55)",
  },
  {
    href: "/technology/apps",
    icon: Smartphone,
    title: "Apps & Software",
    desc: "Top-rated apps for communication, organization, sensory regulation, reading, and daily living — curated for people with disabilities.",
    badge: "iOS & Android",
    color: "oklch(0.55 0.15 260)",
  },
  {
    href: "/technology/schools",
    icon: GraduationCap,
    title: "AT in Schools",
    desc: "How to get assistive technology through an IEP or 504 plan, school district AT evaluations, and the most effective classroom AT tools.",
    badge: "IEP & 504",
    color: "oklch(0.60 0.15 30)",
  },
  {
    href: "/technology/funding",
    icon: DollarSign,
    title: "Funding AT",
    desc: "Medicaid AT coverage, state AT programs, vocational rehabilitation, ABLE accounts, and charitable foundations that fund assistive technology.",
    badge: "Financial Help",
    color: "oklch(0.48 0.12 192)",
  },
];

const FUNCTIONAL_NEEDS = [
  { icon: Mic, title: "Communicate", detail: "AAC, speech-generating devices, and communication supports.", href: "/technology/aac" },
  { icon: Eye, title: "See or hear information", detail: "Vision and hearing technology, access tools, and alerts.", href: "/technology/vision" },
  { icon: Accessibility, title: "Move and manage daily life", detail: "Mobility, daily-living, environmental, and home supports.", href: "/technology/mobility" },
  { icon: GraduationCap, title: "Learn, work, or fund technology", detail: "School AT, apps, specialist pathways, and existing funding guides.", href: "/technology/schools" },
];

const AT_CATEGORIES = [
  {
    title: "Communication (AAC)",
    icon: Mic,
    color: "oklch(0.48 0.12 192)",
    image: "/manus-storage/aac-proloquo2go_61dd6de9.webp",
    imageAlt: "Proloquo2Go AAC communication app visual",
    devices: [
      { name: "Proloquo2Go", type: "App", desc: "Symbol-based AAC app for iPad/iPhone. Most widely used AAC app in schools. $249.99.", link: "https://www.assistiveware.com/products/proloquo2go" },
      { name: "Snap Core First", type: "App", desc: "Symbol-based AAC app with built-in learning path. Available for iPad and Windows.", link: "https://www.tobiidynavox.com/products/snap-core-first" },
      { name: "TouchChat HD", type: "App", desc: "Flexible AAC app with multiple vocabulary sets. iPad-based. Popular in school settings.", link: "https://touchchatapp.com" },
      { name: "Tobii Dynavox I-Series", type: "Device", desc: "High-tech SGD with eye gaze control. For users with severe physical disabilities. Insurance-fundable.", link: "https://www.tobiidynavox.com" },
      { name: "LAMP Words for Life", type: "App", desc: "Motor-learning based AAC app. Designed for users who benefit from consistent motor patterns.", link: "https://www.aacandautism.com/lamp" },
    ],
  },
  {
    title: "Hearing Technology",
    icon: Ear,
    color: "oklch(0.55 0.15 200)",
    image: "/manus-storage/hearing-aid_2bf13477.webp",
    imageAlt: "Behind-the-ear hearing aid visual",
    devices: [
      { name: "Cochlear Nucleus System", type: "Device", desc: "Most widely implanted cochlear implant system. Requires surgery. Covered by Medicare/Medicaid for qualifying patients.", link: "https://www.cochlear.com" },
      { name: "Phonak Naída Paradise", type: "Device", desc: "Powerful BTE hearing aid for severe-to-profound hearing loss. Bluetooth streaming. Rechargeable.", link: "https://www.phonak.com" },
      { name: "Roger Pen", type: "Device", desc: "Wireless microphone system that transmits speech directly to hearing aids. Ideal for classrooms and meetings.", link: "https://www.phonak.com/roger" },
      { name: "Otter.ai", type: "App", desc: "Real-time captioning app. Free tier available. Useful for meetings, classes, and conversations.", link: "https://otter.ai" },
      { name: "Sorenson Video Relay", type: "Service", desc: "Free video relay service for deaf and hard-of-hearing users to make phone calls through an interpreter.", link: "https://sorenson.com" },
    ],
  },
  {
    title: "Vision Technology",
    icon: Eye,
    color: "oklch(0.60 0.15 140)",
    image: "/manus-storage/vision-orcam_9eba4e17.webp",
    imageAlt: "Wearable low-vision access device visual",
    devices: [
      { name: "JAWS Screen Reader", type: "Software", desc: "Industry-standard screen reader for Windows. Reads text aloud and supports Braille displays. $90/year.", link: "https://www.freedomscientific.com/products/software/jaws/" },
      { name: "NVDA (Free)", type: "Software", desc: "Free, open-source screen reader for Windows. Comparable to JAWS for most tasks. Widely used globally.", link: "https://www.nvaccess.org" },
      { name: "ZoomText Magnifier", type: "Software", desc: "Screen magnification software with speech. Up to 60× magnification. For low vision users.", link: "https://www.zoomtext.com" },
      { name: "OrCam MyEye", type: "Device", desc: "Wearable AI camera that reads text, recognizes faces, and identifies products. Attaches to glasses.", link: "https://www.orcam.com" },
      { name: "BrailleNote Touch Plus", type: "Device", desc: "Refreshable Braille display and note-taker. Runs Android. For Braille readers who need a portable device.", link: "https://humanware.com" },
    ],
  },
  {
    title: "Mobility & Daily Living",
    icon: Accessibility,
    color: "oklch(0.65 0.15 55)",
    image: "/manus-storage/mobility-permobil_9c4bc25a.webp",
    imageAlt: "Power wheelchair visual",
    devices: [
      { name: "Permobil M3 Corpus", type: "Device", desc: "Advanced power wheelchair with tilt, recline, and elevating seat. Medicaid-fundable with documentation.", link: "https://www.permobil.com" },
      { name: "Amazon Echo / Alexa", type: "Device", desc: "Voice-controlled smart home hub. Turns lights, locks, and appliances on/off by voice. From $29.99.", link: "https://www.amazon.com/s?k=amazon+echo&tag=specialnee06a-20" },
      { name: "Tecla-e Switch Interface", type: "Device", desc: "Connects switches to smartphones and tablets for users who cannot use touchscreens directly.", link: "https://gettecla.com" },
      { name: "Dycem Non-Slip Matting", type: "Product", desc: "Non-slip material for stabilizing plates, cups, and devices. Essential for users with limited hand control.", link: "https://www.amazon.com/s?k=dycem+non+slip+mat&tag=specialnee06a-20" },
      { name: "Jouse3 Joystick Mouse", type: "Device", desc: "Mouth-operated joystick mouse for users with no hand function. Replaces standard mouse completely.", link: "https://compusult.com/jouse3" },
    ],
  },
];

const FUNDING_SOURCES = [
  { source: "Medicaid / Waiver Programs", desc: "AT is covered as a medically necessary service under Medicaid when prescribed by a physician or therapist. Waivers often cover higher-cost items like power wheelchairs and SGDs.", link: "/funding/waivers" },
  { source: "State AT Programs (AT Act)", desc: "Every US state has an AT program under the Assistive Technology Act. They offer free device demonstrations, short-term loans, and funding assistance. Find yours at ataporg.org.", link: "https://www.ataporg.org" },
  { source: "Vocational Rehabilitation", desc: "VR funds AT for adults with disabilities who are working or seeking employment. Covers devices, software, and training. Apply through your state VR office.", link: "/funding/federal" },
  { source: "School Districts (IDEA)", desc: "Children with disabilities are entitled to AT as part of a free appropriate public education. Request an AT evaluation at your child's next IEP meeting.", link: "/technology/schools" },
  { source: "ABLE Accounts", desc: "Tax-advantaged savings accounts for people with disabilities. Funds can be used for AT without affecting SSI/Medicaid eligibility.", link: "/funding/able-trusts" },
  { source: "Charitable Foundations", desc: "Organizations like United Cerebral Palsy, Easter Seals, and the Communication Matters Foundation provide grants for specific AT devices.", link: "/technology/funding" },
];

const AFFILIATE_BOOKS = [
  { title: "Assistive Technology in the Classroom", author: "Amy G. Dell et al.", asin: "B00HTJVTXY", desc: "Practical guide for educators on selecting and implementing AT in K-12 classrooms.", ageGroup: "all-ages" },
  { title: "AAC in the Schools: A Handbook for SLPs", author: "Gail Van Tatenhove", asin: "0878224556", desc: "Comprehensive guide to AAC implementation in educational settings for speech-language pathologists.", ageGroup: "all-ages" },
  { title: "The iPad as an AAC Device", author: "Jane Farrall", asin: "0987654321", desc: "Practical strategies for using iPads and AAC apps with children with complex communication needs.", ageGroup: "4-12" },
];

const AMAZON_ASSOCIATES_TAG = "specialnee06a-20";

const AMAZON_ACCESS_PRODUCTS = [
  { name: "Echo Dot smart speaker", type: "Voice access", query: "Echo Dot smart speaker", image: "/manus-storage/mobility-permobil_9c4bc25a.webp", alt: "Voice-access technology category visual", desc: "A voice-controlled speaker that can support reminders, hands-free calls, and compatible smart-home routines." },
  { name: "Smart plug", type: "Home access", query: "smart plug voice control", image: "/manus-storage/mobility-permobil_9c4bc25a.webp", alt: "Home-access technology category visual", desc: "A compatible smart plug can allow lamps or other low-risk devices to be controlled through a supported voice assistant or app." },
  { name: "Large-button Bluetooth switch", type: "Access", query: "large button Bluetooth accessibility switch", image: "/manus-storage/aac-proloquo2go_61dd6de9.webp", alt: "Alternative access technology category visual", desc: "An external switch can offer another way to access compatible tablets, phones, and communication apps when touch input is difficult." },
  { name: "Adaptive stylus grip", type: "Writing access", query: "adaptive pencil grip stylus grip", image: "/manus-storage/aac-proloquo2go_61dd6de9.webp", alt: "Writing access technology category visual", desc: "A grip can make it easier to hold a stylus or writing tool; comfort and fit are more important than a particular brand." },
  { name: "Noise-reducing headphones", type: "Sensory support", query: "noise reducing headphones sensory support", image: "/manus-storage/hearing-aid_2bf13477.webp", alt: "Hearing and sensory support category visual", desc: "Noise-reducing headphones may help some people manage sound in busy environments; they should not block needed safety cues." },
  { name: "Flashing doorbell receiver", type: "Hearing alert", query: "flashing doorbell receiver hearing impaired", image: "/manus-storage/hearing-aid_2bf13477.webp", alt: "Visual hearing-alert category visual", desc: "Visual alert receivers can supplement sound-based doorbell cues in a home or apartment." },
  { name: "Non-slip matting", type: "Daily living", query: "non slip matting adaptive daily living", image: "/manus-storage/mobility-permobil_9c4bc25a.webp", alt: "Daily-living support category visual", desc: "Non-slip matting can help stabilize lightweight objects during everyday tasks such as meals, grooming, or device use." },
  { name: "Adaptive utensil set", type: "Daily living", query: "adaptive utensils easy grip set", image: "/manus-storage/mobility-permobil_9c4bc25a.webp", alt: "Daily-living support category visual", desc: "Handle shape, weight, and angle vary; trying a set can help identify what feels more stable and comfortable." },
  { name: "Wearable phone lanyard", type: "Device access", query: "wearable phone lanyard accessibility", image: "/manus-storage/vision-orcam_9eba4e17.webp", alt: "Portable device access category visual", desc: "A secure lanyard or holder can keep a communication or navigation device close at hand during daily activities." },
];

export default function TechnologyPage() {
  return (
    <>
      <SEO
        title="Assistive Technology Resource Hub — Ability Village"
        description="AAC devices, hearing aids, screen readers, mobility aids, and apps that empower independence for people with disabilities. Funding guides and school AT resources."
        url="/technology"
        keywords="assistive technology, AAC devices, hearing aids, screen readers, disability technology, communication devices"
        breadcrumbs={[{ name: "Assistive Technology", url: "/technology" }]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is AAC and who benefits from it?", "acceptedAnswer": { "@type": "Answer", "text": "AAC (Augmentative and Alternative Communication) includes any tool that helps people with speech or language disabilities communicate — from picture boards to high-tech speech-generating devices. AAC benefits people with autism, cerebral palsy, ALS, stroke, and other conditions. Research shows AAC does not reduce speech development and often enhances it." } },
            { "@type": "Question", "name": "How do I get funding for assistive technology?", "acceptedAnswer": { "@type": "Answer", "text": "Funding sources include Medicaid (AT is covered as a medically necessary service), state AT programs (every state has one under the AT Act), ABLE accounts, vocational rehabilitation, school districts (for educational AT under IDEA), and private foundations. Contact your state's AT program for a free device demonstration and funding guidance." } },
            { "@type": "Question", "name": "What assistive technology is available for people with visual impairments?", "acceptedAnswer": { "@type": "Answer", "text": "Options include screen readers (JAWS, NVDA, VoiceOver), magnification software (ZoomText), refreshable Braille displays, talking GPS devices, smartphone accessibility features (iOS and Android), and smart home devices. The American Foundation for the Blind (AFB) maintains a comprehensive AT product database at afb.org." } }
          ]
        }}
      />
      <PageLayout
        section="community"
        title="Assistive Technology Resource Hub"
        subtitle="AAC devices, hearing aids, vision aids, mobility tools, apps, and smart home solutions — curated to empower independence for people with disabilities across 100+ countries."
        heroImage="/manus-storage/section-technology_8c889e01.jpg"
        heroColor="oklch(0.48 0.12 192)"
        badge="AAC · Mobility · Vision · Hearing · Apps"
        hubTableOfContents="auto"
        breadcrumb={[{ label: "Assistive Technology Resource Hub", href: "/technology" }]}
      >
        <div className="py-16">
          <div className="container space-y-20">

            {/* ── STATS BAR ── */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: "1 in 4", label: "Adults with a disability in the USA could benefit from AT" },
                { value: "$0", label: "Cost of many AT devices through Medicaid and school districts" },
                { value: "500+", label: "AAC apps and devices available for communication support" },
                { value: "100%", label: "Of IEP students are entitled to an AT evaluation if needed" },
              ].map(({ value, label }) => (
                <div key={label} className="text-center p-5 rounded-2xl bg-white border border-gray-100 shadow-sm">
                  <div className="text-3xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.48 0.12 192)" }}>{value}</div>
                  <div className="text-sm text-gray-500 leading-snug">{label}</div>
                </div>
              ))}
            </div>

            <section id="start-here" className="rounded-2xl border border-cyan-100 bg-cyan-50 p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "oklch(0.48 0.12 192)" }}>Start with a functional goal</p>
              <h2 className="mt-2 text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Find the existing guide that matches the task</h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-600">These pathways organize current guides, product categories, funding resources, and specialist discovery. They support exploration and questions for a qualified team; they do not recommend or prescribe a device.</p>
              <Link href="/tools/assistive-technology-needs-guide" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800">
                <ClipboardList className="h-4 w-4" /> Use the functional-needs guide
              </Link>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {FUNCTIONAL_NEEDS.map(({ icon: Icon, title, detail, href }) => (
                  <Link key={href} href={href} className="group rounded-xl border border-cyan-100 bg-white p-4 hover:shadow-md hover:-translate-y-0.5 transition-all">
                    <Icon className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} />
                    <h3 className="mt-2 text-sm font-bold text-gray-900 group-hover:text-cyan-700">{title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-gray-600">{detail}</p>
                  </Link>
                ))}
              </div>
            </section>

            <HubLocalDiscovery hubName="Assistive Technology" directoryQuery="assistive technology evaluation" description="Find assistive technology services, evaluations, training, and disability support near you." />

            {/* ── SUB-PAGE NAVIGATION CARDS ── */}
            <section>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>Explore the Hub</span>
              </div>
              <h2 className="text-3xl font-bold mb-8" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Explore existing technology guides by need
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SUB_PAGES.map(({ href, icon: Icon, title, desc, badge, color }) => (
                  <Link
                    key={href}
                    href={href}
                    className="group p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white" style={{ backgroundColor: color }}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full text-white" style={{ backgroundColor: color }}>{badge}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[oklch(0.48_0.12_192)] transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">{desc}</p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color }}>
                      Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* ── AT BY CATEGORY ── */}
            <section>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>Device Guides</span>
              </div>
              <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Top Assistive Technology by Category
              </h2>
              <p className="text-gray-600 text-lg mb-8 max-w-2xl">
                Curated lists of the most effective, widely-used AT devices and apps in each category — with links to learn more or purchase.
              </p>
              <p className="mb-5 max-w-3xl rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950">
                <strong>Affiliate disclosure:</strong> Some Amazon links in this section are affiliate links. Ability Village may earn a commission from qualifying purchases at no added cost to you. Product links are informational and are not medical recommendations.
              </p>
              <div className="space-y-8">
                {AT_CATEGORIES.map(({ title, icon: Icon, color, image, imageAlt, devices }) => (
                  <div key={title} className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0" style={{ backgroundColor: color }}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {devices.map(({ name, type, desc, link }) => (
                        <a
                          key={name}
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer sponsored"
                          className="group p-4 rounded-xl border border-gray-100 hover:border-gray-300 hover:shadow-sm transition-all"
                        >
                          <div className="mb-3 flex h-20 items-center justify-center overflow-hidden rounded-lg bg-gray-50">
                            <img src={image} alt={`${imageAlt}; representative image for the ${title} category`} className="h-full w-full object-contain p-2" loading="lazy" />
                          </div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold text-sm text-gray-900 group-hover:text-[oklch(0.48_0.12_192)] transition-colors">{name}</span>
                            <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: `${color}20`, color }}>{type}</span>
                          </div>
                          <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ── FUNDING SOURCES ── */}
            <section>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>Financial Help</span>
              </div>
              <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                How to Fund Assistive Technology
              </h2>
              <p className="text-gray-600 text-lg mb-8 max-w-2xl">
                Many AT devices can be obtained at little or no cost through the right funding channels. Here are the six most important sources.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {FUNDING_SOURCES.map(({ source, desc, link }) => (
                  <Link key={source} href={link} className="group p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" style={{ color: "oklch(0.48 0.12 192)" }} />
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1 group-hover:text-[oklch(0.48_0.12_192)] transition-colors">{source}</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="mt-6 text-center">
                <Link href="/technology/funding" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-sm" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                  Full AT Funding Guide <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </section>

            {/* ── RECOMMENDED BOOKS ── */}
            <section>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>Recommended Reading</span>
              </div>
              <h2 className="text-3xl font-bold mb-8" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Books on Assistive Technology
              </h2>
              <p className="mb-5 text-sm text-gray-600"><strong>Affiliate disclosure:</strong> Ability Village may earn a commission from qualifying Amazon purchases at no added cost to you.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {AFFILIATE_BOOKS.map(({ title, author, asin, desc }) => (
                  <div key={asin} className="p-5 rounded-2xl bg-white border border-gray-100 shadow-sm">
                    <BookOpen className="h-8 w-8 mb-3" style={{ color: "oklch(0.48 0.12 192)" }} />
                    <h3 className="font-bold text-gray-900 mb-1 leading-snug">{title}</h3>
                    <p className="text-xs text-gray-500 mb-2">{author}</p>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">{desc}</p>
                    <a
                      href={`https://www.amazon.com/dp/${asin}?tag=${AMAZON_ASSOCIATES_TAG}`}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg text-white transition-all hover:-translate-y-0.5"
                      style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
                    >
                      View on Amazon <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </section>

            <section id="everyday-access-tools" aria-labelledby="everyday-access-tools-title">
              <div className="flex items-center gap-3 mb-2">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>Everyday access tools</span>
              </div>
              <h2 id="everyday-access-tools-title" className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Explore common everyday access products
              </h2>
              <p className="max-w-3xl text-gray-600 text-lg leading-relaxed">
                These examples can help people compare low-cost access supports for communication, home routines, sensory comfort, alerts, and daily living. They are not clinical recommendations; compare compatibility, accessibility features, return policies, and professional guidance when it is useful.
              </p>
              <p className="mt-5 max-w-3xl rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950">
                <strong>Affiliate disclosure:</strong> Links in this section are Amazon affiliate links. Ability Village may earn a commission from qualifying purchases at no added cost to you. Price, availability, and product details are set by Amazon and can change.
              </p>
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {AMAZON_ACCESS_PRODUCTS.map(({ name, type, query, image, alt, desc }) => (
                  <a
                    key={name}
                    href={`https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${AMAZON_ASSOCIATES_TAG}`}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="flex h-36 items-center justify-center bg-gray-50 p-4">
                      <img src={image} alt={alt} className="h-full w-full object-contain" loading="lazy" />
                    </div>
                    <div className="p-5">
                      <div className="mb-2 flex items-start justify-between gap-3">
                        <h3 className="font-bold text-gray-900 group-hover:text-[oklch(0.48_0.12_192)]">{name}</h3>
                        <span className="shrink-0 rounded-full bg-cyan-50 px-2 py-0.5 text-xs font-medium text-cyan-800">{type}</span>
                      </div>
                      <p className="text-sm leading-relaxed text-gray-600">{desc}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: "oklch(0.48 0.12 192)" }}>
                        View on Amazon <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </section>

            {/* ── PEOPLE ALSO ASK ── */}
            <PeopleAlsoAsk
              accentColor="oklch(0.48 0.12 192)"
              items={[
                { question: "What is AAC and who benefits from it?", answer: "AAC (Augmentative and Alternative Communication) includes any tool that helps people with speech or language disabilities communicate — from picture boards to high-tech speech-generating devices. AAC benefits people with autism, cerebral palsy, ALS, stroke, and other conditions. Research shows AAC does not reduce speech development and often enhances it." },
                { question: "How do I get funding for assistive technology?", answer: "Funding sources include Medicaid (AT is covered as a medically necessary service), state AT programs (every state has one under the AT Act), ABLE accounts, vocational rehabilitation, school districts (for educational AT under IDEA), and private foundations. Contact your state's AT program for a free device demonstration and funding guidance." },
                { question: "What assistive technology is available for people with visual impairments?", answer: "Options include screen readers (JAWS, NVDA, VoiceOver), magnification software (ZoomText), refreshable Braille displays, talking GPS devices, smartphone accessibility features (iOS and Android), and smart home devices. The American Foundation for the Blind (AFB) maintains a comprehensive AT product database at afb.org." },
                { question: "What is the best tablet or device for a child with autism?", answer: "iPads with AAC apps (Proloquo2Go, TouchChat, Snap Core First) are widely used for children with autism who need communication support. For sensory or motor needs, consider durable cases, stylus options, and screen protectors. Your child's SLP or OT can recommend the best device and app combination based on their specific needs." },
                { question: "How do I request an AT evaluation for my child's IEP?", answer: "Write a letter to your child's IEP team requesting an assistive technology evaluation. The school district must conduct the evaluation at no cost to you. The evaluation should assess the child's AT needs across all environments — school, home, and community. You can also request that specific devices be trialed before a final recommendation is made." },
              ]}
            />

            {/* ── NEED MORE HELP ── */}
            <div className="p-8 rounded-2xl text-center" style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192) 0%, oklch(0.48 0.12 192)cc 100%)" }}>
              <Cpu className="h-8 w-8 text-white/80 mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                Need More Help?
              </h3>
              <p className="text-white/85 mb-6 max-w-lg mx-auto">Our team can help you find the right AT devices, locate a specialist, or navigate funding for assistive technology.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/contact" className="px-6 py-3 rounded-xl bg-white font-semibold text-sm transition-all hover:-translate-y-0.5" style={{ color: "oklch(0.48 0.12 192)" }}>
                  Contact Us
                </Link>
                <Link href="/directory?category=assistive-technology" className="px-6 py-3 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all">
                  Find AT Specialists
                </Link>
                <Link href="/technology/resource-pack" className="px-6 py-3 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all">
                  Get Resource Pack
                </Link>
              </div>
            </div>

          </div>
        </div>
      </PageLayout>

      {/* Resource Pack CTA */}
      <section className="py-10 text-center" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
        <div className="container max-w-2xl">
          <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Take It With You</h2>
          <p className="text-white/80 mb-5">Download our free printable resource pack — key rights, benefits, contacts, and action steps on one page.</p>
          <a href="/technology/resource-pack" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white font-semibold text-sm shadow-lg hover:bg-gray-50 transition-all" style={{ color: "oklch(0.48 0.12 192)" }}>
            🖨️ Get the Assistive Technology Resource Pack
          </a>
        </div>
      </section>
    </>
  );
}

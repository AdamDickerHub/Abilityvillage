import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Ear, DollarSign, ArrowRight } from "lucide-react";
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

const HEARING_AIDS = [
  { name: "Phonak Naída Paradise", type: "BTE", price: "~$2,000–$4,000/pair", desc: "Powerful BTE hearing aid for severe-to-profound hearing loss. Bluetooth streaming. Rechargeable. Phonak's flagship for severe loss.", link: "https://www.phonak.com/en-us/hearing-aids/naida" },
  { name: "Oticon More", type: "RIC", price: "~$2,500–$5,000/pair", desc: "AI-powered hearing aid with BrainHearing technology. Processes full sound scene. Bluetooth streaming. Rechargeable.", link: "https://www.oticon.com/hearing-aids/more" },
  { name: "Starkey Evolv AI", type: "RIC/ITE", price: "~$2,000–$4,500/pair", desc: "Made-in-USA hearing aid with fall detection, activity tracking, and Bluetooth. Available in RIC and ITE styles.", link: "https://www.starkey.com/hearing-aids/evolv-ai" },
  { name: "Jabra Enhance Plus", type: "OTC", price: "$799/pair", desc: "FDA-cleared over-the-counter hearing aid for mild to moderate hearing loss. No prescription needed. Bluetooth streaming.", link: "https://www.jabra.com/hearing" },
  { name: "Eargo 7", type: "OTC", price: "$1,650/pair", desc: "Nearly invisible in-canal OTC hearing aid. Self-fitting. No audiologist visit required. For mild to moderate hearing loss.", link: "https://www.eargo.com" },
  { name: "Widex Moment", type: "RIC", price: "~$2,500–$5,000/pair", desc: "Ultra-fast processing for the most natural sound quality. ZeroDelay technology eliminates the artificial sound of hearing aids.", link: "https://www.widex.com/en-us/hearing-aids/widex-moment" },
];

const COCHLEAR_IMPLANTS = [
  { name: "Cochlear Nucleus 8", type: "Cochlear Implant", desc: "World's most widely implanted cochlear implant. Smallest sound processor. Bluetooth streaming. Covered by Medicare/Medicaid for qualifying patients.", link: "https://www.cochlear.com/en/home/discover/cochlear-implants/nucleus-8" },
  { name: "MED-EL SONNET 2", type: "Cochlear Implant", desc: "Lightweight BTE sound processor. Waterproof. Bluetooth connectivity. MED-EL's flagship processor.", link: "https://www.medel.com/hearing-solutions/cochlear-implants/sonnet-2" },
  { name: "Advanced Bionics Marvel", type: "Cochlear Implant", desc: "High-definition cochlear implant. AutoSound OS 3.0 for automatic environment adaptation. Bluetooth streaming.", link: "https://www.advancedbionics.com/us/en/home/products/marvel.html" },
  { name: "Cochlear Osia System", type: "Bone-Anchored", desc: "Bone-anchored hearing system for conductive or mixed hearing loss. Implanted in the skull. Covered by Medicare/Medicaid.", link: "https://www.cochlear.com/en/home/discover/bone-anchored-hearing/osia" },
];

const CAPTIONING_TOOLS = [
  { name: "Otter.ai", platform: "iOS/Android/Web", price: "Free / $16.99/mo", desc: "Real-time AI captioning for meetings, classes, and conversations. Integrates with Zoom, Teams, and Google Meet.", link: "https://otter.ai" },
  { name: "Google Live Transcribe", platform: "Android", price: "Free", desc: "Real-time speech-to-text on Android. Works offline. Saves transcripts. Excellent for one-on-one conversations.", link: "https://support.google.com/accessibility/android/answer/9158064" },
  { name: "Apple Live Captions", platform: "iPhone/iPad/Mac", price: "Built-in", desc: "Real-time captions for any audio on Apple devices. Works with FaceTime, phone calls, and media.", link: "https://support.apple.com/en-us/HT213785" },
  { name: "Sorenson Video Relay", platform: "iOS/Android/Web", price: "Free", desc: "Free video relay service for deaf and hard-of-hearing users to make phone calls through an ASL interpreter.", link: "https://sorenson.com" },
  { name: "Rogervoice", platform: "iOS/Android", price: "Free / $9.99/mo", desc: "Captions phone calls in real time. Works with any phone number. 100+ languages supported.", link: "https://rogervoice.com" },
];

const ALERTING_SYSTEMS = [
  { name: "Sonic Alert SB1000SS Alarm Clock", desc: "113dB alarm clock with bed shaker. Adjustable tone and volume. Popular with deaf and hard-of-hearing users.", link: "https://www.amazon.com/dp/B00007AYMO?tag=specialnee06a-20" },
  { name: "Bellman & Symfon Alarm Clock", desc: "Vibrating alarm clock with bed shaker. Extra-loud alarm. Strobe flash option. Widely used in the Deaf community.", link: "https://www.amazon.com/dp/B001BNKZOG?tag=specialnee06a-20" },
  { name: "Doorbell Strobe Flash Kit", desc: "Strobe light doorbell alert. Flashes when doorbell rings or phone rings. Wired or wireless options available.", link: "https://www.amazon.com/s?k=doorbell+strobe+flash+deaf&tag=specialnee06a-20" },
  { name: "Smoke Detector Strobe", desc: "Strobe light smoke detector for deaf and hard-of-hearing users. Required by ADA in public accommodations.", link: "https://www.amazon.com/s?k=smoke+detector+strobe+deaf&tag=specialnee06a-20" },
];

export default function TechHearing() {
  return (
    <>
    <SEO
        title="Hearing Technology — Ability Village"
        description="Hearing aids, cochlear implants, captioning apps, alerting systems, and funding guides for people who are deaf or hard of hearing."
        url="/technology/hearing"
        keywords="hearing aids, cochlear implants, captioning apps, deaf technology, hard of hearing, bone anchored hearing aid"
        breadcrumbs={[
          { name: "Assistive Technology", url: "/technology" },
          { name: "Hearing Technology", url: "/technology/hearing" },
        ]}
      />
      <HubLayout hubTitle="Hearing Technology" hubTagline="Hearing aids, cochlear implants, captioning tools, alerting systems, and resources for the Deaf and hard of hearing community" hubColor="oklch(0.55 0.15 200)" hubBg="oklch(0.97 0.02 200)" hubIcon={Ear} navItems={TECH_NAV} rootLabel="Assistive Technology Resource Hub" rootHref="/technology">

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Hearing Aids</h2>
          <p className="text-gray-600 mb-6">Hearing aids amplify sound for people with mild to severe hearing loss. An audiologist evaluation is the essential first step. Over-the-counter hearing aids are now FDA-cleared for mild to moderate loss without a prescription.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {HEARING_AIDS.map(({ name, type, price, desc, link }) => (
              <a key={name} href={link} target="_blank" rel="noopener noreferrer" className="group p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-gray-900 group-hover:text-[oklch(0.55_0.15_200)] transition-colors">{name}</h3>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full ml-2 flex-shrink-0" style={{ backgroundColor: "oklch(0.94 0.04 200)", color: "oklch(0.55 0.15 200)" }}>{type}</span>
                </div>
                <div className="text-xs text-gray-400 mb-2">{price}</div>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Cochlear Implants & Bone-Anchored Devices</h2>
          <p className="text-gray-600 mb-6">For people with severe to profound hearing loss who don't benefit from hearing aids. Requires surgery. Covered by Medicare and Medicaid for qualifying patients.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {COCHLEAR_IMPLANTS.map(({ name, type, desc, link }) => (
              <a key={name} href={link} target="_blank" rel="noopener noreferrer" className="group p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-gray-900 group-hover:text-[oklch(0.55_0.15_200)] transition-colors">{name}</h3>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full ml-2 flex-shrink-0" style={{ backgroundColor: "oklch(0.94 0.04 200)", color: "oklch(0.55 0.15 200)" }}>{type}</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Captioning & Communication Apps</h2>
          <p className="text-gray-600 mb-6">Real-time captioning apps convert speech to text instantly, enabling deaf and hard-of-hearing people to follow conversations, meetings, and phone calls.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CAPTIONING_TOOLS.map(({ name, platform, price, desc, link }) => (
              <a key={name} href={link} target="_blank" rel="noopener noreferrer" className="group p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-gray-900 group-hover:text-[oklch(0.55_0.15_200)] transition-colors">{name}</h3>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full ml-2 flex-shrink-0" style={{ backgroundColor: "oklch(0.94 0.04 200)", color: "oklch(0.55 0.15 200)" }}>{price}</span>
                </div>
                <div className="text-xs text-gray-400 mb-2">{platform}</div>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Alerting & Notification Systems</h2>
          <p className="text-gray-600 mb-6">Visual and vibrating alerting systems for doorbells, smoke detectors, alarm clocks, and phones — essential for deaf and hard-of-hearing individuals living independently.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ALERTING_SYSTEMS.map(({ name, desc, link }) => (
              <a key={name} href={link} target="_blank" rel="noopener noreferrer" className="group p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-[oklch(0.55_0.15_200)] transition-colors">{name}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="mb-12 p-6 rounded-2xl" style={{ backgroundColor: "oklch(0.97 0.02 200)" }}>
          <div className="flex items-center gap-3 mb-4">
            <DollarSign className="h-6 w-6" style={{ color: "oklch(0.55 0.15 200)" }} />
            <h2 className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Funding Hearing Technology</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { source: "Medicaid", desc: "Covers hearing aids for children in most states. Adult coverage varies by state. Cochlear implants are typically covered for qualifying patients." },
              { source: "Medicare Part B", desc: "Covers cochlear implants and bone-anchored hearing aids. Does NOT cover conventional hearing aids. Audiological exams covered when medically necessary." },
              { source: "Private Insurance", desc: "Coverage varies widely. Many states require coverage for children's hearing aids. Check your policy and appeal denials with an audiologist's letter." },
              { source: "Vocational Rehabilitation", desc: "VR funds hearing technology for people whose hearing loss affects their ability to work. Contact your state VR office." },
              { source: "Starkey Hearing Foundation", desc: "Provides free hearing aids to people in need globally. Apply at starkeyhearingfoundation.org." },
              { source: "Hearing Loss Association of America", desc: "Maintains a state-by-state funding guide at hearingloss.org. Support groups and advocacy resources." },
            ].map(({ source, desc }) => (
              <div key={source} className="p-4 rounded-xl bg-white border border-gray-100">
                <h3 className="font-bold text-sm text-gray-900 mb-1">{source}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <Link href="/technology/funding" className="inline-flex items-center gap-1.5 text-sm font-semibold mt-4" style={{ color: "oklch(0.55 0.15 200)" }}>
            Full AT Funding Guide <ArrowRight className="h-4 w-4" />
          </Link>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Key Organizations</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: "Hearing Loss Association of America (HLAA)", url: "https://www.hearingloss.org", desc: "Support groups, advocacy, and resources for people with hearing loss in the USA." },
              { name: "National Association of the Deaf (NAD)", url: "https://www.nad.org", desc: "Advocacy organization for the Deaf community. Legal resources, policy advocacy, and community." },
              { name: "Alexander Graham Bell Association", url: "https://www.agbell.org", desc: "Resources for children with hearing loss and their families. Advocacy for listening and spoken language." },
              { name: "American Society for Deaf Children (ASDC)", url: "https://www.deafchildren.org", desc: "Support and resources for families of deaf and hard of hearing children." },
            ].map(({ name, url, desc }) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="group p-4 rounded-xl border border-gray-100 bg-white hover:shadow-sm transition-all">
                <h3 className="font-semibold text-sm text-gray-900 mb-1 group-hover:text-[oklch(0.55_0.15_200)] transition-colors">{name}</h3>
                <p className="text-xs text-gray-600">{desc}</p>
              </a>
            ))}
          </div>
        </section>

      </HubLayout>
    </>
  );
}

import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import { Home, MessageSquare, Ear, Eye, Accessibility, Home as HomeIcon, Smartphone, DollarSign, GraduationCap, CheckCircle } from "lucide-react";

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
const COLOR = "oklch(0.50 0.14 192)";
const BG = "oklch(0.97 0.02 192)";

export default function TechHearing() {
  return (
    <HubLayout hubTitle="Hearing Aids & Cochlear Implants" hubTagline="Hearing technology options, cochlear implants, captioning tools, and hearing loop systems" hubColor={COLOR} hubBg={BG} hubIcon={Ear} navItems={TECH_NAV} rootLabel="Assistive Technology Hub" rootHref="/technology">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Hearing technology has advanced dramatically in recent years. From traditional hearing aids to cochlear implants, bone-anchored hearing systems, and digital captioning tools, there are more options than ever for people with hearing loss. This guide covers the full spectrum of hearing assistive technology.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Types of Hearing Technology</h2>
        <div className="space-y-4">
          {[
            { type: "Hearing Aids", desc: "Electronic devices worn in or behind the ear that amplify sound. Modern hearing aids are digital, programmable, and often Bluetooth-enabled. Types: Behind-the-ear (BTE), Receiver-in-canal (RIC), In-the-ear (ITE), Completely-in-canal (CIC).", cost: "$1,000–$7,000+ per pair", coverage: "Medicare Advantage (some plans), Medicaid (varies by state), VA (for veterans)" },
            { type: "Cochlear Implants", desc: "Electronic devices surgically implanted in the inner ear that bypass damaged hair cells and directly stimulate the auditory nerve. For people with severe to profound hearing loss who don't benefit from hearing aids.", cost: "$30,000–$100,000+ (surgery + device)", coverage: "Medicare, Medicaid, most private insurance (with prior authorization)" },
            { type: "Bone-Anchored Hearing Systems (BAHS)", desc: "Devices that transmit sound through bone vibration rather than through the ear canal. Used for conductive hearing loss, single-sided deafness, and people who can't wear traditional hearing aids.", cost: "$5,000–$15,000", coverage: "Medicare, Medicaid, most private insurance" },
            { type: "FM/Roger Systems", desc: "Wireless systems that transmit a speaker's voice directly to a hearing aid or cochlear implant. Dramatically improve hearing in noisy environments, classrooms, and meetings.", cost: "$500–$3,000", coverage: "School funding (IDEA), some insurance plans" },
            { type: "Captioning Technology", desc: "Real-time captioning (CART) for live events, automatic captioning apps (Google Live Transcribe, Otter.ai), and captioned telephones (CapTel, Hamilton CapTel — free from FCC programs).", cost: "Free to $150/month", coverage: "FCC programs provide free captioned phones" },
          ].map(t => (
            <div key={t.type} className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <h4 className="font-bold text-gray-900 mb-1">{t.type}</h4>
              <p className="text-sm text-gray-600 mb-2">{t.desc}</p>
              <div className="flex flex-wrap gap-3 text-xs">
                <span className="px-2 py-1 rounded-full" style={{ backgroundColor: BG, color: COLOR }}>Cost: {t.cost}</span>
                <span className="px-2 py-1 rounded-full bg-gray-100 text-gray-600">Coverage: {t.coverage}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Free & Low-Cost Hearing Resources</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { name: "Hearing Loss Association of America", url: "hearingloss.org", desc: "Support, advocacy, and resources for people with hearing loss." },
            { name: "AG Bell Association", url: "agbell.org", desc: "Resources for people who are deaf or hard of hearing who use spoken language." },
            { name: "National Association of the Deaf", url: "nad.org", desc: "Civil rights organization for deaf and hard of hearing Americans." },
            { name: "Cochlear Implant International Community", url: "ciica.net", desc: "International community for cochlear implant users." },
          ].map(r => (
            <div key={r.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-0.5">{r.name}</h4>
              <p className="text-xs text-gray-400 mb-1">{r.url}</p>
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <GuideActions
        guideId="technology-hearing"
        guideTitle="Hearing Aids & Cochlear Implants"
        guideHref="/technology/hearing"
        hubName="Assistive Technology Hub"
        accentColor={COLOR}
        relatedProfessionals={[
          { label: "Audiologist", searchQuery: "audiologist hearing aids", description: "Audiologists who evaluate hearing and fit hearing aids" },
          { label: "Cochlear Implant Surgeon", searchQuery: "cochlear implant surgeon", description: "ENT surgeons who perform cochlear implant surgery" },
          { label: "Hearing Aid Specialist", searchQuery: "hearing aid specialist", description: "Specialists who fit and program hearing aids" },
        ]}
      />
    </HubLayout>
  );
}

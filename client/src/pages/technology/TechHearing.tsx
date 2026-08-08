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

export default function TechHearing() {
  return (
    <>
    <SEO title="Hearing Technology — Assistive Technology Hub" description="Hearing aids, cochlear implants, captioning, and hearing assistive technology." url="/technology/hearing" 
        breadcrumbs={[
          { name: "Assistive Technology Hub", url: "https://abilityvillage.com/technology" },
          { name: "Hearing Technology", url: "https://abilityvillage.com/technology/hearing" },
        ]}
      />
<HubLayout hubTitle="Hearing Aids & Cochlear Implants" hubTagline="Types of hearing technology, how to access them, funding options, and resources for the Deaf and hard of hearing community" hubColor={COLOR} hubBg={BG} hubIcon={Ear} navItems={TECH_NAV} rootLabel="Assistive Technology Hub" rootHref="/technology">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Types of Hearing Technology</h2>
        <p className="text-gray-600 mb-5">A range of devices and technologies support people with hearing loss.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Hearing Aids" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Hearing Aids</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Amplify sound for people with mild to severe hearing loss. Types: behind-the-ear (BTE), receiver-in-canal (RIC), in-the-ear (ITE), completely-in-canal (CIC). Require audiologist fitting and regular maintenance.</p>
            </div>
            <div key="Cochlear Implants" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Cochlear Implants</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Surgically implanted devices for people with severe to profound hearing loss who don't benefit from hearing aids. Bypass damaged hair cells and directly stimulate the auditory nerve. Require surgery, activation, and extensive therapy.</p>
            </div>
            <div key="Bone-Anchored Hearing Aids (BAHA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Bone-Anchored Hearing Aids (BAHA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Surgically implanted devices that transmit sound through bone conduction. Used for conductive hearing loss, single-sided deafness, and some mixed hearing losses.</p>
            </div>
            <div key="Assistive Listening Devices (ALDs)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Assistive Listening Devices (ALDs)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Devices that improve hearing in specific situations: FM systems, loop systems, infrared systems. Used in classrooms, theaters, and other public spaces.</p>
            </div>
            <div key="Captioning Technology" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Captioning Technology</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Real-time captioning (CART), automatic speech recognition (ASR), and captioned telephones (CapTel) for people who are deaf or hard of hearing.</p>
            </div>
            <div key="Visual Alert Systems" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Visual Alert Systems</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Flashing light or vibrating alerts for doorbells, fire alarms, phone calls, and baby monitors. Essential for safety and independence.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Accessing Hearing Technology</h2>
        <p className="text-gray-600 mb-5">How to get hearing aids, cochlear implants, and other devices.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Audiologist Evaluation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Audiologist Evaluation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">A comprehensive audiological evaluation is the first step. An audiologist will test your hearing and recommend appropriate technology.</p>
            </div>
            <div key="Medicaid Coverage" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicaid Coverage</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Medicaid covers hearing aids for children in most states. Adult coverage varies significantly by state. Cochlear implants are typically covered.</p>
            </div>
            <div key="Medicare Coverage" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicare Coverage</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Medicare Part B covers cochlear implants and bone-anchored hearing aids. Medicare does not cover conventional hearing aids.</p>
            </div>
            <div key="Private Insurance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Private Insurance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Coverage varies widely. Many states require insurance coverage for children's hearing aids. Check your policy and appeal denials.</p>
            </div>
            <div key="Vocational Rehabilitation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Vocational Rehabilitation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">VR can fund hearing technology for people whose hearing loss affects their ability to work.</p>
            </div>
            <div key="Nonprofit Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Nonprofit Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Starkey Hearing Foundation, Hearing Loss Association of America, and many state programs provide free or low-cost hearing aids.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Deaf and Hard of Hearing Community Resources</h2>
        <p className="text-gray-600 mb-5">Organizations and resources for the Deaf and hard of hearing community.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Hearing Loss Association of America (HLAA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Hearing Loss Association of America (HLAA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">hearingloss.org — Support groups, advocacy, and resources for people with hearing loss.</p>
            </div>
            <div key="National Association of the Deaf (NAD)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">National Association of the Deaf (NAD)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">nad.org — Advocacy organization for the Deaf community. Legal resources, policy advocacy, and community.</p>
            </div>
            <div key="Alexander Graham Bell Association for the Deaf and Hard of Hearing" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Alexander Graham Bell Association for the Deaf and Hard of Hearing</h4>
              <p className="text-xs text-gray-500 leading-relaxed">agbell.org — Resources for children with hearing loss and their families.</p>
            </div>
            <div key="Cochlear Implant International Community of Action (CIICA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Cochlear Implant International Community of Action (CIICA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">ciica.net — Global advocacy for cochlear implant access.</p>
            </div>
            <div key="American Society for Deaf Children (ASDC)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">American Society for Deaf Children (ASDC)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">deafchildren.org — Support and resources for families of deaf and hard of hearing children.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

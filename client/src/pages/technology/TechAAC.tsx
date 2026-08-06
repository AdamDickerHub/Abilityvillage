import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import { Home, MessageSquare, Ear, Eye, Accessibility, Home as HomeIcon, Smartphone, DollarSign, GraduationCap, CheckCircle, ExternalLink } from "lucide-react";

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

export default function TechAAC() {
  return (
    <HubLayout hubTitle="AAC Devices & Communication Technology" hubTagline="Augmentative and Alternative Communication — from low-tech picture boards to high-tech speech generating devices" hubColor={COLOR} hubBg={BG} hubIcon={MessageSquare} navItems={TECH_NAV} rootLabel="Assistive Technology Hub" rootHref="/technology">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Augmentative and Alternative Communication (AAC) refers to all the ways people communicate besides spoken words. AAC includes everything from picture boards and sign language to high-tech speech generating devices (SGDs). AAC is for anyone who has difficulty communicating verbally — autism, cerebral palsy, ALS, stroke, Down syndrome, and many other conditions.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Types of AAC</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { type: "No-Tech AAC", desc: "Communication that requires no equipment: sign language, gestures, facial expressions, body language, and eye gaze. Always available and never runs out of battery.", examples: ["Sign language (ASL, BSL, Makaton)", "Natural gestures and pointing", "Facial expressions", "Eye gaze"] },
            { type: "Low-Tech AAC", desc: "Simple, inexpensive tools that don't require power: picture boards, communication books, PECS (Picture Exchange Communication System), and alphabet boards.", examples: ["PECS (Picture Exchange Communication System)", "Communication boards", "Core word boards", "Alphabet/letter boards"] },
            { type: "Mid-Tech AAC", desc: "Simple electronic devices with recorded messages: single-message buttons (BIGmack), step-by-step communicators, and simple voice output devices.", examples: ["BIGmack single-message buttons", "Step-by-step communicators", "GoTalk devices", "Simple voice output devices"] },
            { type: "High-Tech AAC (SGDs)", desc: "Sophisticated speech generating devices with dynamic display screens, text-to-speech, and customizable vocabulary. The most powerful AAC option.", examples: ["Tobii Dynavox (eye gaze)", "PRC-Saltillo (TouchChat, LAMP)", "Lingraphica (aphasia)", "iPad with Proloquo2Go or TouchChat"] },
          ].map(t => (
            <div key={t.type} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-bold text-gray-900 mb-1">{t.type}</h4>
              <p className="text-sm text-gray-600 mb-2">{t.desc}</p>
              <ul className="space-y-0.5">{t.examples.map(e => <li key={e} className="text-xs text-gray-500 flex items-center gap-1"><CheckCircle className="h-3 w-3 shrink-0" style={{ color: COLOR }} />{e}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Top AAC Apps for iPad/Tablet</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { name: "Proloquo2Go", platform: "iOS", price: "$249.99", desc: "The most widely used AAC app. Symbol-based, highly customizable, excellent for autism. By AssistiveWare." },
            { name: "TouchChat HD", platform: "iOS/Android", price: "$149.99", desc: "Flexible AAC app with multiple vocabulary systems including LAMP Words for Life." },
            { name: "LAMP Words for Life", platform: "iOS/Android", price: "$299.99", desc: "Based on Language Acquisition through Motor Planning. Consistent motor patterns for each word." },
            { name: "Snap Core First", platform: "iOS/Android/Windows", price: "$299.99/yr", desc: "By Tobii Dynavox. Symbol-based with word prediction and customizable vocabulary." },
            { name: "Cough Drop", platform: "iOS/Android/Web", price: "Free/Premium", desc: "Free AAC app with symbol-based boards. Community-shared boards available." },
            { name: "LetMeTalk", platform: "Android", price: "Free", desc: "Free, open-source AAC app for Android. Uses ARASAAC symbols." },
          ].map(a => (
            <div key={a.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h4 className="font-bold text-gray-900">{a.name}</h4>
                <div className="flex gap-1 shrink-0">
                  <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: BG, color: COLOR }}>{a.platform}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{a.price}</span>
                </div>
              </div>
              <p className="text-sm text-gray-600">{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>How to Get an AAC Device</h2>
        <div className="space-y-3">
          {[
            { step: "1", title: "Get an AAC evaluation", desc: "A speech-language pathologist (SLP) with AAC expertise conducts an evaluation to determine the most appropriate AAC system. This is typically covered by insurance or school funding." },
            { step: "2", title: "Get a prescription/recommendation", desc: "For insurance coverage, you need a prescription from a physician and a recommendation from an SLP. The SLP writes a letter of medical necessity." },
            { step: "3", title: "Submit to insurance", desc: "Medicaid covers SGDs in all states. Medicare covers SGDs for adults with severe speech impairments. Private insurance coverage varies." },
            { step: "4", title: "Try before you buy", desc: "Many AAC manufacturers offer trial periods. Try the device in real-world settings before committing. Your SLP can help arrange trials." },
          ].map(s => (
            <div key={s.step} className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-full text-white font-bold text-sm shrink-0" style={{ backgroundColor: COLOR }}>{s.step}</div>
              <div><h4 className="font-semibold text-gray-900 mb-1">{s.title}</h4><p className="text-sm text-gray-600">{s.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <GuideActions
        guideId="technology-aac"
        guideTitle="AAC Devices & Communication Technology"
        guideHref="/technology/aac"
        hubName="Assistive Technology Hub"
        accentColor={COLOR}
        relatedProfessionals={[
          { label: "AAC Specialist (SLP)", searchQuery: "AAC specialist speech language pathologist", description: "SLPs specializing in augmentative and alternative communication" },
          { label: "Assistive Technology Specialist", searchQuery: "assistive technology specialist AAC", description: "AT specialists who evaluate and recommend AAC devices" },
          { label: "BCBA (AAC)", searchQuery: "BCBA AAC autism communication", description: "BCBAs who implement AAC in ABA therapy programs" },
        ]}
      />
    </HubLayout>
  );
}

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

export default function TechApps() {
  return (
    <>
    <SEO title="Disability Apps — Assistive Technology Resource Hub" description="Best apps for people with disabilities — communication, organization, accessibility, and daily living." url="/technology/apps" 
        breadcrumbs={[
          { name: "Assistive Technology Resource Hub", url: "https://abilityvillage.com/technology" },
          { name: "Disability Apps", url: "https://abilityvillage.com/technology/apps" },
        ]}
      />
<HubLayout hubTitle="Apps & Software for Disabilities" hubTagline="The best apps for communication, learning, organization, accessibility, and daily living" hubColor={COLOR} hubBg={BG} hubIcon={Smartphone} navItems={TECH_NAV} rootLabel="Assistive Technology Resource Hub" rootHref="/technology">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Communication Apps</h2>
        <p className="text-gray-600 mb-5">Apps that support communication for people with disabilities.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Proloquo2Go" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Proloquo2Go</h4>
              <p className="text-xs text-gray-500 leading-relaxed">AAC app for iOS. Robust vocabulary, customizable, widely used. $249.99. assistiveware.com</p>
            </div>
            <div key="TouchChat HD with WordPower" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">TouchChat HD with WordPower</h4>
              <p className="text-xs text-gray-500 leading-relaxed">AAC app for iOS and Android. Multiple vocabulary systems. $299.99. touchchatapp.com</p>
            </div>
            <div key="Snap Core First" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Snap Core First</h4>
              <p className="text-xs text-gray-500 leading-relaxed">AAC app for Windows, iOS, and Android. Symbol-based communication. tobiiDynavox.com</p>
            </div>
            <div key="LAMP Words for Life" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">LAMP Words for Life</h4>
              <p className="text-xs text-gray-500 leading-relaxed">AAC app based on the Language Acquisition through Motor Planning approach. $299.99. aacandautism.com</p>
            </div>
            <div key="LetMeTalk" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">LetMeTalk</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free AAC app for Android. ARASAAC symbols. Good starting point.</p>
            </div>
            <div key="Cboard" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Cboard</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free, open-source AAC app. Web-based and mobile. cboard.io</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Learning & Organization Apps</h2>
        <p className="text-gray-600 mb-5">Apps for learning, focus, and daily organization.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Notability / GoodNotes" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Notability / GoodNotes</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Note-taking apps with audio recording, handwriting, and organization. Popular for students with learning disabilities.</p>
            </div>
            <div key="Otter.ai" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Otter.ai</h4>
              <p className="text-xs text-gray-500 leading-relaxed">AI-powered transcription app. Transcribes lectures and meetings in real time. Free and paid plans.</p>
            </div>
            <div key="Speechify" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Speechify</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Text-to-speech app that reads any text aloud. Supports PDFs, web pages, and documents. Popular for dyslexia and visual impairments.</p>
            </div>
            <div key="Focusmate" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Focusmate</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Virtual coworking app. Pairs you with an accountability partner for focused work sessions. Helpful for ADHD.</p>
            </div>
            <div key="Tiimo" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Tiimo</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Visual daily planner designed for neurodivergent people. Color-coded schedules, timers, and reminders.</p>
            </div>
            <div key="Brili Routines" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Brili Routines</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Visual routine app for children and adults with autism, ADHD, and other conditions. Customizable routines with timers.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Accessibility & Daily Living Apps</h2>
        <p className="text-gray-600 mb-5">Apps that support independence and daily living.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Be My Eyes" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Be My Eyes</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free app connecting blind and low-vision people with sighted volunteers via live video. Available 24/7. bemyeyes.com</p>
            </div>
            <div key="Seeing AI (Microsoft)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Seeing AI (Microsoft)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free iOS app that narrates the world for blind and low-vision people. Reads text, identifies people, describes scenes.</p>
            </div>
            <div key="Google Lookout" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Google Lookout</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Free Android app similar to Seeing AI. Identifies objects, reads text, and describes scenes.</p>
            </div>
            <div key="Aira" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Aira</h4>
              <p className="text-xs text-gray-500 leading-relaxed">On-demand visual interpreting service via smartphone camera. Subscription-based. aira.io</p>
            </div>
            <div key="Dragon NaturallySpeaking / Dragon Anywhere" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Dragon NaturallySpeaking / Dragon Anywhere</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Industry-leading speech recognition software. Dictate text, control your computer by voice. nuance.com</p>
            </div>
            <div key="Voice Control (iOS) / Voice Access (Android)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Voice Control (iOS) / Voice Access (Android)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Built-in accessibility features for controlling your device entirely by voice. Free.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}

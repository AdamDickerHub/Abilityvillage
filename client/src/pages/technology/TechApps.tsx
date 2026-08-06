import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import { Home, MessageSquare, Ear, Eye, Accessibility, Home as HomeIcon, Smartphone, DollarSign, GraduationCap } from "lucide-react";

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

export default function TechApps() {
  return (
    <HubLayout hubTitle="Apps & Software for Disabilities" hubTagline="The best accessibility apps for communication, reading, organization, mental health, and daily living" hubColor={COLOR} hubBg={BG} hubIcon={Smartphone} navItems={TECH_NAV} rootLabel="Assistive Technology Hub" rootHref="/technology">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Smartphones and tablets have become powerful assistive technology platforms. Thousands of apps are available to support people with disabilities — from AAC and reading support to medication reminders and mental health tools. This guide covers the best apps by category.</p>
      </div>

      {[
        {
          cat: "Communication & AAC", apps: [
            { name: "Proloquo2Go", platform: "iOS", price: "$249.99", desc: "Symbol-based AAC app for people who cannot speak or have limited speech." },
            { name: "TouchChat HD", platform: "iOS/Android", price: "$149.99", desc: "Flexible AAC app with multiple vocabulary systems." },
            { name: "Cough Drop", platform: "iOS/Android/Web", price: "Free/Premium", desc: "Free AAC app with community-shared boards." },
            { name: "Verbally", platform: "iOS", price: "Free/Premium", desc: "Text-to-speech AAC app for people who can type." },
          ]
        },
        {
          cat: "Reading & Learning", apps: [
            { name: "Voice Dream Reader", platform: "iOS/Android", price: "$19.99", desc: "Text-to-speech app that reads any document, ebook, or web page aloud. Excellent for dyslexia." },
            { name: "Speechify", platform: "iOS/Android", price: "Free/Premium", desc: "Text-to-speech app with natural-sounding voices. Reads any text at adjustable speeds." },
            { name: "Learning Ally", platform: "iOS/Android", price: "$135/yr", desc: "Audiobook library for students with print disabilities. Human-narrated textbooks." },
            { name: "Bookshare", platform: "Web/iOS/Android", price: "Free (qualifying)", desc: "Free ebook library for people with print disabilities. 1M+ titles." },
          ]
        },
        {
          cat: "Organization & Executive Function", apps: [
            { name: "Tiimo", platform: "iOS/Android", price: "$6.99/mo", desc: "Visual daily planner designed for people with ADHD and autism. Visual schedules and timers." },
            { name: "Focusmate", platform: "Web", price: "Free/Premium", desc: "Virtual body doubling for people with ADHD. Work alongside a partner via video." },
            { name: "Routinery", platform: "iOS/Android", price: "Free/Premium", desc: "Visual routine builder with timers. Great for autism and ADHD." },
            { name: "Goblin.tools", platform: "Web", price: "Free", desc: "AI-powered task breakdown tool. Breaks overwhelming tasks into small steps." },
          ]
        },
        {
          cat: "Mental Health & Wellbeing", apps: [
            { name: "Calm", platform: "iOS/Android", price: "$69.99/yr", desc: "Meditation, sleep stories, and breathing exercises. Helpful for anxiety and PTSD." },
            { name: "Woebot", platform: "iOS/Android", price: "Free", desc: "AI-powered CBT chatbot for depression and anxiety. Evidence-based." },
            { name: "Headspace", platform: "iOS/Android", price: "$69.99/yr", desc: "Guided meditation and mindfulness. Includes content for anxiety and sleep." },
            { name: "Wysa", platform: "iOS/Android", price: "Free/Premium", desc: "AI mental health chatbot with CBT, DBT, and mindfulness tools." },
          ]
        },
        {
          cat: "Daily Living & Independence", apps: [
            { name: "Be My Eyes", platform: "iOS/Android", price: "Free", desc: "Connects blind and low-vision users with sighted volunteers via video call for visual assistance." },
            { name: "Seeing AI", platform: "iOS", price: "Free", desc: "Microsoft app that narrates the world for blind and low-vision users. Reads text, describes scenes." },
            { name: "Medisafe", platform: "iOS/Android", price: "Free/Premium", desc: "Medication reminder app with drug interaction checker." },
            { name: "Aira", platform: "iOS/Android", price: "Free/Premium", desc: "On-demand visual interpreting service for blind and low-vision users." },
          ]
        },
      ].map(cat => (
        <section key={cat.cat} className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>{cat.cat}</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {cat.apps.map(a => (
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
      ))}

      <GuideActions
        guideId="technology-apps"
        guideTitle="Apps & Software for Disabilities"
        guideHref="/technology/apps"
        hubName="Assistive Technology Hub"
        accentColor={COLOR}
        relatedProfessionals={[
          { label: "Assistive Technology Specialist", searchQuery: "assistive technology specialist apps", description: "AT specialists who recommend and train on assistive apps" },
          { label: "Occupational Therapist (AT)", searchQuery: "occupational therapist assistive technology", description: "OTs who incorporate AT apps into therapy" },
        ]}
      />
    </HubLayout>
  );
}

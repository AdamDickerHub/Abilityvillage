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

export default function TechSchools() {
  return (
    <HubLayout hubTitle="Assistive Technology in Schools" hubTagline="How schools must provide AT, IEP AT goals, common school AT tools, and how to advocate for AT" hubColor={COLOR} hubBg={BG} hubIcon={GraduationCap} navItems={TECH_NAV} rootLabel="Assistive Technology Hub" rootHref="/technology">
      <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5 mb-8">
        <p className="text-teal-800 text-sm leading-relaxed"><strong>Schools must provide AT for free.</strong> Under IDEA, if a student needs assistive technology to access their education, the school must provide it at no cost to the family as part of the student's IEP.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>AT Rights in Schools</h2>
        <div className="space-y-3">
          {[
            { right: "AT as an IEP Service", desc: "Assistive technology devices and services must be included in a student's IEP if the IEP team determines they are needed for the student to receive FAPE (Free Appropriate Public Education)." },
            { right: "AT Evaluation", desc: "Parents can request an AT evaluation as part of the IEP process. The school must conduct the evaluation at no cost. If the school refuses, parents can request an Independent Educational Evaluation (IEE)." },
            { right: "AT at Home", desc: "If the IEP team determines a student needs AT at home to receive FAPE, the school must provide it. This is often the case for AAC devices and communication tools." },
            { right: "AT Belongs to the School", desc: "AT provided by the school belongs to the school, not the family. However, the student must have access to it whenever needed for their education." },
            { right: "504 Plan AT", desc: "Students with 504 plans can also receive AT as an accommodation, even if they don't qualify for special education services." },
          ].map(r => (
            <div key={r.right} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{r.right}</h4>
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Common AT Tools in Schools</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { tool: "Text-to-Speech Software", examples: "Read&Write, Kurzweil 3000, NaturalReader", use: "Reading disabilities, dyslexia, visual impairment" },
            { tool: "Speech-to-Text Software", examples: "Dragon NaturallySpeaking, Google Docs voice typing", use: "Writing disabilities, dysgraphia, physical disabilities" },
            { tool: "AAC Devices", examples: "Proloquo2Go, TouchChat, Tobii Dynavox", use: "Autism, cerebral palsy, communication disorders" },
            { tool: "Graphic Organizers", examples: "Inspiration, MindMeister, Popplet", use: "ADHD, learning disabilities, executive function" },
            { tool: "Word Prediction", examples: "Co:Writer, WordQ, Ginger", use: "Dyslexia, dysgraphia, motor impairments" },
            { tool: "Audiobooks", examples: "Learning Ally, Bookshare, Audible", use: "Dyslexia, visual impairment, reading disabilities" },
            { tool: "FM Systems", examples: "Phonak Roger, Oticon EduMic", use: "Hearing loss, auditory processing disorder" },
            { tool: "Adapted Keyboards/Mice", examples: "BigKeys, IntelliKeys, trackball mice", use: "Physical disabilities, motor impairments" },
          ].map(t => (
            <div key={t.tool} className="rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
              <h4 className="font-semibold text-gray-900 text-sm mb-0.5">{t.tool}</h4>
              <p className="text-xs text-gray-500 mb-1">Examples: {t.examples}</p>
              <p className="text-xs text-gray-600">Best for: {t.use}</p>
            </div>
          ))}
        </div>
      </section>

      <GuideActions
        guideId="technology-schools"
        guideTitle="Assistive Technology in Schools"
        guideHref="/technology/schools"
        hubName="Assistive Technology Hub"
        accentColor={COLOR}
        relatedProfessionals={[
          { label: "School AT Specialist", searchQuery: "school assistive technology specialist", description: "AT specialists who work in school settings" },
          { label: "Special Education Advocate", searchQuery: "special education advocate IEP AT", description: "Advocates who help families get AT through the IEP process" },
          { label: "Occupational Therapist (School)", searchQuery: "occupational therapist school AT", description: "School OTs who evaluate and recommend AT" },
        ]}
      />
    </HubLayout>
  );
}


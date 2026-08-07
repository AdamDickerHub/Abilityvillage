/* Special Needs Directory Crisis Support Page */
import PageLayout from "@/components/PageLayout";
import { Phone, MessageCircle, Globe, Heart, AlertTriangle, ExternalLink } from "lucide-react";
import SEO from "@/components/SEO";

const crisisLines = [
  { flag: "🇺🇸", country: "United States", lines: [
    { name: "988 Suicide & Crisis Lifeline", number: "988", type: "Call or Text", available: "24/7" },
    { name: "Crisis Text Line", number: "Text HOME to 741741", type: "Text", available: "24/7" },
    { name: "SAMHSA National Helpline", number: "1-800-662-4357", type: "Call", available: "24/7" },
  ]},
  { flag: "🇨🇦", country: "Canada", lines: [
    { name: "Talk Suicide Canada", number: "1-833-456-4566", type: "Call", available: "24/7" },
    { name: "Crisis Text Line Canada", number: "Text HOME to 686868", type: "Text", available: "24/7" },
    { name: "Kids Help Phone", number: "1-800-668-6868", type: "Call", available: "24/7" },
  ]},
  { flag: "🇬🇧", country: "United Kingdom", lines: [
    { name: "Samaritans", number: "116 123", type: "Call", available: "24/7" },
    { name: "SHOUT Crisis Text Line", number: "Text SHOUT to 85258", type: "Text", available: "24/7" },
    { name: "Mind Infoline", number: "0300 123 3393", type: "Call", available: "Mon–Fri 9am–6pm" },
  ]},
  { flag: "🇪🇺", country: "Europe", lines: [
    { name: "European Emergency Number", number: "112", type: "Call", available: "24/7" },
    { name: "Child Helpline International", number: "116 111", type: "Call", available: "Varies by country" },
    { name: "IASP Crisis Centers", number: "Find local center", type: "Directory", available: "Varies" },
  ]},
];

const disabilityResources = [
  { title: "Autism Crisis Support", desc: "Specialized crisis support for autistic individuals and their families", href: "#" },
  { title: "Disability & Mental Health", desc: "Mental health crisis resources specific to people with disabilities", href: "#" },
  { title: "Caregiver Crisis Support", desc: "Emergency support for caregivers in crisis", href: "#" },
  { title: "Veterans Crisis Line", desc: "1-800-273-8255 (Press 1) — specialized support for veterans", href: "#" },
  { title: "LGBTQ+ Disability Support", desc: "The Trevor Project: 1-866-488-7386", href: "#" },
  { title: "Domestic Violence & Disability", desc: "National DV Hotline: 1-800-799-7233", href: "#" },
];

export default function CrisisPage() {
  return (
    <>
    <SEO title="Crisis Resources — AbilityHub" description="Immediate crisis resources including the 988 Suicide & Crisis Lifeline, disability crisis lines, and emergency support." url="/crisis" />
<PageLayout
      title="Crisis Support"
      subtitle="If you or someone you know is in crisis, help is available right now. Free, confidential support 24/7 across the USA, Canada, UK, and Europe."
      heroImage="https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=1200&q=80"
      heroColor="oklch(0.577 0.245 27.325)"
      badge="24/7 · Free · Confidential"
      breadcrumb={[{ label: "Crisis Support", href: "/crisis" }]}
    >
      {/* Emergency banner */}
      <div className="bg-red-50 border-b-2 border-red-200 py-6">
        <div className="container">
          <div className="flex items-center gap-4 text-red-800">
            <AlertTriangle className="h-8 w-8 flex-shrink-0 text-red-600" />
            <div>
              <p className="font-bold text-lg">If you are in immediate danger, call emergency services immediately:</p>
              <p className="text-sm mt-1">🇺🇸 911 (USA) · 🇨🇦 911 (Canada) · 🇬🇧 999 (UK) · 🇪🇺 112 (Europe)</p>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16">
        <div className="container">
          {/* Crisis lines by country */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Crisis Hotlines by Country
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {crisisLines.map(({ flag, country, lines }) => (
                <div key={country} className="p-6 rounded-2xl border border-gray-100 bg-white shadow-sm">
                  <h3 className="font-bold text-xl mb-4 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                    <span>{flag}</span> {country}
                  </h3>
                  <div className="space-y-4">
                    {lines.map(({ name, number, type, available }) => (
                      <div key={name} className="flex items-start gap-3 p-3 rounded-xl bg-gray-50">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.94 0.04 192)" }}>
                          {type === "Text" ? <MessageCircle className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} /> : <Phone className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />}
                        </div>
                        <div>
                          <div className="font-semibold text-sm text-gray-900">{name}</div>
                          <div className="text-sm font-bold mt-0.5" style={{ color: "oklch(0.48 0.12 192)" }}>{number}</div>
                          <div className="text-xs text-gray-500 mt-0.5">{type} · {available}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Disability-specific resources */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Disability-Specific Crisis Resources
            </h2>
            <p className="text-gray-600 mb-8">Specialized support for the disability community</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {disabilityResources.map(({ title, desc, href }) => (
                <a key={title} href={href} className="group p-5 rounded-2xl border border-gray-100 bg-white hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.94 0.04 192)" }}>
                      <Heart className="h-5 w-5" style={{ color: "oklch(0.577 0.245 27.325)" }} />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-gray-900 group-hover:text-[oklch(0.48_0.12_192)] transition-colors">{title}</div>
                      <div className="text-xs text-gray-500 mt-1 leading-relaxed">{desc}</div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Disclaimer */}
          <div className="p-8 rounded-2xl border-2 border-orange-200 bg-orange-50">
            <h3 className="font-bold text-orange-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Important Disclaimer</h3>
            <p className="text-sm text-orange-800 leading-relaxed">
              Special Needs Directory is an informational resource only. We are not a crisis service and cannot provide direct crisis support. If you or someone you know is in immediate danger, please call your local emergency services (911, 999, or 112) immediately. The crisis lines listed above are operated by independent organizations — please contact them directly for support.
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
    </>
  );
}

/* Ability Village Footer — Deep navy background, full hub sitemap, social icons */
import { Link } from "wouter";
import { useLocation } from "wouter";
import { Accessibility, Mail, Phone, Heart, Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";
import NewsletterSignup from "./NewsletterSignup";
import HubFaqSection from "./HubFaqSection";
import AuthorReviewerCards from "./AuthorReviewerCards";
import GuideFeedback from "./GuideFeedback";

const hubColumns = [
  {
    title: "Find Help",
    links: [
      ["Find Professionals", "/directory"],
      ["Find Organizations", "/directory?type=orgs"],
      ["Conditions A–Z", "/conditions"],
      ["By Region", "/directory?view=regions"],
      ["AI Search Assistant", "/"],
      ["Join the Directory", "/contact?type=join"],
    ],
  },
  {
    title: "Funding & Benefits",
    links: [
      ["Funding & Grants Hub", "/funding"],
      ["Federal Benefits (SSI/SSDI)", "/funding/federal"],
      ["State-by-State Guide", "/funding/states"],
      ["Medicaid Waivers", "/funding/waivers"],
      ["ABLE Accounts & Trusts", "/funding/able-trusts"],
      ["Disability Benefits Guide", "/benefits-guide"],
      ["Caregiver Benefits Guide", "/caregivers/benefits-guide"],
      ["Veterans Benefits Guide", "/veterans/benefits-guide"],
      ["Grants Database", "/funding/grants"],
      ["Canada Funding", "/funding/canada"],
      ["UK & Europe Benefits", "/funding/uk-europe"],
    ],
  },
  {
    title: "Education",
    links: [
      ["Education Hub", "/education"],
      ["Early Intervention", "/education/early-intervention"],
      ["IEP Guide", "/education/iep"],
      ["504 Plan Guide", "/education/504-plan"],
      ["College & Higher Ed", "/education/college"],
      ["Vocational Training", "/education/vocational"],
      ["Homeschooling", "/education/homeschooling"],
      ["International Education", "/education/international"],
    ],
  },
  {
    title: "Community",
    links: [
      ["Parents & Families", "/parents"],
      ["Newly Diagnosed", "/parents/newly-diagnosed"],
      ["Caregivers", "/caregivers"],
      ["Caregiver Burnout", "/caregivers/burnout"],
      ["Self-Advocates", "/self-advocates"],
      ["Know Your Rights", "/self-advocates/rights"],
      ["Advocates & Legal", "/advocates"],
      ["ADA Rights", "/advocates/ada"],
    ],
  },
  {
    title: "Veterans & Housing",
    links: [
      ["Veterans Hub", "/veterans"],
      ["VA Benefits", "/veterans/benefits"],
      ["Veteran Mental Health", "/veterans/mental-health"],
      ["Veteran Housing", "/veterans/housing"],
      ["Housing Hub", "/housing"],
      ["Section 8 & HUD", "/housing/section-8"],
      ["Supported Living", "/housing/supported-living"],
      ["Home Modifications", "/housing/modifications"],
    ],
  },
  {
    title: "Foster Care & Planning",
    links: [
      ["Foster Care Hub", "/foster-care"],
      ["Becoming a Foster Parent", "/foster-care/foster-parents"],
      ["Foster Care Financial", "/foster-care/financial"],
      ["Foster Care Legal", "/foster-care/legal"],
      ["Planning Ahead", "/planning-ahead"],
      ["Dentistry Hub", "/dentistry"],
      ["Assistive Technology", "/technology"],
      ["Crisis Support", "/crisis"],
    ],
  },
  {
    title: "Tools & Resources",
    links: [
      ["Speech Progress Tracker", "/tools/speech-progress-tracker"],
      ["Picture Naming Practice", "/tools/speech-progress-tracker"],
      ["Blog & Articles", "/blog"],
      ["Support Groups", "/support-groups"],
      ["Life Stage Playbooks", "/playbooks"],
      ["Crisis Playbook", "/crisis-playbook"],
      ["About Us", "/about"],
      ["Contact Us", "/contact"],
      ["Fact Sheet / Press", "/about/fact-sheet"],
      ["Editorial Standards", "/about/editorial-standards"],
    ],
  },
];

export default function Footer() {
  const [location] = useLocation();
  return (
    <>
      <HubFaqSection path={location} />
      <AuthorReviewerCards path={location} />
      <GuideFeedback path={location} />
      <footer style={{ backgroundColor: "oklch(0.22 0.06 240)" }} className="text-white">
      {/* Crisis banner */}
      <div style={{ backgroundColor: "oklch(0.577 0.245 27.325)" }} className="py-3">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-2 text-sm">
          <span className="font-semibold">🆘 In crisis? Help is available 24/7</span>
          <div className="flex items-center gap-4">
            <a href="tel:988" className="flex items-center gap-1 font-bold hover:underline"><Phone className="h-4 w-4" />Call or Text 988</a>
            <Link href="/crisis" className="underline hover:no-underline">Crisis Resources →</Link>
          </div>
        </div>
      </div>

      {/* Main footer body */}
      <div className="container py-16">
        {/* Brand row */}
        <div className="flex flex-col lg:flex-row gap-10 mb-12 pb-12" style={{ borderBottom: "1px solid oklch(0.32 0.06 240)" }}>
          <div className="lg:w-72 flex-shrink-0">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                <Accessibility className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-2xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                <span style={{ color: "oklch(0.72 0.08 192)" }}>Ability</span>
                <span style={{ color: "oklch(0.72 0.15 55)" }}>Village</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              The world's most comprehensive disability and special needs support hub. Free, inclusive, and built for families, professionals, and communities worldwide.
            </p>
            <div className="flex items-center gap-1 mb-5">
              <span className="text-xs text-gray-500">Serving:</span>
              <span className="text-sm ml-2">🇺🇸 🇨🇦 🇬🇧 🇪🇺 🌍 100+ countries</span>
            </div>
            {/* Social */}
            <div className="flex items-center gap-3 mb-5">
              {[
                { icon: Facebook, href: "#", label: "Facebook" },
                { icon: Twitter, href: "#", label: "Twitter/X" },
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Youtube, href: "#", label: "YouTube" },
              ].map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                  style={{ backgroundColor: "oklch(0.32 0.06 240)" }}
                >
                  <Icon className="h-4 w-4 text-gray-300" />
                </a>
              ))}
            </div>
            <a href="mailto:info@abilityvillage.com" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
              <Mail className="h-4 w-4" />
              info@abilityvillage.com
            </a>
          </div>

          {/* Hub sitemap columns */}
          <div className="flex-1 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {hubColumns.slice(0, 4).map(col => (
              <div key={col.title}>
                <h4 className="font-bold text-white mb-4 text-xs uppercase tracking-wider" style={{ color: "oklch(0.72 0.15 55)" }}>{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map(([label, href]) => (
                    <li key={label}>
                      <Link href={href} className="text-xs text-gray-400 hover:text-white transition-colors leading-relaxed">{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Second row of columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-8">
          {hubColumns.slice(4).map(col => (
            <div key={col.title}>
              <h4 className="font-bold text-white mb-4 text-xs uppercase tracking-wider" style={{ color: "oklch(0.72 0.15 55)" }}>{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="text-xs text-gray-400 hover:text-white transition-colors leading-relaxed">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      {/* Newsletter signup */}
      <div style={{ backgroundColor: "oklch(0.28 0.06 240)", borderTop: "1px solid oklch(0.32 0.06 240)", borderBottom: "1px solid oklch(0.32 0.06 240)" }} className="py-10">
        <div className="container max-w-2xl mx-auto text-center">
          <NewsletterSignup variant="inline" />
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid oklch(0.32 0.06 240)" }} className="py-6">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <span>© 2026 Ability Village. Made with</span>
            <Heart className="h-3.5 w-3.5 text-red-400 mx-0.5" />
            <span>for the disability community.</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/about#legal" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link href="/about#legal" className="hover:text-gray-300 transition-colors">Terms of Use</Link>
            <Link href="/about#legal" className="hover:text-gray-300 transition-colors">Accessibility</Link>
            <Link href="/sitemap.xml" className="hover:text-gray-300 transition-colors">Sitemap</Link>
          </div>
        </div>
        <div className="container mt-3">
          <p className="text-xs text-gray-600 text-center">
            <strong>Disclaimer:</strong> Ability Village is an informational directory and resource hub. We do not provide medical, legal, or financial advice. Always consult qualified professionals for medical, therapeutic, or legal decisions. In an emergency, call 911 (USA/Canada) or 999 (UK) or your local emergency number.
          </p>
        </div>
      </div>
      </footer>
    </>
  );
}

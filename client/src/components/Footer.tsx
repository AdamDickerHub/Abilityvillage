/* Special Needs Directory Footer — Deep navy background, organized links, social icons */
import { Link } from "wouter";
import { Accessibility, Mail, Phone, Heart, Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";

export default function Footer() {
  return (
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

      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                <Accessibility className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-2xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                <span style={{ color: "oklch(0.72 0.08 192)" }}>Ability</span>
                <span style={{ color: "oklch(0.72 0.15 55)" }}>Hub</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4 max-w-xs">
              The world's most comprehensive disability and special needs support hub. Free, inclusive, and built for families, professionals, and communities across four countries.
            </p>
            <div className="flex items-center gap-1 mb-4">
              <span className="text-xs text-gray-500">Serving:</span>
              <span className="text-sm ml-2">🇺🇸 USA · 🇨🇦 Canada · 🇬🇧 UK · 🇪🇺 Europe</span>
            </div>
            {/* Social */}
            <div className="flex items-center gap-3">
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
          </div>

          {/* Directory */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wide">Directory</h4>
            <ul className="space-y-2">
              {[
                ["Find Professionals", "/directory"],
                ["Find Organizations", "/directory?type=orgs"],
                ["Conditions A–Z", "/conditions"],
                ["By Region", "/directory?view=regions"],
                ["Join the Directory", "/contact?type=join"],
              ].map(([label, href]) => (
                <li key={label}><Link href={href} className="text-sm text-gray-400 hover:text-white transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wide">Community</h4>
            <ul className="space-y-2">
              {[
                ["Parents & Families", "/parents"],
                ["Caregivers", "/caregivers"],
                ["Volunteers", "/volunteers"],
                ["Veterans", "/veterans"],
                ["Self-Advocates", "/self-advocates"],
                ["Foster Care", "/foster-care"],
                ["Advocates", "/advocates"],
              ].map(([label, href]) => (
                <li key={label}><Link href={href} className="text-sm text-gray-400 hover:text-white transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wide">Resources</h4>
            <ul className="space-y-2">
              {[
                ["Dentistry", "/dentistry"],
                ["Technology", "/technology"],
                ["Crisis Support", "/crisis"],
                ["Guides & Resources", "/resources"],
                ["About Special Needs Directory", "/about"],
                ["Contact Us", "/contact"],
              ].map(([label, href]) => (
                <li key={label}><Link href={href} className="text-sm text-gray-400 hover:text-white transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid oklch(0.32 0.06 240)" }} className="py-6">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <span>© 2025 Special Needs Directory. Made with</span>
            <Heart className="h-3.5 w-3.5 text-red-400 mx-0.5" />
            <span>for the disability community.</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/about#legal" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link href="/about#legal" className="hover:text-gray-300 transition-colors">Terms of Use</Link>
            <Link href="/about#legal" className="hover:text-gray-300 transition-colors">Accessibility</Link>
            <Link href="/contact" className="hover:text-gray-300 transition-colors">Disclaimer</Link>
          </div>
        </div>
        <div className="container mt-3">
          <p className="text-xs text-gray-600 text-center">
            <strong>Disclaimer:</strong> Special Needs Directory is an informational directory and resource hub. We do not provide medical, legal, or financial advice. Always consult qualified professionals for medical, therapeutic, or legal decisions. In an emergency, call 911 (USA/Canada) or 999 (UK) or your local emergency number.
          </p>
        </div>
      </div>
    </footer>
  );
}

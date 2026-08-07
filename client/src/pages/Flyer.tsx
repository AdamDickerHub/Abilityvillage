import { useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import {
  Download, Printer, Share2, Link2, Check, Mail, FileText,
  QrCode, Globe, Users, BookOpen, Heart, Star, ArrowRight
} from "lucide-react";

const FLYER_PDF = "/manus-storage/abilityhub-flyer-letter_beba6fa3.pdf";
const LOI_PDF = "/manus-storage/letter-of-intent-template_4dcd60f1.pdf";
const SITE_URL = "https://abilityvillage.com";

const stats = [
  { value: "28,971+", label: "Professionals", icon: Users, color: "oklch(0.48 0.12 192)" },
  { value: "10,533+", label: "Organizations", icon: Globe, color: "oklch(0.55 0.15 140)" },
  { value: "120+", label: "Conditions", icon: BookOpen, color: "oklch(0.55 0.15 260)" },
  { value: "100+", label: "Countries", icon: Star, color: "oklch(0.72 0.15 55)" },
];

const downloads = [
  {
    title: "Ability Village Promotional Flyer",
    desc: "Share Ability Village with your community, school, clinic, or support group. Print-ready Letter size PDF.",
    href: FLYER_PDF,
    filename: "Ability Village-Flyer.pdf",
    icon: FileText,
    color: "oklch(0.48 0.12 192)",
    badge: "Letter / US",
  },
  {
    title: "Letter of Intent Template",
    desc: "A 9-section printable template for parents to document their child's care needs for future caregivers.",
    href: LOI_PDF,
    filename: "Letter-of-Intent-Template.pdf",
    icon: Heart,
    color: "oklch(0.65 0.15 10)",
    badge: "9 Sections",
  },
];

export default function FlyerPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(SITE_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Ability Village — Your Trusted Source for Disability & Special Needs Support",
          text: "Free resource hub for disability and special needs — 28,971+ professionals, 120+ conditions, 100+ countries.",
          url: SITE_URL,
        });
        return;
      } catch { /* fallback */ }
    }
    handleCopyLink();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Share Ability Village — Flyers & Printable Resources"
        description="Download free printable flyers and templates to share Ability Village with your community. Includes a promotional flyer and Letter of Intent template."
        url="/flyer"
      />
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* Hero */}
        <section className="py-16" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
          <div className="container max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-6" style={{ backgroundColor: "oklch(0.88 0.06 192)", color: "oklch(0.35 0.12 192)" }}>
              <Share2 className="h-4 w-4" />
              Share Ability Village
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Spread the Word
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Help families, caregivers, and veterans find the support they need. Download our free printable materials and share them with your community.
            </p>
            {/* Stats row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {stats.map(({ value, label, icon: Icon, color }) => (
                <div key={label} className="bg-white rounded-2xl p-4 shadow-sm">
                  <div className="w-10 h-10 rounded-xl mx-auto mb-2 flex items-center justify-center" style={{ backgroundColor: `${color}20` }}>
                    <Icon className="h-5 w-5" style={{ color }} />
                  </div>
                  <div className="text-2xl font-bold" style={{ color, fontFamily: "'Playfair Display', serif" }}>{value}</div>
                  <div className="text-xs text-gray-500">{label}</div>
                </div>
              ))}
            </div>
            {/* Share buttons */}
            <div className="flex flex-wrap gap-3 justify-center">
              <button
                onClick={handleShare}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:-translate-y-0.5 shadow-md"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                <Share2 className="h-4 w-4" />
                Share Ability Village
              </button>
              <button
                onClick={handleCopyLink}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all hover:-translate-y-0.5"
                style={{ color: "oklch(0.48 0.12 192)", borderColor: "oklch(0.88 0.04 192)", backgroundColor: "white" }}
              >
                {copied ? <Check className="h-4 w-4 text-green-500" /> : <Link2 className="h-4 w-4" />}
                {copied ? "Copied!" : "Copy Link"}
              </button>
              <a
                href={`mailto:?subject=Ability Village — Free Disability Resource Hub&body=I wanted to share Ability Village with you — it's a free global resource for disability and special needs support. 28,971+ professionals, 120+ conditions, 100+ countries. Visit: ${SITE_URL}`}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all hover:-translate-y-0.5"
                style={{ color: "oklch(0.55 0.15 140)", borderColor: "oklch(0.88 0.06 140)", backgroundColor: "white" }}
              >
                <Mail className="h-4 w-4" />
                Email a Friend
              </a>
            </div>
          </div>
        </section>

        {/* Downloads */}
        <section className="py-16">
          <div className="container max-w-4xl">
            <h2 className="text-3xl font-bold mb-2 text-center" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Free Printable Downloads
            </h2>
            <p className="text-gray-500 text-center mb-10">Print and share these resources at schools, clinics, support groups, and community centers.</p>
            <div className="grid md:grid-cols-2 gap-6">
              {downloads.map(({ title, desc, href, filename, icon: Icon, color, badge }) => (
                <div key={title} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all group">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${color}20` }}>
                      <Icon className="h-6 w-6" style={{ color }} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-gray-900">{title}</h3>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: `${color}20`, color }}>{badge}</span>
                      </div>
                      <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={href}
                      download={filename}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
                      style={{ backgroundColor: color }}
                    >
                      <Download className="h-4 w-4" />
                      Download PDF
                    </a>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all hover:-translate-y-0.5"
                      style={{ color, borderColor: `${color}60`, backgroundColor: "white" }}
                    >
                      <Printer className="h-4 w-4" />
                      Print
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* QR Code section */}
        <section className="py-16" style={{ backgroundColor: "oklch(0.97 0.02 80)" }}>
          <div className="container max-w-4xl">
            <div className="bg-white rounded-2xl border border-gray-200 p-8 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0 flex flex-col items-center">
                <div className="w-40 h-40 bg-gray-100 rounded-2xl flex items-center justify-center border-2 border-dashed border-gray-300">
                  <div className="text-center">
                    <QrCode className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-xs text-gray-400">QR Code</p>
                    <p className="text-xs text-gray-400">abilityvillage.com</p>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-2 text-center">Scan to visit on mobile</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                  Share on the Go
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Print this QR code on flyers, business cards, or posters to make it easy for anyone to find Ability Village instantly. Just scan with any smartphone camera.
                </p>
                <p className="text-sm font-semibold" style={{ color: "oklch(0.48 0.12 192)" }}>
                  abilityvillage.com
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How to use */}
        <section className="py-16">
          <div className="container max-w-4xl">
            <h2 className="text-3xl font-bold mb-2 text-center" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Ways to Share
            </h2>
            <p className="text-gray-500 text-center mb-10">Every share helps a family find the support they need.</p>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Schools & IEP Meetings", desc: "Share with special education coordinators, school counselors, and parent groups.", icon: "🏫" },
                { title: "Medical Offices", desc: "Leave flyers at pediatricians, therapists, hospitals, and specialty clinics.", icon: "🏥" },
                { title: "Support Groups", desc: "Share at parent support groups, caregiver meetings, and community events.", icon: "🤝" },
                { title: "Social Media", desc: "Post on Facebook groups, Instagram, LinkedIn, and disability community pages.", icon: "📱" },
                { title: "Veterans Centers", desc: "Share at VA facilities, veteran service organizations, and military family centers.", icon: "🎖️" },
                { title: "Libraries & Community Centers", desc: "Leave printed copies at public libraries, community centers, and churches.", icon: "📚" },
              ].map(({ title, desc, icon }) => (
                <div key={title} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <div className="text-3xl mb-3">{icon}</div>
                  <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Together We Can Help More Families
            </h2>
            <p className="text-gray-300 mb-6">Every share makes a difference. Help us reach families who need support.</p>
            <Link href="/directory" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
              Explore the Directory <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

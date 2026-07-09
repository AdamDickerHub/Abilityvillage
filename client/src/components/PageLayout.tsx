/* Shared page layout with header, hero banner, and footer */
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";
import { ReactNode } from "react";

interface PageLayoutProps {
  title: string;
  subtitle?: string;
  heroImage?: string;
  heroColor?: string;
  breadcrumb?: { label: string; href: string }[];
  badge?: string;
  children: ReactNode;
}

export default function PageLayout({
  title,
  subtitle,
  heroImage,
  heroColor = "oklch(0.48 0.12 192)",
  breadcrumb,
  badge,
  children,
}: PageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* Hero banner */}
        <section className="relative py-20 overflow-hidden">
          {heroImage && (
            <div className="absolute inset-0">
              <img src={heroImage} alt={title} className="w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: `linear-gradient(105deg, ${heroColor}ee 0%, ${heroColor}99 60%, ${heroColor}55 100%)` }} />
            </div>
          )}
          {!heroImage && (
            <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${heroColor} 0%, ${heroColor}cc 100%)` }} />
          )}
          <div className="relative container">
            {breadcrumb && (
              <nav className="flex items-center gap-2 text-sm text-white/70 mb-4">
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
                {breadcrumb.map(({ label, href }) => (
                  <span key={label} className="flex items-center gap-2">
                    <ChevronRight className="h-3.5 w-3.5" />
                    <Link href={href} className="hover:text-white transition-colors">{label}</Link>
                  </span>
                ))}
              </nav>
            )}
            {badge && (
              <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full text-white mb-4" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>{badge}</span>
            )}
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h1>
            {subtitle && <p className="text-lg text-white/85 max-w-2xl leading-relaxed">{subtitle}</p>}
          </div>
        </section>
        {children}
      </main>
      <Footer />
    </div>
  );
}

/* Spanish Hub — Hub de Recursos en Español
 * Landing page for Spanish-speaking families with disability resources.
 * Covers top 20 conditions, funding benefits, school rights, and crisis support in Spanish.
 */
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { ExternalLink, ChevronRight, Phone, DollarSign, GraduationCap, Heart, Users, Scale } from "lucide-react";

const TOP_CONDITIONS_ES = [
  { slug: "autism-spectrum-disorder", name: "Trastorno del Espectro Autista (TEA)", desc: "Guías de diagnóstico, terapias, derechos escolares y recursos financieros para familias." },
  { slug: "adhd", name: "TDAH (Trastorno por Déficit de Atención)", desc: "Recursos para niños y adultos con TDAH: terapias, medicamentos, y derechos en la escuela." },
  { slug: "down-syndrome", name: "Síndrome de Down", desc: "Intervención temprana, programas educativos, y recursos de vida independiente." },
  { slug: "cerebral-palsy", name: "Parálisis Cerebral", desc: "Terapias físicas, tecnología de asistencia, y programas de apoyo para familias." },
  { slug: "intellectual-disability", name: "Discapacidad Intelectual", desc: "Programas educativos, empleo con apoyo, y servicios de vida independiente." },
  { slug: "dyslexia", name: "Dislexia", desc: "Intervenciones de lectura, acomodaciones escolares, y recursos para padres." },
  { slug: "epilepsy", name: "Epilepsia", desc: "Manejo de convulsiones, medicamentos, y derechos escolares para niños con epilepsia." },
  { slug: "anxiety-disorder", name: "Trastorno de Ansiedad", desc: "Terapia cognitivo-conductual, recursos de salud mental, y apoyo para familias." },
  { slug: "depression", name: "Depresión", desc: "Recursos de salud mental, líneas de crisis, y apoyo para cuidadores." },
  { slug: "traumatic-brain-injury", name: "Lesión Cerebral Traumática (TBI)", desc: "Rehabilitación, beneficios de veteranos, y recursos de apoyo familiar." },
  { slug: "hearing-loss", name: "Pérdida Auditiva", desc: "Audífonos, implantes cocleares, lenguaje de señas, y recursos educativos." },
  { slug: "visual-impairment", name: "Discapacidad Visual", desc: "Tecnología de asistencia, Braille, orientación y movilidad, y recursos educativos." },
  { slug: "muscular-dystrophy", name: "Distrofia Muscular", desc: "Terapias físicas, tecnología de asistencia, y programas de apoyo familiar." },
  { slug: "spina-bifida", name: "Espina Bífida", desc: "Cuidado médico, movilidad, y recursos educativos para niños con espina bífida." },
  { slug: "fragile-x-syndrome", name: "Síndrome del X Frágil", desc: "Terapias del habla, OT, y recursos para familias afectadas por el síndrome X frágil." },
  { slug: "bipolar-disorder", name: "Trastorno Bipolar", desc: "Manejo de medicamentos, terapia, y recursos de apoyo para familias." },
  { slug: "multiple-sclerosis", name: "Esclerosis Múltiple (EM)", desc: "Tratamientos, movilidad, y recursos de apoyo para personas con EM." },
  { slug: "rett-syndrome", name: "Síndrome de Rett", desc: "Cuidado especializado, terapias, y recursos para familias de niñas con síndrome de Rett." },
  { slug: "selective-mutism", name: "Mutismo Selectivo", desc: "Terapia del habla, intervención escolar, y recursos para padres." },
  { slug: "sensory-processing-disorder", name: "Trastorno del Procesamiento Sensorial", desc: "Terapia de integración sensorial, acomodaciones escolares, y recursos para familias." },
];

const FUNDING_ES = [
  { title: "SSI — Seguridad de Ingreso Suplementario", desc: "Hasta $943/mes para personas con discapacidades y bajos ingresos.", url: "https://ssa.gov/ssi", region: "🇺🇸 EE.UU." },
  { title: "Medicaid / CHIP", desc: "Seguro médico gratuito o de bajo costo para niños y adultos con discapacidades.", url: "https://healthcare.gov/medicaid-chip", region: "🇺🇸 EE.UU." },
  { title: "Cuenta ABLE", desc: "Cuenta de ahorro libre de impuestos para personas con discapacidades. No afecta el SSI.", url: "https://ablenrc.org", region: "🇺🇸 EE.UU." },
  { title: "Exención de Medicaid (HCBS Waiver)", desc: "Financia terapia ABA, cuidado de relevo, tecnología de asistencia, y más.", url: "https://medicaid.gov/medicaid/home-community-based-services", region: "🇺🇸 EE.UU." },
  { title: "Crédito Fiscal por Discapacidad (DTC)", desc: "Crédito fiscal de hasta $8,870/año para canadienses con discapacidades significativas.", url: "https://canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html", region: "🇨🇦 Canadá" },
  { title: "Plan de Ahorro para Discapacidad (RDSP)", desc: "Plan de ahorro a largo plazo con subvenciones del gobierno de hasta $90,000.", url: "https://canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp.html", region: "🇨🇦 Canadá" },
];

const RIGHTS_ES = [
  { title: "IDEA — Educación Pública Gratuita y Apropiada", desc: "Todo niño con discapacidad tiene derecho a una educación pública gratuita y apropiada (FAPE), incluyendo un Plan de Educación Individualizado (IEP)." },
  { title: "Plan IEP — Sus Derechos como Padre", desc: "Usted es un miembro igual del equipo IEP. Tiene derecho a traer un defensor, rechazar firmar el IEP, y solicitar evaluaciones independientes." },
  { title: "ADA — Ley de Estadounidenses con Discapacidades", desc: "Protege a personas con discapacidades contra la discriminación en el empleo, lugares públicos, y transporte." },
  { title: "Sección 504", desc: "Si su hijo no califica para un IEP, puede calificar para un Plan 504 que proporciona acomodaciones en la escuela." },
];

const CRISIS_ES = [
  { name: "Línea de Crisis 988", desc: "Llame o envíe un mensaje de texto al 988 para apoyo de salud mental y prevención del suicidio. Disponible en español.", phone: "988", url: "https://988lifeline.org/help-yourself/en-espanol/" },
  { name: "Crisis Text Line (en español)", desc: "Envíe HOLA al 741741 para apoyo de crisis por mensaje de texto.", phone: "Text HOLA to 741741", url: "https://www.crisistextline.org" },
  { name: "NAMI en Español", desc: "Línea de ayuda de la Alianza Nacional sobre Enfermedades Mentales: 1-800-950-6264", phone: "1-800-950-6264", url: "https://nami.org/Support-Education/Publicaciones-en-Espanol" },
];

export default function SpanishHubPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <SEO
        title="Recursos en Español para Discapacidades y Necesidades Especiales | Ability Village"
        description="Recursos completos en español para familias con discapacidades: condiciones, beneficios financieros, derechos escolares, y apoyo en crisis. Cobertura de EE.UU., Canadá, y más."
        url="https://abilityvillage.com/es"
      />
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* Hero */}
        <section className="py-16" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🇪🇸</span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full text-white" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>En Español</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Hub de Recursos en Español
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mb-6">
              Recursos completos para familias con discapacidades y necesidades especiales. Cubrimos las 20 condiciones más comunes, beneficios financieros, derechos escolares, y apoyo en crisis — todo en español.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#condiciones" className="px-5 py-2.5 rounded-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
                Ver Condiciones →
              </a>
              <a href="#beneficios" className="px-5 py-2.5 rounded-xl font-semibold text-sm border border-white/30 text-white hover:bg-white/10 transition-colors">
                Beneficios Financieros
              </a>
              <a href="#derechos" className="px-5 py-2.5 rounded-xl font-semibold text-sm border border-white/30 text-white hover:bg-white/10 transition-colors">
                Derechos Escolares
              </a>
            </div>
          </div>
        </section>

        {/* Quick navigation */}
        <div style={{ backgroundColor: "oklch(0.48 0.12 192)" }} className="py-4">
          <div className="container">
            <div className="flex flex-wrap gap-4 text-sm text-white">
              {[
                { icon: <Heart className="h-4 w-4" />, label: "20 Condiciones", href: "#condiciones" },
                { icon: <DollarSign className="h-4 w-4" />, label: "Beneficios Financieros", href: "#beneficios" },
                { icon: <GraduationCap className="h-4 w-4" />, label: "Derechos Escolares", href: "#derechos" },
                { icon: <Scale className="h-4 w-4" />, label: "Derechos Legales", href: "#derechos" },
                { icon: <Phone className="h-4 w-4" />, label: "Líneas de Crisis", href: "#crisis" },
                { icon: <Users className="h-4 w-4" />, label: "Grupos de Apoyo", href: "/support-groups" },
              ].map(item => (
                <a key={item.label} href={item.href} className="flex items-center gap-1.5 hover:text-teal-200 transition-colors">
                  {item.icon} {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="container py-12 space-y-16">
          {/* Conditions */}
          <section id="condiciones">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
              <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                20 Condiciones Más Comunes
              </h2>
            </div>
            <p className="text-gray-600 mb-6 max-w-2xl">Haga clic en cualquier condición para ver la guía completa en inglés con recursos, beneficios financieros, derechos escolares, y más.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {TOP_CONDITIONS_ES.map(c => (
                <Link key={c.slug} href={`/conditions/${c.slug}`}
                  className="bg-white rounded-2xl border border-gray-100 p-4 hover:border-teal-200 hover:shadow-md transition-all duration-200 group">
                  <h3 className="font-bold text-gray-900 text-sm mb-1 group-hover:text-teal-700 transition-colors">{c.name}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed mb-2">{c.desc}</p>
                  <span className="text-xs font-semibold" style={{ color: "oklch(0.48 0.12 192)" }}>Ver guía completa →</span>
                </Link>
              ))}
            </div>
          </section>

          {/* Financial Benefits */}
          <section id="beneficios">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
              <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                Beneficios Financieros
              </h2>
            </div>
            <p className="text-gray-600 mb-6 max-w-2xl">Programas de asistencia financiera disponibles para personas con discapacidades y sus familias.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {FUNDING_ES.map(f => (
                <div key={f.title} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-bold text-gray-900 text-sm">{f.title}</h3>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-50 text-gray-500 flex-shrink-0">{f.region}</span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed mb-3">{f.desc}</p>
                  <a href={f.url} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg text-white"
                    style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                  >
                    Solicitar / Más Info <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              ))}
            </div>
            <div className="mt-4 text-center">
              <Link href="/benefits-calculator" className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: "oklch(0.48 0.12 192)" }}>
                Calculadora de Elegibilidad de Beneficios <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* School Rights */}
          <section id="derechos">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
              <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                Derechos Escolares y Legales
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {RIGHTS_ES.map(r => (
                <div key={r.title} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <h3 className="font-bold text-gray-900 mb-2 text-sm">{r.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{r.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <Link href="/iep-prep" className="inline-flex items-center gap-2 font-semibold" style={{ color: "oklch(0.48 0.12 192)" }}>
                Asistente de Preparación para IEP <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/education/iep" className="inline-flex items-center gap-2 font-semibold" style={{ color: "oklch(0.48 0.12 192)" }}>
                Guía Completa del IEP <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* Crisis Support */}
          <section id="crisis">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.65 0.15 10)" }} />
              <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                Apoyo en Crisis
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {CRISIS_ES.map(c => (
                <div key={c.name} className="rounded-2xl p-5" style={{ backgroundColor: "oklch(0.65 0.15 10 / 0.08)", border: "1px solid oklch(0.65 0.15 10 / 0.2)" }}>
                  <h3 className="font-bold text-gray-900 mb-1 text-sm">{c.name}</h3>
                  <p className="text-xs text-gray-600 mb-2">{c.desc}</p>
                  <p className="text-sm font-bold" style={{ color: "oklch(0.65 0.15 10)" }}>{c.phone}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="rounded-2xl p-8 text-center" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
            <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>¿Necesita más ayuda?</h2>
            <p className="text-gray-400 mb-5">Explore nuestra base de datos de más de 29,000 profesionales y organizaciones en EE.UU., Canadá, Reino Unido, y Europa.</p>
            <Link href="/directory" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.72 0.15 55)", color: "white" }}>
              Buscar Profesionales <ChevronRight className="h-4 w-4" />
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

/* Condition Resource Pack — Printable one-page summary for each condition
 * Includes: overview, top symptoms, treatments, financial benefits checklist,
 * school rights summary, top resources, and QR code link back to full page.
 * Supports browser print (Ctrl+P) and a "Download as PDF" button via window.print().
 */
import { useParams, Link } from "wouter";
import { useMemo } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { conditions } from "@/data/conditions";
import { getCompleteConditionHub } from "@/data/conditionsExtended";
import { ArrowLeft, Printer, ExternalLink, CheckCircle, DollarSign, GraduationCap, Heart, Phone } from "lucide-react";

export default function ConditionResourcePackPage() {
  const { slug } = useParams<{ slug: string }>();
  const condition = useMemo(() => conditions.find(c => c.slug === slug), [slug]);
  const hub = useMemo(() => slug ? getCompleteConditionHub(slug) : null, [slug]);

  if (!condition) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Condition Not Found</h1>
            <Link href="/conditions" className="text-teal-600 hover:underline">← Back to Conditions A–Z</Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const financialBenefits = hub?.financialBenefits ?? [];
  const schoolRights = hub?.schoolRights ?? [];
  const topResources = condition.resources.slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <SEO
        title={`${condition.name} Resource Pack — Printable Guide | Ability Village`}
        description={`Free printable resource pack for ${condition.name}: symptoms, treatments, financial benefits checklist, school rights, and top resources.`}
        url={`https://abilityvillage.com/conditions/${slug}/resource-pack`}
      />
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* Action bar — hidden on print */}
        <div className="print:hidden bg-white border-b border-gray-100 py-4">
          <div className="container flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <Link href={`/conditions/${slug}`} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors">
                <ArrowLeft className="h-4 w-4" /> Back to {condition.name} Hub
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-xs text-gray-400">Use Ctrl+P / Cmd+P to save as PDF</p>
              <button
                onClick={() => window.print()}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-sm"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                <Printer className="h-4 w-4" /> Print / Save PDF
              </button>
            </div>
          </div>
        </div>

        {/* Resource Pack content — optimized for print */}
        <div className="container py-8 max-w-4xl">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden print:shadow-none print:border-0 print:rounded-none">
            {/* Header */}
            <div className="p-8 pb-6" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-teal-300 uppercase tracking-widest mb-2">Ability Village Resource Pack</div>
                  <h1 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{condition.name}</h1>
                  {condition.alsoKnownAs && condition.alsoKnownAs.length > 0 && (
                    <p className="text-gray-400 text-sm">Also known as: {condition.alsoKnownAs.join(", ")}</p>
                  )}
                  <div className="flex gap-3 mt-3 text-xs text-gray-400">
                    {condition.icdCode && <span>ICD-10: <span className="font-mono text-gray-300">{condition.icdCode}</span></span>}
                    <span>Prevalence: {condition.prevalence}</span>
                  </div>
                </div>
                <div className="text-right text-xs text-gray-500 flex-shrink-0">
                  <div className="text-gray-400">abilityvillage.com</div>
                  <div className="text-gray-500 mt-1">Free Resource</div>
                </div>
              </div>
            </div>

            <div className="p-8 space-y-8">
              {/* Overview */}
              <section>
                <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  <Heart className="h-5 w-5 flex-shrink-0" style={{ color: "oklch(0.48 0.12 192)" }} />
                  What is {condition.name}?
                </h2>
                <p className="text-gray-700 text-sm leading-relaxed">{condition.overview}</p>
              </section>

              {/* Symptoms + Treatments side by side */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <section>
                  <h2 className="text-base font-bold text-gray-900 mb-3">Common Signs & Symptoms</h2>
                  <ul className="space-y-1.5">
                    {condition.symptoms.slice(0, 8).map(s => (
                      <li key={s} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.55 0.15 140)" }} />
                        {s}
                      </li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h2 className="text-base font-bold text-gray-900 mb-3">Treatments & Interventions</h2>
                  <ul className="space-y-1.5">
                    {condition.treatments.slice(0, 8).map(t => (
                      <li key={t} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.48 0.12 192)" }} />
                        {t}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Financial Benefits Checklist */}
              <section>
                <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  <DollarSign className="h-5 w-5 flex-shrink-0" style={{ color: "oklch(0.72 0.15 55)" }} />
                  Financial Benefits Checklist
                </h2>
                {financialBenefits.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {financialBenefits.slice(0, 8).map(b => (
                      <div key={b.title} className="flex items-start gap-2 p-3 rounded-xl bg-amber-50 border border-amber-100">
                        <div className="w-4 h-4 rounded border-2 border-amber-400 flex-shrink-0 mt-0.5 print:border-gray-400" />
                        <div>
                          <div className="text-xs font-semibold text-gray-900">{b.title}</div>
                          <div className="text-xs text-gray-500">{b.region}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {["Supplemental Security Income (SSI)", "Medicaid / CHIP", "ABLE Account", "State Disability Benefits", "SSDI (if adult)", "Medicaid Waiver Programs"].map(b => (
                      <div key={b} className="flex items-start gap-2 p-3 rounded-xl bg-amber-50 border border-amber-100">
                        <div className="w-4 h-4 rounded border-2 border-amber-400 flex-shrink-0 mt-0.5" />
                        <div className="text-xs font-semibold text-gray-900">{b}</div>
                      </div>
                    ))}
                  </div>
                )}
                <p className="text-xs text-gray-400 mt-2">Visit abilityvillage.com/funding for full details and application links.</p>
              </section>

              {/* School Rights */}
              <section>
                <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  <GraduationCap className="h-5 w-5 flex-shrink-0" style={{ color: "oklch(0.60 0.15 30)" }} />
                  School Rights Summary
                </h2>
                {schoolRights.length > 0 ? (
                  <ul className="space-y-2">
                    {schoolRights.slice(0, 6).map(r => (
                      <li key={r.title} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.60 0.15 30)" }} />
                        <div>
                          <span className="font-semibold text-gray-900">{r.title}</span>
                          {r.description && <span className="text-gray-600"> — {r.description.slice(0, 120)}</span>}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="space-y-2">
                    {["Free Appropriate Public Education (FAPE) under IDEA", "IEP or 504 Plan eligibility", "Least Restrictive Environment (LRE)", "Extended School Year (ESY) if needed", "Transition planning starting at age 14–16", "Anti-bullying protections under federal law"].map(r => (
                      <li key={r} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.60 0.15 30)" }} />
                        {r}
                      </li>
                    ))}
                  </ul>
                )}
                <p className="text-xs text-gray-400 mt-2">Visit abilityvillage.com/education/iep for the full IEP guide.</p>
              </section>

              {/* Top Resources */}
              {topResources.length > 0 && (
                <section>
                  <h2 className="text-lg font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Top Resources</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {topResources.map(r => (
                      <a key={r.name} href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-3 rounded-xl border border-gray-100 hover:border-teal-200 hover:bg-teal-50 transition-colors group">
                        <ExternalLink className="h-3.5 w-3.5 flex-shrink-0 text-gray-300 group-hover:text-teal-500 transition-colors" />
                        <div>
                          <div className="text-xs font-semibold text-gray-900">{r.name}</div>
                          <div className="text-xs text-gray-400">{r.region}</div>
                        </div>
                      </a>
                    ))}
                  </div>
                </section>
              )}

              {/* Crisis line */}
              <section className="p-4 rounded-2xl" style={{ backgroundColor: "oklch(0.65 0.15 10 / 0.08)", border: "1px solid oklch(0.65 0.15 10 / 0.2)" }}>
                <div className="flex items-center gap-2 mb-1">
                  <Phone className="h-4 w-4" style={{ color: "oklch(0.65 0.15 10)" }} />
                  <span className="font-bold text-sm text-gray-900">Crisis Support</span>
                </div>
                <p className="text-xs text-gray-600">If you or someone you know is in crisis: <strong>988 Suicide & Crisis Lifeline</strong> — call or text <strong>988</strong>. Crisis Text Line: text HOME to <strong>741741</strong>.</p>
              </section>

              {/* Footer */}
              <div className="border-t border-gray-100 pt-6 flex items-center justify-between text-xs text-gray-400">
                <div>
                  <div className="font-semibold text-gray-600">Ability Village — Your Trusted Source for Disability & Special Needs Support</div>
                  <div>abilityvillage.com · Free resource — share freely</div>
                </div>
                <Link href={`/conditions/${slug}`} className="text-teal-600 hover:underline print:text-gray-600">
                  Full {condition.name} Guide →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {/* Print styles */}
      <style>{`
        @media print {
          header, footer, nav, .print\\:hidden { display: none !important; }
          body { background: white !important; }
          .print\\:shadow-none { box-shadow: none !important; }
          .print\\:border-0 { border: none !important; }
          .print\\:rounded-none { border-radius: 0 !important; }
          @page { margin: 1cm; }
        }
      `}</style>
    </div>
  );
}

import PageLayout from "@/components/PageLayout";
import SEO from "@/components/SEO";
import { CANADA_REGIONAL_RESOURCES } from "@shared/canadaResources";
import { ExternalLink, HeartHandshake, ShieldCheck } from "lucide-react";

export default function CanadaBenefitsPathways() {
  return (
    <>
      <SEO title="Canada Disability Benefits by Province | Ability Village" description="Official province and territory disability benefit and service-navigation pathways for Canadian families and self-advocates." url="/guides/canada-benefits" />
      <PageLayout title="Canada Benefits by Province & Territory" subtitle="Start with an official benefit pathway and a local disability-service navigation route. Programs, eligibility, and application steps are set by each province or territory." section="resources" badge="Canada resource guide">
        <section className="py-12" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
          <div className="container max-w-6xl">
            <div className="rounded-2xl border border-teal-100 bg-white p-6 mb-8 flex gap-4">
              <ShieldCheck className="h-7 w-7 shrink-0" style={{ color: "oklch(0.48 0.12 192)" }} />
              <div><h2 className="font-bold text-xl text-gray-900">Use the official route for your home province or territory</h2><p className="text-gray-600 mt-1">These links help you find benefits and services; they are not legal, financial, or eligibility determinations. Contact the responsible public program directly for current rules.</p></div>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {CANADA_REGIONAL_RESOURCES.map((resource) => (
                <article key={resource.code} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                  <p className="text-xs font-bold tracking-wider uppercase" style={{ color: "oklch(0.48 0.12 192)" }}>{resource.code}</p>
                  <h2 className="mt-1 text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>{resource.name}</h2>
                  <div className="mt-5 space-y-3">
                    <a href={resource.benefitsUrl} target="_blank" rel="noreferrer" className="group flex items-start gap-3 rounded-xl border border-teal-100 bg-teal-50/50 p-4 hover:border-teal-300">
                      <HeartHandshake className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "oklch(0.48 0.12 192)" }} /><span><strong className="block text-gray-900">Benefits & financial support</strong><span className="text-sm text-gray-600">{resource.benefitsTitle}</span></span><ExternalLink className="h-4 w-4 ml-auto shrink-0 text-teal-700" />
                    </a>
                    <a href={resource.serviceUrl} target="_blank" rel="noreferrer" className="group flex items-start gap-3 rounded-xl border border-gray-200 p-4 hover:border-teal-300">
                      <ShieldCheck className="h-5 w-5 shrink-0 mt-0.5 text-gray-500" /><span><strong className="block text-gray-900">Services & local navigation</strong><span className="text-sm text-gray-600">{resource.serviceTitle}</span></span><ExternalLink className="h-4 w-4 ml-auto shrink-0 text-teal-700" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </PageLayout>
    </>
  );
}

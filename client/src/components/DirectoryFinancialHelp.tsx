import { useId } from "react";
import { Link } from "wouter";
import { ArrowRight, ExternalLink, Wallet } from "lucide-react";
import { conditions } from "@/data/conditions";
import { getConditionHub } from "@/data/conditionsExtended";

export interface DirectoryFinancialHelpProps {
  condition: string;
  region: string;
}

const conditionKey = (value: string) => value.trim().toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** Resolve registry names, slugs and declared aliases, not diagnosis/eligibility synonyms. */
export function resolveFinancialCondition(value: string) {
  const key = conditionKey(value);
  if (!key) return undefined;
  return conditions.find(condition => [condition.name, condition.slug, condition.name.replace(/\s*\([^)]*\)/g, ""), ...(condition.alsoKnownAs ?? [])]
    .some(name => conditionKey(name) === key));
}

/** Region labels are guidance metadata, not proof of residence-based eligibility. */
export function financialGuidanceMatchesRegion(label: string, region: string) {
  const selected = region.trim().toLowerCase();
  if (!selected || ["all", "global", "all regions"].includes(selected)) return true;
  const key = label.replace(/[^a-zA-Z/ -]/g, "").trim().toLowerCase();
  const aliases: Record<string, string[]> = {
    usa: ["usa", "us", "united states"],
    canada: ["canada", "ca"],
    uk: ["uk", "united kingdom"],
    europe: ["europe", "eu"],
    australia: ["australia", "au"],
    international: ["international", "global", "worldwide"],
  };
  return (aliases[selected] ?? [selected]).includes(key);
}

export default function DirectoryFinancialHelp({ condition, region }: DirectoryFinancialHelpProps) {
  const headingId = useId();
  const canonical = resolveFinancialCondition(condition);
  const guidance = canonical ? getConditionHub(canonical.slug)?.financialBenefits ?? [] : [];
  const visibleGuidance = guidance.filter(item => financialGuidanceMatchesRegion(item.region, region));
  const params = new URLSearchParams();
  if (canonical) params.set("condition", canonical.name);
  const selectedRegion = region.trim().toLowerCase();
  params.set("region", selectedRegion && selectedRegion !== "global" ? selectedRegion : "all");
  const grantsHref = `/funding/grants?${params.toString()}`;

  return (
    <section aria-labelledby={headingId} data-testid="directory-financial-help" className="mb-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <Wallet className="mt-1 h-5 w-5 shrink-0 text-amber-800" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-900">Separate from directory listings</p>
          <h2 id={headingId} className="mt-1 text-xl font-bold text-slate-900">{canonical ? `Financial-help guidance for ${canonical.name}` : "Financial-help guidance"}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">Existing condition guides and funding resources are educational guidance, not directory listings, open grant applications, or confirmed eligibility matches. Some guidance contains older figures. Confirm current amounts, deadlines, availability, and eligibility with the provider.</p>
          {!canonical && <p className="mt-3 text-sm text-slate-700">Choose a condition to see its existing financial-help guide, or explore general grants and funding resources below.</p>}
          {canonical && visibleGuidance.length > 0 && (
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {visibleGuidance.map((item, index) => (
                <li key={`${item.title}-${index}`} className="rounded-xl border border-amber-100 bg-white p-4">
                  <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-600">Existing guide region label: {item.region}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.description}</p>
                  {item.link && <a href={item.link} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-amber-900 underline underline-offset-4">Provider or program information <ExternalLink className="h-3 w-3" aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
                </li>
              ))}
            </ul>
          )}
          {canonical && visibleGuidance.length === 0 && <p className="mt-3 text-sm text-slate-700">{guidance.length === 0 ? "No financial-help guidance is currently recorded in this condition guide." : "No existing guidance has a matching region label for this selection. The full condition guide includes other region labels."} This does not mean that no support exists.</p>}
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold">
            {canonical && <Link href={`/conditions/${canonical.slug}#financial`} className="inline-flex items-center gap-1 text-amber-900 underline underline-offset-4">Full condition financial-help guide <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
            <Link href={grantsHref} className="inline-flex items-center gap-1 text-amber-900 underline underline-offset-4">{canonical ? "Explore condition and general grant resources" : "Explore general grant resources"} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link href="/funding" className="inline-flex items-center gap-1 text-amber-900 underline underline-offset-4">Funding hub <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

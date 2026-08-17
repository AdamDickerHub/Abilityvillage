import { Link, useRoute } from "wouter";
import PageLayout from "@/components/PageLayout";
import SEO from "@/components/SEO";
import { ArrowRight, Building2, MapPin, Users } from "lucide-react";
import {
  AFRICA_REGION,
  SOUTH_AMERICA_REGION,
  MIDDLE_EAST_COUNTRIES,
  ASIA_PACIFIC_COUNTRIES,
  CENTRAL_AMERICA_COUNTRIES,
  CARIBBEAN_COUNTRIES,
  type RegionData,
} from "@/data/regions";

const regions: Record<string, RegionData> = {
  africa: AFRICA_REGION,
  "south-america": SOUTH_AMERICA_REGION,
  "middle-east": { key: "middle-east", label: "Middle East", flag: "🌙", short: "Middle East", description: "Countries across the Middle East", countries: MIDDLE_EAST_COUNTRIES },
  "asia-pacific": { key: "asia-pacific", label: "Asia-Pacific", flag: "🌏", short: "Asia-Pacific", description: "Countries across Asia and the Pacific", countries: ASIA_PACIFIC_COUNTRIES },
  "central-america": { key: "central-america", label: "Central America", flag: "🌎", short: "Central America", description: "Countries across Central America", countries: CENTRAL_AMERICA_COUNTRIES },
  caribbean: { key: "caribbean", label: "Caribbean", flag: "🏝️", short: "Caribbean", description: "Countries and territories across the Caribbean", countries: CARIBBEAN_COUNTRIES },
};

export default function ContinentDirectory() {
  const [, params] = useRoute("/regions/:continent");
  const region = params?.continent ? regions[params.continent] : undefined;

  if (!region) {
    return (
      <PageLayout title="Region not found"><main className="container py-24 text-center"><h1 className="font-display text-4xl text-navy">Region not found</h1><Link href="/directory" className="mt-6 inline-flex text-teal-700 font-semibold">Browse the directory</Link></main></PageLayout>
    );
  }

  return (
    <PageLayout title={`Find support in ${region.label}`}>
      <SEO title={`${region.label} Disability Directory | Ability Village`} description={`Browse local disability professionals and organizations across ${region.label}. Choose a country to begin.`} />
      <main>
        <section className="bg-navy text-white py-10 md:py-12">
          <div className="container max-w-5xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-orange-300">Global support, locally directed</p>
            <p className="mt-3 max-w-3xl text-lg text-slate-200">Choose a country to see source-based professionals and organizations assigned to that country. You can narrow results further by condition, service, state/province, or city.</p>
          </div>
        </section>

        <section className="container py-12 md:py-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div><p className="text-sm font-bold uppercase tracking-[0.14em] text-teal-700">Country directory</p><h2 className="font-display text-3xl text-navy mt-2">Explore {region.countries.length} countries</h2></div>
            <Link href={`/directory?region=${encodeURIComponent(region.key)}`} className="inline-flex items-center gap-2 font-semibold text-teal-700 hover:text-teal-900">View all {region.label} results <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {region.countries.map((country) => (
              <Link key={country.code} href={`/directory?region=${encodeURIComponent(region.key)}&country=${encodeURIComponent(country.name)}`} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-400 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-teal-600">
                <div className="flex gap-3"><span className="text-2xl" aria-hidden="true">{country.flag}</span><div className="min-w-0"><h3 className="font-bold text-navy group-hover:text-teal-700">{country.name}</h3><p className="mt-1 text-sm text-slate-600">Local professionals and organizations</p></div></div>
                <div className="mt-4 flex items-center gap-4 text-xs font-semibold text-slate-500"><span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5" /> Professionals</span><span className="inline-flex items-center gap-1"><Building2 className="h-3.5 w-3.5" /> Organizations</span><span className="ml-auto inline-flex items-center gap-1 text-teal-700"><MapPin className="h-3.5 w-3.5" /> Browse</span></div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </PageLayout>
  );
}

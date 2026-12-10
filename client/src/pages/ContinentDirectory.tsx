import { Link, useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { ArrowRight, Globe2, MapPin } from "lucide-react";
import {
  AFRICA_COUNTRIES,
  SOUTH_AMERICA_COUNTRIES,
  MIDDLE_EAST_COUNTRIES,
  ASIA_PACIFIC_COUNTRIES,
  CENTRAL_AMERICA_COUNTRIES,
  CARIBBEAN_COUNTRIES,
  type CountryData,
} from "@/data/regions";

type ContinentConfig = { title: string; slug: string; description: string; countries: CountryData[] };

const CONTINENTS: ContinentConfig[] = [
  { title: "Africa", slug: "africa", description: "Find source-linked disability professionals, organizations, and support groups by country across Africa.", countries: AFRICA_COUNTRIES },
  { title: "South America", slug: "south-america", description: "Explore country-level disability support resources throughout South America.", countries: SOUTH_AMERICA_COUNTRIES },
  { title: "Middle East", slug: "middle-east", description: "Explore country-level disability support resources throughout the Middle East.", countries: MIDDLE_EAST_COUNTRIES },
  { title: "Asia-Pacific", slug: "asia-pacific", description: "Explore country-level disability support resources across Asia and the Pacific.", countries: ASIA_PACIFIC_COUNTRIES },
  { title: "Central America", slug: "central-america", description: "Explore country-level disability support resources throughout Central America.", countries: CENTRAL_AMERICA_COUNTRIES },
  { title: "Caribbean", slug: "caribbean", description: "Explore country-level disability support resources throughout the Caribbean.", countries: CARIBBEAN_COUNTRIES },
];

export default function ContinentDirectory() {
  const [location] = useLocation();
  const slug = location.split("/").pop() ?? "";
  const continent = CONTINENTS.find((item) => item.slug === slug) ?? CONTINENTS[0];

  return <div className="min-h-screen bg-stone-50"><Header />
    <SEO
      title={`Disability Services Directory: ${continent.title}`}
      description={`${continent.description} Browse ${continent.countries.length} countries.`}
      url={`/directory/${continent.slug}`}
      breadcrumbs={[{ name: "Directory", url: "/directory" }, { name: continent.title, url: `/directory/${continent.slug}` }]}
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: `${continent.title} Disability Services Directory`,
        description: continent.description,
        url: `https://abilityvillage.com/directory/${continent.slug}`,
        about: { "@type": "Place", name: continent.title },
        hasPart: continent.countries.slice(0, 60).map(country => ({ "@type": "WebPage", name: `${country.name} disability support directory`, url: `https://abilityvillage.com/directory?region=${continent.slug}&country=${encodeURIComponent(country.name)}` })),
      }}
    />
    <main className="pt-28 pb-16">
      <section className="bg-teal-950 text-white py-14"><div className="container max-w-6xl">
        <div className="flex items-center gap-3 text-teal-200 text-sm font-semibold uppercase tracking-widest"><Globe2 className="h-5 w-5" /> Regional discovery</div>
        <h1 className="mt-4 text-4xl md:text-5xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>{continent.title} Directory</h1>
        <p className="mt-4 max-w-2xl text-teal-100 text-lg leading-relaxed">{continent.description} Select a country to see its own results first, or browse all regional listings.</p>
        <Link href={`/directory?region=${continent.slug}`} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-orange-400 px-5 py-3 font-semibold text-slate-950 hover:bg-orange-300">Browse all {continent.title} <ArrowRight className="h-4 w-4" /></Link>
      </div></section>
      <section className="container max-w-6xl py-12"><div className="flex items-end justify-between gap-4 mb-7"><div><p className="text-sm font-semibold uppercase tracking-widest text-teal-700">Country-first results</p><h2 className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Choose a country</h2></div><span className="text-sm text-slate-500">{continent.countries.length} countries</span></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{continent.countries.map((country) => <Link key={country.code} href={`/directory?country=${encodeURIComponent(country.name)}`} className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-400 hover:shadow-md"><span className="flex items-center gap-3"><span className="text-2xl">{country.flag}</span><span className="font-semibold text-slate-800">{country.name}</span></span><MapPin className="h-4 w-4 text-teal-600 transition group-hover:translate-x-0.5" /></Link>)}</div>
      </section>
    </main><Footer />
  </div>;
}

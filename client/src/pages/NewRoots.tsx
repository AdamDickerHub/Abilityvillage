import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  BadgeDollarSign,
  BriefcaseBusiness,
  ChevronRight,
  CircleHelp,
  Compass,
  ExternalLink,
  Globe2,
  HeartHandshake,
  MapPin,
  Network,
  ShieldCheck,
  Store,
  UsersRound,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import HubWebsiteHero from "@/components/HubWebsiteHero";
import { hubWebsiteContent } from "@shared/hubWebsiteContent";
import { CANADA, USA } from "@/data/locationHierarchy";
import {
  NEW_ROOTS_COUNTRY_COPY,
  NEW_ROOTS_GOALS,
  NEW_ROOTS_LAST_REVIEWED,
  NEW_ROOTS_PLANS,
  NEW_ROOTS_RESOURCES,
  NEW_ROOTS_ROADMAPS,
  type NewRootsCountry,
  type NewRootsGoal,
  type NewRootsResource,
} from "@/data/newRootsResources";

const COUNTRY_STORAGE_KEY = "ability-village:new-roots:country";

type ResourceGroup = {
  id: NewRootsResource["category"];
  label: string;
  description: string;
  icon: typeof Store;
};

const resourceGroups: readonly ResourceGroup[] = [
  { id: "business", label: "Build a business", description: "Roadmap, registration, permits, and local operating checks.", icon: Store },
  { id: "financing", label: "Financing, banking, and credit", description: "Prepare questions and compare official routes without a funding promise.", icon: BadgeDollarSign },
  { id: "employment", label: "Employment and credentials", description: "Work search, recognition, licensing, and local employment navigation.", icon: BriefcaseBusiness },
  { id: "settlement", label: "Settlement and community", description: "Find an accurate national starting point for local connection.", icon: HeartHandshake },
  { id: "childcare", label: "Child care and family access", description: "Reach the correct provincial, territorial, state, or provider-level system.", icon: UsersRound },
  { id: "network", label: "Mentors, workshops, and networks", description: "Find optional learning and connection routes in the selected country.", icon: Network },
];

const countryEvidence: Record<NewRootsCountry, {
  sourceLabel: string;
  sourceUrl: string;
  points: readonly string[];
}> = {
  canada: {
    sourceLabel: "Statistics Canada and IRCC newcomer-service information",
    sourceUrl: "https://www150.statcan.gc.ca/n1/pub/36-28-0001/2024004/article/00006-eng.htm",
    points: [
      "Canadian research identifies group-level differences in immigrant women’s social networks and employment outcomes. It does not describe every woman or explain any one person’s experience.",
      "Caregiving, language, disability access, transport, timing, credit history, and overseas experience can affect participation for people of any gender. Ask a selected provider what it currently offers rather than assuming.",
      "Women who want a women-centered business or settlement option may ask a verified local provider. General Canada services and business pathways remain available to people of all genders.",
    ],
  },
  usa: {
    sourceLabel: "U.S. Bureau of Labor Statistics and Federal Reserve small-business research",
    sourceUrl: "https://www.bls.gov/news.release/forbrn.htm",
    points: [
      "U.S. labor-force and small-business data report group-level differences by sex and ownership. They are context for inclusive navigation, not a prediction of a person’s skill, caregiving role, safety situation, or work authorization.",
      "Child care, local networks, language access, credit history, credential recognition, discrimination, and access to capital can affect people differently. Choose support by the actual goal, state, schedule, and preferences.",
      "Women who want a women-centered business option may choose a Women’s Business Center; SBDCs, SCORE, American Job Centers, and other official navigation routes are open starting points for people of all genders.",
    ],
  },
};

function CountryButton({
  country,
  selected,
  onSelect,
}: {
  country: NewRootsCountry;
  selected: boolean;
  onSelect: (country: NewRootsCountry) => void;
}) {
  const copy = NEW_ROOTS_COUNTRY_COPY[country];
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect(country)}
      className={`group min-h-24 rounded-2xl border p-5 text-left transition-all focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2 ${selected ? "border-teal-700 bg-teal-700 text-white shadow-lg shadow-teal-900/15" : "border-slate-200 bg-white text-slate-950 hover:border-teal-300 hover:bg-teal-50"}`}
    >
      <span className="flex items-center justify-between gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-xl ring-1 ring-current/20" aria-hidden="true">{country === "canada" ? "🍁" : "★"}</span>
        <ChevronRight className={`h-5 w-5 transition-transform group-hover:translate-x-1 ${selected ? "text-teal-100" : "text-teal-700"}`} aria-hidden="true" />
      </span>
      <span className="mt-4 block text-lg font-bold">{copy.name}</span>
      <span className={`mt-1 block text-sm ${selected ? "text-teal-100" : "text-slate-600"}`}>{copy.currency} · {copy.locationLabel.toLowerCase()} and local guidance</span>
    </button>
  );
}

function NewRootsLocation({
  country,
  region,
  city,
  onRegionChange,
  onCityChange,
}: {
  country: NewRootsCountry;
  region: string;
  city: string;
  onRegionChange: (value: string) => void;
  onCityChange: (value: string) => void;
}) {
  const copy = NEW_ROOTS_COUNTRY_COPY[country];
  const regions = country === "canada" ? CANADA.level2 : USA.level2;
  return (
    <section className="border-y border-slate-200 bg-white" aria-labelledby="new-roots-location-heading">
      <div className="container grid gap-5 py-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">Your location</p>
          <h2 id="new-roots-location-heading" className="mt-2 text-2xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Where are you building your future?</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">Choose a {copy.locationLabel.toLowerCase()} and add a {copy.locationDetail} if useful. This helps label your plan; it does not claim a local program is available.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-bold text-slate-800">
            {copy.locationLabel}
            <select aria-label={copy.locationLabel} value={region} onChange={(event) => onRegionChange(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base font-medium text-slate-900 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100">
              <option value="">Choose {copy.locationLabel.toLowerCase()} (optional)</option>
              {regions.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
            </select>
          </label>
          <label className="text-sm font-bold text-slate-800">
            {country === "usa" ? "City or ZIP code" : "City or municipality"}
            <input value={city} onChange={(event) => onCityChange(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base font-medium text-slate-900 outline-none placeholder:text-slate-500 focus:border-teal-700 focus:ring-2 focus:ring-teal-100" placeholder={country === "usa" ? "Optional city or ZIP code" : "Optional city or municipality"} />
          </label>
        </div>
      </div>
    </section>
  );
}

function ResourceCard({ resource, country }: { resource: NewRootsResource; country: NewRootsCountry }) {
  return (
    <article id={`${country}-${resource.category}`} className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <h3 className="text-lg font-bold leading-6 text-slate-950">{resource.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{resource.description}</p>
      <div className="mt-4 border-l-2 border-teal-500 pl-3 text-xs leading-5 text-slate-600"><span className="font-bold text-slate-800">Before you rely on it: </span>{resource.localCheck}</div>
      <a href={resource.sourceUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
        {resource.sourceLabel} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
      <p className="mt-3 text-xs text-slate-500">Official source reviewed {NEW_ROOTS_LAST_REVIEWED}</p>
    </article>
  );
}

export default function NewRoots() {
  const [country, setCountry] = useState<NewRootsCountry | null>(null);
  const [region, setRegion] = useState("");
  const [city, setCity] = useState("");
  const [goal, setGoal] = useState<NewRootsGoal | null>(null);
  const [planningMove, setPlanningMove] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COUNTRY_STORAGE_KEY);
      if (saved === "canada" || saved === "usa") setCountry(saved);
    } catch {
      // Location selection continues to work for visitors whose browser storage is unavailable.
    }
  }, []);

  const selectCountry = (nextCountry: NewRootsCountry) => {
    setCountry(nextCountry);
    setRegion("");
    setCity("");
    setGoal(null);
    try {
      window.localStorage.setItem(COUNTRY_STORAGE_KEY, nextCountry);
    } catch {
      // The country stays selected for this page view when browser storage is unavailable.
    }
  };

  const selectedRegionLabel = useMemo(() => {
    if (!country || !region) return "";
    const options = country === "canada" ? CANADA.level2 : USA.level2;
    return options.find((item) => item.value === region)?.label ?? "";
  }, [country, region]);

  const selectedCopy = country ? NEW_ROOTS_COUNTRY_COPY[country] : null;
  const selectedPlan = country && goal ? NEW_ROOTS_PLANS[country][goal] : null;
  const resources = country ? NEW_ROOTS_RESOURCES[country] : [];
  const roadmap = country ? NEW_ROOTS_ROADMAPS[country] : [];
  const locationSuffix = [selectedRegionLabel, city.trim()].filter(Boolean).join(", ");
  const website = hubWebsiteContent["new-roots"];

  return (
    <div className="flex min-h-screen flex-col bg-[#fbfcfc]">
      <SEO
        title="New Roots | Newcomer Business, Work & Settlement Support | Ability Village"
        description="New Roots provides country-separated official-source navigation for immigrant and newcomer women and men building their future in Canada or the United States."
        url="/new-roots"
        keywords="newcomer support Canada, immigrant support United States, newcomer business, credential recognition, settlement resources, women entrepreneurs"
        breadcrumbs={[{ name: "New Roots", url: "https://abilityvillage.com/new-roots" }]}
      />
      <Header />
      <main className="flex-1 pt-[88px]">
        {website ? <HubWebsiteHero
          title={website.name} subtitle={website.description} image={website.image} imageAlt={website.imageAlt}
          eyebrow="Ability Village · New Roots · Canada & United States" intro="Your new country. Your next chapter."
          actions={website.actions} accentColor={website.accentColor} crisisHref={website.crisisHref}
        /> : <section className="relative overflow-hidden bg-slate-950 py-14 text-white md:py-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(20,184,166,0.34),transparent_32%),radial-gradient(circle_at_18%_92%,rgba(245,158,11,0.20),transparent_30%)]" />
          <div className="container relative grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_330px]">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-teal-200"><Globe2 className="h-4 w-4" /> New Roots · Canada & United States</p>
              <h1 className="mt-5 text-5xl font-bold leading-[0.98] md:text-7xl" style={{ fontFamily: "'Playfair Display', serif" }}>Your new country.<br /><span className="text-amber-300">Your next chapter.</span></h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">A welcoming place to find country-specific starting points for work, business, financing, credentials, child care, community, and local connections. No account is required.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#new-roots-country" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-950">Choose Canada or the U.S. <ArrowRight className="h-4 w-4" /></a>
                <a href="#new-roots-safety" className="inline-flex items-center gap-2 rounded-full border border-white/35 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-950">How this information stays safe <ShieldCheck className="h-4 w-4" /></a>
              </div>
            </div>
            <aside className="rounded-[2rem] border border-white/15 bg-white/10 p-6 backdrop-blur-sm" aria-label="New Roots introduction">
              <Compass className="h-8 w-8 text-amber-200" />
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-teal-100">One welcoming community</p>
              <p className="mt-2 text-xl font-bold leading-7">Two country hubs. Clearer questions. Your pace.</p>
              <p className="mt-3 text-sm leading-6 text-slate-200">Canada and U.S. systems are shown separately. Use the source links to confirm the current rule for your circumstances.</p>
            </aside>
          </div>
        </section>}

        <section id="new-roots-country" className="scroll-mt-24 border-b border-slate-200 bg-[#f2faf8] py-10" aria-labelledby="new-roots-country-heading">
          <div className="container max-w-5xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">Start here</p>
            <h2 id="new-roots-country-heading" className="mt-2 text-3xl font-bold text-slate-950 md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>Where are you building your future?</h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">Choose the country first. We keep Canadian and U.S. rules, currency, terminology, and official sources distinct. No account is required.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <CountryButton country="canada" selected={country === "canada"} onSelect={selectCountry} />
              <CountryButton country="usa" selected={country === "usa"} onSelect={selectCountry} />
            </div>
            <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-slate-600"><CircleHelp className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" /> Your country choice is remembered only in this browser to make the next visit easier. It is not sent to Ability Village.</p>
          </div>
        </section>

        {!country ? (
          <section className="container max-w-5xl py-14 md:py-20" aria-live="polite">
            <div className="border-l-4 border-amber-400 bg-white px-6 py-8 md:px-8">
              <MapPin className="h-8 w-8 text-teal-700" />
              <h2 className="mt-4 text-3xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Choose a country to see its resource hub.</h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">Both hubs include a localized business roadmap, financing and employment navigation, child-care and community connections, and a way to build a next-step plan without an account.</p>
            </div>
          </section>
        ) : (
          <>
            <NewRootsLocation country={country} region={region} city={city} onRegionChange={setRegion} onCityChange={setCity} />

            <section className="container max-w-6xl py-10 md:py-14" aria-labelledby="new-roots-plan-heading">
              <div className="grid gap-9 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start">
                <div className="lg:sticky lg:top-28">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">Your next step</p>
                  <h2 id="new-roots-plan-heading" className="mt-2 text-3xl font-bold leading-tight text-slate-950 md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>What are you working toward?</h2>
                  <p className="mt-4 text-base leading-7 text-slate-600">Pick one goal. The plan uses {selectedCopy?.name}-specific resources{locationSuffix ? ` and labels it for ${locationSuffix}` : ""}; it does not decide eligibility or availability.</p>
                  <button type="button" aria-pressed={planningMove} onClick={() => setPlanningMove((current) => !current)} className={`mt-6 inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-left text-sm font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2 ${planningMove ? "border-amber-400 bg-amber-50 text-amber-950" : "border-slate-300 bg-white text-slate-700 hover:border-teal-300 hover:bg-teal-50"}`}>
                    <Globe2 className="h-4 w-4" /> I’m planning my move (not yet arrived)
                  </button>
                  {planningMove && <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">Use these pages to prepare questions. Do not assume a future move, business plan, registration, or referral establishes permission to work, operate a business, receive funding, or use a service.</p>}
                </div>
                <div className="space-y-2" aria-label="New Roots goals">
                  {NEW_ROOTS_GOALS.map((item) => {
                    const isSelected = goal === item.id;
                    return (
                      <button key={item.id} type="button" aria-pressed={isSelected} onClick={() => setGoal(item.id)} className={`group flex w-full items-center gap-4 border-b px-2 py-4 text-left transition-colors focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2 ${isSelected ? "border-teal-600 bg-teal-50" : "border-slate-200 hover:border-teal-300 hover:bg-slate-50"}`}>
                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${isSelected ? "bg-teal-700 text-white" : "bg-slate-100 text-teal-800"}`}><ArrowRight className="h-4 w-4" /></span>
                        <span className="min-w-0 flex-1"><span className="block text-lg font-bold text-slate-950">{item.label}</span><span className="mt-1 block text-sm leading-5 text-slate-600">{item.detail}</span></span>
                        <ChevronRight className="h-5 w-5 shrink-0 text-teal-700 transition-transform group-hover:translate-x-1" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedPlan && (
                <div role="status" aria-live="polite" className="mt-10 scroll-mt-28 rounded-3xl border border-teal-200 bg-teal-50 p-6 md:p-8" id="new-roots-plan-suggestion">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-800">{selectedCopy?.name} plan{locationSuffix ? ` · ${locationSuffix}` : ""}</p>
                  <h3 className="mt-2 text-2xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>{selectedPlan.title}</h3>
                  <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">{selectedPlan.lead}</p>
                  <a href={selectedPlan.primaryAnchor} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-teal-800 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">{selectedPlan.primaryLabel} <ArrowRight className="h-4 w-4" /></a>
                  <p className="mt-4 text-xs leading-5 text-slate-600">No verified local resource has been selected from your city. The national official source below is the accurate fallback until a specific provider confirms its service area, current status, eligibility, capacity, timing, and any CAD or USD cost.</p>
                </div>
              )}
            </section>

            <section id={`${country}-roadmap`} className="scroll-mt-24 border-y border-slate-200 bg-slate-950 py-12 text-white md:py-16" aria-labelledby="new-roots-roadmap-heading">
              <div className="container max-w-6xl">
                <div className="max-w-3xl">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-200">{selectedCopy?.name} · business start</p>
                  <h2 id="new-roots-roadmap-heading" className="mt-3 text-4xl font-bold leading-tight md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>A–Z business-start roadmap</h2>
                  <p className="mt-4 text-base leading-7 text-slate-200">Use the country-specific sequence as a research map, not a business, immigration, licensing, tax, or funding decision.</p>
                </div>
                <ol className="mt-9 grid gap-4 md:grid-cols-5">
                  {roadmap.map((step, index) => <li key={step.title} className="relative border-t border-teal-300/35 pt-5"><span className="text-sm font-bold text-amber-200">{String(index + 1).padStart(2, "0")}</span><h3 className="mt-2 text-lg font-bold leading-6 text-white">{step.title}</h3><p className="mt-3 text-sm leading-6 text-slate-200">{step.detail}</p><a href={step.sourceUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-teal-200 underline decoration-teal-500 underline-offset-4 hover:text-white">{step.sourceLabel} <ExternalLink className="h-3.5 w-3.5" /></a></li>)}
                </ol>
              </div>
            </section>

            <section id={`${country}-resources`} className="container max-w-6xl py-12 md:py-16" aria-labelledby="new-roots-resources-heading">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">{selectedCopy?.name} resource hub</p>
              <h2 id="new-roots-resources-heading" className="mt-2 text-4xl font-bold leading-tight text-slate-950 md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>Official starting points for the path you choose</h2>
              <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">All links below are {selectedCopy?.name}-specific. Each card tells you what to verify locally before relying on it. Amounts should be confirmed in {selectedCopy?.currency} on the live official or provider page.</p>
              <div className="mt-10 space-y-12">
                {resourceGroups.map((group) => {
                  const resource = resources.find((item) => item.category === group.id);
                  if (!resource) return null;
                  const Icon = group.icon;
                  return <section key={group.id} aria-labelledby={`${country}-${group.id}-heading`}><div className="mb-5 flex items-start gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-800"><Icon className="h-5 w-5" /></span><div><h3 id={`${country}-${group.id}-heading`} className="text-2xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>{group.label}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{group.description}</p></div></div><ResourceCard resource={resource} country={country} /></section>;
                })}
              </div>
            </section>

            <section className="border-y border-slate-200 bg-[#fffaf4] py-12 md:py-16" aria-labelledby="new-roots-barriers-heading">
              <div className="container max-w-5xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-800">Inclusive access</p>
                <h2 id="new-roots-barriers-heading" className="mt-2 text-4xl font-bold leading-tight text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Women and Men: Shared Challenges, Different Barriers</h2>
                <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700">Country-specific evidence can help us make useful options visible. It never defines you. Choose the support that fits your goals, access needs, schedule, and preferences.</p>
                <div className="mt-8 grid gap-5 md:grid-cols-3">
                  {countryEvidence[country].points.map((point, index) => <article key={point} className="border-l-2 border-amber-400 bg-white px-5 py-5"><p className="text-xs font-bold uppercase tracking-[0.13em] text-amber-800">Inclusive option {index + 1}</p><p className="mt-3 text-sm leading-6 text-slate-700">{point}</p></article>)}
                </div>
                <a href={countryEvidence[country].sourceUrl} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950">Read the {selectedCopy?.name}-specific evidence source <ExternalLink className="h-3.5 w-3.5" /></a>
                <p className="mt-3 text-xs text-slate-500">Source: {countryEvidence[country].sourceLabel}. Reviewed {NEW_ROOTS_LAST_REVIEWED}.</p>
              </div>
            </section>
          </>
        )}

        <section id="new-roots-safety" className="scroll-mt-24 border-t border-slate-200 bg-white py-10" aria-labelledby="new-roots-safety-heading">
          <div className="container max-w-5xl grid gap-5 md:grid-cols-[auto_minmax(0,1fr)]">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-800"><ShieldCheck className="h-6 w-6" /></span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">Use this hub safely</p>
              <h2 id="new-roots-safety-heading" className="mt-2 text-2xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Official-source navigation, not a personal determination</h2>
              <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-700">This library provides general official-source navigation. It does not determine immigration status, work authorization, business-operating permission, eligibility, licensing, tax duties, account approval, credit outcome, funding, service availability, complaint outcome, or a deadline. Confirm the current rule with the named official authority or provider.</p>
              {country && <a href={NEW_ROOTS_COUNTRY_COPY[country].safetySourceUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950">Open {NEW_ROOTS_COUNTRY_COPY[country].safetySourceLabel} <ExternalLink className="h-3.5 w-3.5" /></a>}
              <p className="mt-4 text-xs leading-5 text-slate-500">National resource cards are used when no current local resource has been independently verified. Last source review: {NEW_ROOTS_LAST_REVIEWED}.</p>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-10">
          <div className="container flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div><h2 className="text-2xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Looking for another Ability Village pathway?</h2><p className="mt-1 text-sm leading-6 text-slate-600">Explore disability, family, caregiving, education, health, advocacy, and community resources at your own pace.</p></div>
            <Link href="/hubs" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-800 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">Explore Ability Village hubs <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

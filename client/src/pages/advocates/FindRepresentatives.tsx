import { useMemo, useState } from "react";
import { Building2, ExternalLink, Landmark, MapPin, Search, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import PageLayout from "@/components/PageLayout";
import SEO from "@/components/SEO";

type Region = "us" | "canada" | null;

const officialUsLinks = [
  { title: "U.S. House representative", description: "Official House ZIP lookup for a congressional district, member website, and contact page.", href: (code: string) => `https://ziplook.house.gov/htbin/findrep?ZIP=${encodeURIComponent(code)}`, icon: Landmark },
  { title: "U.S. senators", description: "Official Senate contact directory. Choose the senators for the state where you live.", href: () => "https://www.senate.gov/senators/senators-contact.htm", icon: Landmark },
  { title: "State legislators", description: "Official state legislature website directory from Congress.gov.", href: () => "https://www.congress.gov/state-legislature-websites", icon: Building2 },
  { title: "Governor", description: "Official state and territorial governor contacts from USAGov.", href: () => "https://www.usa.gov/state-governor", icon: Building2 },
  { title: "County and city officials", description: "USAGov’s official route to city, county, and town government contacts.", href: () => "https://www.usa.gov/local-governments", icon: MapPin },
  { title: "County executive", description: "National Association of Counties search by map or ZIP. The position may be elected or appointed.", href: () => "https://ce.naco.org/", icon: MapPin },
];

const officialCanadaLinks = [
  { title: "Member of Parliament", description: "Official House of Commons member search. Search by postal code, constituency, or name.", href: (code: string) => `https://www.ourcommons.ca/members/en/search?searchText=${encodeURIComponent(code)}`, icon: Landmark },
  { title: "Federal government contacts", description: "Official Government of Canada contact directory for federal programs and services.", href: () => "https://www.canada.ca/en/contact.html", icon: Landmark },
  { title: "Provincial or territorial government", description: "Official Government of Canada directory for provincial and territorial government websites.", href: () => "https://www.canada.ca/en/intergovernmental-affairs/services/provinces-territories.html", icon: Building2 },
  { title: "Municipal government", description: "Use your municipality’s official website for mayor, council, and local service contacts.", href: () => "https://www.canada.ca/en/services/policing/municipal-law-enforcement.html", icon: MapPin },
  { title: "School board or school authority", description: "School board boundaries and contacts are local. Start with the provincial or territorial education ministry, then confirm the local authority.", href: () => "https://www.canada.ca/en/services/jobs/education.html", icon: Building2 },
];

export default function FindRepresentatives() {
  const [location, setLocation] = useState("");
  const [region, setRegion] = useState<Region>(null);
  const [message, setMessage] = useState("");
  const cards = useMemo(() => region === "us" ? officialUsLinks : region === "canada" ? officialCanadaLinks : [], [region]);
  const normalized = location.trim().toUpperCase();

  const search = () => {
    if (/^\d{5}(?:-\d{4})?$/.test(normalized)) { setRegion("us"); setMessage("Showing official U.S. representative and government lookup routes. Your ZIP code is not saved by Ability Village."); return; }
    if (/^[ABCEGHJKLMNPRSTVXY]\d[ABCEGHJKLMNPRSTVWXYZ][ -]?\d[ABCEGHJKLMNPRSTVWXYZ]\d$/.test(normalized)) { setRegion("canada"); setMessage("Showing official Canadian representative and government lookup routes. Your postal code is not saved by Ability Village."); return; }
    setRegion(null); setMessage("Enter a 5-digit U.S. ZIP code or a Canadian postal code, such as K1A 0A6.");
  };

  return <PageLayout title="Find Your Representatives" subtitle="Use official, nonpartisan government lookup tools to find and contact the people and offices that represent your community. Ability Village does not store your ZIP or postal code." section="community" badge="Advocacy tool" heroColor="oklch(0.48 0.12 192)" accentColor="oklch(0.48 0.12 192)" breadcrumb={[{ label: "Advocates & Legal", href: "/advocates" }]}>
    <SEO title="Find Your Representatives | Ability Village" description="Nonpartisan ZIP and postal-code guide to official U.S. and Canadian representative, government, and local contact lookups." url="/advocates/find-representatives" breadcrumbs={[{ name: "Home", url: "/" }, { name: "Advocates & Legal", url: "/advocates" }, { name: "Find Your Representatives", url: "/advocates/find-representatives" }]} />
    <div className="container space-y-8 py-10">
      <section className="rounded-3xl border border-blue-200 bg-blue-50 p-6"><div className="flex gap-3"><ShieldCheck className="mt-0.5 h-7 w-7 shrink-0 text-blue-700" /><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-800">Neutral civic information</p><h2 className="mt-1 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Find the right office, then decide how you want to engage.</h2><p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">This tool does not endorse candidates, parties, legislation, or political positions. It links to official government sources so you can ask questions, share an experience, or seek disability-related constituent support on your own terms.</p></div></div></section>
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><label htmlFor="representative-location" className="text-sm font-bold text-slate-800">U.S. ZIP code or Canadian postal code</label><div className="mt-2 flex flex-col gap-3 sm:flex-row"><div className="relative flex-1"><MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" /><input id="representative-location" value={location} onChange={event => setLocation(event.target.value)} onKeyDown={event => { if (event.key === "Enter") search(); }} autoComplete="postal-code" placeholder="e.g., 10001 or K1A 0A6" className="w-full rounded-xl border border-slate-300 py-3 pl-10 pr-3 text-slate-900" /></div><button onClick={search} className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white"><Search className="h-4 w-4" /> Find official routes</button></div><p className="mt-3 text-sm text-slate-600">The code is used in your browser to prepare official lookup links. It is not stored by Ability Village.</p>{message && <p role="status" className="mt-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">{message}</p>}</section>
      {region && <section className="grid gap-4 md:grid-cols-2">{cards.map(card => { const Icon = card.icon; return <a key={card.title} href={card.href(normalized)} target="_blank" rel="noreferrer" className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-400 hover:shadow-md"><div className="flex items-start justify-between gap-4"><Icon className="h-6 w-6 text-teal-700" /><ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-teal-700" /></div><h2 className="mt-4 text-xl font-bold text-slate-900">{card.title}</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">{card.description}</p><span className="mt-4 inline-block text-sm font-bold text-teal-800 underline">Open official lookup</span></a>; })}</section>}
      <section className="rounded-2xl border border-slate-200 bg-white p-6"><h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Practical disability-advocacy guidance</h2><div className="mt-4 grid gap-4 md:grid-cols-3"><div><h3 className="font-bold text-slate-900">Be specific</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">Describe the barrier, the relevant program or service, and the practical outcome you are requesting. Do not share another person’s private health information without consent.</p></div><div><h3 className="font-bold text-slate-900">Use the right level</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">A school board, city council, state or provincial office, and federal representative have different responsibilities. The official source can help identify the correct contact route.</p></div><div><h3 className="font-bold text-slate-900">Keep a respectful record</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">Save dates, copies of messages, and any response. If you need individual legal advice, consider a qualified local advocate or attorney.</p></div></div></section>
      <div className="flex flex-wrap gap-3"><Link href="/advocates" className="rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white">Advocates & legal resources</Link><Link href="/advocates/legal-navigator" className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700">Legal & advocacy navigator</Link></div>
    </div>
  </PageLayout>;
}

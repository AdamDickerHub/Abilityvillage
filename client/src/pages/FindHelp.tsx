import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, Building2, ClipboardList, Globe2, HeartHandshake, MapPin, Search, ShieldCheck, Stethoscope, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const professionalTypes = [
  ["Healthcare professionals", "/directory?type=healthcare"],
  ["Therapists & counselors", "/directory?type=therapy"],
  ["Educators & tutors", "/directory?type=education"],
  ["Advocates & legal help", "/directory?type=advocates"],
  ["Social workers", "/directory?type=social-work"],
  ["Caregivers & support", "/directory?type=caregivers"],
  ["Inclusive dentistry", "/directory?type=Professional&category=Inclusive%20Dentistry"],
  ["Assistive technology specialists", "/directory?type=at-specialist"],
] as const;

const regions = [
  ["United States", "/directory?region=usa"],
  ["Canada", "/directory?region=canada"],
  ["United Kingdom", "/directory?region=uk"],
  ["Europe", "/directory?region=europe"],
  ["Central America & Caribbean", "/directory?region=central-america"],
  ["Africa", "/directory?region=africa"],
  ["Middle East", "/directory?region=middle-east"],
  ["Asia-Pacific", "/directory?region=asia-pacific"],
  ["South America", "/directory?region=south-america"],
] as const;

export default function FindHelp() {
  const [searchQuery, setSearchQuery] = useState("");
  const [, navigate] = useLocation();
  const searchDirectory = (event: React.FormEvent) => {
    event.preventDefault();
    navigate(searchQuery.trim() ? `/directory?q=${encodeURIComponent(searchQuery.trim())}` : "/directory");
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <SEO title="Find Help | Ability Village" description="Search the Ability Village directory, choose a country or region, and prepare for a local support conversation." url="/find-help" breadcrumbs={[{ name: "Find Help", url: "https://abilityvillage.com/find-help" }]} />
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 py-12 text-white md:py-16">
          <div className="container max-w-5xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-100"><MapPin className="h-4 w-4" /> Find Help</p>
            <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>Find support that fits your location and question.</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-200">Search the directory, browse by support type, or choose a country or region. You can take only the route that feels useful today.</p>
            <form onSubmit={searchDirectory} className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row">
              <label className="relative flex-1"><Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" /><input value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} className="min-h-12 w-full rounded-xl bg-white py-3 pl-12 pr-4 text-sm font-medium text-slate-900 outline-none ring-2 ring-transparent focus:ring-teal-300" placeholder="Search by profession, condition, or keyword" aria-label="Search the directory" /></label>
              <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-400"><Search className="h-4 w-4" /> Search directory</button>
            </form>
          </div>
        </section>

        <div className="container max-w-6xl space-y-12 py-10 md:py-14">
          <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4" aria-label="Find Help choices">
            <Link href="/directory" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-300 hover:shadow-md"><Search className="h-7 w-7 text-teal-700" /><h2 className="mt-4 text-lg font-bold text-slate-950">Search the directory</h2><p className="mt-2 text-sm leading-6 text-slate-600">Browse professionals and organizations, then narrow by your needs.</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-teal-800">Open directory <ArrowRight className="h-4 w-4" /></span></Link>
            <Link href="/directory?type=Professional" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-300 hover:shadow-md"><Stethoscope className="h-7 w-7 text-teal-700" /><h2 className="mt-4 text-lg font-bold text-slate-950">Find a professional</h2><p className="mt-2 text-sm leading-6 text-slate-600">Start with the kind of professional or support role you are seeking.</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-teal-800">Browse professionals <ArrowRight className="h-4 w-4" /></span></Link>
            <Link href="/directory?type=Organization" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-300 hover:shadow-md"><Building2 className="h-7 w-7 text-teal-700" /><h2 className="mt-4 text-lg font-bold text-slate-950">Find an organization</h2><p className="mt-2 text-sm leading-6 text-slate-600">Look for local organizations, programs, and community-based support.</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-teal-800">Browse organizations <ArrowRight className="h-4 w-4" /></span></Link>
            <Link href="/start-with-your-situation" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-300 hover:shadow-md"><HeartHandshake className="h-7 w-7 text-teal-700" /><h2 className="mt-4 text-lg font-bold text-slate-950">Start with my situation</h2><p className="mt-2 text-sm leading-6 text-slate-600">Choose a broad situation before looking for services or resources.</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-teal-800">Start here <ArrowRight className="h-4 w-4" /></span></Link>
          </section>

          <section aria-labelledby="provider-types-heading">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">Provider type</p>
            <h2 id="provider-types-heading" className="mt-2 text-3xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>What kind of support are you looking for?</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{professionalTypes.map(([label, href]) => <Link key={href} href={href} className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm font-bold text-slate-800 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-950">{label}<ArrowRight className="h-4 w-4 text-teal-700 transition-transform group-hover:translate-x-1" /></Link>)}</div>
          </section>

          <section className="rounded-3xl border border-teal-100 bg-teal-50 p-6 md:p-8" aria-labelledby="region-heading">
            <div className="flex items-start gap-3"><Globe2 className="mt-1 h-6 w-6 text-teal-700" /><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">Location</p><h2 id="region-heading" className="mt-1 text-2xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Choose your country or region</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">Country and region filters narrow directory results. Availability, credentials, access features, and fit should always be confirmed directly with a listing.</p></div></div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{regions.map(([label, href]) => <Link key={href} href={href} className="rounded-xl border border-teal-100 bg-white px-4 py-3 text-sm font-bold text-teal-900 transition hover:bg-teal-100">{label}</Link>)}</div>
          </section>

          <section className="grid gap-5 md:grid-cols-[0.9fr_1.1fr]" aria-labelledby="contact-heading">
            <div className="rounded-3xl bg-slate-950 p-6 text-white md:p-8"><ClipboardList className="h-8 w-8 text-amber-200" /><h2 id="contact-heading" className="mt-5 text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Before you contact a listing</h2><p className="mt-3 text-sm leading-6 text-slate-200">Write down the service, access needs, location, timing, cost, and questions that matter to you. A directory listing is a starting point—not a guarantee of availability or an endorsement.</p><Link href="/tools/appointment-preparation" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-teal-900">Prepare questions <ArrowRight className="h-4 w-4" /></Link></div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8"><ShieldCheck className="h-8 w-8 text-teal-700" /><h2 className="mt-5 text-2xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Clear, respectful directory use</h2><ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600"><li>• Confirm that a listing is current before making a decision.</li><li>• Ask directly about access, communication, insurance, cost, waitlists, and referral requirements.</li><li>• Keep emergency and urgent needs separate from ordinary directory searches.</li></ul><Link href="/crisis-support" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-red-800 underline decoration-red-300 underline-offset-4">Open urgent support information <ArrowRight className="h-4 w-4" /></Link></div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

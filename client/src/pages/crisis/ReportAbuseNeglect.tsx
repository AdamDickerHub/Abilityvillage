import { useMemo, useRef, useState } from "react";
import { Link } from "wouter";
import { AlertTriangle, Building2, ExternalLink, FileText, Mail, MapPin, Phone, Printer, Search, ShieldAlert } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import SEO from "@/components/SEO";
import { MapView } from "@/components/Map";
import { apsReportingRecords, type ApsReportingRecord } from "@shared/apsReporting";

const letters = Array.from(new Set(apsReportingRecords.map(record => record.jurisdiction[0]))).sort();

export default function ReportAbuseNeglect() {
  const [query, setQuery] = useState("");
  const [letter, setLetter] = useState("all");
  const [zip, setZip] = useState("");
  const [zipMessage, setZipMessage] = useState("");
  const [mapReady, setMapReady] = useState(false);
  const selectedByZip = useRef<string | null>(null);

  const visibleRecords = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const activeCode = selectedByZip.current;
    return apsReportingRecords.filter(record => {
      const matchesQuery = !normalized || [record.jurisdiction, record.code, record.agency].some(value => value.toLowerCase().includes(normalized));
      const matchesLetter = letter === "all" || record.jurisdiction.startsWith(letter);
      const matchesZip = !activeCode || record.code === activeCode;
      return matchesQuery && matchesLetter && matchesZip;
    });
  }, [query, letter, zipMessage]);

  const findByZip = () => {
    const normalizedZip = zip.trim();
    selectedByZip.current = null;
    if (!/^\d{5}(?:-\d{4})?$/.test(normalizedZip)) {
      setZipMessage("Enter a valid 5-digit U.S. ZIP code, or choose a state below.");
      return;
    }
    if (!mapReady || !(window as unknown as { google?: any }).google) {
      setZipMessage("The secure ZIP lookup is still loading. Please try again in a moment, or choose a state below.");
      return;
    }
    setZipMessage("Looking up the state for this search only…");
    const geocoder = new (window as unknown as { google: any }).google.maps.Geocoder();
    geocoder.geocode({ address: `${normalizedZip}, USA` }, (results: any[], status: string) => {
      const firstResult = results?.[0];
      const component = firstResult?.address_components?.find((item: any) => item.types?.includes("administrative_area_level_1"));
      const code = component?.short_name as string | undefined;
      if (status === "OK" && code && apsReportingRecords.some(record => record.code === code)) {
        selectedByZip.current = code;
        setQuery("");
        setLetter("all");
        setZipMessage(`Showing the official reporting route for ${component.long_name}. Your ZIP code is not saved by Ability Village.`);
      } else {
        setZipMessage("We could not determine a state from that ZIP code. Choose a state below or use the national directory.");
      }
    });
  };

  const resetFilters = () => {
    selectedByZip.current = null;
    setQuery("");
    setLetter("all");
    setZip("");
    setZipMessage("");
  };

  return (
    <PageLayout
      title="Report Abuse or Neglect"
      subtitle="Find an official Adult Protective Services reporting route for every U.S. state and the District of Columbia. This guide is for reporting suspected adult abuse, neglect, self-neglect, or exploitation—not for immediate emergencies."
      heroColor="oklch(0.42 0.16 28)"
      accentColor="oklch(0.42 0.16 28)"
      badge="Safety & reporting guide"
      breadcrumb={[{ label: "Crisis Support", href: "/crisis-support" }]}
    >
      <SEO
        title="Report Adult Abuse or Neglect | Ability Village"
        description="Find official Adult Protective Services reporting contacts for all 50 states and DC, with clear emergency and privacy guidance."
        url="/crisis/report-abuse-neglect"
        breadcrumbs={[{ name: "Home", url: "/" }, { name: "Crisis Support", url: "/crisis-support" }, { name: "Report Abuse or Neglect", url: "/crisis/report-abuse-neglect" }]}
      />
      <style>{`@media print { header, footer, main > section:first-child, .reporting-controls, .reporting-print-hide, .fixed { display: none !important; } main { padding-top: 0 !important; } .aps-card { break-inside: avoid; } }`}</style>
      <MapView className="pointer-events-none fixed -z-10 h-px w-px overflow-hidden opacity-0" initialZoom={3} initialCenter={{ lat: 39.5, lng: -98.35 }} onMapReady={() => setMapReady(true)} />
      <div className="container space-y-8 py-10">
        <section className="rounded-2xl border border-red-200 bg-red-50 p-6">
          <div className="flex gap-3"><ShieldAlert className="mt-0.5 h-7 w-7 shrink-0 text-red-700" /><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-red-800">Immediate danger</p><h2 className="mt-1 text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Call 911 now if someone is in immediate danger or needs urgent medical care.</h2><p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">For emotional or suicide crisis support in the United States, call or text <a className="font-bold text-red-800 underline" href="tel:988">988</a>. Do not wait for an online form or a callback when safety is at risk.</p><div className="mt-4 flex flex-wrap gap-2"><a className="rounded-xl bg-red-700 px-4 py-2 text-sm font-bold text-white" href="tel:911">Call 911</a><a className="rounded-xl border border-red-300 bg-white px-4 py-2 text-sm font-bold text-red-800" href="tel:988">Call or text 988</a></div></div></div>
        </section>

        <section className="grid gap-5 lg:grid-cols-3">
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><AlertTriangle className="h-6 w-6 text-amber-700" /><h2 className="mt-3 text-xl font-bold text-slate-900">When to report</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">Report a reasonable concern about physical, emotional, sexual, or financial abuse; neglect or self-neglect; abandonment; unsafe living conditions; or exploitation. You do not need proof to ask the responsible agency how to report a concern.</p></article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><FileText className="h-6 w-6 text-teal-700" /><h2 className="mt-3 text-xl font-bold text-slate-900">What helps to share</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">Share only what you know: the person’s location, immediate safety concerns, what you observed, when it happened, and a safe way to contact you if you choose to provide one. Avoid posting private details publicly.</p></article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><Building2 className="h-6 w-6 text-blue-700" /><h2 className="mt-3 text-xl font-bold text-slate-900">Know the limits</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">Eligibility, reporting rules, confidentiality, and facility-versus-community responsibility differ by jurisdiction. Open the official agency source before acting; it has the controlling instructions.</p></article>
        </section>

        <section className="reporting-controls rounded-3xl border border-slate-200 bg-slate-50 p-5">
          <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">Official directory</p><h2 className="mt-1 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Find your state’s reporting route</h2><p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">State or ZIP searches are for finding a route only. Ability Village does not save the ZIP code you enter. A ZIP lookup is sent to the map provider only when you choose “Find my state.”</p></div><button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700"><Printer className="h-4 w-4" /> Print this directory</button></div>
          <div className="mt-5 grid gap-3 md:grid-cols-[1fr_auto]"><label className="sr-only" htmlFor="aps-zip">U.S. ZIP code</label><div className="relative"><MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input id="aps-zip" value={zip} onChange={event => setZip(event.target.value)} onKeyDown={event => { if (event.key === "Enter") findByZip(); }} inputMode="numeric" maxLength={10} placeholder="Enter a U.S. ZIP code" className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-3 text-sm text-slate-900" /></div><button onClick={findByZip} className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white"><Search className="h-4 w-4" /> Find my state</button></div>
          {zipMessage && <p role="status" className="mt-3 text-sm text-slate-700">{zipMessage}</p>}
          <div className="mt-5 flex flex-wrap gap-2"><input value={query} onChange={event => { selectedByZip.current = null; setQuery(event.target.value); setZipMessage(""); }} placeholder="Search state or agency" className="min-w-56 flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900" />{["all", ...letters].map(item => <button key={item} onClick={() => { selectedByZip.current = null; setLetter(item); setZipMessage(""); }} className={`rounded-lg px-3 py-2 text-sm font-bold ${letter === item ? "bg-slate-900 text-white" : "border border-slate-300 bg-white text-slate-700"}`}>{item === "all" ? "All states" : item}</button>)}<button onClick={resetFilters} className="text-sm font-bold text-teal-800 underline">Clear</button></div>
        </section>

        <p className="text-sm text-slate-600"><strong className="text-slate-900">{visibleRecords.length} official reporting route{visibleRecords.length === 1 ? "" : "s"}</strong> shown. Contacts are reviewed against the linked state or District agency source and display the verification date for each jurisdiction.</p>
        <section className="grid gap-4 lg:grid-cols-2">
          {visibleRecords.map(record => <ApsCard key={record.code} record={record} />)}
        </section>
        {visibleRecords.length === 0 && <section className="rounded-2xl border border-slate-200 bg-white p-8 text-center"><h2 className="text-xl font-bold text-slate-900">No matching state route found</h2><p className="mt-2 text-sm text-slate-600">Try a state name, its two-letter abbreviation, or use the official national <a href="https://www.napsa-now.org/help-in-your-area/" target="_blank" rel="noreferrer" className="font-bold text-teal-800 underline">Adult Protective Services directory</a>.</p></section>}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-600"><h2 className="text-xl font-bold text-slate-900">Important limitations</h2><p className="mt-2">This directory is a starting point and does not replace emergency services, legal advice, medical care, or the official reporting instructions. Agency programs can change. Before filing a report, use the official source linked on the selected card to confirm current eligibility, hours, confidentiality, language access, and facility-specific reporting procedures.</p><p className="mt-2">Last verification reflects an editorial review on the date shown, not a guarantee that a government program has not changed after that date.</p></section>
        <div className="reporting-print-hide flex flex-wrap gap-3"><Link href="/crisis-support" className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700">All crisis support guides</Link><Link href="/advocates" className="rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white">Advocacy & legal resources</Link></div>
      </div>
    </PageLayout>
  );
}

function ApsCard({ record }: { record: ApsReportingRecord }) {
  return <article className="aps-card rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-start justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">{record.code} · Last reviewed {record.lastVerified}</p><h2 className="mt-1 text-xl font-bold text-slate-900">{record.jurisdiction}</h2><p className="mt-1 text-sm font-medium text-slate-600">{record.agency}</p></div><a href={record.sourceUrl} target="_blank" rel="noreferrer" aria-label={`Open ${record.jurisdiction} official source`} className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:text-teal-800"><ExternalLink className="h-4 w-4" /></a></div><p className="mt-4 text-sm leading-relaxed text-slate-600">{record.scopeNote}</p><dl className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm"><div><dt className="font-bold text-slate-900">Official source</dt><dd><a href={record.sourceUrl} target="_blank" rel="noreferrer" className="font-medium text-teal-800 underline">Open {record.jurisdiction} agency guidance</a></dd></div>{record.phone && <div><dt className="font-bold text-slate-900">Reporting phone</dt><dd><a href={`tel:${record.phone.replace(/[^\d+]/g, "")}`} className="inline-flex items-center gap-1.5 font-medium text-teal-800 underline"><Phone className="h-3.5 w-3.5" />{record.phone}</a></dd></div>}{record.ttyOrRelay && <div><dt className="font-bold text-slate-900">TTY or relay</dt><dd className="text-slate-600">{record.ttyOrRelay}</dd></div>}{record.reportingEmail && <div><dt className="font-bold text-slate-900">Reporting email</dt><dd><a href={`mailto:${record.reportingEmail}`} className="inline-flex items-center gap-1.5 font-medium text-teal-800 underline"><Mail className="h-3.5 w-3.5" />{record.reportingEmail}</a></dd></div>}{record.onlineReportUrl && <div><dt className="font-bold text-slate-900">Online reporting</dt><dd><a href={record.onlineReportUrl} target="_blank" rel="noreferrer" className="font-medium text-teal-800 underline">Open official reporting portal</a></dd></div>}{record.localOfficeInfo && <div><dt className="font-bold text-slate-900">Local route</dt><dd className="text-slate-600">{record.localOfficeInfo}</dd></div>}</dl></article>;
}

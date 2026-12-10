import { Link } from "wouter";
import { BarChart3, ChevronLeft, Loader2, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { REGION_LABELS } from "@/data/listingMeta";

export default function AdminDirectoryCoverage() {
  const { user, loading } = useAuth();
  const isAdmin = user?.role === "admin";
  const report = trpc.directory.getCoverageReport.useQuery(undefined, {
    enabled: isAdmin,
    staleTime: 5 * 60_000,
  });

  if (loading) return <LoadingShell />;
  if (!isAdmin) return <AccessRequired />;

  const rows = report.data?.regions ?? [];
  return (
    <div className="min-h-screen bg-slate-50">
      <SEO title="Directory Coverage Report — Ability Village Admin" description="Aggregate Ability Village directory coverage report." noindex url="/admin/directory-coverage" />
      <Header />
      <main className="pb-16 pt-28">
        <div className="container max-w-6xl">
          <Link href="/admin" className="inline-flex items-center gap-1 text-sm font-bold text-teal-800 underline underline-offset-4"><ChevronLeft className="h-4 w-4" />Admin Dashboard</Link>
          <section className="mt-5 rounded-2xl bg-slate-950 p-7 text-white">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-200"><BarChart3 className="h-4 w-4" />Aggregate planning data</p>
                <h1 className="mt-2 font-serif text-3xl font-bold">Directory Coverage Report</h1>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-200">Use this report to prioritize source-URL enrichment, address review, outreach, and regional data-quality work. It contains aggregate counts only—no visitor, requester, or submitter data.</p>
              </div>
              <Link href="/directory" className="rounded-xl border border-white/35 px-4 py-3 text-sm font-bold text-white hover:bg-white/10">Open public directory</Link>
            </div>
            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Metric label="Published records" value={report.data?.total ?? 0} />
              <Metric label="Numbered addresses" value={report.data?.addressPresent ?? 0} />
              <Metric label="Retained source IDs" value={report.data?.sourceRecord ?? 0} />
              <Metric label="Public source-linked" value={report.data?.sourceLinked ?? 0} />
            </div>
          </section>

          <section className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 p-5">
              <h2 className="text-xl font-bold text-slate-950">Region breakdown</h2>
              <p className="mt-1 text-sm leading-6 text-slate-600">A numbered address is not displayed publicly as a street address unless it also retains a public source URL. A retained source ID is internal lineage data, not a publicly linkable source. Neither measure is a service rating or verification outcome.</p>
              {(report.data?.sourceLinked ?? 0) === 0 && !report.isLoading && <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm leading-6 text-amber-950">The current imported records retain internal source identifiers but no public source URLs. The public directory correctly withholds street-address and distance presentation until public provenance links are added.</p>}
            </div>
            {report.isLoading ? <div className="flex justify-center py-16"><Loader2 className="h-7 w-7 animate-spin text-teal-700" /></div> : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[55rem] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600"><tr><th className="px-5 py-3">Coverage region</th><th className="px-5 py-3 text-right">Total</th><th className="px-5 py-3 text-right">Professionals</th><th className="px-5 py-3 text-right">Organizations</th><th className="px-5 py-3 text-right">Numbered addresses</th><th className="px-5 py-3 text-right">Source IDs</th><th className="px-5 py-3 text-right">Public source links</th></tr></thead>
                  <tbody>{rows.map(row => <tr key={row.region} className="border-t border-slate-100 text-slate-700"><td className="px-5 py-4 font-bold text-slate-950">{REGION_LABELS[row.region as keyof typeof REGION_LABELS]?.label ?? row.region}</td><td className="px-5 py-4 text-right font-semibold">{row.total.toLocaleString()}</td><td className="px-5 py-4 text-right">{row.professionals.toLocaleString()}</td><td className="px-5 py-4 text-right">{row.organizations.toLocaleString()}</td><td className="px-5 py-4 text-right">{row.addressPresent.toLocaleString()}</td><td className="px-5 py-4 text-right">{row.sourceRecord.toLocaleString()}</td><td className="px-5 py-4 text-right font-bold text-teal-800">{row.sourceLinked.toLocaleString()}</td></tr>)}</tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return <div className="rounded-xl border border-white/15 bg-white/10 p-4"><p className="text-2xl font-bold">{value.toLocaleString()}</p><p className="text-xs font-bold uppercase tracking-wide text-slate-300">{label}</p></div>;
}

function LoadingShell() {
  return <div className="min-h-screen bg-slate-50"><Header /><main className="flex min-h-[70vh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-teal-700" /></main><Footer /></div>;
}

function AccessRequired() {
  return <div className="min-h-screen bg-slate-50"><SEO title="Directory Coverage — Administrator Access Required" noindex /><Header /><main className="container max-w-3xl py-32"><section className="rounded-2xl border border-amber-200 bg-amber-50 p-7"><ShieldCheck className="h-7 w-7 text-amber-800" /><h1 className="mt-3 font-serif text-3xl font-bold text-slate-950">Administrator access required</h1><p className="mt-3 text-sm leading-6 text-slate-700">The directory coverage report is an internal planning surface.</p><Link href="/directory" className="mt-5 inline-flex rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white">Open public directory</Link></section></main><Footer /></div>;
}

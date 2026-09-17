import { useState } from "react";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight, Loader2, Search, ShieldCheck, Users, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";

const PAGE_SIZE = 25;

function supporterTypeLabel(value: string) {
  return value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function signedDate(value: Date | string) {
  return new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

export default function AdminPetitionSupporters() {
  const { user, loading } = useAuth();
  const isAdmin = user?.role === "admin";
  const [searchDraft, setSearchDraft] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const signatures = trpc.dentalAccess.adminListSignatures.useQuery(
    { page, pageSize: PAGE_SIZE, search: search || undefined },
    { enabled: isAdmin },
  );

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPage(0);
    setSearch(searchDraft.trim());
  };
  const clearSearch = () => {
    setSearchDraft("");
    setSearch("");
    setPage(0);
  };

  if (loading) return <div className="min-h-screen bg-slate-50"><Header /><main className="flex min-h-[60vh] items-center justify-center pt-24"><Loader2 className="h-8 w-8 animate-spin text-teal-700" /></main><Footer /></div>;
  if (!isAdmin) return <div className="min-h-screen bg-slate-50"><SEO title="Petition Supporters — Administrator Access Required" noindex /><Header /><main className="container max-w-3xl pb-20 pt-32"><section className="rounded-2xl border border-amber-200 bg-amber-50 p-7"><ShieldCheck className="h-7 w-7 text-amber-800" /><h1 className="mt-3 font-serif text-3xl font-bold text-slate-950">Administrator access required</h1><p className="mt-3 text-sm leading-6 text-slate-700">Dental Access petition supporter details are private and available only to Ability Village administrators.</p><Link href="/" className="mt-5 inline-flex rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800">Return home</Link></section></main><Footer /></div>;

  const total = signatures.data?.total ?? 0;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const items = signatures.data?.items ?? [];

  return <div className="min-h-screen bg-slate-50"><SEO title="Dental Petition Supporters — Ability Village Admin" description="Private Ability Village administrator list of Dental Access petition supporters." url="/admin/petition-supporters" noindex /><Header /><main className="pb-16 pt-28"><div className="container max-w-7xl">
    <Link href="/admin" className="inline-flex items-center gap-1 text-sm font-bold text-teal-800 underline underline-offset-4 hover:text-teal-950"><ChevronLeft className="h-4 w-4" />Admin Dashboard</Link>
    <section className="mt-5 rounded-2xl bg-slate-950 px-6 py-8 text-white sm:px-8"><div className="flex flex-wrap items-start justify-between gap-5"><div><p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-200"><ShieldCheck className="h-4 w-4" />Administrator-only records</p><h1 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">Dental Petition Supporters</h1><p className="mt-3 max-w-3xl text-sm leading-6 text-slate-200">A private, searchable list of people who signed the Dental Access for Every Ability petition. The public campaign shows only the aggregate count.</p></div><div className="min-w-36 rounded-xl border border-teal-200/25 bg-white/10 p-4"><p className="text-xs font-bold uppercase tracking-wide text-teal-100">Total supporters</p><p aria-live="polite" className="mt-1 text-3xl font-bold">{signatures.isLoading ? "—" : total.toLocaleString()}</p></div></div></section>

    <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex flex-wrap items-end justify-between gap-4"><div><h2 className="text-xl font-bold text-slate-950">Supporter list</h2><p className="mt-1 text-sm leading-6 text-slate-600">Search names, email addresses, countries, or states/provinces. The email hash and all signer details remain unavailable outside this administrator workspace.</p></div><Link href="/petiton_for_dental_care" className="text-sm font-bold text-teal-800 underline underline-offset-4 hover:text-teal-950">View public petition</Link></div>
      <form onSubmit={submitSearch} className="mt-5 flex flex-col gap-3 sm:flex-row"><label className="sr-only" htmlFor="petition-supporter-search">Search supporters</label><div className="relative min-w-0 flex-1"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" /><input id="petition-supporter-search" value={searchDraft} onChange={(event) => setSearchDraft(event.target.value)} placeholder="Search supporter name, email, country, or state" className="min-h-11 w-full rounded-xl border border-slate-300 py-2 pl-10 pr-10 text-sm text-slate-950 outline-none focus:border-teal-700 focus:ring-4 focus:ring-teal-100" />{searchDraft && <button type="button" onClick={() => setSearchDraft("")} className="absolute right-2 top-1/2 rounded-md p-1 text-slate-500 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700" aria-label="Clear search text"><X className="h-4 w-4" /></button>}</div><button type="submit" className="min-h-11 rounded-xl bg-teal-700 px-5 py-2 text-sm font-bold text-white hover:bg-teal-800">Search</button>{search && <button type="button" onClick={clearSearch} className="min-h-11 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50">Clear filter</button>}</form>
      <div className="mt-4 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 text-sm leading-6 text-slate-800"><ShieldCheck className="mr-2 inline h-4 w-4 text-amber-900" /><strong>Private information:</strong> use these records only for the campaign’s legitimate administration. Do not publish, share, or add supporters to other communications without appropriate permission.</div>

      {signatures.isLoading || signatures.isFetching ? <div className="flex items-center justify-center gap-3 py-16 text-sm font-medium text-slate-600"><Loader2 className="h-5 w-5 animate-spin text-teal-700" />Loading private supporter records…</div> : items.length === 0 ? <div className="py-16 text-center"><Users className="mx-auto h-10 w-10 text-slate-300" /><h3 className="mt-4 text-lg font-bold text-slate-800">{search ? "No supporters match that search" : "No supporters have signed yet"}</h3><p className="mt-2 text-sm text-slate-600">{search ? "Try a different name, email address, location, or clear the filter." : "New signatures will appear here automatically after they are submitted."}</p></div> : <>
        <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200"><table className="min-w-full text-left text-sm"><caption className="sr-only">Private Dental Access petition supporter records</caption><thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-600"><tr><th className="px-4 py-3 font-bold">Supporter</th><th className="px-4 py-3 font-bold">Supporter type</th><th className="px-4 py-3 font-bold">Location</th><th className="px-4 py-3 font-bold">Signed</th></tr></thead><tbody>{items.map((signature) => <tr key={signature.id} className="border-t border-slate-100 align-top"><td className="px-4 py-4"><p className="font-bold text-slate-950">{signature.fullName}</p><a className="mt-0.5 inline-block text-xs text-teal-800 underline underline-offset-2 hover:text-teal-950" href={`mailto:${signature.email}`}>{signature.email}</a></td><td className="px-4 py-4 text-slate-700">{supporterTypeLabel(signature.supporterType)}</td><td className="px-4 py-4 text-slate-700">{[signature.stateProvince, signature.country].filter(Boolean).join(", ") || "Not provided"}</td><td className="whitespace-nowrap px-4 py-4 text-slate-700">{signedDate(signature.createdAt)}</td></tr>)}</tbody></table></div>
        <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between"><p className="text-sm text-slate-600">Showing {page * PAGE_SIZE + 1}–{Math.min((page + 1) * PAGE_SIZE, total)} of {total.toLocaleString()} {total === 1 ? "supporter" : "supporters"}{search ? ` matching “${search}”` : ""}.</p><div className="flex items-center gap-2"><button type="button" onClick={() => setPage((current) => Math.max(0, current - 1))} disabled={page === 0} className="inline-flex min-h-10 items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-45 hover:bg-slate-50"><ChevronLeft className="h-4 w-4" />Previous</button><span className="min-w-20 text-center text-xs font-bold text-slate-600">Page {page + 1} of {pageCount}</span><button type="button" onClick={() => setPage((current) => Math.min(pageCount - 1, current + 1))} disabled={page >= pageCount - 1} className="inline-flex min-h-10 items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-45 hover:bg-slate-50">Next<ChevronRight className="h-4 w-4" /></button></div></div>
      </>}
    </section>
  </div></main><Footer /></div>;
}

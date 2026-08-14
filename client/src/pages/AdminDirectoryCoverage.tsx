import { useMemo, useState } from "react";
import { Link } from "wouter";
import { AlertCircle, ArrowLeft, BadgeCheck, Building2, ExternalLink, Loader2, MapPin, ShieldCheck, Target, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";

const REGION_LABELS: Record<string, string> = {
  usa: "United States",
  canada: "Canada",
  uk: "United Kingdom",
  europe: "Europe",
  africa: "Africa",
  "south-america": "South America",
  "middle-east": "Middle East",
  "asia-pacific": "Asia-Pacific",
  "central-america": "Central America",
  caribbean: "Caribbean",
};

type ReviewCondition = "cerebral-palsy" | "down-syndrome";

const OUTREACH_TARGETS = [
  { condition: "FASD", name: "FASD United", region: "United States", url: "https://fasdunited.org/", note: "National education, advocacy, and community partner prospect." },
  { condition: "FASD", name: "National FASD", region: "United Kingdom", url: "https://nationalfasd.org.uk/", note: "UK-wide family resource and systems-awareness prospect." },
  { condition: "PTSD", name: "National Center for PTSD", region: "United States", url: "https://www.ptsd.va.gov/", note: "VA evidence-based treatment and provider-resource prospect." },
  { condition: "PTSD", name: "PTSD UK", region: "United Kingdom", url: "https://www.ptsduk.org/", note: "UK-focused public education and support-resource prospect." },
] as const;

export default function AdminDirectoryCoverage() {
  const { user, loading, isAuthenticated } = useAuth();
  const [reviewCondition, setReviewCondition] = useState<ReviewCondition>("cerebral-palsy");
  const [reasonByListing, setReasonByListing] = useState<Record<number, string>>({});
  const utils = trpc.useUtils();

  const { data: coverage, isLoading: coverageLoading } = trpc.directory.getPriorityCoverage.useQuery(undefined, {
    enabled: isAuthenticated && user?.role === "admin",
  });
  const { data: candidates, isLoading: candidatesLoading } = trpc.directory.getClassificationCandidates.useQuery(
    { condition: reviewCondition },
    { enabled: isAuthenticated && user?.role === "admin" }
  );
  const reclassify = trpc.directory.reclassifyVerifiedListing.useMutation({
    onSuccess: async () => {
      await Promise.all([
        utils.directory.getPriorityCoverage.invalidate(),
        utils.directory.getClassificationCandidates.invalidate(),
      ]);
    },
  });

  const totalGap = useMemo(
    () => (coverage ?? []).reduce((sum, priority) => sum + priority.regions.reduce((regionSum, region) => regionSum + region.gap, 0), 0),
    [coverage]
  );

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-teal-600" /></div>;
  }

  if (!isAuthenticated || user?.role !== "admin") {
    return (
      <div className="min-h-screen flex flex-col bg-stone-50">
        <Header />
        <main className="flex-1 pt-24 flex items-center justify-center px-4">
          <div className="max-w-md text-center rounded-2xl bg-white border border-red-100 shadow-sm p-8">
            <AlertCircle className="h-11 w-11 mx-auto text-red-500 mb-4" />
            <h1 className="font-bold text-xl text-gray-900">Admin access required</h1>
            <p className="mt-2 text-sm text-gray-600">Directory coverage targets and review records are available only to Ability Village administrators.</p>
            <Link href="/" className="inline-flex mt-5 text-sm font-semibold text-teal-700 hover:text-teal-900">Return home</Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      <SEO title="Directory Coverage Targets — Admin" description="Administrator-only directory coverage targets and listing review workflow." url="/admin/directory-coverage" noindex />
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="bg-slate-950 px-4 py-10">
          <div className="max-w-6xl mx-auto">
            <Link href="/admin" className="inline-flex items-center gap-2 text-sm text-teal-200 hover:text-white transition-colors">
              <ArrowLeft className="h-4 w-4" /> Admin Dashboard
            </Link>
            <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-teal-400/10 px-3 py-1 text-xs font-semibold text-teal-200"><Target className="h-3.5 w-3.5" /> Directory coverage operations</div>
                <h1 className="mt-3 font-bold text-3xl text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Priority Coverage Targets</h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">Track professional coverage by region, prioritize verified outreach, and review classification changes with a permanent reason record.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white">
                <div className="text-xs uppercase tracking-wider text-slate-400">Remaining regional target gap</div>
                <div className="mt-1 text-3xl font-bold text-amber-300">{coverageLoading ? "—" : totalGap}</div>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 py-9 space-y-9">
          <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <div className="flex gap-3">
              <ShieldCheck className="h-5 w-5 mt-0.5 shrink-0 text-amber-700" />
              <div>
                <h2 className="font-bold text-amber-950">Verified outreach priorities: FASD and PTSD</h2>
                <p className="mt-1 text-sm leading-relaxed text-amber-900">Use the back-office outreach brief to contact official organizations and invite verified referral or provider information. No profile is created or published until it completes the existing approval process.</p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden" aria-labelledby="outreach-heading">
            <div className="p-5 border-b border-gray-100">
              <h2 id="outreach-heading" className="font-bold text-2xl text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Verified outreach queue</h2>
              <p className="mt-1 text-sm leading-relaxed text-gray-600">These official organization sources are outreach prospects, not published listings. Confirm referral suitability, service area, and contact permission before creating a submission or profile.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-100">
              {OUTREACH_TARGETS.map(target => (
                <article key={target.name} className="p-5">
                  <div className="flex items-center justify-between gap-3"><span className="rounded-full bg-teal-50 border border-teal-100 px-2.5 py-1 text-xs font-semibold text-teal-800">{target.condition}</span><span className="text-xs text-gray-500">{target.region}</span></div>
                  <h3 className="mt-3 font-bold text-gray-950">{target.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">{target.note}</p>
                  <a href={target.url} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:text-teal-900"><ExternalLink className="h-4 w-4" /> Open official source</a>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="coverage-heading">
            <div className="flex items-end justify-between gap-4 mb-4">
              <div>
                <h2 id="coverage-heading" className="font-bold text-2xl text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Regional professional targets</h2>
                <p className="mt-1 text-sm text-gray-600">The operating target is 10 professional matches per priority condition and covered world region.</p>
              </div>
            </div>
            {coverageLoading ? (
              <div className="rounded-2xl border bg-white p-14 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-teal-600" /></div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {(coverage ?? []).map(priority => (
                  <article key={priority.key} className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
                    <div className="p-5 border-b border-gray-100 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-bold text-gray-950">{priority.label}</h3>
                        <p className="mt-1 text-xs text-gray-500">{priority.totalProfessionalMatches} professional match{priority.totalProfessionalMatches === 1 ? "" : "es"} across {priority.totalMatches} total condition matches</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-teal-50 border border-teal-100 px-2.5 py-1 text-xs font-semibold text-teal-800">Target: {priority.targetPerRegion}/region</span>
                    </div>
                    <div className="divide-y divide-gray-100">
                      {priority.regions.map(region => (
                        <div key={region.region} className="flex items-center justify-between gap-3 px-5 py-2.5 text-sm">
                          <span className="text-gray-700">{REGION_LABELS[region.region] ?? region.region}</span>
                          <span className={region.gap > 0 ? "font-semibold text-amber-700" : "font-semibold text-emerald-700"}>
                            {region.professionalCount}/{region.target} {region.gap > 0 ? `· gap ${region.gap}` : "· on target"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden" aria-labelledby="classification-heading">
            <div className="p-5 border-b border-gray-100">
              <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <h2 id="classification-heading" className="font-bold text-2xl text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Verified listing classification review</h2>
                  <p className="mt-1 max-w-3xl text-sm leading-relaxed text-gray-600">Only verified matching records are eligible. Reclassifying a record never publishes a new profile and always saves the previous type, reviewer, and required evidence note.</p>
                </div>
                <div className="flex rounded-xl border border-gray-200 p-1 bg-gray-50">
                  {([
                    ["cerebral-palsy", "Cerebral Palsy"],
                    ["down-syndrome", "Down Syndrome"],
                  ] as const).map(([value, label]) => (
                    <button key={value} onClick={() => setReviewCondition(value)} className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${reviewCondition === value ? "bg-teal-600 text-white" : "text-gray-600 hover:bg-white"}`}>{label}</button>
                  ))}
                </div>
              </div>
            </div>

            {candidatesLoading ? <div className="p-12 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-teal-600" /></div> : !candidates?.length ? (
              <div className="p-12 text-center">
                <BadgeCheck className="h-9 w-9 mx-auto text-emerald-600" />
                <h3 className="mt-3 font-bold text-gray-900">No verified review candidates</h3>
                <p className="mt-1 text-sm text-gray-600">There are no verified matching records currently classified as organizations or unspecified listings for this condition.</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {candidates.map(listing => {
                  const reason = reasonByListing[listing.id] ?? "";
                  return (
                    <article key={listing.id} className="p-5">
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap"><h3 className="font-bold text-gray-950">{listing.name}</h3><span className="rounded-full bg-emerald-50 border border-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">Verified</span><span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">Current: {listing.type || "Unspecified"}</span></div>
                          <p className="mt-1 flex items-center gap-1 text-xs text-gray-500"><MapPin className="h-3.5 w-3.5" /> {[listing.city, listing.state, listing.country].filter(Boolean).join(", ")}</p>
                          {listing.description && <p className="mt-3 max-w-3xl text-sm leading-relaxed text-gray-600">{listing.description}</p>}
                          {listing.website && <a href={listing.website} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-900"><ExternalLink className="h-3.5 w-3.5" /> Review public site</a>}
                        </div>
                        <div className="shrink-0 flex items-center gap-2 text-xs text-gray-500"><Building2 className="h-4 w-4" /> ID {listing.id}</div>
                      </div>
                      <div className="mt-4 flex flex-col gap-3 md:flex-row">
                        <textarea value={reason} onChange={event => setReasonByListing(current => ({ ...current, [listing.id]: event.target.value }))} rows={2} placeholder="Required evidence note: explain why this verified listing is a professional provider (20–1,000 characters)." className="flex-1 rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
                        <button onClick={() => reclassify.mutate({ listingId: listing.id, condition: reviewCondition === "cerebral-palsy" ? "Cerebral Palsy" : "Down Syndrome", reason })} disabled={reason.trim().length < 20 || reclassify.isPending} className="self-end md:self-stretch inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50 hover:bg-teal-800 transition-colors">
                          {reclassify.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Users className="h-4 w-4" />} Mark Professional
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

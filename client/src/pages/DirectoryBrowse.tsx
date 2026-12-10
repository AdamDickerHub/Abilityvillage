import { Link, useSearch } from "wouter";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import NotFound from "@/pages/NotFound";
import { trpc } from "@/lib/trpc";
import {
  DIRECTORY_BROWSE_BY_SLUG, DIRECTORY_BROWSE_PAGES, MIN_BROWSE_STATE_LISTINGS, STATE_BY_SLUG, browsePath, displayName, listingPath, resolveUsState,
} from "@shared/directoryPages";

const PAGE_SIZE = 24;
const SITE = "https://abilityvillage.com";

export default function DirectoryBrowse({ slug, state: stateParam }: { slug: string; state?: string }) {
  const page = DIRECTORY_BROWSE_BY_SLUG.get(slug);
  const state = stateParam ? STATE_BY_SLUG.get(stateParam) ?? null : null;
  const search = useSearch();
  const pageNumber = Math.min(Math.max(Number(new URLSearchParams(search).get("page")) || 1, 1), 200);

  const filter = page?.filter ?? {};
  const results = trpc.directory.search.useQuery(
    { ...filter, ...(state ? { region: "usa", state: state.code } : {}), limit: PAGE_SIZE, offset: (pageNumber - 1) * PAGE_SIZE },
    { enabled: Boolean(page) && (!stateParam || Boolean(state)) },
  );
  const counts = trpc.directory.getFilterCounts.useQuery(filter, { enabled: Boolean(page) && (!stateParam || Boolean(state)) });

  if (!page || (stateParam && !state)) return <NotFound />;

  const total = results.data?.total ?? 0;
  type BrowseListing = { id: number; name: string; category: string | null; city: string | null; state: string | null; phone: string | null; conditions: string[] };
  const listings: BrowseListing[] = results.data?.results ?? [];
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const where = state ? ` in ${state.name}` : "";
  const base = browsePath(page.slug, state?.name);
  const url = pageNumber > 1 ? `${base}?page=${pageNumber}` : base;

  const stateCounts = Object.entries(counts.data?.state?.values ?? {})
    .filter(([key, count]) => key.startsWith("usa:") && count >= MIN_BROWSE_STATE_LISTINGS)
    .map(([key, count]) => ({ name: key.slice(4), count, resolved: resolveUsState(key.slice(4)) }))
    .filter(item => item.resolved)
    .sort((a, b) => a.name.localeCompare(b.name));

  const title = `${page.label}${where}${state ? "" : " for disabilities & special needs"}${pageNumber > 1 ? ` – page ${pageNumber}` : ""}`;
  const description = results.isFetched
    ? `${total.toLocaleString()} ${page.noun}${where} listed on Ability Village. ${page.intro}`.slice(0, 300)
    : `${page.label}${where} listed on Ability Village. ${page.intro}`;
  const directoryHref = `/directory?${new URLSearchParams({
    ...(filter.type ? { type: filter.type } : {}),
    ...(filter.professionalGroup ? { group: filter.professionalGroup } : {}),
    ...(filter.profession ? { profession: filter.profession } : {}),
    ...(filter.category ? { category: filter.category } : {}),
    ...(state ? { region: "usa", state: state.code } : {}),
  }).toString()}`;

  const breadcrumbs = [
    { name: "Directory", url: "/directory" },
    { name: page.label, url: browsePath(page.slug) },
    ...(state ? [{ name: state.name, url: base }] : []),
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${page.label}${where}`,
    description,
    url: `${SITE}${url}`,
    ...(listings.length ? {
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: total,
        itemListElement: listings.map((listing, index) => ({
          "@type": "ListItem",
          position: (pageNumber - 1) * PAGE_SIZE + index + 1,
          url: `${SITE}${listingPath(listing)}`,
          name: displayName(listing.name),
        })),
      },
    } : {}),
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <Header />
      <SEO title={title} description={description} url={url} breadcrumbs={breadcrumbs} jsonLd={jsonLd} noindex={pageNumber > 1 || (results.isFetched && total === 0)} followLinks />
      <main className="pt-28 pb-16">
        <section className="bg-teal-950 py-12 text-white">
          <div className="container max-w-6xl">
            <nav aria-label="Breadcrumb" className="text-sm text-teal-200">
              <Link href="/directory" className="hover:underline">Directory</Link>
              {state && <> <span aria-hidden>›</span> <Link href={browsePath(page.slug)} className="hover:underline">{page.label}</Link></>}
            </nav>
            <h1 className="mt-3 text-3xl font-bold md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>{page.label}{where}</h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-teal-100">{page.intro}</p>
            <p className="mt-3 text-teal-200">{results.isFetched ? `${total.toLocaleString()} ${total === 1 ? "listing" : "listings"}${where}` : "Loading listings…"}</p>
            <Link href={directoryHref} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-400 px-5 py-3 font-semibold text-slate-950 hover:bg-orange-300">
              Filter by insurance, condition or distance <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>

        <div className="container max-w-6xl py-10">
          {listings.length > 0 ? (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {listings.map(listing => (
                <li key={listing.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">{listing.category}</p>
                  <h2 className="mt-1 text-lg font-semibold leading-snug text-slate-900">
                    <Link href={listingPath(listing)} className="hover:text-teal-800 hover:underline">{displayName(listing.name)}</Link>
                  </h2>
                  {(listing.city || listing.state) && <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-600"><MapPin className="h-4 w-4 shrink-0 text-teal-700" aria-hidden />{[listing.city, listing.state].filter(Boolean).join(", ")}</p>}
                  {listing.phone && <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600"><Phone className="h-4 w-4 shrink-0 text-teal-700" aria-hidden />{listing.phone}</p>}
                  {listing.conditions?.length > 0 && <p className="mt-2 line-clamp-2 text-sm text-slate-500">Supports {listing.conditions.slice(0, 4).join(", ")}</p>}
                  <Link href={listingPath(listing)} className="mt-auto pt-4 text-sm font-semibold text-teal-800 hover:underline">View details</Link>
                </li>
              ))}
            </ul>
          ) : results.isFetched ? (
            <p className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-600">No {page.noun}{where} are listed yet. <Link href="/directory" className="font-medium text-teal-800 hover:underline">Search the whole directory</Link>.</p>
          ) : null}

          {totalPages > 1 && (
            <nav aria-label="Pages" className="mt-8 flex flex-wrap items-center gap-3">
              {pageNumber > 1 && <Link href={pageNumber === 2 ? base : `${base}?page=${pageNumber - 1}`} rel="prev" className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-medium text-slate-800 hover:border-teal-500">← Previous</Link>}
              <span className="text-sm text-slate-600">Page {pageNumber} of {totalPages}</span>
              {pageNumber < totalPages && <Link href={`${base}?page=${pageNumber + 1}`} rel="next" className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-medium text-slate-800 hover:border-teal-500">Next →</Link>}
            </nav>
          )}

          {stateCounts.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>{page.label} by state</h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3 lg:grid-cols-4">
                {stateCounts.map(item => (
                  <li key={item.name}>
                    <Link href={browsePath(page.slug, item.name)} aria-current={state?.name === item.resolved!.name ? "page" : undefined} className="text-teal-800 hover:underline aria-[current=page]:font-bold">
                      {item.name} <span className="text-slate-500">({item.count.toLocaleString()})</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-12">
            <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Other kinds of support{where}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {DIRECTORY_BROWSE_PAGES.filter(other => other.slug !== page.slug).map(other => (
                <li key={other.slug}><Link href={browsePath(other.slug, state?.name)} className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:border-teal-500 hover:text-teal-800">{other.label}</Link></li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

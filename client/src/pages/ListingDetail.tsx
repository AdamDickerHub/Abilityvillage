import { Link } from "wouter";
import { ArrowRight, BadgeCheck, ExternalLink, Globe, MapPin, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import NotFound from "@/pages/NotFound";
import { trpc } from "@/lib/trpc";
import { DIRECTORY_BROWSE_PAGES, browsePath, displayName, listingIdFromParam, listingPath, resolveUsState } from "@shared/directoryPages";

const SITE = "https://abilityvillage.com";

function safeWebsite(value: string | null | undefined): string | null {
  if (!value) return null;
  const withScheme = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(withScheme);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

const unique = (values: string[] | undefined) => Array.from(new Set((values ?? []).map(value => String(value).trim()).filter(Boolean)));

/** Best browse page for this listing: an exact profession/category match, else professionals or organizations. */
function browsePageFor(listing: { type: string | null; category: string | null; specialties: string[] }) {
  if (listing.type === "Organization") return DIRECTORY_BROWSE_PAGES.find(page => page.slug === "organizations")!;
  const haystack = [listing.category, ...listing.specialties].filter(Boolean).map(value => String(value).toLowerCase());
  return DIRECTORY_BROWSE_PAGES.find(page => {
    const term = (page.filter.category ?? page.filter.profession ?? "").toLowerCase();
    return term && haystack.some(value => value === term || value.includes(term));
  }) ?? null;
}

export default function ListingDetail({ idSlug }: { idSlug: string }) {
  const id = listingIdFromParam(idSlug);
  const query = trpc.directory.getListingPage.useQuery({ id: id ?? 0 }, { enabled: id !== null });

  if (id === null || (query.isFetched && !query.data)) return <NotFound />;
  const listing = query.data;
  if (!listing) {
    return <div className="min-h-screen bg-stone-50"><Header /><main className="pt-28 pb-16"><div className="container max-w-4xl py-20 text-slate-500">Loading listing…</div></main><Footer /></div>;
  }

  const usState = listing.country && /united states|^usa?$/i.test(listing.country) ? resolveUsState(listing.state) : null;
  const place = [listing.city, usState?.name ?? listing.state].filter(Boolean).join(", ");
  const kind = listing.type === "Organization" ? "organization" : (listing.category ?? "provider");
  const specialties = unique(listing.specialties);
  const services = unique(listing.services);
  const conditions = unique(listing.conditions);
  const insurance = unique(listing.insurance);
  const languages = unique(listing.languages);
  const website = safeWebsite(listing.website);
  const canonical = listingPath(listing);
  const browse = browsePageFor({ type: listing.type, category: listing.category, specialties });
  const stateBrowseHref = browse ? browsePath(browse.slug, usState?.name) : null;

  const name = displayName(listing.name);
  const shortPlace = [listing.city, usState?.code ?? listing.state].filter(Boolean).join(", ");
  const title = `${name}${shortPlace ? `, ${shortPlace}` : ""}`;
  const descriptionParts = [
    `${name} is ${/^[aeiou]/i.test(kind) ? "an" : "a"} ${kind.toLowerCase()}${place ? ` in ${place}` : ""}.`,
    conditions.length ? `Supports ${conditions.slice(0, 3).join(", ")}.` : "",
    insurance.length ? `Accepts ${insurance.slice(0, 3).join(", ")}.` : "",
    "Contact details and similar disability support nearby on Ability Village.",
  ];
  const description = descriptionParts.filter(Boolean).join(" ");

  const isOrg = listing.type === "Organization";
  const schemaType = isOrg ? "Organization" : /dent/i.test(`${listing.category} ${specialties.join(" ")}`) ? "Dentist" : "MedicalBusiness";
  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": schemaType,
    "@id": `${SITE}${canonical}#listing`,
    name: listing.name,
    url: website ?? `${SITE}${canonical}`,
    mainEntityOfPage: `${SITE}${canonical}`,
    ...(listing.description ? { description: listing.description.slice(0, 500) } : {}),
    ...(listing.phone ? { telephone: listing.phone } : {}),
    ...(listing.address || listing.city || listing.state ? {
      address: {
        "@type": "PostalAddress",
        ...(listing.address ? { streetAddress: listing.address } : {}),
        ...(listing.city ? { addressLocality: listing.city } : {}),
        ...(usState?.code || listing.state ? { addressRegion: usState?.code ?? listing.state } : {}),
        ...(listing.country ? { addressCountry: usState ? "US" : listing.country } : {}),
      },
    } : {}),
    ...(place ? { areaServed: place } : {}),
    ...(specialties.length && !isOrg ? { medicalSpecialty: specialties.slice(0, 5) } : {}),
    ...(languages.length ? { knowsLanguage: languages } : {}),
    ...(insurance.length && !isOrg ? { paymentAccepted: insurance.join(", ") } : {}),
  };

  const breadcrumbs = [
    { name: "Directory", url: "/directory" },
    ...(browse ? [{ name: browse.label, url: browsePath(browse.slug) }] : []),
    ...(browse && usState ? [{ name: usState.name, url: browsePath(browse.slug, usState.name) }] : []),
    { name, url: canonical },
  ];

  const Section = ({ heading, items, hrefFor }: { heading: string; items: string[]; hrefFor?: (item: string) => string }) => items.length === 0 ? null : (
    <section className="mt-8">
      <h2 className="text-lg font-semibold text-slate-900">{heading}</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.slice(0, 40).map(item => <li key={item}>{hrefFor
          ? <Link href={hrefFor(item)} className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700 hover:border-teal-500 hover:text-teal-800">{item}</Link>
          : <span className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700">{item}</span>}</li>)}
      </ul>
    </section>
  );

  return (
    <div className="min-h-screen bg-stone-50">
      <Header />
      <SEO title={title} description={description} url={canonical} breadcrumbs={breadcrumbs} jsonLd={jsonLd} noindex={!listing.indexable} />
      <main className="pt-28 pb-16">
        <div className="container max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
            <ol className="flex flex-wrap items-center gap-1">
              <li><Link href="/directory" className="hover:text-teal-800 hover:underline">Directory</Link></li>
              {breadcrumbs.slice(1, -1).map(crumb => <li key={crumb.url} className="flex items-center gap-1"><span aria-hidden>›</span><Link href={crumb.url} className="hover:text-teal-800 hover:underline">{crumb.name}</Link></li>)}
            </ol>
          </nav>

          <article className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">{isOrg ? "Organization" : listing.category ?? "Professional"}</p>
            <h1 className="mt-2 flex flex-wrap items-center gap-2 text-3xl font-bold text-slate-900 sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              {name}
              {listing.verified && <BadgeCheck className="h-6 w-6 text-teal-600" aria-label="Verified listing" />}
            </h1>
            {place && <p className="mt-2 flex items-center gap-1.5 text-slate-600"><MapPin className="h-4 w-4 shrink-0 text-teal-700" aria-hidden />{place}</p>}

            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              {listing.address && <div><dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Address</dt><dd className="mt-1 text-slate-800">{listing.address}</dd></div>}
              {listing.phone && <div><dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Phone</dt><dd className="mt-1"><a href={`tel:${listing.phone.replace(/[^\d+]/g, "")}`} className="inline-flex items-center gap-1.5 font-medium text-teal-800 hover:underline"><Phone className="h-4 w-4" aria-hidden />{listing.phone}</a></dd></div>}
              {website && <div className="sm:col-span-2"><dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Website</dt><dd className="mt-1"><a href={website} target="_blank" rel="noopener nofollow" className="inline-flex items-center gap-1.5 break-all font-medium text-teal-800 hover:underline"><Globe className="h-4 w-4 shrink-0" aria-hidden />{website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}<ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden /></a></dd></div>}
            </dl>

            {listing.description && <section className="mt-8"><h2 className="text-lg font-semibold text-slate-900">About {name}</h2><p className="mt-2 whitespace-pre-line leading-relaxed text-slate-700">{listing.description}</p></section>}
            <Section heading="Specialties" items={specialties} />
            <Section heading="Conditions supported" items={conditions} hrefFor={item => `/directory?condition=${encodeURIComponent(item)}`} />
            <Section heading="Services" items={services} />
            <Section heading="Insurance accepted" items={insurance} />
            <Section heading="Languages" items={languages} />

            <p className="mt-8 border-t border-slate-100 pt-5 text-sm text-slate-500">
              Details come from public sources and may change. Please confirm hours, insurance and availability directly with {isOrg ? "the organization" : "the provider"}.
              {" "}Is this your listing? <Link href={`/claim-listing/${listing.id}`} className="font-medium text-teal-800 hover:underline">Claim and update it</Link>.
            </p>
          </article>

          {listing.similar.length > 0 && (
            <section className="mt-10">
              <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                More {(listing.category ?? (isOrg ? "organizations" : "providers")).toLowerCase()} in {usState?.name ?? listing.state}
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {listing.similar.map(item => (
                  <li key={item.id}>
                    <Link href={listingPath(item)} className="block rounded-xl border border-slate-200 bg-white p-4 transition hover:border-teal-400 hover:shadow-sm">
                      <span className="font-semibold text-slate-900">{displayName(item.name)}</span>
                      <span className="mt-1 block text-sm text-slate-500">{[item.category, [item.city, item.state].filter(Boolean).join(", ")].filter(Boolean).join(" · ")}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              {stateBrowseHref && listing.similarTotal > listing.similar.length && (
                <Link href={stateBrowseHref} className="mt-4 inline-flex items-center gap-1.5 font-semibold text-teal-800 hover:underline">
                  See all {browse!.label.toLowerCase()}{usState ? ` in ${usState.name}` : ""} <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              )}
            </section>
          )}

          <p className="mt-10 text-sm text-slate-600">
            Looking for something else? <Link href="/directory" className="font-medium text-teal-800 hover:underline">Search the full directory</Link> by condition, insurance, profession and distance.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

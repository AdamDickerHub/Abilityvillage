import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, useSearch } from "wouter";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Info,
  LifeBuoy,
  Loader2,
  MapPin,
  Search,
} from "lucide-react";
import HubWebsiteHeader, {
  getHubWebsiteHomeHref,
} from "@/components/HubWebsiteHeader";
import HubWebsiteFooter from "@/components/HubWebsiteFooter";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { hubWebsiteContent } from "@shared/hubWebsiteContent";
import {
  NY_DENTAL_CATEGORIES,
  NY_DENTAL_WORKBOOK_APPROVAL_DATE,
  NY_DENTAL_WORKBOOK_DESCRIPTION,
  NY_DENTAL_WORKBOOK_PATH,
  NY_DENTAL_WORKBOOK_REVIEW_DATE,
  NY_DENTAL_WORKBOOK_TITLE,
  type NyDentalEvidence,
  type NyDentalWorkbookFilters,
  type NyDentalWorkbookResult,
} from "@shared/nyDentalWorkbook";

const PAGE_SIZE = 20;
const website = hubWebsiteContent.dentistry;
const focusClass =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075e63] focus-visible:ring-offset-2";
const controlClass = `min-h-11 w-full min-w-0 rounded-xl border border-[#b8cbca] bg-white px-3 py-2 text-base text-[#243e40] ${focusClass}`;
const linkClass = `rounded-sm font-semibold text-[#075e63] underline underline-offset-4 hover:text-[#03474b] ${focusClass}`;
const buttonClass =
  "min-h-11 h-auto whitespace-normal rounded-xl bg-[#075e63] px-4 py-2.5 text-base text-white hover:bg-[#03474b]";
const outlineButtonClass =
  "min-h-11 h-auto whitespace-normal rounded-xl border-[#b8cbca] bg-white px-4 py-2.5 text-base text-[#075e63] hover:bg-[#edf5f2]";
const filterKeys = [
  "category",
  "query",
  "location",
  "county",
  "specificNeed",
  "evidence",
  "age",
  "wheelchairAccess",
  "sedation",
  "newPatients",
  "insurance",
  "telehealth",
  "sort",
  "offset",
  "limit",
] as const;

function enumValue<const T extends string>(
  value: string | null,
  choices: readonly T[],
  fallback: T
): T {
  return choices.find(choice => choice === value) ?? fallback;
}

function readFilters(search: string): NyDentalWorkbookFilters {
  const params = new URLSearchParams(search);
  const rawOffset = Number(params.get("offset") ?? "0");
  const offset =
    Number.isSafeInteger(rawOffset) && rawOffset >= 0
      ? Math.floor(rawOffset / PAGE_SIZE) * PAGE_SIZE
      : 0;
  return {
    category: enumValue(
      params.get("category"),
      ["all", ...NY_DENTAL_CATEGORIES.map(item => item.id)],
      "all"
    ),
    query: params.get("query") ?? "",
    location: params.get("location") ?? "",
    county: params.get("county") ?? "all",
    specificNeed: params.get("specificNeed") ?? "all",
    evidence: enumValue(
      params.get("evidence"),
      ["all", "provider", "directory"],
      "all"
    ),
    age: enumValue(
      params.get("age"),
      ["all", "children", "teens", "adults", "seniors", "unknown"],
      "all"
    ),
    wheelchairAccess: enumValue(
      params.get("wheelchairAccess"),
      ["all", "yes", "no", "unknown"],
      "all"
    ),
    sedation: enumValue(
      params.get("sedation"),
      ["all", "yes", "no", "unknown"],
      "all"
    ),
    newPatients: enumValue(
      params.get("newPatients"),
      ["all", "yes", "no", "unknown"],
      "all"
    ),
    insurance: params.get("insurance") ?? "all",
    telehealth: enumValue(
      params.get("telehealth"),
      ["all", "yes", "no", "unknown"],
      "all"
    ),
    sort: enumValue(params.get("sort"), ["name", "name-desc"], "name"),
    offset,
    limit: PAGE_SIZE,
  };
}

/** Use relative history updates so filters never move someone to another hostname. */
function writeFilters(filters: NyDentalWorkbookFilters) {
  const url = new URL(window.location.href);
  for (const key of filterKeys) {
    url.searchParams.delete(key);
    const value = filters[key];
    if (
      value === undefined ||
      value === "" ||
      value === "all" ||
      key === "limit" ||
      (key === "offset" && value === 0) ||
      (key === "sort" && value === "name")
    )
      continue;
    url.searchParams.set(key, String(value));
  }
  window.history.replaceState(
    window.history.state,
    "",
    `${url.pathname}${url.search}${url.hash}`
  );
}

function dateLabel(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      });
}

function safeSourceUrl(raw: string): string | null {
  try {
    const url = new URL(raw.trim());
    if (
      !["https:", "http:"].includes(url.protocol) ||
      url.username ||
      url.password
    )
      return null;
    return url.href;
  } catch {
    return null;
  }
}

/** Multiple numbers, extensions, prose, and ambiguous numbers remain plain text. */
function safeTelephone(raw: string): string | null {
  const trimmed = raw.trim();
  if (!/^\+?[\d\s().-]+$/.test(trimmed)) return null;
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length === 10 && !trimmed.startsWith("+"))
    return `tel:+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `tel:+${digits}`;
  return null;
}

function publishedLabel(value: "yes" | "no" | "unknown") {
  return value === "unknown"
    ? "Unknown — not confirmed"
    : value === "yes"
      ? "Yes — source-reported"
      : "No — source-reported";
}

function SourceLinks({
  record,
  showUrls = false,
}: {
  record: NyDentalWorkbookResult;
  showUrls?: boolean;
}) {
  const links = new Map<string, "provider" | "directory">();
  const add = (raw: string, kind: "provider" | "directory") => {
    const url = safeSourceUrl(raw);
    if (!url) return;
    const hostname = new URL(url).hostname;
    const isOpwdd =
      hostname === "opwdd.ny.gov" || hostname.endsWith(".opwdd.ny.gov");
    links.set(
      url,
      isOpwdd || kind === "directory" || links.get(url) === "directory"
        ? "directory"
        : "provider"
    );
  };
  add(record.website, record.websiteKind);
  record.sourceUrls.forEach(url => add(url, "provider"));
  record.directoryUrls.forEach(url => add(url, "directory"));
  if (!links.size)
    return (
      <p className="text-[#4a6264]">
        No usable source link supplied in this entry.
      </p>
    );
  return (
    <ul className={showUrls ? "space-y-3" : "flex flex-wrap gap-x-5 gap-y-3"}>
      {Array.from(links).map(([url, kind]) => {
        const hostname = new URL(url).hostname;
        const isOpwdd =
          hostname === "opwdd.ny.gov" || hostname.endsWith(".opwdd.ny.gov");
        const label =
          kind === "provider"
            ? "Provider page"
            : isOpwdd
              ? "OPWDD directory"
              : "Directory page";
        return (
          <li key={url} className="min-w-0">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex max-w-full items-center gap-1.5 ${linkClass}`}
            >
              {label}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              <span className="sr-only">
                {" "}
                for {record.name} (opens in a new tab)
              </span>
            </a>
            {showUrls && <p className="mt-1 break-all text-[#4a6264]">{url}</p>}
          </li>
        );
      })}
    </ul>
  );
}

function EvidenceLabel({ evidence }: { evidence: NyDentalEvidence }) {
  const color =
    evidence === "Provider-reported"
      ? "border-[#b8d7d0] bg-[#edf5f2] text-[#075e63]"
      : evidence === "Directory-listed"
        ? "border-[#cbd6e0] bg-[#f1f5f8] text-[#344d63]"
        : "border-[#dfd6c8] bg-[#f7f3eb] text-[#62513b]";
  return (
    <span
      className={`inline-block rounded-lg border px-2.5 py-1 font-medium ${color}`}
    >
      {evidence}
    </span>
  );
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="font-semibold text-[#243e40]">{label}</dt>
      <dd className="mt-1 whitespace-pre-wrap break-words text-[#4a6264] [overflow-wrap:anywhere]">
        {children}
      </dd>
    </div>
  );
}

function WorkbookCard({ record }: { record: NyDentalWorkbookResult }) {
  const telephone = safeTelephone(record.phone);
  const headingId = `ny-workbook-name-${record.workbookId}`;
  return (
    <article
      data-testid="ny-workbook-card"
      data-workbook-id={record.workbookId}
      aria-labelledby={headingId}
      className="min-w-0 rounded-2xl border border-[#d4ded8] bg-white p-5 shadow-[0_3px_15px_rgba(29,61,53,0.04)] sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-[#4a6264]">
        <p className="break-words font-medium [overflow-wrap:anywhere]">
          Workbook ID: {record.workbookId}
        </p>
        <p className="break-words [overflow-wrap:anywhere]">
          {record.recordType || "Record type not supplied"}
        </p>
      </div>
      <h3
        id={headingId}
        className="mt-3 break-words text-2xl font-bold leading-snug text-[#153d3f] [overflow-wrap:anywhere]"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {record.name}
      </h3>
      <div className="mt-3 flex items-start gap-2 text-[#4a6264]">
        <MapPin
          aria-hidden="true"
          className="mt-1 h-4 w-4 shrink-0 text-[#075e63]"
        />
        <p className="whitespace-pre-wrap break-words [overflow-wrap:anywhere]">
          <span className="sr-only">Location as supplied: </span>
          {record.location || "Location not supplied"}
        </p>
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        <Detail label="Ages — source wording">
          {record.ageLabel || "Unknown — age information not supplied"}
        </Detail>
        <Detail label="County — workbook field">
          {record.county || "Unknown — county not supplied"}
        </Detail>
      </dl>

      <div className="mt-5 border-t border-[#e1e8e2] pt-4">
        <h4 className="font-semibold text-[#243e40]">
          Specific published needs
        </h4>
        {record.specificNeeds.length > 0 ? (
          <ul className="mt-2 flex flex-wrap gap-2">
            {record.specificNeeds.map((need, index) => (
              <li
                key={`${need}-${index}`}
                className="max-w-full rounded-lg bg-[#f5f5ee] px-3 py-1.5 break-words text-[#425354] [overflow-wrap:anywhere]"
              >
                {need}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[#4a6264]">
            No specific diagnoses or needs published in this workbook entry.
            Unknown does not mean none.
          </p>
        )}
        <h4 className="mt-4 font-semibold text-[#243e40]">Category evidence</h4>
        <ul className="mt-2 space-y-2">
          {NY_DENTAL_CATEGORIES.filter(category =>
            record.categories.includes(category.id)
          ).map(category => (
            <li
              key={category.id}
              className="flex flex-wrap items-center gap-x-3 gap-y-1.5"
            >
              <span className="min-w-0 break-words text-[#4a6264]">
                {category.label}
              </span>
              <EvidenceLabel evidence={record.evidence[category.id]} />
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-col gap-3 border-t border-[#e1e8e2] pt-4">
        <p className="break-words text-[#4a6264] [overflow-wrap:anywhere]">
          <span className="font-semibold text-[#243e40]">
            Phone as supplied:{" "}
          </span>
          {telephone ? (
            <a href={telephone} className={linkClass}>
              {record.phone}
            </a>
          ) : (
            record.phone || "Unknown — not supplied"
          )}
        </p>
        <SourceLinks record={record} />
      </div>

      <details className="group mt-5 rounded-xl border border-[#dbe4dd] bg-[#fcfbf6]">
        <summary
          className={`cursor-pointer rounded-xl px-4 py-3 font-semibold text-[#075e63] ${focusClass}`}
        >
          Full evidence & workbook details
          <span className="sr-only"> for {record.name}</span>
        </summary>
        <div className="space-y-5 border-t border-[#dbe4dd] p-4">
          <dl className="grid gap-4 sm:grid-cols-2">
            <Detail label="Record type — as supplied">
              {record.recordType || "Not supplied"}
            </Detail>
            <Detail label="Workbook reviewed">
              <time
                dateTime={
                  record.workbookReviewed || NY_DENTAL_WORKBOOK_REVIEW_DATE
                }
              >
                {dateLabel(
                  record.workbookReviewed || NY_DENTAL_WORKBOOK_REVIEW_DATE
                )}
              </time>
            </Detail>
            <Detail label="Access / sedation — raw workbook notes">
              {record.accessSedationLabel || "Unknown — no notes supplied"}
            </Detail>
            <Detail label="New patients — raw workbook notes">
              {record.newPatientLabel || "Unknown — no notes supplied"}
            </Detail>
            <Detail label="Wheelchair access">
              {publishedLabel(record.wheelchairAccess)}
            </Detail>
            <Detail label="Sedation">{publishedLabel(record.sedation)}</Detail>
            <Detail label="New patients">
              {publishedLabel(record.newPatients)}
            </Detail>
            <Detail label="Insurance / telehealth">
              Unknown — not supplied in this collection
            </Detail>
          </dl>
          <p className="text-[#4a6264]">
            Wheelchair-access information does not certify ADA compliance.
            Source-reported services and new-patient notes are not confirmation
            of current availability.
          </p>
          <div>
            <h4 className="font-semibold text-[#243e40]">
              Evidence for all seven categories
            </h4>
            <dl className="mt-3 space-y-3">
              {NY_DENTAL_CATEGORIES.map(category => (
                <div
                  key={category.id}
                  className="flex flex-wrap items-start justify-between gap-2"
                >
                  <dt className="min-w-0 break-words text-[#4a6264]">
                    {category.label}
                  </dt>
                  <dd>
                    <EvidenceLabel evidence={record.evidence[category.id]} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <dl>
            <Detail label="Evidence notes — as supplied">
              {record.evidenceNotes || "No additional evidence notes supplied"}
            </Detail>
          </dl>
          <div>
            <h4 className="mb-3 font-semibold text-[#243e40]">
              Workbook source links
            </h4>
            <SourceLinks record={record} showUrls />
          </div>
          <p className="text-[#4a6264]">
            Approval is for inclusion only, not clinical verification.
            Unconfirmed means unknown, not “no.” A directory listing does not
            confirm specific diagnoses or an individual clinician’s specialty.
          </p>
        </div>
      </details>
    </article>
  );
}

function FilterSelect({
  name,
  label,
  value,
  onChange,
  children,
  description,
}: {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
  description?: string;
}) {
  const id = `ny-workbook-${name}`;
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block font-semibold text-[#243e40]">
        {label}
      </label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={event => onChange(event.target.value)}
        className={controlClass}
        aria-describedby={description ? `${id}-help` : undefined}
      >
        {children}
      </select>
      {description && (
        <p id={`${id}-help`} className="mt-2 text-[#4a6264]">
          {description}
        </p>
      )}
    </div>
  );
}

function PublishedOptions() {
  return (
    <>
      <option value="all">All source statuses</option>
      <option value="yes">Yes — source-reported</option>
      <option value="no">No — source-reported</option>
      <option value="unknown">Unknown / not confirmed</option>
    </>
  );
}

export default function NewYorkDentalWorkbook() {
  const search = useSearch();
  const filters = useMemo(() => readFilters(search), [search]);
  const [queryDraft, setQueryDraft] = useState(filters.query ?? "");
  const [locationDraft, setLocationDraft] = useState(filters.location ?? "");
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  useEffect(() => {
    setQueryDraft(filters.query ?? "");
  }, [filters.query]);
  useEffect(() => {
    setLocationDraft(filters.location ?? "");
  }, [filters.location]);

  const { data, isLoading, isFetching, isError, refetch } =
    trpc.nyDentalWorkbook.search.useQuery(filters, {
      retry: 1,
      refetchOnWindowFocus: false,
    });
  const collectionTotal =
    data?.databaseAvailable === false ? 181 : (data?.collectionTotal ?? 181);
  const offset = filters.offset ?? 0;
  const total = data?.total ?? 0;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.floor(offset / PAGE_SIZE) + 1;
  const results = data?.results ?? [];
  const unavailable = data?.databaseAvailable === false;
  const activeCategory = NY_DENTAL_CATEGORIES.find(
    category => category.id === filters.category
  );
  const hasFilters = filterKeys.some(
    key =>
      key !== "offset" &&
      key !== "limit" &&
      key !== "sort" &&
      filters[key] !== undefined &&
      filters[key] !== "all" &&
      filters[key] !== ""
  );
  const counties = Array.from(
    new Set([
      ...(data?.counties ?? []),
      ...(filters.county && filters.county !== "all" ? [filters.county] : []),
    ])
  ).sort();
  const specificNeeds = Array.from(
    new Set([
      ...(data?.specificNeeds ?? []),
      ...(filters.specificNeed && filters.specificNeed !== "all"
        ? [filters.specificNeed]
        : []),
    ])
  ).sort();

  function updateFilter<K extends keyof NyDentalWorkbookFilters>(
    key: K,
    value: NyDentalWorkbookFilters[K]
  ) {
    writeFilters({ ...filters, [key]: value, offset: 0 });
  }
  function resetFilters() {
    setQueryDraft("");
    setLocationDraft("");
    writeFilters({ category: "all", offset: 0, limit: PAGE_SIZE });
  }
  function changePage(nextOffset: number) {
    writeFilters({ ...filters, offset: nextOffset });
    document.getElementById("ny-workbook-results")?.focus();
  }

  const resultsStatus = isLoading
    ? "Loading workbook entries…"
    : isError
      ? "Workbook results could not be loaded. Please retry."
      : unavailable && !results.length
        ? "Workbook database unavailable. The collection could not be loaded."
        : `${total} matching ${total === 1 ? "entry" : "entries"} of ${collectionTotal} workbook records${results.length ? ` · Showing ${offset + 1}–${offset + results.length}` : ""}${isFetching ? " · Updating…" : ""}`;

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f8f6ed] text-base leading-6 text-[#243e40]">
      <SEO
        title={NY_DENTAL_WORKBOOK_TITLE}
        description={NY_DENTAL_WORKBOOK_DESCRIPTION}
        url={NY_DENTAL_WORKBOOK_PATH}
      />
      <HubWebsiteHeader websiteKey={website.key} />
      <main
        data-testid="ny-dental-workbook"
        id="ny-workbook-main"
        className="mx-auto w-full max-w-7xl px-4 pb-14 pt-[108px] sm:px-6 lg:px-8"
      >
        <nav
          aria-label="Directory navigation"
          className="mb-5 flex flex-wrap items-center justify-between gap-3"
        >
          <Link
            href={getHubWebsiteHomeHref(website.key)}
            className={`inline-flex min-h-11 items-center gap-2 ${linkClass}`}
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Return to Dental Hub
          </Link>
          <Link
            href="/crisis-support"
            className={`inline-flex min-h-11 items-center gap-2 ${linkClass}`}
          >
            <LifeBuoy aria-hidden="true" className="h-4 w-4" />
            Urgent support
          </Link>
        </nav>

        <header className="mb-5 border-b border-[#cedbd2] pb-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 max-w-3xl">
              <p className="mb-2 font-semibold text-[#075e63]">
                Dental Hub / New York workbook collection
              </p>
              <h1
                className="text-3xl font-bold leading-tight text-[#153d3f] sm:text-4xl"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {NY_DENTAL_WORKBOOK_TITLE}
              </h1>
              <p className="mt-3 text-[#4a6264]">
                Explore practices, programs and locations from the supplied
                workbook—not a count of individual dentists. This is the
                exclusive New York collection reached through Dental Hub.
              </p>
            </div>
            <div className="rounded-xl border border-[#c4d7ce] bg-[#eaf2ec] px-4 py-3 text-[#075e63]">
              <span className="block text-3xl font-bold tabular-nums">
                {collectionTotal}
              </span>
              <span>approved workbook entries</span>
            </div>
          </div>
          <p className="mt-4 text-[#4a6264]">
            Workbook reviewed{" "}
            <time dateTime={NY_DENTAL_WORKBOOK_REVIEW_DATE}>
              {dateLabel(NY_DENTAL_WORKBOOK_REVIEW_DATE)}
            </time>{" "}
            · Inclusion approved{" "}
            <time dateTime={NY_DENTAL_WORKBOOK_APPROVAL_DATE}>
              {dateLabel(NY_DENTAL_WORKBOOK_APPROVAL_DATE)}
            </time>
          </p>
          <p className="mt-2 font-semibold text-[#075e63]">
            Approved for inclusion only — clinical verification is OFF.
          </p>
          <p className="mt-2 text-[#4a6264]">
            Provider-reported = provider-page information cited in the supplied
            workbook. Directory-listed = OPWDD directory information; specific
            diagnoses unconfirmed. Unconfirmed = unknown, not “no.”
          </p>
          <a href="#ny-workbook-results" className={`mt-3 inline-flex min-h-11 items-center ${linkClass}`}>View matching entries</a>
        </header>

        <section
          aria-labelledby="ny-workbook-category-heading"
          className="mb-6"
        >
          <h2
            id="ny-workbook-category-heading"
            className="mb-3 text-lg font-semibold"
          >
            Browse by needs category
          </h2>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            <button
              type="button"
              data-testid="ny-workbook-category-all"
              aria-pressed={filters.category === "all"}
              aria-controls="ny-workbook-results-list"
              onClick={() => updateFilter("category", "all")}
              className={`flex min-h-12 items-center justify-between gap-3 rounded-xl border px-3 py-3 text-left ${focusClass} ${filters.category === "all" ? "border-[#075e63] bg-[#075e63] font-semibold text-white" : "border-[#c9d7ce] bg-white text-[#243e40] hover:bg-[#edf5f2]"}`}
            >
              <span>All entries</span>
              <span className="shrink-0 font-semibold tabular-nums">
                {data?.databaseAvailable === false
                  ? "—"
                  : (data?.allCategoryTotal ?? collectionTotal)}
              </span>
            </button>
            {NY_DENTAL_CATEGORIES.map(category => (
              <button
                key={category.id}
                type="button"
                data-testid={`ny-workbook-category-${category.id}`}
                aria-pressed={filters.category === category.id}
                aria-controls="ny-workbook-results-list"
                onClick={() => updateFilter("category", category.id)}
                className={`flex min-h-12 items-center justify-between gap-3 rounded-xl border px-3 py-3 text-left ${focusClass} ${filters.category === category.id ? "border-[#075e63] bg-[#075e63] font-semibold text-white" : "border-[#c9d7ce] bg-white text-[#243e40] hover:bg-[#edf5f2]"}`}
              >
                <span className="min-w-0 break-words">{category.tab}</span>
                <span className="shrink-0 font-semibold tabular-nums">
                  {data?.categoryCounts[category.id] ?? "—"}
                </span>
              </button>
            ))}
          </div>
          <p className="mt-3 text-[#4a6264]">
            Categories overlap; their counts must not be added together.
            Category counts reflect other applied filters. General special needs
            means the category is unconfirmed.
          </p>
        </section>

        <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)]">
          <aside
            aria-labelledby="ny-workbook-filter-heading"
            className="min-w-0 rounded-2xl border border-[#d4ded8] bg-white p-5"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 id="ny-workbook-filter-heading" className="text-xl font-bold">
                Refine your search
              </h2>
              <button
                type="button"
                onClick={resetFilters}
                className={`min-h-11 ${linkClass}`}
              >
                Reset all
              </button>
            </div>
            <button type="button" aria-expanded={showMobileFilters} aria-controls="ny-workbook-filter-controls" onClick={() => setShowMobileFilters(value => !value)} className={`mb-3 min-h-11 w-full rounded-xl border border-[#b8cbca] bg-white px-3 py-2 font-semibold text-[#075e63] lg:hidden ${focusClass}`}>{showMobileFilters ? "Hide filters" : "Show filters"}</button>
            <div id="ny-workbook-filter-controls" className={showMobileFilters ? "block" : "hidden lg:block"}>
            <form
              onSubmit={event => {
                event.preventDefault();
                writeFilters({
                  ...filters,
                  query: queryDraft.trim(),
                  location: locationDraft.trim(),
                  offset: 0,
                });
              }}
              className="space-y-4"
            >
              <div>
                <label
                  htmlFor="ny-workbook-query"
                  className="mb-1.5 block font-semibold"
                >
                  Provider or published need
                </label>
                <input
                  id="ny-workbook-query"
                  name="query"
                  type="search"
                  value={queryDraft}
                  onChange={event => setQueryDraft(event.target.value)}
                  placeholder="Name, program or need"
                  className={controlClass}
                  aria-describedby="ny-workbook-query-help"
                />
                <p id="ny-workbook-query-help" className="mt-2 text-[#4a6264]">
                  Searches names, record types and published needs—not
                  addresses.
                </p>
              </div>
              <div>
                <label
                  htmlFor="ny-workbook-location"
                  className="mb-1.5 block font-semibold"
                >
                  Location search
                </label>
                <input
                  id="ny-workbook-location"
                  name="location"
                  type="search"
                  value={locationDraft}
                  onChange={event => setLocationDraft(event.target.value)}
                  placeholder="City, ZIP or address text"
                  className={controlClass}
                  aria-describedby="ny-workbook-location-help"
                />
                <p
                  id="ny-workbook-location-help"
                  className="mt-2 text-[#4a6264]"
                >
                  Matches the location text supplied in the workbook; not a
                  distance search.
                </p>
              </div>
              <Button type="submit" className={`w-full ${buttonClass}`}>
                <Search aria-hidden="true" className="h-4 w-4" />
                Search workbook
              </Button>
            </form>
            <div className="mt-5 space-y-4 border-t border-[#e1e8e2] pt-5">
              <FilterSelect
                name="specificNeed"
                label="Specific published need"
                value={filters.specificNeed ?? "all"}
                onChange={value => updateFilter("specificNeed", value)}
              >
                <option value="all">All published needs</option>
                {specificNeeds.map(need => (
                  <option value={need} key={need}>
                    {need}
                  </option>
                ))}
              </FilterSelect>
              <FilterSelect
                name="county"
                label="Exact county"
                value={filters.county ?? "all"}
                onChange={value => updateFilter("county", value)}
                description="Uses the workbook county field exactly; county is not inferred from the address."
              >
                <option value="all">All workbook counties</option>
                {counties.filter(Boolean).map(county => (
                  <option value={county} key={county}>
                    {county}
                  </option>
                ))}
              </FilterSelect>
              <FilterSelect
                name="evidence"
                label="Evidence level"
                value={filters.evidence ?? "all"}
                onChange={value =>
                  updateFilter(
                    "evidence",
                    enumValue(value, ["all", "provider", "directory"], "all")
                  )
                }
                description="For a selected confirmed category, evidence is matched to that category; All and General match any category evidence."
              >
                <option value="all">All evidence levels</option>
                <option value="provider">Provider-reported</option>
                <option value="directory">Directory-listed</option>
              </FilterSelect>
              <FilterSelect
                name="age"
                label="Age served — source-reported"
                value={filters.age ?? "all"}
                onChange={value =>
                  updateFilter(
                    "age",
                    enumValue(
                      value,
                      [
                        "all",
                        "children",
                        "teens",
                        "adults",
                        "seniors",
                        "unknown",
                      ],
                      "all"
                    )
                  )
                }
              >
                <option value="all">All ages / source statuses</option>
                <option value="children">Children</option>
                <option value="teens">Teens</option>
                <option value="adults">Adults</option>
                <option value="seniors">Seniors</option>
                <option value="unknown">Unknown / not confirmed</option>
              </FilterSelect>
              <FilterSelect
                name="wheelchairAccess"
                label="Wheelchair access"
                value={filters.wheelchairAccess ?? "all"}
                onChange={value =>
                  updateFilter(
                    "wheelchairAccess",
                    enumValue(value, ["all", "yes", "no", "unknown"], "all")
                  )
                }
              >
                <PublishedOptions />
              </FilterSelect>
              <FilterSelect
                name="sedation"
                label="Sedation"
                value={filters.sedation ?? "all"}
                onChange={value =>
                  updateFilter(
                    "sedation",
                    enumValue(value, ["all", "yes", "no", "unknown"], "all")
                  )
                }
              >
                <PublishedOptions />
              </FilterSelect>
              <FilterSelect
                name="newPatients"
                label="New patients — workbook status"
                value={filters.newPatients ?? "all"}
                onChange={value =>
                  updateFilter(
                    "newPatients",
                    enumValue(value, ["all", "yes", "no", "unknown"], "all")
                  )
                }
              >
                <PublishedOptions />
              </FilterSelect>
              <p className="rounded-xl bg-[#f5f5ee] p-3 text-[#4a6264]">
                Unknown never satisfies a Yes or No filter. Wheelchair access is
                not certification of ADA compliance. Contact the office to
                confirm present-day access and availability.
              </p>
              <FilterSelect
                name="insurance"
                label="Insurance acceptance"
                value={filters.insurance ?? "all"}
                onChange={value => updateFilter("insurance", value)}
                description="Insurance is unknown throughout this workbook. Yes or No returns zero entries; no coverage is inferred."
              >
                <option value="all">All source statuses</option>
                <option value="unknown">Unknown — not supplied</option>
                <option value="yes">Yes — not supplied here</option>
                <option value="no">No — not supplied here</option>
                {filters.insurance &&
                  !["all", "unknown", "yes", "no"].includes(
                    filters.insurance
                  ) && (
                    <option value={filters.insurance}>
                      {filters.insurance} — unsupported by workbook
                    </option>
                  )}
              </FilterSelect>
              <FilterSelect
                name="telehealth"
                label="Telehealth"
                value={filters.telehealth ?? "all"}
                onChange={value =>
                  updateFilter(
                    "telehealth",
                    enumValue(value, ["all", "yes", "no", "unknown"], "all")
                  )
                }
                description="Telehealth is unknown throughout this workbook. Yes or No returns zero entries."
              >
                <option value="all">All source statuses</option>
                <option value="unknown">Unknown — not supplied</option>
                <option value="yes">Yes — not supplied here</option>
                <option value="no">No — not supplied here</option>
              </FilterSelect>
            </div>
            </div>
          </aside>

          <section aria-labelledby="ny-workbook-results" className="min-w-0">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <h2
                  id="ny-workbook-results"
                  tabIndex={-1}
                  className={`rounded-sm text-2xl font-bold text-[#153d3f] ${focusClass}`}
                >
                  {activeCategory ? activeCategory.tab : "All workbook entries"}
                </h2>
                <p
                  data-testid="ny-workbook-results-status"
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                  className="mt-2 font-semibold text-[#075e63]"
                >
                  {resultsStatus}
                </p>
              </div>
              <div className="w-full sm:w-48">
                <FilterSelect
                  name="sort"
                  label="Sort entries"
                  value={filters.sort ?? "name"}
                  onChange={value =>
                    updateFilter(
                      "sort",
                      enumValue(value, ["name", "name-desc"], "name")
                    )
                  }
                >
                  <option value="name">Name A–Z</option>
                  <option value="name-desc">Name Z–A</option>
                </FilterSelect>
              </div>
            </div>

            <details className="mb-5 rounded-xl border border-[#c4d7ce] bg-[#eaf2ec]">
              <summary
                className={`cursor-pointer rounded-xl px-4 py-3 font-semibold text-[#075e63] ${focusClass}`}
              >
                <span className="inline-flex items-center gap-2">
                  <Info aria-hidden="true" className="h-4 w-4 shrink-0" />
                  How to read the evidence labels
                </span>
              </summary>
              <div className="space-y-3 border-t border-[#c4d7ce] p-4 text-[#3e5757]">
                <p>
                  <strong>Provider-reported:</strong> the supplied workbook
                  cites information displayed on a provider page. It has not
                  been independently clinically verified.
                </p>
                <p>
                  <strong>Directory-listed:</strong> the supplied workbook cites
                  an OPWDD directory listing. Specific diagnoses remain
                  unconfirmed; listing in that directory is not evidence of
                  every diagnosis or need.
                </p>
                <p>
                  <strong>Unconfirmed:</strong> unknown, not “no.” Missing
                  diagnosis, access, insurance or availability details must not
                  be inferred.
                </p>
                <p>
                  All entries were approved for inclusion, not clinical
                  verification. Counts refer to workbook records—practices,
                  programs and locations—not individual dentists. Contact each
                  office about the person’s needs, care fit, costs and current
                  availability.
                </p>
              </div>
            </details>

            {unavailable && !isError && (
              <div
                role="alert"
                className="mb-5 rounded-xl border border-[#d9c5a7] bg-[#fff7e8] p-4 text-[#665033]"
              >
                <p className="font-semibold">
                  Workbook database temporarily unavailable
                </p>
                <p className="mt-2">
                  The approved collection may not be fully loaded. This is not
                  confirmation that no entries exist.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => void refetch()}
                  disabled={isFetching}
                  className={`mt-3 ${outlineButtonClass}`}
                >
                  {isFetching ? "Retrying…" : "Retry loading collection"}
                </Button>
              </div>
            )}

            <div
              id="ny-workbook-results-list"
              aria-busy={isFetching}
              className="min-w-0 space-y-4"
            >
              {isLoading ? (
                <div className="rounded-2xl border border-[#d4ded8] bg-white p-6">
                  <p className="flex items-center gap-3 font-semibold">
                    <Loader2
                      aria-hidden="true"
                      className="h-5 w-5 motion-safe:animate-spin"
                    />
                    Loading the workbook collection…
                  </p>
                  <p className="mt-2 text-[#4a6264]">
                    Getting source-reported records and category counts.
                  </p>
                </div>
              ) : isError ? (
                <div
                  role="alert"
                  className="rounded-2xl border border-[#d9c5a7] bg-white p-6"
                >
                  <h3 className="text-xl font-bold">
                    We couldn’t load these entries
                  </h3>
                  <p className="mt-2 text-[#4a6264]">
                    Please retry. A loading error is not a statement about
                    provider availability.
                  </p>
                  <Button
                    type="button"
                    onClick={() => void refetch()}
                    disabled={isFetching}
                    className={`mt-4 ${buttonClass}`}
                  >
                    {isFetching ? "Retrying…" : "Retry search"}
                  </Button>
                </div>
              ) : results.length > 0 ? (
                results.map(record => (
                  <WorkbookCard key={record.workbookId} record={record} />
                ))
              ) : !unavailable ? (
                <div className="rounded-2xl border border-[#d4ded8] bg-white p-6">
                  <FileText
                    aria-hidden="true"
                    className="mb-3 h-7 w-7 text-[#075e63]"
                  />
                  <h3 className="text-xl font-bold">
                    {total > 0
                      ? "No entries on this results page"
                      : "No workbook entries match these filters"}
                  </h3>
                  <p className="mt-2 text-[#4a6264]">
                    {total > 0
                      ? "The page in this link is beyond the matching results. Return to the first page."
                      : "Try a broader category, remove a filter or search different wording. Unknown information cannot match a specific Yes or No, and missing diagnoses are not inferred."}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {total > 0 && (
                      <Button
                        type="button"
                        onClick={() => changePage(0)}
                        className={buttonClass}
                      >
                        Go to first page
                      </Button>
                    )}
                    <Button
                      type="button"
                      variant="outline"
                      onClick={resetFilters}
                      className={outlineButtonClass}
                    >
                      Reset all filters
                    </Button>
                  </div>
                  {(filters.insurance !== "all" &&
                    filters.insurance !== "unknown") ||
                  filters.telehealth === "yes" ||
                  filters.telehealth === "no" ? (
                    <p className="mt-4 text-[#4a6264]">
                      This collection contains no published insurance or
                      telehealth confirmation. Choose Unknown or All to include
                      those records.
                    </p>
                  ) : null}
                </div>
              ) : null}
            </div>

            {!isLoading && !isError && !unavailable && results.length > 0 && (
              <nav
                aria-label="Workbook results pages"
                className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#d4ded8] bg-white p-4"
              >
                <p className="text-[#4a6264]">
                  Page {page} of {pageCount} · {PAGE_SIZE} entries per page
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => changePage(Math.max(0, offset - PAGE_SIZE))}
                    disabled={offset === 0 || isFetching}
                    className={outlineButtonClass}
                  >
                    <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                    Previous
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => changePage(offset + PAGE_SIZE)}
                    disabled={offset + PAGE_SIZE >= total || isFetching}
                    className={outlineButtonClass}
                  >
                    Next
                    <ChevronRight aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </div>
              </nav>
            )}
            {hasFilters && !isLoading && (
              <p className="mt-4 text-[#4a6264]">
                Filters are saved in this page’s URL.{" "}
                <button
                  type="button"
                  onClick={resetFilters}
                  className={`min-h-11 ${linkClass}`}
                >
                  Return to the full workbook collection
                </button>
              </p>
            )}
          </section>
        </div>
      </main>
      <HubWebsiteFooter websiteKey={website.key} />
    </div>
  );
}

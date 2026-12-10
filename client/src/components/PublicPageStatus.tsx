import { Link } from "wouter";
import { AlertCircle, ArrowLeft, ArrowRight, BookOpen, LifeBuoy, RefreshCw, Search } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import HomeRedirectCountdown from "@/components/HomeRedirectCountdown";

export type PublicPageState = "loading" | "ready" | "missing" | "temporary";

/**
 * Only validated bad identifiers, authoritative null, or tRPC NOT_FOUND mean
 * missing. Public APIs must throw SERVICE_UNAVAILABLE for unavailable storage;
 * they must never use null/NOT_FOUND for a database or transport failure.
 */
export function getPublicPageState({ invalid = false, isLoading, error, data }: {
  invalid?: boolean;
  isLoading: boolean;
  error?: unknown;
  data: unknown;
}): PublicPageState {
  if (invalid) return "missing";
  if (error) {
    const code = (error as { data?: { code?: string } }).data?.code;
    return code === "NOT_FOUND" ? "missing" : "temporary";
  }
  if (isLoading) return "loading";
  if (data === null) return "missing";
  // Undefined is not an authoritative successful absence.
  return data === undefined ? "temporary" : "ready";
}

/** Canonical positive decimal IDs only; no prefixes, signs, or unsafe integers. */
export function parsePositivePublicId(value: string | undefined): number | null {
  if (!value || !/^[1-9]\d*$/.test(value)) return null;
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

type PublicPageStatusProps = {
  title?: string;
  description?: string;
  /** Omit to retain the requested URL, rather than canonicalizing misses to /404. */
  url?: string;
  backHref?: string;
  backLabel?: string;
};


/**
 * Full public layout and explicit noindex. The server still answers 404; in the
 * browser the visitor is sent home after a visible countdown they can cancel.
 */
export function MissingPublicPage({
  title = "Page not found",
  description = "The page you asked for doesn't exist or has moved. We'll take you to the home page in a few seconds.",
  url,
}: PublicPageStatusProps) {
  const linkClass = "inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-semibold text-slate-800 hover:border-teal-500 hover:text-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700";
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900" data-public-page-state="missing">
      <SEO title={title} description={description} url={url} noindex />
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="container max-w-3xl py-16 md:py-24" aria-labelledby="public-page-status-title">
          <AlertCircle className="h-12 w-12 text-teal-700" aria-hidden="true" />
          <p className="mt-5 text-sm font-bold uppercase tracking-widest text-teal-700">404 · Not found</p>
          <h1 id="public-page-status-title" className="mt-3 font-serif text-3xl font-bold md:text-4xl">{title}</h1>
          <p className="mt-4 max-w-xl leading-relaxed text-slate-600">{description}</p>

          <Link href="/crisis-support" className="mt-6 flex items-center gap-3 rounded-xl border-2 border-red-200 bg-red-50 px-4 py-3 font-semibold text-red-900 hover:border-red-400">
            <LifeBuoy className="h-5 w-5 shrink-0" aria-hidden="true" /> Need help now? Crisis support
          </Link>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 font-semibold text-white hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700">Go to the home page now <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
            <Link href="/directory" className={linkClass}><Search className="h-4 w-4" aria-hidden="true" />Directory</Link>
            <Link href="/conditions" className={linkClass}><BookOpen className="h-4 w-4" aria-hidden="true" />Conditions</Link>
          </div>

          <HomeRedirectCountdown />
        </section>
      </main>
      <Footer />
    </div>
  );
}

/** Retryable failure: deliberately no noindex; private-route SEO policy still applies. */
export function TemporaryPublicPage({
  title = "This page is temporarily unavailable",
  description = "We could not load this page right now. This does not mean it has been removed. Please try again in a moment.",
  url,
  backHref = "/resources",
  backLabel = "Explore resources",
  onRetry,
  isRetrying = false,
}: PublicPageStatusProps & { onRetry: () => unknown; isRetrying?: boolean }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900" data-public-page-state="temporary">
      <SEO title={title} description={description} url={url} />
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="container max-w-3xl py-16 md:py-24" aria-labelledby="public-page-status-title">
          <RefreshCw className="h-12 w-12 text-teal-700" aria-hidden="true" />
          <h1 id="public-page-status-title" className="mt-5 font-serif text-3xl font-bold md:text-4xl">{title}</h1>
          <p className="mt-4 max-w-xl leading-relaxed text-slate-600" role="status">{description}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button type="button" onClick={() => { void onRetry(); }} disabled={isRetrying} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 font-semibold text-white hover:bg-teal-800 disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"><RefreshCw className={`h-4 w-4 ${isRetrying ? "animate-spin" : ""}`} aria-hidden="true" />{isRetrying ? "Trying again…" : "Try again"}</button>
            <Link href={backHref} className="inline-flex min-h-11 items-center gap-2 px-3 py-3 font-semibold text-teal-800 underline-offset-4 hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden="true" />{backLabel}</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

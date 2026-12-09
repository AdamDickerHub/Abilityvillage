import React, { type ReactNode } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import {
  BRAND_AGREEMENT,
  BRAND_AGREEMENT_VERSION,
  BRAND_HUBS,
  BRAND_RELATIONSHIP_LABELS,
  BRAND_STATUS_LABELS,
  type BrandEffectiveStatus,
  type BrandPublicVerification,
} from "@shared/brandAuthorization";

export const brandButton =
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg bg-teal-800 px-4 py-2.5 text-base font-semibold text-white hover:bg-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";
export const brandSecondaryButton =
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg border border-slate-400 bg-white px-4 py-2.5 text-base font-semibold text-slate-900 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";
export const brandLink =
  "inline-flex min-h-11 items-center rounded-sm font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2";
export const brandField =
  "mt-2 min-h-11 w-full min-w-0 rounded-lg border border-slate-400 bg-white px-3 py-2.5 text-base text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700 disabled:bg-slate-100";
export const brandCard =
  "min-w-0 rounded-2xl border border-slate-300 bg-white p-5 shadow-sm sm:p-7";
export const brandSerif = { fontFamily: "'Playfair Display', Georgia, serif" };

export function scrollBrandTop() {
  if (typeof window === "undefined") return;
  window.scrollTo({ top: 0, behavior: "auto" });
  document.getElementById("brand-page-heading")?.focus({ preventScroll: true });
}

export function BrandPage({
  title,
  eyebrow = "Ability Village",
  description,
  path,
  noindex = false,
  children,
}: {
  title: string;
  eyebrow?: string;
  description: string;
  path: string;
  noindex?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#fbf9f3] text-slate-800 flex flex-col">
      <SEO
        title={title}
        description={description}
        url={path}
        noindex={noindex}
      />
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="bg-[oklch(0.22_0.06_240)] px-4 py-10 text-white sm:py-14">
          <div className="mx-auto max-w-6xl">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center gap-x-3 text-base"
            >
              <Link
                href="/"
                className="inline-flex min-h-11 items-center rounded-sm text-slate-200 underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                Home
              </Link>
              {path !== "/brand" && (
                <Link
                  href="/brand"
                  className="inline-flex min-h-11 items-center rounded-sm text-slate-200 underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  Brand resource center
                </Link>
              )}
            </nav>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-200">
              {eyebrow}
            </p>
            <h1
              id="brand-page-heading"
              tabIndex={-1}
              className="mt-3 max-w-4xl text-3xl font-bold leading-tight outline-none sm:text-5xl"
              style={brandSerif}
            >
              {title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200">
              {description}
            </p>
          </div>
        </section>
        <div className="mx-auto max-w-6xl space-y-8 px-4 py-9 sm:py-12">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function BrandLoading({
  children = "Loading authorizations…",
}: {
  children?: ReactNode;
}) {
  return (
    <p
      role="status"
      className="rounded-xl border border-slate-300 bg-white p-5 text-slate-800"
    >
      {children}
    </p>
  );
}

export function BrandError({
  message,
  onRetry,
  retryLabel = "Retry",
  stale = false,
}: {
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
  stale?: boolean;
}) {
  return (
    <div
      role="alert"
      className="space-y-3 rounded-xl border border-red-300 bg-red-50 p-5 text-red-950"
    >
      <p className="font-semibold">
        {stale
          ? "This record has changed. Refresh before trying again."
          : "We could not complete this request."}
      </p>
      <p className="break-words text-base leading-7">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className={brandSecondaryButton}
        >
          {retryLabel}
        </button>
      )}
    </div>
  );
}

export function BrandSuccess({ children }: { children: ReactNode }) {
  return (
    <p
      role="status"
      className="rounded-xl border border-teal-300 bg-teal-50 p-5 font-semibold text-teal-950"
    >
      {children}
    </p>
  );
}

export function BrandStatus({ status }: { status: BrandEffectiveStatus }) {
  const color =
    status === "active"
      ? "border-teal-300 bg-teal-50 text-teal-950"
      : status === "revoked" || status === "suspended" || status === "expired"
        ? "border-red-300 bg-red-50 text-red-950"
        : "border-amber-400 bg-amber-50 text-amber-950";
  return (
    <span
      className={`inline-flex max-w-full rounded-lg border px-3 py-2 text-sm font-bold ${color}`}
    >
      {BRAND_STATUS_LABELS[status]}
    </span>
  );
}

export function brandDate(
  value: number | null | undefined,
  includeTime = false
) {
  if (value == null || !Number.isFinite(value)) return "Not recorded";
  return (
    new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "UTC",
      ...(includeTime ? { hour: "2-digit", minute: "2-digit" } : {}),
    }).format(new Date(value)) + (includeTime ? " UTC" : "")
  );
}

export function BrandAgreement({
  version = BRAND_AGREEMENT_VERSION,
}: {
  version?: string;
}) {
  return (
    <section aria-label="Brand usage agreement" className="space-y-5">
      <div>
        <h3 className="text-xl font-bold" style={brandSerif}>
          Brand usage agreement
        </h3>
        <p className="mt-2 break-words text-sm font-semibold text-slate-700">
          Version {version}
        </p>
      </div>
      <ol className="list-decimal space-y-5 pl-6">
        {BRAND_AGREEMENT.map(clause => (
          <li key={clause.title} className="pl-1">
            <h4 className="font-bold text-slate-900">{clause.title}</h4>
            <p className="mt-2 text-base leading-7 text-slate-700">
              {clause.text}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

type BrandFactsRecord = Pick<
  BrandPublicVerification,
  | "id"
  | "orgName"
  | "relationship"
  | "hubId"
  | "domains"
  | "scope"
  | "approvedAtMs"
  | "expiresAtMs"
  | "updatedAtMs"
>;
export function BrandFacts({ record }: { record: BrandFactsRecord }) {
  const facts: [string, ReactNode][] = [
    ["Authorization ID", record.id],
    ["Organization", record.orgName],
    ["Relationship", BRAND_RELATIONSHIP_LABELS[record.relationship]],
    [
      "Hub",
      record.hubId
        ? (BRAND_HUBS.find(hub => hub.id === record.hubId)?.label ??
          record.hubId)
        : "General Ability Village",
    ],
    [
      "Approved domains",
      <ul className="space-y-1">
        {record.domains.map(domain => (
          <li key={domain}>{domain}</li>
        ))}
      </ul>,
    ],
    ["Permitted scope", record.scope],
    ["Approved on", brandDate(record.approvedAtMs)],
    ["Expires on", `${brandDate(record.expiresAtMs, true)}`],
    ["Record updated", brandDate(record.updatedAtMs, true)],
  ];
  return (
    <dl className="grid gap-5 sm:grid-cols-2">
      {facts.map(([label, value]) => (
        <div key={label} className="min-w-0">
          <dt className="text-sm font-bold text-slate-700">{label}</dt>
          <dd className="mt-1 break-words text-base leading-7 text-slate-900">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function BrandSealHold() {
  return (
    <aside className="rounded-xl border border-amber-400 bg-amber-50 p-5 text-amber-950">
      <h2 className="text-lg font-bold" style={brandSerif}>
        Seal of Approval is on hold
      </h2>
      <p className="mt-2 leading-7">
        Seal permissions are disabled until the owner supplies official artwork
        and approves a substantive review standard. Sponsorship is never
        certification.
      </p>
    </aside>
  );
}

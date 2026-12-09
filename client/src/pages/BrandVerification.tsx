import React from "react";
import { Link, useRoute } from "wouter";
import { trpc } from "@/lib/trpc";
import {
  BRAND_ID_PATTERN,
  type BrandPublicVerification,
} from "@shared/brandAuthorization";
import {
  BrandError,
  BrandFacts,
  BrandLoading,
  BrandPage,
  BrandStatus,
  brandCard,
  brandDate,
  brandLink,
  brandSecondaryButton,
  brandSerif,
} from "@/components/brand/BrandUi";

export function BrandVerificationDetails({
  record,
}: {
  record: BrandPublicVerification;
}) {
  const active =
    record.effectiveStatus === "active" &&
    record.expiresAtMs > record.checkedAtMs;
  const status =
    record.effectiveStatus === "active" && !active
      ? "expired"
      : record.effectiveStatus;
  return (
    <section className={brandCard} aria-labelledby="verification-organization">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-bold uppercase tracking-wider text-teal-800">
            Public relationship record
          </p>
          <h2
            id="verification-organization"
            className="mt-2 break-words text-2xl font-bold sm:text-3xl"
            style={brandSerif}
          >
            {record.orgName}
          </h2>
        </div>
        <BrandStatus status={status} />
      </div>
      <div
        className={`my-6 rounded-xl border p-5 ${active ? "border-teal-300 bg-teal-50 text-teal-950" : "border-red-300 bg-red-50 text-red-950"}`}
      >
        <h3 className="text-lg font-bold">
          {active
            ? "Active permission for the scope below"
            : "No current permission to display these materials"}
        </h3>
        <p className="mt-2 leading-7">
          {active
            ? "This organization has permission to display the listed materials on the approved domains until expiry, subject to the usage agreement."
            : "This record is not active. It must not be used as evidence of a current brand relationship or permission to display Ability Village materials."}
        </p>
      </div>
      <BrandFacts record={record} />
      <div className="mt-6 border-t border-slate-200 pt-6">
        <h3 className="font-bold">
          {active
            ? "Authorized materials"
            : "Materials listed in this record — display is not authorized"}
        </h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 leading-7">
          {record.assets.map(asset => (
            <li key={asset.key}>{asset.label}</li>
          ))}
        </ul>
      </div>
      <p className="mt-6 rounded-xl bg-slate-100 p-4 leading-7">
        This verifies a limited brand relationship, not a professional
        certification, accreditation, clinical review, safety guarantee or
        endorsement of every service. Sponsorship is never certification.
      </p>
      <p className="mt-5 text-sm leading-6 text-slate-700">
        Checked {brandDate(record.checkedAtMs, true)}. This page refreshes every
        60 seconds while open. Permission can be suspended or revoked before the
        expiry date.
      </p>
    </section>
  );
}

export default function BrandVerification({
  id: suppliedId,
  params: routeParams,
}: {
  id?: string;
  params?: { id: string };
}) {
  const [, params] = useRoute("/brand/verify/:id");
  const id = suppliedId ?? routeParams?.id ?? params?.id ?? "";
  const valid = BRAND_ID_PATTERN.test(id);
  const verification = trpc.brandAuthorization.publicVerification.useQuery(
    { id },
    {
      enabled: valid,
      retry: false,
      refetchInterval: 60_000,
      refetchIntervalInBackground: true,
      refetchOnWindowFocus: true,
    }
  );
  return (
    <BrandPage
      title="Verify a brand authorization"
      path={valid ? `/brand/verify/${encodeURIComponent(id)}` : "/brand/verify"}
      noindex
      description="Check the current permission, organization, approved domains and usage scope of an Ability Village brand relationship."
    >
      {valid && verification.isLoading ? (
        <BrandLoading>Checking the current authorization…</BrandLoading>
      ) : valid && verification.error ? (
        <BrandError
          message="Verification is unavailable. No active permission can be confirmed right now. Refresh to check again."
          onRetry={() => {
            void verification.refetch();
          }}
          retryLabel="Retry verification"
        />
      ) : !valid || !verification.data ? (
        <section className={brandCard}>
          <h2 className="text-2xl font-bold" style={brandSerif}>
            Authorization not found
          </h2>
          <p className="mt-3 leading-7">
            There is no public authorization at this address. Check the full
            verification link. Draft records are not public and do not grant
            permission.
          </p>
          <Link href="/contact" className={`${brandLink} mt-4`}>
            Contact Ability Village
          </Link>
        </section>
      ) : (
        <>
          <BrandVerificationDetails record={verification.data} />
          <button
            type="button"
            className={brandSecondaryButton}
            disabled={verification.isFetching}
            onClick={() => {
              void verification.refetch();
            }}
          >
            {verification.isFetching ? "Checking…" : "Check status now"}
          </button>
        </>
      )}
      <nav
        aria-label="Brand information"
        className="flex flex-wrap gap-x-6 gap-y-2"
      >
        <Link href="/brand/guidelines" className={brandLink}>
          Read the usage guidelines
        </Link>
        <Link href="/brand" className={brandLink}>
          Brand resource center
        </Link>
      </nav>
    </BrandPage>
  );
}

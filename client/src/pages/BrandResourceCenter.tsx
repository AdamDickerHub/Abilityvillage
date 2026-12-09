import React, { useState } from "react";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";
import {
  BRAND_AGREEMENT_VERSION,
  BRAND_STATUS_LABELS,
  brandEmbedCode,
  brandEmbedUrl,
  brandVerificationUrl,
  getBrandAsset,
  type BrandHolderAuthorization,
} from "@shared/brandAuthorization";
import {
  BrandAgreement,
  BrandError,
  BrandFacts,
  BrandLoading,
  BrandPage,
  BrandSealHold,
  BrandStatus,
  BrandSuccess,
  brandButton,
  brandCard,
  brandDate,
  brandField,
  brandLink,
  brandSecondaryButton,
  brandSerif,
  scrollBrandTop,
} from "@/components/brand/BrandUi";

type RequestError = { message: string; data?: { code?: string } | null };

export function AuthorizedBrandMaterial({
  record,
  assetKey,
}: {
  record: BrandHolderAuthorization;
  assetKey: string;
}) {
  const [copyMessage, setCopyMessage] = useState("");
  const [previewError, setPreviewError] = useState(false);
  const asset = getBrandAsset(assetKey);
  // Fail closed before deriving either a preview URL or an embed code.
  if (
    record.effectiveStatus !== "active" ||
    record.expiresAtMs <= Date.now() ||
    !record.assetKeys.includes(assetKey) ||
    !asset?.available
  )
    return null;
  const code = brandEmbedCode(record.id, assetKey);
  const fieldId = `embed-${record.id}-${assetKey}`;
  const canPreviewHere =
    typeof window !== "undefined" &&
    window.location.protocol === "https:" &&
    ["abilityvillage.com", "www.abilityvillage.com"].includes(
      window.location.hostname
    );
  return (
    <section
      className="min-w-0 rounded-xl border border-slate-300 p-4"
      aria-labelledby={`${fieldId}-heading`}
    >
      <h4 id={`${fieldId}-heading`} className="text-lg font-bold">
        {asset.label}
      </h4>
      <p className="mt-2 text-sm leading-6 text-slate-700">
        Hosted preview. On your website this embed works only on the approved
        domains. Keep its verification link visible.
      </p>
      {!canPreviewHere ? (
        <p className="my-4 rounded-xl bg-slate-100 p-4 text-sm leading-6">
          Hosted artwork previews appear on the production Ability Village site.
          This environment does not load them. Use the authorized code below
          when your permission is active.
        </p>
      ) : previewError ? (
        <BrandError
          message="The hosted preview could not load. Check the public verification record and retry the preview."
          onRetry={() => setPreviewError(false)}
        />
      ) : (
        <iframe
          src={`/api/brand/embed/${encodeURIComponent(record.id)}/${encodeURIComponent(assetKey)}`}
          title={`${asset.label} — authorized hosted preview`}
          width="400"
          height="440"
          loading="lazy"
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin allow-top-navigation-by-user-activation allow-popups allow-popups-to-escape-sandbox"
          className="my-4 block max-w-full border-0"
          onError={() => setPreviewError(true)}
        />
      )}
      <form
        className="manus-no-record space-y-3"
        onSubmit={event => event.preventDefault()}
      >
        <label htmlFor={fieldId} className="block font-semibold">
          Embed code for {asset.label}
        </label>
        <textarea
          id={fieldId}
          readOnly
          value={code}
          rows={5}
          spellCheck={false}
          className={`${brandField} font-mono text-sm`}
          aria-describedby={`${fieldId}-help`}
          onFocus={event => event.currentTarget.select()}
        />
        <p id={`${fieldId}-help`} className="text-sm leading-6 text-slate-700">
          Copy the code unchanged. If automatic copying is unavailable, select
          this read-only code and use your device’s copy command.
        </p>
        <button
          type="button"
          className={brandSecondaryButton}
          onClick={async () => {
            try {
              if (!navigator.clipboard?.writeText)
                throw new Error("Clipboard unavailable");
              await navigator.clipboard.writeText(code);
              setCopyMessage("Embed code copied.");
            } catch {
              setCopyMessage(
                "Automatic copying is unavailable. Select the read-only code above and copy it manually."
              );
            }
          }}
        >
          Copy embed code
        </button>
        {copyMessage && (
          <p role="status" className="text-sm leading-6 text-teal-950">
            {copyMessage}
          </p>
        )}
      </form>
      <a
        href={brandVerificationUrl(record.id)}
        target="_blank"
        rel="noopener noreferrer"
        className={`${brandLink} mt-3`}
      >
        Verify this authorization (opens a new tab)
      </a>
      <a
        href={brandEmbedUrl(record.id, assetKey)}
        target="_blank"
        rel="noopener noreferrer"
        className={`${brandLink} mt-2`}
      >
        Open authorized hosted material (opens a new tab)
      </a>
    </section>
  );
}

function HolderAuthorization({
  record,
  refresh,
  reportSuccess,
}: {
  record: BrandHolderAuthorization;
  refresh: () => Promise<unknown>;
  reportSuccess: (message: string) => void;
}) {
  const [affirmed, setAffirmed] = useState(false);
  const [renewalReason, setRenewalReason] = useState("");
  const [failure, setFailure] = useState<RequestError | null>(null);
  const [stale, setStale] = useState(false);
  const failed = (error: RequestError) => {
    setFailure(error);
    if (error.data?.code === "CONFLICT") setStale(true);
  };
  const accept = trpc.brandAuthorization.acceptAgreement.useMutation({
    onError: failed,
    onSuccess: async () => {
      setFailure(null);
      setAffirmed(false);
      reportSuccess(
        "Usage agreement accepted. Your authorization has been refreshed."
      );
      scrollBrandTop();
      await refresh();
    },
  });
  const renewal = trpc.brandAuthorization.requestRenewal.useMutation({
    onError: failed,
    onSuccess: async () => {
      setFailure(null);
      setRenewalReason("");
      reportSuccess(
        "Renewal requested. An administrator must review it; this request does not approve or extend permission."
      );
      scrollBrandTop();
      await refresh();
    },
  });
  const active =
    record.effectiveStatus === "active" && record.expiresAtMs > Date.now();
  const canAccept =
    record.effectiveStatus === "awaiting_agreement" &&
    record.agreementVersion === BRAND_AGREEMENT_VERSION;
  const busy = accept.isPending || renewal.isPending;
  const id = `holder-${record.id}`;
  return (
    <article className={brandCard} aria-labelledby={`${id}-heading`}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <h3
          id={`${id}-heading`}
          className="min-w-0 break-words text-2xl font-bold"
          style={brandSerif}
        >
          {record.orgName}
        </h3>
        <BrandStatus status={record.effectiveStatus} />
      </div>
      <div className="mt-6">
        <BrandFacts record={record} />
      </div>
      <div className="mt-6 border-t border-slate-200 pt-5">
        <h4 className="font-bold">Materials in your permission</h4>
        <ul className="mt-2 list-disc space-y-1 pl-5 leading-7">
          {record.assetKeys.map(key => (
            <li key={key}>
              {getBrandAsset(key)?.label ??
                "Unrecognized material — contact Ability Village"}
            </li>
          ))}
        </ul>
        <p className="mt-4 break-words text-sm leading-6 text-slate-700">
          Agreement required: {record.agreementVersion}. Accepted:{" "}
          {record.acceptedAgreementVersion ?? "Not yet accepted"}
          {record.acceptedAtMs
            ? ` on ${brandDate(record.acceptedAtMs, true)}`
            : ""}
          .
        </p>
        <Link href="/brand/guidelines" className={`${brandLink} mt-2`}>
          Usage guidelines and agreement
        </Link>
      </div>
      {failure && (
        <div className="mt-5">
          <BrandError
            message={failure.message}
            stale={stale}
            retryLabel="Refresh authorization"
            onRetry={async () => {
              const result = await refresh();
              if (
                result &&
                typeof result === "object" &&
                "isError" in result &&
                result.isError
              )
                return;
              setFailure(null);
              setStale(false);
              setAffirmed(false);
            }}
          />
        </div>
      )}
      {canAccept && (
        <section
          className="mt-6 space-y-6 rounded-xl border border-teal-300 bg-teal-50 p-5"
          aria-labelledby={`${id}-accept-heading`}
        >
          <h4
            id={`${id}-accept-heading`}
            className="text-xl font-bold"
            style={brandSerif}
          >
            Accept the agreement before using materials
          </h4>
          <BrandAgreement version={record.agreementVersion} />
          <form
            className="manus-no-record space-y-4"
            onSubmit={event => {
              event.preventDefault();
              if (!affirmed || stale || busy) return;
              setFailure(null);
              accept.mutate({
                id: record.id,
                version: BRAND_AGREEMENT_VERSION,
                revision: record.revision,
              });
            }}
          >
            <label
              htmlFor={`${id}-affirmation`}
              className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border border-teal-400 bg-white p-4 text-base leading-7"
            >
              <input
                id={`${id}-affirmation`}
                type="checkbox"
                required
                checked={affirmed}
                onChange={event => setAffirmed(event.target.checked)}
                className="mt-1 h-5 w-5 shrink-0 accent-teal-800"
              />
              <span>
                I am authorized to act for {record.orgName}. I have read and
                accept every clause of agreement {record.agreementVersion},
                including the approved domains, scope and public verification
                details.
              </span>
            </label>
            <button
              type="submit"
              disabled={!affirmed || busy || stale}
              className={brandButton}
            >
              {accept.isPending
                ? "Accepting agreement…"
                : "Accept usage agreement"}
            </button>
          </form>
        </section>
      )}
      {!active && (
        <p className="mt-5 rounded-xl border border-amber-400 bg-amber-50 p-4 leading-7 text-amber-950">
          Hosted previews and embed codes are unavailable while this permission
          is {BRAND_STATUS_LABELS[record.effectiveStatus].toLowerCase()}. Do not
          display the materials until this record is active.
        </p>
      )}
      {active && !failure && !stale && (
        <section className="mt-6" aria-labelledby={`${id}-materials`}>
          <h4
            id={`${id}-materials`}
            className="mb-4 text-xl font-bold"
            style={brandSerif}
          >
            Your authorized hosted materials
          </h4>
          <div className="grid min-w-0 gap-5 lg:grid-cols-2">
            {record.assetKeys.map(key => (
              <AuthorizedBrandMaterial
                key={key}
                record={record}
                assetKey={key}
              />
            ))}
          </div>
        </section>
      )}
      {record.status !== "draft" && record.status !== "revoked" && (
        <section
          className="mt-6 border-t border-slate-200 pt-5"
          aria-labelledby={`${id}-renew-heading`}
        >
          <h4
            id={`${id}-renew-heading`}
            className="text-xl font-bold"
            style={brandSerif}
          >
            Request renewal review
          </h4>
          <p className="mt-2 leading-7">
            Give a reason for renewal. A request does not extend expiry, lift
            suspension or approve permission.
          </p>
          {record.renewalRequestedAtMs ? (
            <p
              role="status"
              className="mt-3 rounded-xl bg-amber-50 p-4 text-amber-950"
            >
              Pending renewal review. Requested{" "}
              {brandDate(record.renewalRequestedAtMs, true)}.
            </p>
          ) : (
            <form
              className="manus-no-record mt-4 space-y-3"
              onSubmit={event => {
                event.preventDefault();
                if (!renewalReason.trim() || stale || busy) return;
                setFailure(null);
                renewal.mutate({
                  id: record.id,
                  revision: record.revision,
                  note: renewalReason.trim(),
                });
              }}
            >
              <label
                htmlFor={`${id}-renewal-reason`}
                className="block font-semibold"
              >
                Reason for requesting renewal
              </label>
              <textarea
                id={`${id}-renewal-reason`}
                required
                minLength={3}
                maxLength={1000}
                rows={3}
                value={renewalReason}
                onChange={event => setRenewalReason(event.target.value)}
                className={brandField}
              />
              <button
                type="submit"
                className={brandButton}
                disabled={busy || stale || renewalReason.trim().length < 3}
              >
                {renewal.isPending
                  ? "Sending request…"
                  : "Request renewal review"}
              </button>
            </form>
          )}
        </section>
      )}
    </article>
  );
}

export default function BrandResourceCenter() {
  const auth = useAuth();
  const [success, setSuccess] = useState("");
  const mine = trpc.brandAuthorization.mine.useQuery(undefined, {
    enabled: auth.isAuthenticated,
    retry: false,
    refetchInterval: 60_000,
    refetchOnWindowFocus: true,
  });
  return (
    <BrandPage
      title="Brand resource center"
      path="/brand"
      description="A clear way to share your Ability Village relationship. Approved holders can review their permission, accept the usage agreement and use controlled hosted materials."
    >
      {success && <BrandSuccess>{success}</BrandSuccess>}
      <section className={brandCard} aria-labelledby="brand-introduction">
        <h2
          id="brand-introduction"
          className="text-2xl font-bold"
          style={brandSerif}
        >
          Permission for a specific relationship
        </h2>
        <div className="mt-4 max-w-3xl space-y-3 text-base leading-7">
          <p>
            Ability Village materials help a named organization describe an
            approved relationship. Permission is revocable, nontransferable and
            limited to selected materials, approved HTTPS domains and a stated
            usage scope.
          </p>
          <p>
            Use the issued server-hosted iframe embed unchanged and keep its
            verification link visible. Online hosted display can be withdrawn if
            permission ends. Screenshots, offline snapshots and copies already
            made cannot be recalled.
          </p>
          <p>
            This center does not provide permanent artwork downloads. Brand
            permission is not professional certification, accreditation or a
            general endorsement of an organization’s services.
          </p>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/contact" className={brandButton}>
            Ask about brand permission
          </Link>
          <Link href="/brand/guidelines" className={brandSecondaryButton}>
            Read usage guidelines
          </Link>
          <Link href="/account" className={brandLink}>
            Existing account
          </Link>
          {auth.user?.role === "admin" && (
            <Link href="/admin/brand-authorizations" className={brandLink}>
              Manage brand authorizations
            </Link>
          )}
        </div>
      </section>
      <BrandSealHold />
      <section aria-labelledby="your-authorizations" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-teal-800">
              Registered holders
            </p>
            <h2
              id="your-authorizations"
              className="mt-2 text-2xl font-bold"
              style={brandSerif}
            >
              Your authorizations
            </h2>
          </div>
          {auth.isAuthenticated && (
            <button
              type="button"
              className={brandSecondaryButton}
              disabled={mine.isFetching}
              onClick={() => {
                void mine.refetch();
              }}
            >
              {mine.isFetching ? "Refreshing…" : "Refresh permissions"}
            </button>
          )}
        </div>
        {auth.loading ? (
          <BrandLoading>Checking your account…</BrandLoading>
        ) : auth.error ? (
          <BrandError
            message="We could not check your account. Retry before viewing holder resources."
            onRetry={() => {
              void auth.refresh();
            }}
          />
        ) : !auth.isAuthenticated ? (
          <div className={brandCard}>
            <h3 className="text-xl font-bold" style={brandSerif}>
              Sign in with your registered holder account
            </h3>
            <p className="mt-3 max-w-3xl leading-7">
              Your private resource center shows only authorizations assigned to
              your account. Signing in does not grant brand permission. Use our
              existing contact form to ask about an application.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => startLogin()}
                className={brandButton}
              >
                Sign in to your account
              </button>
              <Link href="/contact" className={brandLink}>
                Contact Ability Village
              </Link>
            </div>
          </div>
        ) : mine.isLoading ? (
          <BrandLoading />
        ) : mine.error ? (
          <BrandError
            message={
              mine.error.data?.code === "FORBIDDEN"
                ? "This account is not allowed to access holder resources. Sign in with the assigned holder account or contact Ability Village."
                : mine.error.message
            }
            onRetry={() => {
              void mine.refetch();
            }}
            retryLabel="Retry holder resources"
          />
        ) : !mine.data?.length ? (
          <div className={brandCard}>
            <h3 className="text-xl font-bold" style={brandSerif}>
              No authorizations assigned to this account
            </h3>
            <p className="mt-3 leading-7">
              No materials are available for use. An administrator must create
              and approve a permission for your registered account before you
              can accept the agreement.
            </p>
            <Link href="/contact" className={`${brandLink} mt-3`}>
              Ask about an application or account assignment
            </Link>
          </div>
        ) : (
          mine.data.map(record => (
            <HolderAuthorization
              key={`${record.id}-${record.revision}`}
              record={record}
              refresh={() => mine.refetch()}
              reportSuccess={setSuccess}
            />
          ))
        )}
      </section>
    </BrandPage>
  );
}

import React, { useEffect, useState } from "react";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";
import {
  BRAND_AGREEMENT_VERSION,
  BRAND_ASSETS,
  BRAND_HUBS,
  BRAND_RELATIONSHIPS,
  BRAND_RELATIONSHIP_LABELS,
  BRAND_STATUS_LABELS,
  getBrandAsset,
  normalizeBrandOrigin,
  normalizeBrandWebsite,
  validateBrandScope,
  type BrandAction,
  type BrandAuthorization,
  type BrandDraftInput,
  type BrandEffectiveStatus,
  type BrandRelationship,
} from "@shared/brandAuthorization";
import {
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

type AdminError = { message: string; data?: { code?: string } | null };
type ExistingUser = { id: number; name: string | null; email: string | null };
type DraftFields = Omit<
  BrandDraftInput,
  "holderUserId" | "expiresAtMs" | "domains"
> & { holderUserId: number | null; expiryDate: string; domainsText: string };
const actionLabels: Record<BrandAction, string> = {
  approve: "Approve permission",
  suspend: "Suspend permission",
  resume: "Resume permission",
  renew: "Renew term",
  revoke: "Permanently revoke permission",
};

function dateInputValue(ms: number) {
  return new Date(ms).toISOString().slice(0, 10);
}
function expiryFromDate(value: string) {
  const ms = new Date(`${value}T23:59:59.000Z`).getTime();
  if (!Number.isFinite(ms)) throw new Error("Choose a valid expiry date.");
  return ms;
}
function draftFields(record?: BrandAuthorization): DraftFields {
  return record
    ? {
        orgName: record.orgName,
        website: record.website,
        relationship: record.relationship,
        hubId: record.hubId,
        holderUserId: record.holderUserId,
        assetKeys: [...record.assetKeys],
        domainsText: record.domains.join("\n"),
        scope: record.scope,
        expiryDate: dateInputValue(record.expiresAtMs),
        privateNotes: record.privateNotes,
      }
    : {
        orgName: "",
        website: "",
        relationship: "organization",
        hubId: null,
        holderUserId: null,
        assetKeys: [],
        domainsText: "",
        scope: "",
        expiryDate: "",
        privateNotes: "",
      };
}

export function availableBrandActions(
  record: Pick<BrandAuthorization, "status">
): BrandAction[] {
  if (record.status === "revoked") return [];
  if (record.status === "draft") return ["approve", "revoke"];
  if (record.status === "suspended") return ["resume", "renew", "revoke"];
  return ["suspend", "renew", "revoke"];
}

export function BrandDraftForm({
  record,
  onSaved,
  onCancel,
  onRefresh,
}: {
  record?: BrandAuthorization;
  onSaved: (record: BrandAuthorization, message: string) => Promise<void>;
  onCancel: () => void;
  onRefresh?: () => Promise<boolean>;
}) {
  const [fields, setFields] = useState<DraftFields>(() => draftFields(record));
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState<ExistingUser | null>(null);
  const [failure, setFailure] = useState<AdminError | null>(null);
  const [stale, setStale] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query.trim()), 300);
    return () => clearTimeout(timer);
  }, [query]);
  const users = trpc.brandAuthorization.adminUsers.useQuery(
    { query: debouncedQuery },
    { enabled: debouncedQuery.length >= 2, retry: false }
  );
  const failed = (error: AdminError) => {
    setFailure(error);
    if (error.data?.code === "CONFLICT") setStale(true);
  };
  const create = trpc.brandAuthorization.create.useMutation({
    onError: failed,
    onSuccess: async result => {
      await onSaved(
        result,
        "Draft created. It is not authorized. Review the details before a separate approval action."
      );
    },
  });
  const update = trpc.brandAuthorization.updateDraft.useMutation({
    onError: failed,
    onSuccess: async result => {
      await onSaved(
        result,
        "Draft saved. It still needs a separate approval action and holder agreement acceptance."
      );
    },
  });
  const busy = create.isPending || update.isPending;
  const set = <K extends keyof DraftFields>(key: K, value: DraftFields[K]) =>
    setFields(current => ({ ...current, [key]: value }));
  const catalog = BRAND_ASSETS.filter(
    asset => asset.available && (!asset.hubId || asset.hubId === fields.hubId)
  );
  const prefix = record ? `draft-${record.id}` : "new-brand-draft";
  const currentHolderLabel = selectedUser
    ? `${selectedUser.name || "Unnamed account"} — ${selectedUser.email || "No email recorded"} (ID ${selectedUser.id})`
    : `Assigned registered account (ID ${fields.holderUserId})`;
  return (
    <section className={brandCard} aria-labelledby={`${prefix}-heading`}>
      <h2
        id={`${prefix}-heading`}
        className="text-2xl font-bold"
        style={brandSerif}
      >
        {record ? "Edit draft" : "Create a draft"}
      </h2>
      <p className="mt-3 leading-7">
        Assign an existing registered holder account. Saving a draft does not
        grant permission or publish a verification record.
      </p>
      {failure && (
        <div className="mt-5">
          <BrandError
            message={failure.message}
            stale={stale}
            onRetry={
              stale && onRefresh
                ? async () => {
                    if (await onRefresh()) {
                      setStale(false);
                      setFailure(null);
                    }
                  }
                : () => setFailure(null)
            }
            retryLabel={stale ? "Refresh record" : "Review fields and retry"}
          />
        </div>
      )}
      <form
        className="manus-no-record mt-6 space-y-6"
        onSubmit={event => {
          event.preventDefault();
          if (busy || stale) return;
          try {
            const input: BrandDraftInput = {
              orgName: fields.orgName.trim(),
              website: normalizeBrandWebsite(fields.website),
              relationship: fields.relationship,
              hubId: fields.hubId,
              holderUserId: fields.holderUserId ?? 0,
              assetKeys: fields.assetKeys,
              domains: fields.domainsText
                .split(/\r?\n/)
                .map(value => value.trim())
                .filter(Boolean)
                .map(normalizeBrandOrigin),
              scope: fields.scope.trim(),
              expiresAtMs: expiryFromDate(fields.expiryDate),
              privateNotes: fields.privateNotes.trim(),
            };
            validateBrandScope(input);
            if (input.orgName.length < 2 || input.scope.length < 10)
              throw new Error(
                "Enter an organization name of at least two characters and a precise public usage scope of at least ten characters."
              );
            setFailure(null);
            if (record)
              update.mutate({
                id: record.id,
                revision: record.revision,
                ...input,
              });
            else create.mutate(input);
          } catch (error) {
            setFailure({
              message:
                error instanceof Error
                  ? error.message
                  : "Review the draft fields.",
            });
          }
        }}
      >
        <fieldset
          disabled={busy || stale}
          className="grid min-w-0 gap-6 sm:grid-cols-2"
        >
          <legend className="sr-only">Draft identity and scope</legend>
          <div>
            <label htmlFor={`${prefix}-organization`} className="font-semibold">
              Organization name
            </label>
            <input
              id={`${prefix}-organization`}
              required
              minLength={2}
              maxLength={200}
              autoComplete="organization"
              value={fields.orgName}
              onChange={event => set("orgName", event.target.value)}
              className={brandField}
            />
          </div>
          <div>
            <label htmlFor={`${prefix}-website`} className="font-semibold">
              Organization website (HTTPS)
            </label>
            <input
              id={`${prefix}-website`}
              type="url"
              required
              maxLength={2000}
              value={fields.website}
              onChange={event => set("website", event.target.value)}
              className={brandField}
              aria-describedby={`${prefix}-website-help`}
            />
            <p
              id={`${prefix}-website-help`}
              className="mt-2 text-sm leading-6 text-slate-700"
            >
              Its HTTPS origin must also appear in approved domains.
            </p>
          </div>
          <div>
            <label htmlFor={`${prefix}-relationship`} className="font-semibold">
              Proposed relationship
            </label>
            <select
              id={`${prefix}-relationship`}
              value={fields.relationship}
              onChange={event =>
                set("relationship", event.target.value as BrandRelationship)
              }
              className={brandField}
            >
              {BRAND_RELATIONSHIPS.map(value => (
                <option key={value} value={value}>
                  {BRAND_RELATIONSHIP_LABELS[value]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor={`${prefix}-hub`} className="font-semibold">
              Single hub (required for a hub leader)
            </label>
            <select
              id={`${prefix}-hub`}
              value={fields.hubId ?? ""}
              required={fields.relationship === "hub_leader"}
              onChange={event => {
                const hubId = event.target.value || null;
                setFields(current => ({
                  ...current,
                  hubId,
                  assetKeys: current.assetKeys.filter(key => {
                    const asset = getBrandAsset(key);
                    return (
                      asset?.available &&
                      (!asset.hubId || asset.hubId === hubId)
                    );
                  }),
                }));
              }}
              className={brandField}
            >
              <option value="">General Ability Village — no hub</option>
              {BRAND_HUBS.map(hub => (
                <option key={hub.id} value={hub.id}>
                  {hub.label}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2 space-y-3">
            <div>
              <label
                htmlFor={`${prefix}-account-search`}
                className="font-semibold"
              >
                Find an existing holder account
              </label>
              <input
                id={`${prefix}-account-search`}
                type="search"
                maxLength={200}
                value={query}
                onChange={event => setQuery(event.target.value)}
                className={brandField}
                aria-describedby={`${prefix}-account-help`}
                autoComplete="off"
              />
              <p
                id={`${prefix}-account-help`}
                className="mt-2 text-sm leading-6 text-slate-700"
              >
                Search by account name or email with at least two characters.
                Choose a result below; an account cannot be created here.
              </p>
            </div>
            {debouncedQuery.length >= 2 && users.isLoading && (
              <BrandLoading>Searching registered accounts…</BrandLoading>
            )}
            {users.error && (
              <BrandError
                message={users.error.message}
                onRetry={() => {
                  void users.refetch();
                }}
                retryLabel="Retry account search"
              />
            )}
            {debouncedQuery.length >= 2 &&
              !users.isLoading &&
              !users.error &&
              !users.data?.length && (
                <p role="status" className="text-slate-700">
                  No matching registered accounts. Try a different name or
                  email.
                </p>
              )}
            <div>
              <label htmlFor={`${prefix}-holder`} className="font-semibold">
                Registered holder account
              </label>
              <select
                id={`${prefix}-holder`}
                required
                value={fields.holderUserId ?? ""}
                onChange={event => {
                  const id = Number(event.target.value);
                  const found = users.data?.find(user => user.id === id);
                  set(
                    "holderUserId",
                    Number.isSafeInteger(id) && id > 0 ? id : null
                  );
                  setSelectedUser(found ?? null);
                }}
                className={brandField}
              >
                <option value="">Choose a registered account</option>
                {fields.holderUserId && (
                  <option value={fields.holderUserId}>
                    {currentHolderLabel}
                  </option>
                )}
                {users.data
                  ?.filter(user => user.id !== fields.holderUserId)
                  .map(user => (
                    <option key={user.id} value={user.id}>
                      {user.name || "Unnamed account"} —{" "}
                      {user.email || "No email recorded"} (ID {user.id})
                    </option>
                  ))}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor={`${prefix}-domains`} className="font-semibold">
              Approved HTTPS domains — one origin per line
            </label>
            <textarea
              id={`${prefix}-domains`}
              required
              rows={5}
              maxLength={3000}
              value={fields.domainsText}
              onChange={event => set("domainsText", event.target.value)}
              className={brandField}
              aria-describedby={`${prefix}-domains-help`}
              spellCheck={false}
            />
            <p
              id={`${prefix}-domains-help`}
              className="mt-2 text-sm leading-6 text-slate-700"
            >
              Enter 1–10 exact public HTTPS origins. Include https://, with no
              path, port, wildcard, IP address or localhost. Permission is
              limited to these origins.
            </p>
          </div>
          <div>
            <label htmlFor={`${prefix}-scope`} className="font-semibold">
              Precise public usage scope
            </label>
            <textarea
              id={`${prefix}-scope`}
              required
              minLength={10}
              maxLength={2000}
              rows={5}
              value={fields.scope}
              onChange={event => set("scope", event.target.value)}
              className={brandField}
              aria-describedby={`${prefix}-scope-help`}
            />
            <p
              id={`${prefix}-scope-help`}
              className="mt-2 text-sm leading-6 text-slate-700"
            >
              Explain where and why the organization may display the selected
              materials. This text appears in public verification.
            </p>
          </div>
          <div>
            <label htmlFor={`${prefix}-expiry`} className="font-semibold">
              Expiry date (UTC)
            </label>
            <input
              id={`${prefix}-expiry`}
              type="date"
              required
              value={fields.expiryDate}
              onChange={event => set("expiryDate", event.target.value)}
              className={brandField}
              aria-describedby={`${prefix}-expiry-help`}
            />
            <p
              id={`${prefix}-expiry-help`}
              className="mt-2 text-sm leading-6 text-slate-700"
            >
              The term ends at 23:59:59 UTC on this date. Choose a future date
              within two years.
            </p>
          </div>
          <div>
            <label htmlFor={`${prefix}-notes`} className="font-semibold">
              Private administrative notes (optional)
            </label>
            <textarea
              id={`${prefix}-notes`}
              maxLength={4000}
              rows={3}
              value={fields.privateNotes}
              onChange={event => set("privateNotes", event.target.value)}
              className={brandField}
              aria-describedby={`${prefix}-notes-help`}
            />
            <p
              id={`${prefix}-notes-help`}
              className="mt-2 text-sm leading-6 text-slate-700"
            >
              Visible only to administrators, not holders or public
              verification.
            </p>
          </div>
        </fieldset>
        <fieldset
          disabled={busy || stale}
          className="min-w-0 rounded-xl border border-slate-300 p-4"
        >
          <legend className="px-2 font-bold">
            Proposed materials — select 1–6
          </legend>
          <p className="mb-3 text-sm leading-6 text-slate-700">
            General materials and artwork for the selected hub only. No artwork
            is issued by selecting it.
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {catalog.map(asset => (
              <label
                key={asset.key}
                htmlFor={`${prefix}-asset-${asset.key}`}
                className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-slate-300 p-3 text-base"
              >
                <input
                  id={`${prefix}-asset-${asset.key}`}
                  type="checkbox"
                  className="h-5 w-5 shrink-0 accent-teal-800"
                  checked={fields.assetKeys.includes(asset.key)}
                  onChange={event =>
                    set(
                      "assetKeys",
                      event.target.checked
                        ? [...fields.assetKeys, asset.key]
                        : fields.assetKeys.filter(key => key !== asset.key)
                    )
                  }
                />
                <span>{asset.label}</span>
              </label>
            ))}
          </div>
          <label
            htmlFor={`${prefix}-seal-held`}
            className="mt-3 flex min-h-11 items-center gap-3 rounded-lg border border-amber-400 bg-amber-50 p-3 text-amber-950"
          >
            <input
              id={`${prefix}-seal-held`}
              type="checkbox"
              disabled
              checked={false}
              className="h-5 w-5 shrink-0"
            />
            <span>
              Seal of Approval — disabled. Official artwork and owner-approved
              review criteria are required.
            </span>
          </label>
        </fieldset>
        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            className={brandButton}
            disabled={busy || stale}
          >
            {busy
              ? "Saving draft…"
              : record
                ? "Save draft changes"
                : "Create draft — no permission issued"}
          </button>
          <button
            type="button"
            className={brandSecondaryButton}
            onClick={onCancel}
            disabled={busy}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export function BrandActionForm({
  record,
  onSaved,
  refresh,
}: {
  record: BrandAuthorization;
  onSaved: (message: string) => Promise<void>;
  refresh: () => Promise<boolean>;
}) {
  const actions = availableBrandActions(record);
  const [action, setAction] = useState<BrandAction | "">("");
  const [note, setNote] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [failure, setFailure] = useState<AdminError | null>(null);
  const [stale, setStale] = useState(false);
  const mutation = trpc.brandAuthorization.action.useMutation({
    onError: error => {
      setFailure(error);
      setConfirmed(false);
      if (error.data?.code === "CONFLICT") setStale(true);
    },
    onSuccess: async () => {
      setFailure(null);
      setAction("");
      setNote("");
      setExpiryDate("");
      setConfirmed(false);
      await onSaved(
        "Administrative action saved. The current record and audit history have been refreshed."
      );
    },
  });
  const prefix = `action-${record.id}`;
  const needsConfirmation = action === "approve" || action === "revoke";
  const run = () => {
    if (
      !action ||
      !actions.includes(action) ||
      note.trim().length < 3 ||
      stale ||
      mutation.isPending
    )
      return;
    try {
      const expiresAtMs =
        action === "renew" ? expiryFromDate(expiryDate) : undefined;
      if (
        expiresAtMs !== undefined &&
        (expiresAtMs <= record.expiresAtMs ||
          expiresAtMs <= Date.now() ||
          expiresAtMs > Date.now() + 2 * 366 * 86400000)
      )
        throw new Error(
          "Renewal must extend the current expiry, be in the future and be within two years."
        );
      setFailure(null);
      mutation.mutate({
        id: record.id,
        revision: record.revision,
        action,
        note: note.trim(),
        ...(expiresAtMs !== undefined ? { expiresAtMs } : {}),
      });
    } catch (error) {
      setFailure({
        message:
          error instanceof Error ? error.message : "Review the action fields.",
      });
    }
  };
  if (!actions.length)
    return (
      <p className="rounded-xl border border-red-300 bg-red-50 p-5 leading-7 text-red-950">
        This authorization is permanently revoked. It cannot be resumed or
        renewed. A new permission would need a separate draft and review.
      </p>
    );
  return (
    <section
      aria-labelledby={`${prefix}-heading`}
      className="mt-6 border-t border-slate-300 pt-6"
    >
      <h3
        id={`${prefix}-heading`}
        className="text-xl font-bold"
        style={brandSerif}
      >
        Administrative action
      </h3>
      <p className="mt-2 leading-7">
        Every action requires a reason and applies to this exact record revision
        ({record.revision}). Renewal keeps a suspension in place. Resume does
        not extend expiry or replace holder acceptance.
      </p>
      {failure && (
        <div className="mt-4">
          <BrandError
            message={failure.message}
            stale={stale}
            retryLabel="Refresh record before retrying"
            onRetry={async () => {
              if (await refresh()) {
                setStale(false);
                setFailure(null);
                setConfirmed(false);
              }
            }}
          />
        </div>
      )}
      <form
        className="manus-no-record mt-5 space-y-4"
        onSubmit={event => {
          event.preventDefault();
          if (needsConfirmation) setConfirmed(true);
          else run();
        }}
      >
        <fieldset disabled={mutation.isPending || stale} className="space-y-4">
          <legend className="sr-only">Action for this authorization</legend>
          <div>
            <label htmlFor={`${prefix}-kind`} className="font-semibold">
              Action
            </label>
            <select
              id={`${prefix}-kind`}
              required
              value={action}
              onChange={event => {
                setAction(event.target.value as BrandAction | "");
                setConfirmed(false);
              }}
              className={brandField}
            >
              <option value="">Choose an action</option>
              {actions.map(value => (
                <option key={value} value={value}>
                  {actionLabels[value]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor={`${prefix}-reason`} className="font-semibold">
              Required reason (private audit history)
            </label>
            <textarea
              id={`${prefix}-reason`}
              required
              minLength={3}
              maxLength={1000}
              rows={3}
              value={note}
              onChange={event => {
                setNote(event.target.value);
                setConfirmed(false);
              }}
              className={brandField}
            />
          </div>
          {action === "renew" && (
            <div>
              <label htmlFor={`${prefix}-expiry`} className="font-semibold">
                New expiry date (UTC)
              </label>
              <input
                id={`${prefix}-expiry`}
                type="date"
                required
                value={expiryDate}
                onChange={event => setExpiryDate(event.target.value)}
                className={brandField}
                aria-describedby={`${prefix}-expiry-help`}
              />
              <p
                id={`${prefix}-expiry-help`}
                className="mt-2 text-sm leading-6 text-slate-700"
              >
                Ends at 23:59:59 UTC. Must extend the current expiry and be
                within two years.
              </p>
            </div>
          )}
          {action === "approve" && (
            <p className="rounded-xl bg-amber-50 p-4 leading-7 text-amber-950">
              Approval will publish the organization’s relationship record.
              Materials remain unavailable until the holder accepts agreement{" "}
              {BRAND_AGREEMENT_VERSION}.
            </p>
          )}
          {action === "revoke" && (
            <p className="rounded-xl bg-red-50 p-4 leading-7 text-red-950">
              Revocation is permanent. It withdraws hosted display but cannot
              recall screenshots, offline snapshots or copies already made.
            </p>
          )}
          {!confirmed && (
            <button
              type="submit"
              className={brandButton}
              disabled={!action || note.trim().length < 3}
            >
              {mutation.isPending
                ? "Saving action…"
                : needsConfirmation
                  ? "Review confirmation"
                  : action
                    ? actionLabels[action]
                    : "Choose an action"}
            </button>
          )}
        </fieldset>
        {confirmed && needsConfirmation && (
          <div
            className="space-y-4 rounded-xl border border-amber-400 bg-amber-50 p-5 text-amber-950"
            role="group"
            aria-labelledby={`${prefix}-confirm-heading`}
          >
            <h4 id={`${prefix}-confirm-heading`} className="font-bold">
              Confirm{" "}
              {action === "revoke" ? "permanent revocation" : "approval"} for{" "}
              {record.orgName}
            </h4>
            <p className="break-words leading-7">
              Record {record.id}, revision {record.revision}. Approved domains:{" "}
              {record.domains.join(", ")}. Scope: {record.scope}
            </p>
            <p className="whitespace-pre-wrap break-words leading-7">
              Reason: {note.trim()}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={run}
                disabled={mutation.isPending || stale}
                className={
                  action === "revoke"
                    ? `${brandButton} !bg-red-800 hover:!bg-red-900`
                    : brandButton
                }
              >
                {mutation.isPending
                  ? "Saving action…"
                  : action === "revoke"
                    ? "Confirm permanent revocation"
                    : "Confirm approval"}
              </button>
              <button
                type="button"
                className={brandSecondaryButton}
                disabled={mutation.isPending}
                onClick={() => setConfirmed(false)}
              >
                Cancel confirmation
              </button>
            </div>
          </div>
        )}
      </form>
    </section>
  );
}

function AdminBrandWorkspace() {
  const utils = trpc.useUtils();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<BrandEffectiveStatus | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState(false);
  const [success, setSuccess] = useState("");
  const list = trpc.brandAuthorization.adminList.useQuery(undefined, {
    retry: false,
  });
  const detail = trpc.brandAuthorization.adminDetail.useQuery(
    { id: selectedId ?? "" },
    { enabled: Boolean(selectedId), retry: false }
  );
  const refreshDetail = async () => {
    const result = await detail.refetch();
    await list.refetch();
    return !result.isError;
  };
  const saved = async (message: string) => {
    setSuccess(message);
    setEditing(false);
    scrollBrandTop();
    await Promise.all([
      utils.brandAuthorization.adminList.invalidate(),
      utils.brandAuthorization.adminDetail.invalidate(),
      utils.brandAuthorization.mine.invalidate(),
      utils.brandAuthorization.publicVerification.invalidate(),
    ]);
  };
  const onDraftSaved = async (record: BrandAuthorization, message: string) => {
    setCreating(false);
    setSelectedId(record.id);
    await saved(message);
  };
  const term = search.trim().toLowerCase();
  const records = (list.data ?? []).filter(
    record =>
      (status === "all" ||
        record.effectiveStatus === status ||
        record.status === status) &&
      (!term ||
        [
          record.orgName,
          record.id,
          record.website,
          record.scope,
          ...record.domains,
        ].some(value => value.toLowerCase().includes(term)))
  );
  const record =
    !detail.error &&
    !detail.isLoading &&
    detail.data?.authorization.id === selectedId
      ? detail.data.authorization
      : null;
  return (
    <div className="space-y-7">
      {success && <BrandSuccess>{success}</BrandSuccess>}
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/admin" className={brandLink}>
          Admin dashboard
        </Link>
        <Link href="/brand" className={brandLink}>
          Holder resource center
        </Link>
        <button
          type="button"
          className={brandButton}
          onClick={() => {
            setCreating(true);
            setEditing(false);
            setSuccess("");
          }}
        >
          Create draft
        </button>
        <button
          type="button"
          className={brandSecondaryButton}
          disabled={list.isFetching || detail.isFetching}
          onClick={() => {
            void list.refetch();
            if (selectedId) void detail.refetch();
          }}
        >
          {list.isFetching || detail.isFetching
            ? "Refreshing…"
            : "Refresh records"}
        </button>
      </div>
      <BrandSealHold />
      {creating && (
        <BrandDraftForm
          key="create"
          onSaved={onDraftSaved}
          onCancel={() => setCreating(false)}
        />
      )}
      <section
        className={`${brandCard} manus-no-record`}
        aria-labelledby="admin-brand-list"
      >
        <h2
          id="admin-brand-list"
          className="text-2xl font-bold"
          style={brandSerif}
        >
          Authorization records
        </h2>
        <p className="mt-3 leading-7">
          The newest 200 records, including drafts and inactive permissions.
          Search and filters apply to this bounded list. No permission is issued
          automatically.
        </p>
        <form
          className="manus-no-record mt-5 grid gap-4 sm:grid-cols-2"
          onSubmit={event => event.preventDefault()}
        >
          <div>
            <label htmlFor="admin-brand-search" className="font-semibold">
              Search organization, ID, domain or scope
            </label>
            <input
              id="admin-brand-search"
              type="search"
              value={search}
              onChange={event => setSearch(event.target.value)}
              className={brandField}
            />
          </div>
          <div>
            <label htmlFor="admin-brand-status" className="font-semibold">
              Filter status
            </label>
            <select
              id="admin-brand-status"
              value={status}
              onChange={event =>
                setStatus(event.target.value as BrandEffectiveStatus | "all")
              }
              className={brandField}
            >
              <option value="all">All statuses</option>
              {Object.entries(BRAND_STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {value === "approved"
                    ? "Approved records — any effective status"
                    : label}
                </option>
              ))}
            </select>
          </div>
        </form>
        <div className="mt-5">
          {list.isLoading ? (
            <BrandLoading />
          ) : list.error ? (
            <BrandError
              message={
                list.error.data?.code === "FORBIDDEN"
                  ? "Administrator access is required. This account cannot manage authorizations."
                  : list.error.message
              }
              onRetry={() => {
                void list.refetch();
              }}
            />
          ) : !records.length ? (
            <p role="status" className="rounded-xl bg-slate-100 p-5">
              {list.data?.length
                ? "No records match these filters."
                : "No authorization records have been created."}
            </p>
          ) : (
            <ul className="space-y-3">
              {records.map(item => (
                <li
                  key={item.id}
                  className="flex min-w-0 flex-wrap items-start justify-between gap-4 rounded-xl border border-slate-300 p-4"
                >
                  <div className="min-w-0 flex-1">
                    <h3 className="break-words text-lg font-bold">
                      {item.orgName}
                    </h3>
                    <p className="mt-1 break-words text-sm leading-6 text-slate-700">
                      {item.id} · Revision {item.revision}
                    </p>
                    <p className="mt-2 break-words leading-7">
                      {item.domains.join(", ")}
                    </p>
                    <p className="mt-1 text-sm leading-6">
                      Expires {brandDate(item.expiresAtMs, true)}
                    </p>
                    {item.renewalRequestedAtMs && (
                      <p className="mt-2 font-semibold text-amber-900">
                        Pending renewal review
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <BrandStatus status={item.effectiveStatus} />
                    <button
                      type="button"
                      className={brandSecondaryButton}
                      aria-pressed={selectedId === item.id}
                      onClick={() => {
                        setSelectedId(item.id);
                        setEditing(false);
                      }}
                      aria-label={`View record for ${item.orgName}`}
                    >
                      View record
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      {selectedId && (
        <section
          className={`${brandCard} manus-no-record`}
          aria-labelledby="admin-brand-detail"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2
              id="admin-brand-detail"
              className="text-2xl font-bold"
              style={brandSerif}
            >
              Record detail and history
            </h2>
            <button
              type="button"
              className={brandSecondaryButton}
              onClick={() => {
                setSelectedId(null);
                setEditing(false);
              }}
            >
              Close detail
            </button>
          </div>
          {detail.isLoading ? (
            <div className="mt-5">
              <BrandLoading>Loading record and audit history…</BrandLoading>
            </div>
          ) : detail.error ? (
            <div className="mt-5">
              <BrandError
                message={detail.error.message}
                onRetry={() => {
                  void detail.refetch();
                }}
                retryLabel="Retry record detail"
              />
            </div>
          ) : !record ? (
            <p className="mt-5 leading-7">
              This record is unavailable. Refresh the records list before
              continuing.
            </p>
          ) : (
            <div className="mt-6 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="break-words text-xl font-bold">
                  {record.orgName}
                </h3>
                <BrandStatus status={record.effectiveStatus} />
              </div>
              <BrandFacts record={record} />
              <dl className="grid gap-5 sm:grid-cols-2">
                <div>
                  <dt className="text-sm font-bold text-slate-700">
                    Registered holder account
                  </dt>
                  <dd className="mt-1">ID {record.holderUserId}</dd>
                </div>
                <div>
                  <dt className="text-sm font-bold text-slate-700">Revision</dt>
                  <dd className="mt-1">{record.revision}</dd>
                </div>
                <div>
                  <dt className="text-sm font-bold text-slate-700">
                    Agreement required
                  </dt>
                  <dd className="mt-1 break-words">
                    {record.agreementVersion}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-bold text-slate-700">
                    Agreement accepted
                  </dt>
                  <dd className="mt-1 break-words">
                    {record.acceptedAgreementVersion ?? "Not accepted"}
                    {record.acceptedAtMs
                      ? ` · ${brandDate(record.acceptedAtMs, true)}`
                      : ""}
                  </dd>
                </div>
              </dl>
              <div>
                <h4 className="font-bold">Selected materials</h4>
                <ul className="mt-2 list-disc space-y-1 pl-5 leading-7">
                  {record.assetKeys.map(key => (
                    <li key={key}>{getBrandAsset(key)?.label ?? key}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-bold">Private administrative notes</h4>
                <p className="mt-2 whitespace-pre-wrap break-words leading-7">
                  {record.privateNotes || "No private notes."}
                </p>
              </div>
              {record.renewalRequestedAtMs && (
                <p
                  role="status"
                  className="rounded-xl border border-amber-400 bg-amber-50 p-4 text-amber-950"
                >
                  Pending renewal review. Requested{" "}
                  {brandDate(record.renewalRequestedAtMs, true)}. The request
                  has not extended permission.
                </p>
              )}
              {record.status === "draft" && !editing && (
                <button
                  type="button"
                  className={brandSecondaryButton}
                  onClick={() => setEditing(true)}
                >
                  Edit draft
                </button>
              )}
              {record.status === "draft" && editing && (
                <BrandDraftForm
                  key={`${record.id}-${record.revision}`}
                  record={record}
                  onSaved={onDraftSaved}
                  onCancel={() => setEditing(false)}
                  onRefresh={refreshDetail}
                />
              )}
              {!editing && (
                <BrandActionForm
                  key={`${record.id}-${record.revision}`}
                  record={record}
                  onSaved={saved}
                  refresh={refreshDetail}
                />
              )}
              <section
                className="border-t border-slate-300 pt-6"
                aria-labelledby="brand-audit-heading"
              >
                <h3
                  id="brand-audit-heading"
                  className="text-xl font-bold"
                  style={brandSerif}
                >
                  Append-only audit history
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  Administrative reasons and actor account IDs are private.
                  History cannot be edited here.
                </p>
                {detail.data?.events.length ? (
                  <ol className="mt-5 space-y-3">
                    {detail.data.events.map(event => (
                      <li
                        key={event.id}
                        className="rounded-xl border border-slate-300 p-4"
                      >
                        <div className="flex flex-wrap justify-between gap-2">
                          <h4 className="font-bold">
                            {event.action.replace(/_/g, " ")}
                          </h4>
                          <p className="text-sm text-slate-700">
                            {brandDate(event.createdAtMs, true)}
                          </p>
                        </div>
                        <p className="mt-2 text-sm leading-6">
                          Actor account {event.actorUserId} · Revision{" "}
                          {event.revision} · {event.fromStatus ?? "New record"}{" "}
                          → {event.toStatus}
                        </p>
                        <p className="mt-3 whitespace-pre-wrap break-words leading-7">
                          {event.note || "No note recorded."}
                        </p>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="mt-4 leading-7">
                    No audit events are available.
                  </p>
                )}
              </section>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default function AdminBrandAuthorizations() {
  const auth = useAuth();
  return (
    <BrandPage
      title="Manage brand authorizations"
      eyebrow="Administrator workspace"
      path="/admin/brand-authorizations"
      noindex
      description="Create and review limited brand permissions, manage their terms and keep a private audit history. Only existing administrators may issue permissions."
    >
      {auth.loading ? (
        <BrandLoading>Checking administrator access…</BrandLoading>
      ) : auth.error ? (
        <BrandError
          message="We could not check your account. No administrative records are available until access is confirmed."
          onRetry={() => {
            void auth.refresh();
          }}
        />
      ) : !auth.isAuthenticated ? (
        <section className={brandCard}>
          <h2 className="text-2xl font-bold" style={brandSerif}>
            Sign in to continue
          </h2>
          <p className="mt-3 leading-7">
            Use your existing Ability Village administrator account. Signing in
            does not grant administrative access.
          </p>
          <button
            type="button"
            className={`${brandButton} mt-5`}
            onClick={() => startLogin()}
          >
            Sign in
          </button>
        </section>
      ) : auth.user?.role !== "admin" ? (
        <section className={brandCard}>
          <h2 className="text-2xl font-bold" style={brandSerif}>
            Administrator access required
          </h2>
          <p className="mt-3 leading-7">
            This account cannot create, approve or manage brand authorizations.
            Holder resources are available separately for permissions assigned
            to your account.
          </p>
          <Link href="/brand" className={`${brandLink} mt-4`}>
            Open the brand resource center
          </Link>
        </section>
      ) : (
        <AdminBrandWorkspace />
      )}
    </BrandPage>
  );
}

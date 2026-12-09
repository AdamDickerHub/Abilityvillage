import React, { createElement, type ReactElement } from "react";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  BRAND_AGREEMENT,
  BRAND_AGREEMENT_VERSION,
  type BrandAuthorization,
  type BrandHolderAuthorization,
  type BrandPublicVerification,
} from "../shared/brandAuthorization";

const mocks = vi.hoisted(() => ({
  auth: {
    user: null as { id: number; role: string } | null,
    loading: false,
    error: null as Error | null,
    isAuthenticated: false,
    refresh: vi.fn(),
  },
  mine: {
    data: [] as BrandHolderAuthorization[] | undefined,
    isLoading: false,
    isFetching: false,
    error: null as { message: string; data?: { code?: string } } | null,
    refetch: vi.fn(),
  },
  verification: {
    data: null as BrandPublicVerification | null,
    isLoading: false,
    isFetching: false,
    error: null as Error | null,
    refetch: vi.fn(),
  },
  mutation: vi.fn(),
}));
vi.mock("../client/src/components/Header", () => ({ default: () => null }));
vi.mock("../client/src/components/Footer", () => ({ default: () => null }));
vi.mock("../client/src/components/SEO", () => ({ default: () => null }));
vi.mock("../client/src/_core/hooks/useAuth", () => ({
  useAuth: () => mocks.auth,
}));
vi.mock("../client/src/const", () => ({ startLogin: vi.fn() }));
vi.mock("../client/src/lib/trpc", () => ({
  trpc: {
    useUtils: () => ({}),
    brandAuthorization: {
      mine: { useQuery: () => mocks.mine },
      publicVerification: { useQuery: () => mocks.verification },
      adminUsers: {
        useQuery: () => ({
          data: [],
          isLoading: false,
          error: null,
          refetch: vi.fn(),
        }),
      },
      create: {
        useMutation: () => ({ mutate: mocks.mutation, isPending: false }),
      },
      updateDraft: {
        useMutation: () => ({ mutate: mocks.mutation, isPending: false }),
      },
      action: {
        useMutation: () => ({ mutate: mocks.mutation, isPending: false }),
      },
      acceptAgreement: {
        useMutation: () => ({ mutate: mocks.mutation, isPending: false }),
      },
      requestRenewal: {
        useMutation: () => ({ mutate: mocks.mutation, isPending: false }),
      },
    },
  },
}));
import BrandResourceCenter, {
  AuthorizedBrandMaterial,
} from "../client/src/pages/BrandResourceCenter";
import BrandGuidelines from "../client/src/pages/BrandGuidelines";
import BrandVerification, {
  BrandVerificationDetails,
} from "../client/src/pages/BrandVerification";
import AdminBrandAuthorizations, {
  BrandActionForm,
  BrandDraftForm,
  availableBrandActions,
} from "../client/src/pages/AdminBrandAuthorizations";

const source = (relative: string) =>
  readFileSync(new URL(`../${relative}`, import.meta.url), "utf8");
const render = (element: ReactElement, path = "/brand") =>
  renderToStaticMarkup(
    createElement(Router, { ssrPath: path, children: element })
  );
const id = "AVB-00000000-0000-4000-8000-000000000001";
// These are in-memory render fixtures only. They are never sent to a server or database.
const record: BrandAuthorization = {
  id,
  orgName: "Render fixture only",
  website: "https://example.org",
  relationship: "partner",
  hubId: null,
  holderUserId: 42,
  assetKeys: ["logo"],
  domains: ["https://example.org"],
  scope: "Render-only scope for isolated tests",
  expiresAtMs: Date.now() + 86_400_000,
  status: "approved",
  effectiveStatus: "active",
  agreementVersion: BRAND_AGREEMENT_VERSION,
  acceptedAgreementVersion: BRAND_AGREEMENT_VERSION,
  acceptedAtMs: 1_790_000_000_000,
  createdAtMs: 1_790_000_000_000,
  updatedAtMs: 1_790_000_000_000,
  approvedAtMs: 1_790_000_000_000,
  approvedByUserId: 1,
  revision: 2,
  privateNotes: "PRIVATE RENDER FIXTURE",
  renewalRequestedAtMs: null,
};
const holder: BrandHolderAuthorization = (() => {
  const { privateNotes: _notes, approvedByUserId: _approver, ...safe } = record;
  return safe;
})();
const verification: BrandPublicVerification = {
  id,
  orgName: record.orgName,
  website: record.website,
  relationship: record.relationship,
  hubId: record.hubId,
  domains: record.domains,
  scope: record.scope,
  expiresAtMs: record.expiresAtMs,
  approvedAtMs: record.approvedAtMs,
  updatedAtMs: record.updatedAtMs,
  effectiveStatus: "active",
  assets: [{ key: "logo", label: "Ability Village logo" }],
  checkedAtMs: Date.now(),
};

function assertNativeLabels(html: string) {
  const ids = [
    ...html.matchAll(/<(?:input|select|textarea)\b[^>]*\bid="([^"]+)"/g),
  ].map(match => match[1]);
  expect(ids.length).toBeGreaterThan(0);
  for (const fieldId of ids) expect(html).toContain(`for="${fieldId}"`);
}

beforeEach(() => {
  mocks.auth.user = null;
  mocks.auth.loading = false;
  mocks.auth.error = null;
  mocks.auth.isAuthenticated = false;
  mocks.mine.data = [];
  mocks.mine.error = null;
  mocks.mine.isLoading = false;
  mocks.verification.data = null;
  mocks.verification.error = null;
  mocks.verification.isLoading = false;
  mocks.mutation.mockClear();
});

describe("brand authorization UI without browser or business mutations", () => {
  it("renders the exact shared agreement and held Seal with readable public guidance", () => {
    const html = render(createElement(BrandGuidelines), "/brand/guidelines");
    expect(html).toContain(BRAND_AGREEMENT_VERSION);
    for (const clause of BRAND_AGREEMENT) {
      expect(html).toContain(clause.title);
      expect(html).toContain(clause.text);
    }
    expect(html).toContain("Seal of Approval is on hold");
    expect(html).toContain("Sponsorship is never certification");
    expect(html).toContain("cannot be recalled");
  });
  it("renders a real logged-out resource center without grants or artwork downloads", () => {
    const html = render(createElement(BrandResourceCenter));
    expect(html).toContain("Sign in with your registered holder account");
    expect(html).toContain('href="/contact"');
    expect(html).not.toContain("Render fixture only");
    expect(html).not.toContain("/api/brand/embed/");
    expect(html).not.toContain('href="/admin/brand-authorizations"');
    expect(html).not.toContain("download=");
  });
  it("renders holder loading, error, empty and pending agreement states explicitly", () => {
    mocks.auth.isAuthenticated = true;
    mocks.auth.user = { id: 42, role: "user" };
    mocks.mine.isLoading = true;
    expect(render(createElement(BrandResourceCenter))).toContain(
      "Loading authorizations"
    );
    mocks.mine.isLoading = false;
    mocks.mine.error = { message: "Denied", data: { code: "FORBIDDEN" } };
    expect(render(createElement(BrandResourceCenter))).toContain(
      "This account is not allowed"
    );
    mocks.mine.error = null;
    expect(render(createElement(BrandResourceCenter))).toContain(
      "No authorizations assigned"
    );
    mocks.mine.data = [
      {
        ...holder,
        effectiveStatus: "awaiting_agreement",
        acceptedAgreementVersion: null,
        acceptedAtMs: null,
      },
    ];
    const html = render(createElement(BrandResourceCenter));
    expect(html).toContain("Accept the agreement before using materials");
    expect(html).toContain("manus-no-record");
    expect(html).not.toContain("/api/brand/embed/");
    assertNativeLabels(html);
    expect(mocks.mutation).not.toHaveBeenCalled();
  });
  it("offers only an active selected material and a read-only copy fallback, with no asset source image", () => {
    const html = render(
      createElement(AuthorizedBrandMaterial, {
        record: holder,
        assetKey: "logo",
      })
    );
    expect(html).toContain("Copy embed code");
    expect(html).toMatch(/readonly=/i);
    expect(html).toContain("use your device’s copy command");
    expect(html).toContain(`/brand/verify/${id}`);
    expect(html).toContain("This environment does not load them");
    expect(html).not.toContain("<iframe");
    expect(html).not.toContain("<img");
    assertNativeLabels(html);
    for (const effectiveStatus of [
      "draft",
      "awaiting_agreement",
      "suspended",
      "revoked",
      "expired",
    ] as const) {
      expect(
        render(
          createElement(AuthorizedBrandMaterial, {
            record: { ...holder, effectiveStatus },
            assetKey: "logo",
          })
        )
      ).toBe("");
    }
    expect(
      render(
        createElement(AuthorizedBrandMaterial, {
          record: holder,
          assetKey: "ollie",
        })
      )
    ).toBe("");
    expect(
      render(
        createElement(AuthorizedBrandMaterial, {
          record: { ...holder, expiresAtMs: 1 },
          assetKey: "logo",
        })
      )
    ).toBe("");
  });
  it("renders public safe facts and no marks for all inactive verification states", () => {
    const active = render(
      createElement(BrandVerificationDetails, { record: verification })
    );
    expect(active).toContain("Active permission for the scope below");
    expect(active).toContain("https://example.org");
    expect(active).toContain("not a professional certification");
    expect(active).not.toContain(record.privateNotes);
    expect(active).not.toContain("holderUserId");
    for (const effectiveStatus of [
      "suspended",
      "revoked",
      "expired",
      "awaiting_agreement",
    ] as const) {
      const html = render(
        createElement(BrandVerificationDetails, {
          record: { ...verification, effectiveStatus },
        })
      );
      expect(html).toContain(
        "No current permission to display these materials"
      );
      expect(html).not.toContain("<img");
      expect(html).not.toContain("<iframe");
    }
    const expired = render(
      createElement(BrandVerificationDetails, {
        record: { ...verification, expiresAtMs: 1 },
      })
    );
    expect(expired).toContain("Authorization expired");
    expect(expired).not.toContain("Active authorization");
  });
  it("renders missing, loading and fail-closed verification states", () => {
    expect(
      render(createElement(BrandVerification, { id: "bad-id" }))
    ).toContain("Authorization not found");
    expect(render(createElement(BrandVerification, { id }))).toContain(
      "Authorization not found"
    );
    mocks.verification.isLoading = true;
    expect(render(createElement(BrandVerification, { id }))).toContain(
      "Checking the current authorization"
    );
    mocks.verification.isLoading = false;
    mocks.verification.error = new Error("unavailable");
    expect(render(createElement(BrandVerification, { id }))).toContain(
      "No active permission can be confirmed"
    );
    expect(render(createElement(BrandVerification, { id }))).toContain(
      "Retry verification"
    );
  });
  it("uses an existing admin gate and never displays the workspace for logged-out or non-admin users", () => {
    expect(render(createElement(AdminBrandAuthorizations))).toContain(
      "Sign in to continue"
    );
    mocks.auth.isAuthenticated = true;
    mocks.auth.user = { id: 42, role: "editor" };
    const html = render(createElement(AdminBrandAuthorizations));
    expect(html).toContain("Administrator access required");
    expect(html).not.toContain("Create a draft");
    expect(html).not.toContain("Authorization records");
    expect(mocks.mutation).not.toHaveBeenCalled();
  });
  it("renders labelled native admin draft fields with disabled Seal and registered-account chooser", () => {
    const html = render(
      createElement(BrandDraftForm, {
        onSaved: async () => {},
        onCancel: () => {},
      })
    );
    assertNativeLabels(html);
    expect(html).toContain("manus-no-record");
    expect(html).toContain("Find an existing holder account");
    expect(html).toContain("Choose a registered account");
    expect(html).toContain("1–10 exact public HTTPS origins");
    expect(html).toContain("Seal of Approval — disabled");
    expect(html).toMatch(
      /<input[^>]*id="new-brand-draft-seal-held"[^>]*disabled/
    );
    expect(html).not.toContain("<img");
    expect(mocks.mutation).not.toHaveBeenCalled();
  });
  it("keeps revoked terminal and permits renewal while suspended without promising resumption", () => {
    expect(availableBrandActions({ status: "revoked" })).toEqual([]);
    expect(availableBrandActions({ status: "suspended" })).toEqual([
      "resume",
      "renew",
      "revoke",
    ]);
    expect(availableBrandActions({ status: "draft" })).toEqual([
      "approve",
      "revoke",
    ]);
    const html = render(
      createElement(BrandActionForm, {
        record: { ...record, status: "suspended" },
        onSaved: async () => {},
        refresh: async () => true,
      })
    );
    assertNativeLabels(html);
    expect(html).toContain("Renewal keeps a suspension in place");
    expect(html).toContain("manus-no-record");
    expect(mocks.mutation).not.toHaveBeenCalled();
  });
  it("guards source-level revision, confirmation, stale refresh and 60-second freshness requirements", () => {
    const holderSource = source("client/src/pages/BrandResourceCenter.tsx");
    const adminSource = source("client/src/pages/AdminBrandAuthorizations.tsx");
    const publicSource = source("client/src/pages/BrandVerification.tsx");
    const sharedUi = source("client/src/components/brand/BrandUi.tsx");
    expect(holderSource).toContain("enabled: auth.isAuthenticated");
    expect(holderSource).toMatch(
      /version:\s*BRAND_AGREEMENT_VERSION,\s*revision:\s*record\.revision/
    );
    expect(holderSource).toContain('record.effectiveStatus !== "active"');
    expect(holderSource).toContain('error.data?.code === "CONFLICT"');
    expect(holderSource).toContain("maxLength={1000}");
    expect(adminSource).toContain('auth.user?.role !== "admin"');
    expect(adminSource).toContain(
      'action === "approve" || action === "revoke"'
    );
    expect(adminSource).toContain("Confirm permanent revocation");
    expect(adminSource).toContain("Confirm approval");
    expect(adminSource).toMatch(
      /id:\s*record\.id,\s*revision:\s*record\.revision,\s*action,\s*note:\s*note\.trim\(\)/
    );
    expect(adminSource).toMatch(
      /id:\s*record\.id,\s*revision:\s*record\.revision,\s*\.\.\.input/
    );
    expect(adminSource).toContain("adminDetail.useQuery");
    expect(publicSource).toContain("refetchInterval: 60_000");
    expect(publicSource).toContain("refetchIntervalInBackground: true");
    expect(sharedUi).toContain("min-h-11");
    expect(sharedUi).toContain("window.scrollTo({ top: 0");
    for (const text of [holderSource, adminSource, publicSource])
      expect(text).not.toMatch(/:\s*any\b|\bas\s+any\b|<any>/);
  });
});

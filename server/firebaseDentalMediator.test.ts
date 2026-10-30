import { describe, expect, it } from "vitest";
import {
  FIREBASE_DENTAL_MEDIATOR_COLLECTIONS,
  assertFirebaseDentalMediatorPath,
  assertFirebaseDentalMediatorReady,
  getFirebaseDentalMediatorReadiness,
} from "./firebaseDentalMediator";

describe("Firebase dental mediator boundary", () => {
  it("is fail-closed until a named managed workload identity is available", () => {
    const readiness = getFirebaseDentalMediatorReadiness();

    expect(readiness).toMatchObject({
      ready: false,
      projectId: "ability-village-dental-review",
      environment: "production",
      directClientAccess: "denied",
      servicePrincipal: "ability-village-dentistry-medi@ability-village-dental-review.iam.gserviceaccount.com",
      serviceAccountKeys: "none",
      projectRole: "none",
      workloadIdentityPool: null,
      authentication: "workload_identity_required",
    });
    expect(readiness.reason).toContain("no Firestore reads or writes are attempted");
    expect(() => assertFirebaseDentalMediatorReady()).toThrow("workload identity");
  });

  it("allows only the approved private collection roots", () => {
    expect(FIREBASE_DENTAL_MEDIATOR_COLLECTIONS).toEqual([
      "dentistry_source_registry",
      "dentistry_review_intake",
      "dentistry_review_evidence",
      "dentistry_publication_events",
    ]);
    expect(assertFirebaseDentalMediatorPath("dentistry_review_intake/new-candidate")).toBe("dentistry_review_intake");
    expect(() => assertFirebaseDentalMediatorPath("directory_listings/public-record")).toThrow("not allowlisted");
    expect(() => assertFirebaseDentalMediatorPath("unknown/private-record")).toThrow("not allowlisted");
  });
});

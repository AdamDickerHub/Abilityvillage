export const FIREBASE_DENTAL_MEDIATOR_COLLECTIONS = [
  "dentistry_source_registry",
  "dentistry_review_intake",
  "dentistry_review_evidence",
  "dentistry_publication_events",
] as const;

export type FirebaseDentalMediatorCollection = (typeof FIREBASE_DENTAL_MEDIATOR_COLLECTIONS)[number];

export type FirebaseDentalMediatorReadiness = {
  ready: false;
  projectId: "ability-village-dental-review";
  environment: "production";
  directClientAccess: "denied";
  allowedCollections: readonly FirebaseDentalMediatorCollection[];
  servicePrincipal: "ability-village-dentistry-medi@ability-village-dental-review.iam.gserviceaccount.com";
  serviceAccountKeys: "none";
  projectRole: "none";
  workloadIdentityPool: null;
  authentication: "workload_identity_required";
  reason: string;
};

/**
 * The Firebase project is intentionally fail-closed until the hosting platform
 * provides a trusted OIDC issuer for a named non-human identity that can be
 * bound to a custom, path-limited Google Cloud role. The dedicated service
 * account has no keys and no role until that narrow federation binding exists.
 * A service-account key, browser Firebase SDK, or personal Google session must
 * never be used as a fallback.
 */
export function getFirebaseDentalMediatorReadiness(): FirebaseDentalMediatorReadiness {
  return {
    ready: false,
    projectId: "ability-village-dental-review",
    environment: "production",
    directClientAccess: "denied",
    allowedCollections: FIREBASE_DENTAL_MEDIATOR_COLLECTIONS,
    servicePrincipal: "ability-village-dentistry-medi@ability-village-dental-review.iam.gserviceaccount.com",
    serviceAccountKeys: "none",
    projectRole: "none",
    workloadIdentityPool: null,
    authentication: "workload_identity_required",
    reason: "The dedicated mediator service account has no keys and no role. The managed web host exposes no trusted OIDC issuer, so no workload identity pool or provider is configured. Firebase candidate intake remains disabled; no Firestore reads or writes are attempted.",
  };
}

export function assertFirebaseDentalMediatorPath(path: string): FirebaseDentalMediatorCollection {
  const collection = path.split("/")[0] as FirebaseDentalMediatorCollection;
  if (!FIREBASE_DENTAL_MEDIATOR_COLLECTIONS.includes(collection)) {
    throw new Error("Firebase dentistry mediator path is not allowlisted.");
  }
  return collection;
}

export function assertFirebaseDentalMediatorReady(): never {
  const readiness = getFirebaseDentalMediatorReadiness();
  throw new Error(readiness.reason);
}

import { ABILITY_VILLAGE_LOGO } from "./abilityVillageBrand";
import { HUB_BADGES } from "./hubBadges";
import { HUB_OLLIES } from "./hubOllies";
import { OLLIE_MASCOT } from "./ollieMascotBase";

export const BRAND_ORIGIN = "https://abilityvillage.com";
export const BRAND_AGREEMENT_VERSION = "AV-BRAND-2026-12-09-v1";
export const BRAND_ID_PATTERN = /^AVB-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
export const BRAND_RELATIONSHIPS = ["hub_leader", "partner", "sponsor", "organization"] as const;
export type BrandRelationship = typeof BRAND_RELATIONSHIPS[number];
export const BRAND_RELATIONSHIP_LABELS: Record<BrandRelationship, string> = {
  hub_leader: "Authorized hub leader", partner: "Authorized partner", sponsor: "Authorized sponsor", organization: "Authorized organization",
};
export type BrandStoredStatus = "draft" | "approved" | "suspended" | "revoked";
export type BrandEffectiveStatus = BrandStoredStatus | "active" | "expired" | "awaiting_agreement";
export const BRAND_STATUS_LABELS: Record<BrandEffectiveStatus, string> = {
  draft: "Draft — not authorized", approved: "Approved", active: "Active authorization", suspended: "Authorization suspended",
  revoked: "Authorization revoked", expired: "Authorization expired", awaiting_agreement: "Awaiting usage agreement",
};
export type BrandAsset = { key: string; label: string; kind: "logo" | "hub_badge" | "ollie" | "seal"; hubId: string | null; src: string | null; alt: string; available: boolean };
const hubLabel = (id: string) => id.split("-").map(part => part[0].toUpperCase() + part.slice(1)).join(" ");
export const BRAND_HUBS = Object.keys(HUB_BADGES).map(id => ({ id, label: hubLabel(id) }));
export const BRAND_ASSETS: BrandAsset[] = [
  { key: "logo", label: "Ability Village logo", kind: "logo", hubId: null, src: ABILITY_VILLAGE_LOGO.smallSrc, alt: ABILITY_VILLAGE_LOGO.alt, available: true },
  { key: "ollie", label: "Ollie — general Ability Village mascot", kind: "ollie", hubId: null, src: OLLIE_MASCOT.compactSrc, alt: OLLIE_MASCOT.alt, available: true },
  ...Object.entries(HUB_BADGES).map(([id, asset]): BrandAsset => ({ key: `hub-${id}`, label: `${hubLabel(id)} hub badge`, kind: "hub_badge", hubId: id, src: asset.src, alt: asset.alt, available: true })),
  ...Object.entries(HUB_OLLIES).filter(([, asset]) => !!asset).map(([id, asset]): BrandAsset => ({ key: `ollie-${id}`, label: `Ollie — ${asset!.hubName}`, kind: "ollie", hubId: id, src: asset!.compactSrc || asset!.src, alt: asset!.alt, available: true })),
  { key: "seal", label: "Seal of Approval — owner review standard and artwork required", kind: "seal", hubId: null, src: null, alt: "Seal of Approval", available: false },
];
export function getBrandAsset(key: string) { return BRAND_ASSETS.find(asset => asset.key === key); }

export const BRAND_AGREEMENT = [
  { title: "Permission is specific and revocable", text: "Ability Village grants the named organization a limited, non-exclusive, non-transferable permission to display only the listed materials, on the listed domains, for the stated scope and authorization term. Permission starts only after administrative approval and acceptance of this agreement. Ability Village retains ownership and may suspend or revoke permission." },
  { title: "Use the hosted embed", text: "Use the issued embed code unchanged. Keep the relationship label, authorization ID and verification link visible. Do not download, rehost, extract, alter, recolor, crop, animate or combine the artwork into another mark. Do not share this permission with another organization or add unapproved domains." },
  { title: "Describe the relationship accurately", text: "Use only the approved relationship and scope. A logo, hub badge or Ollie permission is not a professional credential, clinical review, accreditation, guarantee, or endorsement of every service. A sponsorship must be described as sponsorship. Seal of Approval requires a separate, owner-approved review standard and permission." },
  { title: "Protect the community", text: "Do not use Ability Village branding with misleading claims, discriminatory content, unsafe advice or content that misrepresents Ability Village. Do not suggest that Ability Village owns or operates your organization. Use clear accessible placement, readable text and the supplied alternative description." },
  { title: "Keep permission current", text: "Request review before changing your organization, relationship, hub, domains or usage scope. Renew before expiry. If permission is suspended, revoked or expires, stop using the branding and remove any copies you control promptly. Hosted updates do not erase screenshots or copies already made by others." },
  { title: "Authority and publication", text: "By accepting, you confirm you may act for the named organization and agree to the rules above. The organization name, relationship, scope, authorized domains, materials, status and dates will appear on the public verification page. Your account details and private administrative notes will not be published." },
] as const;

export type BrandAuthorization = {
  id: string; orgName: string; website: string; relationship: BrandRelationship; hubId: string | null; holderUserId: number;
  assetKeys: string[]; domains: string[]; scope: string; expiresAtMs: number; status: BrandStoredStatus;
  agreementVersion: string; acceptedAgreementVersion: string | null; acceptedAtMs: number | null;
  createdAtMs: number; updatedAtMs: number; approvedAtMs: number | null; approvedByUserId: number | null;
  revision: number; privateNotes: string; renewalRequestedAtMs: number | null; effectiveStatus: BrandEffectiveStatus;
};
export type BrandDraftInput = Pick<BrandAuthorization, "orgName" | "website" | "relationship" | "hubId" | "holderUserId" | "assetKeys" | "domains" | "scope" | "expiresAtMs" | "privateNotes">;
export type BrandAction = "approve" | "suspend" | "resume" | "renew" | "revoke";
export type BrandEvent = { id: number; authorizationId: string; actorUserId: number; action: string; fromStatus: BrandStoredStatus | null; toStatus: BrandStoredStatus; note: string; createdAtMs: number; revision: number };
export type BrandPublicVerification = Pick<BrandAuthorization, "id" | "orgName" | "website" | "relationship" | "hubId" | "domains" | "scope" | "expiresAtMs" | "approvedAtMs" | "updatedAtMs" | "effectiveStatus"> & { assets: { key: string; label: string }[]; checkedAtMs: number };
export type BrandHolderAuthorization = Omit<BrandAuthorization, "privateNotes" | "approvedByUserId">;

export function getBrandEffectiveStatus(record: Pick<BrandAuthorization, "status" | "expiresAtMs" | "acceptedAgreementVersion" | "agreementVersion" | "acceptedAtMs">, now = Date.now()): BrandEffectiveStatus {
  if (record.status === "draft" || record.status === "revoked" || record.status === "suspended") return record.status;
  if (!Number.isSafeInteger(record.expiresAtMs) || record.expiresAtMs <= now) return "expired";
  if (record.agreementVersion !== BRAND_AGREEMENT_VERSION || record.acceptedAgreementVersion !== record.agreementVersion || !Number.isSafeInteger(record.acceptedAtMs) || record.acceptedAtMs! > now) return "awaiting_agreement";
  return "active";
}

/** Exact HTTPS origins only: no paths, credentials, wildcards, IPs or localhost. */
export function normalizeBrandOrigin(value: string): string {
  const trimmed = value.trim();
  const url = new URL(trimmed);
  if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash || url.port || (url.pathname !== "/" && url.pathname !== "")) throw new Error("Use an exact HTTPS domain origin, without a path, port or wildcard.");
  const hostname = url.hostname.toLowerCase();
  if (!/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(hostname) || hostname.endsWith(".localhost") || hostname.endsWith(".local")) throw new Error("Use a public HTTPS domain. Wildcards, IP addresses and localhost are not allowed.");
  return `https://${hostname}`;
}
export function normalizeBrandWebsite(value: string): string {
  const url = new URL(value.trim());
  normalizeBrandOrigin(url.origin);
  if (url.username || url.password || url.hash) throw new Error("Use a public HTTPS website without credentials or a fragment.");
  return url.toString();
}
export function validateBrandScope(input: BrandDraftInput, now = Date.now()): void {
  if (!BRAND_RELATIONSHIPS.includes(input.relationship)) throw new Error("Choose a supported relationship.");
  if (input.hubId && !BRAND_HUBS.some(hub => hub.id === input.hubId)) throw new Error("Choose an existing Ability Village hub.");
  if (input.relationship === "hub_leader" && !input.hubId) throw new Error("A hub leader authorization needs a specific hub.");
  if (!Number.isSafeInteger(input.holderUserId) || input.holderUserId < 1) throw new Error("Assign an existing registered account.");
  if (!Number.isSafeInteger(input.expiresAtMs) || input.expiresAtMs <= now || input.expiresAtMs > now + 2 * 366 * 86400000) throw new Error("Expiry must be in the future and within two years.");
  if (!input.assetKeys.length || input.assetKeys.length > 6 || new Set(input.assetKeys).size !== input.assetKeys.length) throw new Error("Choose one to six distinct materials.");
  for (const key of input.assetKeys) {
    const asset = getBrandAsset(key);
    if (!asset?.available || !asset.src) throw new Error("This material is not enabled. Seal of Approval requires owner-approved artwork and review criteria.");
    if (asset.hubId && asset.hubId !== input.hubId) throw new Error("Hub-specific artwork must match the authorization's hub.");
  }
  if (!input.domains.length || input.domains.length > 10) throw new Error("Choose one to ten exact authorized HTTPS origins.");
  const domains = input.domains.map(normalizeBrandOrigin);
  if (new Set(domains).size !== domains.length) throw new Error("Each authorized origin must be unique.");
  const website = normalizeBrandWebsite(input.website);
  if (!domains.includes(new URL(website).origin)) throw new Error("The organization's website must be one of its approved domains.");
}
export function brandVerificationUrl(id: string) { return `${BRAND_ORIGIN}/brand/verify/${encodeURIComponent(id)}`; }
export function brandEmbedUrl(id: string, key: string) { return `${BRAND_ORIGIN}/api/brand/embed/${encodeURIComponent(id)}/${encodeURIComponent(key)}`; }
export function brandEmbedCode(id: string, key: string) {
  if (!BRAND_ID_PATTERN.test(id) || !getBrandAsset(key)?.available) throw new Error("Invalid authorization or material.");
  return `<iframe src="${brandEmbedUrl(id, key)}" title="Ability Village relationship verification" width="400" height="440" style="border:0;max-width:100%;" loading="lazy" referrerpolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-top-navigation-by-user-activation allow-popups allow-popups-to-escape-sandbox"></iframe>`;
}

import type { Express, Request, Response } from "express";
import {
  BRAND_AGREEMENT_VERSION, BRAND_ID_PATTERN, BRAND_ORIGIN, BRAND_RELATIONSHIP_LABELS, BRAND_STATUS_LABELS,
  brandVerificationUrl, getBrandAsset, getBrandEffectiveStatus, normalizeBrandOrigin,
  type BrandAuthorization, type BrandPublicVerification,
} from "../shared/brandAuthorization";
import { getBrandAuthorization, getPublicBrandVerification } from "./brandAuthorizationStore";
import { loadBrandArtworkData } from "./brandAuthorizationArtwork";

export function escapeBrandHtml(value: string | number) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
const ownOrigins = [BRAND_ORIGIN, "https://www.abilityvillage.com"];
function safeOrigins(record: BrandAuthorization | null) {
  if (!record || record.status === "draft" || record.approvedAtMs === null) return ownOrigins;
  return Array.from(new Set([...ownOrigins, ...record.domains.map(normalizeBrandOrigin)]));
}
export function brandResponseHeaders(record: BrandAuthorization | null = null): Record<string, string> {
  return {
    "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
    "Pragma": "no-cache", "Expires": "0", "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer", "X-Robots-Tag": "noindex, follow",
    "Content-Security-Policy": `default-src 'none'; img-src data: ${BRAND_ORIGIN}; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors ${safeOrigins(record).join(" ")}`,
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  };
}
const style = `*{box-sizing:border-box}body{margin:0;background:#f8faf8;color:#172b3a;font-family:Arial,sans-serif;line-height:1.5}a{color:#075f60;text-underline-offset:3px}a:focus-visible{outline:3px solid #a94d00;outline-offset:3px}main{padding:16px;max-width:900px;margin:auto}.card{border:1px solid #b6c9c4;border-radius:16px;background:white;padding:16px;text-align:center}h1,h2{font-family:Georgia,serif;margin:8px 0}h1{font-size:28px}h2{font-size:20px}p{margin:8px 0}.art{display:block;width:100%;height:116px;object-fit:contain}.state{font-weight:bold;color:#075f60}.inactive{color:#8c301e}.id{font-size:11px;overflow-wrap:anywhere}.scope{font-size:13px}.verify{display:inline-block;padding:9px 14px;min-height:44px;font-weight:bold}.nav{display:flex;flex-wrap:wrap;gap:12px;padding:16px;border-bottom:1px solid #cbd5e1;background:#fff}.nav a{min-height:44px;display:flex;align-items:center}.details{text-align:left;overflow-wrap:anywhere}dt{font-weight:bold;margin-top:14px}dd{margin:4px 0}ul{padding-left:20px}.note{padding:12px;background:#eef5f1;border-left:4px solid #075f60;margin:16px 0;font-size:14px}`;
function documentShell(title: string, body: string, canonical?: string, refresh = false) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeBrandHtml(title)} | Ability Village</title><meta name="robots" content="noindex, follow">${canonical ? `<link rel="canonical" href="${escapeBrandHtml(canonical)}">` : ""}${refresh ? '<meta http-equiv="refresh" content="60">' : ""}<style>${style}</style></head><body>${body}</body></html>`;
}
export function renderBrandEmbed(record: BrandAuthorization | null, key: string, now = Date.now(), artSource?: string) {
  const asset = getBrandAsset(key);
  if (!record || record.status === "draft" || record.approvedAtMs === null || !BRAND_ID_PATTERN.test(record.id) || !asset?.available || !asset.src || !record.assetKeys.includes(key) || (asset.hubId && asset.hubId !== record.hubId)) {
    return { status: 404, html: documentShell("Brand authorization unavailable", '<main><div class="card"><h1>Authorization unavailable</h1><p>This embed does not confirm an Ability Village relationship.</p><a class="verify" href="https://abilityvillage.com/brand" target="_blank" rel="noopener noreferrer">About brand permissions</a></div></main>', undefined, true) };
  }
  // Recompute using the request clock; never trust a cached effectiveStatus field.
  const effective = getBrandEffectiveStatus(record, now);
  const active = effective === "active" && record.agreementVersion === BRAND_AGREEMENT_VERSION && Number.isSafeInteger(record.expiresAtMs);
  const link = brandVerificationUrl(record.id);
  return { status: 200, html: documentShell("Ability Village authorization", `<main><div class="card">${active ? `<img class="art" src="${escapeBrandHtml(artSource || new URL(asset.src, BRAND_ORIGIN).toString())}" alt="${escapeBrandHtml(asset.alt)}">` : ""}<p class="state ${active ? "" : "inactive"}">${escapeBrandHtml(BRAND_STATUS_LABELS[effective])}</p><h2>${escapeBrandHtml(record.orgName)}</h2><p>${escapeBrandHtml(BRAND_RELATIONSHIP_LABELS[record.relationship])}</p>${active ? `<p class="scope">${escapeBrandHtml(asset.label)}</p>` : '<p class="scope">Brand display permission is not currently active.</p>'}<p class="id">${escapeBrandHtml(record.id)}</p><a class="verify" href="${escapeBrandHtml(link)}" target="_blank" rel="noopener noreferrer">Verify this relationship</a></div></main>`, link, true) };
}
const date = (value: number | null) => value === null ? "Not yet approved" : new Date(value).toISOString().replace("T", " ").replace(/\.\d{3}Z$/, " UTC");
export function renderBrandVerification(record: BrandPublicVerification | null) {
  const nav = '<nav class="nav" aria-label="Ability Village"><a href="https://abilityvillage.com/">Ability Village home</a><a href="https://abilityvillage.com/brand">Brand resource center</a><a href="https://abilityvillage.com/brand/guidelines">Usage guidelines</a></nav>';
  if (!record || record.approvedAtMs === null) return { status: 404, html: documentShell("Authorization not found", `${nav}<main><h1>Authorization not found</h1><p>This ID does not confirm a public Ability Village relationship. Draft permissions are not public.</p><a class="verify" href="https://abilityvillage.com/contact">Ask Ability Village to verify a claim</a></main>`) };
  const active = record.effectiveStatus === "active";
  return { status: 200, html: documentShell(`${record.orgName} — relationship verification`, `${nav}<main><h1>Relationship verification</h1><div class="card details"><p class="state ${active ? "" : "inactive"}">${escapeBrandHtml(BRAND_STATUS_LABELS[record.effectiveStatus])}</p><h2>${escapeBrandHtml(record.orgName)}</h2><p>${escapeBrandHtml(BRAND_RELATIONSHIP_LABELS[record.relationship])}</p><p class="id">${escapeBrandHtml(record.id)}</p>${!active ? '<p class="note">This authorization does not currently permit brand display. No active brand permission is confirmed.</p>' : '<p class="note">This record confirms only the listed relationship and usage scope. It is not a professional credential, accreditation or endorsement of every service.</p>'}<dl><dt>Organization website</dt><dd><a href="${escapeBrandHtml(record.website)}" target="_blank" rel="noopener noreferrer">${escapeBrandHtml(record.website)}</a></dd><dt>Hub</dt><dd>${escapeBrandHtml(record.hubId || "Ability Village — organization-wide scope")}</dd><dt>Authorized scope</dt><dd>${escapeBrandHtml(record.scope)}</dd><dt>Authorized website origins</dt><dd><ul>${record.domains.map(domain => `<li>${escapeBrandHtml(domain)}</li>`).join("")}</ul></dd><dt>Materials covered by this record</dt><dd><ul>${record.assets.map(asset => `<li>${escapeBrandHtml(asset.label)}</li>`).join("")}</ul></dd><dt>Approved</dt><dd>${escapeBrandHtml(date(record.approvedAtMs))}</dd><dt>Expires</dt><dd>${escapeBrandHtml(date(record.expiresAtMs))}</dd><dt>Record updated</dt><dd>${escapeBrandHtml(date(record.updatedAtMs))}</dd><dt>Status checked</dt><dd>${escapeBrandHtml(date(record.checkedAtMs))}</dd></dl><p class="note">Hosted permissions are revocable. Screenshots, copied files and offline pages may be out of date. Check this page for current status.</p><a class="verify" href="https://abilityvillage.com/contact">Report a branding concern</a></div></main>`, brandVerificationUrl(record.id), true) };
}
export type BrandHttpDependencies = {
  getAuthorization: (id: string) => Promise<BrandAuthorization | null>;
  getVerification: (id: string) => Promise<BrandPublicVerification | null>;
  getArtwork: (key: string) => Promise<string>;
  now: () => number;
};
const defaults: BrandHttpDependencies = { getAuthorization: getBrandAuthorization, getVerification: getPublicBrandVerification, getArtwork: loadBrandArtworkData, now: Date.now };
async function boundedRead<T>(promise: Promise<T>) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try { return await Promise.race([promise, new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new Error("Brand verification timed out")), 8000); })]); }
  finally { if (timer) clearTimeout(timer); }
}
function unavailable(res: Response) {
  res.set(brandResponseHeaders()).status(503).type("html").send(documentShell("Verification temporarily unavailable", '<main><div class="card"><h1>Verification temporarily unavailable</h1><p>No active authorization can be confirmed right now. Please try again.</p><a class="verify" href="https://abilityvillage.com/brand">Brand resource center</a></div></main>', undefined, true));
}
export function registerBrandAuthorizationRoutes(app: Express, dependencies: BrandHttpDependencies = defaults) {
  app.get("/api/brand/health", (_req: Request, res: Response) => res.set("Cache-Control", "no-store").json({ status: "ok" }));
  app.get("/api/brand/embed/:id/:assetKey", async (req, res) => {
    try {
      const found = BRAND_ID_PATTERN.test(req.params.id) ? await boundedRead(dependencies.getAuthorization(req.params.id)) : null;
      let record = found?.status === "draft" || found?.approvedAtMs === null ? null : found;
      const preliminary = renderBrandEmbed(record, req.params.assetKey, dependencies.now());
      let artSource: string | undefined;
      if (record && preliminary.status === 200 && getBrandEffectiveStatus(record, dependencies.now()) === "active") {
        artSource = await boundedRead(dependencies.getArtwork(req.params.assetKey));
        // An artwork fetch may take time: check current permission again before responding.
        const latest = await boundedRead(dependencies.getAuthorization(req.params.id));
        record = latest?.status === "draft" || latest?.approvedAtMs === null ? null : latest;
      }
      // Validate persisted origins before producing a CSP. Corrupt data fails closed.
      const headers = brandResponseHeaders(record);
      const rendered = renderBrandEmbed(record, req.params.assetKey, dependencies.now(), artSource);
      res.set(headers).status(rendered.status).type("html").send(rendered.html);
    } catch { unavailable(res); }
  });
  app.get("/brand/verify/:id", async (req, res) => {
    try {
      const record = BRAND_ID_PATTERN.test(req.params.id) ? await boundedRead(dependencies.getVerification(req.params.id)) : null;
      const rendered = renderBrandVerification(record);
      // A first-class server response prevents SPA fallthrough from claiming missing IDs exist.
      res.set(brandResponseHeaders()).status(rendered.status).type("html").send(rendered.html);
    } catch { unavailable(res); }
  });
}

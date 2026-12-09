import { afterEach, describe, expect, it } from "vitest";
import express from "express";
import type { Server } from "node:http";
import {
  BRAND_AGREEMENT_VERSION, BRAND_ASSETS, brandEmbedCode, getBrandEffectiveStatus, normalizeBrandOrigin, validateBrandScope,
  type BrandAuthorization, type BrandPublicVerification,
} from "../shared/brandAuthorization";
import { brandResponseHeaders, registerBrandAuthorizationRoutes, renderBrandEmbed, renderBrandVerification } from "./brandAuthorizationHttp";
import { applyBrandAction, brandAuthorizationFromRow, brandPublicProjection } from "./brandAuthorizationStore";

const now = 1796828400000;
const id = "AVB-4f19b36f-6b00-4aa3-8c72-21822b50790a";
const record = (patch: Partial<BrandAuthorization> = {}): BrandAuthorization => ({
  id, orgName: "Example Organization", website: "https://example.org/", relationship: "partner", hubId: "veterans", holderUserId: 123,
  assetKeys: ["logo", "hub-veterans"], domains: ["https://example.org"], scope: "Veterans educational resource collaboration",
  expiresAtMs: now + 86400000, status: "approved", agreementVersion: BRAND_AGREEMENT_VERSION,
  acceptedAgreementVersion: BRAND_AGREEMENT_VERSION, acceptedAtMs: now - 1000, createdAtMs: now - 10000, updatedAtMs: now - 1000,
  approvedAtMs: now - 5000, approvedByUserId: 9, revision: 3, privateNotes: "Private assessment must never be exposed", renewalRequestedAtMs: null,
  effectiveStatus: "active", ...patch,
});
function publicRecord(auth = record()): BrandPublicVerification {
  return { id: auth.id, orgName: auth.orgName, website: auth.website, relationship: auth.relationship, hubId: auth.hubId,
    domains: auth.domains, scope: auth.scope, expiresAtMs: auth.expiresAtMs, approvedAtMs: auth.approvedAtMs, updatedAtMs: auth.updatedAtMs,
    effectiveStatus: getBrandEffectiveStatus(auth, now), assets: [{key:"logo",label:"Ability Village logo"}], checkedAtMs: now };
}
const servers: Server[] = [];
afterEach(async () => { await Promise.all(servers.splice(0).map(server => new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve())))); });
async function fixture(getAuthorization: () => Promise<BrandAuthorization | null>, getVerification: () => Promise<BrandPublicVerification | null> = async () => publicRecord()) {
  const app = express(); registerBrandAuthorizationRoutes(app, { getAuthorization, getVerification, getArtwork: async () => "data:image/webp;base64,V0VCUA==", now: () => now });
  const server = app.listen(0, "127.0.0.1"); servers.push(server);
  await new Promise<void>(resolve => server.once("listening", resolve));
  const address = server.address(); if (!address || typeof address === "string") throw new Error("Missing test address");
  return `http://127.0.0.1:${address.port}`;
}

describe("brand permission status and catalog", () => {
  it("requires approval, unexpired term and exact current agreement", () => {
    expect(getBrandEffectiveStatus(record(), now)).toBe("active");
    expect(getBrandEffectiveStatus(record({status:"draft"}), now)).toBe("draft");
    expect(getBrandEffectiveStatus(record({acceptedAgreementVersion:null}), now)).toBe("awaiting_agreement");
    expect(getBrandEffectiveStatus(record({agreementVersion:"old",acceptedAgreementVersion:"old"}), now)).toBe("awaiting_agreement");
    expect(getBrandEffectiveStatus(record({acceptedAtMs:null}), now)).toBe("awaiting_agreement");
    expect(getBrandEffectiveStatus(record({expiresAtMs:now}), now)).toBe("expired");
    expect(getBrandEffectiveStatus(record({status:"suspended"}), now)).toBe("suspended");
    expect(getBrandEffectiveStatus(record({status:"revoked"}), now)).toBe("revoked");
  });
  it("keeps the Seal disabled and artwork uniquely keyed", () => {
    expect(BRAND_ASSETS.find(a=>a.key==="seal")).toMatchObject({available:false,src:null});
    expect(new Set(BRAND_ASSETS.map(a=>a.key)).size).toBe(BRAND_ASSETS.length);
    expect(() => brandEmbedCode(id,"seal")).toThrow();
  });
  it("rejects wildcard, subdomain assumptions, private/network origins and URL injection", () => {
    expect(normalizeBrandOrigin("https://EXAMPLE.org/")).toBe("https://example.org");
    for (const origin of ["http://example.org", "https://*.example.org", "https://example.org/path", "https://example.org?x=1", "https://user:pass@example.org", "https://127.0.0.1", "https://localhost", "https://example.local", "https://example.org:444", "https://example.org/#x"]) expect(() => normalizeBrandOrigin(origin), origin).toThrow();
  });
  it("bounds domain/assets/scope, matches hub artwork and primary website", () => {
    const good = record(); validateBrandScope(good,now);
    expect(()=>validateBrandScope({...good,assetKeys:["hub-parents"]},now)).toThrow(/match/);
    expect(()=>validateBrandScope({...good,assetKeys:["seal"]},now)).toThrow(/Seal/);
    expect(()=>validateBrandScope({...good,domains:["https://other.org"]},now)).toThrow(/website/);
    expect(()=>validateBrandScope({...good,relationship:"hub_leader",hubId:null},now)).toThrow(/specific hub/);
    expect(()=>validateBrandScope({...good,expiresAtMs:now},now)).toThrow(/Expiry/);
  });
});

describe("controlled embed responses", () => {
  it("links exact ID back to verification with no tracking, scripts or permanent download", () => {
    const code=brandEmbedCode(id,"logo");
    expect(code).toContain(`/api/brand/embed/${id}/logo`);
    expect(code).toContain('referrerpolicy="no-referrer"');
    expect(code).toContain("allow-scripts"); // Allows automatic meta refresh; response CSP blocks scripts.
    const result=renderBrandEmbed(record(),"logo",now);
    expect(result.status).toBe(200); expect(result.html).toContain('<img class="art"');
    expect(result.html).toContain(`/brand/verify/${id}`); expect(result.html).toContain('http-equiv="refresh" content="60"');
    expect(result.html).not.toContain("<script"); expect(result.html).not.toContain("Private assessment");
  });
  it("does not disclose a draft organization or framing origins", () => {
    const result = renderBrandEmbed(record({status:"draft"}), "logo", now);
    expect(result.status).toBe(404); expect(result.html).not.toContain("Example Organization");
  });
  it.each(["suspended","revoked"] as const)("never displays artwork for %s", status => {
    const result=renderBrandEmbed(record({status}),"logo",now);
    expect(result.html).not.toContain('<img class="art"'); expect(result.html).toContain("not currently active");
  });
  it("withdraws expired and unaccepted displays despite stale effectiveStatus", () => {
    for(const patch of [{expiresAtMs:now},{acceptedAgreementVersion:null},{agreementVersion:"old",acceptedAgreementVersion:"old"}]) expect(renderBrandEmbed(record(patch),"logo",now).html).not.toContain('<img class="art"');
  });
  it("unknown IDs, materials, wrong hubs and unassigned artwork fail closed", () => {
    expect(renderBrandEmbed(null,"logo",now).status).toBe(404);
    expect(renderBrandEmbed(record(),"ollie",now).status).toBe(404);
    expect(renderBrandEmbed(record({assetKeys:["hub-parents"]}),"hub-parents",now).status).toBe(404);
    expect(renderBrandEmbed(record({assetKeys:["seal"]}),"seal",now).status).toBe(404);
  });
  it("escapes all organization names in hosted HTML", () => {
    const html=renderBrandEmbed(record({orgName:'<script>alert(1)</script>"'}),"logo",now).html;
    expect(html).not.toContain("<script>"); expect(html).toContain("&lt;script&gt;");
  });
  it("uses exact approved frame ancestors with no wildcard or global CSP changes", () => {
    const headers=brandResponseHeaders(record());
    expect(headers["Cache-Control"]).toContain("no-store");
    expect(headers["Content-Security-Policy"]).toContain("frame-ancestors https://abilityvillage.com https://www.abilityvillage.com https://example.org");
    expect(headers["Content-Security-Policy"]).toContain("default-src 'none'");
    expect(headers["Content-Security-Policy"]).not.toContain("*.example.org");
    expect(headers["Content-Security-Policy"]).not.toContain("script-src 'unsafe-inline'");
  });
});

describe("public verification HTTP", () => {
  it("renders only safe public information, not private account/audit fields", () => {
    const rendered=renderBrandVerification(publicRecord());
    expect(rendered.status).toBe(200); expect(rendered.html).toContain("Example Organization");
    expect(rendered.html).toContain("not a professional credential");
    for(const privateField of ["Private assessment","holderUserId","approvedByUserId","acceptedAtMs"]) expect(rendered.html).not.toContain(privateField);
  });
  it("returns real404 for unknown/draft verification and noncacheable embed", async () => {
    const base=await fixture(async()=>null,async()=>null as unknown as BrandPublicVerification);
    const verify=await fetch(`${base}/brand/verify/${id}`); expect(verify.status).toBe(404);
    expect(verify.headers.get("cache-control")).toContain("no-store"); expect(await verify.text()).toContain("Authorization not found");
    const embed=await fetch(`${base}/api/brand/embed/${id}/logo`); expect(embed.status).toBe(404); expect(await embed.text()).not.toContain('<img class="art"');
  });
  it("keeps draft-to-revoke records private in verification, embed HTML and frame ancestors", async () => {
    const draft = record({ status: "draft", approvedAtMs: null, approvedByUserId: null, acceptedAtMs: null, acceptedAgreementVersion: null });
    const revoked = brandAuthorizationFromRow(applyBrandAction(draft, { id, revision: draft.revision, action: "revoke", note: "Withdrawn before approval" }, 9, now), now);
    const base = await fixture(async () => revoked, async () => brandPublicProjection(revoked, now));
    expect(renderBrandEmbed(revoked, "logo", now).status).toBe(404);
    expect(brandResponseHeaders(revoked)["Content-Security-Policy"]).not.toContain("https://example.org");
    expect(renderBrandVerification(publicRecord(revoked)).status).toBe(404);
    for (const path of [`/brand/verify/${id}`, `/api/brand/embed/${id}/logo`]) {
      const response = await fetch(base + path);
      expect(response.status).toBe(404);
      const html = await response.text();
      for (const privateDraftDetail of [draft.orgName, draft.website, draft.scope, "https://example.org", '<img class="art"']) expect(html).not.toContain(privateDraftDetail);
      expect(response.headers.get("content-security-policy")).not.toContain("https://example.org");
    }
  });
  it("rechecks never-approved privacy after an artwork fetch instead of exposing fresh proposed origins", async () => {
    let reads = 0;
    const base = await fixture(async () => ++reads === 1 ? record() : record({ status: "revoked", approvedAtMs: null }));
    const response = await fetch(`${base}/api/brand/embed/${id}/logo`);
    expect(reads).toBe(2);
    expect(response.status).toBe(404);
    expect(await response.text()).not.toContain("Example Organization");
    expect(response.headers.get("content-security-policy")).not.toContain("https://example.org");
  });
  it("does not call the store for malformed IDs", async () => {
    let calls=0;const base=await fixture(async()=>{calls++;return record();});
    const res=await fetch(`${base}/api/brand/embed/not-an-id/logo`);expect(res.status).toBe(404);expect(calls).toBe(0);
  });
  it("fails unavailable reads closed with503 and no active mark", async () => {
    const base=await fixture(async()=>{throw new Error("database down")},async()=>{throw new Error("database down")});
    for(const path of [`/api/brand/embed/${id}/logo`,`/brand/verify/${id}`]) {const res=await fetch(base+path);expect(res.status).toBe(503);expect(res.headers.get("cache-control")).toContain("no-store");expect(await res.text()).not.toContain('<img class="art"');}
  });
  it("reflects revoke on the next request without any remote-site mutation", async () => {
    let current=record();const base=await fixture(async()=>current);
    expect(await (await fetch(`${base}/api/brand/embed/${id}/logo`)).text()).toContain('<img class="art"');
    current=record({status:"revoked"});expect(await (await fetch(`${base}/api/brand/embed/${id}/logo`)).text()).not.toContain('<img class="art"');
  });
});

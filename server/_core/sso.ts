import crypto from "node:crypto";
import type { Express, Request, Response } from "express";
import { sql } from "drizzle-orm";
import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import * as db from "../db";
import { getSessionCookieOptions } from "./cookies";
import { sdk } from "./sdk";
import { ENV } from "./env";
import { syncMembers, memberFromUser } from "./memberSync";

// U-Suite "one account" sign-in. u-suite.app signs a one-time Ed25519 JWT
// (aud = "abilityvillage") and sends the browser to /sso#ticket=<JWT>. The
// fragment never reaches server logs; the /sso page posts it to
// /api/sso/consume, which verifies it and sets the normal session cookie.

export const SSO_APP_KEY = "abilityvillage";
const HUB = "https://u-suite.app";
const PINNED: Record<string, { x: string }> = { "usuite-sso-1": { x: "QpCwqD-ZskjDO-35amI_YsmVwsoYaPZ8q_7cnSk9Jps" } };
const b64 = (s: string) => Buffer.from(s.replace(/-/g, "+").replace(/_/g, "/"), "base64");

type Claims = {
  iss: string; aud: string | string[]; sub: string; email: string; email_verified: boolean;
  name?: string; iat?: number; exp: number; jti: string; next?: string;
};

async function keyFor(kid: string): Promise<{ x: string } | null> {
  if (PINNED[kid]) return PINNED[kid];
  const r = await fetch(`${HUB}/.well-known/usuite-sso.json`, { signal: AbortSignal.timeout(5000) }).catch(() => null);
  const d = r && r.ok ? ((await r.json().catch(() => null)) as { keys?: Array<{ kid: string; kty: string; crv: string; x: string }> } | null) : null;
  return d?.keys?.find(k => k.kid === kid && k.kty === "OKP" && k.crv === "Ed25519") ?? null;
}

async function useJti(jti: string): Promise<boolean> {
  const database = await db.getDb();
  if (!database) return false;
  await database.execute(sql`CREATE TABLE IF NOT EXISTS sso_ticket_uses (jti VARCHAR(64) PRIMARY KEY, used_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
  try {
    await database.execute(sql`INSERT INTO sso_ticket_uses (jti) VALUES (${jti.slice(0, 64)})`);
    return true;
  } catch {
    return false;
  }
}

export async function verifyTicket(token: string, now = Date.now() / 1000): Promise<{ ok: true; claims: Claims } | { ok: false; reason: string }> {
  const parts = String(token || "").split(".");
  if (parts.length !== 3) return { ok: false, reason: "malformed" };
  let header: { alg?: string; kid?: string };
  let claims: Claims;
  try {
    header = JSON.parse(b64(parts[0]).toString("utf8"));
    claims = JSON.parse(b64(parts[1]).toString("utf8"));
  } catch {
    return { ok: false, reason: "malformed" };
  }
  if (header.alg !== "EdDSA") return { ok: false, reason: "alg" };
  const jwk = await keyFor(header.kid || "usuite-sso-1");
  if (!jwk) return { ok: false, reason: "kid" };
  let good = false;
  try {
    good = crypto.verify(null, Buffer.from(`${parts[0]}.${parts[1]}`), crypto.createPublicKey({ key: { kty: "OKP", crv: "Ed25519", x: jwk.x }, format: "jwk" }), b64(parts[2]));
  } catch {
    good = false;
  }
  if (!good) return { ok: false, reason: "signature" };
  if (claims.iss !== HUB) return { ok: false, reason: "iss" };
  if (claims.aud !== SSO_APP_KEY && !(Array.isArray(claims.aud) && claims.aud.includes(SSO_APP_KEY))) return { ok: false, reason: "aud" };
  if (typeof claims.exp !== "number" || claims.exp + 30 < now) return { ok: false, reason: "expired" };
  if (typeof claims.iat === "number" && claims.iat - 30 > now) return { ok: false, reason: "iat" };
  if (claims.email_verified !== true || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(claims.email || ""))) return { ok: false, reason: "email" };
  if (!claims.jti || !claims.sub) return { ok: false, reason: "claims" };
  if (!(await useJti(String(claims.jti)))) return { ok: false, reason: "replay" };
  claims.email = String(claims.email).toLowerCase();
  return { ok: true, claims };
}

function safeNext(value: unknown): string {
  return typeof value === "string" && value.startsWith("/") && !value.startsWith("//") && value.length < 300 ? value : "/account";
}

export function isOwnerEmail(email: string | null | undefined) {
  const owner = (process.env.OWNER_EMAIL ?? "").trim().toLowerCase();
  return Boolean(owner && email && email.trim().toLowerCase() === owner);
}

/** Finds the existing account by email (keeping its openId and role) or creates one. */
export async function signInVerifiedEmail(email: string, name: string, hubUserId: string) {
  const existing = await db.getUserByEmail(email);
  const openId = existing?.openId ?? `usuite_${hubUserId}`.slice(0, 64);
  await db.upsertUser({
    openId,
    email,
    name: existing?.name || name || email.split("@")[0],
    loginMethod: existing?.loginMethod ?? "usuite",
    lastSignedIn: new Date(),
    ...(isOwnerEmail(email) || openId === ENV.ownerOpenId ? { role: "admin" as const } : {}),
  });
  return db.getUserByOpenId(openId);
}

const SSO_PAGE = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>Signing you in | Ability Village</title><style>body{font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;background:#f0faf9;color:#0f3d3d}main{max-width:28rem;padding:2rem;text-align:center}a{color:#0d6e6e}</style></head><body><main><h1>Signing you in…</h1><p id="m" role="status">One moment while we open your Ability Village account.</p></main><script>
(function(){var m=document.getElementById("m");var h=new URLSearchParams(location.hash.slice(1));var t=h.get("ticket");history.replaceState(null,"",location.pathname);
if(!t){m.innerHTML='This sign-in link is missing its ticket. <a href="/api/sso/start">Try signing in again</a>.';return;}
fetch("/api/sso/consume",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"include",body:JSON.stringify({ticket:t})}).then(function(r){return r.json().then(function(d){return{ok:r.ok,d:d}})}).then(function(x){if(x.ok){location.replace(x.d.next||"/account")}else{m.innerHTML=(x.d.error||"Sign-in failed.")+' <a href="/api/sso/start">Try again</a>.'}}).catch(function(){m.innerHTML='Sign-in failed. <a href="/api/sso/start">Try again</a>.'});
})();</script></body></html>`;

export function registerSsoRoutes(app: Express) {
  app.get("/sso", (_req: Request, res: Response) => {
    res.status(200).set({ "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "no-referrer" }).send(SSO_PAGE);
  });

  // Start sign-in: hand over to the U-Suite hub, which sends the person back to /sso.
  app.get("/api/sso/start", (req: Request, res: Response) => {
    const next = safeNext(req.query.returnTo ?? req.query.next);
    const base = process.env.USUITE_LOGIN_URL || `${HUB}/sso/start`;
    const url = new URL(base);
    url.searchParams.set("app", SSO_APP_KEY);
    url.searchParams.set("next", next);
    res.set("Cache-Control", "no-store").redirect(302, url.toString());
  });

  // Old Manus callback URL: send anyone holding an old link to the new sign-in.
  app.get("/api/oauth/callback", (_req: Request, res: Response) => {
    res.redirect(302, "/api/sso/start");
  });

  app.post("/api/sso/consume", async (req: Request, res: Response) => {
    res.set("Cache-Control", "no-store");
    const ticket = typeof req.body?.ticket === "string" ? req.body.ticket : "";
    const result = await verifyTicket(ticket);
    if (!result.ok) {
      const message = result.reason === "expired" ? "This sign-in link has expired." : result.reason === "replay" ? "This sign-in link was already used." : "This sign-in link isn't valid.";
      return res.status(401).json({ error: message });
    }
    const { claims } = result;
    try {
      const user = await signInVerifiedEmail(claims.email, claims.name ?? "", claims.sub);
      if (!user) return res.status(503).json({ error: "Sign-in is temporarily unavailable. Please try again." });
      const token = await sdk.createSessionToken(user.openId, { name: user.name || "", expiresInMs: ONE_YEAR_MS });
      res.cookie(COOKIE_NAME, token, { ...getSessionCookieOptions(req), maxAge: ONE_YEAR_MS });
      void syncMembers([memberFromUser(user)]).catch(() => undefined);
      return res.json({ ok: true, next: safeNext(claims.next) });
    } catch (error) {
      console.error("[SSO] consume failed", error instanceof Error ? error.message : "unknown");
      return res.status(500).json({ error: "Sign-in failed. Please try again." });
    }
  });
}

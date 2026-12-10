import { createHash, randomBytes, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import type { Express, Request, Response } from "express";
import { sql } from "drizzle-orm";
import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import * as db from "../db";
import { getSessionCookieOptions } from "./cookies";
import { sdk } from "./sdk";
import { ENV } from "./env";
import { isHoneypotTriggered } from "./antiSpam";
import { confirmationEmailShell, escapeEmailHtml, sendEmail } from "./email";
import { memberFromUser, syncMembers } from "./memberSync";

// Site-owned email + password login (replaces Manus OAuth).
//  - Passwords: scrypt (N=2^15, r=8, p=1), per-user salt, constant-time compare.
//  - Email verification and password reset use single-use tokens (only their
//    SHA-256 hash is stored), sent through Resend.
//  - Existing members (from Manus) have no password yet: signing up or logging
//    in with their email sends a "set your password" link, so nobody loses
//    their account. Admins keep their role.
//  - Rate limits are stored in the database (serverless instances share them).

const scrypt = promisify(scryptCb) as (password: string, salt: Buffer, keylen: number, options: object) => Promise<Buffer>;
const SCRYPT = { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
const SITE = process.env.PUBLIC_SITE_URL || "https://abilityvillage.com";
const VERIFY_TTL_MS = 48 * 60 * 60 * 1000;
const RESET_TTL_MS = 60 * 60 * 1000;

let ensured: Promise<void> | null = null;
async function authDb() {
  const database = await db.getDb();
  if (!database) throw new Error("Database unavailable");
  ensured ??= (async () => {
    await database.execute(sql`CREATE TABLE IF NOT EXISTS user_credentials (
      user_id INT PRIMARY KEY,
      password_hash VARCHAR(255) NULL,
      email_verified_at TIMESTAMP NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)`);
    await database.execute(sql`CREATE TABLE IF NOT EXISTS auth_tokens (
      token_hash CHAR(64) PRIMARY KEY,
      user_id INT NOT NULL,
      purpose VARCHAR(16) NOT NULL,
      expires_at TIMESTAMP NOT NULL,
      used_at TIMESTAMP NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      KEY auth_tokens_user (user_id))`);
    await database.execute(sql`CREATE TABLE IF NOT EXISTS auth_rate_limits (
      rl_key VARCHAR(191) PRIMARY KEY,
      window_start TIMESTAMP NOT NULL,
      hits INT NOT NULL DEFAULT 0)`);
  })().catch(error => {
    ensured = null;
    throw error;
  });
  await ensured;
  return database;
}

type Row = Record<string, unknown>;
const rows = (result: unknown) => ((result as [Row[]])[0] ?? []) as Row[];

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const key = await scrypt(password.normalize("NFKC"), salt, 64, SCRYPT);
  return `scrypt$${SCRYPT.N}$${SCRYPT.r}$${SCRYPT.p}$${salt.toString("base64")}$${key.toString("base64")}`;
}

export async function verifyPassword(password: string, stored: string) {
  const [scheme, n, r, p, saltB64, keyB64] = stored.split("$");
  if (scheme !== "scrypt" || !saltB64 || !keyB64) return false;
  const expected = Buffer.from(keyB64, "base64");
  const key = await scrypt(password.normalize("NFKC"), Buffer.from(saltB64, "base64"), expected.length, { N: Number(n), r: Number(r), p: Number(p), maxmem: SCRYPT.maxmem });
  return key.length === expected.length && timingSafeEqual(key, expected);
}

// A real hash to compare against when the account doesn't exist (equal timing).
let dummyHash: Promise<string> | null = null;

function validEmail(value: unknown): string | null {
  const email = typeof value === "string" ? value.trim().toLowerCase() : "";
  return email.length <= 320 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}

function passwordProblem(password: unknown): string | null {
  if (typeof password !== "string" || password.length < 10) return "Use at least 10 characters for your password.";
  if (password.length > 200) return "That password is too long.";
  return null;
}

function clientIp(req: Request) {
  return (req.ip || req.headers["x-forwarded-for"]?.toString().split(",")[0] || "unknown").trim();
}

/** Fixed-window limiter. Returns false when the caller is over the limit. */
async function allow(key: string, limit: number, windowSeconds: number) {
  const database = await authDb();
  const k = key.slice(0, 191);
  await database.execute(sql`INSERT INTO auth_rate_limits (rl_key, window_start, hits) VALUES (${k}, NOW(), 1)
    ON DUPLICATE KEY UPDATE
      hits = IF(window_start < NOW() - INTERVAL ${windowSeconds} SECOND, 1, hits + 1),
      window_start = IF(window_start < NOW() - INTERVAL ${windowSeconds} SECOND, NOW(), window_start)`);
  const [row] = rows(await database.execute(sql`SELECT hits FROM auth_rate_limits WHERE rl_key = ${k}`));
  return Number(row?.hits ?? 0) <= limit;
}

async function credentialsFor(userId: number) {
  const database = await authDb();
  const [row] = rows(await database.execute(sql`SELECT password_hash, email_verified_at FROM user_credentials WHERE user_id = ${userId}`));
  return row ? { passwordHash: (row.password_hash as string | null) ?? null, verified: row.email_verified_at != null } : null;
}

async function issueToken(userId: number, purpose: "verify" | "reset") {
  const database = await authDb();
  const token = randomBytes(32).toString("base64url");
  const hash = createHash("sha256").update(token).digest("hex");
  const expires = new Date(Date.now() + (purpose === "verify" ? VERIFY_TTL_MS : RESET_TTL_MS));
  await database.execute(sql`INSERT INTO auth_tokens (token_hash, user_id, purpose, expires_at) VALUES (${hash}, ${userId}, ${purpose}, ${expires})`);
  return token;
}

async function consumeToken(token: string, purpose: "verify" | "reset"): Promise<number | null> {
  if (!/^[A-Za-z0-9_-]{20,100}$/.test(token)) return null;
  const database = await authDb();
  const hash = createHash("sha256").update(token).digest("hex");
  const [row] = rows(await database.execute(sql`SELECT user_id FROM auth_tokens WHERE token_hash = ${hash} AND purpose = ${purpose} AND used_at IS NULL AND expires_at > NOW()`));
  if (!row) return null;
  const result = await database.execute(sql`UPDATE auth_tokens SET used_at = NOW() WHERE token_hash = ${hash} AND used_at IS NULL`);
  const affected = (result as unknown as [{ affectedRows?: number }])[0]?.affectedRows ?? 0;
  return affected === 1 ? Number(row.user_id) : null;
}

const button = (href: string, label: string) =>
  `<p><a href="${escapeEmailHtml(href)}" style="display:inline-block;border-radius:8px;background:#0d6e6e;padding:12px 16px;color:#ffffff;text-decoration:none;font-weight:700">${escapeEmailHtml(label)}</a></p><p style="font-size:13px;color:#52616b">Or paste this link into your browser:<br>${escapeEmailHtml(href)}</p>`;

async function sendVerifyEmail(email: string, name: string, userId: number) {
  const link = `${SITE}/api/auth/verify?token=${await issueToken(userId, "verify")}`;
  return sendEmail({
    to: email,
    subject: "Confirm your Ability Village email",
    text: `Hi ${name || "there"},\n\nConfirm your email to finish creating your Ability Village account:\n${link}\n\nThis link works for 48 hours. If you didn't sign up, you can ignore this email.`,
    html: confirmationEmailShell("Confirm your email", `<p>Hi ${escapeEmailHtml(name || "there")},</p><p>Confirm your email to finish creating your Ability Village account.</p>${button(link, "Confirm my email")}<p>This link works for 48 hours. If you didn't sign up, you can ignore this email.</p>`),
  });
}

async function sendResetEmail(email: string, name: string, userId: number, firstTime: boolean) {
  const link = `${SITE}/reset?token=${await issueToken(userId, "reset")}`;
  const title = firstTime ? "Set your Ability Village password" : "Reset your Ability Village password";
  const intro = firstTime
    ? "Ability Village has a new sign-in. Your account, listings and saved tools are all still here. Set a password to sign in."
    : "We received a request to reset your password.";
  return sendEmail({
    to: email,
    subject: title,
    text: `Hi ${name || "there"},\n\n${intro}\n${link}\n\nThis link works for 1 hour. If you didn't ask for this, you can ignore this email.`,
    html: confirmationEmailShell(title, `<p>Hi ${escapeEmailHtml(name || "there")},</p><p>${escapeEmailHtml(intro)}</p>${button(link, firstTime ? "Set my password" : "Reset my password")}<p>This link works for 1 hour. If you didn't ask for this, you can ignore this email.</p>`),
  });
}

async function startSession(req: Request, res: Response, userId: number) {
  const user = await db.getUserById(userId);
  if (!user) throw new Error("User not found");
  await db.upsertUser({ openId: user.openId, lastSignedIn: new Date() });
  const token = await sdk.createSessionToken(user.openId, { name: user.name || "", expiresInMs: ONE_YEAR_MS });
  res.cookie(COOKIE_NAME, token, { ...getSessionCookieOptions(req), maxAge: ONE_YEAR_MS });
  void syncMembers([memberFromUser(user)]).catch(() => undefined);
  return user;
}

function isOwner(email: string) {
  const owner = (process.env.OWNER_EMAIL ?? "").trim().toLowerCase();
  return Boolean(owner) && owner === email;
}

function safeNext(value: unknown) {
  return typeof value === "string" && value.startsWith("/") && !value.startsWith("//") && value.length < 300 ? value : "/account";
}

const GENERIC_SENT = "If that email can be used, we've sent a link to it. Check your inbox (and spam folder).";

function wrap(handler: (req: Request, res: Response) => Promise<unknown>) {
  return async (req: Request, res: Response) => {
    res.set("Cache-Control", "no-store");
    try {
      await handler(req, res);
    } catch (error) {
      console.error("[auth]", error instanceof Error ? error.message : "error");
      if (!res.headersSent) res.status(503).json({ error: "Sign-in is temporarily unavailable. Please try again in a moment." });
    }
  };
}

export function registerPasswordAuthRoutes(app: Express) {
  app.post("/api/auth/signup", wrap(async (req, res) => {
    const body = req.body ?? {};
    if (isHoneypotTriggered(body.websiteConfirm)) return res.json({ ok: true, message: GENERIC_SENT });
    const email = validEmail(body.email);
    if (!email) return res.status(400).json({ error: "Enter a valid email address.", field: "email" });
    const problem = passwordProblem(body.password);
    if (problem) return res.status(400).json({ error: problem, field: "password" });
    const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
    if (!(await allow(`signup:ip:${clientIp(req)}`, 10, 3600)) || !(await allow(`signup:email:${email}`, 3, 3600))) {
      return res.status(429).json({ error: "Too many attempts. Please wait a little and try again." });
    }
    const existing = await db.getUserByEmail(email);
    if (existing) {
      const creds = await credentialsFor(existing.id);
      if (!creds?.passwordHash) await sendResetEmail(email, existing.name ?? "", existing.id, true);
      else if (!creds.verified) await sendVerifyEmail(email, existing.name ?? "", existing.id);
      // Don't reveal whether the email has an account.
      return res.json({ ok: true, message: GENERIC_SENT });
    }
    const openId = `av_${randomBytes(12).toString("hex")}`;
    await db.upsertUser({ openId, email, name: name || email.split("@")[0], loginMethod: "password", lastSignedIn: new Date(), ...(isOwner(email) ? { role: "admin" as const } : {}) });
    const user = await db.getUserByOpenId(openId);
    if (!user) throw new Error("Could not create user");
    const database = await authDb();
    await database.execute(sql`INSERT INTO user_credentials (user_id, password_hash) VALUES (${user.id}, ${await hashPassword(body.password)})`);
    await sendVerifyEmail(email, user.name ?? "", user.id);
    return res.json({ ok: true, message: "Check your email to confirm your address, then you can sign in." });
  }));

  app.get("/api/auth/verify", wrap(async (req, res) => {
    const userId = await consumeToken(String(req.query.token ?? ""), "verify");
    if (!userId) return res.redirect(302, "/login?error=link");
    const database = await authDb();
    await database.execute(sql`UPDATE user_credentials SET email_verified_at = COALESCE(email_verified_at, NOW()) WHERE user_id = ${userId}`);
    await startSession(req, res, userId);
    return res.redirect(302, "/account?welcome=1");
  }));

  app.post("/api/auth/login", wrap(async (req, res) => {
    const body = req.body ?? {};
    const email = validEmail(body.email);
    const password = typeof body.password === "string" ? body.password : "";
    if (!email || !password) return res.status(400).json({ error: "Enter your email and password." });
    if (!(await allow(`login:ip:${clientIp(req)}`, 30, 900)) || !(await allow(`login:email:${email}`, 8, 900))) {
      return res.status(429).json({ error: "Too many sign-in attempts. Please wait 15 minutes, or reset your password." });
    }
    const user = await db.getUserByEmail(email);
    const creds = user ? await credentialsFor(user.id) : null;
    if (user && !creds?.passwordHash) {
      // Existing member from before the new sign-in: send a set-password link.
      await sendResetEmail(email, user.name ?? "", user.id, true);
      return res.status(409).json({ error: "Ability Village has a new sign-in. We've emailed you a link to set your password. Your account and everything in it are still here.", code: "password_setup_sent" });
    }
    const stored = creds?.passwordHash ?? (await (dummyHash ??= hashPassword(randomBytes(16).toString("hex"))));
    const ok = await verifyPassword(password, stored);
    if (!user || !ok) return res.status(401).json({ error: "That email and password don't match. Try again or reset your password." });
    if (!creds?.verified) {
      await sendVerifyEmail(email, user.name ?? "", user.id);
      return res.status(403).json({ error: "Please confirm your email first. We've sent you a new confirmation link.", code: "verify_sent" });
    }
    await startSession(req, res, user.id);
    return res.json({ ok: true, next: safeNext(body.next) });
  }));

  app.post("/api/auth/forgot", wrap(async (req, res) => {
    const email = validEmail(req.body?.email);
    if (!email) return res.status(400).json({ error: "Enter a valid email address." });
    if (!(await allow(`forgot:ip:${clientIp(req)}`, 10, 3600)) || !(await allow(`forgot:email:${email}`, 3, 3600))) {
      return res.status(429).json({ error: "Too many requests. Please wait a little and try again." });
    }
    const user = await db.getUserByEmail(email);
    if (user) {
      const creds = await credentialsFor(user.id);
      await sendResetEmail(email, user.name ?? "", user.id, !creds?.passwordHash);
    }
    return res.json({ ok: true, message: GENERIC_SENT });
  }));

  app.post("/api/auth/reset", wrap(async (req, res) => {
    const problem = passwordProblem(req.body?.password);
    if (problem) return res.status(400).json({ error: problem, field: "password" });
    if (!(await allow(`reset:ip:${clientIp(req)}`, 20, 3600))) return res.status(429).json({ error: "Too many attempts. Please wait a little and try again." });
    const userId = await consumeToken(String(req.body?.token ?? ""), "reset");
    if (!userId) return res.status(400).json({ error: "This link has expired or was already used. Request a new one.", code: "bad_token" });
    const database = await authDb();
    const hash = await hashPassword(req.body.password);
    // The reset link proves the email address, so it also verifies it.
    await database.execute(sql`INSERT INTO user_credentials (user_id, password_hash, email_verified_at) VALUES (${userId}, ${hash}, NOW())
      ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), email_verified_at = COALESCE(email_verified_at, NOW())`);
    await database.execute(sql`UPDATE auth_tokens SET used_at = NOW() WHERE user_id = ${userId} AND purpose = 'reset' AND used_at IS NULL`);
    const user = await startSession(req, res, userId);
    if (user.email && isOwner(user.email.toLowerCase()) && user.role !== "admin") await db.upsertUser({ openId: user.openId, role: "admin" });
    if (user.openId === ENV.ownerOpenId && user.role !== "admin") await db.upsertUser({ openId: user.openId, role: "admin" });
    return res.json({ ok: true, next: "/account" });
  }));

  // Old Manus OAuth callback: send anyone with an old link to the sign-in page.
  app.get("/api/oauth/callback", (_req, res) => res.redirect(302, "/login"));
}

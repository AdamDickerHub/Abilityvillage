import { TRPCError } from "@trpc/server";
import { eq } from "drizzle-orm";
import { cmsEditorPermissions } from "../drizzle/schema";
import { ENV } from "./_core/env";
import { getDb } from "./db";

export const CMS_EDITOR_SCOPES = ["pages", "site_content", "media", "affiliates", "ai_drafts"] as const;
export type CmsEditorScope = (typeof CMS_EDITOR_SCOPES)[number];

const LEGACY_EDITOR_SCOPES: CmsEditorScope[] = [...CMS_EDITOR_SCOPES];
const AUTHOR_SCOPES: CmsEditorScope[] = ["pages", "media"];

type CmsUser = { id: number; role: string; openId: string };

function isOwner(user: CmsUser) {
  return Boolean(ENV.ownerOpenId) && user.openId === ENV.ownerOpenId;
}

function parseScopes(value: string): CmsEditorScope[] {
  try {
    const parsed = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((scope): scope is CmsEditorScope => typeof scope === "string" && (CMS_EDITOR_SCOPES as readonly string[]).includes(scope));
  } catch {
    return [];
  }
}

export async function getCmsEditorScopeState(user: CmsUser) {
  if (user.role === "admin" || isOwner(user)) {
    return { scopes: [...CMS_EDITOR_SCOPES], hasCustomPermissions: false, isAdministrator: true };
  }
  if (user.role === "author") {
    return { scopes: [...AUTHOR_SCOPES], hasCustomPermissions: false, isAdministrator: false };
  }
  if (user.role !== "editor") {
    return { scopes: [] as CmsEditorScope[], hasCustomPermissions: false, isAdministrator: false };
  }

  const db = await getDb();
  if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
  const [assignment] = await db.select().from(cmsEditorPermissions).where(eq(cmsEditorPermissions.userId, user.id)).limit(1);
  return {
    scopes: assignment ? parseScopes(assignment.scopes) : [...LEGACY_EDITOR_SCOPES],
    hasCustomPermissions: Boolean(assignment),
    isAdministrator: false,
  };
}

export async function requireCmsScope(user: CmsUser, scope: CmsEditorScope) {
  const state = await getCmsEditorScopeState(user);
  if (state.scopes.includes(scope)) return state;
  throw new TRPCError({ code: "FORBIDDEN", message: `CMS access to ${scope.replace("_", " ")} is not assigned to this account` });
}

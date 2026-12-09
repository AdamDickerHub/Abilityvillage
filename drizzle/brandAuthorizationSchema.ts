import { bigint, index, int, json, mysqlEnum, mysqlTable, text, uniqueIndex, varchar } from "drizzle-orm/mysql-core";
import { users } from "./schema";

/** Additive schema only. Apply the explicit migration separately; never at startup. */
export const brandAuthorizations = mysqlTable("brand_authorizations", {
  id: varchar("id", { length: 40 }).primaryKey(),
  holderUserId: int("holder_user_id").notNull().references(() => users.id, { onDelete: "restrict" }),
  orgName: varchar("org_name", { length: 200 }).notNull(),
  website: varchar("website", { length: 2048 }).notNull(),
  relationship: mysqlEnum("relationship", ["hub_leader", "partner", "sponsor", "organization"]).notNull(),
  hubId: varchar("hub_id", { length: 100 }),
  assetKeys: json("asset_keys").$type<string[]>().notNull(),
  domains: json("domains").$type<string[]>().notNull(),
  scope: text("scope").notNull(),
  expiresAtMs: bigint("expires_at_ms", { mode: "number" }).notNull(),
  status: mysqlEnum("status", ["draft", "approved", "suspended", "revoked"]).notNull().default("draft"),
  agreementVersion: varchar("agreement_version", { length: 100 }).notNull(),
  acceptedAgreementVersion: varchar("accepted_agreement_version", { length: 100 }),
  acceptedAtMs: bigint("accepted_at_ms", { mode: "number" }),
  createdAtMs: bigint("created_at_ms", { mode: "number" }).notNull(),
  updatedAtMs: bigint("updated_at_ms", { mode: "number" }).notNull(),
  approvedAtMs: bigint("approved_at_ms", { mode: "number" }),
  approvedByUserId: int("approved_by_user_id").references(() => users.id, { onDelete: "restrict" }),
  revision: int("revision").notNull().default(1),
  privateNotes: text("private_notes").notNull(),
  renewalRequestedAtMs: bigint("renewal_requested_at_ms", { mode: "number" }),
}, table => [
  index("brand_authorizations_holder_created_idx").on(table.holderUserId, table.createdAtMs),
  index("brand_authorizations_created_idx").on(table.createdAtMs),
  index("brand_authorizations_status_expiry_idx").on(table.status, table.expiresAtMs),
]);

/** Application append-only: no update/delete method or endpoint exists for events. */
export const brandAuthorizationEvents = mysqlTable("brand_authorization_events", {
  id: bigint("id", { mode: "number" }).autoincrement().primaryKey(),
  authorizationId: varchar("authorization_id", { length: 40 }).notNull().references(() => brandAuthorizations.id, { onDelete: "restrict" }),
  actorUserId: int("actor_user_id").notNull().references(() => users.id, { onDelete: "restrict" }),
  action: varchar("action", { length: 40 }).notNull(),
  fromStatus: mysqlEnum("from_status", ["draft", "approved", "suspended", "revoked"]),
  toStatus: mysqlEnum("to_status", ["draft", "approved", "suspended", "revoked"]).notNull(),
  note: varchar("note", { length: 1000 }).notNull(),
  createdAtMs: bigint("created_at_ms", { mode: "number" }).notNull(),
  revision: int("revision").notNull(),
}, table => [
  uniqueIndex("brand_authorization_events_revision_unique").on(table.authorizationId, table.revision),
  index("brand_authorization_events_actor_idx").on(table.actorUserId, table.createdAtMs),
]);

export type BrandAuthorizationRow = typeof brandAuthorizations.$inferSelect;
export type NewBrandAuthorizationEvent = typeof brandAuthorizationEvents.$inferInsert;

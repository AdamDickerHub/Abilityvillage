import { eq, desc, asc, and, count, sql } from "drizzle-orm";
import { drizzle, type MySql2Database } from "drizzle-orm/mysql2";
import { createPool, type Pool } from "mysql2/promise";
import {
  InsertUser, users,
  practiceSubmissions, InsertPracticeSubmission,
  blogPosts, InsertBlogPost,
  savedListings, InsertSavedListing,
  outrankDeliveryReceipts,
} from "../drizzle/schema";
import { ENV } from './_core/env';
import { mysqlPoolOptions } from './_core/mysqlConfig';

type Database = MySql2Database<Record<string, never>> & { $client: Pool };

let _pool: Pool | null = null;
let _db: Database | null = null;
let _reconnectPromise: Promise<Database | null> | null = null;

function createDatabaseClient(): Database | null {
  if (!process.env.DATABASE_URL) return null;
  try {
    _pool = createPool(mysqlPoolOptions(process.env.DATABASE_URL, { connectionLimit: 5, enableKeepAlive: true }));
    _db = drizzle({ client: _pool }) as Database;
  } catch (error) {
    console.warn("[Database] Failed to connect:", error);
    _pool = null;
    _db = null;
  }
  return _db;
}

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (_db) return _db;
  if (_reconnectPromise) return _reconnectPromise;
  return createDatabaseClient();
}

/**
 * Detach a stale shared client after a query-level failure.
 *
 * Do not call pool.end() here: several visitor requests can hold the same pool
 * concurrently, and closing it turns their healthy retry into "Pool is closed".
 * The detached connection is reclaimed with the application process; the next
 * read uses the fresh shared client created by reconnectDb().
 */
export function resetDbConnection(expectedDb?: Database) {
  // Several public reads can fail together. Only the caller that still owns the
  // active client may reset it; later failures join the one shared reconnect.
  if (expectedDb && _db !== expectedDb) return;
  _db = null;
  _pool = null;
}

async function reconnectDb(expectedDb: Database): Promise<Database | null> {
  if (_db !== expectedDb) return getDb();

  if (!_reconnectPromise) {
    resetDbConnection(expectedDb);
    _reconnectPromise = Promise.resolve()
      .then(() => createDatabaseClient())
      .finally(() => {
        _reconnectPromise = null;
      });
  }

  return _reconnectPromise;
}

/**
 * Keep public pages usable when supplementary data has a short-lived database
 * failure. This retries once with a fresh pool, then returns an explicit empty
 * fallback. Protected/admin mutations must not use this helper.
 */
export async function readPublicData<T>(label: string, query: (db: Database) => Promise<T>, fallback: () => T): Promise<T> {
  const firstDb = await getDb();
  if (!firstDb) return fallback();
  try {
    return await query(firstDb);
  } catch (firstError) {
    console.warn(`[Public data] ${label} read failed; retrying with a fresh connection.`, firstError);
    await reconnectDb(firstDb);
  }

  const retryDb = await getDb();
  if (!retryDb) return fallback();
  try {
    return await query(retryDb);
  } catch (retryError) {
    console.warn(`[Public data] ${label} remains unavailable; rendering its empty fallback.`, retryError);
    resetDbConnection(retryDb);
    return fallback();
  }
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result[0];
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getUserByEmail(email: string) {
  const db = await getDb();
  if (!db) return undefined;
  // Case-insensitive on every collation (TiDB defaults to utf8mb4_bin). When
  // several rows share an email, prefer the highest role, then the oldest.
  const result = await db.select().from(users)
    .where(sql`LOWER(${users.email}) = ${email.trim().toLowerCase()}`)
    .orderBy(sql`FIELD(${users.role}, 'admin', 'editor', 'author', 'user')`, asc(users.id))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getAllUsers() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(users).orderBy(desc(users.createdAt));
}

// -- PRACTICE SUBMISSION HELPERS ---------------------------------------------

export async function createPracticeSubmission(data: InsertPracticeSubmission) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(practiceSubmissions).values(data);
}

export async function getPracticeSubmissions(status?: "pending" | "approved" | "rejected") {
  const db = await getDb();
  if (!db) return [];
  if (status) {
    return db.select().from(practiceSubmissions).where(eq(practiceSubmissions.status, status)).orderBy(desc(practiceSubmissions.createdAt));
  }
  return db.select().from(practiceSubmissions).orderBy(desc(practiceSubmissions.createdAt));
}

export async function updateSubmissionStatus(id: number, status: "approved" | "rejected", adminNotes?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(practiceSubmissions)
    .set({ status, adminNotes: adminNotes ?? null, verifiedAt: status === "approved" ? new Date() : null })
    .where(eq(practiceSubmissions.id, id));
}

export async function getApprovedListings() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(practiceSubmissions).where(eq(practiceSubmissions.status, "approved")).orderBy(desc(practiceSubmissions.createdAt));
}

// -- BLOG POST HELPERS ---------------------------------------------------------

export async function createBlogPost(data: InsertBlogPost) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(blogPosts).values(data);
}

export async function updateBlogPost(id: number, data: Partial<InsertBlogPost>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(blogPosts).set({ ...data, updatedAt: new Date() }).where(eq(blogPosts.id, id));
}

export async function deleteBlogPost(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(blogPosts).where(eq(blogPosts.id, id));
}

export async function getPublishedBlogPosts(
  category?: string,
  page = 1,
  pageSize = 12,
  sort: "newest" | "oldest" | "title" = "newest",
) {
  const conditions: any[] = [eq(blogPosts.published, true)];
  if (category && category !== "all") {
    conditions.push(eq(blogPosts.category, category as any));
  }
  const offset = (page - 1) * pageSize;
  const orderBy = sort === "oldest"
    ? asc(blogPosts.publishedAt)
    : sort === "title"
      ? asc(blogPosts.title)
      : desc(blogPosts.publishedAt);
  return readPublicData("published blog posts", async db => {
      const [posts, totalResult, categoryRows] = await Promise.all([
        // Lists show title, excerpt and cover only; the full article text stays on the article page.
        db.select({
          id: blogPosts.id, slug: blogPosts.slug, title: blogPosts.title, excerpt: blogPosts.excerpt, category: blogPosts.category,
          tags: blogPosts.tags, author: blogPosts.author, coverImage: blogPosts.coverImage, published: blogPosts.published,
          publishedAt: blogPosts.publishedAt, readingTime: blogPosts.readingTime, country: blogPosts.country,
          createdAt: blogPosts.createdAt, updatedAt: blogPosts.updatedAt,
        }).from(blogPosts).where(and(...conditions)).orderBy(orderBy).limit(pageSize).offset(offset),
        db.select({ total: count() }).from(blogPosts).where(and(...conditions)),
        db.select({ category: blogPosts.category, total: count() }).from(blogPosts).where(eq(blogPosts.published, true)).groupBy(blogPosts.category),
      ]);
      const categoryCounts = Object.fromEntries(categoryRows.map(row => [row.category, Number(row.total)]));
      return { posts, total: totalResult[0]?.total ?? 0, categoryCounts };
    }, () => ({ posts: [], total: 0, categoryCounts: {} as Record<string, number> }));
}

export async function getBlogPostBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(blogPosts).where(and(eq(blogPosts.slug, slug), eq(blogPosts.published, true))).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getBlogPostBySlugAdmin(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getBlogPostByTitleAdmin(title: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(blogPosts).where(eq(blogPosts.title, title)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getAllBlogPosts() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt));
}

export async function updateBlogPostCoverImage(slug: string, coverImage: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(blogPosts).set({ coverImage }).where(eq(blogPosts.slug, slug));
}

// -- OUTRANK DELIVERY RECEIPTS --------------------------------------------------

export async function recordOutrankDeliveryReceipt(input: {
  eventType: string;
  articleSlugs?: string;
  articleCount?: number;
  outcome: "accepted" | "malformed" | "manual_recovery";
  summary?: string;
}) {
  const db = await getDb();
  if (!db) return;
  await db.insert(outrankDeliveryReceipts).values({
    eventType: input.eventType.slice(0, 64),
    articleSlugs: input.articleSlugs?.slice(0, 1024),
    articleCount: input.articleCount ?? 0,
    outcome: input.outcome,
    summary: input.summary?.slice(0, 512),
  });
}

export async function getRecentOutrankDeliveryReceipts(limit = 12) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(outrankDeliveryReceipts).orderBy(desc(outrankDeliveryReceipts.receivedAt)).limit(limit);
}

// -- SAVED LISTINGS HELPERS ----------------------------------------------------

export async function getSavedListings(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(savedListings).where(eq(savedListings.userId, userId)).orderBy(desc(savedListings.createdAt));
}

export async function saveListing(data: InsertSavedListing) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  // Prevent duplicates
  const listingType = data.listingType ?? "directory";
  const existing = await db.select().from(savedListings)
    .where(and(eq(savedListings.userId, data.userId), eq(savedListings.listingId, data.listingId), eq(savedListings.listingType, listingType)))
    .limit(1);
  if (existing.length > 0) return existing[0];
  await db.insert(savedListings).values(data);
  const result = await db.select().from(savedListings)
    .where(and(eq(savedListings.userId, data.userId), eq(savedListings.listingId, data.listingId)))
    .limit(1);
  return result[0];
}

export async function removeSavedListing(userId: number, listingId: string, listingType: "directory" | "blog" | "organization") {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(savedListings)
    .where(and(eq(savedListings.userId, userId), eq(savedListings.listingId, listingId), eq(savedListings.listingType, listingType)));
}

// -- CLAIM REQUEST HELPERS -------------------------------------------------------

import {
  claimRequests, InsertClaimRequest,
  newsletterSubscribers, InsertNewsletterSubscriber,
} from "../drizzle/schema";

export async function createClaimRequest(data: InsertClaimRequest) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(claimRequests).values(data);
}

export async function getClaimRequests(status?: "pending" | "approved" | "rejected") {
  const db = await getDb();
  if (!db) return [];
  if (status) {
    return db.select().from(claimRequests).where(eq(claimRequests.status, status)).orderBy(desc(claimRequests.createdAt));
  }
  return db.select().from(claimRequests).orderBy(desc(claimRequests.createdAt));
}

export async function updateClaimStatus(id: number, status: "approved" | "rejected", adminNotes?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(claimRequests)
    .set({ status, adminNotes: adminNotes ?? null, reviewedAt: new Date() })
    .where(eq(claimRequests.id, id));
}

export async function getApprovedClaimListingIds(): Promise<string[]> {
  const db = await getDb();
  if (!db) return [];
  const rows = await db
    .select({ listingId: claimRequests.listingId })
    .from(claimRequests)
    .where(eq(claimRequests.status, "approved"));
  return rows.map(r => r.listingId);
}

export async function getApprovedClaimByUserId(userId: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(claimRequests)
    .where(and(eq(claimRequests.userId, userId), eq(claimRequests.status, "approved")))
    .limit(1);
  return result.length > 0 ? result[0] : null;
}

// -- NEWSLETTER HELPERS ----------------------------------------------------------

export async function createNewsletterSubscriber(data: InsertNewsletterSubscriber) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  // Check for existing subscriber
  const existing = await db.select().from(newsletterSubscribers)
    .where(eq(newsletterSubscribers.email, data.email)).limit(1);
  if (existing.length > 0) return { exists: true, subscriber: existing[0] };
  await db.insert(newsletterSubscribers).values(data);
  const result = await db.select().from(newsletterSubscribers)
    .where(eq(newsletterSubscribers.email, data.email)).limit(1);
  return { exists: false, subscriber: result[0] };
}

export async function confirmNewsletterSubscriber(token: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.select().from(newsletterSubscribers)
    .where(eq(newsletterSubscribers.confirmToken, token)).limit(1);
  if (result.length === 0) return false;
  await db.update(newsletterSubscribers)
    .set({ confirmed: true, confirmedAt: new Date(), confirmToken: null })
    .where(eq(newsletterSubscribers.confirmToken, token));
  return true;
}

export async function unsubscribeNewsletter(token: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.select().from(newsletterSubscribers)
    .where(eq(newsletterSubscribers.unsubscribeToken, token)).limit(1);
  if (result.length === 0) return false;
  await db.update(newsletterSubscribers)
    .set({ unsubscribedAt: new Date() })
    .where(eq(newsletterSubscribers.unsubscribeToken, token));
  return true;
}

export async function getAllNewsletterSubscribers() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(newsletterSubscribers).orderBy(desc(newsletterSubscribers.subscribedAt));
}

export async function getNewsletterSubscriberCount() {
  const db = await getDb();
  if (!db) return 0;
  const result = await db.select({ total: count() }).from(newsletterSubscribers)
    .where(eq(newsletterSubscribers.confirmed, true));
  return result[0]?.total ?? 0;
}

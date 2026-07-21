import { eq, desc, and, count, like, or, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser, users,
  practiceSubmissions, InsertPracticeSubmission,
  blogPosts, InsertBlogPost,
  savedListings, InsertSavedListing,
  directoryListings,
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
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

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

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

export async function getPublishedBlogPosts(category?: string, page = 1, pageSize = 12) {
  const db = await getDb();
  if (!db) return { posts: [], total: 0 };
  const conditions: any[] = [eq(blogPosts.published, true)];
  if (category && category !== "all") {
    conditions.push(eq(blogPosts.category, category as any));
  }
  const offset = (page - 1) * pageSize;
  const [posts, totalResult] = await Promise.all([
    db.select().from(blogPosts).where(and(...conditions)).orderBy(desc(blogPosts.publishedAt)).limit(pageSize).offset(offset),
    db.select({ total: count() }).from(blogPosts).where(and(...conditions)),
  ]);
  return { posts, total: totalResult[0]?.total ?? 0 };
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

// ── Directory Listings ─────────────────────────────────────────────────────────

export interface ListingSearchParams {
  region?: string;
  country?: string;
  state?: string;
  category?: string;
  keyword?: string;
  page?: number;
  pageSize?: number;
}

export async function searchDirectoryListings(params: ListingSearchParams) {
  const db = await getDb();
  if (!db) return { listings: [], total: 0 };

  const {
    region,
    country,
    state,
    category,
    keyword,
    page = 1,
    pageSize = 24,
  } = params;

  const conditions = [];

  if (region && region !== "all") {
    conditions.push(eq(directoryListings.region, region));
  }
  if (country) {
    conditions.push(eq(directoryListings.country, country));
  }
  if (state) {
    conditions.push(eq(directoryListings.state, state));
  }
  if (category) {
    conditions.push(like(directoryListings.category, `%${category}%`));
  }
  if (keyword) {
    conditions.push(
      or(
        like(directoryListings.name, `%${keyword}%`),
        like(directoryListings.description, `%${keyword}%`),
        like(directoryListings.address, `%${keyword}%`),
        like(directoryListings.category, `%${keyword}%`),
      )!
    );
  }

  const where = conditions.length > 0 ? and(...conditions) : undefined;
  const offset = (page - 1) * pageSize;

  const [listings, countResult] = await Promise.all([
    db.select().from(directoryListings)
      .where(where)
      .orderBy(desc(directoryListings.rating), desc(directoryListings.reviews))
      .limit(pageSize)
      .offset(offset),
    db.select({ total: count() }).from(directoryListings).where(where),
  ]);

  return {
    listings,
    total: countResult[0]?.total ?? 0,
    page,
    pageSize,
    totalPages: Math.ceil((countResult[0]?.total ?? 0) / pageSize),
  };
}

export async function getDirectoryListingById(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(directoryListings).where(eq(directoryListings.id, id)).limit(1);
  return result[0] ?? null;
}

export async function getDirectoryListingCounts() {
  const db = await getDb();
  if (!db) return { total: 0, byRegion: {} as Record<string, number> };

  const [totalResult, byRegionResult] = await Promise.all([
    db.select({ total: count() }).from(directoryListings),
    db.select({ region: directoryListings.region, total: count() })
      .from(directoryListings)
      .groupBy(directoryListings.region),
  ]);

  const byRegion: Record<string, number> = {};
  for (const row of byRegionResult) {
    if (row.region) byRegion[row.region] = row.total;
  }

  return { total: totalResult[0]?.total ?? 0, byRegion };
}

export async function getDirectoryListingCountsByCountry() {
  const db = await getDb();
  if (!db) return [] as { country: string; region: string; count: number }[];
  const rows = await db
    .select({
      country: directoryListings.country,
      region: directoryListings.region,
      count: count(),
    })
    .from(directoryListings)
    .where(sql`${directoryListings.country} IS NOT NULL AND ${directoryListings.country} != ''`)
    .groupBy(directoryListings.country, directoryListings.region)
    .orderBy(desc(count()));
  return rows.map(r => ({
    country: r.country ?? "",
    region: r.region ?? "",
    count: r.count,
  }));
}

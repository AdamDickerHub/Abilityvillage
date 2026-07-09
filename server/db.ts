import { eq, desc, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, practiceSubmissions, InsertPracticeSubmission, blogPosts, InsertBlogPost } from "../drizzle/schema";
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

// ── PRACTICE SUBMISSION HELPERS ─────────────────────────────────────────────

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

// ── BLOG POST HELPERS ─────────────────────────────────────────────────────────

export async function createBlogPost(data: InsertBlogPost) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(blogPosts).values(data);
}

export async function getPublishedBlogPosts(category?: string) {
  const db = await getDb();
  if (!db) return [];
  const conditions: any[] = [eq(blogPosts.published, true)];
  if (category && category !== "all") {
    conditions.push(eq(blogPosts.category, category as any));
  }
  return db.select().from(blogPosts).where(and(...conditions)).orderBy(desc(blogPosts.publishedAt));
}

export async function getBlogPostBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(blogPosts).where(and(eq(blogPosts.slug, slug), eq(blogPosts.published, true))).limit(1);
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

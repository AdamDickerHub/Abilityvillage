import { boolean, int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Practice / professional listing submissions from the "List Your Practice" form.
 * Admin reviews and approves/rejects each submission.
 */
export const practiceSubmissions = mysqlTable("practice_submissions", {
  id: int("id").autoincrement().primaryKey(),
  // Professional info
  firstName: varchar("firstName", { length: 128 }).notNull(),
  lastName: varchar("lastName", { length: 128 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 32 }),
  organization: varchar("organization", { length: 256 }),
  title: varchar("title", { length: 128 }),
  // Practice details
  practiceType: mysqlEnum("practiceType", [
    "therapist", "psychologist", "physician", "dentist", "social_worker",
    "educator", "advocate", "organization", "foster_agency", "other"
  ]).notNull(),
  specialties: text("specialties"), // comma-separated
  conditions: text("conditions"), // comma-separated condition slugs
  // Location
  address: text("address"),
  city: varchar("city", { length: 128 }),
  state: varchar("state", { length: 64 }),
  country: mysqlEnum("country", ["usa", "canada", "uk", "europe"]).notNull(),
  postalCode: varchar("postalCode", { length: 20 }),
  lat: varchar("lat", { length: 32 }),
  lng: varchar("lng", { length: 32 }),
  // Online presence
  website: varchar("website", { length: 512 }),
  bio: text("bio"),
  // Logo / photo upload
  imageUrl: varchar("imageUrl", { length: 512 }),
  imageKey: varchar("imageKey", { length: 512 }),
  // Verification
  status: mysqlEnum("status", ["pending", "approved", "rejected"]).default("pending").notNull(),
  verifiedAt: timestamp("verifiedAt"),
  adminNotes: text("adminNotes"),
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PracticeSubmission = typeof practiceSubmissions.$inferSelect;
export type InsertPracticeSubmission = typeof practiceSubmissions.$inferInsert;

/**
 * Blog posts for the Disability News & Resources section.
 */
export const blogPosts = mysqlTable("blog_posts", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 256 }).notNull().unique(),
  title: varchar("title", { length: 512 }).notNull(),
  excerpt: text("excerpt"),
  content: text("content").notNull(),
  category: mysqlEnum("category", [
    "advocacy", "legislation", "research", "technology", "caregiving",
    "education", "health", "community", "veterans", "foster_care"
  ]).notNull(),
  tags: text("tags"), // comma-separated
  author: varchar("author", { length: 128 }).default("Special Needs Directory Team"),
  coverImage: varchar("coverImage", { length: 512 }),
  published: boolean("published").default(false).notNull(),
  publishedAt: timestamp("publishedAt"),
  readingTime: int("readingTime"), // minutes
  country: mysqlEnum("country", ["all", "usa", "canada", "uk", "europe"]).default("all"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type BlogPost = typeof blogPosts.$inferSelect;
export type InsertBlogPost = typeof blogPosts.$inferInsert;

/**
 * Saved listings — authenticated users can bookmark directory entries, blog posts, or organizations.
 */
export const savedListings = mysqlTable("saved_listings", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  listingId: varchar("listingId", { length: 256 }).notNull(),
  listingType: mysqlEnum("listingType", ["directory", "blog", "organization"]).default("directory").notNull(),
  listingName: varchar("listingName", { length: 512 }),
  listingUrl: varchar("listingUrl", { length: 512 }),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SavedListing = typeof savedListings.$inferSelect;
export type InsertSavedListing = typeof savedListings.$inferInsert;

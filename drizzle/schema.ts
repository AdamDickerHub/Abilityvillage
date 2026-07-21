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
  firstName: varchar("firstName", { length: 128 }).notNull(),
  lastName: varchar("lastName", { length: 128 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 32 }),
  organization: varchar("organization", { length: 256 }),
  title: varchar("title", { length: 128 }),
  practiceType: mysqlEnum("practiceType", [
    "therapist", "psychologist", "physician", "dentist", "social_worker",
    "educator", "advocate", "organization", "foster_agency", "other"
  ]).notNull(),
  specialties: text("specialties"),
  conditions: text("conditions"),
  address: text("address"),
  city: varchar("city", { length: 128 }),
  state: varchar("state", { length: 64 }),
  country: mysqlEnum("country", ["usa", "canada", "uk", "europe"]).notNull(),
  postalCode: varchar("postalCode", { length: 20 }),
  lat: varchar("lat", { length: 32 }),
  lng: varchar("lng", { length: 32 }),
  website: varchar("website", { length: 512 }),
  bio: text("bio"),
  imageUrl: varchar("imageUrl", { length: 512 }),
  imageKey: varchar("imageKey", { length: 512 }),
  status: mysqlEnum("status", ["pending", "approved", "rejected"]).default("pending").notNull(),
  verifiedAt: timestamp("verifiedAt"),
  adminNotes: text("adminNotes"),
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
  tags: text("tags"),
  author: varchar("author", { length: 128 }).default("Special Needs Directory Team"),
  coverImage: varchar("coverImage", { length: 512 }),
  published: boolean("published").default(false).notNull(),
  publishedAt: timestamp("publishedAt"),
  readingTime: int("readingTime"),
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

/**
 * Claim requests — professionals claiming an existing directory listing to manage it.
 */
export const claimRequests = mysqlTable("claim_requests", {
  id: int("id").autoincrement().primaryKey(),
  // The static listing ID from listings.ts data file
  listingId: varchar("listingId", { length: 256 }).notNull(),
  listingName: varchar("listingName", { length: 512 }).notNull(),
  // Claimant info (does not require auth — public form)
  name: varchar("name", { length: 256 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 32 }),
  title: varchar("title", { length: 128 }),
  organization: varchar("organization", { length: 256 }),
  // Proof of ownership (website, license number, or uploaded document URL)
  proofType: mysqlEnum("proofType", ["website", "license", "document", "other"]).notNull(),
  proofValue: text("proofValue").notNull(),
  proofDocUrl: varchar("proofDocUrl", { length: 512 }),
  proofDocKey: varchar("proofDocKey", { length: 512 }),
  message: text("message"),
  // Linked user account (set when claimant is logged in at time of claim)
  userId: int("userId"),
  // Profile photo uploaded after claim approved
  photoUrl: varchar("photoUrl", { length: 1024 }),
  photoKey: varchar("photoKey", { length: 512 }),
  // Professional profile fields (editable after approval)
  bio: text("bio"),
  specialties: text("specialties"),
  profilePhone: varchar("profilePhone", { length: 32 }),
  profileWebsite: varchar("profileWebsite", { length: 512 }),
  // Admin review
  status: mysqlEnum("status", ["pending", "approved", "rejected"]).default("pending").notNull(),
  adminNotes: text("adminNotes"),
  reviewedAt: timestamp("reviewedAt"),
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ClaimRequest = typeof claimRequests.$inferSelect;
export type InsertClaimRequest = typeof claimRequests.$inferInsert;

/**
 * Newsletter subscribers — email capture with double opt-in confirmation.
 */
export const newsletterSubscribers = mysqlTable("newsletter_subscribers", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  name: varchar("name", { length: 256 }),
  region: mysqlEnum("region", ["all", "usa", "canada", "uk", "europe", "australia"]).default("all"),
  confirmed: boolean("confirmed").default(false).notNull(),
  confirmToken: varchar("confirmToken", { length: 128 }),
  unsubscribeToken: varchar("unsubscribeToken", { length: 128 }),
  subscribedAt: timestamp("subscribedAt").defaultNow().notNull(),
  confirmedAt: timestamp("confirmedAt"),
  unsubscribedAt: timestamp("unsubscribedAt"),
});

export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;
export type InsertNewsletterSubscriber = typeof newsletterSubscribers.$inferInsert;

/**
 * Directory listings — all professionals and organizations imported from specialneeds.help
 * and scraped from Google Places. Replaces the static JSON chunk files.
 */
export const directoryListings = mysqlTable("directory_listings", {
  id: int("id").autoincrement().primaryKey(),
  // Original source ID (e.g. snh-p-abc12345, gp-africa-xyz789)
  sourceId: varchar("sourceId", { length: 64 }).unique(),
  name: varchar("name", { length: 512 }).notNull(),
  type: mysqlEnum("type", ["Professional", "Organization"]).notNull().default("Organization"),
  category: varchar("category", { length: 128 }).notNull().default("Disability Services"),
  region: varchar("region", { length: 64 }).notNull(),
  country: varchar("country", { length: 128 }),
  state: varchar("state", { length: 64 }),
  city: varchar("city", { length: 128 }),
  phone: varchar("phone", { length: 64 }),
  website: varchar("website", { length: 512 }),
  description: text("description"),
  address: text("address"),
  services: text("services"),       // JSON array stored as text
  specialties: text("specialties"), // JSON array stored as text
  insurance: text("insurance"),     // JSON array stored as text
  languages: text("languages"),     // JSON array stored as text
  conditions: text("conditions"),   // JSON array stored as text
  verified: boolean("verified").default(false).notNull(),
  featured: boolean("featured").default(false).notNull(),
  rating: varchar("rating", { length: 8 }),
  reviews: int("reviews").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type DirectoryListing = typeof directoryListings.$inferSelect;
export type InsertDirectoryListing = typeof directoryListings.$inferInsert;

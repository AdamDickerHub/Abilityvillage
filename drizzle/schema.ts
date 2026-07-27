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

// ─────────────────────────────────────────────────────────────────────────────
// FUTURE CARE PLAN
// ─────────────────────────────────────────────────────────────────────────────

/**
 * A family profile — one user may have multiple (e.g. two children with disabilities).
 */
export const familyProfiles = mysqlTable("family_profiles", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  // The person being planned for
  personName: varchar("personName", { length: 256 }).notNull(),
  personDob: varchar("personDob", { length: 32 }),
  personPronouns: varchar("personPronouns", { length: 64 }),
  personPhoto: varchar("personPhoto", { length: 512 }),
  personPhotoKey: varchar("personPhotoKey", { length: 512 }),
  // Location for directory matching
  country: varchar("country", { length: 64 }),
  stateProvince: varchar("stateProvince", { length: 128 }),
  city: varchar("city", { length: 128 }),
  // Condition info for condition-aware directory matching
  primaryCondition: varchar("primaryCondition", { length: 128 }),
  additionalConditions: text("additionalConditions"), // JSON array of strings
  // Plan metadata
  planTitle: varchar("planTitle", { length: 256 }).default("My Future Care Plan"),
  lastReviewedAt: timestamp("lastReviewedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type FamilyProfile = typeof familyProfiles.$inferSelect;
export type InsertFamilyProfile = typeof familyProfiles.$inferInsert;

/**
 * Readiness assessments — one per family profile, re-takeable.
 */
export const fcpAssessments = mysqlTable("fcp_assessments", {
  id: int("id").autoincrement().primaryKey(),
  familyProfileId: int("familyProfileId").notNull(),
  userId: int("userId").notNull(),
  status: mysqlEnum("status", ["in_progress", "completed"]).default("in_progress").notNull(),
  // Readiness score 0-100
  score: int("score"),
  // Tier: immediate_attention | important_gaps | building_strong | well_developed
  tier: mysqlEnum("tier", ["immediate_attention", "important_gaps", "building_strong", "well_developed"]),
  // JSON blob of per-category scores
  categoryScores: text("categoryScores"),
  completedAt: timestamp("completedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type FcpAssessment = typeof fcpAssessments.$inferSelect;
export type InsertFcpAssessment = typeof fcpAssessments.$inferInsert;

/**
 * Individual assessment answers (one row per question per assessment).
 */
export const fcpAssessmentAnswers = mysqlTable("fcp_assessment_answers", {
  id: int("id").autoincrement().primaryKey(),
  assessmentId: int("assessmentId").notNull(),
  questionId: varchar("questionId", { length: 64 }).notNull(),
  category: varchar("category", { length: 64 }).notNull(),
  // answer: yes | no | partial | dont_know
  answer: mysqlEnum("answer", ["yes", "no", "partial", "dont_know"]).notNull(),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type FcpAssessmentAnswer = typeof fcpAssessmentAnswers.$inferSelect;
export type InsertFcpAssessmentAnswer = typeof fcpAssessmentAnswers.$inferInsert;

/**
 * The Future Care Plan — one per family profile.
 * Each section is stored as a JSON blob in fcp_plan_sections.
 */
export const fcpPlans = mysqlTable("fcp_plans", {
  id: int("id").autoincrement().primaryKey(),
  familyProfileId: int("familyProfileId").notNull().unique(),
  userId: int("userId").notNull(),
  // Overall completion 0-100
  completionPct: int("completionPct").default(0).notNull(),
  lastReviewedAt: timestamp("lastReviewedAt"),
  nextReviewDue: timestamp("nextReviewDue"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type FcpPlan = typeof fcpPlans.$inferSelect;
export type InsertFcpPlan = typeof fcpPlans.$inferInsert;

/**
 * Individual plan sections (identity, communication, daily_life, health,
 * sensory_behavioural, legal, finances, housing).
 */
export const fcpPlanSections = mysqlTable("fcp_plan_sections", {
  id: int("id").autoincrement().primaryKey(),
  planId: int("planId").notNull(),
  sectionKey: mysqlEnum("sectionKey", [
    "identity", "communication", "daily_life", "health",
    "sensory_behavioural", "legal", "finances", "housing"
  ]).notNull(),
  // JSON blob of all fields for this section
  data: text("data").notNull().default("{}"),
  // 0-100 completion for this section
  completionPct: int("completionPct").default(0).notNull(),
  lastEditedAt: timestamp("lastEditedAt").defaultNow(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type FcpPlanSection = typeof fcpPlanSections.$inferSelect;
export type InsertFcpPlanSection = typeof fcpPlanSections.$inferInsert;

/**
 * Documents uploaded to a plan (photos, PDFs, videos, etc.).
 */
export const fcpDocuments = mysqlTable("fcp_documents", {
  id: int("id").autoincrement().primaryKey(),
  planId: int("planId").notNull(),
  userId: int("userId").notNull(),
  sectionKey: varchar("sectionKey", { length: 64 }),
  filename: varchar("filename", { length: 512 }).notNull(),
  fileKey: varchar("fileKey", { length: 512 }).notNull(),
  fileUrl: varchar("fileUrl", { length: 1024 }).notNull(),
  mimeType: varchar("mimeType", { length: 128 }),
  fileSizeBytes: int("fileSizeBytes"),
  description: text("description"),
  reviewDate: timestamp("reviewDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type FcpDocument = typeof fcpDocuments.$inferSelect;
export type InsertFcpDocument = typeof fcpDocuments.$inferInsert;

/**
 * Circle of Support — trusted people linked to a family plan.
 */
export const fcpTeamMembers = mysqlTable("fcp_team_members", {
  id: int("id").autoincrement().primaryKey(),
  planId: int("planId").notNull(),
  // The user who owns the plan
  ownerId: int("ownerId").notNull(),
  // The invited person (null until they accept)
  memberId: int("memberId"),
  name: varchar("name", { length: 256 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 32 }),
  relationship: varchar("relationship", { length: 128 }),
  role: mysqlEnum("role", [
    "emergency_contact", "future_guardian", "backup_guardian",
    "daily_support", "sibling", "medical_coordinator",
    "financial_contact", "housing_coordinator", "communication_supporter",
    "advocate", "friend", "attorney", "financial_planner",
    "case_manager", "navigator", "other"
  ]).notNull(),
  responsibilities: text("responsibilities"),
  // JSON array of section keys this person can view
  allowedSections: text("allowedSections").default("[]"),
  // invitation status
  inviteStatus: mysqlEnum("inviteStatus", ["pending", "accepted", "declined", "revoked"]).default("pending").notNull(),
  inviteToken: varchar("inviteToken", { length: 128 }),
  inviteTokenExpiry: timestamp("inviteTokenExpiry"),
  acceptedAt: timestamp("acceptedAt"),
  lastConfirmedAt: timestamp("lastConfirmedAt"),
  notes: text("notes"),
  isBackup: boolean("isBackup").default(false).notNull(),
  backupForRole: varchar("backupForRole", { length: 64 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type FcpTeamMember = typeof fcpTeamMembers.$inferSelect;
export type InsertFcpTeamMember = typeof fcpTeamMembers.$inferInsert;

/**
 * Navigator requests — families requesting human planning assistance.
 */
export const fcpNavigatorRequests = mysqlTable("fcp_navigator_requests", {
  id: int("id").autoincrement().primaryKey(),
  // Optional — may be submitted without an account
  userId: int("userId"),
  familyProfileId: int("familyProfileId"),
  // Contact info
  name: varchar("name", { length: 256 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 32 }),
  preferredContact: mysqlEnum("preferredContact", ["email", "phone", "either"]).default("email").notNull(),
  bestTime: varchar("bestTime", { length: 128 }),
  location: varchar("location", { length: 256 }),
  // Request details
  helpType: mysqlEnum("helpType", [
    "assessment", "plan_building", "legal", "financial",
    "housing", "crisis", "general", "other"
  ]).notNull(),
  urgency: mysqlEnum("urgency", ["urgent", "soon", "planning_ahead"]).default("planning_ahead").notNull(),
  accessibilityNeeds: text("accessibilityNeeds"),
  languageNeeds: varchar("languageNeeds", { length: 128 }),
  message: text("message"),
  consentToContact: boolean("consentToContact").default(true).notNull(),
  // Admin queue
  status: mysqlEnum("status", [
    "new", "contact_attempted", "appointment_scheduled",
    "in_progress", "waiting_for_family", "referred", "completed", "closed"
  ]).default("new").notNull(),
  assignedTo: varchar("assignedTo", { length: 256 }),
  adminNotes: text("adminNotes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type FcpNavigatorRequest = typeof fcpNavigatorRequests.$inferSelect;
export type InsertFcpNavigatorRequest = typeof fcpNavigatorRequests.$inferInsert;

/**
 * Sponsor inquiries for the Future Care Plan sponsorship program.
 */
export const fcpSponsorInquiries = mysqlTable("fcp_sponsor_inquiries", {
  id: int("id").autoincrement().primaryKey(),
  organizationName: varchar("organizationName", { length: 256 }).notNull(),
  contactName: varchar("contactName", { length: 256 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 32 }),
  website: varchar("website", { length: 512 }),
  sponsorshipInterest: text("sponsorshipInterest"),
  budget: mysqlEnum("budget", ["under_5k", "5k_25k", "25k_100k", "over_100k", "unknown"]),
  status: mysqlEnum("status", ["new", "contacted", "in_discussion", "active", "closed"]).default("new").notNull(),
  adminNotes: text("adminNotes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type FcpSponsorInquiry = typeof fcpSponsorInquiries.$inferSelect;
export type InsertFcpSponsorInquiry = typeof fcpSponsorInquiries.$inferInsert;

// ─────────────────────────────────────────────────────────────────────────────
// Events Platform
// ─────────────────────────────────────────────────────────────────────────────

/**
 * events — stores all disability/special-needs events (conferences, webinars,
 * support groups, expos, workshops, adaptive sports, etc.)
 */
export const events = mysqlTable("events", {
  id: int("id").autoincrement().primaryKey(),
  // Grouping: recurring events share a seriesId
  seriesId: varchar("seriesId", { length: 64 }),
  title: varchar("title", { length: 512 }).notNull(),
  organizer: varchar("organizer", { length: 256 }),
  description: text("description"),
  // Date / time
  dateStart: varchar("dateStart", { length: 128 }).notNull(), // ISO date string or "TBA"
  dateEnd: varchar("dateEnd", { length: 128 }),
  timeDisplay: varchar("timeDisplay", { length: 128 }), // e.g. "7:00 PM EST"
  dateDisplay: varchar("dateDisplay", { length: 256 }), // human-readable e.g. "August 4, 2026"
  // Location
  location: varchar("location", { length: 512 }),
  city: varchar("city", { length: 128 }),
  state: varchar("state", { length: 64 }),
  country: varchar("country", { length: 64 }),
  isVirtual: boolean("isVirtual").default(false).notNull(),
  isHybrid: boolean("isHybrid").default(false).notNull(),
  // Classification
  eventType: mysqlEnum("eventType", [
    "conference", "expo", "workshop", "webinar", "support_group",
    "adaptive_sports", "community", "virtual", "hybrid", "other"
  ]).default("other").notNull(),
  tags: text("tags"), // JSON array stored as text
  conditions: text("conditions"), // JSON array of related conditions
  // Pricing
  isFree: boolean("isFree").default(false).notNull(),
  priceDisplay: varchar("priceDisplay", { length: 128 }), // e.g. "$299" or "Free"
  // Links
  website: varchar("website", { length: 512 }),
  registrationUrl: varchar("registrationUrl", { length: 512 }),
  // Capacity
  attendeesExpected: varchar("attendeesExpected", { length: 64 }), // e.g. "2,000+"
  // Status
  status: mysqlEnum("status", ["upcoming", "ongoing", "past", "cancelled", "pending_review"])
    .default("upcoming").notNull(),
  source: mysqlEnum("source", ["scraped", "submitted", "admin"]).default("admin").notNull(),
  featured: boolean("featured").default(false).notNull(),
  // Metadata
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  submittedBy: int("submittedBy"), // userId if community-submitted
});

export type Event = typeof events.$inferSelect;
export type InsertEvent = typeof events.$inferInsert;

/**
 * event_rsvps — tracks RSVPs for in-person/hybrid events (not webinars)
 */
export const eventRsvps = mysqlTable("event_rsvps", {
  id: int("id").autoincrement().primaryKey(),
  eventId: int("eventId").notNull(),
  userId: int("userId"), // null for anonymous RSVPs
  name: varchar("name", { length: 256 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  attendeeCount: int("attendeeCount").default(1).notNull(),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type EventRsvp = typeof eventRsvps.$inferSelect;
export type InsertEventRsvp = typeof eventRsvps.$inferInsert;

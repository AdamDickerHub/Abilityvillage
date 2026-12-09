import { bigint, boolean, index, int, mysqlEnum, mysqlTable, text, timestamp, uniqueIndex, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "author", "editor", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export { brandAuthorizations, brandAuthorizationEvents } from "./brandAuthorizationSchema";

/**
 * A private discovery preference captured immediately after sign-in. It is never
 * exposed in public profiles or directory cards; browser-only geocoding converts
 * the postal code into an approximate origin for nearby-professional results.
 */
export const userLocationPreferences = mysqlTable("user_location_preferences", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("user_id").notNull(),
  countryCode: varchar("country_code", { length: 2 }).notNull(),
  postalCode: varchar("postal_code", { length: 20 }).notNull(),
  preferredRadiusKm: int("preferred_radius_km").default(80).notNull(),
  distanceUnit: varchar("distance_unit", { length: 16 }).default("miles").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  userUnique: uniqueIndex("user_location_preferences_user_unique").on(table.userId),
}));

export type UserLocationPreference = typeof userLocationPreferences.$inferSelect;

/**
 * Public membership requests remain private administrative records. This is not
 * an authentication table: an email confirmation is required before a request
 * is ready for review, and no request creates a user session or public profile.
 */
export const memberSignupRequests = mysqlTable("member_signup_requests", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  postalCode: varchar("postal_code", { length: 20 }).notNull(),
  streetAddress: varchar("street_address", { length: 512 }),
  confirmationTokenHash: varchar("confirmation_token_hash", { length: 64 }),
  confirmationExpiresAt: timestamp("confirmation_expires_at"),
  emailConfirmedAt: timestamp("email_confirmed_at"),
  status: mysqlEnum("status", ["awaiting_email_confirmation", "ready_for_review", "contacted", "closed"]).default("awaiting_email_confirmation").notNull(),
  adminNotes: text("admin_notes"),
  reviewedByUserId: int("reviewed_by_user_id"),
  reviewedAt: timestamp("reviewed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  emailUnique: uniqueIndex("member_signup_requests_email_unique").on(table.email),
  statusCreatedIdx: index("member_signup_requests_status_created_idx").on(table.status, table.createdAt),
}));

export type MemberSignupRequest = typeof memberSignupRequests.$inferSelect;

/**
 * Private caregiver starting-plan choices. These selections are visible only to
 * the signed-in account owner and are never shown in public profiles, search,
 * directories, or administrator review queues.
 */
export const caregiverStartingPlans = mysqlTable("caregiver_starting_plans", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("user_id").notNull(),
  situation: varchar("situation", { length: 64 }),
  concernsJson: text("concerns_json").notNull(),
  supportNeed: varchar("support_need", { length: 64 }),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  userUnique: uniqueIndex("caregiver_starting_plans_user_unique").on(table.userId),
}));

export type CaregiverStartingPlan = typeof caregiverStartingPlans.$inferSelect;

/**
 * Private, account-scoped medication change notes. This is an organizational
 * record, not a prescription manager or source of medication advice.
 */
export const caregiverMedicationChanges = mysqlTable("caregiver_medication_changes", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("user_id").notNull(),
  medicationName: varchar("medication_name", { length: 180 }).notNull(),
  changeType: varchar("change_type", { length: 32 }).notNull(),
  previousDetails: varchar("previous_details", { length: 240 }),
  newDetails: varchar("new_details", { length: 240 }),
  changeDate: timestamp("change_date").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  ownerCreatedIdx: index("caregiver_medication_changes_owner_created_idx").on(table.userId, table.createdAt),
}));

/**
 * Revocable, read-only caregiver-plan links. The original random token is never
 * persisted: only its SHA-256 hash is stored, so a database read cannot disclose
 * an active sharing URL.
 */
export const caregiverPlanShareLinks = mysqlTable("caregiver_plan_share_links", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("user_id").notNull(),
  planId: int("plan_id").notNull(),
  tokenHash: varchar("token_hash", { length: 64 }).notNull(),
  recipientLabel: varchar("recipient_label", { length: 120 }),
  expiresAt: timestamp("expires_at").notNull(),
  revokedAt: timestamp("revoked_at"),
  lastAccessedAt: timestamp("last_accessed_at"),
  accessCount: int("access_count").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, table => ({
  tokenUnique: uniqueIndex("caregiver_plan_share_links_token_unique").on(table.tokenHash),
  ownerIdx: index("caregiver_plan_share_links_owner_idx").on(table.userId, table.createdAt),
}));

export type CaregiverMedicationChange = typeof caregiverMedicationChanges.$inferSelect;
export type CaregiverPlanShareLink = typeof caregiverPlanShareLinks.$inferSelect;

/**
 * Private saved directory searches for signed-in visitors. These shortcuts store
 * filter and distance-preference context so a user can return to a useful search
 * without rebuilding country, state, service, radius, and sort choices.
 */
export const savedDirectorySearches = mysqlTable("saved_directory_searches", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("user_id").notNull(),
  label: varchar("label", { length: 160 }).notNull(),
  queryString: text("query_string").notNull(),
  filtersJson: text("filters_json").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  userIdx: index("saved_directory_searches_user_idx").on(table.userId),
}));

export type SavedDirectorySearch = typeof savedDirectorySearches.$inferSelect;

/**
 * Editor-managed page copy and media. Content keys are controlled by the
 * application so editors can update approved page blocks without editing code.
 */
export const siteContent = mysqlTable("site_content", {
  id: int("id").autoincrement().primaryKey(),
  contentKey: varchar("contentKey", { length: 128 }).notNull().unique(),
  page: varchar("page", { length: 64 }).notNull(),
  label: varchar("label", { length: 256 }).notNull(),
  contentType: mysqlEnum("contentType", ["text", "image"]).notNull(),
  value: text("value").notNull(),
  updatedByUserId: int("updatedByUserId"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SiteContent = typeof siteContent.$inferSelect;
export type InsertSiteContent = typeof siteContent.$inferInsert;

/**
 * Organization suggestions submitted by users via the 'Submit an Organization' form.
 * Admin reviews and may add approved entries to the static listings data.
 */
export const orgSuggestions = mysqlTable("org_suggestions", {
  id: int("id").autoincrement().primaryKey(),
  // Organization details
  orgName: varchar("orgName", { length: 256 }).notNull(),
  category: varchar("category", { length: 128 }).notNull(),
  region: varchar("region", { length: 64 }).notNull(),
  country: varchar("country", { length: 128 }).notNull(),
  city: varchar("city", { length: 128 }).notNull(),
  state: varchar("state", { length: 128 }),
  phone: varchar("phone", { length: 32 }),
  website: varchar("website", { length: 512 }),
  description: text("description").notNull(),
  conditions: text("conditions"),
  // Submitter contact
  submitterName: varchar("submitterName", { length: 256 }).notNull(),
  submitterEmail: varchar("submitterEmail", { length: 320 }).notNull(),
  submitterRelationship: varchar("submitterRelationship", { length: 128 }),
  additionalNotes: text("additionalNotes"),
  // Admin review
  status: mysqlEnum("status", ["pending", "approved", "rejected"]).default("pending").notNull(),
  adminNotes: text("adminNotes"),
  reviewedAt: timestamp("reviewedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type OrgSuggestion = typeof orgSuggestions.$inferSelect;
export type InsertOrgSuggestion = typeof orgSuggestions.$inferInsert;

/**
 * Contact form messages remain private until an administrator records a review
 * decision. This gives every public contact category, including Join the
 * Directory, a durable review location and an item-specific administrator URL.
 */
export const contactSubmissions = mysqlTable("contact_submissions", {
  id: int("id").autoincrement().primaryKey(),
  type: mysqlEnum("type", ["general", "join", "partner", "donate", "media"]).notNull(),
  name: varchar("name", { length: 256 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 50 }),
  organization: varchar("organization", { length: 256 }),
  message: text("message").notNull(),
  status: mysqlEnum("status", ["pending", "approved", "rejected"]).default("pending").notNull(),
  adminNotes: text("admin_notes"),
  reviewedByUserId: int("reviewed_by_user_id"),
  reviewedAt: timestamp("reviewed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type InsertContactSubmission = typeof contactSubmissions.$inferInsert;

/**
 * Volunteer applications are private applicant records. A submitted application
 * does not create a public profile or automatically match a volunteer role.
 * Administrators must record an approval or rejection before any follow-up.
 */
export const volunteerApplications = mysqlTable("volunteer_applications", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 256 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 50 }),
  country: varchar("country", { length: 128 }).notNull(),
  stateProvince: varchar("state_province", { length: 128 }),
  city: varchar("city", { length: 128 }),
  interests: text("interests").notNull(),
  availability: varchar("availability", { length: 256 }).notNull(),
  accessibilityNotes: text("accessibility_notes"),
  experience: text("experience"),
  message: text("message"),
  privacyConfirmed: boolean("privacy_confirmed").default(false).notNull(),
  status: mysqlEnum("status", ["pending", "approved", "rejected"]).default("pending").notNull(),
  adminNotes: text("admin_notes"),
  reviewedByUserId: int("reviewed_by_user_id"),
  reviewedAt: timestamp("reviewed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  statusCreatedIdx: index("volunteer_applications_status_created_idx").on(table.status, table.createdAt),
  emailIdx: index("volunteer_applications_email_idx").on(table.email),
}));

export type VolunteerApplication = typeof volunteerApplications.$inferSelect;
export type InsertVolunteerApplication = typeof volunteerApplications.$inferInsert;

/** One authoritative catalog of curated podcast shows. Multi-value tag fields are JSON arrays shared by every hub view. */
export const podcastShows = mysqlTable("podcast_shows", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 256 }).notNull().unique(),
  title: varchar("title", { length: 512 }).notNull(),
  hostNames: varchar("host_names", { length: 512 }),
  officialDescription: text("official_description"),
  editorialSummary: text("editorial_summary"),
  whyRecommended: text("why_recommended"),
  officialUrl: varchar("official_url", { length: 1024 }).notNull(),
  rssUrl: varchar("rss_url", { length: 1024 }),
  appleUrl: varchar("apple_url", { length: 1024 }),
  spotifyUrl: varchar("spotify_url", { length: 1024 }),
  youtubeUrl: varchar("youtube_url", { length: 1024 }),
  artworkUrl: varchar("artwork_url", { length: 1024 }),
  artworkSourceUrl: varchar("artwork_source_url", { length: 1024 }),
  sourceUrl: varchar("source_url", { length: 1024 }).notNull(),
  countryTags: text("country_tags").notNull(),
  hubTags: text("hub_tags").notNull(),
  audienceTags: text("audience_tags").notNull(),
  topicTags: text("topic_tags").notNull(),
  conditionTags: text("condition_tags").notNull(),
  resourceTags: text("resource_tags").notNull(),
  status: mysqlEnum("status", ["draft", "published", "archived"]).default("draft").notNull(),
  featured: boolean("featured").default(false).notNull(),
  editorPick: boolean("editor_pick").default(false).notNull(),
  recommended: boolean("recommended").default(false).notNull(),
  autoImportFutureEpisodes: boolean("auto_import_future_episodes").default(false).notNull(),
  manualEpisodeReview: boolean("manual_episode_review").default(true).notNull(),
  createdByUserId: int("created_by_user_id"),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  statusFeatureIdx: index("podcast_shows_status_feature_idx").on(table.status, table.featured),
}));

/** Episodes belong to one show but may carry their own independent multi-hub tags. */
export const podcastEpisodes = mysqlTable("podcast_episodes", {
  id: int("id").autoincrement().primaryKey(),
  showId: int("show_id").notNull(),
  slug: varchar("slug", { length: 256 }).notNull(),
  title: varchar("title", { length: 512 }).notNull(),
  guestNames: varchar("guest_names", { length: 512 }),
  publisherSummary: text("publisher_summary"),
  editorialSummary: text("editorial_summary"),
  whyRecommended: text("why_recommended"),
  audioUrl: varchar("audio_url", { length: 1024 }),
  episodeUrl: varchar("episode_url", { length: 1024 }).notNull(),
  transcriptUrl: varchar("transcript_url", { length: 1024 }),
  artworkUrl: varchar("artwork_url", { length: 1024 }),
  sourceUrl: varchar("source_url", { length: 1024 }).notNull(),
  durationSeconds: int("duration_seconds"),
  publishedAt: timestamp("published_at"),
  countryTags: text("country_tags").notNull(),
  hubTags: text("hub_tags").notNull(),
  audienceTags: text("audience_tags").notNull(),
  topicTags: text("topic_tags").notNull(),
  conditionTags: text("condition_tags").notNull(),
  status: mysqlEnum("status", ["draft", "published", "archived"]).default("draft").notNull(),
  featured: boolean("featured").default(false).notNull(),
  editorPick: boolean("editor_pick").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  showSlugUnique: uniqueIndex("podcast_episodes_show_slug_unique").on(table.showId, table.slug),
  showStatusIdx: index("podcast_episodes_show_status_idx").on(table.showId, table.status),
}));

/** Public recommendations stay private until administrator review; no submission is published automatically. */
export const podcastSubmissions = mysqlTable("podcast_submissions", {
  id: int("id").autoincrement().primaryKey(),
  podcastName: varchar("podcast_name", { length: 512 }).notNull(),
  podcastWebsite: varchar("podcast_website", { length: 1024 }),
  rssFeedUrl: varchar("rss_feed_url", { length: 1024 }),
  appleUrl: varchar("apple_url", { length: 1024 }),
  spotifyUrl: varchar("spotify_url", { length: 1024 }),
  youtubeUrl: varchar("youtube_url", { length: 1024 }),
  hostName: varchar("host_name", { length: 512 }),
  email: varchar("email", { length: 320 }).notNull(),
  organization: varchar("organization", { length: 512 }),
  country: varchar("country", { length: 128 }).notNull(),
  description: text("description").notNull(),
  primaryAudience: text("primary_audience").notNull(),
  suggestedHub: varchar("suggested_hub", { length: 128 }),
  topics: text("topics"),
  conditions: text("conditions"),
  communityValue: text("community_value").notNull(),
  representationConfirmed: boolean("representation_confirmed").default(false).notNull(),
  status: mysqlEnum("status", ["pending", "approved", "rejected"]).default("pending").notNull(),
  rejectionNote: text("rejection_note"),
  adminNotes: text("admin_notes"),
  reviewedByUserId: int("reviewed_by_user_id"),
  reviewedAt: timestamp("reviewed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({ statusCreatedIdx: index("podcast_submissions_status_created_idx").on(table.status, table.createdAt) }));

/** Privacy-minimized aggregate interaction records for editorial insight; no audio is stored. */
export const podcastEngagementEvents = mysqlTable("podcast_engagement_events", {
  id: int("id").autoincrement().primaryKey(),
  showId: int("show_id"),
  episodeId: int("episode_id"),
  eventType: mysqlEnum("event_type", ["view", "listen", "save", "share", "search"]).notNull(),
  hubSource: varchar("hub_source", { length: 128 }),
  countryCode: varchar("country_code", { length: 8 }),
  searchTerm: varchar("search_term", { length: 256 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, table => ({ eventCreatedIdx: index("podcast_engagement_event_created_idx").on(table.eventType, table.createdAt) }));

export type PodcastShow = typeof podcastShows.$inferSelect;
export type PodcastEpisode = typeof podcastEpisodes.$inferSelect;

/**
 * Candidates discovered from official Canadian service-navigation sources.
 * They are never public listings: an administrator must independently review
 * and choose whether to create a separate approved directory entry.
 */
export const canadianDiscoveryCandidates = mysqlTable("canadian_discovery_candidates", {
  id: int("id").autoincrement().primaryKey(),
  provinceCode: varchar("province_code", { length: 2 }).notNull(),
  candidateName: varchar("candidate_name", { length: 256 }).notNull(),
  candidateUrl: varchar("candidate_url", { length: 512 }).notNull(),
  sourceTitle: varchar("source_title", { length: 256 }).notNull(),
  sourceUrl: varchar("source_url", { length: 512 }).notNull(),
  summary: text("summary"),
  discoveryMethod: varchar("discovery_method", { length: 64 }).default("official_source_search").notNull(),
  status: mysqlEnum("status", ["pending_review", "reviewed", "dismissed"]).default("pending_review").notNull(),
  adminNotes: text("admin_notes"),
  reviewedByUserId: int("reviewed_by_user_id"),
  reviewedAt: timestamp("reviewed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export type CanadianDiscoveryCandidate = typeof canadianDiscoveryCandidates.$inferSelect;

/**
 * Private, editable drafts created from reviewed Canadian candidates or U.S.
 * organization/professional submissions. Drafts are never queried by the public
 * directory; only a separate final administrator publication action may create
 * a directory listing.
 */
export const directoryListingDrafts = mysqlTable("directory_listing_drafts", {
  id: int("id").autoincrement().primaryKey(),
  sourceKind: mysqlEnum("source_kind", ["canadian_candidate", "global_candidate", "org_suggestion", "practice_submission", "manual"]).notNull(),
  sourceId: int("source_id"),
  status: mysqlEnum("status", ["draft", "ready_for_final_approval", "published", "discarded"]).default("draft").notNull(),
  name: varchar("name", { length: 512 }).notNull(),
  type: varchar("type", { length: 128 }).notNull().default("Organization"),
  category: varchar("category", { length: 256 }),
  region: varchar("region", { length: 64 }).notNull().default("usa"),
  country: varchar("country", { length: 128 }).notNull().default("United States"),
  stateCode: varchar("state_code", { length: 8 }),
  city: varchar("city", { length: 256 }),
  address: varchar("address", { length: 512 }),
  zipCode: varchar("zip_code", { length: 16 }),
  phone: varchar("phone", { length: 64 }),
  email: varchar("email", { length: 320 }),
  website: varchar("website", { length: 1024 }),
  description: text("description"),
  services: text("services"),
  conditions: text("conditions"),
  sourceUrl: varchar("source_url", { length: 1024 }),
  sourceLabel: varchar("source_label", { length: 256 }),
  createdByUserId: int("created_by_user_id").notNull(),
  finalApprovedByUserId: int("final_approved_by_user_id"),
  finalApprovedAt: timestamp("final_approved_at"),
  publishedListingId: int("published_listing_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export const directoryListingDraftEvents = mysqlTable("directory_listing_draft_events", {
  id: int("id").autoincrement().primaryKey(),
  draftId: int("draft_id").notNull(),
  action: mysqlEnum("action", ["created_from_candidate", "edited", "ready_for_final_approval", "published", "discarded"]).notNull(),
  actorUserId: int("actor_user_id").notNull(),
  details: text("details"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/**
 * Private New York dentistry intake records. These are intentionally separate
 * from public directory_listings: a Firebase or manual intake is not a public
 * listing, referral, endorsement, or provider verification.
 *
 * The unique key implements the requested rule that a provider or practice is
 * represented once per facility ZIP. A provider at a distinct ZIP may have a
 * distinct private candidate record.
 */
export const dentistryReviewCandidates = mysqlTable("dentistry_review_candidates", {
  id: int("id").autoincrement().primaryKey(),
  intakeSource: mysqlEnum("intake_source", ["firebase", "manual"]).notNull(),
  firebaseDocumentPath: varchar("firebase_document_path", { length: 512 }),
  recordType: mysqlEnum("record_type", ["provider_facility", "practice_facility"]).notNull(),
  subjectName: varchar("subject_name", { length: 512 }).notNull(),
  normalizedSubjectName: varchar("normalized_subject_name", { length: 512 }).notNull(),
  providerName: varchar("provider_name", { length: 512 }),
  practiceName: varchar("practice_name", { length: 512 }),
  profession: varchar("profession", { length: 128 }).default("Dentist").notNull(),
  facilityName: varchar("facility_name", { length: 512 }),
  facilityAddress: varchar("facility_address", { length: 512 }),
  facilityCity: varchar("facility_city", { length: 256 }),
  facilityState: varchar("facility_state", { length: 64 }).default("NY").notNull(),
  facilityZip: varchar("facility_zip", { length: 16 }).notNull(),
  phone: varchar("phone", { length: 64 }),
  website: varchar("website", { length: 1024 }),
  conditions: text("conditions"),
  insurance: text("insurance"),
  specialNeedsStatus: mysqlEnum("special_needs_status", ["reported_yes", "reported_no", "not_mentioned", "not_verified", "requires_confirmation"]).default("not_verified").notNull(),
  insuranceStatus: mysqlEnum("insurance_status", ["reported_yes", "reported_no", "not_mentioned", "not_verified", "requires_confirmation"]).default("not_verified").notNull(),
  newPatientStatus: mysqlEnum("new_patient_status", ["reported_yes", "reported_no", "not_mentioned", "not_verified", "requires_confirmation"]).default("not_verified").notNull(),
  waitlistStatus: mysqlEnum("waitlist_status", ["reported_yes", "reported_no", "not_mentioned", "not_verified", "requires_confirmation"]).default("not_verified").notNull(),
  hygienistCount: int("hygienist_count"),
  hygienistStatus: mysqlEnum("hygienist_status", ["reported_yes", "reported_no", "not_mentioned", "not_verified", "requires_confirmation"]).default("not_verified").notNull(),
  accessibilityStatus: mysqlEnum("accessibility_status", ["reported_yes", "reported_no", "not_mentioned", "not_verified", "requires_confirmation"]).default("not_verified").notNull(),
  sedationStatus: mysqlEnum("sedation_status", ["reported_yes", "reported_no", "not_mentioned", "not_verified", "requires_confirmation"]).default("not_verified").notNull(),
  hospitalPrivilegesStatus: mysqlEnum("hospital_privileges_status", ["reported_yes", "reported_no", "not_mentioned", "not_verified", "requires_confirmation"]).default("not_verified").notNull(),
  recordStatus: mysqlEnum("record_status", ["intake_only", "needs_follow_up", "substantiated_for_draft", "not_substantiated", "do_not_publish", "ready_for_final_approval", "published", "unpublished"]).default("intake_only").notNull(),
  publishedListingId: int("published_listing_id"),
  reviewNotes: text("review_notes"),
  reviewedByUserId: int("reviewed_by_user_id"),
  reviewedAt: timestamp("reviewed_at"),
  finalApprovedByUserId: int("final_approved_by_user_id"),
  finalApprovedAt: timestamp("final_approved_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  subjectZipUnique: uniqueIndex("dentistry_review_subject_zip_unique").on(table.recordType, table.normalizedSubjectName, table.facilityZip),
  firebaseDocumentUnique: uniqueIndex("dentistry_review_firebase_document_unique").on(table.firebaseDocumentPath),
  statusCreatedIdx: index("dentistry_review_status_created_idx").on(table.recordStatus, table.createdAt),
  stateZipIdx: index("dentistry_review_state_zip_idx").on(table.facilityState, table.facilityZip),
  publishedListingUnique: uniqueIndex("dentistry_review_published_listing_unique").on(table.publishedListingId),
}));

/** Claim-specific, dated evidence for a private New York dentistry candidate. */
export const dentistryReviewEvidence = mysqlTable("dentistry_review_evidence", {
  id: int("id").autoincrement().primaryKey(),
  candidateId: int("candidate_id").notNull(),
  fieldKey: varchar("field_key", { length: 128 }).notNull(),
  claimValue: text("claim_value"),
  claimScope: varchar("claim_scope", { length: 1024 }),
  sourceRole: varchar("source_role", { length: 128 }).notNull(),
  sourceOrganization: varchar("source_organization", { length: 512 }),
  sourceTitle: varchar("source_title", { length: 512 }),
  sourceUrl: varchar("source_url", { length: 1024 }).notNull(),
  sourceCaptureUrl: varchar("source_capture_url", { length: 1024 }),
  sourceLastUpdatedDate: varchar("source_last_updated_date", { length: 64 }),
  selectionContext: text("selection_context"),
  verbatimSourceText: text("verbatim_source_text"),
  publicLabel: varchar("public_label", { length: 1024 }),
  evidenceStatus: mysqlEnum("evidence_status", ["intake_only", "needs_follow_up", "substantiated_for_draft", "not_substantiated", "do_not_publish"]).default("intake_only").notNull(),
  sourceCheckedAt: timestamp("source_checked_at").notNull(),
  nextReviewDue: timestamp("next_review_due"),
  reviewerNotes: text("reviewer_notes"),
  reviewedByUserId: int("reviewed_by_user_id"),
  reviewedAt: timestamp("reviewed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  candidateFieldIdx: index("dentistry_review_evidence_candidate_field_idx").on(table.candidateId, table.fieldKey),
  statusIdx: index("dentistry_review_evidence_status_idx").on(table.evidenceStatus),
  checkedAtIdx: index("dentistry_review_evidence_checked_at_idx").on(table.sourceCheckedAt),
}));

/** Append-only review and publication history for the private dentistry workflow. */
export const dentistryReviewEvents = mysqlTable("dentistry_review_events", {
  id: int("id").autoincrement().primaryKey(),
  candidateId: int("candidate_id").notNull(),
  evidenceId: int("evidence_id"),
  action: mysqlEnum("action", ["intake_created", "evidence_captured", "candidate_reviewed", "evidence_reviewed", "ready_for_final_approval", "published", "unpublished"]).notNull(),
  actorUserId: int("actor_user_id").notNull(),
  details: text("details"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, table => ({
  candidateCreatedIdx: index("dentistry_review_events_candidate_created_idx").on(table.candidateId, table.createdAt),
}));

export type DentistryReviewCandidate = typeof dentistryReviewCandidates.$inferSelect;
export type DentistryReviewEvidence = typeof dentistryReviewEvidence.$inferSelect;
export type DentistryReviewEvent = typeof dentistryReviewEvents.$inferSelect;

/** A project-owned monitor for source checks; it never changes public copy automatically. */
export const fosterCareSourceReviewMonitors = mysqlTable("foster_care_source_review_monitors", {
  id: int("id").autoincrement().primaryKey(),
  sourceUrl: varchar("source_url", { length: 1024 }).notNull(),
  sourceName: varchar("source_name", { length: 256 }).notNull(),
  expectedStatistic: varchar("expected_statistic", { length: 512 }).notNull(),
  scheduleCronTaskUid: varchar("schedule_cron_task_uid", { length: 65 }),
  lastCheckedAt: timestamp("last_checked_at"),
  lastStatus: mysqlEnum("last_status", ["not_checked", "confirmed", "needs_review", "source_unavailable"]).default("not_checked").notNull(),
  lastSummary: text("last_summary"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  scheduleTaskUnique: uniqueIndex("foster_care_source_review_task_unique").on(table.scheduleCronTaskUid),
}));

/** One run per monitor per calendar quarter makes heartbeat retries safe and auditable. */
export const fosterCareSourceReviewRuns = mysqlTable("foster_care_source_review_runs", {
  id: int("id").autoincrement().primaryKey(),
  monitorId: int("monitor_id").notNull(),
  checkPeriod: varchar("check_period", { length: 16 }).notNull(),
  status: mysqlEnum("status", ["confirmed", "needs_review", "source_unavailable"]).notNull(),
  summary: text("summary").notNull(),
  checkedAt: timestamp("checked_at").defaultNow().notNull(),
}, table => ({
  monitorPeriodUnique: uniqueIndex("foster_care_source_review_period_unique").on(table.monitorId, table.checkPeriod),
}));

export type DirectoryListingDraft = typeof directoryListingDrafts.$inferSelect;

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
 * Detailed, private intake records for organizations seeking inclusion in the
 * Veterans Resource Directory. A submitted record is never a public directory
 * listing: an administrator must review it first. The JSON text fields retain
 * the multi-select details needed for future Veterans-specific discovery
 * filters without exposing submitter contact information publicly.
 */
export const veteransDirectorySubmissions = mysqlTable("veterans_directory_submissions", {
  id: int("id").autoincrement().primaryKey(),
  organizationName: varchar("organization_name", { length: 256 }).notNull(),
  website: varchar("website", { length: 1024 }),
  contactName: varchar("contact_name", { length: 256 }).notNull(),
  contactEmail: varchar("contact_email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 64 }),
  socialLinks: text("social_links").notNull(),
  organizationType: varchar("organization_type", { length: 128 }).notNull(),
  militaryConnections: text("military_connections").notNull(),
  militaryConnectionDetails: varchar("military_connection_details", { length: 500 }),
  publicMilitaryConnection: boolean("public_military_connection").default(false).notNull(),
  militaryBranches: text("military_branches").notNull(),
  serviceEras: text("service_eras").notNull(),
  benefitCategories: text("benefit_categories").notNull(),
  audiences: text("audiences").notNull(),
  services: text("services").notNull(),
  serviceAreas: text("service_areas").notNull(),
  deliveryModes: text("delivery_modes").notNull(),
  areasServed: text("areas_served"),
  costOptions: text("cost_options").notNull(),
  eligibilityOptions: text("eligibility_options").notNull(),
  eligibilityDetails: text("eligibility_details"),
  referralMethods: text("referral_methods").notNull(),
  applicationUrl: varchar("application_url", { length: 1024 }),
  supportGroupModes: text("support_group_modes").notNull(),
  supportGroupAudience: varchar("support_group_audience", { length: 500 }),
  supportGroupFrequency: varchar("support_group_frequency", { length: 256 }),
  supportGroupRegistration: varchar("support_group_registration", { length: 256 }),
  supportGroupCost: varchar("support_group_cost", { length: 256 }),
  supportGroupUrl: varchar("support_group_url", { length: 1024 }),
  emergencySupports: text("emergency_supports").notNull(),
  accessibilityFeatures: text("accessibility_features").notNull(),
  accessibilityDetails: text("accessibility_details"),
  description: text("description").notNull(),
  problemSolved: text("problem_solved").notNull(),
  bestReferral: text("best_referral").notNull(),
  reachOutStage: text("reach_out_stage").notNull(),
  accuracyConfirmed: boolean("accuracy_confirmed").notNull(),
  listingPermission: boolean("listing_permission").notNull(),
  noEndorsementAcknowledged: boolean("no_endorsement_acknowledged").notNull(),
  updateAgreement: boolean("update_agreement").notNull(),
  status: mysqlEnum("status", ["pending_review", "under_review", "approved", "rejected"]).default("pending_review").notNull(),
  adminNotes: text("admin_notes"),
  reviewedByUserId: int("reviewed_by_user_id"),
  reviewedAt: timestamp("reviewed_at"),
  badgeIssuedAt: timestamp("badge_issued_at"),
  publishedListingId: int("published_listing_id"),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  statusCreatedIdx: index("veterans_directory_submissions_status_created_idx").on(table.status, table.createdAt),
  contactEmailIdx: index("veterans_directory_submissions_contact_email_idx").on(table.contactEmail),
  publishedListingUnique: uniqueIndex("veterans_directory_submissions_published_listing_unique").on(table.publishedListingId),
}));

export type VeteransDirectorySubmission = typeof veteransDirectorySubmissions.$inferSelect;
export type InsertVeteransDirectorySubmission = typeof veteransDirectorySubmissions.$inferInsert;

/**
 * Private petition records for the Dental Access for Every Ability campaign.
 * Only an aggregate total is public; names, email addresses, and locations are
 * never rendered on the campaign page.
 */
export const dentalPetitionSignatures = mysqlTable("dental_petition_signatures", {
  id: int("id").autoincrement().primaryKey(),
  fullName: varchar("full_name", { length: 256 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  emailHash: varchar("email_hash", { length: 64 }).notNull(),
  supporterType: mysqlEnum("supporter_type", [
    "individual", "family_or_caregiver", "dental_professional", "educator", "healthcare_professional", "advocate", "community_member", "other",
  ]).notNull(),
  country: varchar("country", { length: 128 }),
  stateProvince: varchar("state_province", { length: 128 }),
  consentedAt: timestamp("consented_at").defaultNow().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, table => ({
  emailHashUnique: uniqueIndex("dental_petition_signatures_email_hash_unique").on(table.emailHash),
  createdIdx: index("dental_petition_signatures_created_idx").on(table.createdAt),
}));

/**
 * Stories are private submissions. A visibility preference expresses the
 * submitter's permission, but no story is publicly displayed without a
 * separate editor decision.
 */
export const dentalAccessStories = mysqlTable("dental_access_stories", {
  id: int("id").autoincrement().primaryKey(),
  firstName: varchar("first_name", { length: 128 }),
  email: varchar("email", { length: 320 }).notNull(),
  supporterType: mysqlEnum("supporter_type", [
    "individual", "parent_or_caregiver", "guardian", "foster_family", "dental_professional", "dental_hygienist", "healthcare_worker", "advocate", "other",
  ]).notNull(),
  country: varchar("country", { length: 128 }),
  stateProvince: varchar("state_province", { length: 128 }),
  story: text("story").notNull(),
  visibilityPreference: mysqlEnum("visibility_preference", ["private", "anonymous", "first_name_only", "public"]).notNull(),
  contactPermission: boolean("contact_permission").default(false).notNull(),
  status: mysqlEnum("status", ["pending_review", "reviewing", "approved", "not_approved"]).default("pending_review").notNull(),
  editorNotes: text("editor_notes"),
  reviewedByUserId: int("reviewed_by_user_id"),
  reviewedAt: timestamp("reviewed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  statusCreatedIdx: index("dental_access_stories_status_created_idx").on(table.status, table.createdAt),
}));

/**
 * Private feedback from dental professionals about the conditions that help or
 * limit inclusive care. It is a survey response, not a public provider listing.
 */
export const dentalAccessProfessionalFeedback = mysqlTable("dental_access_professional_feedback", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 256 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  organization: varchar("organization", { length: 256 }),
  professionalRole: mysqlEnum("professional_role", ["dentist", "dental_hygienist", "clinic", "hospital_program", "university_clinic", "community_health_center", "other"]).notNull(),
  country: varchar("country", { length: 128 }),
  stateProvince: varchar("state_province", { length: 128 }),
  barriers: text("barriers").notNull(),
  supportNeeded: text("support_needed"),
  listingInterest: boolean("listing_interest").default(false).notNull(),
  status: mysqlEnum("status", ["pending_review", "reviewing", "reviewed"]).default("pending_review").notNull(),
  editorNotes: text("editor_notes"),
  reviewedByUserId: int("reviewed_by_user_id"),
  reviewedAt: timestamp("reviewed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  statusCreatedIdx: index("dental_access_professional_feedback_status_created_idx").on(table.status, table.createdAt),
}));

/**
 * Anonymous interaction signals for the Dental Access campaign. These rows do
 * not contain account IDs, names, email addresses, IP addresses, message text,
 * or third-party sharing outcomes. Public reporting is aggregate only.
 */
export const dentalPetitionShareActivity = mysqlTable("dental_petition_share_activity", {
  id: int("id").autoincrement().primaryKey(),
  actionType: mysqlEnum("action_type", [
    "email", "facebook", "x", "linkedin", "copy_link", "caption_copy", "flyer_download",
  ]).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, table => ({
  actionCreatedIdx: index("dental_petition_share_activity_action_created_idx").on(table.actionType, table.createdAt),
}));

export type DentalPetitionSignature = typeof dentalPetitionSignatures.$inferSelect;
export type DentalAccessStory = typeof dentalAccessStories.$inferSelect;
export type DentalAccessProfessionalFeedback = typeof dentalAccessProfessionalFeedback.$inferSelect;
export type DentalPetitionShareActivity = typeof dentalPetitionShareActivity.$inferSelect;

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
  status: mysqlEnum("status", ["upcoming", "ongoing", "past", "cancelled", "pending_review", "rejected"])
    .default("pending_review").notNull(),
  source: mysqlEnum("source", ["scraped", "submitted", "admin"]).default("admin").notNull(),
  featured: boolean("featured").default(false).notNull(),
  // Metadata
  submitterEmail: varchar("submitterEmail", { length: 320 }),
  adminNotes: text("adminNotes"),
  reviewedByUserId: int("reviewedByUserId"),
  reviewedAt: timestamp("reviewedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  submittedBy: int("submittedBy"), // userId if community-submitted
});

export type Event = typeof events.$inferSelect;
export type InsertEvent = typeof events.$inferInsert;

/**
 * Private editorial ideas and proposed materials. A proposal remains private
 * until an administrator individually approves it for a separate publication
 * workflow; approval never creates a public page automatically.
 */
export const resourceProposals = mysqlTable("resource_proposals", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 256 }).notNull(),
  summary: text("summary").notNull(),
  rationale: text("rationale"),
  safeguards: text("safeguards"),
  officialSources: text("official_sources"),
  sourceKind: mysqlEnum("source_kind", ["internal", "submitted"]).default("internal").notNull(),
  submitterName: varchar("submitter_name", { length: 256 }),
  submitterEmail: varchar("submitter_email", { length: 320 }),
  status: mysqlEnum("status", ["pending", "approved", "denied"]).default("pending").notNull(),
  adminDecisionNote: text("admin_decision_note"),
  decidedByUserId: int("decided_by_user_id"),
  decidedAt: timestamp("decided_at"),
  decisionEmailStatus: mysqlEnum("decision_email_status", ["not_applicable", "pending", "sent", "failed"]).default("not_applicable").notNull(),
  decisionEmailSentAt: timestamp("decision_email_sent_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export type ResourceProposal = typeof resourceProposals.$inferSelect;
export type InsertResourceProposal = typeof resourceProposals.$inferInsert;

/**
 * Private visitor and staff concerns about a named resource or its presentation.
 * Records are never exposed through a public query; authorized editors use the
 * review queue to document a decision and any follow-up.
 */
export const resourceConcerns = mysqlTable("resource_concerns", {
  id: int("id").autoincrement().primaryKey(),
  resourceName: varchar("resource_name", { length: 256 }).notNull(),
  resourceReference: varchar("resource_reference", { length: 1024 }),
  concernType: mysqlEnum("concern_type", ["accuracy", "accessibility", "representation", "safety_respect", "sponsorship_disclosure", "other"]).notNull(),
  message: text("message").notNull(),
  submitterName: varchar("submitter_name", { length: 256 }),
  submitterEmail: varchar("submitter_email", { length: 320 }),
  status: mysqlEnum("status", ["new", "reviewing", "resolved", "not_actionable"]).default("new").notNull(),
  editorNotes: text("editor_notes"),
  reviewedByUserId: int("reviewed_by_user_id"),
  reviewedAt: timestamp("reviewed_at"),
  resolvedAt: timestamp("resolved_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export type ResourceConcern = typeof resourceConcerns.$inferSelect;
export type InsertResourceConcern = typeof resourceConcerns.$inferInsert;

/**
 * Internal Magazine editorial records. This table intentionally has no public
 * query or write path: trained adult editors record and moderate prospective
 * founding-issue material before any consideration for publication.
 */
export const magazineEditorialIntake = mysqlTable("magazine_editorial_intake", {
  id: int("id").autoincrement().primaryKey(),
  issueKey: varchar("issue_key", { length: 128 }).notNull(),
  section: mysqlEnum("section", ["santas_corner", "across_the_miles", "veteran_voices", "heroes_among_us", "we_remember", "prevention_resource"]).notNull(),
  submissionKind: mysqlEnum("submission_kind", ["internal_pitch", "guardian_submission", "veteran_submission", "military_family_submission", "nomination", "remembrance", "holiday_greeting"]).notNull(),
  contributorName: varchar("contributor_name", { length: 256 }).notNull(),
  contributorEmail: varchar("contributor_email", { length: 320 }).notNull(),
  contributorRelationship: varchar("contributor_relationship", { length: 256 }),
  proposedDisplayName: varchar("proposed_display_name", { length: 128 }),
  contentSummary: text("content_summary").notNull(),
  sourceMaterialReference: varchar("source_material_reference", { length: 1024 }),
  mediaReference: varchar("media_reference", { length: 1024 }),
  containsChildMaterial: boolean("contains_child_material").default(false).notNull(),
  containsActiveDutyInformation: boolean("contains_active_duty_information").default(false).notNull(),
  containsRemembranceMaterial: boolean("contains_remembrance_material").default(false).notNull(),
  requiresConsentReview: boolean("requires_consent_review").default(false).notNull(),
  requiresOpsecReview: boolean("requires_opsec_review").default(false).notNull(),
  requiresSafetyReview: boolean("requires_safety_review").default(false).notNull(),
  consentReviewCompletedAt: timestamp("consent_review_completed_at"),
  opsecReviewCompletedAt: timestamp("opsec_review_completed_at"),
  safetyReviewCompletedAt: timestamp("safety_review_completed_at"),
  status: mysqlEnum("status", ["received", "consent_review", "opsec_review", "safety_review", "editorial_review", "fact_quote_check", "final_approval", "scheduled", "published", "declined_removed"]).default("received").notNull(),
  privateEditorNotes: text("private_editor_notes"),
  createdByUserId: int("created_by_user_id").notNull(),
  reviewedByUserId: int("reviewed_by_user_id"),
  reviewedAt: timestamp("reviewed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  issueStatusCreatedIdx: index("magazine_editorial_intake_issue_status_created_idx").on(table.issueKey, table.status, table.createdAt),
  createdByIdx: index("magazine_editorial_intake_created_by_idx").on(table.createdByUserId),
}));

/**
 * Consent records are deliberately separate from the editorial content. A
 * record establishes what permission was affirmed, when, and by which editor;
 * it does not constitute public publication or a release outside this workflow.
 */
export const magazineEditorialConsents = mysqlTable("magazine_editorial_consents", {
  id: int("id").autoincrement().primaryKey(),
  intakeId: int("intake_id").notNull(),
  consentType: mysqlEnum("consent_type", ["guardian_editorial_review", "guardian_publication", "contributor_publication", "featured_subject_publication", "media_release", "withdrawal_request"]).notNull(),
  affirmed: boolean("affirmed").default(true).notNull(),
  privateSourceNote: text("private_source_note").notNull(),
  recordedByUserId: int("recorded_by_user_id").notNull(),
  recordedAt: timestamp("recorded_at").defaultNow().notNull(),
  withdrawnAt: timestamp("withdrawn_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  intakeConsentUnique: uniqueIndex("magazine_editorial_consents_intake_type_unique").on(table.intakeId, table.consentType),
  intakeIdx: index("magazine_editorial_consents_intake_idx").on(table.intakeId),
}));

export type MagazineEditorialIntake = typeof magazineEditorialIntake.$inferSelect;
export type InsertMagazineEditorialIntake = typeof magazineEditorialIntake.$inferInsert;
export type MagazineEditorialConsent = typeof magazineEditorialConsents.$inferSelect;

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

// ─────────────────────────────────────────────────────────────────────────────
// Moderated stories and inclusive employment opportunities
// ─────────────────────────────────────────────────────────────────────────────

/** First-person stories remain private until an administrator explicitly approves publication. */
export const familyStories = mysqlTable("family_stories", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 256 }).notNull(),
  content: text("content").notNull(),
  authorRole: mysqlEnum("authorRole", ["parent", "self_advocate", "caregiver", "sibling", "professional", "other"]).notNull(),
  displayName: varchar("displayName", { length: 128 }).notNull(),
  identityPreference: mysqlEnum("identityPreference", ["first_name", "pseudonym", "anonymous"]).notNull(),
  contactEmail: varchar("contactEmail", { length: 320 }).notNull(),
  condition: varchar("condition", { length: 128 }),
  lifeStage: varchar("lifeStage", { length: 128 }),
  region: varchar("region", { length: 128 }),
  photoPermission: boolean("photoPermission").default(false).notNull(),
  publicationConsent: boolean("publicationConsent").notNull(),
  status: mysqlEnum("status", ["pending_review", "needs_follow_up", "approved", "rejected", "removed"]).default("pending_review").notNull(),
  adminNotes: text("adminNotes"),
  followUpAt: timestamp("followUpAt"),
  reviewedByUserId: int("reviewedByUserId"),
  reviewedAt: timestamp("reviewedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const storyRemovalRequests = mysqlTable("story_removal_requests", {
  id: int("id").autoincrement().primaryKey(),
  storyId: int("storyId").notNull(),
  requesterEmail: varchar("requesterEmail", { length: 320 }).notNull(),
  reason: text("reason").notNull(),
  status: mysqlEnum("status", ["pending_review", "needs_follow_up", "completed", "rejected"]).default("pending_review").notNull(),
  followUpAt: timestamp("followUpAt"),
  reviewedByUserId: int("reviewedByUserId"),
  reviewedAt: timestamp("reviewedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

/** Job and employment-support opportunities are not public until explicitly approved, and expire on their stated date. */
export const employmentOpportunities = mysqlTable("employment_opportunities", {
  id: int("id").autoincrement().primaryKey(),
  organizationName: varchar("organizationName", { length: 256 }).notNull(),
  title: varchar("title", { length: 256 }).notNull(),
  description: text("description").notNull(),
  industry: varchar("industry", { length: 128 }),
  workArrangement: mysqlEnum("workArrangement", ["on_site", "hybrid", "remote", "flexible"]).notNull(),
  country: varchar("country", { length: 128 }).notNull(),
  stateOrProvince: varchar("stateOrProvince", { length: 128 }),
  city: varchar("city", { length: 128 }),
  applyUrl: varchar("applyUrl", { length: 1024 }).notNull(),
  submitterName: varchar("submitterName", { length: 128 }).notNull(),
  submitterEmail: varchar("submitterEmail", { length: 320 }).notNull(),
  expiresAt: varchar("expiresAt", { length: 32 }).notNull(),
  status: mysqlEnum("status", ["pending_review", "needs_follow_up", "approved", "rejected", "expired"]).default("pending_review").notNull(),
  adminNotes: text("adminNotes"),
  followUpAt: timestamp("followUpAt"),
  reviewedByUserId: int("reviewedByUserId"),
  reviewedAt: timestamp("reviewedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type FamilyStory = typeof familyStories.$inferSelect;
export type EmploymentOpportunity = typeof employmentOpportunities.$inferSelect;

// ─────────────────────────────────────────────────────────────────────────────
// SPEECH PROGRESS TRACKER
// Privacy-first, dignity-first caregiver tool for tracking speech development.
// All records are private — never publicly indexed or accessible.
// ─────────────────────────────────────────────────────────────────────────────

/**
 * speech_persons — the supported individual being tracked.
 * One user (primary caregiver) may have multiple persons.
 */
export const speechPersons = mysqlTable("speech_persons", {
  id: int("id").autoincrement().primaryKey(),
  // Primary caregiver who created this profile
  userId: int("userId").notNull(),
  name: varchar("name", { length: 256 }).notNull(),
  pronouns: varchar("pronouns", { length: 64 }),
  dateOfBirth: varchar("dateOfBirth", { length: 32 }), // stored as YYYY-MM-DD string
  primaryCondition: varchar("primaryCondition", { length: 128 }),
  // JSON array of communication methods: ["speech", "aac_device", "sign_language", "picture_board", "typing"]
  communicationMethods: text("communicationMethods").default("[]"),
  // JSON array of AAC devices/systems used
  aacDevices: text("aacDevices").default("[]"),
  // General notes about the person's communication profile
  notes: text("notes"),
  // Soft delete
  deletedAt: timestamp("deletedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SpeechPerson = typeof speechPersons.$inferSelect;
export type InsertSpeechPerson = typeof speechPersons.$inferInsert;

/**
 * speech_caregiver_access — role-based access for additional caregivers and professionals.
 * Primary caregiver is the user in speech_persons.userId.
 */
export const speechCaregiverAccess = mysqlTable("speech_caregiver_access", {
  id: int("id").autoincrement().primaryKey(),
  personId: int("personId").notNull(),
  // The invited caregiver's user ID (set after they accept)
  caregiverId: int("caregiverId"),
  // Invite email (before account linking)
  inviteEmail: varchar("inviteEmail", { length: 320 }).notNull(),
  inviteToken: varchar("inviteToken", { length: 128 }),
  inviteTokenExpiry: timestamp("inviteTokenExpiry"),
  role: mysqlEnum("role", ["caregiver", "professional", "view_only"]).default("caregiver").notNull(),
  invitedAt: timestamp("invitedAt").defaultNow().notNull(),
  acceptedAt: timestamp("acceptedAt"),
  revokedAt: timestamp("revokedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SpeechCaregiverAccess = typeof speechCaregiverAccess.$inferSelect;
export type InsertSpeechCaregiverAccess = typeof speechCaregiverAccess.$inferInsert;

/**
 * speech_sessions — one tracking or practice session.
 */
export const speechSessions = mysqlTable("speech_sessions", {
  id: int("id").autoincrement().primaryKey(),
  personId: int("personId").notNull(),
  caregiverId: int("caregiverId").notNull(),
  sessionType: mysqlEnum("sessionType", ["track", "practice", "both"]).default("track").notNull(),
  // General session notes (environment, mood, context)
  notes: text("notes"),
  // Session-level context (e.g. "tired", "engaged", "noisy environment")
  context: varchar("context", { length: 256 }),
  completedAt: timestamp("completedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SpeechSession = typeof speechSessions.$inferSelect;
export type InsertSpeechSession = typeof speechSessions.$inferInsert;

/**
 * speech_attempts — one word attempt within a session.
 * Never treat "no_attempt" as incorrect. All attempts are preserved.
 */
export const speechAttempts = mysqlTable("speech_attempts", {
  id: int("id").autoincrement().primaryKey(),
  sessionId: int("sessionId").notNull(),
  personId: int("personId").notNull(),
  caregiverId: int("caregiverId").notNull(),
  targetWord: varchar("targetWord", { length: 256 }).notNull(),
  // spontaneous = person produced it unprompted; imitated = caregiver modeled it first
  attemptType: mysqlEnum("attemptType", ["spontaneous", "imitated", "unknown"]).default("unknown").notNull(),
  // Caregiver's holistic score for this attempt
  caregiverScore: mysqlEnum("caregiverScore", [
    "clear", "close", "not_yet", "not_sure", "no_attempt", "declined"
  ]).notNull(),
  // Optional: what did it sound like? (caregiver's phonetic description in plain language)
  soundedLike: varchar("soundedLike", { length: 512 }),
  // Which parts of the word were heard?
  beginningHeard: boolean("beginningHeard"),
  middleHeard: boolean("middleHeard"),
  endingHeard: boolean("endingHeard"),
  // How many syllables/beats did the caregiver hear?
  syllablesHeard: int("syllablesHeard"),
  // Environmental context for this attempt
  context: varchar("context", { length: 256 }),
  // Free-text notes from caregiver
  notes: text("notes"),
  // Review status — only confirmed/edited attempts update the profile
  confirmationStatus: mysqlEnum("confirmationStatus", [
    "unreviewed", "confirmed", "edited", "discarded", "unable_to_determine"
  ]).default("unreviewed").notNull(),
  // If caregiver edited the score after review, store the original
  originalScore: mysqlEnum("originalScore", [
    "clear", "close", "not_yet", "not_sure", "no_attempt", "declined"
  ]),
  caregiverEdits: text("caregiverEdits"), // JSON: what was changed and why
  // Audio (Experimental Listening Assistance — Phase 3)
  audioRecorded: boolean("audioRecorded").default(false).notNull(),
  audioRetained: boolean("audioRetained").default(false).notNull(),
  audioKey: varchar("audioKey", { length: 512 }), // S3 key if retained
  // Consent flags
  audioConsentGiven: boolean("audioConsentGiven").default(false).notNull(),
  retentionConsentGiven: boolean("retentionConsentGiven").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SpeechAttempt = typeof speechAttempts.$inferSelect;
export type InsertSpeechAttempt = typeof speechAttempts.$inferInsert;

/**
 * speech_sound_profile — the person's current sound inventory by position.
 * One row per (personId, sound, position) combination.
 * Never deleted — only updated with new status.
 */
export const speechSoundProfile = mysqlTable("speech_sound_profile", {
  id: int("id").autoincrement().primaryKey(),
  personId: int("personId").notNull(),
  // The sound (e.g. "b", "p", "m", "s", "sh", "ch", "th")
  sound: varchar("sound", { length: 16 }).notNull(),
  // Word position where this sound was observed
  position: mysqlEnum("position", ["initial", "medial", "final", "any"]).notNull(),
  // Current status based on confirmed observations
  status: mysqlEnum("status", [
    "reliable",      // consistently produced across multiple sessions
    "emerging",      // beginning to appear, inconsistent
    "inconsistent",  // was observed before but not recently
    "not_observed"   // never confirmed in this position
  ]).default("not_observed").notNull(),
  // How many confirmed sessions showed this sound in this position
  confirmedSessionCount: int("confirmedSessionCount").default(0).notNull(),
  // How many confirmed clear/close attempts
  confirmedAttemptCount: int("confirmedAttemptCount").default(0).notNull(),
  lastObservedAt: timestamp("lastObservedAt"),
  lastSessionId: int("lastSessionId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SpeechSoundProfile = typeof speechSoundProfile.$inferSelect;
export type InsertSpeechSoundProfile = typeof speechSoundProfile.$inferInsert;

/**
 * speech_word_inventory — words the person has attempted, with current status.
 * One row per (personId, word). Updated on confirmed attempts only.
 */
export const speechWordInventory = mysqlTable("speech_word_inventory", {
  id: int("id").autoincrement().primaryKey(),
  personId: int("personId").notNull(),
  word: varchar("word", { length: 256 }).notNull(),
  // Current production status
  status: mysqlEnum("status", [
    "consistent",  // produced clearly in multiple sessions
    "close",       // close approximation produced consistently
    "emerging",    // beginning to appear
    "not_yet",     // attempted but not yet close
    "not_observed" // never attempted
  ]).default("not_observed").notNull(),
  // Counts from confirmed attempts only
  totalAttempts: int("totalAttempts").default(0).notNull(),
  clearCount: int("clearCount").default(0).notNull(),
  closeCount: int("closeCount").default(0).notNull(),
  notYetCount: int("notYetCount").default(0).notNull(),
  spontaneousCount: int("spontaneousCount").default(0).notNull(),
  imitatedCount: int("imitatedCount").default(0).notNull(),
  lastAttemptAt: timestamp("lastAttemptAt"),
  // Is this a personally meaningful word (family-added)?
  isMeaningful: boolean("isMeaningful").default(false).notNull(),
  meaningfulCategory: varchar("meaningfulCategory", { length: 64 }), // e.g. "food", "person", "activity"
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SpeechWordInventory = typeof speechWordInventory.$inferSelect;
export type InsertSpeechWordInventory = typeof speechWordInventory.$inferInsert;

/**
 * speech_practice_targets — recommended or caregiver-selected practice targets.
 */
export const speechPracticeTargets = mysqlTable("speech_practice_targets", {
  id: int("id").autoincrement().primaryKey(),
  personId: int("personId").notNull(),
  createdBy: int("createdBy").notNull(), // userId of caregiver who accepted/created this target
  targetWord: varchar("targetWord", { length: 256 }).notNull(),
  targetSound: varchar("targetSound", { length: 16 }),
  targetPosition: mysqlEnum("targetPosition", ["initial", "medial", "final", "any"]),
  // Who recommended this target?
  recommendedBy: mysqlEnum("recommendedBy", ["system", "caregiver"]).default("system").notNull(),
  // Plain-language explanation of why this target was chosen
  reason: text("reason"),
  status: mysqlEnum("status", ["active", "completed", "paused", "dismissed"]).default("active").notNull(),
  // When was this target last practised?
  lastPractisedAt: timestamp("lastPractisedAt"),
  // How many practice sessions has this target had?
  practiceSessionCount: int("practiceSessionCount").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SpeechPracticeTarget = typeof speechPracticeTargets.$inferSelect;
export type InsertSpeechPracticeTarget = typeof speechPracticeTargets.$inferInsert;

/**
 * speech_personal_words — family-added meaningful words for personalization.
 */
export const speechPersonalWords = mysqlTable("speech_personal_words", {
  id: int("id").autoincrement().primaryKey(),
  personId: int("personId").notNull(),
  addedBy: int("addedBy").notNull(),
  word: varchar("word", { length: 256 }).notNull(),
  category: mysqlEnum("category", [
    "person", "food", "activity", "place", "item",
    "safety", "requesting", "work_program", "other"
  ]).default("other").notNull(),
  notes: text("notes"),
  // Optional photo uploaded by caregiver
  photoUrl: varchar("photoUrl", { length: 1024 }),
  photoKey: varchar("photoKey", { length: 512 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SpeechPersonalWord = typeof speechPersonalWords.$inferSelect;
export type InsertSpeechPersonalWord = typeof speechPersonalWords.$inferInsert;

/**
 * speech_share_links — time-limited view-only access links for professionals.
 */
export const speechShareLinks = mysqlTable("speech_share_links", {
  id: int("id").autoincrement().primaryKey(),
  personId: int("personId").notNull(),
  createdBy: int("createdBy").notNull(),
  token: varchar("token", { length: 128 }).notNull().unique(),
  accessLevel: mysqlEnum("accessLevel", ["view_only", "report_only"]).default("report_only").notNull(),
  label: varchar("label", { length: 256 }), // e.g. "For Dr. Smith - SLP"
  expiresAt: timestamp("expiresAt").notNull(),
  revokedAt: timestamp("revokedAt"),
  lastAccessedAt: timestamp("lastAccessedAt"),
  accessCount: int("accessCount").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SpeechShareLink = typeof speechShareLinks.$inferSelect;
export type InsertSpeechShareLink = typeof speechShareLinks.$inferInsert;

/**
 * speech_audit_log — immutable audit trail for all access and changes.
 * Required for privacy compliance and caregiver trust.
 */
export const speechAuditLog = mysqlTable("speech_audit_log", {
  id: int("id").autoincrement().primaryKey(),
  personId: int("personId").notNull(),
  actorId: int("actorId"), // null for anonymous share link access
  actorType: mysqlEnum("actorType", ["primary_caregiver", "caregiver", "professional", "view_only", "share_link", "system"]).notNull(),
  action: varchar("action", { length: 128 }).notNull(), // e.g. "view_profile", "record_attempt", "export_report"
  details: text("details"), // JSON with relevant context
  ipAddress: varchar("ipAddress", { length: 64 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SpeechAuditLog = typeof speechAuditLog.$inferSelect;
export type InsertSpeechAuditLog = typeof speechAuditLog.$inferInsert;

/**
 * speech_audio_recordings — audio files uploaded for a word attempt.
 * Stores the S3 reference, exact Whisper transcription, and LLM analysis.
 * The transcription is NEVER corrected — it reflects exactly what was heard.
 */
export const speechAudioRecordings = mysqlTable("speech_audio_recordings", {
  id: int("id").autoincrement().primaryKey(),
  // Link to the attempt (optional — can be attached to a session without a specific attempt)
  attemptId: int("attemptId"),
  sessionId: int("sessionId").notNull(),
  personId: int("personId").notNull(),
  uploadedBy: int("uploadedBy").notNull(), // userId of caregiver who uploaded
  // The word the person was attempting (as set by the caregiver)
  targetWord: varchar("targetWord", { length: 256 }).notNull(),
  // S3 storage
  audioKey: varchar("audioKey", { length: 512 }).notNull(),
  audioUrl: varchar("audioUrl", { length: 1024 }).notNull(),
  // File metadata
  originalFilename: varchar("originalFilename", { length: 512 }),
  mimeType: varchar("mimeType", { length: 64 }),
  fileSizeBytes: int("fileSizeBytes"),
  durationSeconds: int("durationSeconds"),
  // Whisper transcription — EXACT, never corrected
  transcribedText: text("transcribedText"),
  transcriptionStatus: mysqlEnum("transcriptionStatus", [
    "pending", "processing", "done", "failed"
  ]).default("pending").notNull(),
  transcriptionError: text("transcriptionError"),
  // LLM analysis results (stored as JSON)
  analysisJson: text("analysisJson"),
  analysisStatus: mysqlEnum("analysisStatus", [
    "pending", "processing", "done", "failed", "skipped"
  ]).default("pending").notNull(),
  analysisError: text("analysisError"),
  // Consent
  consentGiven: boolean("consentGiven").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SpeechAudioRecording = typeof speechAudioRecordings.$inferSelect;
export type InsertSpeechAudioRecording = typeof speechAudioRecordings.$inferInsert;

/** Project-owned configuration for the source-constrained automated editorial writer. */
export const automatedBlogWriters = mysqlTable("automated_blog_writers", {
  id: int("id").autoincrement().primaryKey(),
  scheduleCronTaskUid: varchar("schedule_cron_task_uid", { length: 65 }),
  enabled: boolean("enabled").default(true).notNull(),
  lastRunAt: timestamp("last_run_at"),
  lastStatus: mysqlEnum("last_status", ["not_run", "published", "skipped", "source_unavailable", "failed"]).default("not_run").notNull(),
  lastSummary: text("last_summary"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  scheduleTaskUnique: uniqueIndex("automated_blog_writer_task_unique").on(table.scheduleCronTaskUid),
}));

/** One completed writer run per UTC day keeps callback retries and duplicate scheduling idempotent. */
export const automatedBlogWriterRuns = mysqlTable("automated_blog_writer_runs", {
  id: int("id").autoincrement().primaryKey(),
  writerId: int("writer_id").notNull(),
  runKey: varchar("run_key", { length: 16 }).notNull(),
  topicKey: varchar("topic_key", { length: 96 }).notNull(),
  status: mysqlEnum("status", ["published", "skipped", "source_unavailable"]).notNull(),
  articleSlug: varchar("article_slug", { length: 200 }),
  summary: text("summary").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, table => ({
  writerRunUnique: uniqueIndex("automated_blog_writer_run_unique").on(table.writerId, table.runKey),
}));

export type AutomatedBlogWriter = typeof automatedBlogWriters.$inferSelect;
export type AutomatedBlogWriterRun = typeof automatedBlogWriterRuns.$inferSelect;

/**
 * Database-backed directory listings imported from specialneeds.help.
 * Stores all 39,000+ organizations and professionals for scalable search.
 * The static listingsChunk*.ts files remain for featured/curated entries.
 */
export const directoryListings = mysqlTable("directory_listings", {
  id: int("id").autoincrement().primaryKey(),
  // Source tracking
  sourceId: varchar("sourceId", { length: 64 }),
  sourceType: mysqlEnum("sourceType", ["organization", "professional"]).notNull(),
  // Core fields
  name: varchar("name", { length: 512 }).notNull(),
  type: varchar("type", { length: 128 }),
  category: varchar("category", { length: 256 }),
  region: varchar("region", { length: 64 }).notNull().default("usa"),
  country: varchar("country", { length: 128 }).default("United States"),
  stateCode: varchar("stateCode", { length: 8 }),
  city: varchar("city", { length: 256 }),
  address: varchar("address", { length: 512 }),
  zipCode: varchar("zipCode", { length: 16 }),
  phone: varchar("phone", { length: 64 }),
  email: varchar("email", { length: 320 }),
  website: varchar("website", { length: 1024 }),
  sourceUrl: varchar("sourceUrl", { length: 1024 }),
  description: text("description"),
  // JSON arrays stored as text
  services: text("services"),       // JSON string array
  ageGroups: text("ageGroups"),     // JSON string array
  conditions: text("conditions"),   // JSON string array
  // Geo
  lat: varchar("lat", { length: 32 }),
  lng: varchar("lng", { length: 32 }),
  // Coordinates are derived only from the listing's published street address.
  // Visitor coordinates are never stored in this table.
  coordinateSource: varchar("coordinateSource", { length: 64 }),
  coordinateAddress: varchar("coordinateAddress", { length: 512 }),
  coordinatesVerifiedAt: timestamp("coordinatesVerifiedAt"),
  // Meta
  rating: varchar("rating", { length: 8 }),
  verified: boolean("verified").default(false).notNull(),
  featured: boolean("featured").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type DirectoryListing = typeof directoryListings.$inferSelect;
export type InsertDirectoryListing = typeof directoryListings.$inferInsert;

/**
 * Administrator-reviewed public evidence for a numbered directory address.
 * A retained public source URL is required before the public directory exposes
 * a street address, provider website, or distance label.
 */
export const directorySourceEvidence = mysqlTable("directory_source_evidence", {
  id: int("id").autoincrement().primaryKey(),
  listingId: int("listing_id").notNull(),
  sourceUrl: varchar("source_url", { length: 1024 }).notNull(),
  sourceTitle: varchar("source_title", { length: 512 }),
  addressSnapshot: varchar("address_snapshot", { length: 512 }).notNull(),
  reviewerNotes: text("reviewer_notes"),
  verifiedByUserId: int("verified_by_user_id").notNull(),
  verifiedAt: timestamp("verified_at").defaultNow().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  listingUnique: uniqueIndex("directory_source_evidence_listing_unique").on(table.listingId),
  verifiedAtIdx: index("directory_source_evidence_verified_at_idx").on(table.verifiedAt),
}));

export type DirectorySourceEvidence = typeof directorySourceEvidence.$inferSelect;

/**
 * Sanitized, aggregate client crash occurrences. These records intentionally
 * omit stacks, query strings, form values, account data, and identifiers.
 */
export const clientCrashEvents = mysqlTable("client_crash_events", {
  id: int("id").autoincrement().primaryKey(),
  fingerprint: varchar("fingerprint", { length: 255 }).notNull(),
  errorSource: varchar("error_source", { length: 48 }).notNull(),
  message: varchar("message", { length: 512 }).notNull(),
  route: varchar("route", { length: 512 }).notNull(),
  occurrenceCount: int("occurrence_count").default(1).notNull(),
  firstSeenAt: timestamp("first_seen_at").defaultNow().notNull(),
  lastSeenAt: timestamp("last_seen_at").defaultNow().onUpdateNow().notNull(),
  acknowledgedAt: timestamp("acknowledged_at"),
}, table => ({
  fingerprintUnique: uniqueIndex("client_crash_events_fingerprint_unique").on(table.fingerprint),
  lastSeenIdx: index("client_crash_events_last_seen_idx").on(table.lastSeenAt),
  acknowledgedIdx: index("client_crash_events_acknowledged_idx").on(table.acknowledgedAt),
}));

export type ClientCrashEvent = typeof clientCrashEvents.$inferSelect;

/**
 * Administrator-managed public notices. These contain editorial messaging only;
 * no individual visitor, session, or delivery record is retained.
 */
export const siteAnnouncements = mysqlTable("site_announcements", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 160 }).notNull(),
  message: varchar("message", { length: 600 }).notNull(),
  ctaLabel: varchar("cta_label", { length: 80 }),
  ctaUrl: varchar("cta_url", { length: 1024 }),
  placement: mysqlEnum("placement", ["sitewide", "homepage"]).default("sitewide").notNull(),
  audience: mysqlEnum("audience", ["all", "signed_in", "signed_out"]).default("all").notNull(),
  tone: mysqlEnum("tone", ["teal", "blue", "amber", "rose"]).default("teal").notNull(),
  dismissible: boolean("dismissible").default(true).notNull(),
  status: mysqlEnum("status", ["draft", "published", "archived"]).default("draft").notNull(),
  startsAt: timestamp("starts_at"),
  endsAt: timestamp("ends_at"),
  createdByUserId: int("created_by_user_id").notNull(),
  updatedByUserId: int("updated_by_user_id").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  activeScheduleIdx: index("site_announcements_active_schedule_idx").on(table.status, table.startsAt, table.endsAt),
  updatedAtIdx: index("site_announcements_updated_at_idx").on(table.updatedAt),
}));

export type SiteAnnouncement = typeof siteAnnouncements.$inferSelect;

/**
 * Aggregate interaction counters for the public overview pages. The table is
 * intentionally event-only: it stores no names, account IDs, IP addresses,
 * full referrers, browser IDs, or visitor-level history.
 */
export const onePagerPathwayEvents = mysqlTable("one_pager_pathway_events", {
  id: int("id").autoincrement().primaryKey(),
  target: varchar("target", { length: 72 }).notNull(),
  action: varchar("action", { length: 32 }).notNull(),
  audience: varchar("audience", { length: 32 }),
  referralSource: varchar("referral_source", { length: 48 }).notNull().default("direct"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, table => ({
  createdAtIdx: index("one_pager_pathway_events_created_at_idx").on(table.createdAt),
  targetCreatedIdx: index("one_pager_pathway_events_target_created_idx").on(table.target, table.createdAt),
  audienceCreatedIdx: index("one_pager_pathway_events_audience_created_idx").on(table.audience, table.createdAt),
}));

export type OnePagerPathwayEvent = typeof onePagerPathwayEvents.$inferSelect;

/**
 * Aggregate interactions with the three practical task cards on each canonical
 * Resource Hub. These records intentionally omit names, email addresses,
 * account IDs, IP addresses, session or browser identifiers, referrers, and
 * visitor-level history. Task labels are always derived from the shared hub
 * registry rather than stored with an individual interaction.
 */
export const hubTaskPathwayEvents = mysqlTable("hub_task_pathway_events", {
  id: int("id").autoincrement().primaryKey(),
  hubId: varchar("hub_id", { length: 64 }).notNull(),
  taskPosition: int("task_position").notNull(),
  action: varchar("action", { length: 32 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, table => ({
  createdAtIdx: index("hub_task_pathway_events_created_at_idx").on(table.createdAt),
  hubCreatedIdx: index("hub_task_pathway_events_hub_created_idx").on(table.hubId, table.createdAt),
  hubTaskCreatedIdx: index("hub_task_pathway_events_hub_task_created_idx").on(table.hubId, table.taskPosition, table.createdAt),
}));

export type HubTaskPathwayEvent = typeof hubTaskPathwayEvents.$inferSelect;

/**
 * Server-side daily aggregate counters for a strictly allowlisted set of public
 * entry surfaces. These rows intentionally have no event IDs, account IDs,
 * names, emails, IP addresses, session/browser identifiers, paths, queries,
 * referrers, timestamps, or visitor-level history. A canonical hub ID is only
 * retained as a fixed editorial category, never as a visitor attribute.
 */
export const publicPageInterestDaily = mysqlTable("public_page_view_daily", {
  metricDate: varchar("metric_date", { length: 10 }).notNull(),
  surface: mysqlEnum("page_surface", ["home", "support_hubs", "hub_root"]).notNull(),
  hubId: varchar("hub_id", { length: 64 }).notNull().default(""),
  viewCount: int("view_count").notNull().default(0),
}, table => ({
  daySurfaceHubUnique: uniqueIndex("page_view_daily_day_surface_hub_unique").on(table.metricDate, table.surface, table.hubId),
}));

export type PublicPageInterestDaily = typeof publicPageInterestDaily.$inferSelect;

/**
 * Private connection requests submitted from the tailored overview pages. The
 * form stores only the information a visitor deliberately provides; it never
 * records an IP address, browser fingerprint, account identifier, or a
 * visitor-level referral history.
 */
export const onePagerLeads = mysqlTable("one_pager_leads", {
  id: int("id").autoincrement().primaryKey(),
  audience: mysqlEnum("audience", ["families", "veterans", "professionals"]).notNull(),
  name: varchar("name", { length: 128 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  organization: varchar("organization", { length: 256 }),
  message: text("message"),
  consentedAt: timestamp("consented_at").notNull(),
  status: mysqlEnum("status", ["new", "contacted", "closed"]).default("new").notNull(),
  adminNotes: text("admin_notes"),
  reviewedByUserId: int("reviewed_by_user_id"),
  reviewedAt: timestamp("reviewed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  statusCreatedIdx: index("one_pager_leads_status_created_idx").on(table.status, table.createdAt),
  audienceCreatedIdx: index("one_pager_leads_audience_created_idx").on(table.audience, table.createdAt),
}));

export type OnePagerLead = typeof onePagerLeads.$inferSelect;

/**
 * feature_requests — stores user-submitted feature requests and feedback
 */
export const featureRequests = mysqlTable("feature_requests", {
  id: int("id").primaryKey().autoincrement(),
  title: varchar("title", { length: 256 }).notNull(),
  description: text("description").notNull(),
  category: varchar("category", { length: 64 }).notNull().default("general"),
  priority: varchar("priority", { length: 16 }).notNull().default("medium"),
  status: varchar("status", { length: 32 }).notNull().default("new"),
  submitterName: varchar("submitter_name", { length: 256 }),
  submitterEmail: varchar("submitter_email", { length: 320 }),
  votes: int("votes").notNull().default(0),
  adminNotes: text("admin_notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});
export type FeatureRequest = typeof featureRequests.$inferSelect;
export type InsertFeatureRequest = typeof featureRequests.$inferInsert;

// ─── Community Q&A ────────────────────────────────────────────────────────────

/**
 * Community questions — posted by users (or anonymously) on the Ask a Question board.
 */
export const communityQuestions = mysqlTable("community_questions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  authorName: varchar("authorName", { length: 128 }).notNull().default("Anonymous"),
  title: varchar("title", { length: 512 }).notNull(),
  body: text("body").notNull(),
  conditionTag: varchar("conditionTag", { length: 128 }),
  region: varchar("region", { length: 64 }),
  roleTag: varchar("roleTag", { length: 64 }),
  upvotes: int("upvotes").default(0).notNull(),
  answerCount: int("answerCount").default(0).notNull(),
  pinned: boolean("pinned").default(false).notNull(),
  status: mysqlEnum("status", ["pending", "active", "closed", "removed", "rejected"]).default("pending").notNull(),
  adminNotes: text("adminNotes"),
  reviewedByUserId: int("reviewedByUserId"),
  reviewedAt: timestamp("reviewedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type CommunityQuestion = typeof communityQuestions.$inferSelect;
export type InsertCommunityQuestion = typeof communityQuestions.$inferInsert;

/**
 * Community answers — replies to questions.
 */
export const communityAnswers = mysqlTable("community_answers", {
  id: int("id").autoincrement().primaryKey(),
  questionId: int("questionId").notNull(),
  userId: int("userId"),
  authorName: varchar("authorName", { length: 128 }).notNull().default("Anonymous"),
  body: text("body").notNull(),
  upvotes: int("upvotes").default(0).notNull(),
  isAccepted: boolean("isAccepted").default(false).notNull(),
  status: mysqlEnum("status", ["pending", "approved", "removed", "rejected"]).default("pending").notNull(),
  adminNotes: text("adminNotes"),
  reviewedByUserId: int("reviewedByUserId"),
  reviewedAt: timestamp("reviewedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type CommunityAnswer = typeof communityAnswers.$inferSelect;
export type InsertCommunityAnswer = typeof communityAnswers.$inferInsert;

/**
 * Community upvotes — prevents duplicate votes per user per target.
 */
export const communityUpvotes = mysqlTable("community_upvotes", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  targetType: mysqlEnum("targetType", ["question", "answer"]).notNull(),
  targetId: int("targetId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type CommunityUpvote = typeof communityUpvotes.$inferSelect;

// ─── Professional Reviews ──────────────────────────────────────────────────────

/**
 * Reviews for directory listings — star ratings + text reviews.
 */
export const professionalReviews = mysqlTable("professional_reviews", {
  id: int("id").autoincrement().primaryKey(),
  listingId: varchar("listingId", { length: 256 }).notNull(),
  userId: int("userId"),
  reviewerName: varchar("reviewerName", { length: 128 }).notNull().default("Anonymous"),
  reviewerRole: varchar("reviewerRole", { length: 64 }),  // parent, caregiver, self-advocate, etc.
  rating: int("rating").notNull(),                         // 1-5
  title: varchar("title", { length: 256 }),
  body: text("body").notNull(),
  helpfulCount: int("helpfulCount").default(0).notNull(),
  verified: boolean("verified").default(false).notNull(),  // verified patient/client
  status: mysqlEnum("status", ["pending", "approved", "removed", "rejected"]).default("pending").notNull(),
  adminNotes: text("adminNotes"),
  reviewedByUserId: int("reviewedByUserId"),
  reviewedAt: timestamp("reviewedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type ProfessionalReview = typeof professionalReviews.$inferSelect;
export type InsertProfessionalReview = typeof professionalReviews.$inferInsert;

// ─── AI Search Analytics ───────────────────────────────────────────────────────

/**
 * Tracks every AI search query made on the site.
 * Used by admin to discover what people are commonly searching for.
 */
export const searchQueries = mysqlTable("search_queries", {
  id: int("id").autoincrement().primaryKey(),
  query: text("query").notNull(),
  // Normalized query for grouping (lowercase, trimmed)
  queryNormalized: varchar("queryNormalized", { length: 512 }).notNull(),
  // Which page the search was made from
  sourcePage: varchar("sourcePage", { length: 128 }).default("home"),
  // The AI's response summary (first 512 chars)
  responseSummary: text("responseSummary"),
  // Number of result cards returned
  resultCount: int("resultCount").default(0),
  // Routing outcome for content-gap review; never exposed publicly.
  primaryResultHref: varchar("primaryResultHref", { length: 512 }),
  resultTypes: varchar("resultTypes", { length: 256 }),
  // Individual administrator review state. These labels never publish or change public content.
  insightStatus: mysqlEnum("insightStatus", ["new", "reviewing", "planned", "addressed", "not_actionable"]).default("new").notNull(),
  adminNotes: text("adminNotes"),
  reviewedByUserId: int("reviewedByUserId"),
  reviewedAt: timestamp("reviewedAt"),
  // Retention is reviewed manually by an administrator; no background deletion occurs.
  retentionUntil: timestamp("retentionUntil"),
  // User info (optional — anonymous searches allowed)
  userId: int("userId"),
  userRegion: varchar("userRegion", { length: 64 }),
  // Session tracking
  sessionId: varchar("sessionId", { length: 128 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SearchQuery = typeof searchQueries.$inferSelect;
export type InsertSearchQuery = typeof searchQueries.$inferInsert;

/**
 * Download events are written only after an authenticated visitor requests one
 * of Ability Village's protected downloadable files or reports.
 */
export const downloadEvents = mysqlTable("download_events", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("user_id").notNull(),
  resourceKey: varchar("resource_key", { length: 128 }).notNull(),
  resourceLabel: varchar("resource_label", { length: 256 }).notNull(),
  sourcePath: varchar("source_path", { length: 512 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, table => ({
  userCreatedAtIdx: index("download_events_user_created_at_idx").on(table.userId, table.createdAt),
  resourceCreatedAtIdx: index("download_events_resource_created_at_idx").on(table.resourceKey, table.createdAt),
}));

export type DownloadEvent = typeof downloadEvents.$inferSelect;
export type InsertDownloadEvent = typeof downloadEvents.$inferInsert;

/**
 * Private, source-linked candidates discovered through approved global research.
 * These are review records only: a separate administrator draft and final
 * publication action are required before any directory listing is public.
 */
export const globalDiscoveryCandidates = mysqlTable("global_discovery_candidates", {
  id: int("id").autoincrement().primaryKey(),
  region: varchar("region", { length: 64 }).notNull(),
  country: varchar("country", { length: 128 }).notNull(),
  subdivision: varchar("subdivision", { length: 128 }),
  candidateType: mysqlEnum("candidate_type", ["professional", "organization"]).notNull(),
  candidateName: varchar("candidate_name", { length: 256 }).notNull(),
  candidateUrl: varchar("candidate_url", { length: 512 }).notNull().unique(),
  sourceTitle: varchar("source_title", { length: 256 }).notNull(),
  sourceUrl: varchar("source_url", { length: 512 }).notNull(),
  sourceDomain: varchar("source_domain", { length: 256 }),
  searchQuery: varchar("search_query", { length: 512 }).notNull(),
  summary: text("summary"),
  status: mysqlEnum("status", ["pending_review", "reviewed", "dismissed"]).default("pending_review").notNull(),
  adminNotes: text("admin_notes"),
  reviewedByUserId: int("reviewed_by_user_id"),
  reviewedAt: timestamp("reviewed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, table => ({
  regionStatusIdx: index("global_candidates_region_status_idx").on(table.region, table.status),
  countryStatusIdx: index("global_candidates_country_status_idx").on(table.country, table.status),
}));

export type GlobalDiscoveryCandidate = typeof globalDiscoveryCandidates.$inferSelect;
export type InsertGlobalDiscoveryCandidate = typeof globalDiscoveryCandidates.$inferInsert;

// ─── Content Reports ──────────────────────────────────────────────────────────
export const contentReports = mysqlTable("content_reports", {
  id: int("id").autoincrement().primaryKey(),
  contentType: varchar("content_type", { length: 50 }).notNull(), // "question" | "answer" | "review"
  contentId: int("content_id").notNull(),
  reason: varchar("reason", { length: 100 }).notNull(), // "spam" | "offensive" | "misinformation" | "other"
  details: text("details"),
  reporterIp: varchar("reporter_ip", { length: 64 }),
  status: mysqlEnum("status", ["pending", "reviewed", "dismissed"]).default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── CMS: Managed Pages, Blocks, Media & Configuration ──────────────────────

/**
 * CMS-managed pages complement existing application routes. Static templates remain
 * the safe fallback; managed pages provide a controlled page-builder lifecycle.
 */
export const cmsPages = mysqlTable("cms_pages", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 256 }).notNull(),
  slug: varchar("slug", { length: 256 }).notNull().unique(),
  template: varchar("template", { length: 64 }).default("standard").notNull(),
  status: mysqlEnum("status", ["draft", "review", "published", "scheduled", "archived", "deleted"]).default("draft").notNull(),
  seoTitle: varchar("seoTitle", { length: 160 }),
  metaDescription: varchar("metaDescription", { length: 320 }),
  canonicalUrl: varchar("canonicalUrl", { length: 512 }),
  indexable: boolean("indexable").default(true).notNull(),
  followLinks: boolean("followLinks").default(true).notNull(),
  ogTitle: varchar("ogTitle", { length: 160 }),
  ogDescription: varchar("ogDescription", { length: 320 }),
  socialImage: varchar("socialImage", { length: 1024 }),
  schemaType: varchar("schemaType", { length: 64 }).default("WebPage"),
  customSchema: text("customSchema"),
  breadcrumbEnabled: boolean("breadcrumbEnabled").default(true).notNull(),
  authorUserId: int("authorUserId"),
  publishedAt: timestamp("publishedAt"),
  scheduledAt: timestamp("scheduledAt"),
  deletedAt: timestamp("deletedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type CmsPage = typeof cmsPages.$inferSelect;

/** Controlled page-builder sections. Block payloads are validated per section type in the CMS router. */
export const cmsPageSections = mysqlTable("cms_page_sections", {
  id: int("id").autoincrement().primaryKey(),
  pageId: int("pageId").notNull(),
  sectionType: mysqlEnum("sectionType", ["hero", "text", "rich_text", "image", "image_text", "video", "cta", "cards", "features", "comparison", "faq", "statistics", "logo_grid", "team", "blog_feed", "resources", "form", "newsletter", "contact", "embed"]).notNull(),
  sortOrder: int("sortOrder").default(0).notNull(),
  visible: boolean("visible").default(true).notNull(),
  data: text("data").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type CmsPageSection = typeof cmsPageSections.$inferSelect;

/** Central media metadata. File bytes remain in S3; this table stores reusable, searchable references. */
export const cmsMedia = mysqlTable("cms_media", {
  id: int("id").autoincrement().primaryKey(),
  filename: varchar("filename", { length: 512 }).notNull(),
  storageKey: varchar("storageKey", { length: 512 }).notNull().unique(),
  url: varchar("url", { length: 1024 }).notNull(),
  mimeType: varchar("mimeType", { length: 128 }).notNull(),
  sizeBytes: int("sizeBytes"),
  folder: varchar("folder", { length: 128 }).default("general").notNull(),
  altText: varchar("altText", { length: 512 }),
  caption: text("caption"),
  description: text("description"),
  uploadedByUserId: int("uploadedByUserId"),
  deletedAt: timestamp("deletedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type CmsMedia = typeof cmsMedia.$inferSelect;

/** Database-backed navigation with nested menus and safe visible/external flags. */
export const cmsNavigationItems = mysqlTable("cms_navigation_items", {
  id: int("id").autoincrement().primaryKey(),
  menu: mysqlEnum("menu", ["main", "footer", "utility"]).notNull(),
  parentId: int("parentId"),
  label: varchar("label", { length: 128 }).notNull(),
  href: varchar("href", { length: 512 }).notNull(),
  pageId: int("pageId"),
  sortOrder: int("sortOrder").default(0).notNull(),
  visible: boolean("visible").default(true).notNull(),
  external: boolean("external").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type CmsNavigationItem = typeof cmsNavigationItems.$inferSelect;

/** Owner-managed global values such as branding, contact details, social links, and default SEO. */
export const cmsSettings = mysqlTable("cms_settings", {
  id: int("id").autoincrement().primaryKey(),
  settingKey: varchar("settingKey", { length: 128 }).notNull().unique(),
  settingGroup: varchar("settingGroup", { length: 64 }).default("general").notNull(),
  label: varchar("label", { length: 256 }).notNull(),
  value: text("value").notNull(),
  updatedByUserId: int("updatedByUserId"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type CmsSetting = typeof cmsSettings.$inferSelect;

/** Managed redirects protect SEO equity when CMS slugs change. */
export const cmsRedirects = mysqlTable("cms_redirects", {
  id: int("id").autoincrement().primaryKey(),
  sourcePath: varchar("sourcePath", { length: 512 }).notNull().unique(),
  destinationPath: varchar("destinationPath", { length: 512 }).notNull(),
  statusCode: mysqlEnum("statusCode", ["301", "302"]).default("301").notNull(),
  active: boolean("active").default(true).notNull(),
  createdByUserId: int("createdByUserId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type CmsRedirect = typeof cmsRedirects.$inferSelect;

/** Immutable CMS change records support review, accountability, and rollback. */
export const cmsRevisions = mysqlTable("cms_revisions", {
  id: int("id").autoincrement().primaryKey(),
  entityType: varchar("entityType", { length: 64 }).notNull(),
  entityId: varchar("entityId", { length: 128 }).notNull(),
  action: mysqlEnum("action", ["created", "updated", "published", "unpublished", "scheduled", "deleted", "restored"]).notNull(),
  snapshot: text("snapshot").notNull(),
  changedByUserId: int("changedByUserId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type CmsRevision = typeof cmsRevisions.$inferSelect;

/** Central affiliate-link records allow approved editors to update destinations safely in one place. */
export const cmsAffiliateLinks = mysqlTable("cms_affiliate_links", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 256 }).notNull(),
  destinationUrl: varchar("destinationUrl", { length: 1024 }).notNull(),
  affiliateUrl: varchar("affiliateUrl", { length: 1024 }).notNull(),
  network: varchar("network", { length: 128 }),
  campaign: varchar("campaign", { length: 128 }),
  active: boolean("active").default(true).notNull(),
  notes: text("notes"),
  updatedByUserId: int("updatedByUserId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type CmsAffiliateLink = typeof cmsAffiliateLinks.$inferSelect;

/** Per-editor CMS area assignments. An absent record preserves legacy editor access until an administrator saves a scoped assignment. */
export const cmsEditorPermissions = mysqlTable("cms_editor_permissions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  scopes: text("scopes").notNull(),
  updatedByUserId: int("updatedByUserId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type CmsEditorPermission = typeof cmsEditorPermissions.$inferSelect;

/** Editable fundraising campaigns remain provider-neutral until a verified external fundraising provider is connected. */
export const fundraisingCampaigns = mysqlTable("fundraising_campaigns", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 128 }).notNull().unique(),
  name: varchar("name", { length: 256 }).notNull(),
  description: text("description").notNull(),
  goalCents: int("goalCents"),
  providerCampaignId: varchar("providerCampaignId", { length: 255 }),
  providerCampaignUrl: varchar("providerCampaignUrl", { length: 1024 }),
  donationEmbedUrl: varchar("donationEmbedUrl", { length: 1024 }),
  campaignKind: mysqlEnum("campaignKind", ["general", "monthly", "peer_to_peer", "tribute", "corporate"]).default("general").notNull(),
  active: boolean("active").default(true).notNull(),
  showPublicProgress: boolean("showPublicProgress").default(false).notNull(),
  sortOrder: int("sortOrder").default(0).notNull(),
  updatedByUserId: int("updatedByUserId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type FundraisingCampaign = typeof fundraisingCampaigns.$inferSelect;

/** Donation designations are editable public choices, separate from payment processing. */
export const fundraisingDesignations = mysqlTable("fundraising_designations", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 128 }).notNull().unique(),
  name: varchar("name", { length: 256 }).notNull(),
  description: text("description"),
  active: boolean("active").default(true).notNull(),
  sortOrder: int("sortOrder").default(0).notNull(),
  updatedByUserId: int("updatedByUserId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type FundraisingDesignation = typeof fundraisingDesignations.$inferSelect;

/** Village Builder recognition levels are presentation content only until recurring-giving data is connected. */
export const fundraisingMonthlyLevels = mysqlTable("fundraising_monthly_levels", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 128 }).notNull(),
  monthlyAmountCents: int("monthlyAmountCents").notNull(),
  description: text("description").notNull(),
  sortOrder: int("sortOrder").default(0).notNull(),
  active: boolean("active").default(true).notNull(),
  updatedByUserId: int("updatedByUserId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type FundraisingMonthlyLevel = typeof fundraisingMonthlyLevels.$inferSelect;

/** Approval-gated public recognition records intentionally omit contact and payment data from public queries. */
export const villageWallEntries = mysqlTable("village_wall_entries", {
  id: int("id").autoincrement().primaryKey(),
  externalDonorId: varchar("externalDonorId", { length: 255 }),
  externalTransactionId: varchar("externalTransactionId", { length: 255 }),
  campaignId: int("campaignId"),
  donorDisplayName: varchar("donorDisplayName", { length: 256 }),
  organizationOrFamilyName: varchar("organizationOrFamilyName", { length: 256 }),
  donorLevel: varchar("donorLevel", { length: 128 }),
  designationId: int("designationId"),
  tributeType: varchar("tributeType", { length: 128 }),
  honoreeName: varchar("honoreeName", { length: 256 }),
  publicMessage: text("publicMessage"),
  fundraiserName: varchar("fundraiserName", { length: 256 }),
  displayPermission: boolean("displayPermission").default(false).notNull(),
  anonymous: boolean("anonymous").default(false).notNull(),
  featured: boolean("featured").default(false).notNull(),
  status: mysqlEnum("status", ["pending", "approved", "rejected", "hidden"]).default("pending").notNull(),
  decisionNote: text("decisionNote"),
  donationDate: timestamp("donationDate"),
  approvedByUserId: int("approvedByUserId"),
  approvedAt: timestamp("approvedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type VillageWallEntry = typeof villageWallEntries.$inferSelect;

/** Page-level support prompts are opt-in and editable; they never trigger a payment themselves. */
export const fundraisingResourceCtas = mysqlTable("fundraising_resource_ctas", {
  id: int("id").autoincrement().primaryKey(),
  pagePath: varchar("pagePath", { length: 512 }).notNull().unique(),
  headline: varchar("headline", { length: 256 }).notNull(),
  body: text("body").notNull(),
  suggestedAmountCents: int("suggestedAmountCents").default(2500).notNull(),
  designationId: int("designationId"),
  campaignId: int("campaignId"),
  placement: mysqlEnum("placement", ["after_content", "sidebar", "footer"]).default("after_content").notNull(),
  active: boolean("active").default(false).notNull(),
  updatedByUserId: int("updatedByUserId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type FundraisingResourceCta = typeof fundraisingResourceCtas.$inferSelect;

/** Public provider configuration excludes credentials; secrets remain server-only environment variables. */
export const fundraisingProviderSettings = mysqlTable("fundraising_provider_settings", {
  id: int("id").autoincrement().primaryKey(),
  provider: mysqlEnum("provider", ["pending", "gofundme_pro"]).default("pending").notNull(),
  defaultCampaignId: int("defaultCampaignId"),
  monthlyCampaignId: int("monthlyCampaignId"),
  peerToPeerCampaignId: int("peerToPeerCampaignId"),
  tributeCampaignId: int("tributeCampaignId"),
  corporateCampaignId: int("corporateCampaignId"),
  legalDisclosure: text("legalDisclosure"),
  autoApproveVillageWall: boolean("autoApproveVillageWall").default(false).notNull(),
  updatedByUserId: int("updatedByUserId"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type FundraisingProviderSetting = typeof fundraisingProviderSettings.$inferSelect;

/** Future webhook event IDs are retained only for idempotency and minimal operational audit trails. */
export const fundraisingWebhookEvents = mysqlTable("fundraising_webhook_events", {
  id: int("id").autoincrement().primaryKey(),
  providerEventId: varchar("providerEventId", { length: 255 }).notNull().unique(),
  providerEventType: varchar("providerEventType", { length: 128 }).notNull(),
  status: mysqlEnum("status", ["received", "processed", "ignored", "failed"]).default("received").notNull(),
  receivedAt: timestamp("receivedAt").defaultNow().notNull(),
  processedAt: timestamp("processedAt"),
  errorMessage: text("errorMessage"),
});
export type FundraisingWebhookEvent = typeof fundraisingWebhookEvents.$inferSelect;

// ─── Sponsorship Marketplace ─────────────────────────────────────────────────
// Sponsorship records are private until an administrator approves an individual
// campaign placement. Payment identifiers link to Stripe without storing card data.
export const sponsorProfiles = mysqlTable("sponsor_profiles", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("user_id").notNull(),
  organizationName: varchar("organization_name", { length: 256 }).notNull(),
  contactName: varchar("contact_name", { length: 256 }).notNull(),
  contactEmail: varchar("contact_email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 64 }),
  websiteUrl: varchar("website_url", { length: 1024 }),
  country: varchar("country", { length: 128 }),
  description: text("description"),
  logoUrl: varchar("logo_url", { length: 1024 }),
  logoStorageKey: varchar("logo_storage_key", { length: 512 }),
  status: mysqlEnum("status", ["draft", "pending_review", "approved", "rejected", "suspended"]).default("draft").notNull(),
  termsAcceptedAt: timestamp("terms_accepted_at"),
  approvedByUserId: int("approved_by_user_id"),
  approvedAt: timestamp("approved_at"),
  adminNotes: text("admin_notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  userStatusIdx: index("sponsor_profiles_user_status_idx").on(table.userId, table.status),
  statusIdx: index("sponsor_profiles_status_idx").on(table.status),
}));
export type SponsorProfile = typeof sponsorProfiles.$inferSelect;

export const sponsorshipInventory = mysqlTable("sponsorship_inventory", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 256 }).notNull().unique(),
  label: varchar("label", { length: 256 }).notNull(),
  description: text("description"),
  tier: mysqlEnum("tier", ["A", "B", "C"]).default("C").notNull(),
  inventoryType: mysqlEnum("inventory_type", ["sitewide", "landing_page", "hub", "condition", "guide", "crisis_resource", "directory", "directory_category", "geographic", "resource", "tool"]).notNull(),
  placementType: mysqlEnum("placement_type", ["presented_by", "supporting_partner", "end_of_guide", "sidebar", "featured_resource", "category_sponsor", "hub_sponsor", "site_sponsor"]).notNull(),
  targetPath: varchar("target_path", { length: 512 }).notNull(),
  pageType: varchar("page_type", { length: 128 }).notNull(),
  sectionKey: varchar("section_key", { length: 128 }),
  conditionKey: varchar("condition_key", { length: 128 }),
  categoryKey: varchar("category_key", { length: 128 }),
  country: varchar("country", { length: 128 }),
  subdivision: varchar("subdivision", { length: 128 }),
  city: varchar("city", { length: 128 }),
  sensitive: boolean("sensitive").default(false).notNull(),
  enabled: boolean("enabled").default(true).notNull(),
  maxSponsors: int("max_sponsors").default(1).notNull(),
  durationDays: int("duration_days").default(30).notNull(),
  priceCents: int("price_cents").notNull(),
  currency: varchar("currency", { length: 3 }).default("usd").notNull(),
  configuration: text("configuration"),
  createdByUserId: int("created_by_user_id"),
  updatedByUserId: int("updated_by_user_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  targetPlacementIdx: index("sponsorship_inventory_target_placement_idx").on(table.targetPath, table.placementType),
  typeEnabledIdx: index("sponsorship_inventory_type_enabled_idx").on(table.inventoryType, table.enabled),
}));
export type SponsorshipInventoryItem = typeof sponsorshipInventory.$inferSelect;

export const sponsorshipCampaigns = mysqlTable("sponsorship_campaigns", {
  id: int("id").autoincrement().primaryKey(),
  sponsorProfileId: int("sponsor_profile_id").notNull(),
  userId: int("user_id").notNull(),
  name: varchar("name", { length: 256 }).notNull(),
  status: mysqlEnum("status", ["draft", "pending_payment", "purchased", "pending_approval", "approved", "rejected", "active", "paused", "expired", "cancelled"]).default("draft").notNull(),
  requestedStartAt: timestamp("requested_start_at"),
  requestedEndAt: timestamp("requested_end_at"),
  quoteCents: int("quote_cents").notNull(),
  discountCents: int("discount_cents").default(0).notNull(),
  billingMonths: int("billing_months").default(1).notNull(),
  currency: varchar("currency", { length: 3 }).default("usd").notNull(),
  discountCode: varchar("discount_code", { length: 64 }),
  stripeCustomerId: varchar("stripe_customer_id", { length: 256 }),
  stripeCheckoutSessionId: varchar("stripe_checkout_session_id", { length: 256 }),
  stripePaymentIntentId: varchar("stripe_payment_intent_id", { length: 256 }),
  termsAcceptedAt: timestamp("terms_accepted_at"),
  submittedAt: timestamp("submitted_at"),
  reviewedByUserId: int("reviewed_by_user_id"),
  reviewedAt: timestamp("reviewed_at"),
  adminNotes: text("admin_notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  userStatusIdx: index("sponsorship_campaigns_user_status_idx").on(table.userId, table.status),
  approvalIdx: index("sponsorship_campaigns_approval_idx").on(table.status, table.submittedAt),
}));
export type SponsorshipCampaign = typeof sponsorshipCampaigns.$inferSelect;

export const sponsorshipPlacements = mysqlTable("sponsorship_placements", {
  id: int("id").autoincrement().primaryKey(),
  campaignId: int("campaign_id").notNull(),
  inventoryId: int("inventory_id").notNull(),
  status: mysqlEnum("status", ["draft", "pending_approval", "approved", "rejected", "active", "expired", "cancelled"]).default("draft").notNull(),
  headline: varchar("headline", { length: 160 }),
  shortDescription: varchar("short_description", { length: 320 }),
  ctaLabel: varchar("cta_label", { length: 80 }),
  destinationUrl: varchar("destination_url", { length: 1024 }),
  creativeUrl: varchar("creative_url", { length: 1024 }),
  creativeStorageKey: varchar("creative_storage_key", { length: 512 }),
  startAt: timestamp("start_at"),
  endAt: timestamp("end_at"),
  approvedByUserId: int("approved_by_user_id"),
  approvedAt: timestamp("approved_at"),
  adminNotes: text("admin_notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  inventoryStatusDatesIdx: index("sponsorship_placements_inventory_status_dates_idx").on(table.inventoryId, table.status, table.startAt, table.endAt),
}));
export type SponsorshipPlacement = typeof sponsorshipPlacements.$inferSelect;

export const sponsorshipDiscounts = mysqlTable("sponsorship_discounts", {
  id: int("id").autoincrement().primaryKey(),
  code: varchar("code", { length: 64 }).notNull().unique(),
  description: varchar("description", { length: 256 }),
  discountType: mysqlEnum("discount_type", ["percent", "fixed"]).notNull(),
  percentOff: int("percent_off"),
  amountOffCents: int("amount_off_cents"),
  minPlacements: int("min_placements"),
  maxPlacements: int("max_placements"),
  termMonths: int("term_months"),
  active: boolean("active").default(true).notNull(),
  maxRedemptions: int("max_redemptions"),
  startsAt: timestamp("starts_at"),
  endsAt: timestamp("ends_at"),
  createdByUserId: int("created_by_user_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export const sponsorshipMetricsDaily = mysqlTable("sponsorship_metrics_daily", {
  id: int("id").autoincrement().primaryKey(),
  placementId: int("placement_id").notNull(),
  metricDate: timestamp("metric_date").notNull(),
  impressions: int("impressions").default(0).notNull(),
  clicks: int("clicks").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

/**
 * Daily counters only: no visitor, device, IP, session, or account identifier is
 * retained. This permits an administrator to compare hub-copy variants without
 * creating a visitor-level engagement profile.
 */
export const hubDescriptionExperimentMetrics = mysqlTable("hub_description_experiment_metrics", {
  id: int("id").autoincrement().primaryKey(),
  experimentKey: varchar("experiment_key", { length: 96 }).notNull(),
  variant: varchar("variant", { length: 32 }).notNull(),
  hubId: varchar("hub_id", { length: 64 }).notNull(),
  metricDate: varchar("metric_date", { length: 10 }).notNull(),
  impressions: int("impressions").default(0).notNull(),
  opens: int("opens").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({
  dailyVariantHubUnique: uniqueIndex("hub_description_experiment_daily_unique").on(table.experimentKey, table.variant, table.hubId, table.metricDate),
  experimentDateIdx: index("hub_description_experiment_date_idx").on(table.experimentKey, table.metricDate),
}));

/**
 * Administrative observability only for the Outrank intake. It stores no
 * authorization header, token, or raw article body; the receipt is sufficient
 * to distinguish a valid article delivery from a connectivity-only test.
 */
export const outrankDeliveryReceipts = mysqlTable("outrank_delivery_receipts", {
  id: int("id").autoincrement().primaryKey(),
  eventType: varchar("event_type", { length: 64 }).notNull(),
  articleSlugs: varchar("article_slugs", { length: 1024 }),
  articleCount: int("article_count").default(0).notNull(),
  outcome: mysqlEnum("outcome", ["accepted", "malformed", "manual_recovery"]).notNull(),
  summary: varchar("summary", { length: 512 }),
  receivedAt: timestamp("received_at").defaultNow().notNull(),
}, table => ({
  receivedAtIdx: index("outrank_delivery_receipts_received_at_idx").on(table.receivedAt),
}));

export type OutrankDeliveryReceipt = typeof outrankDeliveryReceipts.$inferSelect;

/**
 * Private Ability Village Story Studio intake. Consideration is NOT publication
 * consent. No connection to family_stories or Magazine release workflows.
 * Millisecond UTC timestamps are supplied by the server, not the client.
 * Nullable identity/format fields permit withdrawal to leave only a tombstone.
 */
export const storyStudioSubmissions = mysqlTable("story_studio_submissions", {
  id: varchar("id", { length: 36 }).primaryKey(),
  title: varchar("title", { length: 160 }).notNull(),
  content: text("content"),
  format: mysqlEnum("format", ["text", "audio", "video"]),
  displayName: varchar("display_name", { length: 80 }),
  identityPreference: mysqlEnum("identity_preference", ["first_name", "pseudonym", "anonymous"]),
  contactEmail: varchar("contact_email", { length: 320 }),
  topic: varchar("topic", { length: 64 }),
  consideration: boolean("consideration").default(false).notNull(),
  consentVersion: varchar("consent_version", { length: 64 }).default("story-studio-2026-11-24").notNull(),
  adultConfirmed: boolean("adult_confirmed").notNull(),
  reviewConsent: boolean("review_consent").notNull(),
  ownStoryConfirmed: boolean("own_story_confirmed").notNull(),
  reviewedStory: boolean("reviewed_story").notNull(),
  // Storage contains only authenticated ciphertext. Never a plaintext URL.
  mediaKey: text("media_key"),
  mediaMime: varchar("media_mime", { length: 80 }),
  mediaBytes: int("media_bytes"),
  wrappedMediaKey: text("wrapped_media_key"),
  withdrawalHash: varchar("withdrawal_hash", { length: 64 }).notNull(),
  status: mysqlEnum("status", ["received", "needs_follow_up", "ready_for_contact", "declined", "withdrawn"]).default("received").notNull(),
  adminNotes: text("admin_notes"),
  reviewedByUserId: int("reviewed_by_user_id"),
  createdAtMs: bigint("created_at_ms", { mode: "number" }).notNull(),
  updatedAtMs: bigint("updated_at_ms", { mode: "number" }).notNull(),
  reviewedAtMs: bigint("reviewed_at_ms", { mode: "number" }),
}, table => ({
  withdrawalHashUnique: uniqueIndex("story_studio_withdrawal_hash_unique").on(table.withdrawalHash),
  createdIdx: index("story_studio_created_idx").on(table.createdAtMs),
  emailCreatedIdx: index("story_studio_email_created_idx").on(table.contactEmail, table.createdAtMs),
}));
export type StoryStudioSubmission = typeof storyStudioSubmissions.$inferSelect;
export type InsertStoryStudioSubmission = typeof storyStudioSubmissions.$inferInsert;

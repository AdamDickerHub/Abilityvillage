CREATE TABLE `dentistry_review_candidates` (
	`id` int AUTO_INCREMENT NOT NULL,
	`intake_source` enum('firebase','manual') NOT NULL,
	`firebase_document_path` varchar(512),
	`record_type` enum('provider_facility','practice_facility') NOT NULL,
	`subject_name` varchar(512) NOT NULL,
	`normalized_subject_name` varchar(512) NOT NULL,
	`provider_name` varchar(512),
	`practice_name` varchar(512),
	`profession` varchar(128) NOT NULL DEFAULT 'Dentist',
	`facility_name` varchar(512),
	`facility_address` varchar(512),
	`facility_city` varchar(256),
	`facility_state` varchar(64) NOT NULL DEFAULT 'NY',
	`facility_zip` varchar(16) NOT NULL,
	`phone` varchar(64),
	`website` varchar(1024),
	`conditions` text,
	`insurance` text,
	`special_needs_status` enum('reported_yes','reported_no','not_mentioned','not_verified','requires_confirmation') NOT NULL DEFAULT 'not_verified',
	`insurance_status` enum('reported_yes','reported_no','not_mentioned','not_verified','requires_confirmation') NOT NULL DEFAULT 'not_verified',
	`new_patient_status` enum('reported_yes','reported_no','not_mentioned','not_verified','requires_confirmation') NOT NULL DEFAULT 'not_verified',
	`waitlist_status` enum('reported_yes','reported_no','not_mentioned','not_verified','requires_confirmation') NOT NULL DEFAULT 'not_verified',
	`hygienist_count` int,
	`hygienist_status` enum('reported_yes','reported_no','not_mentioned','not_verified','requires_confirmation') NOT NULL DEFAULT 'not_verified',
	`accessibility_status` enum('reported_yes','reported_no','not_mentioned','not_verified','requires_confirmation') NOT NULL DEFAULT 'not_verified',
	`sedation_status` enum('reported_yes','reported_no','not_mentioned','not_verified','requires_confirmation') NOT NULL DEFAULT 'not_verified',
	`hospital_privileges_status` enum('reported_yes','reported_no','not_mentioned','not_verified','requires_confirmation') NOT NULL DEFAULT 'not_verified',
	`record_status` enum('intake_only','needs_follow_up','substantiated_for_draft','not_substantiated','do_not_publish','ready_for_final_approval','published','unpublished') NOT NULL DEFAULT 'intake_only',
	`published_listing_id` int,
	`review_notes` text,
	`reviewed_by_user_id` int,
	`reviewed_at` timestamp,
	`final_approved_by_user_id` int,
	`final_approved_at` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `dentistry_review_candidates_id` PRIMARY KEY(`id`),
	CONSTRAINT `dentistry_review_subject_zip_unique` UNIQUE(`record_type`,`normalized_subject_name`,`facility_zip`),
	CONSTRAINT `dentistry_review_firebase_document_unique` UNIQUE(`firebase_document_path`),
	CONSTRAINT `dentistry_review_published_listing_unique` UNIQUE(`published_listing_id`)
);
--> statement-breakpoint
CREATE TABLE `dentistry_review_events` (
	`id` int AUTO_INCREMENT NOT NULL,
	`candidate_id` int NOT NULL,
	`evidence_id` int,
	`action` enum('intake_created','candidate_reviewed','evidence_reviewed','ready_for_final_approval','published','unpublished') NOT NULL,
	`actor_user_id` int NOT NULL,
	`details` text,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `dentistry_review_events_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `dentistry_review_evidence` (
	`id` int AUTO_INCREMENT NOT NULL,
	`candidate_id` int NOT NULL,
	`field_key` varchar(128) NOT NULL,
	`claim_value` text,
	`claim_scope` varchar(1024),
	`source_role` varchar(128) NOT NULL,
	`source_organization` varchar(512),
	`source_title` varchar(512),
	`source_url` varchar(1024) NOT NULL,
	`source_capture_url` varchar(1024),
	`source_last_updated_date` varchar(64),
	`selection_context` text,
	`verbatim_source_text` text,
	`public_label` varchar(1024),
	`evidence_status` enum('intake_only','needs_follow_up','substantiated_for_draft','not_substantiated','do_not_publish') NOT NULL DEFAULT 'intake_only',
	`source_checked_at` timestamp NOT NULL,
	`next_review_due` timestamp,
	`reviewer_notes` text,
	`reviewed_by_user_id` int,
	`reviewed_at` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `dentistry_review_evidence_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `dentistry_review_status_created_idx` ON `dentistry_review_candidates` (`record_status`,`created_at`);--> statement-breakpoint
CREATE INDEX `dentistry_review_state_zip_idx` ON `dentistry_review_candidates` (`facility_state`,`facility_zip`);--> statement-breakpoint
CREATE INDEX `dentistry_review_events_candidate_created_idx` ON `dentistry_review_events` (`candidate_id`,`created_at`);--> statement-breakpoint
CREATE INDEX `dentistry_review_evidence_candidate_field_idx` ON `dentistry_review_evidence` (`candidate_id`,`field_key`);--> statement-breakpoint
CREATE INDEX `dentistry_review_evidence_status_idx` ON `dentistry_review_evidence` (`evidence_status`);--> statement-breakpoint
CREATE INDEX `dentistry_review_evidence_checked_at_idx` ON `dentistry_review_evidence` (`source_checked_at`);
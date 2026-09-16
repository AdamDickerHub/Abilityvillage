CREATE TABLE `dental_access_professional_feedback` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(256) NOT NULL,
	`email` varchar(320) NOT NULL,
	`organization` varchar(256),
	`professional_role` enum('dentist','dental_hygienist','clinic','hospital_program','university_clinic','community_health_center','other') NOT NULL,
	`country` varchar(128),
	`state_province` varchar(128),
	`barriers` text NOT NULL,
	`support_needed` text,
	`listing_interest` boolean NOT NULL DEFAULT false,
	`status` enum('pending_review','reviewing','reviewed') NOT NULL DEFAULT 'pending_review',
	`editor_notes` text,
	`reviewed_by_user_id` int,
	`reviewed_at` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `dental_access_professional_feedback_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `dental_access_stories` (
	`id` int AUTO_INCREMENT NOT NULL,
	`first_name` varchar(128),
	`email` varchar(320) NOT NULL,
	`supporter_type` enum('individual','parent_or_caregiver','guardian','foster_family','dental_professional','dental_hygienist','healthcare_worker','advocate','other') NOT NULL,
	`country` varchar(128),
	`state_province` varchar(128),
	`story` text NOT NULL,
	`visibility_preference` enum('private','anonymous','first_name_only','public') NOT NULL,
	`contact_permission` boolean NOT NULL DEFAULT false,
	`status` enum('pending_review','reviewing','approved','not_approved') NOT NULL DEFAULT 'pending_review',
	`editor_notes` text,
	`reviewed_by_user_id` int,
	`reviewed_at` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `dental_access_stories_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `dental_petition_signatures` (
	`id` int AUTO_INCREMENT NOT NULL,
	`full_name` varchar(256) NOT NULL,
	`email` varchar(320) NOT NULL,
	`email_hash` varchar(64) NOT NULL,
	`supporter_type` enum('individual','family_or_caregiver','dental_professional','educator','healthcare_professional','advocate','community_member','other') NOT NULL,
	`country` varchar(128),
	`state_province` varchar(128),
	`consented_at` timestamp NOT NULL DEFAULT (now()),
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `dental_petition_signatures_id` PRIMARY KEY(`id`),
	CONSTRAINT `dental_petition_signatures_email_hash_unique` UNIQUE(`email_hash`)
);
--> statement-breakpoint
CREATE INDEX `dental_access_professional_feedback_status_created_idx` ON `dental_access_professional_feedback` (`status`,`created_at`);--> statement-breakpoint
CREATE INDEX `dental_access_stories_status_created_idx` ON `dental_access_stories` (`status`,`created_at`);--> statement-breakpoint
CREATE INDEX `dental_petition_signatures_created_idx` ON `dental_petition_signatures` (`created_at`);
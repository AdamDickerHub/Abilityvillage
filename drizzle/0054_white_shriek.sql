CREATE TABLE `directory_source_evidence` (
	`id` int AUTO_INCREMENT NOT NULL,
	`listing_id` int NOT NULL,
	`source_url` varchar(1024) NOT NULL,
	`source_title` varchar(512),
	`address_snapshot` varchar(512) NOT NULL,
	`reviewer_notes` text,
	`verified_by_user_id` int NOT NULL,
	`verified_at` timestamp NOT NULL DEFAULT (now()),
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `directory_source_evidence_id` PRIMARY KEY(`id`),
	CONSTRAINT `directory_source_evidence_listing_unique` UNIQUE(`listing_id`)
);
--> statement-breakpoint
ALTER TABLE `veterans_directory_submissions` ADD `military_branches` text NOT NULL;--> statement-breakpoint
ALTER TABLE `veterans_directory_submissions` ADD `service_eras` text NOT NULL;--> statement-breakpoint
ALTER TABLE `veterans_directory_submissions` ADD `benefit_categories` text NOT NULL;--> statement-breakpoint
ALTER TABLE `veterans_directory_submissions` ADD `published_listing_id` int;--> statement-breakpoint
ALTER TABLE `veterans_directory_submissions` ADD `published_at` timestamp;--> statement-breakpoint
ALTER TABLE `veterans_directory_submissions` ADD CONSTRAINT `veterans_directory_submissions_published_listing_unique` UNIQUE(`published_listing_id`);--> statement-breakpoint
CREATE INDEX `directory_source_evidence_verified_at_idx` ON `directory_source_evidence` (`verified_at`);
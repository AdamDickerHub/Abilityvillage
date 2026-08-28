CREATE TABLE `caregiver_medication_changes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`medication_name` varchar(180) NOT NULL,
	`change_type` varchar(32) NOT NULL,
	`previous_details` varchar(240),
	`new_details` varchar(240),
	`change_date` timestamp NOT NULL,
	`notes` text,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `caregiver_medication_changes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `caregiver_plan_share_links` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`plan_id` int NOT NULL,
	`token_hash` varchar(64) NOT NULL,
	`recipient_label` varchar(120),
	`expires_at` timestamp NOT NULL,
	`revoked_at` timestamp,
	`last_accessed_at` timestamp,
	`access_count` int NOT NULL DEFAULT 0,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `caregiver_plan_share_links_id` PRIMARY KEY(`id`),
	CONSTRAINT `caregiver_plan_share_links_token_unique` UNIQUE(`token_hash`)
);
--> statement-breakpoint
CREATE INDEX `caregiver_medication_changes_owner_created_idx` ON `caregiver_medication_changes` (`user_id`,`created_at`);--> statement-breakpoint
CREATE INDEX `caregiver_plan_share_links_owner_idx` ON `caregiver_plan_share_links` (`user_id`,`created_at`);
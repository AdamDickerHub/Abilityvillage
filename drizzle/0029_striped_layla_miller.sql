CREATE TABLE `global_discovery_candidates` (
	`id` int AUTO_INCREMENT NOT NULL,
	`region` varchar(64) NOT NULL,
	`country` varchar(128) NOT NULL,
	`subdivision` varchar(128),
	`candidate_type` enum('professional','organization') NOT NULL,
	`candidate_name` varchar(256) NOT NULL,
	`candidate_url` varchar(512) NOT NULL,
	`source_title` varchar(256) NOT NULL,
	`source_url` varchar(512) NOT NULL,
	`source_domain` varchar(256),
	`search_query` varchar(512) NOT NULL,
	`summary` text,
	`status` enum('pending_review','reviewed','dismissed') NOT NULL DEFAULT 'pending_review',
	`admin_notes` text,
	`reviewed_by_user_id` int,
	`reviewed_at` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `global_discovery_candidates_id` PRIMARY KEY(`id`),
	CONSTRAINT `global_discovery_candidates_candidate_url_unique` UNIQUE(`candidate_url`)
);
--> statement-breakpoint
CREATE INDEX `global_candidates_region_status_idx` ON `global_discovery_candidates` (`region`,`status`);--> statement-breakpoint
CREATE INDEX `global_candidates_country_status_idx` ON `global_discovery_candidates` (`country`,`status`);
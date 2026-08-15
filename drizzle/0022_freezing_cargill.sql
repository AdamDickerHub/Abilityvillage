CREATE TABLE `canadian_discovery_candidates` (
	`id` int AUTO_INCREMENT NOT NULL,
	`province_code` varchar(2) NOT NULL,
	`candidate_name` varchar(256) NOT NULL,
	`candidate_url` varchar(512) NOT NULL,
	`source_title` varchar(256) NOT NULL,
	`source_url` varchar(512) NOT NULL,
	`summary` text,
	`discovery_method` varchar(64) NOT NULL DEFAULT 'official_source_search',
	`status` enum('pending_review','reviewed','dismissed') NOT NULL DEFAULT 'pending_review',
	`admin_notes` text,
	`reviewed_by_user_id` int,
	`reviewed_at` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `canadian_discovery_candidates_id` PRIMARY KEY(`id`)
);

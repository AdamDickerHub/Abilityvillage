CREATE TABLE `client_crash_events` (
	`id` int AUTO_INCREMENT NOT NULL,
	`fingerprint` varchar(255) NOT NULL,
	`error_source` varchar(48) NOT NULL,
	`message` varchar(512) NOT NULL,
	`route` varchar(512) NOT NULL,
	`occurrence_count` int NOT NULL DEFAULT 1,
	`first_seen_at` timestamp NOT NULL DEFAULT (now()),
	`last_seen_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`acknowledged_at` timestamp,
	`acknowledged_by_user_id` int,
	CONSTRAINT `client_crash_events_id` PRIMARY KEY(`id`),
	CONSTRAINT `client_crash_events_fingerprint_unique` UNIQUE(`fingerprint`)
);
--> statement-breakpoint
CREATE INDEX `client_crash_events_last_seen_idx` ON `client_crash_events` (`last_seen_at`);--> statement-breakpoint
CREATE INDEX `client_crash_events_acknowledged_idx` ON `client_crash_events` (`acknowledged_at`);
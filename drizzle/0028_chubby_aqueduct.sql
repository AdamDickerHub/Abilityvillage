CREATE TABLE `download_events` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`resource_key` varchar(128) NOT NULL,
	`resource_label` varchar(256) NOT NULL,
	`source_path` varchar(512) NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `download_events_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `download_events_user_created_at_idx` ON `download_events` (`user_id`,`created_at`);--> statement-breakpoint
CREATE INDEX `download_events_resource_created_at_idx` ON `download_events` (`resource_key`,`created_at`);
CREATE TABLE `saved_directory_searches` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`label` varchar(160) NOT NULL,
	`query_string` text NOT NULL,
	`filters_json` text NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `saved_directory_searches_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `saved_directory_searches_user_idx` ON `saved_directory_searches` (`user_id`);
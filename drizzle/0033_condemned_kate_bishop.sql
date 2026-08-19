CREATE TABLE `outrank_delivery_receipts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`event_type` varchar(64) NOT NULL,
	`article_slugs` varchar(1024),
	`article_count` int NOT NULL DEFAULT 0,
	`outcome` enum('accepted','malformed','manual_recovery') NOT NULL,
	`summary` varchar(512),
	`received_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `outrank_delivery_receipts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `outrank_delivery_receipts_received_at_idx` ON `outrank_delivery_receipts` (`received_at`);
ALTER TABLE `search_queries` ADD `primaryResultHref` varchar(512);--> statement-breakpoint
ALTER TABLE `search_queries` ADD `resultTypes` varchar(256);--> statement-breakpoint
ALTER TABLE `search_queries` ADD `insightStatus` enum('new','reviewing','planned','addressed','not_actionable') DEFAULT 'new' NOT NULL;--> statement-breakpoint
ALTER TABLE `search_queries` ADD `adminNotes` text;--> statement-breakpoint
ALTER TABLE `search_queries` ADD `reviewedByUserId` int;--> statement-breakpoint
ALTER TABLE `search_queries` ADD `reviewedAt` timestamp;--> statement-breakpoint
ALTER TABLE `search_queries` ADD `retentionUntil` timestamp;
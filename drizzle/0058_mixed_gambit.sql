CREATE TABLE `one_pager_pathway_events` (
	`id` int AUTO_INCREMENT NOT NULL,
	`target` varchar(72) NOT NULL,
	`action` varchar(32) NOT NULL,
	`audience` varchar(32),
	`referral_source` varchar(48) NOT NULL DEFAULT 'direct',
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `one_pager_pathway_events_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `one_pager_pathway_events_created_at_idx` ON `one_pager_pathway_events` (`created_at`);--> statement-breakpoint
CREATE INDEX `one_pager_pathway_events_target_created_idx` ON `one_pager_pathway_events` (`target`,`created_at`);--> statement-breakpoint
CREATE INDEX `one_pager_pathway_events_audience_created_idx` ON `one_pager_pathway_events` (`audience`,`created_at`);
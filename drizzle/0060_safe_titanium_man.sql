CREATE TABLE `hub_task_pathway_events` (
	`id` int AUTO_INCREMENT NOT NULL,
	`hub_id` varchar(64) NOT NULL,
	`task_position` int NOT NULL,
	`action` varchar(32) NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `hub_task_pathway_events_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `hub_task_pathway_events_created_at_idx` ON `hub_task_pathway_events` (`created_at`);--> statement-breakpoint
CREATE INDEX `hub_task_pathway_events_hub_created_idx` ON `hub_task_pathway_events` (`hub_id`,`created_at`);--> statement-breakpoint
CREATE INDEX `hub_task_pathway_events_hub_task_created_idx` ON `hub_task_pathway_events` (`hub_id`,`task_position`,`created_at`);
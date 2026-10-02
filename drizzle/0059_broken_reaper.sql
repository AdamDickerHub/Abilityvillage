CREATE TABLE `one_pager_leads` (
	`id` int AUTO_INCREMENT NOT NULL,
	`audience` enum('families','veterans','professionals') NOT NULL,
	`name` varchar(128) NOT NULL,
	`email` varchar(320) NOT NULL,
	`organization` varchar(256),
	`message` text,
	`consented_at` timestamp NOT NULL,
	`status` enum('new','contacted','closed') NOT NULL DEFAULT 'new',
	`admin_notes` text,
	`reviewed_by_user_id` int,
	`reviewed_at` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `one_pager_leads_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `one_pager_leads_status_created_idx` ON `one_pager_leads` (`status`,`created_at`);--> statement-breakpoint
CREATE INDEX `one_pager_leads_audience_created_idx` ON `one_pager_leads` (`audience`,`created_at`);
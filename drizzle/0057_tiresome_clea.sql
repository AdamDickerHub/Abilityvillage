CREATE TABLE `site_announcements` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(160) NOT NULL,
	`message` varchar(600) NOT NULL,
	`cta_label` varchar(80),
	`cta_url` varchar(1024),
	`placement` enum('sitewide','homepage') NOT NULL DEFAULT 'sitewide',
	`audience` enum('all','signed_in','signed_out') NOT NULL DEFAULT 'all',
	`tone` enum('teal','blue','amber','rose') NOT NULL DEFAULT 'teal',
	`dismissible` boolean NOT NULL DEFAULT true,
	`status` enum('draft','published','archived') NOT NULL DEFAULT 'draft',
	`starts_at` timestamp,
	`ends_at` timestamp,
	`created_by_user_id` int NOT NULL,
	`updated_by_user_id` int NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `site_announcements_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `site_announcements_active_schedule_idx` ON `site_announcements` (`status`,`starts_at`,`ends_at`);--> statement-breakpoint
CREATE INDEX `site_announcements_updated_at_idx` ON `site_announcements` (`updated_at`);--> statement-breakpoint
INSERT INTO `site_announcements` (`title`, `message`, `cta_label`, `cta_url`, `placement`, `audience`, `tone`, `dismissible`, `status`, `created_by_user_id`, `updated_by_user_id`)
SELECT 'New: Dental Access petition', 'Help make inclusive dental care easier to find for children and adults with disabilities.', 'Read & sign', '/petiton_for_dental_care', 'homepage', 'all', 'amber', true, 'published', COALESCE((SELECT `id` FROM `users` WHERE `role` = 'admin' ORDER BY `id` LIMIT 1), 1), COALESCE((SELECT `id` FROM `users` WHERE `role` = 'admin' ORDER BY `id` LIMIT 1), 1)
WHERE NOT EXISTS (SELECT 1 FROM `site_announcements` WHERE `title` = 'New: Dental Access petition');

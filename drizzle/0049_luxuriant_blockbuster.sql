CREATE TABLE `automated_blog_writer_runs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`writer_id` int NOT NULL,
	`run_key` varchar(16) NOT NULL,
	`topic_key` varchar(96) NOT NULL,
	`status` enum('published','skipped','source_unavailable') NOT NULL,
	`article_slug` varchar(200),
	`summary` text NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `automated_blog_writer_runs_id` PRIMARY KEY(`id`),
	CONSTRAINT `automated_blog_writer_run_unique` UNIQUE(`writer_id`,`run_key`)
);
--> statement-breakpoint
CREATE TABLE `automated_blog_writers` (
	`id` int AUTO_INCREMENT NOT NULL,
	`schedule_cron_task_uid` varchar(65),
	`enabled` boolean NOT NULL DEFAULT true,
	`last_run_at` timestamp,
	`last_status` enum('not_run','published','skipped','source_unavailable','failed') NOT NULL DEFAULT 'not_run',
	`last_summary` text,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `automated_blog_writers_id` PRIMARY KEY(`id`),
	CONSTRAINT `automated_blog_writer_task_unique` UNIQUE(`schedule_cron_task_uid`)
);

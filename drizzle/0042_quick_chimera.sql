CREATE TABLE `foster_care_source_review_monitors` (
	`id` int AUTO_INCREMENT NOT NULL,
	`source_url` varchar(1024) NOT NULL,
	`source_name` varchar(256) NOT NULL,
	`expected_statistic` varchar(512) NOT NULL,
	`schedule_cron_task_uid` varchar(65),
	`last_checked_at` timestamp,
	`last_status` enum('not_checked','confirmed','needs_review','source_unavailable') NOT NULL DEFAULT 'not_checked',
	`last_summary` text,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `foster_care_source_review_monitors_id` PRIMARY KEY(`id`),
	CONSTRAINT `foster_care_source_review_task_unique` UNIQUE(`schedule_cron_task_uid`)
);
--> statement-breakpoint
CREATE TABLE `foster_care_source_review_runs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`monitor_id` int NOT NULL,
	`check_period` varchar(16) NOT NULL,
	`status` enum('confirmed','needs_review','source_unavailable') NOT NULL,
	`summary` text NOT NULL,
	`checked_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `foster_care_source_review_runs_id` PRIMARY KEY(`id`),
	CONSTRAINT `foster_care_source_review_period_unique` UNIQUE(`monitor_id`,`check_period`)
);

CREATE TABLE `content_reports` (
	`id` int AUTO_INCREMENT NOT NULL,
	`content_type` varchar(50) NOT NULL,
	`content_id` int NOT NULL,
	`reason` varchar(100) NOT NULL,
	`details` text,
	`reporter_ip` varchar(64),
	`status` enum('pending','reviewed','dismissed') NOT NULL DEFAULT 'pending',
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `content_reports_id` PRIMARY KEY(`id`)
);

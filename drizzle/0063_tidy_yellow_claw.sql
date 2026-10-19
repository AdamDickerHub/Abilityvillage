CREATE TABLE `member_signup_requests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(160) NOT NULL,
	`email` varchar(320) NOT NULL,
	`postal_code` varchar(20) NOT NULL,
	`street_address` varchar(512),
	`confirmation_token_hash` varchar(64),
	`confirmation_expires_at` timestamp,
	`email_confirmed_at` timestamp,
	`status` enum('awaiting_email_confirmation','ready_for_review','contacted','closed') NOT NULL DEFAULT 'awaiting_email_confirmation',
	`admin_notes` text,
	`reviewed_by_user_id` int,
	`reviewed_at` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `member_signup_requests_id` PRIMARY KEY(`id`),
	CONSTRAINT `member_signup_requests_email_unique` UNIQUE(`email`)
);
--> statement-breakpoint
CREATE INDEX `member_signup_requests_status_created_idx` ON `member_signup_requests` (`status`,`created_at`);
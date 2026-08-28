CREATE TABLE `volunteer_applications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(256) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(50),
	`country` varchar(128) NOT NULL,
	`state_province` varchar(128),
	`city` varchar(128),
	`interests` text NOT NULL,
	`availability` varchar(256) NOT NULL,
	`accessibility_notes` text,
	`experience` text,
	`message` text,
	`privacy_confirmed` boolean NOT NULL DEFAULT false,
	`status` enum('pending','approved','rejected') NOT NULL DEFAULT 'pending',
	`admin_notes` text,
	`reviewed_by_user_id` int,
	`reviewed_at` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `volunteer_applications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `volunteer_applications_status_created_idx` ON `volunteer_applications` (`status`,`created_at`);--> statement-breakpoint
CREATE INDEX `volunteer_applications_email_idx` ON `volunteer_applications` (`email`);
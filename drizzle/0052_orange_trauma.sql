CREATE TABLE `dental_petition_share_activity` (
	`id` int AUTO_INCREMENT NOT NULL,
	`action_type` enum('email','facebook','x','linkedin','copy_link','caption_copy','flyer_download') NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `dental_petition_share_activity_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `dental_petition_share_activity_action_created_idx` ON `dental_petition_share_activity` (`action_type`,`created_at`);
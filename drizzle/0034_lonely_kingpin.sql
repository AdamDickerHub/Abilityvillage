ALTER TABLE `community_answers` MODIFY COLUMN `status` enum('pending','approved','removed','rejected') NOT NULL DEFAULT 'pending';--> statement-breakpoint
ALTER TABLE `community_questions` MODIFY COLUMN `status` enum('pending','active','closed','removed','rejected') NOT NULL DEFAULT 'pending';--> statement-breakpoint
ALTER TABLE `events` MODIFY COLUMN `status` enum('upcoming','ongoing','past','cancelled','pending_review','rejected') NOT NULL DEFAULT 'pending_review';--> statement-breakpoint
ALTER TABLE `professional_reviews` MODIFY COLUMN `status` enum('pending','approved','removed','rejected') NOT NULL DEFAULT 'pending';--> statement-breakpoint
ALTER TABLE `community_answers` ADD `adminNotes` text;--> statement-breakpoint
ALTER TABLE `community_answers` ADD `reviewedByUserId` int;--> statement-breakpoint
ALTER TABLE `community_answers` ADD `reviewedAt` timestamp;--> statement-breakpoint
ALTER TABLE `community_questions` ADD `adminNotes` text;--> statement-breakpoint
ALTER TABLE `community_questions` ADD `reviewedByUserId` int;--> statement-breakpoint
ALTER TABLE `community_questions` ADD `reviewedAt` timestamp;--> statement-breakpoint
ALTER TABLE `events` ADD `submitterEmail` varchar(320);--> statement-breakpoint
ALTER TABLE `events` ADD `adminNotes` text;--> statement-breakpoint
ALTER TABLE `events` ADD `reviewedByUserId` int;--> statement-breakpoint
ALTER TABLE `events` ADD `reviewedAt` timestamp;--> statement-breakpoint
ALTER TABLE `professional_reviews` ADD `adminNotes` text;--> statement-breakpoint
ALTER TABLE `professional_reviews` ADD `reviewedByUserId` int;--> statement-breakpoint
ALTER TABLE `professional_reviews` ADD `reviewedAt` timestamp;

ALTER TABLE `community_questions` MODIFY COLUMN `status` enum('pending','active','closed','removed') NOT NULL DEFAULT 'pending';--> statement-breakpoint
ALTER TABLE `events` MODIFY COLUMN `status` enum('upcoming','ongoing','past','cancelled','pending_review') NOT NULL DEFAULT 'pending_review';--> statement-breakpoint
ALTER TABLE `professional_reviews` MODIFY COLUMN `status` enum('pending','approved','removed') NOT NULL DEFAULT 'pending';--> statement-breakpoint
ALTER TABLE `community_answers` ADD `status` enum('pending','approved','removed') DEFAULT 'pending' NOT NULL;
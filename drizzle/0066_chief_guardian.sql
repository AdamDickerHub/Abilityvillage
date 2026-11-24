CREATE TABLE `story_studio_submissions` (
	`id` varchar(36) NOT NULL,
	`title` varchar(160) NOT NULL,
	`content` text,
	`format` enum('text','audio','video'),
	`display_name` varchar(80),
	`identity_preference` enum('first_name','pseudonym','anonymous'),
	`contact_email` varchar(320),
	`topic` varchar(64),
	`consideration` boolean NOT NULL DEFAULT false,
	`consent_version` varchar(64) NOT NULL DEFAULT 'story-studio-2026-11-24',
	`adult_confirmed` boolean NOT NULL,
	`review_consent` boolean NOT NULL,
	`own_story_confirmed` boolean NOT NULL,
	`reviewed_story` boolean NOT NULL,
	`media_key` text,
	`media_mime` varchar(80),
	`media_bytes` int,
	`wrapped_media_key` text,
	`withdrawal_hash` varchar(64) NOT NULL,
	`status` enum('received','needs_follow_up','ready_for_contact','declined','withdrawn') NOT NULL DEFAULT 'received',
	`admin_notes` text,
	`reviewed_by_user_id` int,
	`created_at_ms` bigint NOT NULL,
	`updated_at_ms` bigint NOT NULL,
	`reviewed_at_ms` bigint,
	CONSTRAINT `story_studio_submissions_id` PRIMARY KEY(`id`),
	CONSTRAINT `story_studio_withdrawal_hash_unique` UNIQUE(`withdrawal_hash`)
);
--> statement-breakpoint
CREATE INDEX `story_studio_created_idx` ON `story_studio_submissions` (`created_at_ms`);--> statement-breakpoint
CREATE INDEX `story_studio_email_created_idx` ON `story_studio_submissions` (`contact_email`,`created_at_ms`);
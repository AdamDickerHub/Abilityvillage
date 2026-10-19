CREATE TABLE `magazine_editorial_consents` (
	`id` int AUTO_INCREMENT NOT NULL,
	`intake_id` int NOT NULL,
	`consent_type` enum('guardian_editorial_review','guardian_publication','contributor_publication','featured_subject_publication','media_release','withdrawal_request') NOT NULL,
	`affirmed` boolean NOT NULL DEFAULT true,
	`private_source_note` text NOT NULL,
	`recorded_by_user_id` int NOT NULL,
	`recorded_at` timestamp NOT NULL DEFAULT (now()),
	`withdrawn_at` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `magazine_editorial_consents_id` PRIMARY KEY(`id`),
	CONSTRAINT `magazine_editorial_consents_intake_type_unique` UNIQUE(`intake_id`,`consent_type`)
);
--> statement-breakpoint
CREATE TABLE `magazine_editorial_intake` (
	`id` int AUTO_INCREMENT NOT NULL,
	`issue_key` varchar(128) NOT NULL,
	`section` enum('santas_corner','across_the_miles','veteran_voices','heroes_among_us','we_remember','prevention_resource') NOT NULL,
	`submission_kind` enum('internal_pitch','guardian_submission','veteran_submission','military_family_submission','nomination','remembrance','holiday_greeting') NOT NULL,
	`contributor_name` varchar(256) NOT NULL,
	`contributor_email` varchar(320) NOT NULL,
	`contributor_relationship` varchar(256),
	`proposed_display_name` varchar(128),
	`content_summary` text NOT NULL,
	`source_material_reference` varchar(1024),
	`media_reference` varchar(1024),
	`contains_child_material` boolean NOT NULL DEFAULT false,
	`contains_active_duty_information` boolean NOT NULL DEFAULT false,
	`contains_remembrance_material` boolean NOT NULL DEFAULT false,
	`requires_consent_review` boolean NOT NULL DEFAULT false,
	`requires_opsec_review` boolean NOT NULL DEFAULT false,
	`requires_safety_review` boolean NOT NULL DEFAULT false,
	`consent_review_completed_at` timestamp,
	`opsec_review_completed_at` timestamp,
	`safety_review_completed_at` timestamp,
	`status` enum('received','consent_review','opsec_review','safety_review','editorial_review','fact_quote_check','final_approval','scheduled','published','declined_removed') NOT NULL DEFAULT 'received',
	`private_editor_notes` text,
	`created_by_user_id` int NOT NULL,
	`reviewed_by_user_id` int,
	`reviewed_at` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `magazine_editorial_intake_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `magazine_editorial_consents_intake_idx` ON `magazine_editorial_consents` (`intake_id`);--> statement-breakpoint
CREATE INDEX `magazine_editorial_intake_issue_status_created_idx` ON `magazine_editorial_intake` (`issue_key`,`status`,`created_at`);--> statement-breakpoint
CREATE INDEX `magazine_editorial_intake_created_by_idx` ON `magazine_editorial_intake` (`created_by_user_id`);
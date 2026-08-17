CREATE TABLE `sponsor_profiles` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`organization_name` varchar(256) NOT NULL,
	`contact_name` varchar(256) NOT NULL,
	`contact_email` varchar(320) NOT NULL,
	`phone` varchar(64),
	`website_url` varchar(1024),
	`country` varchar(128),
	`description` text,
	`logo_url` varchar(1024),
	`logo_storage_key` varchar(512),
	`status` enum('draft','pending_review','approved','rejected','suspended') NOT NULL DEFAULT 'draft',
	`terms_accepted_at` timestamp,
	`approved_by_user_id` int,
	`approved_at` timestamp,
	`admin_notes` text,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `sponsor_profiles_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `sponsorship_campaigns` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sponsor_profile_id` int NOT NULL,
	`user_id` int NOT NULL,
	`name` varchar(256) NOT NULL,
	`status` enum('draft','pending_payment','purchased','pending_approval','approved','rejected','active','paused','expired','cancelled') NOT NULL DEFAULT 'draft',
	`requested_start_at` timestamp,
	`requested_end_at` timestamp,
	`quote_cents` int NOT NULL,
	`currency` varchar(3) NOT NULL DEFAULT 'usd',
	`discount_code` varchar(64),
	`stripe_customer_id` varchar(256),
	`stripe_checkout_session_id` varchar(256),
	`stripe_payment_intent_id` varchar(256),
	`terms_accepted_at` timestamp,
	`submitted_at` timestamp,
	`reviewed_by_user_id` int,
	`reviewed_at` timestamp,
	`admin_notes` text,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `sponsorship_campaigns_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `sponsorship_discounts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`code` varchar(64) NOT NULL,
	`description` varchar(256),
	`discount_type` enum('percent','fixed') NOT NULL,
	`percent_off` int,
	`amount_off_cents` int,
	`active` boolean NOT NULL DEFAULT true,
	`max_redemptions` int,
	`starts_at` timestamp,
	`ends_at` timestamp,
	`created_by_user_id` int,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `sponsorship_discounts_id` PRIMARY KEY(`id`),
	CONSTRAINT `sponsorship_discounts_code_unique` UNIQUE(`code`)
);
--> statement-breakpoint
CREATE TABLE `sponsorship_inventory` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` varchar(256) NOT NULL,
	`label` varchar(256) NOT NULL,
	`description` text,
	`tier` enum('A','B','C') NOT NULL DEFAULT 'C',
	`inventory_type` enum('sitewide','landing_page','hub','condition','guide','crisis_resource','directory','directory_category','geographic','resource','tool') NOT NULL,
	`placement_type` enum('presented_by','supporting_partner','end_of_guide','sidebar','featured_resource','category_sponsor','hub_sponsor','site_sponsor') NOT NULL,
	`target_path` varchar(512) NOT NULL,
	`page_type` varchar(128) NOT NULL,
	`section_key` varchar(128),
	`condition_key` varchar(128),
	`category_key` varchar(128),
	`country` varchar(128),
	`subdivision` varchar(128),
	`city` varchar(128),
	`sensitive` boolean NOT NULL DEFAULT false,
	`enabled` boolean NOT NULL DEFAULT true,
	`max_sponsors` int NOT NULL DEFAULT 1,
	`duration_days` int NOT NULL DEFAULT 30,
	`price_cents` int NOT NULL,
	`currency` varchar(3) NOT NULL DEFAULT 'usd',
	`configuration` text,
	`created_by_user_id` int,
	`updated_by_user_id` int,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `sponsorship_inventory_id` PRIMARY KEY(`id`),
	CONSTRAINT `sponsorship_inventory_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `sponsorship_metrics_daily` (
	`id` int AUTO_INCREMENT NOT NULL,
	`placement_id` int NOT NULL,
	`metric_date` timestamp NOT NULL,
	`impressions` int NOT NULL DEFAULT 0,
	`clicks` int NOT NULL DEFAULT 0,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `sponsorship_metrics_daily_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `sponsorship_placements` (
	`id` int AUTO_INCREMENT NOT NULL,
	`campaign_id` int NOT NULL,
	`inventory_id` int NOT NULL,
	`status` enum('draft','pending_approval','approved','rejected','active','expired','cancelled') NOT NULL DEFAULT 'draft',
	`headline` varchar(160),
	`short_description` varchar(320),
	`cta_label` varchar(80),
	`destination_url` varchar(1024),
	`creative_url` varchar(1024),
	`creative_storage_key` varchar(512),
	`start_at` timestamp,
	`end_at` timestamp,
	`approved_by_user_id` int,
	`approved_at` timestamp,
	`admin_notes` text,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `sponsorship_placements_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `sponsor_profiles_user_status_idx` ON `sponsor_profiles` (`user_id`,`status`);--> statement-breakpoint
CREATE INDEX `sponsor_profiles_status_idx` ON `sponsor_profiles` (`status`);--> statement-breakpoint
CREATE INDEX `sponsorship_campaigns_user_status_idx` ON `sponsorship_campaigns` (`user_id`,`status`);--> statement-breakpoint
CREATE INDEX `sponsorship_campaigns_profile_status_idx` ON `sponsorship_campaigns` (`sponsor_profile_id`,`status`);--> statement-breakpoint
CREATE INDEX `sponsorship_campaigns_approval_idx` ON `sponsorship_campaigns` (`status`,`submitted_at`);--> statement-breakpoint
CREATE INDEX `sponsorship_inventory_target_placement_idx` ON `sponsorship_inventory` (`target_path`,`placement_type`);--> statement-breakpoint
CREATE INDEX `sponsorship_inventory_type_enabled_idx` ON `sponsorship_inventory` (`inventory_type`,`enabled`);--> statement-breakpoint
CREATE INDEX `sponsorship_inventory_geographic_idx` ON `sponsorship_inventory` (`country`,`subdivision`,`city`);--> statement-breakpoint
CREATE INDEX `sponsorship_metrics_placement_date_idx` ON `sponsorship_metrics_daily` (`placement_id`,`metric_date`);--> statement-breakpoint
CREATE INDEX `sponsorship_placements_inventory_status_dates_idx` ON `sponsorship_placements` (`inventory_id`,`status`,`start_at`,`end_at`);--> statement-breakpoint
CREATE INDEX `sponsorship_placements_campaign_status_idx` ON `sponsorship_placements` (`campaign_id`,`status`);
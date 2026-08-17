ALTER TABLE `sponsorship_campaigns` ADD `discount_cents` int DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `sponsorship_campaigns` ADD `billing_months` int DEFAULT 1 NOT NULL;
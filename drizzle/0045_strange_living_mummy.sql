CREATE TABLE `caregiver_starting_plans` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`situation` varchar(64),
	`concerns_json` text NOT NULL,
	`support_need` varchar(64),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `caregiver_starting_plans_id` PRIMARY KEY(`id`),
	CONSTRAINT `caregiver_starting_plans_user_unique` UNIQUE(`user_id`)
);

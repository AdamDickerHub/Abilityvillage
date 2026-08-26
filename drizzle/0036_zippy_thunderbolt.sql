CREATE TABLE `user_location_preferences` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`country_code` varchar(2) NOT NULL,
	`postal_code` varchar(20) NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_location_preferences_id` PRIMARY KEY(`id`),
	CONSTRAINT `user_location_preferences_user_unique` UNIQUE(`user_id`)
);

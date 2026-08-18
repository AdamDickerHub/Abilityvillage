CREATE TABLE `saved_hub_resources` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`hubKey` varchar(96) NOT NULL,
	`resourceIndex` int NOT NULL,
	`resourceTitle` varchar(256) NOT NULL,
	`resourceKind` enum('book','item') NOT NULL,
	`resourceUrl` varchar(768) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `saved_hub_resources_id` PRIMARY KEY(`id`),
	CONSTRAINT `saved_hub_resources_user_hub_resource_unique` UNIQUE(`userId`,`hubKey`,`resourceIndex`)
);
--> statement-breakpoint
CREATE TABLE `user_hub_activity` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`hubKey` varchar(96) NOT NULL,
	`visitedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_hub_activity_id` PRIMARY KEY(`id`),
	CONSTRAINT `user_hub_activity_user_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
CREATE INDEX `saved_hub_resources_user_created_at_idx` ON `saved_hub_resources` (`userId`,`createdAt`);--> statement-breakpoint
CREATE INDEX `user_hub_activity_visited_at_idx` ON `user_hub_activity` (`visitedAt`);
CREATE TABLE `cms_editor_permissions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`scopes` text NOT NULL,
	`updatedByUserId` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cms_editor_permissions_id` PRIMARY KEY(`id`),
	CONSTRAINT `cms_editor_permissions_userId_unique` UNIQUE(`userId`)
);

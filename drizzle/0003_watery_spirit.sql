CREATE TABLE `saved_listings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`listingId` varchar(256) NOT NULL,
	`listingType` enum('directory','blog','organization') NOT NULL DEFAULT 'directory',
	`listingName` varchar(512),
	`listingUrl` varchar(512),
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `saved_listings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `blog_posts` MODIFY COLUMN `author` varchar(128) DEFAULT 'Special Needs Directory Team';
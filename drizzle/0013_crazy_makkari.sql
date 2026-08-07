CREATE TABLE `professional_reviews` (
	`id` int AUTO_INCREMENT NOT NULL,
	`listingId` varchar(256) NOT NULL,
	`userId` int,
	`reviewerName` varchar(128) NOT NULL DEFAULT 'Anonymous',
	`reviewerRole` varchar(64),
	`rating` int NOT NULL,
	`title` varchar(256),
	`body` text NOT NULL,
	`helpfulCount` int NOT NULL DEFAULT 0,
	`verified` boolean NOT NULL DEFAULT false,
	`status` enum('pending','approved','removed') NOT NULL DEFAULT 'approved',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `professional_reviews_id` PRIMARY KEY(`id`)
);

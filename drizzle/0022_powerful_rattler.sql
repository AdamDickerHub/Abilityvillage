CREATE TABLE `directory_listing_reviews` (
	`id` int AUTO_INCREMENT NOT NULL,
	`listingId` int NOT NULL,
	`condition` varchar(256) NOT NULL,
	`previousType` varchar(128),
	`newType` varchar(128) NOT NULL,
	`reason` text NOT NULL,
	`reviewedBy` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `directory_listing_reviews_id` PRIMARY KEY(`id`)
);

CREATE TABLE `claim_requests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`listingId` varchar(256) NOT NULL,
	`listingName` varchar(512) NOT NULL,
	`name` varchar(256) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(32),
	`title` varchar(128),
	`organization` varchar(256),
	`proofType` enum('website','license','document','other') NOT NULL,
	`proofValue` text NOT NULL,
	`proofDocUrl` varchar(512),
	`proofDocKey` varchar(512),
	`message` text,
	`status` enum('pending','approved','rejected') NOT NULL DEFAULT 'pending',
	`adminNotes` text,
	`reviewedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `claim_requests_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `newsletter_subscribers` (
	`id` int AUTO_INCREMENT NOT NULL,
	`email` varchar(320) NOT NULL,
	`name` varchar(256),
	`region` enum('all','usa','canada','uk','europe','australia') DEFAULT 'all',
	`confirmed` boolean NOT NULL DEFAULT false,
	`confirmToken` varchar(128),
	`unsubscribeToken` varchar(128),
	`subscribedAt` timestamp NOT NULL DEFAULT (now()),
	`confirmedAt` timestamp,
	`unsubscribedAt` timestamp,
	CONSTRAINT `newsletter_subscribers_id` PRIMARY KEY(`id`),
	CONSTRAINT `newsletter_subscribers_email_unique` UNIQUE(`email`)
);

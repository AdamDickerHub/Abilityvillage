CREATE TABLE `employment_opportunities` (
	`id` int AUTO_INCREMENT NOT NULL,
	`organizationName` varchar(256) NOT NULL,
	`title` varchar(256) NOT NULL,
	`description` text NOT NULL,
	`industry` varchar(128),
	`workArrangement` enum('on_site','hybrid','remote','flexible') NOT NULL,
	`country` varchar(128) NOT NULL,
	`stateOrProvince` varchar(128),
	`city` varchar(128),
	`applyUrl` varchar(1024) NOT NULL,
	`submitterName` varchar(128) NOT NULL,
	`submitterEmail` varchar(320) NOT NULL,
	`expiresAt` varchar(32) NOT NULL,
	`status` enum('pending_review','approved','rejected','expired') NOT NULL DEFAULT 'pending_review',
	`adminNotes` text,
	`reviewedByUserId` int,
	`reviewedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `employment_opportunities_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `family_stories` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(256) NOT NULL,
	`content` text NOT NULL,
	`authorRole` enum('parent','self_advocate','caregiver','sibling','professional','other') NOT NULL,
	`displayName` varchar(128) NOT NULL,
	`identityPreference` enum('first_name','pseudonym','anonymous') NOT NULL,
	`contactEmail` varchar(320) NOT NULL,
	`condition` varchar(128),
	`lifeStage` varchar(128),
	`region` varchar(128),
	`photoPermission` boolean NOT NULL DEFAULT false,
	`publicationConsent` boolean NOT NULL,
	`status` enum('pending_review','approved','rejected','removed') NOT NULL DEFAULT 'pending_review',
	`adminNotes` text,
	`reviewedByUserId` int,
	`reviewedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `family_stories_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `story_removal_requests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`storyId` int NOT NULL,
	`requesterEmail` varchar(320) NOT NULL,
	`reason` text NOT NULL,
	`status` enum('pending_review','completed','rejected') NOT NULL DEFAULT 'pending_review',
	`reviewedByUserId` int,
	`reviewedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `story_removal_requests_id` PRIMARY KEY(`id`)
);

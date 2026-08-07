CREATE TABLE `community_answers` (
	`id` int AUTO_INCREMENT NOT NULL,
	`questionId` int NOT NULL,
	`userId` int,
	`authorName` varchar(128) NOT NULL DEFAULT 'Anonymous',
	`body` text NOT NULL,
	`upvotes` int NOT NULL DEFAULT 0,
	`isAccepted` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `community_answers_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `community_questions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`authorName` varchar(128) NOT NULL DEFAULT 'Anonymous',
	`title` varchar(512) NOT NULL,
	`body` text NOT NULL,
	`conditionTag` varchar(128),
	`region` varchar(64),
	`roleTag` varchar(64),
	`upvotes` int NOT NULL DEFAULT 0,
	`answerCount` int NOT NULL DEFAULT 0,
	`pinned` boolean NOT NULL DEFAULT false,
	`status` enum('active','closed','removed') NOT NULL DEFAULT 'active',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `community_questions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `community_upvotes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`targetType` enum('question','answer') NOT NULL,
	`targetId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `community_upvotes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `feature_requests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(256) NOT NULL,
	`description` text NOT NULL,
	`category` varchar(64) NOT NULL DEFAULT 'general',
	`priority` varchar(16) NOT NULL DEFAULT 'medium',
	`status` varchar(32) NOT NULL DEFAULT 'new',
	`submitter_name` varchar(256),
	`submitter_email` varchar(320),
	`votes` int NOT NULL DEFAULT 0,
	`admin_notes` text,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `feature_requests_id` PRIMARY KEY(`id`)
);

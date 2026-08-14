CREATE TABLE `condition_monitor_checks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`runId` int NOT NULL,
	`conditionSlug` varchar(160) NOT NULL,
	`conditionName` varchar(256) NOT NULL,
	`status` enum('passed','failed') NOT NULL,
	`professionalMatches` int NOT NULL DEFAULT 0,
	`coverageGap` boolean NOT NULL DEFAULT false,
	`detail` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `condition_monitor_checks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `condition_monitor_runs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`trigger` enum('manual','scheduled') NOT NULL,
	`status` enum('running','passed','failed') NOT NULL DEFAULT 'running',
	`totalConditions` int NOT NULL DEFAULT 0,
	`passedConditions` int NOT NULL DEFAULT 0,
	`failedConditions` int NOT NULL DEFAULT 0,
	`coverageGapConditions` int NOT NULL DEFAULT 0,
	`scheduleCronTaskUid` varchar(65),
	`summary` text,
	`error` text,
	`startedAt` timestamp NOT NULL DEFAULT (now()),
	`completedAt` timestamp,
	CONSTRAINT `condition_monitor_runs_id` PRIMARY KEY(`id`)
);

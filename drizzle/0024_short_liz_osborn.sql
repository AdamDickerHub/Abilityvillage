CREATE TABLE `condition_monitor_settings` (
	`id` int NOT NULL,
	`enabled` boolean NOT NULL DEFAULT true,
	`cronExpression` varchar(64) NOT NULL DEFAULT '0 0 8 * * 0',
	`scheduleCronTaskUid` varchar(65),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `condition_monitor_settings_id` PRIMARY KEY(`id`)
);

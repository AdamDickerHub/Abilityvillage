CREATE TABLE `hub_description_experiment_metrics` (
	`id` int AUTO_INCREMENT NOT NULL,
	`experiment_key` varchar(96) NOT NULL,
	`variant` varchar(32) NOT NULL,
	`hub_id` varchar(64) NOT NULL,
	`metric_date` varchar(10) NOT NULL,
	`impressions` int NOT NULL DEFAULT 0,
	`opens` int NOT NULL DEFAULT 0,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `hub_description_experiment_metrics_id` PRIMARY KEY(`id`),
	CONSTRAINT `hub_description_experiment_daily_unique` UNIQUE(`experiment_key`,`variant`,`hub_id`,`metric_date`)
);
--> statement-breakpoint
CREATE INDEX `hub_description_experiment_date_idx` ON `hub_description_experiment_metrics` (`experiment_key`,`metric_date`);

CREATE TABLE `public_page_view_daily` (
	`metric_date` varchar(10) NOT NULL,
	`page_surface` enum('home','support_hubs','hub_root') NOT NULL,
	`hub_id` varchar(64) NOT NULL DEFAULT '',
	`view_count` int NOT NULL DEFAULT 0,
	CONSTRAINT `page_view_daily_day_surface_hub_unique` UNIQUE(`metric_date`,`page_surface`,`hub_id`)
);

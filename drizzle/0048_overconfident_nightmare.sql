ALTER TABLE `directory_listings` ADD `coordinateSource` varchar(64);--> statement-breakpoint
ALTER TABLE `directory_listings` ADD `coordinateAddress` varchar(512);--> statement-breakpoint
ALTER TABLE `directory_listings` ADD `coordinatesVerifiedAt` timestamp;
CREATE TABLE `search_queries` (
	`id` int AUTO_INCREMENT NOT NULL,
	`query` text NOT NULL,
	`queryNormalized` varchar(512) NOT NULL,
	`sourcePage` varchar(128) DEFAULT 'home',
	`responseSummary` text,
	`resultCount` int DEFAULT 0,
	`userId` int,
	`userRegion` varchar(64),
	`sessionId` varchar(128),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `search_queries_id` PRIMARY KEY(`id`)
);

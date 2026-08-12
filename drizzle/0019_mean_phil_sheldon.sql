CREATE TABLE `cms_affiliate_links` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(256) NOT NULL,
	`destinationUrl` varchar(1024) NOT NULL,
	`affiliateUrl` varchar(1024) NOT NULL,
	`network` varchar(128),
	`campaign` varchar(128),
	`active` boolean NOT NULL DEFAULT true,
	`notes` text,
	`updatedByUserId` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cms_affiliate_links_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `cms_media` (
	`id` int AUTO_INCREMENT NOT NULL,
	`filename` varchar(512) NOT NULL,
	`storageKey` varchar(512) NOT NULL,
	`url` varchar(1024) NOT NULL,
	`mimeType` varchar(128) NOT NULL,
	`sizeBytes` int,
	`folder` varchar(128) NOT NULL DEFAULT 'general',
	`altText` varchar(512),
	`caption` text,
	`description` text,
	`uploadedByUserId` int,
	`deletedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cms_media_id` PRIMARY KEY(`id`),
	CONSTRAINT `cms_media_storageKey_unique` UNIQUE(`storageKey`)
);
--> statement-breakpoint
CREATE TABLE `cms_navigation_items` (
	`id` int AUTO_INCREMENT NOT NULL,
	`menu` enum('main','footer','utility') NOT NULL,
	`parentId` int,
	`label` varchar(128) NOT NULL,
	`href` varchar(512) NOT NULL,
	`pageId` int,
	`sortOrder` int NOT NULL DEFAULT 0,
	`visible` boolean NOT NULL DEFAULT true,
	`external` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cms_navigation_items_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `cms_page_sections` (
	`id` int AUTO_INCREMENT NOT NULL,
	`pageId` int NOT NULL,
	`sectionType` enum('hero','text','rich_text','image','image_text','video','cta','cards','features','comparison','faq','statistics','logo_grid','team','blog_feed','resources','form','newsletter','contact','embed') NOT NULL,
	`sortOrder` int NOT NULL DEFAULT 0,
	`visible` boolean NOT NULL DEFAULT true,
	`data` text NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cms_page_sections_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `cms_pages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(256) NOT NULL,
	`slug` varchar(256) NOT NULL,
	`template` varchar(64) NOT NULL DEFAULT 'standard',
	`status` enum('draft','review','published','scheduled','archived','deleted') NOT NULL DEFAULT 'draft',
	`seoTitle` varchar(160),
	`metaDescription` varchar(320),
	`canonicalUrl` varchar(512),
	`indexable` boolean NOT NULL DEFAULT true,
	`followLinks` boolean NOT NULL DEFAULT true,
	`ogTitle` varchar(160),
	`ogDescription` varchar(320),
	`socialImage` varchar(1024),
	`schemaType` varchar(64) DEFAULT 'WebPage',
	`customSchema` text,
	`breadcrumbEnabled` boolean NOT NULL DEFAULT true,
	`authorUserId` int,
	`publishedAt` timestamp,
	`scheduledAt` timestamp,
	`deletedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cms_pages_id` PRIMARY KEY(`id`),
	CONSTRAINT `cms_pages_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `cms_redirects` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sourcePath` varchar(512) NOT NULL,
	`destinationPath` varchar(512) NOT NULL,
	`statusCode` enum('301','302') NOT NULL DEFAULT '301',
	`active` boolean NOT NULL DEFAULT true,
	`createdByUserId` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cms_redirects_id` PRIMARY KEY(`id`),
	CONSTRAINT `cms_redirects_sourcePath_unique` UNIQUE(`sourcePath`)
);
--> statement-breakpoint
CREATE TABLE `cms_revisions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`entityType` varchar(64) NOT NULL,
	`entityId` varchar(128) NOT NULL,
	`action` enum('created','updated','published','unpublished','scheduled','deleted','restored') NOT NULL,
	`snapshot` text NOT NULL,
	`changedByUserId` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `cms_revisions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `cms_settings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`settingKey` varchar(128) NOT NULL,
	`settingGroup` varchar(64) NOT NULL DEFAULT 'general',
	`label` varchar(256) NOT NULL,
	`value` text NOT NULL,
	`updatedByUserId` int,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cms_settings_id` PRIMARY KEY(`id`),
	CONSTRAINT `cms_settings_settingKey_unique` UNIQUE(`settingKey`)
);
--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('user','author','editor','admin') NOT NULL DEFAULT 'user';

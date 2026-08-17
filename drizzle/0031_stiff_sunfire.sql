CREATE TABLE `fundraising_campaigns` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` varchar(128) NOT NULL,
	`name` varchar(256) NOT NULL,
	`description` text NOT NULL,
	`goalCents` int,
	`providerCampaignId` varchar(255),
	`providerCampaignUrl` varchar(1024),
	`donationEmbedUrl` varchar(1024),
	`campaignKind` enum('general','monthly','peer_to_peer','tribute','corporate') NOT NULL DEFAULT 'general',
	`active` boolean NOT NULL DEFAULT true,
	`showPublicProgress` boolean NOT NULL DEFAULT false,
	`sortOrder` int NOT NULL DEFAULT 0,
	`updatedByUserId` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `fundraising_campaigns_id` PRIMARY KEY(`id`),
	CONSTRAINT `fundraising_campaigns_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `fundraising_designations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` varchar(128) NOT NULL,
	`name` varchar(256) NOT NULL,
	`description` text,
	`active` boolean NOT NULL DEFAULT true,
	`sortOrder` int NOT NULL DEFAULT 0,
	`updatedByUserId` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `fundraising_designations_id` PRIMARY KEY(`id`),
	CONSTRAINT `fundraising_designations_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `fundraising_monthly_levels` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(128) NOT NULL,
	`monthlyAmountCents` int NOT NULL,
	`description` text NOT NULL,
	`sortOrder` int NOT NULL DEFAULT 0,
	`active` boolean NOT NULL DEFAULT true,
	`updatedByUserId` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `fundraising_monthly_levels_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `fundraising_provider_settings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`provider` enum('pending','gofundme_pro') NOT NULL DEFAULT 'pending',
	`defaultCampaignId` int,
	`monthlyCampaignId` int,
	`peerToPeerCampaignId` int,
	`tributeCampaignId` int,
	`corporateCampaignId` int,
	`legalDisclosure` text,
	`autoApproveVillageWall` boolean NOT NULL DEFAULT false,
	`updatedByUserId` int,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `fundraising_provider_settings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `fundraising_resource_ctas` (
	`id` int AUTO_INCREMENT NOT NULL,
	`pagePath` varchar(512) NOT NULL,
	`headline` varchar(256) NOT NULL,
	`body` text NOT NULL,
	`suggestedAmountCents` int NOT NULL DEFAULT 2500,
	`designationId` int,
	`campaignId` int,
	`placement` enum('after_content','sidebar','footer') NOT NULL DEFAULT 'after_content',
	`active` boolean NOT NULL DEFAULT false,
	`updatedByUserId` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `fundraising_resource_ctas_id` PRIMARY KEY(`id`),
	CONSTRAINT `fundraising_resource_ctas_pagePath_unique` UNIQUE(`pagePath`)
);
--> statement-breakpoint
CREATE TABLE `fundraising_webhook_events` (
	`id` int AUTO_INCREMENT NOT NULL,
	`providerEventId` varchar(255) NOT NULL,
	`providerEventType` varchar(128) NOT NULL,
	`status` enum('received','processed','ignored','failed') NOT NULL DEFAULT 'received',
	`receivedAt` timestamp NOT NULL DEFAULT (now()),
	`processedAt` timestamp,
	`errorMessage` text,
	CONSTRAINT `fundraising_webhook_events_id` PRIMARY KEY(`id`),
	CONSTRAINT `fundraising_webhook_events_providerEventId_unique` UNIQUE(`providerEventId`)
);
--> statement-breakpoint
CREATE TABLE `village_wall_entries` (
	`id` int AUTO_INCREMENT NOT NULL,
	`externalDonorId` varchar(255),
	`externalTransactionId` varchar(255),
	`campaignId` int,
	`donorDisplayName` varchar(256),
	`organizationOrFamilyName` varchar(256),
	`donorLevel` varchar(128),
	`designationId` int,
	`tributeType` varchar(128),
	`honoreeName` varchar(256),
	`publicMessage` text,
	`fundraiserName` varchar(256),
	`displayPermission` boolean NOT NULL DEFAULT false,
	`anonymous` boolean NOT NULL DEFAULT false,
	`featured` boolean NOT NULL DEFAULT false,
	`status` enum('pending','approved','rejected','hidden') NOT NULL DEFAULT 'pending',
	`decisionNote` text,
	`donationDate` timestamp,
	`approvedByUserId` int,
	`approvedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `village_wall_entries_id` PRIMARY KEY(`id`)
);

CREATE TABLE `family_profiles` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`personName` varchar(256) NOT NULL,
	`personDob` varchar(32),
	`personPronouns` varchar(64),
	`personPhoto` varchar(512),
	`personPhotoKey` varchar(512),
	`country` varchar(64),
	`stateProvince` varchar(128),
	`city` varchar(128),
	`planTitle` varchar(256) DEFAULT 'My Future Care Plan',
	`lastReviewedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `family_profiles_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `fcp_assessment_answers` (
	`id` int AUTO_INCREMENT NOT NULL,
	`assessmentId` int NOT NULL,
	`questionId` varchar(64) NOT NULL,
	`category` varchar(64) NOT NULL,
	`answer` enum('yes','no','partial','dont_know') NOT NULL,
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `fcp_assessment_answers_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `fcp_assessments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`familyProfileId` int NOT NULL,
	`userId` int NOT NULL,
	`status` enum('in_progress','completed') NOT NULL DEFAULT 'in_progress',
	`score` int,
	`tier` enum('immediate_attention','important_gaps','building_strong','well_developed'),
	`categoryScores` text,
	`completedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `fcp_assessments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `fcp_documents` (
	`id` int AUTO_INCREMENT NOT NULL,
	`planId` int NOT NULL,
	`userId` int NOT NULL,
	`sectionKey` varchar(64),
	`filename` varchar(512) NOT NULL,
	`fileKey` varchar(512) NOT NULL,
	`fileUrl` varchar(1024) NOT NULL,
	`mimeType` varchar(128),
	`fileSizeBytes` int,
	`description` text,
	`reviewDate` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `fcp_documents_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `fcp_navigator_requests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`familyProfileId` int,
	`name` varchar(256) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(32),
	`preferredContact` enum('email','phone','either') NOT NULL DEFAULT 'email',
	`bestTime` varchar(128),
	`location` varchar(256),
	`helpType` enum('assessment','plan_building','legal','financial','housing','crisis','general','other') NOT NULL,
	`urgency` enum('urgent','soon','planning_ahead') NOT NULL DEFAULT 'planning_ahead',
	`accessibilityNeeds` text,
	`languageNeeds` varchar(128),
	`message` text,
	`consentToContact` boolean NOT NULL DEFAULT true,
	`status` enum('new','contact_attempted','appointment_scheduled','in_progress','waiting_for_family','referred','completed','closed') NOT NULL DEFAULT 'new',
	`assignedTo` varchar(256),
	`adminNotes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `fcp_navigator_requests_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `fcp_plan_sections` (
	`id` int AUTO_INCREMENT NOT NULL,
	`planId` int NOT NULL,
	`sectionKey` enum('identity','communication','daily_life','health','sensory_behavioural','legal','finances','housing') NOT NULL,
	`data` text NOT NULL DEFAULT ('{}'),
	`completionPct` int NOT NULL DEFAULT 0,
	`lastEditedAt` timestamp DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `fcp_plan_sections_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `fcp_plans` (
	`id` int AUTO_INCREMENT NOT NULL,
	`familyProfileId` int NOT NULL,
	`userId` int NOT NULL,
	`completionPct` int NOT NULL DEFAULT 0,
	`lastReviewedAt` timestamp,
	`nextReviewDue` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `fcp_plans_id` PRIMARY KEY(`id`),
	CONSTRAINT `fcp_plans_familyProfileId_unique` UNIQUE(`familyProfileId`)
);
--> statement-breakpoint
CREATE TABLE `fcp_sponsor_inquiries` (
	`id` int AUTO_INCREMENT NOT NULL,
	`organizationName` varchar(256) NOT NULL,
	`contactName` varchar(256) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(32),
	`website` varchar(512),
	`sponsorshipInterest` text,
	`budget` enum('under_5k','5k_25k','25k_100k','over_100k','unknown'),
	`status` enum('new','contacted','in_discussion','active','closed') NOT NULL DEFAULT 'new',
	`adminNotes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `fcp_sponsor_inquiries_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `fcp_team_members` (
	`id` int AUTO_INCREMENT NOT NULL,
	`planId` int NOT NULL,
	`ownerId` int NOT NULL,
	`memberId` int,
	`name` varchar(256) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(32),
	`relationship` varchar(128),
	`role` enum('emergency_contact','future_guardian','backup_guardian','daily_support','sibling','medical_coordinator','financial_contact','housing_coordinator','communication_supporter','advocate','friend','attorney','financial_planner','case_manager','navigator','other') NOT NULL,
	`responsibilities` text,
	`allowedSections` text DEFAULT ('[]'),
	`inviteStatus` enum('pending','accepted','declined','revoked') NOT NULL DEFAULT 'pending',
	`inviteToken` varchar(128),
	`inviteTokenExpiry` timestamp,
	`acceptedAt` timestamp,
	`lastConfirmedAt` timestamp,
	`notes` text,
	`isBackup` boolean NOT NULL DEFAULT false,
	`backupForRole` varchar(64),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `fcp_team_members_id` PRIMARY KEY(`id`)
);

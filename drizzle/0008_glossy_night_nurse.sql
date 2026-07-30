CREATE TABLE `event_rsvps` (
	`id` int AUTO_INCREMENT NOT NULL,
	`eventId` int NOT NULL,
	`userId` int,
	`name` varchar(256) NOT NULL,
	`email` varchar(320) NOT NULL,
	`attendeeCount` int NOT NULL DEFAULT 1,
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `event_rsvps_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `events` (
	`id` int AUTO_INCREMENT NOT NULL,
	`seriesId` varchar(64),
	`title` varchar(512) NOT NULL,
	`organizer` varchar(256),
	`description` text,
	`dateStart` varchar(128) NOT NULL,
	`dateEnd` varchar(128),
	`timeDisplay` varchar(128),
	`dateDisplay` varchar(256),
	`location` varchar(512),
	`city` varchar(128),
	`state` varchar(64),
	`country` varchar(64),
	`isVirtual` boolean NOT NULL DEFAULT false,
	`isHybrid` boolean NOT NULL DEFAULT false,
	`eventType` enum('conference','expo','workshop','webinar','support_group','adaptive_sports','community','virtual','hybrid','other') NOT NULL DEFAULT 'other',
	`tags` text,
	`conditions` text,
	`isFree` boolean NOT NULL DEFAULT false,
	`priceDisplay` varchar(128),
	`website` varchar(512),
	`registrationUrl` varchar(512),
	`attendeesExpected` varchar(64),
	`status` enum('upcoming','ongoing','past','cancelled','pending_review') NOT NULL DEFAULT 'upcoming',
	`source` enum('scraped','submitted','admin') NOT NULL DEFAULT 'admin',
	`featured` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`submittedBy` int,
	CONSTRAINT `events_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `speech_attempts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sessionId` int NOT NULL,
	`personId` int NOT NULL,
	`caregiverId` int NOT NULL,
	`targetWord` varchar(256) NOT NULL,
	`attemptType` enum('spontaneous','imitated','unknown') NOT NULL DEFAULT 'unknown',
	`caregiverScore` enum('clear','close','not_yet','not_sure','no_attempt','declined') NOT NULL,
	`soundedLike` varchar(512),
	`beginningHeard` boolean,
	`middleHeard` boolean,
	`endingHeard` boolean,
	`syllablesHeard` int,
	`context` varchar(256),
	`notes` text,
	`confirmationStatus` enum('unreviewed','confirmed','edited','discarded','unable_to_determine') NOT NULL DEFAULT 'unreviewed',
	`originalScore` enum('clear','close','not_yet','not_sure','no_attempt','declined'),
	`caregiverEdits` text,
	`audioRecorded` boolean NOT NULL DEFAULT false,
	`audioRetained` boolean NOT NULL DEFAULT false,
	`audioKey` varchar(512),
	`audioConsentGiven` boolean NOT NULL DEFAULT false,
	`retentionConsentGiven` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `speech_attempts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `speech_audit_log` (
	`id` int AUTO_INCREMENT NOT NULL,
	`personId` int NOT NULL,
	`actorId` int,
	`actorType` enum('primary_caregiver','caregiver','professional','view_only','share_link','system') NOT NULL,
	`action` varchar(128) NOT NULL,
	`details` text,
	`ipAddress` varchar(64),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `speech_audit_log_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `speech_caregiver_access` (
	`id` int AUTO_INCREMENT NOT NULL,
	`personId` int NOT NULL,
	`caregiverId` int,
	`inviteEmail` varchar(320) NOT NULL,
	`inviteToken` varchar(128),
	`inviteTokenExpiry` timestamp,
	`role` enum('caregiver','professional','view_only') NOT NULL DEFAULT 'caregiver',
	`invitedAt` timestamp NOT NULL DEFAULT (now()),
	`acceptedAt` timestamp,
	`revokedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `speech_caregiver_access_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `speech_personal_words` (
	`id` int AUTO_INCREMENT NOT NULL,
	`personId` int NOT NULL,
	`addedBy` int NOT NULL,
	`word` varchar(256) NOT NULL,
	`category` enum('person','food','activity','place','item','safety','requesting','work_program','other') NOT NULL DEFAULT 'other',
	`notes` text,
	`photoUrl` varchar(1024),
	`photoKey` varchar(512),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `speech_personal_words_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `speech_persons` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`name` varchar(256) NOT NULL,
	`pronouns` varchar(64),
	`dateOfBirth` varchar(32),
	`primaryCondition` varchar(128),
	`communicationMethods` text DEFAULT ('[]'),
	`aacDevices` text DEFAULT ('[]'),
	`notes` text,
	`deletedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `speech_persons_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `speech_practice_targets` (
	`id` int AUTO_INCREMENT NOT NULL,
	`personId` int NOT NULL,
	`createdBy` int NOT NULL,
	`targetWord` varchar(256) NOT NULL,
	`targetSound` varchar(16),
	`targetPosition` enum('initial','medial','final','any'),
	`recommendedBy` enum('system','caregiver') NOT NULL DEFAULT 'system',
	`reason` text,
	`status` enum('active','completed','paused','dismissed') NOT NULL DEFAULT 'active',
	`lastPractisedAt` timestamp,
	`practiceSessionCount` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `speech_practice_targets_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `speech_sessions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`personId` int NOT NULL,
	`caregiverId` int NOT NULL,
	`sessionType` enum('track','practice','both') NOT NULL DEFAULT 'track',
	`notes` text,
	`context` varchar(256),
	`completedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `speech_sessions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `speech_share_links` (
	`id` int AUTO_INCREMENT NOT NULL,
	`personId` int NOT NULL,
	`createdBy` int NOT NULL,
	`token` varchar(128) NOT NULL,
	`accessLevel` enum('view_only','report_only') NOT NULL DEFAULT 'report_only',
	`label` varchar(256),
	`expiresAt` timestamp NOT NULL,
	`revokedAt` timestamp,
	`lastAccessedAt` timestamp,
	`accessCount` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `speech_share_links_id` PRIMARY KEY(`id`),
	CONSTRAINT `speech_share_links_token_unique` UNIQUE(`token`)
);
--> statement-breakpoint
CREATE TABLE `speech_sound_profile` (
	`id` int AUTO_INCREMENT NOT NULL,
	`personId` int NOT NULL,
	`sound` varchar(16) NOT NULL,
	`position` enum('initial','medial','final','any') NOT NULL,
	`status` enum('reliable','emerging','inconsistent','not_observed') NOT NULL DEFAULT 'not_observed',
	`confirmedSessionCount` int NOT NULL DEFAULT 0,
	`confirmedAttemptCount` int NOT NULL DEFAULT 0,
	`lastObservedAt` timestamp,
	`lastSessionId` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `speech_sound_profile_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `speech_word_inventory` (
	`id` int AUTO_INCREMENT NOT NULL,
	`personId` int NOT NULL,
	`word` varchar(256) NOT NULL,
	`status` enum('consistent','close','emerging','not_yet','not_observed') NOT NULL DEFAULT 'not_observed',
	`totalAttempts` int NOT NULL DEFAULT 0,
	`clearCount` int NOT NULL DEFAULT 0,
	`closeCount` int NOT NULL DEFAULT 0,
	`notYetCount` int NOT NULL DEFAULT 0,
	`spontaneousCount` int NOT NULL DEFAULT 0,
	`imitatedCount` int NOT NULL DEFAULT 0,
	`lastAttemptAt` timestamp,
	`isMeaningful` boolean NOT NULL DEFAULT false,
	`meaningfulCategory` varchar(64),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `speech_word_inventory_id` PRIMARY KEY(`id`)
);

CREATE TABLE `resource_concerns` (
	`id` int AUTO_INCREMENT NOT NULL,
	`resource_name` varchar(256) NOT NULL,
	`resource_reference` varchar(1024),
	`concern_type` enum('accuracy','accessibility','representation','safety_respect','sponsorship_disclosure','other') NOT NULL,
	`message` text NOT NULL,
	`submitter_name` varchar(256),
	`submitter_email` varchar(320),
	`status` enum('new','reviewing','resolved','not_actionable') NOT NULL DEFAULT 'new',
	`editor_notes` text,
	`reviewed_by_user_id` int,
	`reviewed_at` timestamp,
	`resolved_at` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `resource_concerns_id` PRIMARY KEY(`id`)
);

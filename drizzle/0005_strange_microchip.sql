ALTER TABLE `claim_requests` ADD `userId` int;--> statement-breakpoint
ALTER TABLE `claim_requests` ADD `photoUrl` varchar(1024);--> statement-breakpoint
ALTER TABLE `claim_requests` ADD `photoKey` varchar(512);--> statement-breakpoint
ALTER TABLE `claim_requests` ADD `bio` text;--> statement-breakpoint
ALTER TABLE `claim_requests` ADD `specialties` text;--> statement-breakpoint
ALTER TABLE `claim_requests` ADD `profilePhone` varchar(32);--> statement-breakpoint
ALTER TABLE `claim_requests` ADD `profileWebsite` varchar(512);
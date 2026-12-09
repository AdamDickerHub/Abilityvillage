-- Explicit additive migration. Not executed by application startup.
-- Managed MySQL is shared with production. This file creates empty tables only;
-- it does not issue permissions, create accounts, or modify existing rows.
-- Audit is append-only at the application boundary. DB operators retain their
-- existing privileges; no triggers or changes to account/DB privileges are made.
CREATE TABLE IF NOT EXISTS `brand_authorizations` (
  `id` varchar(40) NOT NULL,
  `holder_user_id` int NOT NULL,
  `org_name` varchar(200) NOT NULL,
  `website` varchar(2048) NOT NULL,
  `relationship` enum('hub_leader','partner','sponsor','organization') NOT NULL,
  `hub_id` varchar(100) DEFAULT NULL,
  `asset_keys` json NOT NULL,
  `domains` json NOT NULL,
  `scope` text NOT NULL,
  `expires_at_ms` bigint NOT NULL,
  `status` enum('draft','approved','suspended','revoked') NOT NULL DEFAULT 'draft',
  `agreement_version` varchar(100) NOT NULL,
  `accepted_agreement_version` varchar(100) DEFAULT NULL,
  `accepted_at_ms` bigint DEFAULT NULL,
  `created_at_ms` bigint NOT NULL,
  `updated_at_ms` bigint NOT NULL,
  `approved_at_ms` bigint DEFAULT NULL,
  `approved_by_user_id` int DEFAULT NULL,
  `revision` int NOT NULL DEFAULT 1,
  `private_notes` text NOT NULL,
  `renewal_requested_at_ms` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `brand_authorizations_holder_created_idx` (`holder_user_id`,`created_at_ms`),
  KEY `brand_authorizations_created_idx` (`created_at_ms`),
  KEY `brand_authorizations_status_expiry_idx` (`status`,`expires_at_ms`),
  CONSTRAINT `brand_authorizations_holder_fk` FOREIGN KEY (`holder_user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `brand_authorizations_approver_fk` FOREIGN KEY (`approved_by_user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE IF NOT EXISTS `brand_authorization_events` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `authorization_id` varchar(40) NOT NULL,
  `actor_user_id` int NOT NULL,
  `action` varchar(40) NOT NULL,
  `from_status` enum('draft','approved','suspended','revoked') DEFAULT NULL,
  `to_status` enum('draft','approved','suspended','revoked') NOT NULL,
  `note` varchar(1000) NOT NULL,
  `created_at_ms` bigint NOT NULL,
  `revision` int NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `brand_authorization_events_revision_unique` (`authorization_id`,`revision`),
  KEY `brand_authorization_events_actor_idx` (`actor_user_id`,`created_at_ms`),
  CONSTRAINT `brand_authorization_events_authorization_fk` FOREIGN KEY (`authorization_id`) REFERENCES `brand_authorizations` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `brand_authorization_events_actor_fk` FOREIGN KEY (`actor_user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

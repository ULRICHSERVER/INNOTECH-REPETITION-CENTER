-- ==============================================================================
-- INNOTECH REPETITION CENTER (ITECHS REPCEN) - COMPREHENSIVE DATABASE SCHEMA v1.0.0
-- Platform: MySQL 8.0+ / MariaDB 10.5+
-- Charset: utf8mb4 / utf8mb4_unicode_ci
-- Architecture: Procedural PDO DB Schema (No Student Accounts - Learners are Records Only)
-- ==============================================================================

CREATE DATABASE IF NOT EXISTS `innotech_repetition_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `innotech_repetition_db`;

-- Set SQL Modes & Foreign Key checks for clean initialization
SET FOREIGN_KEY_CHECKS = 0;

-- ------------------------------------------------------------------------------
-- 1. SYSTEM CONFIGURATION & GLOBAL SETTINGS
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `system_config`;
CREATE TABLE `system_config` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `app_name` VARCHAR(100) NOT NULL DEFAULT 'INNOTECH REPETITION CENTER',
  `short_name` VARCHAR(50) NOT NULL DEFAULT 'ITECHS REPCEN',
  `slogan` VARCHAR(255) NOT NULL DEFAULT 'Learn Better. Manage Smarter. Grow Together.',
  `app_version` VARCHAR(20) NOT NULL DEFAULT '1.0.0',
  `default_language` VARCHAR(10) NOT NULL DEFAULT 'en',
  `currency` VARCHAR(10) NOT NULL DEFAULT 'XAF',
  `currency_symbol` VARCHAR(10) NOT NULL DEFAULT 'FCFA',
  `timezone` VARCHAR(50) NOT NULL DEFAULT 'Africa/Douala',
  `contact_email` VARCHAR(100) NOT NULL DEFAULT 'contact@innotech-repetition.com',
  `contact_phone` VARCHAR(100) NOT NULL DEFAULT '+237 670 000 111 / +237 690 000 222',
  `address` TEXT NOT NULL,
  `maintenance_mode` TINYINT(1) NOT NULL DEFAULT 0,
  `pwa_enabled` TINYINT(1) NOT NULL DEFAULT 1,
  `offline_mode_enabled` TINYINT(1) NOT NULL DEFAULT 1,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `system_settings`;
CREATE TABLE `system_settings` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `setting_key` VARCHAR(100) UNIQUE NOT NULL,
  `setting_value` TEXT NULL,
  `setting_group` VARCHAR(50) NOT NULL DEFAULT 'general',
  `description` VARCHAR(255) NULL,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_setting_group` (`setting_group`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 2. OPERATIONAL CENTERS
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `centers`;
CREATE TABLE `centers` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `center_code` VARCHAR(30) UNIQUE NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `city` VARCHAR(100) NOT NULL,
  `region` VARCHAR(100) NOT NULL,
  `address` TEXT NOT NULL,
  `phone` VARCHAR(50) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `status` ENUM('active', 'inactive', 'suspended') NOT NULL DEFAULT 'active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_center_status` (`status`),
  INDEX `idx_center_city` (`city`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 3. ROLES AND PERMISSIONS ARCHITECTURE
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `roles`;
CREATE TABLE `roles` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `role_name` VARCHAR(50) UNIQUE NOT NULL, -- 'superadmin', 'admin', 'tutor', 'parent'
  `display_name` VARCHAR(100) NOT NULL,
  `description` TEXT NULL,
  `is_system_role` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `permissions`;
CREATE TABLE `permissions` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `permission_code` VARCHAR(100) UNIQUE NOT NULL, -- e.g. 'parents.view', 'centers.manage'
  `category` VARCHAR(50) NOT NULL, -- 'parents', 'learners', 'repetitions', 'finance', 'system'
  `description` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_perm_category` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `role_permissions`;
CREATE TABLE `role_permissions` (
  `role_id` INT NOT NULL,
  `permission_id` INT NOT NULL,
  PRIMARY KEY (`role_id`, `permission_id`),
  FOREIGN KEY (`role_id`) REFERENCES `roles`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`permission_id`) REFERENCES `permissions`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 4. USERS (SUPER ADMIN, CENTER ADMIN, TUTOR, PARENT/TUTOR)
-- CRITICAL RULE: NO LEARNER ACCOUNTS! Learners are database records only.
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_code` VARCHAR(30) UNIQUE NOT NULL,
  `center_id` INT NULL, -- NULL for Super Admin; assigned center for Center Admin, Tutor, Parent
  `role_id` INT NOT NULL,
  `role` ENUM('superadmin', 'admin', 'tutor', 'parent') NOT NULL,
  `first_name` VARCHAR(50) NOT NULL,
  `last_name` VARCHAR(50) NOT NULL,
  `email` VARCHAR(100) UNIQUE NOT NULL,
  `phone` VARCHAR(30) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `language_pref` ENUM('en', 'fr') NOT NULL DEFAULT 'en',
  `status` ENUM('active', 'inactive', 'suspended') NOT NULL DEFAULT 'active',
  `failed_attempts` INT NOT NULL DEFAULT 0,
  `lock_until` DATETIME NULL,
  `last_login_at` DATETIME NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`center_id`) REFERENCES `centers`(`id`) ON DELETE SET NULL,
  FOREIGN KEY (`role_id`) REFERENCES `roles`(`id`) ON DELETE RESTRICT,
  INDEX `idx_user_email` (`email`),
  INDEX `idx_user_role` (`role`),
  INDEX `idx_user_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `center_admins`;
CREATE TABLE `center_admins` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `center_id` INT NOT NULL,
  `assigned_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`center_id`) REFERENCES `centers`(`id`) ON DELETE CASCADE,
  UNIQUE KEY `unique_user_center` (`user_id`, `center_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 5. PROFILES (PARENT & TUTOR)
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `parent_profiles`;
CREATE TABLE `parent_profiles` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT UNIQUE NOT NULL,
  `occupation` VARCHAR(100) NULL,
  `city` VARCHAR(100) NOT NULL,
  `quarter_address` VARCHAR(255) NOT NULL,
  `emergency_contact` VARCHAR(100) NULL,
  `preferred_comm` ENUM('whatsapp', 'email', 'phone', 'sms') DEFAULT 'whatsapp',
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `tutor_profiles`;
CREATE TABLE `tutor_profiles` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT UNIQUE NOT NULL,
  `qualification` VARCHAR(150) NOT NULL,
  `specialties` TEXT NOT NULL,
  `years_experience` INT NOT NULL DEFAULT 1,
  `hourly_rate` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `availability_summary` TEXT NULL,
  `verification_status` ENUM('pending', 'verified', 'rejected') DEFAULT 'pending',
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 6. LEARNER RECORDS (RECORDS ONLY - NO LOGIN ACCOUNTS)
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `learner_records`;
DROP TABLE IF EXISTS `learners`;
CREATE TABLE `learners` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `learner_code` VARCHAR(30) UNIQUE NOT NULL,
  `parent_id` INT NOT NULL,
  `center_id` INT NOT NULL,
  `full_name` VARCHAR(100) NOT NULL,
  `date_of_birth` DATE NULL,
  `gender` ENUM('male', 'female', 'other') NULL,
  `academic_level` VARCHAR(50) NOT NULL, -- e.g. 'Primary', 'Form 4 / 3ème', 'Upper Sixth STEM'
  `school_name` VARCHAR(150) NULL,
  `learning_goals` TEXT NULL,
  `special_needs_notes` TEXT NULL,
  `status` ENUM('active', 'inactive', 'archived') NOT NULL DEFAULT 'active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`parent_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`center_id`) REFERENCES `centers`(`id`) ON DELETE CASCADE,
  INDEX `idx_learner_parent` (`parent_id`),
  INDEX `idx_learner_center` (`center_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 7. ACADEMIC CATALOG: SUBJECTS & SERVICES
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `subjects`;
CREATE TABLE `subjects` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `subject_code` VARCHAR(30) UNIQUE NOT NULL,
  `name_en` VARCHAR(100) NOT NULL,
  `name_fr` VARCHAR(100) NOT NULL,
  `category` ENUM('STEM', 'Languages', 'Humanities', 'Primary General', 'Technical') NOT NULL,
  `academic_levels` TEXT NOT NULL, -- comma separated levels
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `service_categories`;
CREATE TABLE `service_categories` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name_en` VARCHAR(100) NOT NULL,
  `name_fr` VARCHAR(100) NOT NULL,
  `description_en` TEXT NULL,
  `description_fr` TEXT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `services`;
CREATE TABLE `services` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `service_code` VARCHAR(30) UNIQUE NOT NULL,
  `category_id` INT NOT NULL,
  `name_en` VARCHAR(150) NOT NULL,
  `name_fr` VARCHAR(150) NOT NULL,
  `description_en` TEXT NOT NULL,
  `description_fr` TEXT NOT NULL,
  `base_price` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `status` ENUM('active', 'inactive') DEFAULT 'active',
  FOREIGN KEY (`category_id`) REFERENCES `service_categories`(`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 8. REPETITION REQUESTS, REPETITIONS, SCHEDULES, SESSIONS & ATTENDANCE
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `repetition_requests`;
CREATE TABLE `repetition_requests` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `request_code` VARCHAR(30) UNIQUE NOT NULL,
  `center_id` INT NULL,
  `parent_name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(30) NOT NULL,
  `learner_name` VARCHAR(100) NOT NULL,
  `learner_class` VARCHAR(50) NOT NULL,
  `repetition_type` ENUM('Physical', 'Online') NOT NULL DEFAULT 'Physical',
  `service_package` VARCHAR(100) NOT NULL,
  `subjects` TEXT NOT NULL,
  `preferred_days` VARCHAR(255) NOT NULL,
  `preferred_time` VARCHAR(100) NOT NULL,
  `address` TEXT NOT NULL,
  `status` ENUM('Pending', 'In_Review', 'Assigned', 'Closed') DEFAULT 'Pending',
  `assigned_tutor_id` INT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`center_id`) REFERENCES `centers`(`id`) ON DELETE SET NULL,
  FOREIGN KEY (`assigned_tutor_id`) REFERENCES `users`(`id`) ON DELETE SET NULL,
  INDEX `idx_req_status` (`status`),
  INDEX `idx_req_center` (`center_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `repetitions`;
CREATE TABLE `repetitions` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `repetition_code` VARCHAR(30) UNIQUE NOT NULL,
  `center_id` INT NOT NULL,
  `learner_id` INT NOT NULL,
  `tutor_id` INT NULL,
  `repetition_type` ENUM('Physical', 'Online') NOT NULL DEFAULT 'Physical',
  `package_name` VARCHAR(100) NOT NULL,
  `subjects` TEXT NOT NULL,
  `weekly_hours` INT NOT NULL DEFAULT 4,
  `monthly_fee` DECIMAL(10,2) NOT NULL,
  `tutor_payout_rate` DECIMAL(10,2) NOT NULL,
  `location_address` VARCHAR(255) NULL,
  `online_meeting_link` VARCHAR(255) NULL,
  `status` ENUM('pending_tutor', 'active', 'paused', 'completed', 'cancelled') DEFAULT 'pending_tutor',
  `start_date` DATE NOT NULL,
  `end_date` DATE NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`center_id`) REFERENCES `centers`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`learner_id`) REFERENCES `learners`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`tutor_id`) REFERENCES `users`(`id`) ON DELETE SET NULL,
  INDEX `idx_rep_status` (`status`),
  INDEX `idx_rep_center` (`center_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `schedules`;
CREATE TABLE `schedules` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `repetition_id` INT NOT NULL,
  `day_of_week` ENUM('Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday') NOT NULL,
  `start_time` TIME NOT NULL,
  `end_time` TIME NOT NULL,
  FOREIGN KEY (`repetition_id`) REFERENCES `repetitions`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `sessions`;
CREATE TABLE `sessions` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `repetition_id` INT NOT NULL,
  `center_id` INT NOT NULL,
  `session_date` DATE NOT NULL,
  `start_time` TIME NOT NULL,
  `end_time` TIME NOT NULL,
  `topic_covered` VARCHAR(255) NULL,
  `exercises_done` TEXT NULL,
  `homework_assigned` TEXT NULL,
  `tutor_notes` TEXT NULL,
  `status` ENUM('scheduled', 'completed', 'cancelled', 'rescheduled') DEFAULT 'scheduled',
  `attendance` ENUM('present', 'absent', 'late', 'excused') DEFAULT 'present',
  `verified_by_parent` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`repetition_id`) REFERENCES `repetitions`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`center_id`) REFERENCES `centers`(`id`) ON DELETE CASCADE,
  INDEX `idx_session_date` (`session_date`),
  INDEX `idx_session_rep` (`repetition_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `attendance`;
CREATE TABLE `attendance` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `session_id` INT NOT NULL,
  `learner_id` INT NOT NULL,
  `status` ENUM('present', 'absent', 'late', 'excused') NOT NULL DEFAULT 'present',
  `notes` VARCHAR(255) NULL,
  `recorded_by` INT NOT NULL, -- Tutor user_id
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`session_id`) REFERENCES `sessions`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`learner_id`) REFERENCES `learners`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`recorded_by`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 9. FINANCIAL MANAGEMENT: INVOICES, PAYMENTS, RECEIPTS & EXPENSES
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `invoices`;
CREATE TABLE `invoices` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `invoice_code` VARCHAR(30) UNIQUE NOT NULL,
  `repetition_id` INT NOT NULL,
  `center_id` INT NOT NULL,
  `parent_id` INT NOT NULL,
  `billing_month` VARCHAR(20) NOT NULL, -- '2026-09'
  `amount_due` DECIMAL(10,2) NOT NULL,
  `amount_paid` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `due_date` DATE NOT NULL,
  `status` ENUM('unpaid', 'partially_paid', 'paid', 'overdue') DEFAULT 'unpaid',
  `payment_method` VARCHAR(50) NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`repetition_id`) REFERENCES `repetitions`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`center_id`) REFERENCES `centers`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`parent_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  INDEX `idx_invoice_status` (`status`),
  INDEX `idx_invoice_parent` (`parent_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `payments`;
CREATE TABLE `payments` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `payment_code` VARCHAR(30) UNIQUE NOT NULL,
  `invoice_id` INT NOT NULL,
  `parent_id` INT NOT NULL,
  `amount` DECIMAL(10,2) NOT NULL,
  `payment_method` ENUM('Mobile_Money', 'Orange_Money', 'Bank_Transfer', 'Cash') NOT NULL,
  `transaction_reference` VARCHAR(100) NULL,
  `status` ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'completed',
  `paid_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`invoice_id`) REFERENCES `invoices`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`parent_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `receipts`;
CREATE TABLE `receipts` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `receipt_code` VARCHAR(30) UNIQUE NOT NULL,
  `payment_id` INT UNIQUE NOT NULL,
  `invoice_id` INT NOT NULL,
  `amount` DECIMAL(10,2) NOT NULL,
  `receipt_date` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `pdf_path` VARCHAR(255) NULL,
  FOREIGN KEY (`payment_id`) REFERENCES `payments`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`invoice_id`) REFERENCES `invoices`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `expenses`;
CREATE TABLE `expenses` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `expense_code` VARCHAR(30) UNIQUE NOT NULL,
  `center_id` INT NOT NULL,
  `category` VARCHAR(100) NOT NULL, -- e.g. 'Tutor Payout', 'Teaching Material', 'Rent', 'Utilities'
  `description` TEXT NOT NULL,
  `amount` DECIMAL(10,2) NOT NULL,
  `expense_date` DATE NOT NULL,
  `approved_by` INT NULL, -- Admin user_id
  `status` ENUM('pending', 'approved', 'rejected') DEFAULT 'approved',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`center_id`) REFERENCES `centers`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`approved_by`) REFERENCES `users`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 10. COMMUNICATIONS: CONVERSATIONS, MESSAGES & NOTIFICATIONS
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `conversations`;
CREATE TABLE `conversations` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `conversation_code` VARCHAR(30) UNIQUE NOT NULL,
  `center_id` INT NOT NULL,
  `subject` VARCHAR(150) NOT NULL,
  `created_by` INT NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`center_id`) REFERENCES `centers`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `messages`;
CREATE TABLE `messages` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `conversation_id` INT NOT NULL,
  `sender_id` INT NOT NULL,
  `recipient_id` INT NOT NULL,
  `message_body` TEXT NOT NULL,
  `is_read` TINYINT(1) DEFAULT 0,
  `sent_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`conversation_id`) REFERENCES `conversations`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`sender_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`recipient_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  INDEX `idx_msg_recipient` (`recipient_id`, `is_read`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `notifications`;
CREATE TABLE `notifications` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `title` VARCHAR(150) NOT NULL,
  `message` TEXT NOT NULL,
  `link` VARCHAR(255) NULL,
  `is_read` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  INDEX `idx_notif_user` (`user_id`, `is_read`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 11. DOCUMENTS, NEWS & ANNOUNCEMENTS
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `documents`;
CREATE TABLE `documents` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `document_code` VARCHAR(30) UNIQUE NOT NULL,
  `center_id` INT NOT NULL,
  `uploader_id` INT NOT NULL,
  `title` VARCHAR(150) NOT NULL,
  `category` VARCHAR(50) NOT NULL, -- 'Curriculum', 'Session Log', 'Contract', 'Invoice'
  `file_path` VARCHAR(255) NOT NULL,
  `file_size` INT NOT NULL DEFAULT 0,
  `mime_type` VARCHAR(100) NOT NULL DEFAULT 'application/pdf',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`center_id`) REFERENCES `centers`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`uploader_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `news`;
CREATE TABLE `news` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title_en` VARCHAR(200) NOT NULL,
  `title_fr` VARCHAR(200) NOT NULL,
  `excerpt_en` TEXT NOT NULL,
  `excerpt_fr` TEXT NOT NULL,
  `content_en` LONGTEXT NOT NULL,
  `content_fr` LONGTEXT NOT NULL,
  `category` VARCHAR(50) NOT NULL DEFAULT 'Pedagogy',
  `published_at` DATE NOT NULL,
  `is_published` TINYINT(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `announcements`;
CREATE TABLE `announcements` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `center_id` INT NULL, -- NULL means global announcement
  `title_en` VARCHAR(200) NOT NULL,
  `title_fr` VARCHAR(200) NOT NULL,
  `content_en` TEXT NOT NULL,
  `content_fr` TEXT NOT NULL,
  `target_role` ENUM('all', 'parent', 'tutor', 'admin') DEFAULT 'all',
  `is_important` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 12. SUBSCRIPTIONS, PLANS & PARTNERSHIPS
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `plans`;
CREATE TABLE `plans` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `plan_code` VARCHAR(30) UNIQUE NOT NULL,
  `name_en` VARCHAR(100) NOT NULL,
  `name_fr` VARCHAR(100) NOT NULL,
  `price_monthly` DECIMAL(10,2) NOT NULL,
  `max_learners` INT NOT NULL DEFAULT 5,
  `features_json` JSON NOT NULL,
  `status` ENUM('active', 'inactive') DEFAULT 'active'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `subscriptions`;
CREATE TABLE `subscriptions` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `subscription_code` VARCHAR(30) UNIQUE NOT NULL,
  `center_id` INT NOT NULL,
  `plan_id` INT NOT NULL,
  `start_date` DATE NOT NULL,
  `end_date` DATE NOT NULL,
  `auto_renew` TINYINT(1) DEFAULT 1,
  `status` ENUM('active', 'expired', 'cancelled') DEFAULT 'active',
  FOREIGN KEY (`center_id`) REFERENCES `centers`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`plan_id`) REFERENCES `plans`(`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `partnerships`;
CREATE TABLE `partnerships` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `partner_code` VARCHAR(30) UNIQUE NOT NULL,
  `organization_name` VARCHAR(150) NOT NULL,
  `contact_person` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(30) NOT NULL,
  `partnership_type` VARCHAR(100) NOT NULL,
  `status` ENUM('pending', 'active', 'declined') DEFAULT 'pending',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 13. ADVERTISEMENT SYSTEM
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `advertisement_categories`;
CREATE TABLE `advertisement_categories` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `category_name` VARCHAR(100) UNIQUE NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `advertisement_placements`;
CREATE TABLE `advertisement_placements` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `placement_code` VARCHAR(50) UNIQUE NOT NULL,
  `placement_name` VARCHAR(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `advertisement_campaigns`;
DROP TABLE IF EXISTS `advertisements`;
CREATE TABLE `advertisements` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `campaign_code` VARCHAR(30) UNIQUE NOT NULL,
  `title` VARCHAR(150) NOT NULL,
  `category_id` INT NOT NULL,
  `placement_id` INT NOT NULL,
  `banner_url` VARCHAR(255) NOT NULL,
  `target_url` VARCHAR(255) NOT NULL,
  `start_date` DATE NOT NULL,
  `end_date` DATE NOT NULL,
  `status` ENUM('active', 'paused', 'completed') DEFAULT 'active',
  FOREIGN KEY (`category_id`) REFERENCES `advertisement_categories`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`placement_id`) REFERENCES `advertisement_placements`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `advertisement_impressions`;
CREATE TABLE `advertisement_impressions` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `campaign_id` INT NOT NULL,
  `user_ip` VARCHAR(45) NULL,
  `user_agent` TEXT NULL,
  `viewed_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`campaign_id`) REFERENCES `advertisements`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `advertisement_clicks`;
CREATE TABLE `advertisement_clicks` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `campaign_id` INT NOT NULL,
  `user_ip` VARCHAR(45) NULL,
  `user_agent` TEXT NULL,
  `clicked_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`campaign_id`) REFERENCES `advertisements`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 14. BACKUPS & RESTORE OPERATIONS
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `backups`;
CREATE TABLE `backups` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `backup_code` VARCHAR(30) UNIQUE NOT NULL,
  `file_path` VARCHAR(255) NOT NULL,
  `file_size` INT NOT NULL,
  `backup_type` ENUM('full', 'schema_only', 'data_only') DEFAULT 'full',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `restore_operations`;
CREATE TABLE `restore_operations` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `backup_id` INT NOT NULL,
  `restored_by` INT NOT NULL,
  `status` ENUM('in_progress', 'completed', 'failed') DEFAULT 'completed',
  `restored_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`backup_id`) REFERENCES `backups`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`restored_by`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 15. AUDIT LOGGING FOUNDATION
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `audit_logs`;
CREATE TABLE `audit_logs` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NULL,
  `center_id` INT NULL,
  `action` VARCHAR(100) NOT NULL, -- e.g. 'USER_LOGIN', 'SESSION_VERIFIED', 'INVOICE_CREATED'
  `target_record` VARCHAR(100) NULL, -- e.g. 'users:12', 'sessions:501'
  `previous_value` JSON NULL,
  `new_value` JSON NULL,
  `ip_address` VARCHAR(45) NULL,
  `user_agent` TEXT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE SET NULL,
  FOREIGN KEY (`center_id`) REFERENCES `centers`(`id`) ON DELETE SET NULL,
  INDEX `idx_audit_user` (`user_id`),
  INDEX `idx_audit_action` (`action`),
  INDEX `idx_audit_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 16. TRANSLATIONS & OFFLINE SYNC RECORDS
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `translations`;
CREATE TABLE `translations` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `language_code` VARCHAR(10) NOT NULL, -- 'en', 'fr'
  `translation_key` VARCHAR(150) NOT NULL,
  `translation_value` TEXT NOT NULL,
  UNIQUE KEY `unique_lang_key` (`language_code`, `translation_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `offline_sync_records`;
CREATE TABLE `offline_sync_records` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `entity_type` VARCHAR(50) NOT NULL, -- 'session_log', 'learner_record', 'invoice'
  `entity_id` VARCHAR(50) NOT NULL,
  `sync_action` ENUM('CREATE', 'UPDATE', 'DELETE') NOT NULL,
  `payload_json` JSON NOT NULL,
  `sync_status` ENUM('pending', 'synced', 'conflict_resolved', 'failed') DEFAULT 'pending',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `synced_at` DATETIME NULL,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Re-enable foreign key checks
SET FOREIGN_KEY_CHECKS = 1;

-- ==============================================================================
-- INITIAL SEED DATA
-- ==============================================================================

-- System Config
INSERT INTO `system_config` (`app_name`, `short_name`, `slogan`, `address`) 
VALUES ('INNOTECH REPETITION CENTER', 'ITECHS REPCEN', 'Learn Better. Manage Smarter. Grow Together.', 'Akwa / Bonapriso, Douala, Cameroon');

-- Default Centers
INSERT INTO `centers` (`center_code`, `name`, `city`, `region`, `address`, `phone`, `email`)
VALUES 
('CTR-DLA-01', 'Douala Main Repetition Center', 'Douala', 'Littoral', 'Akwa / Bonapriso, Douala', '+237 670 000 111', 'douala@innotech-repetition.com'),
('CTR-YDE-01', 'Yaoundé Central Repetition Unit', 'Yaoundé', 'Centre', 'Bastos, Yaoundé', '+237 690 000 222', 'yaounde@innotech-repetition.com');

-- Default Roles
INSERT INTO `roles` (`id`, `role_name`, `display_name`, `description`) VALUES
(1, 'superadmin', 'Super Administrator', 'Global full system authority and setup access.'),
(2, 'admin', 'Center Administrator', 'Manages center-specific repetitions, tutors, and financial logs.'),
(3, 'tutor', 'Certified Center Tutor', 'Logs session progress, manages assigned learners and submits notes.'),
(4, 'parent', 'Parent / Tutor Representative', 'Manages family learner records, reviews repetitions, and verifies sessions.');

-- Default Permissions
INSERT INTO `permissions` (`permission_code`, `category`, `description`) VALUES
('parents.view', 'parents', 'View parent records'),
('parents.manage', 'parents', 'Create, update, or suspend parent accounts'),
('learners.view', 'learners', 'View learner records'),
('learners.manage', 'learners', 'Manage learner profiles and goals'),
('services.view', 'services', 'View repetition packages and rates'),
('services.manage', 'services', 'Manage service packages and catalog'),
('repetitions.view', 'repetitions', 'View repetition contracts'),
('repetitions.manage', 'repetitions', 'Create and modify repetition contracts'),
('sessions.view', 'sessions', 'View session logs'),
('sessions.manage', 'sessions', 'Log and verify repetition sessions'),
('attendance.manage', 'attendance', 'Mark learner attendance'),
('payments.view', 'finance', 'View invoice and payment records'),
('payments.manage', 'finance', 'Issue invoices and record payments'),
('expenses.manage', 'finance', 'Manage center operational expenses'),
('messages.view', 'communication', 'View user messages'),
('messages.manage', 'communication', 'Send and moderate center communications'),
('reports.view', 'analytics', 'View repetition performance reports'),
('documents.manage', 'documents', 'Upload and download center documents'),
('centers.manage', 'system', 'Global center management'),
('users.manage', 'system', 'Global user management'),
('plans.manage', 'system', 'Manage platform subscription plans'),
('partnerships.manage', 'system', 'Manage partner organizations'),
('content.manage', 'system', 'Manage news, announcements, and ads'),
('uams.manage', 'system', 'User Access & Role Management'),
('backup.manage', 'system', 'Database backup & restore operations'),
('security.manage', 'system', 'Security & Audit Log Inspection'),
('settings.manage', 'system', 'Global platform configuration');

-- Map Permissions to Roles
-- Superadmin gets ALL permissions
INSERT INTO `role_permissions` (`role_id`, `permission_id`)
SELECT 1, `id` FROM `permissions`;

-- Admin (Center Admin) gets center-scoped permissions
INSERT INTO `role_permissions` (`role_id`, `permission_id`)
SELECT 2, `id` FROM `permissions` 
WHERE `category` IN ('parents', 'learners', 'services', 'repetitions', 'sessions', 'attendance', 'finance', 'communication', 'analytics', 'documents')
OR `permission_code` IN ('content.manage');

-- Tutor gets tutoring operational permissions
INSERT INTO `role_permissions` (`role_id`, `permission_id`)
SELECT 3, `id` FROM `permissions`
WHERE `permission_code` IN ('learners.view', 'repetitions.view', 'sessions.view', 'sessions.manage', 'attendance.manage', 'messages.view', 'messages.manage', 'documents.manage');

-- Parent gets customer permissions
INSERT INTO `role_permissions` (`role_id`, `permission_id`)
SELECT 4, `id` FROM `permissions`
WHERE `permission_code` IN ('learners.view', 'learners.manage', 'repetitions.view', 'sessions.view', 'sessions.manage', 'payments.view', 'messages.view', 'messages.manage');

-- Default Password Hash for Initial Accounts (Password: 'P@ssword123!')
-- Hashed with BCRYPT
-- $2y$10$wT3T6hFhO7gR8qV5gZ1u.O7L6bXJ/4m9r5k4l3m2n1o0p1q2r3s4t (Example hash)

INSERT INTO `users` (`user_code`, `center_id`, `role_id`, `role`, `first_name`, `last_name`, `email`, `phone`, `password_hash`, `status`)
VALUES
('USR-SUP-001', NULL, 1, 'superadmin', 'System', 'Superadmin', 'superadmin@innotech-repetition.com', '+237 670 000 111', '$2y$10$wT3T6hFhO7gR8qV5gZ1u.O7L6bXJ/4m9r5k4l3m2n1o0p1q2r3s4t', 'active'),
('USR-ADM-001', 1, 2, 'admin', 'Center', 'Admin', 'admin@innotech-repetition.com', '+237 670 222 333', '$2y$10$wT3T6hFhO7gR8qV5gZ1u.O7L6bXJ/4m9r5k4l3m2n1o0p1q2r3s4t', 'active'),
('USR-TUT-001', 1, 3, 'tutor', 'Erick', 'Nguekam', 'tutor@innotech-repetition.com', '+237 699 112 233', '$2y$10$wT3T6hFhO7gR8qV5gZ1u.O7L6bXJ/4m9r5k4l3m2n1o0p1q2r3s4t', 'active'),
('USR-PAR-001', 1, 4, 'parent', 'Jean', 'Dupont', 'j.dupont@example.com', '+237 670 112 233', '$2y$10$wT3T6hFhO7gR8qV5gZ1u.O7L6bXJ/4m9r5k4l3m2n1o0p1q2r3s4t', 'active');

-- Center Admin assignment
INSERT INTO `center_admins` (`user_id`, `center_id`) VALUES (2, 1);

-- Parent Profile
INSERT INTO `parent_profiles` (`user_id`, `occupation`, `city`, `quarter_address`, `emergency_contact`)
VALUES (4, 'Civil Engineer', 'Douala', 'Bonapriso, Rue 12', '+237 690 998 877');

-- Tutor Profile
INSERT INTO `tutor_profiles` (`user_id`, `qualification`, `specialties`, `years_experience`, `hourly_rate`, `verification_status`)
VALUES (3, 'M.Sc Mathematics & Physics', 'Mathematics, Physics-Chemistry, Further Math', 5, 2500.00, 'verified');

-- Learner Record (No Login Account)
INSERT INTO `learners` (`learner_code`, `parent_id`, `center_id`, `full_name`, `academic_level`, `school_name`, `learning_goals`)
VALUES ('LRN-2026-001', 4, 1, 'Marc Dupont', 'Form 4 / 3ème', 'College Libermann', 'Strengthen algebra, geometry, and physical sciences.');

-- Initial Service Categories
INSERT INTO `service_categories` (`id`, `name_en`, `name_fr`, `description_en`, `description_fr`) VALUES
(1, 'Academic Support', 'Soutien Académique', 'Comprehensive home and online repetitions for secondary learners.', 'Répétitions complètes à domicile et en ligne pour élèves du secondaire.'),
(2, 'Exam Preparation', 'Préparation aux Examens', 'Intensive coaching for BEPC, GCE O-Level, Probatoire, BAC, GCE A-Level.', 'Coaching intensif pour BEPC, GCE O-Level, Probatoire, BAC, GCE A-Level.');

-- Initial Subjects
INSERT INTO `subjects` (`subject_code`, `name_en`, `name_fr`, `category`, `academic_levels`) VALUES
('SUB-MATH', 'Mathematics', 'Mathématiques', 'STEM', 'Form 1 to Upper Sixth / 6ème à Terminale'),
('SUB-PHYS', 'Physics & Chemistry', 'Physique-Chimie', 'STEM', 'Form 3 to Upper Sixth / 4ème à Terminale'),
('SUB-FREN', 'French Language & Literature', 'Langue & Littérature Françaises', 'Languages', 'All Levels'),
('SUB-ENGL', 'English Language & Literature', 'Langue & Littérature Anglaises', 'Languages', 'All Levels');

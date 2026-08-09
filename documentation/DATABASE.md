# INNOTECH REPETITION CENTER (ITECHS REPCEN)
## DATABASE DESIGN & SCHEMA ARCHITECTURE (documentation/DATABASE.md)

### 1. Database Overview
The INNOTECH REPETITION CENTER database is designed for high performance, logical normalization, strict data integrity, and center-level data isolation using MySQL 8.0+ / MariaDB 10.5+ with `utf8mb4_unicode_ci` character encoding.

Database Name: `innotech_repetition_db`

### 2. Crucial Operational Rule
**No Learner Login Accounts**: The database explicit schema reflects that learners are managed strictly as database records (`learners` table) owned by `parent` accounts. Learners do NOT possess entries in the `users` table, nor do they hold authentication credentials or access tokens.

---

### 3. Core Tables & Entity Relations

#### A. System & Governance
1. `system_config`: Single-row global configuration storing app names, version, contact details, currency (`XAF`), and PWA parameters.
2. `system_settings`: Key-value configuration pairs grouped by domain (`general`, `finance`, `security`).
3. `centers`: Operational repetition centers (e.g., Douala Main, Yaoundé Central). Serves as the central isolation boundary for multi-center scoping (`center_id`).

#### B. Access Control & Users
4. `roles`: Defines platform roles (`superadmin`, `admin`, `tutor`, `parent`).
5. `permissions`: Atomic permission keys categorized by functional area (e.g., `parents.view`, `centers.manage`, `sessions.manage`).
6. `role_permissions`: Many-to-many relationship mapping roles to permissions.
7. `users`: Master user accounts storing credentials (`password_hash`), role IDs, center scoping (`center_id`), failed attempts, lockout timestamps, and status (`active`, `inactive`, `suspended`).
8. `center_admins`: Maps Center Administrators (`user_id`) to assigned operational centers (`center_id`).
9. `parent_profiles`: Profile data for parents/representatives (occupation, city, quarter, emergency contact).
10. `tutor_profiles`: Academic qualifications, specialties, hourly rate (`XAF`), and verification status for tutors.

#### C. Learners & Academic Catalog
11. `learners`: Individual student records linked to a parent (`parent_id`) and center (`center_id`). Holds class levels (e.g. 'Form 4 / 3ème', 'Upper Sixth STEM') and learning goals.
12. `subjects`: Catalog of academic subjects categorized as `STEM`, `Languages`, `Humanities`, or `Primary General`.
13. `service_categories`: High-level categories for repetition packages (Academic Support, Exam Preparation).
14. `services`: Detailed repetition service packages with base pricing.

#### D. Repetitions, Schedules, Sessions & Attendance
15. `repetition_requests`: Public or in-app requests submitted by parents/prospects for repetition services.
16. `repetitions`: Formal repetition contracts between a learner record, assigned tutor, and center. Defines weekly hours, monthly package fee (`XAF`), and tutor payout rates.
17. `schedules`: Weekly repeating time slots for repetitions (day of week, start time, end time).
18. `sessions`: Specific individual session instances with topics covered, exercises completed, homework assigned, tutor notes, attendance, and parent verification state (`verified_by_parent`).
19. `attendance`: Learner attendance log entries recorded by certified tutors.

#### E. Financial Management
20. `invoices`: Monthly billing statements issued to parents for active repetitions. Tracks amount due, amount paid, due date, and status (`unpaid`, `partially_paid`, `paid`, `overdue`).
21. `payments`: Transactions recorded for invoices via Mobile Money, Orange Money, Bank Transfer, or Cash.
22. `receipts`: Generated payment receipts with PDF storage paths.
23. `expenses`: Operational expenses recorded for each center (tutor disbursements, materials, utilities).

#### F. Communication, Content & Advertisements
24. `conversations` & `messages`: Center-scoped communication threads between parents, tutors, and administrators.
25. `notifications`: In-app notification alerts for session verification, invoice issuance, or schedule changes.
26. `documents`: Center document repository (curriculums, contract PDFs, session logs).
27. `news` & `announcements`: Center and global pedagogical notices and news updates.
28. `plans` & `subscriptions`: Multi-center platform subscription tier management.
29. `partnerships`: Partner school and corporate organization relationships.
30. `advertisements`, `advertisement_categories`, `advertisement_placements`, `advertisement_impressions`, `advertisement_clicks`: Sponsor and partner ad campaign engine.

#### G. Maintenance, Security & Offline Sync
31. `backups` & `restore_operations`: System database backup archives and restore operation logs.
32. `audit_logs`: Comprehensive immutable audit log recording user actions, IP addresses, user agents, target records, and JSON diffs.
33. `translations`: Dynamic key-value localization entries for English (`en`) and French (`fr`).
34. `offline_sync_records`: Service Worker offline queue storing pending creations/updates for synchronization when online connectivity returns.

---

### 4. Indexing Strategy
Indexed fields for optimized database queries:
- `users`: `email`, `role`, `status`, `center_id`
- `learners`: `parent_id`, `center_id`
- `repetitions`: `status`, `center_id`, `learner_id`, `tutor_id`
- `sessions`: `session_date`, `repetition_id`, `center_id`
- `invoices`: `status`, `parent_id`, `center_id`
- `audit_logs`: `user_id`, `action`, `created_at`

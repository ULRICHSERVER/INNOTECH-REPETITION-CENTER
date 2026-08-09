# INNOTECH REPETITION CENTER (ITECHS REPCEN)
## USER ROLE ARCHITECTURE & PERMISSIONS (documentation/ROLES_AND_PERMISSIONS.md)

### 1. Role Hierarchy & Authority Matrix

| Role | Domain Scope | Learner Management | Center Administration | Platform Config |
| :--- | :--- | :--- | :--- | :--- |
| **Super Admin** | Global Platform | Full Oversight | All Centers | Full Control |
| **Center Admin** | Assigned Center | Center Learners | Assigned Center Only | Configurable |
| **Tutor** | Assigned Repetitions | Assigned Learners Only | None | None |
| **Parent / Tutor** | Family Account | Owned Learner Records | None | None |
| **Learner Record** | N/A (Record Only) | N/A (No Login) | N/A | N/A |

---

### 2. Learner Record Policy
Learners are **NOT users** and do **NOT** possess authentication credentials, login accounts, or role permissions. Every learner record (`learners` table) belongs directly to a Parent user (`parent_id`) and is assigned to a Center (`center_id`).

---

### 3. Permission System Matrix

#### Global System Permissions
- `centers.manage`: Create, update, or suspend operational repetition centers.
- `users.manage`: Global user creation, role assignment, and password resets.
- `plans.manage`: Platform pricing tier management.
- `partnerships.manage`: Corporate and school partnership management.
- `content.manage`: News, announcements, and advertisement campaigns.
- `uams.manage`: User Access & Role Management permissions mapping.
- `backup.manage`: Database backup creation and restore operations.
- `security.manage`: System audit log inspection.
- `settings.manage`: Global application parameters (PWA, offline mode, language defaults).

#### Operational Center Permissions
- `parents.view` & `parents.manage`: Access and manage parent customer accounts.
- `learners.view` & `learners.manage`: View and update learner academic goals and records.
- `services.view` & `services.manage`: Manage center service packages and subject catalogs.
- `repetitions.view` & `repetitions.manage`: Create and manage repetition contracts and tutor assignments.
- `sessions.view` & `sessions.manage`: Log repetition sessions, topics covered, and exercises.
- `attendance.manage`: Mark learner attendance status.
- `payments.view` & `payments.manage`: Issue invoices, record payments, and generate receipts.
- `expenses.manage`: Log and approve center operational expenses.
- `messages.view` & `messages.manage`: Internal messaging and parent/tutor communication.
- `reports.view`: Analytical reports on repetition completion rates and revenues.
- `documents.manage`: Upload and share pedagogical materials.

---

### 4. Center Isolation Rules
1. **Server-Side Verification**: Center Admins and Tutors are strictly constrained to records where `center_id` matches their session `center_id`.
2. **Cross-Center Protection**: Executing an operation on a record belonging to another center without Super Admin authority triggers an HTTP 403 Forbidden exception and logs an audit security event.

```php
require_once __DIR__ . '/php/permissions.php';

// Enforce center boundary check before returning session logs
require_permission('sessions.view');
require_center_access($session['center_id']);
```

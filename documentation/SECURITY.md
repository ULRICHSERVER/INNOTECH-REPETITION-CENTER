# INNOTECH REPETITION CENTER (ITECHS REPCEN)
## SECURITY ARCHITECTURE & THREAT MITIGATION (documentation/SECURITY.md)

### 1. Security Overview
The platform enforces defensive security practices at both the procedural PHP layer and database level to prevent common web application vulnerabilities (OWASP Top 10).

---

### 2. Core Security Mitigations

#### A. SQL Injection Prevention
- **PDO Prepared Statements Only**: All database operations use `db_query()`, `db_fetch_one()`, and `db_execute()` wrappers utilizing parametrized queries.
- **No Dynamic Query Concatenation**: Raw user input is NEVER concatenated into SQL strings.

#### B. Cross-Site Scripting (XSS) Protection
- **Output Escaping**: All user-supplied data rendered in HTML context is escaped using the `e()` helper function (`htmlspecialchars($str, ENT_QUOTES, 'UTF-8')`).
- **HTTP-Only Cookies**: Session cookies are configured with `HttpOnly` and `SameSite=Lax` flags to prevent JavaScript cookie theft.

#### C. Cross-Site Request Forgery (CSRF)
- **Anti-CSRF Tokens**: Form submissions generate a cryptographic 256-bit token (`generate_csrf_token()`) validated server-side using `verify_csrf_token()` with timing-attack resistant `hash_equals()`.

#### D. Session Fixation & Hijacking Protection
- **Session Regeneration**: Upon successful login, `session_regenerate_id(true)` invalidates the old session ID and issues a fresh identifier.
- **Inactivity Timeout**: Sessions automatically expire after 60 minutes of inactivity (`SESSION_TIMEOUT_SECONDS = 3600`).

#### E. Brute-Force Login Throttling
- **Account Lockout**: After 5 consecutive failed login attempts (`MAX_LOGIN_ATTEMPTS`), the target account is locked for 15 minutes (`LOCKOUT_TIME_MINUTES`).
- **Audit Logging**: Failed login attempts record IP addresses and user agents for security monitoring.

#### F. File Upload Hardening
- **Strict Extension & Size Validation**: Uploaded documents are checked against an explicit whitelist (`pdf`, `docx`, `jpg`, `png`) and size limit (5MB).
- **MIME & Storage Isolation**: Uploaded files are stored outside execution paths with non-executable permissions.

#### G. Privilege Escalation & Cross-Center Data Isolation
- **Server-Side Enforcement**: Center scoping (`check_center_access($centerId)`) and permission checks (`require_permission($perm)`) are enforced on the server before executing operations.
- **Hidden Element Defense**: Access control does not rely on hiding UI buttons; direct URL access without proper permissions returns an HTTP 403 Forbidden response.

---

### 3. Password Policy
- Passwords are hashed using PHP `password_hash()` with BCRYPT (`cost = 12`).
- Plain-text passwords are NEVER stored in the database or written to log files.

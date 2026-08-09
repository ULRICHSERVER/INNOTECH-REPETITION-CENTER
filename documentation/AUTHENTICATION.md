# INNOTECH REPETITION CENTER (ITECHS REPCEN)
## AUTHENTICATION & SESSION LIFECYCLE (documentation/AUTHENTICATION.md)

### 1. Authentication Overview
The platform uses a secure, session-based procedural PHP authentication architecture (`php/auth.php`) supporting four authorized roles:
1. **Super Admin**
2. **Center Admin**
3. **Tutor**
4. **Parent / Tutor Representative**

**Learners do NOT have login accounts or authentication privileges.**

---

### 2. Login Workflow

1. **Credential Submission**: User submits email and password over HTTPS.
2. **Sanitization**: Input parameters are sanitized (`sanitize_email()`).
3. **Account Lookup**: User record is retrieved from the `users` table via PDO prepared statements.
4. **Lockout Check**: System checks if `lock_until` is active. If active, login is denied immediately.
5. **Account Status Check**: System verifies account `status == 'active'`. Suspended or inactive accounts are blocked.
6. **Password Verification**: `password_verify($password, $user['password_hash'])` evaluates the input against BCRYPT hash.
7. **Failure Throttling**: On password mismatch, `failed_attempts` increments. Reaching 5 failures triggers a 15-minute lock.
8. **Session Initialization**: On success:
   - `failed_attempts` resets to 0.
   - `session_regenerate_id(true)` issues a fresh session key.
   - User identity array, role, center ID, and permissions are loaded into `$_SESSION['user']` and `$_SESSION['permissions']`.
   - Audit log records `LOGIN_SUCCESS`.

---

### 3. Session Timeout & Termination
- **Inactivity Timeout**: Sessions automatically expire after 1 hour (3600 seconds) of user idle time.
- **Explicit Logout**: Calling `auth_logout()` destroys session variables, clears session cookies (`setcookie`), invalidates server-side session state, and logs the event.

---

### 4. Code Sample (Procedural Authentication Usage)

```php
require_once __DIR__ . '/php/auth.php';

// Processing a login request
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!verify_csrf_token($_POST['csrf_token'] ?? '')) {
        die("Invalid CSRF token.");
    }

    $result = auth_login($_POST['email'], $_POST['password']);
    if ($result['success']) {
        header("Location: portal.php");
        exit;
    } else {
        $errorMessage = $result['message'];
    }
}
```

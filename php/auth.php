<?php
/**
 * INNOTECH REPETITION CENTER (ITECHS REPCEN)
 * AUTHENTICATION & SESSION ENGINE (php/auth.php)
 */

require_once __DIR__ . '/db.php';
require_once __DIR__ . '/security.php';
require_once __DIR__ . '/audit.php';

define('MAX_LOGIN_ATTEMPTS', 5);
define('LOCKOUT_TIME_MINUTES', 15);
define('SESSION_TIMEOUT_SECONDS', 3600); // 1 hour inactivity timeout

/**
 * Initialize Secure Session
 */
function init_secure_session() {
    if (session_status() === PHP_SESSION_NONE) {
        ini_set('session.cookie_httponly', 1);
        ini_set('session.use_only_cookies', 1);
        ini_set('session.cookie_samesite', 'Lax');
        session_start();
    }

    // Check inactivity timeout
    if (isset($_SESSION['last_activity'])) {
        if (time() - $_SESSION['last_activity'] > SESSION_TIMEOUT_SECONDS) {
            auth_logout('Session expired due to inactivity.');
        }
    }
    $_SESSION['last_activity'] = time();
}

/**
 * Authenticate User Credentials
 *
 * @param string $email
 * @param string $password
 * @return array
 */
function auth_login($email, $password) {
    init_secure_session();

    $cleanEmail = sanitize_email($email);
    if (empty($cleanEmail) || empty($password)) {
        return ['success' => false, 'message' => 'Please provide both email and password.'];
    }

    // Fetch user from DB
    $user = db_fetch_one("SELECT * FROM users WHERE email = ?", [$cleanEmail]);

    if (!$user) {
        return ['success' => false, 'message' => 'Invalid credentials.'];
    }

    // 1. Check if Account is Locked due to brute force attempts
    if ($user['lock_until'] && strtotime($user['lock_until']) > time()) {
        $minutesLeft = ceil((strtotime($user['lock_until']) - time()) / 60);
        log_audit_action($user['id'], 'LOGIN_BLOCKED_LOCKED', 'users:' . $user['id'], null, null, $user['center_id']);
        return [
            'success' => false,
            'message' => "Account is temporarily locked due to multiple failed login attempts. Try again in {$minutesLeft} minute(s)."
        ];
    }

    // 2. Check Account Status (active/inactive/suspended)
    if ($user['status'] !== 'active') {
        log_audit_action($user['id'], 'LOGIN_BLOCKED_INACTIVE', 'users:' . $user['id'], null, null, $user['center_id']);
        return [
            'success' => false,
            'message' => "Your account is currently {$user['status']}. Please contact the center administrator."
        ];
    }

    // 3. Verify Password using password_verify()
    if (!password_verify($password, $user['password_hash'])) {
        $attempts = $user['failed_attempts'] + 1;
        $lockUntil = null;

        if ($attempts >= MAX_LOGIN_ATTEMPTS) {
            $lockUntil = date('Y-m-d H:i:s', strtotime('+' . LOCKOUT_TIME_MINUTES . ' minutes'));
        }

        db_execute(
            "UPDATE users SET failed_attempts = ?, lock_until = ? WHERE id = ?",
            [$attempts, $lockUntil, $user['id']]
        );

        log_audit_action($user['id'], 'LOGIN_FAILED', 'users:' . $user['id'], null, ['attempts' => $attempts], $user['center_id']);

        return ['success' => false, 'message' => 'Invalid credentials.'];
    }

    // 4. Successful Authentication -> Regenerate Session ID to prevent fixation
    session_regenerate_id(true);

    // Reset failed attempts and update last_login_at
    db_execute(
        "UPDATE users SET failed_attempts = 0, lock_until = NULL, last_login_at = NOW() WHERE id = ?",
        [$user['id']]
    );

    // Fetch Role details
    $roleRow = db_fetch_one("SELECT * FROM roles WHERE id = ?", [$user['role_id']]);

    $_SESSION['user'] = [
        'id' => $user['id'],
        'user_code' => $user['user_code'],
        'center_id' => $user['center_id'],
        'role_id' => $user['role_id'],
        'role' => $user['role'],
        'role_display' => $roleRow['display_name'] ?? $user['role'],
        'first_name' => $user['first_name'],
        'last_name' => $user['last_name'],
        'full_name' => $user['first_name'] . ' ' . $user['last_name'],
        'email' => $user['email'],
        'language_pref' => $user['language_pref']
    ];

    // Fetch and cache user permissions in session
    $perms = db_fetch_all(
        "SELECT p.permission_code FROM permissions p 
         JOIN role_permissions rp ON rp.permission_id = p.id 
         WHERE rp.role_id = ?",
        [$user['role_id']]
    );
    $_SESSION['permissions'] = array_column($perms, 'permission_code');
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));

    log_audit_action($user['id'], 'LOGIN_SUCCESS', 'users:' . $user['id'], null, null, $user['center_id']);

    return ['success' => true, 'user' => $_SESSION['user']];
}

/**
 * Logout Current User
 */
function auth_logout($reason = null) {
    init_secure_session();

    if (isset($_SESSION['user']['id'])) {
        log_audit_action(
            $_SESSION['user']['id'],
            'LOGOUT',
            'users:' . $_SESSION['user']['id'],
            null,
            ['reason' => $reason],
            $_SESSION['user']['center_id']
        );
    }

    $_SESSION = array();

    if (ini_get("session.use_cookies")) {
        $params = session_get_cookie_params();
        setcookie(
            session_name(),
            '',
            time() - 42000,
            $params["path"],
            $params["domain"],
            $params["secure"],
            $params["httponly"]
        );
    }

    session_destroy();
}

/**
 * Hash Password securely using password_hash() with BCRYPT
 */
function hash_user_password($plainPassword) {
    return password_hash($plainPassword, PASSWORD_BCRYPT, ['cost' => 12]);
}

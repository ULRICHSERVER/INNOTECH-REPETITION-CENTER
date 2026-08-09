<?php
/**
 * INNOTECH REPETITION CENTER (ITECHS REPCEN)
 * PERMISSION & CENTER SCOPING ENGINE (php/permissions.php)
 */

require_once __DIR__ . '/db.php';

/**
 * Get currently authenticated session user array
 */
function get_current_user_data() {
    if (session_status() === PHP_SESSION_NONE) {
        session_start();
    }
    return $_SESSION['user'] ?? null;
}

/**
 * Get user role string ('superadmin', 'admin', 'tutor', 'parent')
 */
function get_user_role() {
    $user = get_current_user_data();
    return $user['role'] ?? 'guest';
}

/**
 * Get assigned center ID for current user
 */
function get_current_center_id() {
    $user = get_current_user_data();
    return $user['center_id'] ?? null;
}

/**
 * Check if user is Super Admin
 */
function is_super_admin() {
    return get_user_role() === 'superadmin';
}

/**
 * Check if user has explicit permission code
 */
function has_permission($permissionCode) {
    $user = get_current_user_data();
    if (!$user) {
        return false;
    }

    // Superadmin possesses all global permissions implicitly
    if ($user['role'] === 'superadmin') {
        return true;
    }

    // Check cached session permissions or database
    if (isset($_SESSION['permissions'])) {
        return in_array($permissionCode, $_SESSION['permissions'], true);
    }

    $sql = "SELECT p.permission_code 
            FROM permissions p
            JOIN role_permissions rp ON rp.permission_id = p.id
            WHERE rp.role_id = ?";
    $rows = db_fetch_all($sql, [$user['role_id']]);
    $userPerms = array_column($rows, 'permission_code');
    $_SESSION['permissions'] = $userPerms;

    return in_array($permissionCode, $userPerms, true);
}

/**
 * Enforce center ownership boundary
 * A Center Admin or Tutor cannot view/edit another center's record unless Superadmin
 */
function check_center_access($targetCenterId) {
    if (is_super_admin()) {
        return true; // Superadmin has global scope
    }

    $userCenterId = get_current_center_id();
    if (!$userCenterId || (int)$userCenterId !== (int)$targetCenterId) {
        return false;
    }

    return true;
}

/**
 * Strict server-side permission check die/redirect helper
 */
function require_permission($permissionCode) {
    if (!has_permission($permissionCode)) {
        http_response_code(403);
        die("403 Forbidden: You do not have permission to perform this operation ($permissionCode).");
    }
}

/**
 * Strict server-side center boundary enforcement helper
 */
function require_center_access($targetCenterId) {
    if (!check_center_access($targetCenterId)) {
        http_response_code(403);
        die("403 Forbidden: Cross-center access denied.");
    }
}

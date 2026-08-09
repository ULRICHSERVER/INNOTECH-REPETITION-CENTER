<?php
/**
 * INNOTECH REPETITION CENTER (ITECHS REPCEN)
 * AUDIT LOGGING ENGINE (php/audit.php)
 */

require_once __DIR__ . '/db.php';

/**
 * Record a procedural Audit Log entry
 *
 * @param int|null $userId
 * @param string $action
 * @param string|null $targetRecord e.g. 'users:12'
 * @param array|null $previousValue
 * @param array|null $newValue
 * @param int|null $centerId
 * @return bool
 */
function log_audit_action($userId, $action, $targetRecord = null, $previousValue = null, $newValue = null, $centerId = null) {
    // Sanitize any password fields from log payloads
    $sanitize = function ($data) use (&$sanitize) {
        if (!is_array($data)) return $data;
        $clean = [];
        foreach ($data as $k => $v) {
            if (in_array(strtolower($k), ['password', 'password_hash', 'current_password', 'new_password', 'secret', 'token'], true)) {
                $clean[$k] = '[REDACTED]';
            } elseif (is_array($v)) {
                $clean[$k] = $sanitize($v);
            } else {
                $clean[$k] = $v;
            }
        }
        return $clean;
    };

    $prevJson = $previousValue !== null ? json_encode($sanitize($previousValue)) : null;
    $newJson = $newValue !== null ? json_encode($sanitize($newValue)) : null;

    $ipAddress = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
    $userAgent = $_SERVER['HTTP_USER_AGENT'] ?? 'CLI / Unknown';

    $sql = "INSERT INTO audit_logs (user_id, center_id, action, target_record, previous_value, new_value, ip_address, user_agent)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)";

    try {
        db_execute($sql, [
            $userId,
            $centerId,
            strtoupper($action),
            $targetRecord,
            $prevJson,
            $newJson,
            $ipAddress,
            substr($userAgent, 0, 500)
        ]);
        return true;
    } catch (Exception $e) {
        error_log("Audit Log Failure: " . $e->getMessage());
        return false;
    }
}

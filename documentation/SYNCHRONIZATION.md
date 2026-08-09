# ITECHS REPCEN SYNCHRONIZATION ENGINE SPECIFICATION

## Overview
The synchronization engine orchestrates secure data transfer between client IndexedDB local stores and the master ITECHS REPCEN backend.

---

## 1. Synchronization Pipeline Architecture

```
Offline Data (IndexedDB)
        ↓
    Sync Queue
        ↓
Connection Detection (Heartbeat Ping)
        ↓
Secure Synchronization (POST /api/sync/process-queue)
        ↓
Server Validation (Replay Guard & Financial Proofs)
        ↓
Conflict Detection (Version Comparison)
        ↓
Conflict Resolution Engine
        ↓
Successful Sync & Local Data Updated
```

---

## 2. Network & Sync Status States

The user interface displays continuous status indicators:

| Status Badge | Visual Indicator | Description |
| :--- | :--- | :--- |
| **Online** | Emerald Solid | Connected to server with queue fully empty. |
| **Offline** | Amber Solid | Disconnected or in Simulated Offline mode; operating on local cache. |
| **Syncing** | Blue Spinning Pulse | Uploading queued actions or downloading master snapshot. |
| **Synced** | Emerald Checkmark | Synchronization completed successfully. |
| **Sync Failed** | Red Alert Triangle | Network or server error encountered during sync; queue retained safely. |
| **Pending Changes** | Amber Badge Count | Offline changes queued waiting for network upload. |

---

## 3. Server Endpoints

### 1. `GET /api/sync/ping`
Lightweight connection latency check returning server timestamp and engine version.

### 2. `GET /api/sync/bootstrap`
Returns master snapshot of parents, learners, repetitions, schedules, sessions, attendance, payments, expenses, notes, messages, and settings for local IndexedDB caching.

### 3. `POST /api/sync/process-queue`
Processes an array of `QueuedSyncAction` objects.
- Verifies action nonces (`actionId`) against `processedSyncNonces` set to prevent replay attacks.
- Enforces strict financial record validation for payments and expenses.
- Performs version comparison on edited entities to detect concurrent modifications.

### 4. `POST /api/sync/resolve-conflict`
Applies chosen resolution strategy (`Keep local`, `Keep server`, `Merge`, `Ask authorized administrator`) to resolved conflicts.

---

## 4. Financial Record Protection & Audit Guarantees

Financial transactions (student fee payments and repetition center expenses) require enhanced audit protection:
- Transaction amounts must strictly be numeric and greater than zero (`amount > 0`).
- Every offline financial action receives an immutable cryptographic audit hash: `FIN-AUDIT-${actionId}-${amount}-${currency}-${timestamp}`.
- Financial records are NEVER silently overwritten or deleted during sync. Potential duplicate or conflicting financial entries are flagged for administrator audit review.

---

## 5. Retry Strategy & Resilience

If synchronization fails due to intermittent connectivity:
- The queue remains intact in local IndexedDB.
- `attempts` counter is incremented per queued action.
- Automatic retries execute upon network restoration or periodic heartbeat checks.

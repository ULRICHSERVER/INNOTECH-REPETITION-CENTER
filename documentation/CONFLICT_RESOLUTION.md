# ITECHS REPCEN CONFLICT RESOLUTION SPECIFICATION

## Overview
When multiple tutors, administrators, or parents modify the same record concurrently across different devices while offline, conflict detection prevents silent data loss or overwrites.

---

## 1. Conflict Metadata Structure

Every detected conflict captures complete provenance metadata:

- **Record**: Human-readable entity label (e.g., `Learner: Jean-Paul Nsogo`).
- **Timestamp**: ISO 8601 creation time of local action.
- **User**: Name/ID of user making the offline change.
- **Device**: Device fingerprint (`deviceId`).
- **Version**: Local client entity version tag vs Server master version.
- **Local Data**: Full JSON payload captured on client device.
- **Server Data**: Full JSON payload currently residing in master database.

---

## 2. Conflict Detection Mechanism

During `/api/sync/process-queue` processing:
1. The server compares the entity's current server version tag (`serverVersion`) against the incoming action's base version tag (`clientVersion`).
2. If `serverVersion > clientVersion`, the incoming mutation is flagged as a **Version Conflict**.
3. A `SyncConflict` record is generated and stored in `syncConflicts` database queue, returning `status: 'CONFLICT'` to the syncing client.

---

## 3. Allowed Resolution Strategies

The Conflict Resolution Hub provides four explicit resolution strategies:

### 1. `Keep local`
- **Behavior**: Applies the offline client's modification over the server record.
- **Result**: Server record updated, server version incremented, conflict status set to `KeepLocal`.

### 2. `Keep server`
- **Behavior**: Discards the offline client mutation and preserves the current server record unchanged.
- **Result**: Conflict marked resolved as `KeepServer`.

### 3. `Merge`
- **Behavior**: Combines non-conflicting fields from both local and server payloads (or user-customized merged fields).
- **Result**: Server entity updated with merged data, version incremented, conflict status set to `Merged`.

### 4. `Ask authorized administrator`
- **Behavior**: Escalates the conflict to the administrator dashboard.
- **Result**: Conflict status set to `EscalatedToAdmin`, awaiting explicit review by a center administrator.

---

## 4. Audit Trail & Financial Protection

- All conflict resolutions log the resolving user's ID, resolution timestamp, and chosen strategy.
- **Financial Record Exclusion**: Financial payments and expenses are NEVER auto-merged or silently discarded. Any financial discrepancy is unconditionally escalated to administrators for audit verification.

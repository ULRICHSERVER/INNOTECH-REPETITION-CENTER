# INNOTECH REPETITION CENTER (IRC) - PLAN LIMITS & ENFORCEMENT SPECIFICATION

## Overview & Enforcement Mandate
In strict accordance with the IRC operational specification ("*Do not merely display limits. Actually enforce them.*"), all resource allocation and entity creation endpoints evaluate current system usage against active subscription caps before permitting data modification.

If a center attempts an operation that exceeds their plan's limits, the backend rejects the request with HTTP Status `403 Forbidden`, accompanied by a structured `limitCheck` response object.

---

## Controlled Resources & Caps

| Resource Type | Plan Limit Property | Enforcing Middleware / Endpoint | Action Taken on Breach |
| :--- | :--- | :--- | :--- |
| **Learners** | `limits.maxLearners` | `POST /api/groups/auto-assign` | Blocks new learner auto-assignment; returns HTTP 403. |
| **Repetitions** | `limits.maxRepetitions` | `POST /api/requests` | Blocks creation of new repetition requests; returns HTTP 403. |
| **Admins** | `limits.maxAdmins` | `checkResourceLimit('admins')` | Blocks addition of new admin/staff user accounts. |
| **Centers** | `limits.maxCenters` | `checkResourceLimit('centers')` | Blocks creation of additional repetition branches. |
| **Parents** | `limits.maxParents` | `checkResourceLimit('parents')` | Blocks creation/linking of new parent accounts. |
| **Storage (MB)** | `limits.maxStorageMB` | `checkResourceLimit('storage')` | Blocks document/media file uploads exceeding allocated MB. |

---

## Limit Enforcement Algorithm (`checkResourceLimit`)

```typescript
export function checkResourceLimit(
  resourceType: 'centers' | 'admins' | 'parents' | 'learners' | 'repetitions' | 'storage',
  requestedIncrement: number = 1
): PlanLimitCheckResult
```

### Evaluation Logic:
1. **Retrieve Active Subscription**: Fetches the center's active subscription (`status === 'Active'`). If no subscription exists, falls back to the default `FREE` plan.
2. **Calculate Current Usage**: Aggregates total items across `dbData`:
   * `centersCount`: Length of center records
   * `adminsCount`: Count of admin users
   * `parentsCount`: Count of unique parent contacts
   * `learnersCount`: Total learners enrolled across active groups
   * `repetitionsCount`: Count of public/registered repetition records & requests
   * `storageMBUsed`: Estimated database and file storage in MB
3. **Compare Against Max Cap**:
   * If `maxCap === -1`: Operation is **ALLOWED** (Unlimited tier).
   * If `currentUsage + requestedIncrement > maxCap`: Operation is **BLOCKED**.
4. **Result Format**:
   ```json
   {
     "allowed": false,
     "limitReached": true,
     "currentUsage": 50,
     "maxCap": 50,
     "resourceType": "learners",
     "message": "Plan limit reached for learners (50 / 50). Please upgrade your subscription plan to add more learners."
   }
   ```

---

## Frontend Enforcement & Alert UI
1. **Real-time Usage Meters**: Progress bars display percentage usage (0% to 100%) for Learners, Repetitions, Parents, Admins, Centers, and Storage.
2. **Visual Warning Banners**:
   * **Amber Warning (80% - 99%)**: Displays "Approaching capacity limit" notice.
   * **Red Error (100%)**: Displays "Limit Exceeded! Upgrade Required" notice with direct "Upgrade Plan" quick-action button.
3. **Graceful Error Toasting**: When API calls return `403 Limit Reached`, the frontend pops up a clear upgrade dialog guiding the administrator to switch to `PRO`, `PREMIUM`, or `UNLIMITED` plans.

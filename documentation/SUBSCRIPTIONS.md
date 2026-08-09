# INNOTECH REPETITION CENTER (IRC) - SUBSCRIPTIONS SPECIFICATION

## Overview
The Subscription module manages center subscriptions, payment verification, automatic renewals, plan switching, and status state transitions.

## Subscription Workflow Lifecycle
1. **Plan Selection**: Center Admin reviews available published plans in the "Plan & Limits" tab.
2. **Subscription Initiation**: Center submits plan choice along with preferred billing cycle (Monthly, Yearly) and local payment method (MTN Mobile Money, Orange Money, Bank Wire, Cash).
3. **Activation**: The backend provisions a `CenterSubscription` record with start date, end date, active plan reference, and status set to `Active`.
4. **Limit Application**: The active subscription plan limits immediately bind to the center's current usage statistics.
5. **Monitoring**: The system continuously tracks current usage against plan caps, warning administrators when approaching 80% capacity or blocking actions at 100%.
6. **Renewal / Upgrade / Downgrade**: Center Admins can renew existing plans or switch tiers at any time.

---

## Subscription Record Data Structure
Each subscription object contains:
* `id`: Unique identifier (e.g. `SUB-2026-001`)
* `centerId`: Identifier of the subscriber learning center (e.g. `CTR-001`)
* `centerName`: Full display name of the center
* `planId`: Reference ID to `IRCPlan` (e.g. `PLAN-PRO`)
* `planCode`: Plan code (e.g. `PRO`)
* `planName`: Display name of the active plan
* `price`: Amount charged in XAF
* `currency`: Currency code (`XAF`)
* `billingCycle`: `Monthly` | `Yearly` | `One-Time` | `Lifetime`
* `status`: `Active` | `Pending` | `Expired` | `Cancelled` | `Suspended` | `Trial`
* `startDate`: Subscription start timestamp (`YYYY-MM-DD`)
* `endDate`: Subscription expiration timestamp (`YYYY-MM-DD`)
* `autoRenew`: Boolean indicating auto-renewal status
* `paymentMethod`: `MTN Mobile Money` | `Orange Money` | `Bank Transfer` | `Cash`
* `notes`: Additional notes or transaction references

---

## Subscription API Endpoints

### 1. `GET /api/subscriptions`
Retrieves all center subscription history and current status logs.

### 2. `POST /api/subscriptions`
Creates a new subscription or updates an active center subscription when upgrading/downgrading.
* **Payload**:
  ```json
  {
    "planId": "PLAN-PREMIUM",
    "planCode": "PREMIUM",
    "centerId": "CTR-001",
    "centerName": "INNOTECH REPETITION CENTER",
    "billingCycle": "Monthly",
    "paymentMethod": "MTN Mobile Money",
    "notes": "Upgraded to Premium tier for Douala center"
  }
  ```

### 3. `POST /api/subscriptions/:id/renew`
Extends an active or expired subscription by 30 days (for Monthly) or 365 days (for Yearly).

### 4. `POST /api/subscriptions/:id/status`
Updates subscription status (`Active`, `Expired`, `Suspended`, `Cancelled`).

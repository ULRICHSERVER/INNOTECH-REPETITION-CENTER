# INNOTECH REPETITION CENTER (IRC) - PLANS SPECIFICATION

## Overview
The Plans module in the INNOTECH REPETITION CENTER (IRC) system provides configurable subscription tiers for learning centers across Cameroon (Douala, Yaoundé, Bafoussam, Garoua, Bamenda) and internationally.

## Architecture Principles
* **NO MVC Pattern**: Direct type-safe data access and centralized JSON-persisted state via `dbData` in `server.ts`.
* **Configurable Tiers**: Pre-configured tiers serve as base templates and remain fully editable by Super Admins.
* **Strict Limit Enforcement**: Limits are not merely displayed; backend middleware (`checkResourceLimit`) strictly halts operations exceeding tier thresholds.

---

## Default Plan Tiers

### 1. FREE Plan (`FREE`)
* **Price**: 0 XAF
* **Billing Cycle**: Monthly / Lifetime
* **Target Audience**: Trial centers, single-tutor setups, or small neighborhood study groups.
* **Included Resource Limits**:
  * Centers Allowed: `1`
  * Admins Allowed: `1`
  * Parents Allowed: `10`
  * Learners Allowed: `10`
  * Repetitions Allowed: `20`
  * Storage Allowed: `250 MB`
* **Features Included**:
  * Chat / Messaging: Enabled
  * Basic Reports: Enabled
  * Financial Management: Disabled
  * Advertisements: Enabled (Ad-Supported)
  * Offline Storage: Disabled
  * Backup: Disabled
  * Advanced Analytics: Disabled

---

### 2. PRO Plan (`PRO`)
* **Price**: 25,000 XAF
* **Billing Cycle**: Monthly
* **Target Audience**: Growing repetition centers with multiple classrooms and tutors.
* **Included Resource Limits**:
  * Centers Allowed: `3`
  * Admins Allowed: `5`
  * Parents Allowed: `50`
  * Learners Allowed: `50`
  * Repetitions Allowed: `100`
  * Storage Allowed: `2,000 MB (2 GB)`
* **Features Included**:
  * Chat / Messaging: Enabled
  * Center Reports & Invoicing: Enabled
  * Financial Ledger & Invoicing: Enabled
  * Advertisements: Disabled (Ad-Free)
  * Offline Storage: Enabled
  * Backup: Enabled
  * Advanced Analytics: Disabled

---

### 3. PREMIUM Plan (`PREMIUM`)
* **Price**: 65,000 XAF
* **Billing Cycle**: Monthly
* **Target Audience**: Regional repetition networks with multiple branches and intensive exam preparation programs.
* **Included Resource Limits**:
  * Centers Allowed: `10`
  * Admins Allowed: `20`
  * Parents Allowed: `250`
  * Learners Allowed: `250`
  * Repetitions Allowed: `500`
  * Storage Allowed: `10,000 MB (10 GB)`
* **Features Included**:
  * Chat / Messaging: Enabled
  * Reports & Custom Exports: Enabled
  * Financial Ledger: Enabled
  * Advertisements: Disabled (Ad-Free)
  * Offline Storage: Enabled
  * Backup: Enabled
  * Advanced Analytics: Enabled

---

### 4. UNLIMITED Plan (`UNLIMITED`)
* **Price**: 150,000 XAF
* **Billing Cycle**: Yearly
* **Target Audience**: Enterprise educational franchises, national repetition networks, and partner university prep centers.
* **Included Resource Limits**:
  * Centers Allowed: `Unlimited (-1)`
  * Admins Allowed: `Unlimited (-1)`
  * Parents Allowed: `Unlimited (-1)`
  * Learners Allowed: `Unlimited (-1)`
  * Repetitions Allowed: `Unlimited (-1)`
  * Storage Allowed: `Unlimited (-1)`
* **Features Included**:
  * All platform features unlocked, dedicated backup retention, advanced analytics, custom export templates, and priority technical support.

---

## Super Admin Management Capabilities
Super Admins can perform full lifecycle management via the Super Admin Workspace UI or REST API (`/api/plans`):
1. **Create Plan**: Define custom plan code, name, description, price, currency, and billing cycle.
2. **Configure Features**: Selectively toggle chat, reports, finance, advertisements, offline storage, backup, and advanced analytics.
3. **Configure Limits**: Set exact maximum caps or `-1` for uncapped resources.
4. **Publish / Draft / Archive**: Control plan visibility and subscription availability.

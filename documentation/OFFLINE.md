# ITECHS REPCEN OFFLINE ARCHITECTURE & LOCAL STORAGE SPECIFICATION

## Overview
**ITECHS REPCEN OFFLINE** guarantees uninterrupted educational repetition center management across Cameroon and offline environments when internet access is lost, congested, or intermittent.

The system strictly avoids displaying non-functional error screens such as *"You are offline"*. Instead, it automatically switches to a high-performance **IndexedDB local data engine**, rendering cached records and accepting queued administrative mutations.

---

## 1. Cached Data Architecture
Where previously synchronized, the offline cache persistently stores:

- **Dashboard Summaries**: High-level metrics, active repetition centers, revenue counters, and active session totals.
- **Parent Records**: Contact details, linked learners, outstanding balance, and communication history.
- **Learner Records**: Full student profiles, academic grade levels, subsystem (Anglophone/Francophone), assigned repetition subjects, attendance percentages.
- **Repetition Records**: Subject units, syllabus topics, target exams (BACC, BEPC, GCE O/A Levels), assigned tutors.
- **Schedules & Timetables**: Weekly tutoring slots, room/online room links, recurring time blocks.
- **Sessions**: Upcoming and historical repetition sessions, logged start/end times, tutor notes.
- **Attendance Records**: Present/absent/excused records, arrival timestamps, parental SMS verification logs.
- **Finance Records**: Fee payments, tutor disbursements, operational expenses, payment methods (MTN MoMo, Orange Money, Cash).
- **Notes & Observation Documents**: Tutor observations, learner progress summaries, administrative notes.
- **Messages**: Queued SMS/portal messages, parent notifications.
- **Settings & Public Information**: Center profile, public announcements, news, FAQs, pricing plans.

---

## 2. Permitted Offline Actions
When operating offline, users can perform mutations which are safely appended to the client-side **Sync Queue**:

1. **Add Learner**: Enqueues new learner profile with temporary local UUID.
2. **Edit Learner**: Modifies student details, incrementing local version tag for conflict detection.
3. **Add Session**: Schedules or logs a repetition session.
4. **Record Attendance**: Marks student presence/absence with local timestamp.
5. **Add Payment**: Logs fee payment with immutable cryptographic client audit hash (`FIN-AUDIT-...`).
6. **Add Expense**: Records operational expense with audit hash.
7. **Create Note**: Drafts tutor observations or administrative notes.
8. **Update Schedule**: Modifies tutoring timetables.
9. **Send Queued Message**: Drafts parent notifications for automated delivery upon reconnection.

---

## 3. Storage Layer Stack

- **Service Worker (`sw.js`)**: Intercepts HTTP requests and serves static assets (`index.html`, JavaScript bundles, manifests) via browser Cache API.
- **IndexedDB Store (`ITECHS_REPCEN_OFFLINE_DB`)**: Stores structured application data snapshots (`cache` store) and queued offline mutations (`queue` store).
- **LocalStorage Fallback**: Operates automatically in restricted iframe/sandbox environments if IndexedDB access is disabled or restricted.

---

## 4. Security & Sensitive Secret Protection

- **No Unsafe Secret Storage**: Secret API keys, admin root credentials, or plain text financial tokens are NEVER stored in browser storage.
- **Authenticated Synchronization**: All queue uploads require valid session authorization headers (`Bearer` JWT / session cookies).
- **Nonce Replay Prevention**: Every queued action receives a unique nonce (`actionId`). The backend maintains a processed nonces set to block request replay attacks.

---

## 5. Browser Limitations & Resilience

- **Background Sync Availability**: Standard Web Background Sync API is used where available; however, a robust heartbeat polling engine (`/api/sync/ping` every 15s) and manual sync triggers ensure complete cross-browser compatibility across mobile and desktop devices.

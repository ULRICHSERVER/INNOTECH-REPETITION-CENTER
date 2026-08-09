# INNOTECH REPETITION CENTER — Parent Customer System

## Overview
The **Parent/Tutor** is the primary account holder and financial contract owner within INNOTECH REPETITION CENTER. All registered learners (students) are managed as child records attached directly to the Parent Account.

---

## 1. Parent Profile Attributes
Every parent account maintains complete profile information:
- **Identity:** Full Name, Gender, Date of Birth, Nationality
- **Contact Channels:** Phone 1 (Primary), Phone 2 (Secondary), WhatsApp Number, Email Address
- **Geographic Location:** Region, Division, Subdivision, Quarter Home Address
- **Professional Details:** Occupation, Employer
- **Security & Preferences:** Username, Password, Preferred Language (English/French), Communication Preferences (WhatsApp/SMS/Email/Phone), Emergency Contact, Notes
- **Status & Auditing:** Account Status (`Active`, `Pending_Verification`, `Suspended`), Activation Date, Automated Notification Toggles

---

## 2. Security & Privacy Protection
- Parent profiles are authenticated via hashed passwords and role-based session tokens.
- Personal contact information and home address details are restricted to verified pedagogical center administrators and matched tutors.
- Parents cannot modify administrative contract fields or tutor payout calculations.

---

## 3. Parent Dashboard Overview
The Parent Dashboard provides a view-oriented management workspace with 15 sections:
1. **Dashboard:** Key metrics, active child records, unverified session alerts, and account balance.
2. **Children / Learners:** Comprehensive list of learner records (`LRN-2026-xxx`), academic level, school name, and target goals.
3. **Attendance & Verification:** Complete session log table with single-click parent verification for tutor attendance and topics covered.
4. **Payments & Transactions:** History of mobile money (MTN MoMo, Orange Money) and cash payments.
5. **Official Receipts:** Transaction receipts generated for tuition payments (`RCP-2026-xxx`).
6. **Monthly Invoices:** Monthly billing statements, payment status, and due dates.
7. **Homework & Session Logs (Cahier de Texte):** Detailed exercises completed during repetition sessions and homework assigned by tutors.
8. **Weekly Schedules:** Interactive timetable displaying session days and time slots.
9. **Announcements:** Official center news, mock exam notices, and pedagogical directives.
10. **Center Messages:** Direct messaging thread with center coordinators and tutors.
11. **AI Academic Advisor:** AI Assistant guiding parents on revision strategies and homework support.
12. **Downloads & Documents:** PDF access to repetition agreements and syllabus guides.
13. **Notifications:** Real-time system alerts regarding payment confirmations and tutor logs.
14. **Profile Details:** Read-only and updateable parent contact information.
15. **Language Switcher:** Instant English / French portal localization toggle.

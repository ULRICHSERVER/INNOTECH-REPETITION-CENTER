# INNOTECH REPETITION CENTER — REPETITION LIFECYCLE & REQUEST WORKFLOW

## Overview

The Repetition Lifecycle governs the complete process from initial public or parent repetition request submission to active repetition monitoring, financial record keeping, and final completion.

---

## 1. Repetition Request Workflow Steps

When a visitor or parent initiates a repetition request (via the Request Wizard or Public Interface), the following 10 steps are collected:

1. **Repetition Delivery Selection**: `Physical Repetition` OR `Online Repetition`
2. **Service Package Selection**: Standard Home Repetition, Small Group E-Repetition, Exam Prep Bootcamp, Executive Coaching, etc.
3. **Category Selection**: Primary, Secondary, University, or Workers.
4. **Group/Type Structure**: Individual 1-on-1, Small Group, Family, or Exam Prep.
5. **Subject Selection**: Mathematics, Physics-Chemistry, French, English, Computer Science, etc.
6. **Learner Information**: Full Name, Academic Class/Level, Medical Notes, Special Needs, School Attending.
7. **Preferred Schedule**: Days of the week (e.g. Mon/Wed/Fri), time slot (e.g. 16:00 - 18:00), session duration.
8. **Location & Delivery Details**: Physical address/quarter or virtual room branch.
9. **Parent/Tutor Contact Information**: Full Name, Phone, WhatsApp, Email, Home Address.
10. **Custom Notes & Submission**: Message details, generating a unique **Repetition Request ID** (e.g. `REQ-2026-001`).

---

## 2. Repetition Request Status Lifecycle

A Repetition Request transitions through the following formal status states:

1. `New`: Newly submitted request awaiting administrative pedagogical review.
2. `Under Review`: Assigned to the Pedagogical Director for evaluation and tutor matching.
3. `Contacted`: Center administration has reached out to the parent via WhatsApp/Phone/Email to clarify details.
4. `Accepted`: Request details and schedule have been validated and approved by the center.
5. `Waiting for Payment`: Invoice generated; awaiting registration/tuition fee confirmation.
6. `Scheduled`: Timetable and room/virtual branch assigned.
7. `Active`: Converted into an official **Repetition Record** (`REP-2026-001`) with assigned tutor and active sessions.
8. `Completed`: Academic repetition term successfully concluded.
9. `Cancelled`: Request cancelled by parent or center.
10. `Rejected`: Request declined due to capacity or scheduling conflicts.

---

## 3. Repetition Record Schema

When a request is accepted and activated, a permanent **Repetition Record** is created with the following schema:

- **ID / Code**: Unique identifier (e.g., `REP-2026-001`).
- **Center**: Assigned branch (e.g., `Douala Akwa Main Branch`).
- **Parent Details**: Parent Name, Phone, Email.
- **Learner Details**: Learner Name, Academic Class.
- **Service & Mode**: Physical or Online.
- **Tutor**: Assigned certified tutor.
- **Dates**: Start Date, End Date.
- **Status**: `pending_tutor`, `active`, `paused`, `completed`, `cancelled`.
- **Schedule**: Days, Start Time, End Time, Frequency, Session Duration, Recurrence.
- **Finance**: Package, Price (XAF), Discount, Paid Amount, Due Amount, Payment Deadline, Payment Status (`Unpaid`, `Partially_Paid`, `Paid`).
- **Progress**: Total Session Count, Completed Sessions, Cancelled Sessions, Attendance Rate (%), Progress Notes, Observations.

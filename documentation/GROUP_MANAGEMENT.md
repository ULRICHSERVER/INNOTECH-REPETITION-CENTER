# INNOTECH REPETITION CENTER — GROUP MANAGEMENT & ASSIGNMENT SPECIFICATION

## Overview

Group Management enables INNOTECH REPETITION CENTER administrators to organize, group, merge, split, and transfer learners across structured repetition cohorts while strictly respecting center capacity, delivery modes, and academic levels.

---

## 1. Group Structure & Naming Conventions

Groups are identified by standardized group codes based on academic category, delivery mode, and timetable slot:

- **Primary Groups (`P-01`, `P-02`, `P-03`)**: Form 1 / Primary Class 6 cohorts (e.g., `Primary Excellence Group 1`, `Primary STEM Drill 2`).
- **Secondary Groups (`S-01`, `S-02`)**: Form 3, Form 4, 3ème BEPC/GCE O-Level cohorts (e.g., `Secondary STEM GCE O-Level`, `Secondary Arts & French 3ème`).
- **University Groups (`U-01`)**: University entrance prep (e.g., Polytech / ENAM Competitive Exam Drill).
- **Workers Groups (`W-01`)**: Executive adult bilingual coaching cohorts.
- **Timetable Specific Batches**:
  - `Evening`: Evening homework club (18:00 - 20:00).
  - `Weekend`: Saturday & Sunday intensive drill (13:00 - 16:00).
  - `Holiday`: Holiday refresher bootcamp.
  - `Online Morning`: Virtual morning group session.
  - `Online Night`: Virtual evening intensive session.

---

## 2. Group Properties

Each group maintains the following strict parameters:
- **Group Code**: Unique string (e.g. `P-01`, `S-01`).
- **Capacity**: Maximum seats per section (e.g. 6 seats for Primary, 8 for Secondary, 10 for Online).
- **Center Branch & Room**: Physical room (e.g. `Room 101`, `Room 204`) or Virtual Room (e.g. `Virtual Room 1`).
- **Tutor**: Assigned certified tutor.
- **Timetable**: Scheduled days and time slot.
- **Delivery Mode**: `Physical` OR `Online`.
- **Learner Records**: Enrolled learners with learner codes, class level, parent name, and parent phone.
- **Attendance & Performance Metrics**: Group average attendance rate (%) and performance score (e.g. `17.5 / 20`).

---

## 3. Group Operations Logic

### A. Creating Groups
Admins specify Group Code, Name, Category, Capacity, Room, Center Branch, Timetable, and Delivery Mode.

### B. Group Merging
Two under-capacity groups can be merged into a single target group.
- All enrolled learners from the Source Group are transferred into the Target Group.
- The Source Group status is updated to `Archived`.

### C. Group Splitting
Over-subscribed or large groups can be split into sub-sections (e.g. `S-01` into `S-01-B`).
- Selected learner records are moved into the newly created section with its own room assignment.

### D. Learner Transfer
Learners can be transferred from Source Group A to Target Group B.
- **Enforcement**: Transfers are automatically rejected if Target Group capacity is full.

### E. Automatic Group Assignment
When a new learner registers, the system automatically matches an active group based on:
1. Category Track (Primary, Secondary, University, Workers)
2. Delivery Mode (Physical vs Online)
3. Available Capacity Seats (< Capacity Limit)

---

## 4. Multi-Child Parent Rule

Learners are managed records under the Parent Account.
- **Rule**: A single parent (e.g. Jean Dupont) can have multiple children enrolled in completely different groups (e.g. Marc Dupont in `S-01` Secondary STEM, Sophie Dupont in `P-01` Primary Excellence).
- Both children's academic progress, attendance, and session logs remain unified under the parent's single dashboard view.

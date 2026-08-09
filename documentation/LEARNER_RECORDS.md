# INNOTECH REPETITION CENTER — Learner Records & Non-Account Principle

## Fundamental Principle: Non-Account Learners
**CRITICAL ARCHITECTURAL REQUIREMENT:**
- Learners MUST NOT have separate user accounts, usernames, passwords, or login capabilities.
- The parent/tutor account owner strictly owns all learner records.
- All session logs, attendance verifications, and academic evaluations are accessed directly through the Parent Dashboard.

---

## 1. Learner Record Fields
Each learner record supports comprehensive profile and academic data:

### General Information
- **Learner Code:** Unique tracking number format (e.g. `LRN-2026-001`)
- **Full Name:** Child full name
- **Photo / Avatar:** Profile photo or avatar selector
- **Gender & Birthday:** Gender, Date of Birth
- **School & Class:** Current school name and class level (Primary SIL-CM2, Secondary 6ème-Terminale / Form 1-Upper Sixth)
- **Pedagogical Center Branch:** Douala Akwa, Yaoundé Bastos, Bafoussam, or Online Virtual Room
- **Category:** Primary, Secondary, University, Workers
- **Health & Transport:** Medical notes (e.g. allergies, asthma), transport requirement, special educational needs
- **Guardian & Previous Repetition:** Guardian name, previous repetition history, administrative remarks

### Academic Profile
- **Subjects:** Target repetition subjects (Mathematics, Physics, Chemistry, Biology, French, English, Computer Science, etc.)
- **Academic Level & Target:** Exam target (e.g. BEPC, GCE O-Level, Baccalauréat, GCE A-Level, Polytech Entrance)
- **Weak Subjects:** Specific weakness areas needing intensive drill
- **Preferred Tutor Gender:** Male, Female, or Any
- **Learning Style:** Practical Exercises & Past Papers, Visual Diagrams, Auditory Q&A
- **Learning Objectives:** Concrete goals for the repetition program

### Supporting Documentation & History
- **Documents:** Digital attachments (Birth certificate, school report card, medical certificate)
- **Progress Records:** Term performance tracking and tutor feedback evaluations

---

## 2. Learner Record Lifecycle
1. **Creation:** Generated during the 11-step Registration Wizard or added via the Parent Dashboard.
2. **Assignment:** Assigned a unique `LRN-2026-xxx` tracking code automatically.
3. **Session Logging:** Every repetition session attended by the learner is logged under their record.
4. **Archiving:** Parent or administrator can mark a record as `Archived` without deleting historical session data.

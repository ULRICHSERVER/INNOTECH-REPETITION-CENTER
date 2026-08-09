# INNOTECH REPETITION CENTER — PUBLIC WEBSITE DOCUMENTATION

## 1. OBJECTIVE & ARCHITECTURE
The INNOTECH REPETITION CENTER public website communicates clearly that INNOTECH is a **private repetition/tutoring service center** and **NOT a school management system**.

The website is implemented using the project's procedural PHP + MySQL + PDO architecture, with a modern, high-contrast, elegant dark aesthetic built in Tailwind CSS.

---

## 2. PUBLIC PAGES STRUCTURE & ROUTING

| Page Route | Purpose & Key Features |
| :--- | :--- |
| `/` (Home) | Hero banner, clear private tutoring branding, **large clickable responsive cards for Physical & Online Repetition**, 8-step process, quick repetition request wizard access. |
| `/about` | Center identity, pedagogical philosophy, history, leadership, mission, and clear distinction from school management tools. |
| `/services` | Dynamic, database-driven Service Catalog with multi-filter controls (Physical/Online, Category, Budget, Level), card badges, and action buttons. |
| `/physical-repetition` | Comprehensive overview of in-person home and center tutoring formats, safety logbooks, and 6 flexible location settings. |
| `/online-repetition` | Interactive digital virtual room capabilities (whiteboards, screen share, PDF summaries), explicit disclaimer that **learners do not require accounts**. |
| `/plans` | Transparent pricing plans (Individual, Family, Small Group, Exam Intensive) with package breakdowns and payment methods. |
| `/partnership` | Partnership models for schools, community organizations, tutors, and educational content creators. |
| `/earnings` | Tutor compensation models, hourly/monthly pay structure, performance bonuses, and transparent payout schedules. |
| `/news` | Center news, educational articles, study tips, and academic guidance posts. |
| `/announcements` | Official administrative notices, term schedules, exam bootcamp dates, and policy updates. |
| `/faq` | Frequently asked questions regarding parent access, learner records, tutor vetting, and payment options. |
| `/contact` | Physical center addresses (Douala & Yaoundé), contact form, WhatsApp quick connect, and office operating hours. |
| `/advertisements` | Banners and notices for upcoming exam revision bootcamps, language courses, and center partner programs. |
| `/request-repetition` | Step-by-step interactive multi-stage wizard allowing parents/tutors to request custom repetition services for their learners. |
| `/parent-tutor-access` | Unified entry portal for Parents, Tutors, Center Admins, and Super Admins. |

---

## 3. CORE BRANDING & POLICY BOUNDARIES

1. **Private Tutoring Service Disclaimer**:
   - Explicitly emphasized across all headers, footers, and about sections.
   - Clarifies that INNOTECH supports students enrolled in schools, but does not replace formal school enrollment or generate official school diplomas.

2. **No Learner Accounts Policy**:
   - Learners are database records attached directly to Parent/Tutor accounts.
   - Learners do NOT log in. All session links, progress logs, and reports are managed by Parents.

3. **Center-Scoped Isolation**:
   - Services, tutors, and requests are mapped to physical center branches (e.g. Douala Akwa Center, Yaoundé Bastos Center).

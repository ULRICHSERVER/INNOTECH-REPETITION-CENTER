# INNOTECH REPETITION CENTER (ITECHS REPCEN) 1.0.0
## PROJECT FOUNDATION & ARCHITECTURE DOCUMENTATION

### 1. Project Purpose
INNOTECH REPETITION CENTER (ITECHS REPCEN) is a private repetition & tutoring management platform designed for individual tutors, freelance tutors, family tutoring, private repetition centers, and small to multi-center tutoring organizations.

**Slogan:** Learn Better. Manage Smarter. Grow Together.

### 2. Core Operational Philosophy
Unlike traditional school management systems (SMS), this platform is specifically built for private repetition and tutoring lifecycle management.

- **Central Entity Hierarchy:**
  `CENTER -> PARENT / TUTOR -> LEARNER RECORD -> REPETITION -> SCHEDULE -> SESSION -> ATTENDANCE -> FINANCE -> COMMUNICATION -> REPORTING`
- **Learners are Records Only:** Learners do NOT have login accounts, dashboards, or direct access in version 1.0.0. All interactions, schedules, performance monitoring, and communications flow through parents and certified tutors.
- **No School Features:** No student logins, school enrollments, report cards, school classes, teacher school accounts, or school exams.

### 3. Architecture & Non-MVC Policy
- **No MVC Overhead:** The application uses a clean, simple procedural architecture to eliminate framework bloat, deep dependency injection containers, or complex routing abstractions.
- **Database Access:** Uses PHP PDO with prepared statements (`utf8mb4`) and MySQL to ensure high security against SQL injection and light execution overhead.
- **Modular Functionality:** Core procedural helpers for Header, Footer, Navigation, Modal, Alerts, Toast notifications, Status Badges, Empty states, and Pagination ensure full reusability without class hierarchy entanglements.

### 4. Visual Identity & Design System
- **Primary Blue:** `#123B6D` (Trust, Authority, Focus)
- **Success Green:** `#18A558` (Growth, Attendance, Approval)
- **Accent Gold:** `#F5B700` (Excellence, Achievement, Highlights)
- **Dark:** `#111827` (Text, Headings, High Contrast)
- **Light Canvas:** `#F8FAFC` (Clean background, high legibility)
- **Slate Neutral:** `#64748B` (Secondary text, metadata, borders)
- **Typography:**
  - Headings: **Poppins** (SemiBold / Bold / ExtraBold)
  - Interface & Body Text: **Inter** (Regular / Medium / SemiBold)

### 5. Multi-Language Support (i18n)
- Default Language: **English (EN)**
- Secondary Language: **French (FR)**
- Integrated language switcher in global header navigation and mobile menu.

### 6. Progressive Web App (PWA) & Offline Strategy
- Web App Manifest (`/manifest.json`)
- Service Worker registration (`/sw.js`)
- Mobile install prompt integration and offline network connectivity detector.

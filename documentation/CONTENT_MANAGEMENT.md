# INNOTECH REPETITION CENTER (IRC)
## Content Management System (CMS) Architectural & Procedural Guide

---

## 1. Overview
The **Content Management System (CMS)** module empowers SuperAdmin and Center Admin staff to dynamically create, edit, schedule, publish, unpublish, and archive public-facing news, educational articles, center announcements, priority emergency notices, FAQs, and custom landing page information **without modifying source code**.

---

## 2. Core Modules & Data Schemas

### A. News & Articles (`NewsItem`)
SuperAdmin and Center Admins can publish educational content, exam tips, promotions, and center announcements.

- **Data Schema**:
  - `id`: Unique identifier (e.g., `NEWS-001`).
  - `title`: Primary headline string.
  - `subtitle`: Secondary summary/eyebrow text.
  - `image`: URL string for cover banner image.
  - `content`: Rich body text/markdown.
  - `category`: `News` | `Article` | `Update` | `Tip` | `Educational` | `Promotion` | `Center Announcement`.
  - `author`: Name or role of the publishing administrator.
  - `date`: ISO date string (`YYYY-MM-DD`).
  - `status`: `Draft` | `Published` | `Scheduled` | `Archived`.
  - `scheduledAt`: Optional ISO timestamp for future automated release.
  - `featured`: Boolean flag for landing page highlights.
  - `language`: `en` | `fr` | `all`.

---

### B. Center Announcements (`AnnouncementItem`)
Announcements are distinct from standard articles and carry operational priority tiers.

- **Data Schema**:
  - `id`: Unique identifier (e.g., `ANC-001`).
  - `title`: Notice title.
  - `content`: Notice details or instructions.
  - `type`: `Holiday schedule` | `New service` | `Temporary closure` | `Payment reminder` | `Important center message` | `New plan` | `New partnership` | `Maintenance` | `Other`.
  - `priority`: `Normal` | `Important` | `Urgent` | `Emergency`.
  - `status`: `Draft` | `Published` | `Scheduled` | `Archived`.
  - `language`: `en` | `fr` | `all`.
  - `startDate`: Active window start.
  - `endDate`: Active window end.

#### Priority Tiers:
- **Normal**: General operational notices (e.g., library hours).
- **Important**: Highlighted center events (e.g., mock exam dates).
- **Urgent**: Immediate action required (e.g., payment gateway updates).
- **Emergency**: Pulsing top-level alert banner (e.g., unexpected weather closure).

---

### C. FAQ Configurator (`FAQItem`)
Configurable Q&A database for parent self-service and enrollment inquiries.

- **Data Schema**:
  - `id`: Unique identifier (e.g., `FAQ-001`).
  - `question`: Query string.
  - `answer`: Solution or explanation string.
  - `category`: `General` | `Enrollment` | `Payments & Pricing` | `Tutors & Classes` | `Schedule` | `Technical`.
  - `language`: `en` | `fr` | `all`.
  - `status`: `Published` | `Draft`.
  - `displayOrder`: Integer order index.

---

### D. Public Page Information (`PublicPageInfo`)
Allows administrators to update public landing section content dynamically.

- **Section Keys**:
  - `hero_banner`: Main headline, tagline, and background image.
  - `about_center`: Center history, mission, and pedagogical values.
  - `contact_info`: Phone numbers, email addresses, physical branches, and operating hours.

---

## 3. API Endpoints Reference

All CMS operations are exposed via Express REST API routes in `/server.ts` and backed by persistent storage.

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/api/cms/news` | Query news items (filters: `status`, `category`, `language`, `featured`). |
| **POST** | `/api/cms/news` | Create new article/tip and log audit trail. |
| **PUT** | `/api/cms/news/:id` | Update article metadata or status. |
| **DELETE** | `/api/cms/news/:id` | Delete article and log audit trail. |
| **GET** | `/api/cms/announcements` | Query announcements (filters: `priority`, `status`, `language`). |
| **POST** | `/api/cms/announcements` | Create new center notice and log audit trail. |
| **PUT** | `/api/cms/announcements/:id` | Update announcement priority or content. |
| **DELETE** | `/api/cms/announcements/:id` | Delete center announcement. |
| **GET** | `/api/cms/faqs` | Retrieve ordered FAQs. |
| **POST** | `/api/cms/faqs` | Add new FAQ entry. |
| **PUT** | `/api/cms/faqs/:id` | Update FAQ answer or display order. |
| **DELETE** | `/api/cms/faqs/:id` | Remove FAQ entry. |
| **GET** | `/api/cms/public-pages` | Retrieve landing page sections. |
| **POST** | `/api/cms/public-pages` | Update section key or metadata without code deploy. |

---

## 4. User Interface Integration

- **SuperAdmin Workspace**: Includes a dedicated **Content Management (CMS)** tab housing `CMSManager.tsx`.
- **Center Admin Portal**: Embeds `CMSManager.tsx` under the **Post Announcements** tab for operational publishing.
- **Parent Portal**: Displays live published notices, educational articles, and FAQs with multilingual filtering (`en`/`fr`).

---

*Document Version 1.0.0 — Innotech Repetition Center (IRC) Architectural Specifications*

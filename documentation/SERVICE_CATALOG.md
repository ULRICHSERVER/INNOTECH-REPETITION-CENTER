# INNOTECH REPETITION CENTER — SERVICE CATALOG DOCUMENTATION

## 1. OBJECTIVE
The Service Catalog provides a dynamic, database-driven catalog of all tutoring and repetition packages offered by INNOTECH REPETITION CENTER across physical and digital channels.

---

## 2. CATALOG DATA STRUCTURE & SCHEMA

Service catalog items are stored in the `services` database table and exposed via procedural PDO endpoints:

```sql
CREATE TABLE IF NOT EXISTS services (
    id VARCHAR(36) PRIMARY KEY,
    center_id VARCHAR(36),
    name_en VARCHAR(255) NOT NULL,
    name_fr VARCHAR(255) NOT NULL,
    description_en TEXT,
    description_fr TEXT,
    category VARCHAR(100) NOT NULL, -- primary_anglophone, secondary_stem, university, workers
    delivery_mode ENUM('Physical', 'Online', 'Hybrid') DEFAULT 'Physical',
    service_type ENUM('Individual', 'Family', 'Small-Group', 'Exam-Prep', 'Holiday', 'Remedial', 'IT-Language') NOT NULL,
    subject VARCHAR(255) NOT NULL,
    academic_level VARCHAR(255) NOT NULL,
    duration VARCHAR(100) NOT NULL,
    price_xaf DECIMAL(10,2) NOT NULL,
    package_type ENUM('Monthly', 'Hourly', 'Term') DEFAULT 'Monthly',
    availability VARCHAR(100) DEFAULT 'Immediate',
    location_options JSON,
    status ENUM('Active', 'Popular', 'Featured', 'Archived') DEFAULT 'Active',
    featured BOOLEAN DEFAULT FALSE,
    requirements TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (center_id) REFERENCES centers(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

---

## 3. CATEGORIES & DELIVERY MODES

### Categories:
1. **Primary Students (Anglophone & Francophone)**: Class 1 to Class 6 / SIL to CM2.
2. **Secondary STEM & Arts**: Form 1 to Upper Sixth / 6ème to Terminale (GCE O/A Levels, BEPC, Probatoire, BAC).
3. **University & Competitive Exams**: Grandes Écoles (Polytechnique, ENAM, FMSB, ENS) and L1-L3 university subjects.
4. **Workers & Non-Workers**: Adult language courses (Bilingual English/French), computer literacy, and professional certifications.

### Delivery Modes:
- **Physical**: In-person home tutoring or center-based study rooms.
- **Online**: Interactive virtual rooms with digital whiteboards, chat, and screen share.
- **Hybrid**: Flexible combination of physical sessions and digital reviews.

---

## 4. LOCATION OPTIONS

Physical repetition services support 6 pre-configured location formats:
1. **Learner Home**: Tutor visits the learner's residence.
2. **Tutor Location**: Session held at a verified tutor's study studio.
3. **Repetition Center**: Classroom setting at an INNOTECH branch.
4. **Parent-Requested Location**: Workplace, library, or guardian-designated venue.
5. **Agreed Public/Private Location**: Quiet community venue.
6. **Custom Location**: Tailored arrangements for traveling families.

---

## 5. SERVICE CATALOG ACTION BUTTONS
Every service card in the catalog provides three standard interaction options:
- **Request Repetition**: Directs the parent/tutor to the multi-stage `/request-repetition` wizard.
- **Contact Us**: Opens direct communication options (center telephone, email, physical branch address).
- **Ask a Question**: Opens an inline question modal to submit specific inquiries regarding tutor availability or custom schedules.

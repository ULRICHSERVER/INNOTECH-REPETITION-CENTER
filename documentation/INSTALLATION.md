# INNOTECH REPETITION CENTER (ITECHS REPCEN)
## INSTALLATION & DEPLOYMENT GUIDE

### Prerequisites
- **Web Server:** Apache 2.4+ / Nginx or Node.js runtime environment (v18+)
- **Database:** MySQL 8.0+ or MariaDB 10.5+
- **PHP Version:** PHP 8.1+ with `pdo`, `pdo_mysql`, `mbstring`, `json`, `curl` extensions.

---

### Step-by-Step Installation Procedure

#### 1. Database Creation
Create a new MySQL database with utf8mb4 encoding:
```sql
CREATE DATABASE innotech_repetition_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Import the initial schema file from `/database/schema.sql`:
```bash
mysql -u root -p innotech_repetition_db < database/schema.sql
```

#### 2. Environment & Database Configuration
Configure database parameters in `config/database.php` (or `.env`):
```php
<?php
define('DB_HOST', 'localhost');
define('DB_PORT', '3306');
define('DB_NAME', 'innotech_repetition_db');
define('DB_USER', 'your_db_user');
define('DB_PASS', 'your_secure_password');
define('DB_CHARSET', 'utf8mb4');
```

#### 3. Web Application Deployment
For standard PHP servers, copy all procedural application files to your document root or virtual host directory (e.g., `/var/www/html/itechs-repcen`).

For Node.js / Express development & production preview:
```bash
npm install
npm run dev
```

#### 4. Testing & Quality Verification
1. Access `http://localhost:3000` or your domain.
2. Verify homepage header, hero section, and language switcher (EN/FR).
3. Test public request repetition form (`/request-repetition`).
4. Log into Parent, Tutor, Admin, or Superadmin portals.
5. Inspect PWA installation status via browser developer tools.

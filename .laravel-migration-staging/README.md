# Abasi Abdul Jumanne — Portfolio

This repository contains the Laravel migration of the existing Node.js/SQLite portfolio. The original public styles, fonts, uploaded images, and CV files are retained in `public/`; the previous project is backed up beside this folder at `my resume-backup-20261206`.

## Stack

- Laravel 12, Blade, PHP 8.2+
- MySQL with Eloquent models and migrations
- Vite, JavaScript, and the existing CSS/Bootstrap assets
- Server-rendered public portfolio and authenticated admin dashboard

## Local setup

1. Install PHP 8.2+, Composer, Node.js, npm, and MySQL. Enable PHP `pdo_mysql` and `pdo_sqlite`.
2. Create a MySQL database named `portfolio` (or configure a different database in `.env`).
3. Configure the database credentials in `.env`:

   ```dotenv
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=portfolio
   DB_USERNAME=root
   DB_PASSWORD=
   ```

4. Install dependencies and migrate/import the existing resume data:

   ```powershell
   composer install
   Copy-Item .env.example .env
   php artisan key:generate
   php artisan migrate --seed
   php artisan storage:link
   npm install
   npm run build
   ```

   `DatabaseSeeder` imports profile, skills, services, counters, education, experience, projects, blog posts, and contact messages from the original `data/resume.db`. The import preserves IDs and skips target tables already populated. Uploaded legacy assets remain in `public/images/uploads/` and `public/files/`.

5. Create the first secure administrator account:

   ```powershell
   php artisan admin:create
   ```

6. Run the application:

   ```powershell
   php artisan serve --host=127.0.0.1 --port=3000
   ```

   Visit `http://127.0.0.1:3000/` for the portfolio and `/admin` for the dashboard.

## Admin dashboard

The admin area uses Laravel session authentication, CSRF protection, login throttling, and has no public registration. Create an account with `php artisan admin:create`. The dashboard supports:

- Profile editing and image/CV uploads
- CRUD for projects, skills, education, experience, certifications, services, counters, and blog posts
- Viewing and deleting stored contact messages

Uploaded files are stored on Laravel's public disk and served through `public/storage` after `php artisan storage:link`.

## Legacy data import

To re-import from a different SQLite backup after configuring MySQL:

```powershell
php artisan resume:import-legacy "C:\path\to\resume.db"
```

The command imports only into empty destination tables, so existing MySQL content is never overwritten.

## Tests and assets

```powershell
php artisan test
npm run build
```

The existing template CSS, icon fonts, uploads, and CV documents remain under `public/`. `resources/css/app.css` adds the responsive portfolio/admin styling and Vite compiles the new frontend assets.

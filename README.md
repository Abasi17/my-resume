# Dynamic Resume Website — Project Documentation

## Overview

This project is a dynamic personal resume/portfolio website built on the **Colorlib “Jackson”** HTML template. Instead of editing HTML for every change, the site loads its content from a local **SQLite database** through a small **Node.js** server. An included **admin panel** lets you add and update resume content (including skills) from the browser.

The project is currently populated with **Abasi Abdul Jumanne (Software Developer)** resume data and includes the uploaded CV at `public/files/my_cv-1796548665945-8facf3.pdf`.

---

## Features

- **Database-driven content** — profile, skills, services, counters, education, experience, projects/work, blog posts, and contact messages are stored in SQLite.
- **Admin content manager** (`/admin`) — create, edit, and delete resume entries from a web UI.
- **Skills management** — add skills with name, percentage level, color, and sort order.
- **Profile management** — edit name, role, location, tagline, bio/objective, contact details, social links, photo, and CV file.
- **Image/PDF uploads** — upload profile photos, project images, and CV PDFs from the admin panel.
- **Contact form storage** — messages submitted from the website are saved in the database and viewable in the admin panel.
- **Automatic seeding** — on first run, the database is created and seeded with default resume content.
- **No external backend/framework required** — uses Node.js built-in modules (`http`, `fs`, `path`, `crypto`, `node:sqlite`).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend (public site) | HTML, CSS, Bootstrap, jQuery, Flexslider, Owl Carousel (Jackson template assets) |
| Dynamic rendering | Vanilla JavaScript (`public/js/resume.js`) |
| Admin panel | Static HTML/CSS/JS (`public/admin.html`, `public/css/admin.css`, `public/js/admin.js`) |
| Backend | Node.js built-in `http` server (`server.js`) |
| Database | SQLite via Node.js built-in `node:sqlite` (`db.js`) |
| Storage | Local files (`data/resume.db`, `public/images/uploads/`, `public/files/`) |

---

## Project Structure

```text
my resume/
├─ .gitignore
├─ package.json
├─ README.md
├─ server.js                 # HTTP server, static file serving, JSON API, uploads
├─ db.js                     # SQLite schema, seed data, CRUD/data-access functions
├─ data/
│  └─ resume.db              # SQLite database (created automatically on first run)
└─ public/
   ├─ index.html             # Public resume page (template + dynamic placeholders)
   ├─ admin.html             # Admin content manager UI
   ├─ favicon.svg
   ├─ css/
   │  ├─ style.css           # Main Jackson template styles
   │  ├─ custom.css          # Small custom styles for dynamic/status UI
   │  ├─ admin.css           # Admin panel styles
   │  └─ ...template css
   ├─ js/
   │  ├─ main.js             # Original template behavior (menu, slider, animations)
   │  ├─ resume.js           # Fetches /api/resume and renders content into the page
   │  ├─ admin.js            # Admin CRUD UI, upload handling, API calls
   │  └─ ...template js
   ├─ images/                # Template images + uploaded images (images/uploads/)
   ├─ fonts/                 # Template fonts/icons
   └─ files/                 # Uploaded CV/PDF files (e.g. my_cv-*.pdf)
```

---

## Requirements

- **Node.js 22.5.0 or newer** (required for the built-in `node:sqlite` module)
- Windows/macOS/Linux
- A modern web browser

Check Node version:

```powershell
node --version
```

---

## Setup and Run

1. Open a terminal in the project folder:

```powershell
cd "C:\Users\Administrator\Desktop\my resume"
```

2. Start the server:

```powershell
npm start
```

3. Open the site:

- Website: http://127.0.0.1:3000/
- Admin panel: http://127.0.0.1:3000/admin

### Development mode (auto-restart on file changes)

```powershell
npm run dev
```

### Change port / host

```powershell
$env:PORT=4000; npm start
```

```powershell
$env:HOST="127.0.0.1"; $env:PORT=3000; npm start
```

### Optional admin password

By default, admin API actions are open (convenient for local use). To require a password:

```powershell
$env:ADMIN_PASSWORD="your-strong-password"; npm start
```

Then enter the same password in the **Admin password** field at the top of `/admin`. The password is stored in the browser tab’s `sessionStorage` and sent as the `x-admin-password` header for admin requests.

---

## Using the Admin Panel

Open: **http://127.0.0.1:3000/admin**

### Add a skill (example)

1. Click **Skills** in the left sidebar.
2. Click **+ Add skill**.
3. Fill in:
   - **Skill name** (e.g., `Mooring Operations`)
   - **Level (%)** (0–100)
   - **Bar color** (Color 1–6)
   - **Sort order** (lower numbers appear first; optional)
4. Click **Save changes**.
5. Refresh/open the website to see the new skill.

### Sections available in admin

| Section | What it controls |
|---|---|
| Profile | Name, role, location, tagline, bio/objective, contact info, social links, photo, CV, hire highlight |
| Skills | Skill bars (name, level, color, order) |
| Services | Service cards (title, icon, color, description, order) |
| Counters | Animated stats (label, value, order) |
| Education | Education/certificates accordion entries |
| Experience | Timeline/work history entries |
| Work | Project cards (image, category, link, description) |
| Blog | Blog posts (optional; hidden on site when empty) |
| Messages | Contact form submissions (view/delete) |

---

## How the App Works

1. `server.js` starts an HTTP server.
2. `db.js` opens/creates `data/resume.db`, creates tables if needed, and seeds default data if tables are empty.
3. The browser loads `public/index.html`.
4. `public/js/resume.js` calls `GET /api/resume`.
5. The API returns profile + all resume collections from SQLite.
6. `resume.js` renders the data into the page (hero, about, skills, services, counters, education, experience, work, blog, contact details).
7. Admin actions from `/admin` call API endpoints to create/update/delete data.
8. Contact form submissions are posted to `/api/contact` and stored in the `messages` table.

---

## API Reference

Base URL (local): `http://127.0.0.1:3000`

### Public / general endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check (`{ "ok": true }`) |
| GET | `/api/resume` | Returns full resume payload (profile + all collections) |
| GET | `/api/profile` | Returns profile record |
| POST | `/api/contact` | Saves a contact form message |

### Admin-protected endpoints

These require `x-admin-password: <password>` **only when** `ADMIN_PASSWORD` is set.

| Method | Endpoint | Description |
|---|---|---|
| PUT | `/api/profile` | Update profile fields |
| GET | `/api/messages` | List contact messages |
| DELETE | `/api/messages/:id` | Delete a contact message |
| POST | `/api/upload` | Upload image/PDF as data URL, returns saved file path |
| GET | `/api/:collection` | List collection rows |
| POST | `/api/:collection` | Create collection row |
| PUT/PATCH | `/api/:collection/:id` | Update collection row |
| DELETE | `/api/:collection/:id` | Delete collection row |

### Supported collections

- `skills`
- `services`
- `counters`
- `education`
- `experience`
- `projects` (shown as “Work” in UI)
- `blog_posts` (shown as “Blog” in UI)

### Example: create a skill

```bash
curl -X POST http://127.0.0.1:3000/api/skills ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"JavaScript\",\"level\":90,\"color\":1,\"sort_order\":1}"
```

### Contact endpoint payload

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Interview",
  "message": "Hello, I would like to discuss an opportunity."
}
```

---

## Database / Data Model

Database file: `data/resume.db` (SQLite)

### `profile` (single row, `id = 1`)

Main fields:
- `name`, `role`, `location`, `tagline`, `bio`
- `email`, `phone`, `address`
- `photo`, `cv_url`, `hire_text`
- `linkedin`, `github`, `twitter`, `facebook`, `instagram`
- `updated_at`

### Collection tables

Common pattern: `id`, content fields, `sort_order`, `created_at`.

- **skills**: `name`, `level` (0-100), `color` (1-6), `sort_order`
- **services**: `title`, `description`, `icon`, `color` (1-6), `sort_order`
- **counters**: `label`, `value`, `sort_order`
- **education**: `degree`, `school`, `years`, `details`, `sort_order`
- **experience**: `title`, `company`, `start_year`, `end_year`, `description`, `color` (1-6), `sort_order`
- **projects**: `title`, `category`, `description`, `image`, `link`, `sort_order`
- **blog_posts**: `title`, `category`, `date`, `excerpt`, `image`, `link`, `sort_order`
- **messages**: `name`, `email`, `subject`, `message`, `created_at`

---

## File Uploads

The admin panel uploads files through `POST /api/upload` as JSON:

```json
{
  "filename": "photo.jpg",
  "data": "data:image/jpeg;base64,...",
  "kind": "image"
}
```

Rules/behavior:
- Accepted image types: PNG, JPG/JPEG, GIF, WEBP
- Accepted document type: PDF
- Max upload size: **8 MB**
- Images are saved to: `public/images/uploads/`
- PDFs/CV files are saved to: `public/files/`
- The API returns the saved relative path (used by the website).

---

## Customization Notes

- **Content**: use `/admin` (recommended).
- **Styling**: edit `public/css/style.css` (template) or `public/css/custom.css` (project-specific overrides).
- **Public rendering logic**: edit `public/js/resume.js`.
- **Admin behavior/fields**: edit `public/js/admin.js`.
- **API/server behavior**: edit `server.js`.
- **Schema/seed/default data**: edit `db.js`.
- **Replace CV**: upload from Admin Profile, or place a PDF in `public/files/` and set `cv_url`.

---

## Backup and Reset

### Backup
Copy these:
- `data/resume.db` (all resume content/messages)
- `public/images/uploads/` (uploaded images)
- `public/files/` (uploaded CVs/PDFs)

### Reset to seeded defaults
1. Stop the server.
2. Delete `data/resume.db`.
3. Start the server again (`npm start`).  
The database will be recreated and seeded automatically.

---

## Troubleshooting

### “Could not load the resume data…”
- Make sure the server is running (`npm start`).
- Open the site via `http://127.0.0.1:3000/` (not by double-clicking `index.html`), because the page needs the `/api/resume` endpoint.

### Port already in use
Run on another port:

```powershell
$env:PORT=4000; npm start
```

### Admin save fails with “Admin password required”
- Set the same password in the admin top bar.
- Or restart without `ADMIN_PASSWORD` for local-only use.

### Node error related to `node:sqlite`
Upgrade Node.js to **22.5+**.

---

## Notes / Limitations

- This is designed for **local/personal use**. If deploying publicly, add proper authentication, HTTPS, validation hardening, and production hosting controls.
- Contact form messages are **stored in SQLite only**; no email is sent.
- The template includes Google Fonts from the internet; other assets are local.
- The original Jackson template is **CC BY 3.0** (Colorlib). The footer credit was removed at the project owner's request; check the template license before redistributing it.
- The seeded resume content was extracted from the provided CV PDF; review and adjust anything in the admin panel.

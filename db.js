'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const db = new DatabaseSync(path.join(DATA_DIR, 'resume.db'));

const PROFILE_FIELDS = [
  'name',
  'role',
  'location',
  'tagline',
  'bio',
  'email',
  'phone',
  'address',
  'photo',
  'cv_url',
  'hire_text',
  'linkedin',
  'github',
  'twitter',
  'facebook',
  'instagram',
];

const TABLES = {
  skills: {
    columns: ['name', 'level', 'color', 'sort_order'],
    order: 'sort_order ASC, id ASC',
    defaults: { level: 70, color: 1 },
  },
  services: {
    columns: ['title', 'description', 'icon', 'color', 'sort_order'],
    order: 'sort_order ASC, id ASC',
    defaults: { icon: 'icon-bulb', color: 1 },
  },
  counters: {
    columns: ['label', 'value', 'sort_order'],
    order: 'sort_order ASC, id ASC',
    defaults: { value: 0 },
  },
  education: {
    columns: ['degree', 'school', 'years', 'details', 'sort_order'],
    order: 'sort_order ASC, id ASC',
    defaults: {},
  },
  experience: {
    columns: ['title', 'company', 'start_year', 'end_year', 'description', 'color', 'sort_order'],
    order: 'sort_order ASC, id ASC',
    defaults: { color: 1 },
  },
  projects: {
    columns: ['title', 'category', 'description', 'image', 'link', 'sort_order'],
    order: 'sort_order ASC, id ASC',
    defaults: {},
  },
  blog_posts: {
    columns: ['title', 'category', 'date', 'excerpt', 'image', 'link', 'sort_order'],
    order: 'sort_order ASC, id ASC',
    defaults: {},
  },
};

const MESSAGES_TABLE = {
  columns: ['name', 'email', 'subject', 'message'],
};

function createSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS profile (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      name TEXT NOT NULL DEFAULT '',
      role TEXT NOT NULL DEFAULT '',
      location TEXT NOT NULL DEFAULT '',
      tagline TEXT NOT NULL DEFAULT '',
      bio TEXT NOT NULL DEFAULT '',
      email TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL DEFAULT '',
      address TEXT NOT NULL DEFAULT '',
      photo TEXT NOT NULL DEFAULT '',
      cv_url TEXT NOT NULL DEFAULT '',
      hire_text TEXT NOT NULL DEFAULT '',
      linkedin TEXT NOT NULL DEFAULT '',
      github TEXT NOT NULL DEFAULT '',
      twitter TEXT NOT NULL DEFAULT '',
      facebook TEXT NOT NULL DEFAULT '',
      instagram TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS skills (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      level INTEGER NOT NULL DEFAULT 70,
      color INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      icon TEXT NOT NULL DEFAULT 'icon-bulb',
      color INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS counters (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      label TEXT NOT NULL,
      value INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS education (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      degree TEXT NOT NULL,
      school TEXT NOT NULL DEFAULT '',
      years TEXT NOT NULL DEFAULT '',
      details TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS experience (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      company TEXT NOT NULL DEFAULT '',
      start_year TEXT NOT NULL DEFAULT '',
      end_year TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      color INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      image TEXT NOT NULL DEFAULT '',
      link TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS blog_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT '',
      date TEXT NOT NULL DEFAULT '',
      excerpt TEXT NOT NULL DEFAULT '',
      image TEXT NOT NULL DEFAULT '',
      link TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL DEFAULT '',
      email TEXT NOT NULL DEFAULT '',
      subject TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const existingColumns = db.prepare('PRAGMA table_info(profile)').all().map((column) => column.name);
  if (!existingColumns.includes('tagline')) {
    db.exec("ALTER TABLE profile ADD COLUMN tagline TEXT NOT NULL DEFAULT ''");
  }
  if (!existingColumns.includes('hire_text')) {
    db.exec("ALTER TABLE profile ADD COLUMN hire_text TEXT NOT NULL DEFAULT ''");
  }
}

function rowCount(table) {
  return Number(db.prepare(`SELECT COUNT(*) AS count FROM ${table}`).get().count);
}

function seedProfile() {
  if (Number(db.prepare('SELECT COUNT(*) AS count FROM profile').get().count) > 0) {
    return;
  }

  db.prepare(`
    INSERT INTO profile
      (id, name, role, location, tagline, bio, email, phone, address, photo, cv_url,
       hire_text, linkedin, github, twitter, facebook, instagram)
    VALUES
      (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    'Abasi Abdul Jumanne',
    'Software Developer',
    'Kigamboni, Dar es Salaam, Tanzania',
    'Turning Your Ideas into Innovative Software Solutions.',
    "I am a passionate and dedicated Software Developer with a strong interest in designing, developing, and maintaining innovative software solutions. I enjoy transforming ideas into functional, user-friendly digital experiences through clean code, creativity, and problem-solving.\n\nI am continuously learning new technologies and improving my technical skills to build reliable, scalable, and modern applications. My goal is to use technology to solve real-world problems, contribute to meaningful projects, and grow as a professional software developer.",
    'abasiabdul35@gmail.com',
    '+255 613717120',
    'Kigamboni, Dar es Salaam, Tanzania',
    'images/uploads/abasi-1796548665934-aeb62a.png',
    'files/my_cv-1796548665945-8facf3.pdf',
    '2+ years of hands-on development experience',
    'https://linkedin.com/in/abasi-abdul-629981410',
    'https://github.com/Abasi17',
    '',
    '',
    '',
  );
}

function seedTable(table, rows) {
  if (rowCount(table) > 0) return;

  const config = TABLES[table];
  const columns = ['sort_order', ...config.columns.filter((column) => column !== 'sort_order')];
  const placeholders = columns.map(() => '?').join(', ');
  const statement = db.prepare(
    `INSERT INTO ${table} (${columns.join(', ')}) VALUES (${placeholders})`,
  );

  db.exec('BEGIN');
  try {
    rows.forEach((row, index) => {
      const values = columns.map((column) => {
        if (column === 'sort_order') return index + 1;
        const value = row[column];
        if (value === undefined || value === null) {
          return config.defaults[column] ?? '';
        }
        return value;
      });
      statement.run(...values);
    });
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

function seed() {
  seedProfile();

  seedTable('skills', [
    { name: 'JavaScript', level: 92, color: 1 },
    { name: 'PHP', level: 90, color: 2 },
    { name: 'HTML', level: 95, color: 3 },
    { name: 'CSS', level: 90, color: 4 },
    { name: 'MySQL & PostgreSQL', level: 88, color: 5 },
    { name: 'REST API Integration', level: 89, color: 6 },
    { name: 'Laravel & Node.js', level: 82, color: 1 },
    { name: 'Git & GitHub', level: 85, color: 2 },
    { name: 'AJAX', level: 80, color: 3 },
    { name: 'Java', level: 75, color: 4 },
  ]);

  seedTable('services', [
    { title: 'Web Application Development', description: 'Building responsive, database-driven web applications with PHP (MVC), JavaScript, HTML, CSS, and Bootstrap.', icon: 'icon-code', color: 1 },
    { title: 'Backend & API Integration', description: 'Developing server-side logic and integrating third-party APIs such as SMS gateways and notification services.', icon: 'icon-server', color: 2 },
    { title: 'Database Design & Management', description: 'Designing and optimizing MySQL and PostgreSQL schemas, queries, and data workflows for reliable applications.', icon: 'icon-database', color: 3 },
    { title: 'IT Support & Maintenance', description: 'Installing operating systems, setting up LAN file sharing, terminating network cables, and troubleshooting hardware and network issues.', icon: 'icon-cog', color: 4 },
  ]);

  seedTable('counters', [
    { label: 'Years of Experience', value: 2 },
    { label: 'Projects Delivered', value: 5 },
    { label: 'Technologies Used', value: 10 },
    { label: 'Internships Completed', value: 2 },
  ]);

  seedTable('education', [
    { degree: 'BSc in Information Technology', school: 'Institute of Finance Management (IFM)', years: '2023 - 2026', details: 'Bachelor of Science in Information Technology.\n\nFocused on software development, databases, networking, and information systems. Built practical projects using PHP, JavaScript, and MySQL.' },
  ]);

  seedTable('experience', [
    { title: 'Software Developer', company: 'Self-employed', start_year: '2026', end_year: 'Present', description: 'Building web-based systems for clients and companies using PHP, MySQL, and JavaScript.\n\nWorking with teams to deliver projects on time and to the required standard.', color: 1 },
    { title: 'IT Support Intern / Training', company: 'Institute of Finance Management (IFM)', start_year: 'Jul 2025', end_year: 'Sep 2025', description: 'Installed operating systems via bootable USB (partitioning, drivers) and performed preventive maintenance, including OS and antivirus updates.\n\nSet up LAN file sharing and permissions, terminated RJ45 cables, and troubleshot network issues using ping and ipconfig.', color: 2 },
    { title: 'IT Support Intern / Training', company: 'NSSF, Temeke Region', start_year: 'Jul 2024', end_year: 'Sep 2024', description: 'Installed operating systems via bootable USB (partitioning, drivers) and performed preventive maintenance, including OS and antivirus updates.\n\nSet up LAN file sharing and permissions, terminated RJ45 cables, and troubleshot network issues using ping and ipconfig.', color: 3 },
  ]);

  seedTable('projects', [
    { title: 'HMS - Hospital Management System', category: 'Web Application', description: 'Team project covering patient registration, appointment booking, billing, doctor records, and inventory. Built with PHP (MVC), MySQL, JavaScript, AJAX, HTML, CSS, and Bootstrap, including Beem Africa SMS API integration.', image: 'images/img-1.jpg', link: '#work' },
    { title: 'KadiX', category: 'Web Platform', description: 'Digital invitation platform that sends personalised QR-coded cards by WhatsApp and SMS and checks guests in at the door. Built with a team; handled card sending and QR check-in.', image: 'images/img-2.jpg', link: 'https://kadix.online' },
    { title: 'Identika', category: 'Team Project', description: 'Contributed as a developer on the Identika team project, building and shipping features alongside the rest of the development team.', image: 'images/img-3.jpg', link: '#work' },
    { title: 'Personal Resume Website', category: 'Web Application', description: 'This database-driven resume and portfolio site. Built with Node.js, SQLite, and a custom admin panel for managing content.', image: 'images/img-4.jpg', link: '#work' },
  ]);

  seedTable('blog_posts', []);
}

function getProfile() {
  return db.prepare('SELECT * FROM profile WHERE id = 1').get();
}

function updateProfile(data) {
  const fields = PROFILE_FIELDS.filter((field) => Object.prototype.hasOwnProperty.call(data, field));
  if (fields.length === 0) {
    return getProfile();
  }

  const assignments = fields.map((field) => `${field} = ?`).join(', ');
  const values = fields.map((field) => data[field] ?? '');
  db.prepare(`UPDATE profile SET ${assignments}, updated_at = CURRENT_TIMESTAMP WHERE id = 1`).run(
    ...values,
  );
  return getProfile();
}

function assertTable(table) {
  if (!Object.prototype.hasOwnProperty.call(TABLES, table)) {
    const error = new Error(`Unknown table: ${table}`);
    error.statusCode = 404;
    throw error;
  }
}

function list(table) {
  assertTable(table);
  return db.prepare(`SELECT * FROM ${table} ORDER BY ${TABLES[table].order}`).all();
}

function get(table, id) {
  assertTable(table);
  return db.prepare(`SELECT * FROM ${table} WHERE id = ?`).get(id);
}

function nextSortOrder(table) {
  const row = db.prepare(`SELECT COALESCE(MAX(sort_order), 0) AS maxOrder FROM ${table}`).get();
  return Number(row.maxOrder) + 1;
}

function normalizeValue(table, column, value) {
  const isEmpty = value === undefined || value === null || String(value).trim() === '';
  if (column === 'level') {
    if (isEmpty) return 70;
    const number = Number(value);
    return Number.isFinite(number) ? Math.min(100, Math.max(0, Math.round(number))) : 70;
  }
  if (column === 'color') {
    if (isEmpty) return 1;
    const number = Number(value);
    return Number.isFinite(number) ? Math.min(6, Math.max(1, Math.round(number))) : 1;
  }
  if (column === 'sort_order') {
    if (isEmpty) return nextSortOrder(table);
    const number = Number(value);
    return Number.isFinite(number) ? Math.round(number) : nextSortOrder(table);
  }
  if (column === 'value') {
    if (isEmpty) return 0;
    const number = Number(value);
    return Number.isFinite(number) ? Math.round(number) : 0;
  }
  return value === undefined || value === null ? '' : String(value);
}

function create(table, data) {
  assertTable(table);
  const config = TABLES[table];
  const fields = config.columns.filter((column) =>
    Object.prototype.hasOwnProperty.call(data, column),
  );

  if (!fields.includes('sort_order')) {
    fields.push('sort_order');
    data = { ...data, sort_order: nextSortOrder(table) };
  }

  if (fields.length === 0) {
    const error = new Error('No fields provided');
    error.statusCode = 400;
    throw error;
  }

  const placeholders = fields.map(() => '?').join(', ');
  const values = fields.map((field) => normalizeValue(table, field, data[field]));
  const result = db
    .prepare(`INSERT INTO ${table} (${fields.join(', ')}) VALUES (${placeholders})`)
    .run(...values);
  return get(table, Number(result.lastInsertRowid));
}

function update(table, id, data) {
  assertTable(table);
  const config = TABLES[table];
  const fields = config.columns.filter((column) =>
    Object.prototype.hasOwnProperty.call(data, column),
  );

  if (fields.length === 0) {
    return get(table, id);
  }

  const assignments = fields.map((field) => `${field} = ?`).join(', ');
  const values = fields.map((field) => normalizeValue(table, field, data[field]));
  db.prepare(`UPDATE ${table} SET ${assignments} WHERE id = ?`).run(...values, id);
  return get(table, id);
}

function remove(table, id) {
  assertTable(table);
  const result = db.prepare(`DELETE FROM ${table} WHERE id = ?`).run(id);
  return result.changes > 0;
}

function createMessage(data) {
  const fields = MESSAGES_TABLE.columns.filter((field) =>
    Object.prototype.hasOwnProperty.call(data, field),
  );
  if (fields.length === 0) {
    const error = new Error('Message is empty');
    error.statusCode = 400;
    throw error;
  }
  const placeholders = fields.map(() => '?').join(', ');
  const values = fields.map((field) => String(data[field] ?? '').trim());
  const result = db
    .prepare(`INSERT INTO messages (${fields.join(', ')}) VALUES (${placeholders})`)
    .run(...values);
  return db.prepare('SELECT * FROM messages WHERE id = ?').get(Number(result.lastInsertRowid));
}

function listMessages() {
  return db.prepare('SELECT * FROM messages ORDER BY created_at DESC, id DESC').all();
}

function deleteMessage(id) {
  const result = db.prepare('DELETE FROM messages WHERE id = ?').run(id);
  return result.changes > 0;
}

function getResume() {
  return {
    profile: getProfile(),
    skills: list('skills'),
    services: list('services'),
    counters: list('counters'),
    education: list('education'),
    experience: list('experience'),
    projects: list('projects'),
    blog: list('blog_posts'),
  };
}

createSchema();
seed();

module.exports = {
  TABLES,
  PROFILE_FIELDS,
  getProfile,
  updateProfile,
  list,
  get,
  create,
  update,
  remove,
  createMessage,
  listMessages,
  deleteMessage,
  getResume,
};

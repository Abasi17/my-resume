'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const db = require('./db');

const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT) || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const MAX_BODY_BYTES = 12 * 1024 * 1024;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
};

const UPLOAD_TYPES = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/gif': '.gif',
  'image/webp': '.webp',
  'application/pdf': '.pdf',
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function sendError(res, statusCode, message) {
  sendJson(res, statusCode, { error: message });
}

function sendEmpty(res, statusCode) {
  res.writeHead(statusCode, { 'Cache-Control': 'no-store' });
  res.end();
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;

    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        const error = new Error('Request body is too large');
        error.statusCode = 413;
        reject(error);
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

async function readJson(req) {
  const raw = await readBody(req);
  if (raw.length === 0) return {};
  try {
    return JSON.parse(raw.toString('utf8'));
  } catch {
    const error = new Error('Invalid JSON body');
    error.statusCode = 400;
    throw error;
  }
}

function isAdmin(req) {
  if (!ADMIN_PASSWORD) return true;
  return req.headers['x-admin-password'] === ADMIN_PASSWORD;
}

function requireAdmin(req, res) {
  if (isAdmin(req)) return true;
  sendError(res, 401, 'Admin password required');
  return false;
}

function safeFileName(name) {
  return path
    .basename(String(name || 'upload'))
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .slice(0, 80);
}

function saveUpload({ filename, data, kind }) {
  if (typeof data !== 'string' || !data.startsWith('data:')) {
    const error = new Error('Invalid upload data');
    error.statusCode = 400;
    throw error;
  }

  const match = data.match(/^data:([^;]+);base64,(.+)$/s);
  if (!match) {
    const error = new Error('Invalid upload data URL');
    error.statusCode = 400;
    throw error;
  }

  const mime = match[1].toLowerCase();
  const extension = UPLOAD_TYPES[mime];
  if (!extension) {
    const error = new Error('Only PNG, JPG, GIF, WEBP, and PDF files are allowed');
    error.statusCode = 400;
    throw error;
  }

  const buffer = Buffer.from(match[2], 'base64');
  if (buffer.length === 0) {
    const error = new Error('Uploaded file is empty');
    error.statusCode = 400;
    throw error;
  }
  if (buffer.length > 8 * 1024 * 1024) {
    const error = new Error('Uploaded file must be smaller than 8 MB');
    error.statusCode = 413;
    throw error;
  }

  const isCv = kind === 'cv' || mime === 'application/pdf';
  const relativeDir = isCv ? 'files' : path.join('images', 'uploads');
  const absoluteDir = path.join(PUBLIC_DIR, relativeDir);
  fs.mkdirSync(absoluteDir, { recursive: true });

  const base = safeFileName(filename).replace(/\.[^.]+$/, '') || 'file';
  const fileName = `${base}-${Date.now()}-${crypto.randomBytes(3).toString('hex')}${extension}`;
  fs.writeFileSync(path.join(absoluteDir, fileName), buffer);

  return {
    path: `${relativeDir.replace(/\\/g, '/')}/${fileName}`,
    size: buffer.length,
    mime,
  };
}

function pickId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error('Invalid id');
    error.statusCode = 400;
    throw error;
  }
  return id;
}

async function handleApi(req, res, url) {
  const method = req.method || 'GET';
  const segments = url.pathname.split('/').filter(Boolean);

  if (method === 'GET' && url.pathname === '/api/health') {
    return sendJson(res, 200, { ok: true });
  }

  if (method === 'GET' && url.pathname === '/api/resume') {
    return sendJson(res, 200, db.getResume());
  }

  if (method === 'GET' && url.pathname === '/api/profile') {
    return sendJson(res, 200, db.getProfile());
  }

  if (method === 'PUT' && url.pathname === '/api/profile') {
    if (!requireAdmin(req, res)) return;
    const body = await readJson(req);
    return sendJson(res, 200, db.updateProfile(body));
  }

  if (method === 'GET' && url.pathname === '/api/messages') {
    if (!requireAdmin(req, res)) return;
    return sendJson(res, 200, db.listMessages());
  }

  if (method === 'DELETE' && segments[1] === 'messages' && segments[2]) {
    if (!requireAdmin(req, res)) return;
    const removed = db.deleteMessage(pickId(segments[2]));
    return removed ? sendEmpty(res, 204) : sendError(res, 404, 'Message not found');
  }

  if (method === 'POST' && url.pathname === '/api/contact') {
    const body = await readJson(req);
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const subject = String(body.subject || '').trim();
    const message = String(body.message || '').trim();

    if (!name || !email || !message) {
      return sendError(res, 400, 'Name, email, and message are required');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return sendError(res, 400, 'Please enter a valid email address');
    }

    const saved = db.createMessage({ name, email, subject, message });
    return sendJson(res, 201, { ok: true, id: saved.id });
  }

  if (method === 'POST' && url.pathname === '/api/upload') {
    if (!requireAdmin(req, res)) return;
    const body = await readJson(req);
    return sendJson(res, 201, saveUpload(body));
  }

  if (segments[0] !== 'api') {
    return sendError(res, 404, 'Not found');
  }

  const table = segments[1];
  if (!table) {
    return sendError(res, 404, 'Not found');
  }

  if (method === 'GET' && segments.length === 2) {
    if (!Object.prototype.hasOwnProperty.call(db.TABLES, table)) {
      return sendError(res, 404, 'Unknown collection');
    }
    return sendJson(res, 200, db.list(table));
  }

  if (method === 'POST' && segments.length === 2) {
    if (!requireAdmin(req, res)) return;
    const body = await readJson(req);
    return sendJson(res, 201, db.create(table, body));
  }

  if ((method === 'PUT' || method === 'PATCH') && segments.length === 3) {
    if (!requireAdmin(req, res)) return;
    const body = await readJson(req);
    return sendJson(res, 200, db.update(table, pickId(segments[2]), body));
  }

  if (method === 'DELETE' && segments.length === 3) {
    if (!requireAdmin(req, res)) return;
    const removed = db.remove(table, pickId(segments[2]));
    return removed ? sendEmpty(res, 204) : sendError(res, 404, 'Item not found');
  }

  return sendError(res, 405, 'Method not allowed');
}

function serveStatic(req, res, url) {
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    return sendError(res, 400, 'Invalid URL');
  }

  if (pathname === '/' || pathname === '') {
    pathname = '/index.html';
  } else if (pathname === '/admin' || pathname === '/admin/') {
    pathname = '/admin.html';
  }

  const relativePath = pathname.replace(/^\/+/, '');
  const absolutePath = path.resolve(PUBLIC_DIR, relativePath);

  if (absolutePath !== PUBLIC_DIR && !absolutePath.startsWith(PUBLIC_DIR + path.sep)) {
    return sendError(res, 403, 'Forbidden');
  }

  let stat;
  try {
    stat = fs.statSync(absolutePath);
  } catch {
    return sendError(res, 404, 'Not found');
  }

  if (stat.isDirectory()) {
    return serveStatic(req, res, new URL(`${url.pathname.replace(/\/?$/, '/')}index.html`, url));
  }

  const extension = path.extname(absolutePath).toLowerCase();
  const contentType = MIME_TYPES[extension] || 'application/octet-stream';
  const cacheControl =
    extension === '.html' || extension === '.js' || extension === '.css'
      ? 'no-store'
      : 'public, max-age=3600';

  res.writeHead(200, {
    'Content-Type': contentType,
    'Content-Length': stat.size,
    'Cache-Control': cacheControl,
  });

  if (req.method === 'HEAD') {
    return res.end();
  }

  fs.createReadStream(absolutePath)
    .on('error', () => {
      if (!res.headersSent) sendError(res, 500, 'Could not read file');
      else res.destroy();
    })
    .pipe(res);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  try {
    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      await handleApi(req, res, url);
      return;
    }
    serveStatic(req, res, url);
  } catch (error) {
    const statusCode = error.statusCode || 500;
    if (statusCode >= 500) {
      console.error(error);
    }
    if (!res.headersSent) {
      sendError(res, statusCode, error.message || 'Internal server error');
    } else {
      res.destroy();
    }
  }
});

server.listen(PORT, HOST, () => {
  const displayHost = HOST === '0.0.0.0' || HOST === '::' ? 'localhost' : HOST;
  console.log('');
  console.log('  Resume website is running');
  console.log(`  Website: http://${displayHost}:${PORT}/`);
  console.log(`  Admin:   http://${displayHost}:${PORT}/admin`);
  if (ADMIN_PASSWORD) {
    console.log('  Admin password protection: enabled');
  } else {
    console.log('  Admin password protection: disabled (local use only)');
  }
  console.log('');
});

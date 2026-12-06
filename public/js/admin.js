'use strict';

(function () {
  const COLOR_OPTIONS = [1, 2, 3, 4, 5, 6].map(function (value) {
    return { value: value, label: 'Color ' + value };
  });

  const ICON_OPTIONS = ['icon-anchor2','icon-eye3','icon-briefcase3','icon-fire2','icon-bulb','icon-data','icon-phone3','icon-layers2','icon-pen2','icon-world','icon-ship','icon-map'];

  const COLLECTIONS = {
    skills: {
      label: 'Skills', singular: 'skill', description: 'Skill bars shown in the My Skills section.',
      columns: ['name', 'level', 'color', 'sort_order'],
      fields: [
        { name: 'name', label: 'Skill name', type: 'text', required: true, placeholder: 'e.g. Deck Watchkeeping' },
        { name: 'level', label: 'Level (%)', type: 'number', min: 0, max: 100, default: 70 },
        { name: 'color', label: 'Bar color', type: 'select', options: COLOR_OPTIONS, default: 1 },
        { name: 'sort_order', label: 'Sort order', type: 'number', help: 'Lower numbers appear first.' }
      ]
    },
    services: {
      label: 'Services', singular: 'service', description: 'The cards shown in the Services section.',
      columns: ['title', 'icon', 'color', 'sort_order'],
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'icon', label: 'Icon', type: 'icon', placeholder: 'icon-anchor2', datalist: ICON_OPTIONS },
        { name: 'color', label: 'Accent color', type: 'select', options: COLOR_OPTIONS, default: 1 },
        { name: 'sort_order', label: 'Sort order', type: 'number' },
        { name: 'description', label: 'Description', type: 'textarea', wide: true, rows: 3 }
      ]
    },
    counters: {
      label: 'Counters', singular: 'counter', description: 'Animated numbers shown on the resume.',
      columns: ['label', 'value', 'sort_order'],
      fields: [
        { name: 'label', label: 'Label', type: 'text', required: true, placeholder: 'e.g. Vessel Assignments' },
        { name: 'value', label: 'Number', type: 'number', min: 0, default: 0 },
        { name: 'sort_order', label: 'Sort order', type: 'number' }
      ]
    },
    education: {
      label: 'Education', singular: 'education entry', description: 'Certificates and education entries.',
      columns: ['degree', 'school', 'years', 'sort_order'],
      fields: [
        { name: 'degree', label: 'Degree / certificate', type: 'text', required: true, wide: true },
        { name: 'school', label: 'School / issuer', type: 'text' },
        { name: 'years', label: 'Years / validity', type: 'text', placeholder: 'e.g. 2024 - 2029' },
        { name: 'sort_order', label: 'Sort order', type: 'number' },
        { name: 'details', label: 'Details', type: 'textarea', wide: true, rows: 5, help: 'Leave a blank line between paragraphs.' }
      ]
    },
    experience: {
      label: 'Experience', singular: 'experience entry', description: 'Sea service / work history.',
      columns: ['title', 'company', 'start_year', 'end_year', 'sort_order'],
      fields: [
        { name: 'title', label: 'Rank / title', type: 'text', required: true },
        { name: 'company', label: 'Company / organisation', type: 'text', wide: true },
        { name: 'start_year', label: 'From', type: 'text', placeholder: 'e.g. 05.11.2020' },
        { name: 'end_year', label: 'To', type: 'text', placeholder: 'e.g. 27.05.2021' },
        { name: 'color', label: 'Timeline color', type: 'select', options: COLOR_OPTIONS, default: 1 },
        { name: 'sort_order', label: 'Sort order', type: 'number' },
        { name: 'description', label: 'Description', type: 'textarea', wide: true, rows: 4 }
      ]
    },
    projects: {
      label: 'Work', singular: 'project', description: 'Vessel assignments / portfolio cards.',
      columns: ['title', 'category', 'image', 'sort_order'],
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'category', label: 'Category', type: 'text', placeholder: 'e.g. AHTS / Foreign Going' },
        { name: 'link', label: 'Link', type: 'text', placeholder: '#experience' },
        { name: 'sort_order', label: 'Sort order', type: 'number' },
        { name: 'image', label: 'Cover image', type: 'image', wide: true },
        { name: 'description', label: 'Short description', type: 'textarea', wide: true, rows: 3 }
      ]
    },
    blog_posts: {
      label: 'Blog', singular: 'post', description: 'Optional blog/news posts.',
      columns: ['title', 'category', 'date', 'sort_order'],
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true, wide: true },
        { name: 'category', label: 'Category', type: 'text' },
        { name: 'date', label: 'Date', type: 'text' },
        { name: 'link', label: 'Link', type: 'text', placeholder: 'https://…' },
        { name: 'sort_order', label: 'Sort order', type: 'number' },
        { name: 'image', label: 'Cover image', type: 'image', wide: true },
        { name: 'excerpt', label: 'Excerpt', type: 'textarea', wide: true, rows: 3 }
      ]
    }
  };

  const PROFILE_FIELDS = [
    { name: 'name', label: 'Full name', type: 'text', required: true },
    { name: 'role', label: 'Professional title', type: 'text', placeholder: 'e.g. Software Developer' },
    { name: 'location', label: 'Location', type: 'text' },
    { name: 'tagline', label: 'Hero tagline', type: 'text', wide: true },
    { name: 'email', label: 'Email', type: 'text' },
    { name: 'phone', label: 'Phone', type: 'text' },
    { name: 'address', label: 'Address', type: 'text', wide: true },
    { name: 'hire_text', label: 'About highlight', type: 'text', placeholder: 'e.g. 2+ years of development experience' },
    { name: 'photo', label: 'Profile photo', type: 'image' },
    { name: 'cv_url', label: 'CV file (PDF)', type: 'file' },
    { name: 'linkedin', label: 'LinkedIn URL', type: 'text' },
    { name: 'github', label: 'GitHub URL', type: 'text' },
    { name: 'twitter', label: 'Twitter / X URL', type: 'text' },
    { name: 'facebook', label: 'Facebook URL', type: 'text' },
    { name: 'instagram', label: 'Instagram URL', type: 'text' },
    { name: 'bio', label: 'About me / objective', type: 'textarea', wide: true, rows: 8, help: 'Leave a blank line between paragraphs.' }
  ];

  const NAV = [
    { key: 'profile', label: 'Profile' },
    { key: 'skills', label: 'Skills', collection: true },
    { key: 'services', label: 'Services', collection: true },
    { key: 'counters', label: 'Counters', collection: true },
    { key: 'education', label: 'Education', collection: true },
    { key: 'experience', label: 'Experience', collection: true },
    { key: 'projects', label: 'Work', collection: true },
    { key: 'blog_posts', label: 'Blog', collection: true },
    { key: 'messages', label: 'Messages' }
  ];

  const state = { section: 'profile', profile: null, counts: {} };
  const panel = document.getElementById('panel');
  const nav = document.getElementById('admin-nav');
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modal-body');
  const modalTitle = document.getElementById('modal-title');
  const passwordInput = document.getElementById('admin-password');
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function escapeAttr(value) { return escapeHtml(value); }

  function toast(message, type) {
    toastEl.textContent = message;
    toastEl.className = 'toast is-visible' + (type === 'error' ? ' is-error' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.className = 'toast'; }, 3200);
  }

  function getPassword() { return sessionStorage.getItem('resume-admin-password') || ''; }
  function setPassword(value) {
    if (value) sessionStorage.setItem('resume-admin-password', value);
    else sessionStorage.removeItem('resume-admin-password');
  }

  async function api(path, options) {
    options = options || {};
    const headers = Object.assign({ Accept: 'application/json' }, options.headers || {});
    if (options.body) headers['Content-Type'] = 'application/json';
    const password = getPassword();
    if (password) headers['x-admin-password'] = password;

    const response = await fetch('/api' + path, Object.assign({}, options, { headers: headers }));
    if (response.status === 204) return null;
    let body = null;
    try { body = await response.json(); } catch (e) { body = null; }
    if (!response.ok) {
      if (response.status === 401) {
        toast('Enter the admin password in the top bar, then try again.', 'error');
        passwordInput.focus();
      }
      const error = new Error((body && body.error) || 'Request failed (' + response.status + ')');
      error.status = response.status;
      throw error;
    }
    return body;
  }

  function initials(name) {
    return String(name || 'R').split(/\s+/).filter(Boolean).slice(0, 2).map(function (p) { return p.charAt(0).toUpperCase(); }).join('');
  }
  function truncate(value, length) {
    const text = String(value == null ? '' : value);
    return text.length > length ? text.slice(0, length - 1) + '…' : text;
  }

  function renderNav() {
    nav.innerHTML = NAV.map(function (item) {
      const count = item.collection && state.counts[item.key] != null ? state.counts[item.key] : null;
      return '<button type="button" data-section="' + item.key + '"' + (state.section === item.key ? ' class="is-active"' : '') + '>' +
        '<span>' + escapeHtml(item.label) + '</span>' +
        (count != null ? '<span class="nav-count">' + count + '</span>' : '') +
        '</button>';
    }).join('');
    nav.querySelectorAll('button[data-section]').forEach(function (button) {
      button.addEventListener('click', function () { switchSection(button.getAttribute('data-section')); });
    });
  }

  function setPageHeading(title, subtitle) {
    document.getElementById('page-title').textContent = title;
    document.getElementById('page-subtitle').textContent = subtitle || '';
  }

  function fieldHtml(field, value) {
    const id = 'field-' + field.name;
    const wide = field.wide ? ' is-wide' : '';
    const required = field.required ? ' required' : '';
    let control = '';

    if (field.type === 'textarea') {
      control = '<textarea id="' + id + '" name="' + field.name + '" rows="' + (field.rows || 4) + '" placeholder="' + escapeAttr(field.placeholder || '') + '"' + required + '>' + escapeHtml(value == null ? '' : value) + '</textarea>';
    } else if (field.type === 'select') {
      control = '<select id="' + id + '" name="' + field.name + '">' + (field.options || []).map(function (option) {
        const selected = String(option.value) === String(value == null ? option.value : value) ? ' selected' : '';
        return '<option value="' + escapeAttr(option.value) + '"' + selected + '>' + escapeHtml(option.label) + '</option>';
      }).join('') + '</select>';
    } else if (field.type === 'image') {
      control = '<div class="image-field"><div class="image-preview" data-preview-for="' + field.name + '" style="background-image: url(' + escapeAttr(value || '') + ')"></div>' +
        '<input type="text" id="' + id + '" name="' + field.name + '" value="' + escapeAttr(value || '') + '" placeholder="images/photo.jpg">' +
        '<input type="file" name="' + field.name + '__file" accept="image/png,image/jpeg,image/gif,image/webp"></div>';
    } else if (field.type === 'file') {
      control = '<div class="image-field"><input type="text" id="' + id + '" name="' + field.name + '" value="' + escapeAttr(value || '') + '" placeholder="files/my-cv.pdf">' +
        '<input type="file" name="' + field.name + '__file" accept="application/pdf"></div>';
    } else if (field.type === 'icon') {
      const listId = 'icons-' + field.name;
      control = '<input type="text" id="' + id + '" name="' + field.name + '" value="' + escapeAttr(value == null ? '' : value) + '" placeholder="' + escapeAttr(field.placeholder || '') + '" list="' + listId + '">' +
        '<datalist id="' + listId + '">' + (field.datalist || []).map(function (option) { return '<option value="' + escapeAttr(option) + '"></option>'; }).join('') + '</datalist>';
    } else {
      const min = field.min != null ? ' min="' + field.min + '"' : '';
      const max = field.max != null ? ' max="' + field.max + '"' : '';
      control = '<input type="' + (field.type || 'text') + '" id="' + id + '" name="' + field.name + '" value="' + escapeAttr(value == null ? (field.default != null ? field.default : '') : value) + '" placeholder="' + escapeAttr(field.placeholder || '') + '"' + min + max + required + '>';
    }

    return '<div class="field' + wide + '"><label for="' + id + '">' + escapeHtml(field.label) + '</label>' + control + (field.help ? '<small>' + escapeHtml(field.help) + '</small>' : '') + '</div>';
  }

  function formHtml(fields, values) {
    return '<form novalidate><div class="form-grid">' + fields.map(function (field) { return fieldHtml(field, values ? values[field.name] : field.default); }).join('') + '</div>' +
      '<div class="form-actions"><button type="submit" class="btn btn-primary">Save changes</button>' +
      '<button type="button" class="btn btn-ghost" data-action="cancel">Cancel</button>' +
      '<span class="form-status" role="status" aria-live="polite"></span></div></form>';
  }

  function bindImagePreviews(form) {
    form.querySelectorAll('.image-field').forEach(function (wrapper) {
      const textInput = wrapper.querySelector('input[type="text"]');
      const fileInput = wrapper.querySelector('input[type="file"]');
      const preview = wrapper.querySelector('.image-preview');
      if (textInput && preview) {
        textInput.addEventListener('input', function () { preview.style.backgroundImage = textInput.value.trim() ? 'url("' + textInput.value.trim() + '")' : ''; });
      }
      if (fileInput && preview && fileInput.accept.indexOf('image') !== -1) {
        fileInput.addEventListener('change', function () {
          const file = fileInput.files && fileInput.files[0];
          if (file) preview.style.backgroundImage = 'url("' + URL.createObjectURL(file) + '")';
        });
      }
    });
  }

  function fileToDataUrl(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function () { resolve(reader.result); };
      reader.onerror = function () { reject(new Error('Could not read the selected file')); };
      reader.readAsDataURL(file);
    });
  }

  async function uploadFile(file, kind) {
    if (file.size > 8 * 1024 * 1024) throw new Error('The file must be smaller than 8 MB');
    const dataUrl = await fileToDataUrl(file);
    const result = await api('/upload', { method: 'POST', body: JSON.stringify({ filename: file.name, data: dataUrl, kind: kind }) });
    return result.path;
  }

  function collectFormData(form, fields) {
    const data = {};
    for (const field of fields) {
      const fileInput = form.querySelector('[name="' + field.name + '__file"]');
      const input = form.querySelector('[name="' + field.name + '"]');
      if (field.type === 'image' || field.type === 'file') {
        data[field.name] = { file: fileInput && fileInput.files ? fileInput.files[0] : null, value: input ? input.value.trim() : '', kind: field.type === 'file' ? 'cv' : 'image' };
      } else {
        data[field.name] = input ? input.value : '';
      }
    }
    return data;
  }

  async function resolveFiles(data) {
    const resolved = {};
    for (const key of Object.keys(data)) {
      const value = data[key];
      if (value && typeof value === 'object' && Object.prototype.hasOwnProperty.call(value, 'file')) {
        resolved[key] = value.file ? await uploadFile(value.file, value.kind) : value.value;
      } else {
        resolved[key] = value;
      }
    }
    return resolved;
  }

  function showStatus(form, message, type) {
    const status = form.querySelector('.form-status');
    if (!status) return;
    status.textContent = message;
    status.className = 'form-status' + (type ? ' is-' + type : '');
  }

  function validateRequired(form, fields) {
    for (const field of fields) {
      if (!field.required) continue;
      const input = form.querySelector('[name="' + field.name + '"]');
      if (input && !input.value.trim()) { input.focus(); return 'Please fill in “' + field.label + '”.'; }
    }
    return '';
  }

  function closeModal() { modal.hidden = true; modalBody.innerHTML = ''; }

  function openModal(title, fields, values, onSave) {
    modalTitle.textContent = title;
    modalBody.innerHTML = formHtml(fields, values || {});
    const form = modalBody.querySelector('form');
    bindImagePreviews(form);

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      const validation = validateRequired(form, fields);
      if (validation) { showStatus(form, validation, 'error'); return; }
      const submit = form.querySelector('button[type="submit"]');
      submit.disabled = true; submit.textContent = 'Saving…'; showStatus(form, '');
      try {
        const raw = collectFormData(form, fields);
        const payload = await resolveFiles(raw);
        await onSave(payload);
        closeModal();
      } catch (error) {
        showStatus(form, error.message || 'Could not save changes.', 'error');
        submit.disabled = false; submit.textContent = 'Save changes';
      }
    });

    const cancel = form.querySelector('[data-action="cancel"]');
    if (cancel) cancel.addEventListener('click', closeModal);
    modal.hidden = false;
    const firstInput = modalBody.querySelector('input, textarea, select');
    if (firstInput) firstInput.focus();
  }

  async function renderProfile() {
    setPageHeading('Profile', 'Edit the details shown across your resume.');
    panel.innerHTML = '<div class="loading">Loading profile…</div>';
    try { state.profile = await api('/profile'); } catch (error) { panel.innerHTML = '<div class="empty">' + escapeHtml(error.message) + '</div>'; return; }
    updateBrand();

    panel.innerHTML = '<div class="card"><div class="card-head"><div><h2>Personal details</h2><p>These values update the sidebar, hero, about, and contact sections.</p></div></div>' + formHtml(PROFILE_FIELDS, state.profile) + '</div>';
    const form = panel.querySelector('form');
    bindImagePreviews(form);
    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      const validation = validateRequired(form, PROFILE_FIELDS);
      if (validation) { showStatus(form, validation, 'error'); return; }
      const submit = form.querySelector('button[type="submit"]');
      submit.disabled = true; submit.textContent = 'Saving…'; showStatus(form, '');
      try {
        const raw = collectFormData(form, PROFILE_FIELDS);
        const payload = await resolveFiles(raw);
        state.profile = await api('/profile', { method: 'PUT', body: JSON.stringify(payload) });
        updateBrand();
        showStatus(form, 'Saved. Your website has been updated.', 'success');
        toast('Profile saved');
      } catch (error) {
        showStatus(form, error.message || 'Could not save the profile.', 'error');
      } finally {
        submit.disabled = false; submit.textContent = 'Save changes';
      }
    });
  }

  function cellHtml(column, row) {
    const value = row[column];
    if (column === 'image') return value ? '<img class="thumb" src="' + escapeAttr(value) + '" alt="">' : '<span class="muted">None</span>';
    if (column === 'color') return '<span class="pill">Color ' + escapeHtml(value) + '</span>';
    if (column === 'level') return escapeHtml(value) + '%';
    if (column === 'sort_order') return '<span class="muted">' + escapeHtml(value) + '</span>';
    return escapeHtml(truncate(value, 70)) || '<span class="muted">—</span>';
  }

  async function renderCollection(key) {
    const config = COLLECTIONS[key];
    setPageHeading(config.label, config.description);
    panel.innerHTML = '<div class="loading">Loading ' + escapeHtml(config.label.toLowerCase()) + '…</div>';
    let rows;
    try { rows = await api('/' + key); } catch (error) { panel.innerHTML = '<div class="empty">' + escapeHtml(error.message) + '</div>'; return; }
    state.counts[key] = rows.length;
    renderNav();

    panel.innerHTML = '<div class="card"><div class="card-head"><div><h2>' + escapeHtml(config.label) + '</h2><p>' + escapeHtml(rows.length + ' item' + (rows.length === 1 ? '' : 's')) + '</p></div>' +
      '<button type="button" class="btn btn-primary" id="add-item">+ Add ' + escapeHtml(config.singular) + '</button></div>' +
      (rows.length
        ? '<div class="table-wrap"><table class="data"><thead><tr>' + config.columns.map(function (column) { return '<th>' + escapeHtml(column.replace(/_/g, ' ')) + '</th>'; }).join('') + '<th style="text-align:right">Actions</th></tr></thead><tbody>' +
          rows.map(function (row) {
            return '<tr>' + config.columns.map(function (column) { return '<td>' + cellHtml(column, row) + '</td>'; }).join('') +
              '<td><div class="row-actions">' +
              '<button type="button" class="btn btn-ghost btn-sm" data-action="edit" data-id="' + row.id + '">Edit</button>' +
              '<button type="button" class="btn btn-danger btn-sm" data-action="delete" data-id="' + row.id + '">Delete</button>' +
              '</div></td></tr>';
          }).join('') + '</tbody></table></div>'
        : '<div class="empty">No ' + escapeHtml(config.label.toLowerCase()) + ' yet. Click “Add ' + escapeHtml(config.singular) + '” to create one.</div>') +
      '</div>';

    document.getElementById('add-item').addEventListener('click', function () {
      openModal('Add ' + config.singular, config.fields, {}, async function (payload) {
        await api('/' + key, { method: 'POST', body: JSON.stringify(payload) });
        toast(config.singular + ' added');
        await renderCollection(key);
      });
    });

    panel.querySelectorAll('button[data-action]').forEach(function (button) {
      button.addEventListener('click', async function () {
        const id = Number(button.getAttribute('data-id'));
        const row = rows.find(function (item) { return Number(item.id) === id; });
        if (!row) return;
        if (button.getAttribute('data-action') === 'edit') {
          openModal('Edit ' + config.singular, config.fields, row, async function (payload) {
            await api('/' + key + '/' + id, { method: 'PUT', body: JSON.stringify(payload) });
            toast(config.singular + ' updated');
            await renderCollection(key);
          });
          return;
        }
        if (!window.confirm('Delete this ' + config.singular + '? This cannot be undone.')) return;
        try { await api('/' + key + '/' + id, { method: 'DELETE' }); toast(config.singular + ' deleted'); await renderCollection(key); }
        catch (error) { toast(error.message, 'error'); }
      });
    });
  }

  function formatDate(value) {
    if (!value) return '';
    const date = new Date(String(value).replace(' ', 'T'));
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleString();
  }

  async function renderMessages() {
    setPageHeading('Messages', 'Messages sent through the contact form.');
    panel.innerHTML = '<div class="loading">Loading messages…</div>';
    let messages;
    try { messages = await api('/messages'); } catch (error) { panel.innerHTML = '<div class="empty">' + escapeHtml(error.message) + '</div>'; return; }
    if (!messages.length) { panel.innerHTML = '<div class="empty">No messages yet. They will appear here when someone uses the contact form.</div>'; return; }
    panel.innerHTML = '<div class="message-list">' + messages.map(function (message) {
      return '<article class="message-card"><header><div><h3>' + escapeHtml(message.subject || '(No subject)') + '</h3><div class="meta">' + escapeHtml(message.name) + ' &lt;' + escapeHtml(message.email) + '&gt; · ' + escapeHtml(formatDate(message.created_at)) + '</div></div>' +
        '<button type="button" class="btn btn-danger btn-sm" data-delete="' + message.id + '">Delete</button></header>' +
        '<p>' + escapeHtml(message.message) + '</p></article>';
    }).join('') + '</div>';

    panel.querySelectorAll('button[data-delete]').forEach(function (button) {
      button.addEventListener('click', async function () {
        if (!window.confirm('Delete this message?')) return;
        try { await api('/messages/' + button.getAttribute('data-delete'), { method: 'DELETE' }); toast('Message deleted'); await renderMessages(); }
        catch (error) { toast(error.message, 'error'); }
      });
    });
  }

  function switchSection(key) {
    state.section = key;
    renderNav();
    if (key === 'profile') renderProfile();
    else if (key === 'messages') renderMessages();
    else if (COLLECTIONS[key]) renderCollection(key);
  }

  function updateBrand() {
    const profile = state.profile || {};
    const name = (profile.name || 'My Resume').trim() || 'My Resume';
    document.getElementById('brand-name').textContent = name;
    document.getElementById('brand-mark').textContent = initials(name);
    document.title = 'Content Manager | ' + name;
  }

  async function loadCounts() {
    NAV.filter(function (item) { return item.collection; }).forEach(async function (item) {
      try { const rows = await api('/' + item.key); state.counts[item.key] = rows.length; renderNav(); } catch (e) { /* optional */ }
    });
  }

  passwordInput.value = getPassword();
  passwordInput.addEventListener('change', function () { setPassword(passwordInput.value.trim()); toast('Admin password saved for this tab'); });
  document.getElementById('modal-close').addEventListener('click', closeModal);
  modal.addEventListener('click', function (event) { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', function (event) { if (event.key === 'Escape' && !modal.hidden) closeModal(); });

  renderNav();
  switchSection('profile');
  loadCounts();
})();

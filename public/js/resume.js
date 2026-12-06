/* Loads the resume content from the database-backed API and renders it. */
;(function () {
  'use strict';

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeAttr(value) {
    return escapeHtml(value).replace(/`/g, '&#96;');
  }

  function text(value) {
    return value == null ? '' : String(value);
  }

  function paragraphs(value) {
    return text(value)
      .split(/\n{2,}/)
      .map(function (part) { return part.trim(); })
      .filter(Boolean)
      .map(function (part) {
        return '<p>' + escapeHtml(part).replace(/\n/g, '<br>') + '</p>';
      })
      .join('');
  }

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el) el.textContent = text(value);
  }

  function firstName(name) {
    var n = text(name).trim();
    return n.split(/\s+/)[0] || n;
  }

  function socialLinks(profile) {
    var map = [
      { key: 'facebook', icon: 'icon-facebook2', label: 'Facebook' },
      { key: 'twitter', icon: 'icon-twitter2', label: 'Twitter' },
      { key: 'instagram', icon: 'icon-instagram', label: 'Instagram' },
      { key: 'linkedin', icon: 'icon-linkedin2', label: 'LinkedIn' },
      { key: 'github', icon: 'icon-github', label: 'GitHub' }
    ];

    return map
      .filter(function (entry) { return text(profile[entry.key]).trim(); })
      .map(function (entry) {
        return (
          '<li><a href="' + escapeAttr(profile[entry.key]) + '" target="_blank" rel="noopener" aria-label="' +
          escapeAttr(entry.label) + '"><i class="' + entry.icon + '"></i></a></li>'
        );
      })
      .join('');
  }

  function renderProfile(profile) {
    var name = text(profile.name).trim();
    var role = text(profile.role).trim();
    var location = text(profile.location).trim();
    var tagline = text(profile.tagline).trim();

    setText('profile-name', name || 'My Resume');
    setText('hero-name', firstName(name) || 'there');
    setText('hero-role', role || 'Professional');

    var roleEl = document.getElementById('profile-role');
    if (roleEl) {
      roleEl.innerHTML =
        '<a href="#about">' + escapeHtml(role || 'Professional') + '</a>' +
        (location ? ' in ' + escapeHtml(location) : '');
    }

    var emailEl = document.getElementById('contact-email');
    if (emailEl) {
      emailEl.textContent = text(profile.email);
      if (text(profile.email).trim()) emailEl.setAttribute('href', 'mailto:' + text(profile.email).trim());
    }

    var addressEl = document.getElementById('contact-address');
    if (addressEl) addressEl.textContent = text(profile.address);

    var phoneEl = document.getElementById('contact-phone');
    if (phoneEl) {
      phoneEl.textContent = text(profile.phone);
      if (text(profile.phone).trim()) phoneEl.setAttribute('href', 'tel:' + text(profile.phone).replace(/[^\d+]/g, ''));
    }

    var heroTagline = document.getElementById('hero-tagline');
    var heroTagline2 = document.getElementById('hero-tagline-2');
    if (heroTagline) heroTagline.textContent = tagline || 'Welcome to my online resume.';
    if (heroTagline2) heroTagline2.textContent = tagline || 'Welcome to my online resume.';

    var about = document.getElementById('about-bio');
    if (about) {
      var bio = text(profile.bio).trim();
      if (bio) {
        var parts = bio.split(/\n{2,}/).map(function (p) { return p.trim(); }).filter(Boolean);
        about.innerHTML = parts.map(function (part, i) {
          if (i === 0) {
            return '<p><strong>Hi, I\'m ' + escapeHtml(name || 'there') + '.</strong> ' + escapeHtml(part).replace(/\n/g, '<br>') + '</p>';
          }
          return '<p>' + escapeHtml(part).replace(/\n/g, '<br>') + '</p>';
        }).join('');
      } else {
        about.innerHTML = '<p><strong>Hi, I\'m ' + escapeHtml(name || 'there') + '.</strong></p>';
      }
    }

    var hireText = document.getElementById('hire-text');
    if (hireText) {
      var highlight = text(profile.hire_text).trim() || 'great results';
      hireText.innerHTML = 'I am ready for my next opportunity <br>with ' + escapeHtml(highlight) + ' behind me.';
    }

    var social = document.getElementById('social-links');
    if (social) {
      var links = socialLinks(profile);
      if (links) social.innerHTML = links;
    }

    var cv = document.getElementById('download-cv');
    if (cv) {
      var cvUrl = text(profile.cv_url).trim();
      if (cvUrl) {
        cv.setAttribute('href', cvUrl);
        cv.setAttribute('target', '_blank');
        cv.setAttribute('rel', 'noopener');
      }
    }

    if (name) document.title = name + ' | ' + (role || 'Resume');
  }

  function renderSkills(skills) {
    var list = document.getElementById('skills-list');
    if (!list) return;

    if (!skills.length) {
      list.innerHTML = '<div class="col-md-12"><div class="empty-state">No skills added yet. Add some in the admin panel.</div></div>';
      return;
    }

    list.innerHTML = skills.map(function (skill, index) {
      var level = Math.max(0, Math.min(100, Number(skill.level) || 0));
      var color = Math.max(1, Math.min(6, Number(skill.color) || (index % 6) + 1));
      var effect = index % 2 === 0 ? 'fadeInLeft' : 'fadeInRight';
      return (
        '<div class="col-md-6 animate-box" data-animate-effect="' + effect + '">' +
          '<div class="progress-wrap">' +
            '<h3>' + escapeHtml(skill.name) + '</h3>' +
            '<div class="progress">' +
              '<div class="progress-bar color-' + color + '" role="progressbar" aria-valuenow="' + level + '" aria-valuemin="0" aria-valuemax="100" style="width:' + level + '%">' +
                '<span>' + level + '%</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function renderServices(services) {
    var list = document.getElementById('services-list');
    if (!list) return;

    if (!services.length) {
      list.innerHTML = '<div class="col-md-12"><div class="empty-state">No services added yet.</div></div>';
      return;
    }

    list.innerHTML = services.map(function (service, index) {
      var color = Math.max(1, Math.min(6, Number(service.color) || (index % 6) + 1));
      var icon = text(service.icon).trim() || 'icon-bulb';
      return (
        '<div class="col-md-4 text-center animate-box">' +
          '<div class="services color-' + color + '">' +
            '<span class="icon"><i class="' + escapeAttr(icon) + '"></i></span>' +
            '<div class="desc">' +
              '<h3>' + escapeHtml(service.title) + '</h3>' +
              '<p>' + escapeHtml(service.description) + '</p>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function renderCounters(counters) {
    var list = document.getElementById('counters-list');
    if (!list) return;

    list.innerHTML = counters.map(function (counter) {
      return (
        '<div class="col-md-3 text-center animate-box">' +
          '<span class="colorlib-counter js-counter" data-from="0" data-to="' + Math.max(0, Number(counter.value) || 0) + '" data-speed="5000" data-refresh-interval="50"></span>' +
          '<span class="colorlib-counter-label">' + escapeHtml(counter.label) + '</span>' +
        '</div>'
      );
    }).join('');

    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.countTo) {
      window.jQuery('.js-counter').countTo({
        formatter: function (value, options) { return value.toFixed(options.decimals); }
      });
    }
  }

  function renderEducation(education) {
    var list = document.getElementById('education-list');
    if (!list) return;

    if (!education.length) {
      list.innerHTML = '<div class="empty-state">No education entries added yet.</div>';
      return;
    }

    list.innerHTML = education.map(function (entry, index) {
      var id = 'education-' + entry.id;
      var heading = 'heading-' + entry.id;
      var expanded = index === 0;
      var meta = [text(entry.school), text(entry.years)].filter(Boolean).join(' &middot; ');
      return (
        '<div class="panel panel-default">' +
          '<div class="panel-heading" role="tab" id="' + heading + '">' +
            '<h4 class="panel-title">' +
              '<a class="' + (expanded ? '' : 'collapsed') + '" data-toggle="collapse" data-parent="#education-list" href="#' + id + '" aria-expanded="' + (expanded ? 'true' : 'false') + '" aria-controls="' + id + '">' +
                escapeHtml(entry.degree) +
                (meta ? ' <small class="edu-meta">' + meta + '</small>' : '') +
              '</a>' +
            '</h4>' +
          '</div>' +
          '<div id="' + id + '" class="panel-collapse collapse' + (expanded ? ' in' : '') + '" role="tabpanel" aria-labelledby="' + heading + '">' +
            '<div class="panel-body">' + (paragraphs(entry.details) || '<p>' + escapeHtml(entry.school) + '</p>') + '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function renderExperience(experience) {
    var list = document.getElementById('experience-list');
    if (!list) return;

    if (!experience.length) {
      list.innerHTML = '<div class="empty-state">No experience entries added yet.</div>';
      return;
    }

    var effects = ['fadeInLeft', 'fadeInRight', 'fadeInLeft', 'fadeInTop', 'fadeInLeft'];

    list.innerHTML = experience.map(function (entry, index) {
      var color = Math.max(1, Math.min(6, Number(entry.color) || (index % 5) + 1));
      var years = [text(entry.start_year), text(entry.end_year)].filter(Boolean).join(' - ');
      var heading = text(entry.title);
      if (text(entry.company).trim()) heading += ' at ' + text(entry.company).trim();
      return (
        '<article class="timeline-entry animate-box" data-animate-effect="' + effects[index % effects.length] + '">' +
          '<div class="timeline-entry-inner">' +
            '<div class="timeline-icon color-' + color + '"><i class="icon-pen2"></i></div>' +
            '<div class="timeline-label">' +
              '<h2><a href="#experience">' + escapeHtml(heading) + '</a>' + (years ? ' <span>' + escapeHtml(years) + '</span>' : '') + '</h2>' +
              paragraphs(entry.description) +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('') +
    '<article class="timeline-entry begin animate-box" data-animate-effect="fadeInBottom">' +
      '<div class="timeline-entry-inner"><div class="timeline-icon color-none"></div></div>' +
    '</article>';
  }

  function projectCard(project, index) {
    var effects = ['fadeInLeft', 'fadeInRight', 'fadeInTop', 'fadeInBottom'];
    var link = text(project.link).trim() || '#work';
    var description = text(project.description).trim();
    return (
      '<div class="col-md-6 animate-box project-item" data-animate-effect="' + effects[index % effects.length] + '" data-category="' + escapeAttr(project.category) + '">' +
        '<div class="project">' +
          '<div class="desc"><div class="con">' +
            '<h3><a href="' + escapeAttr(link) + '"' + (/^https?:/i.test(link) ? ' target="_blank" rel="noopener"' : '') + '>' + escapeHtml(project.title) + '</a></h3>' +
            '<span>' + escapeHtml(project.category) + '</span>' +
            (description ? '<p class="project-summary">' + escapeHtml(description) + '</p>' : '') +
          '</div></div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderProjects(projects) {
    var list = document.getElementById('projects-list');
    if (!list) return;

    if (!projects.length) {
      list.innerHTML = '<div class="col-md-12"><div class="empty-state">No projects added yet.</div></div>';
      buildWorkMenu([]);
      return;
    }

    list.innerHTML = projects.map(projectCard).join('');
    buildWorkMenu(projects);
  }

  function buildWorkMenu(projects) {
    var menu = document.getElementById('work-menu');
    if (!menu) return;

    var seen = {};
    var categories = [];
    projects.forEach(function (project) {
      var category = text(project.category).trim();
      if (category && !seen[category]) {
        seen[category] = true;
        categories.push(category);
      }
    });

    menu.innerHTML = ['All'].concat(categories).map(function (category, index) {
      return '<span><a href="#" data-category="' + escapeAttr(category) + '"' + (index === 0 ? ' class="active"' : '') + '>' + escapeHtml(category) + '</a></span>';
    }).join(' ');

    menu.onclick = function (event) {
      var link = event.target.closest('a[data-category]');
      if (!link) return;
      event.preventDefault();
      menu.querySelectorAll('a').forEach(function (item) { item.classList.remove('active'); });
      link.classList.add('active');
      var category = link.getAttribute('data-category');
      document.querySelectorAll('#projects-list .project-item').forEach(function (item) {
        var show = category === 'All' || item.getAttribute('data-category') === category;
        item.style.display = show ? '' : 'none';
      });
    };
  }

  function renderBlog(posts) {
    var list = document.getElementById('blog-list');
    if (!list) return;
    var section = list.closest('section');
    if (section) section.style.display = posts.length ? '' : 'none';

    if (!posts.length) {
      list.innerHTML = '';
      return;
    }

    var effects = ['fadeInLeft', 'fadeInRight', 'fadeInLeft'];
    list.innerHTML = posts.map(function (post, index) {
      var link = text(post.link).trim() || '#blog';
      var image = text(post.image).trim();
      return (
        '<div class="col-md-4 col-sm-6 animate-box" data-animate-effect="' + effects[index % effects.length] + '">' +
          '<div class="blog-entry">' +
            (image ? '<a href="' + escapeAttr(link) + '" class="blog-img"><img src="' + escapeAttr(image) + '" class="img-responsive" alt="' + escapeAttr(post.title) + '"></a>' : '') +
            '<div class="desc">' +
              '<span><small>' + escapeHtml(post.date) + '</small> | <small> ' + escapeHtml(post.category) + '</small></span>' +
              '<h3><a href="' + escapeAttr(link) + '"' + (/^https?:/i.test(link) ? ' target="_blank" rel="noopener"' : '') + '>' + escapeHtml(post.title) + '</a></h3>' +
              '<p>' + escapeHtml(post.excerpt) + '</p>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function revealAnimated() {
    document.querySelectorAll('.animate-box').forEach(function (el) {
      if (el.classList.contains('animated')) return;
      var effect = el.getAttribute('data-animate-effect') || 'fadeInUp';
      el.classList.add('animated', effect);
    });
  }

  function setupContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    var status = document.getElementById('contact-status');
    var button = form.querySelector('input[type="submit"]');

    function showStatus(message, type) {
      if (!status) return;
      status.textContent = message;
      status.className = 'contact-status is-visible is-' + type;
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var payload = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        subject: form.elements.subject.value.trim(),
        message: form.elements.message.value.trim()
      };

      if (!payload.name || !payload.email || !payload.message) {
        showStatus('Please fill in your name, email, and message.', 'error');
        return;
      }

      if (button) { button.disabled = true; button.value = 'Sending...'; }

      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      .then(function (response) {
        return response.json().then(function (body) {
          if (!response.ok) throw new Error(body.error || 'Could not send message');
          return body;
        });
      })
      .then(function () {
        form.reset();
        showStatus('Thanks! Your message has been saved. I will get back to you soon.', 'success');
      })
      .catch(function (error) {
        showStatus(error.message || 'Something went wrong. Please try again.', 'error');
      })
      .finally(function () {
        if (button) { button.disabled = false; button.value = 'Send Message'; }
      });
    });
  }

  function load() {
    setupContactForm();

    fetch('/api/resume', { headers: { Accept: 'application/json' } })
      .then(function (response) {
        if (!response.ok) throw new Error('Could not load resume data');
        return response.json();
      })
      .then(function (data) {
        renderProfile(data.profile || {});
        renderSkills(data.skills || []);
        renderServices(data.services || []);
        renderCounters(data.counters || []);
        renderEducation(data.education || []);
        renderExperience(data.experience || []);
        renderProjects(data.projects || []);
        renderBlog(data.blog || []);
        revealAnimated();
      })
      .catch(function (error) {
        console.error(error);
        var banner = document.createElement('div');
        banner.className = 'contact-status is-visible is-error resume-load-error';
        banner.textContent = 'Could not load the resume data. Start the site with "npm start" so the database API is available.';
        var main = document.getElementById('colorlib-main');
        if (main) main.insertBefore(banner, main.firstChild);
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', load);
  } else {
    load();
  }
})();

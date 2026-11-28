/* ===========================================================
   Mohit Barkhade — Portfolio behaviour
   - Skills filter grid
   - Scroll-spy nav highlighting
   - Back-to-top button
   - Contact form (mailto composer, no backend required)
   =========================================================== */
(function () {
  'use strict';

  /* -------------------------------------------------------
     1) Skills filter grid
     ------------------------------------------------------- */
  var CATS = [
    { id: 'all',   label: 'All' },
    { id: 'test',  label: 'Testing' },
    { id: 'dev',   label: 'Development' },
    { id: 'infra', label: 'Infrastructure' },
    { id: 'work',  label: 'Domain & work' }
  ];

  var GROUPS = [
    { cat: 'test',  title: 'Testing & QA',               blurb: 'Comprehensive testing methodology and best practices.', items: ['API testing', 'UI automation', 'End-to-end testing', 'Functional testing', 'System testing', 'Regression testing', 'Integration testing', 'Performance testing', 'Cross-browser testing', 'Test case design', 'Negative testing', 'Test data generation', 'Release validation', 'Root-cause analysis'] },
    { cat: 'test',  title: 'Test Automation Frameworks',  blurb: 'Tools and frameworks for building reliable automated test suites.', items: ['Selenium WebDriver', 'Playwright', 'TestNG', 'Cucumber (BDD)', 'Data-Driven Testing (DDT)', 'Page Object Model', 'Postman', 'cURL', 'BDD / Gherkin'] },
    { cat: 'dev',   title: 'Programming & Scripting',     blurb: 'Languages for tests, scripts and automation.', items: ['Java', 'JavaScript', 'TypeScript', 'Python', 'Bash / Shell scripting', 'HTML', 'CSS', 'JSON', 'YAML'] },
    { cat: 'dev',   title: 'APIs & Backend Integration',  blurb: 'Testing how services communicate and integrate.', items: ['REST APIs', 'HTTP methods & status codes', 'JSON payloads & validation', 'Request headers & authentication', 'Webhooks', 'OAuth configuration', 'RabbitMQ / AMQP', 'Redis', 'MQTT', 'PostgREST', 'Cron jobs', 'Event-driven testing'] },
    { cat: 'dev',   title: 'Databases & Data',            blurb: 'Querying and validating the data behind systems.', items: ['SQL', 'PostgreSQL', 'MySQL', 'PL/SQL', 'DBeaver', 'Database testing', 'Query optimization', 'Data validation & integrity'] },
    { cat: 'infra', title: 'DevOps & Infrastructure',    blurb: 'Setting up and managing test environments and CI/CD.', items: ['Docker', 'Docker Compose', 'Podman', 'Container orchestration', 'Jenkins CI/CD', 'Git / GitHub / GitLab', 'Ansible', 'Server installation & configuration', 'Container diagnostics & logs'] },
    { cat: 'infra', title: 'OS & System Administration',  blurb: 'Working across operating systems and remote systems.', items: ['Ubuntu / Linux', 'Windows', 'macOS', 'Terminal / CLI', 'SSH', 'File permissions & ownership', 'Environment variables', 'Process management', 'Networking & VPN (WireGuard)', 'Service troubleshooting'] },
    { cat: 'infra', title: 'Platforms & Tools',           blurb: 'Tools I use for collaboration, tracking and development.', items: ['JIRA', 'ServiceNow', 'GitHub / GitLab', 'Postman', 'DBeaver', 'VS Code', 'Slack', 'Google Workspace'] },
    { cat: 'work',  title: 'Professional & Methods',      blurb: 'How I work: processes, communication and collaboration.', items: ['SDLC & STLC', 'Agile / Scrum', 'Code review', 'Technical documentation', 'Knowledge transfer', 'Status reporting', 'Defect analysis', 'Team collaboration'] }
  ];

  var current = 'all';
  var firstRender = true;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function buildFilters() {
    var f = document.getElementById('skill-filters');
    if (!f) return;
    CATS.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.dataset.cat = c.id;
      b.textContent = c.label;
      b.setAttribute('aria-pressed', c.id === current ? 'true' : 'false');
      b.addEventListener('click', function () {
        current = c.id;
        Array.prototype.forEach.call(f.children, function (el) {
          el.setAttribute('aria-pressed', el.dataset.cat === current ? 'true' : 'false');
        });
        renderSkills();
      });
      f.appendChild(b);
    });
  }

  function renderSkills() {
    var g = document.getElementById('skill-groups');
    if (!g) return;
    var animate = !firstRender;   // no re-entrance flash on page load; subtle on filter change
    g.innerHTML = GROUPS
      .filter(function (x) { return current === 'all' || x.cat === current; })
      .map(function (x, i) {
        return '<article class="skill-card"' + (animate ? ' style="animation-delay:' + (i * 50) + 'ms"' : ' style="animation:none"') + '>' +
          '<span class="skill-count">' + x.items.length + ' skills</span>' +
          '<h3>' + esc(x.title) + '</h3>' +
          '<p>' + esc(x.blurb) + '</p>' +
          '<ul class="tags">' +
          x.items.map(function (k) { return '<li>' + esc(k) + '</li>'; }).join('') +
          '</ul></article>';
      }).join('');
    firstRender = false;
  }

  /* -------------------------------------------------------
     2) Scroll-spy — highlight the nav link for the section
        currently in view.
     ------------------------------------------------------- */
  function initScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav-link[href^="#"]'));
    var map = {};
    var sections = [];
    links.forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      var sec = document.getElementById(id);
      if (sec) { map[id] = link; sections.push(sec); }
    });
    if (!('IntersectionObserver' in window) || !sections.length) return;

    function setActive(id) {
      links.forEach(function (l) {
        var on = map[id] === l;
        l.classList.toggle('is-active', on);
        if (on) l.setAttribute('aria-current', 'location');
        else l.removeAttribute('aria-current');
      });
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (s) { observer.observe(s); });

    // Clear the highlight when back in the hero
    var hero = document.getElementById('hero-title');
    if (hero) {
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) setActive(null);
      }, { threshold: 0.3 }).observe(hero);
    }
  }

  /* -------------------------------------------------------
     3) Back-to-top button
     ------------------------------------------------------- */
  function initBackToTop() {
    var btn = document.getElementById('mb-top');
    if (!btn) return;
    var ticking = false;
    function update() {
      btn.classList.toggle('is-visible', window.pageYOffset > 600);
      ticking = false;
    }
    btn.addEventListener('click', function () {
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* -------------------------------------------------------
     4) Contact form — validates, then opens the visitor's mail
        client with a pre-filled message. No server required,
        works on any static host.
     ------------------------------------------------------- */
  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    var note = document.getElementById('form-note');
    var TO = form.getAttribute('data-to') || '';
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    var fields = {
      name:    { el: form.elements.name,    err: document.getElementById('cf-name-err'),    check: function (v) { return v ? '' : 'Tell me your name so I know who to reply to.'; } },
      email:   { el: form.elements.email,   err: document.getElementById('cf-email-err'),   check: function (v) { return !v ? 'Add your email so I can reply.' : (EMAIL_RE.test(v) ? '' : 'That email looks incomplete — try name@company.com.'); } },
      message: { el: form.elements.message, err: document.getElementById('cf-message-err'), check: function (v) { return v ? '' : 'Write a line or two about what you have in mind.'; } }
    };

    function validate(key) {
      var f = fields[key];
      var msg = f.check((f.el.value || '').trim());
      f.err.textContent = msg;
      if (msg) f.el.setAttribute('aria-invalid', 'true');
      else f.el.removeAttribute('aria-invalid');
      return !msg;
    }

    Object.keys(fields).forEach(function (key) {
      var f = fields[key];
      f.el.addEventListener('blur', function () { if (f.el.value || f.el.hasAttribute('aria-invalid')) validate(key); });
      f.el.addEventListener('input', function () { if (f.el.hasAttribute('aria-invalid')) validate(key); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      Object.keys(fields).forEach(function (key) {
        if (!validate(key) && !firstBad) firstBad = fields[key].el;
      });
      if (firstBad) {
        setNote('Fix the highlighted field' + (document.querySelectorAll('[aria-invalid="true"]').length > 1 ? 's' : '') + ' and send again.', 'error');
        firstBad.focus();
        return;
      }

      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var message = form.elements.message.value.trim();
      var subject = 'Portfolio enquiry from ' + name;
      var body = message + '\n\n— ' + name + '\n' + email;
      var href = 'mailto:' + TO +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      window.location.href = href;
      setNote('Opening your email app… if nothing happens, write to ' + TO, 'ok');
    });

    function setNote(msg, kind) {
      if (!note) return;
      note.textContent = msg;
      note.className = 'form-note' + (kind ? ' is-' + kind : '');
    }
  }

  /* -------------------------------------------------------
     Boot
     ------------------------------------------------------- */
  function init() {
    buildFilters();
    renderSkills();
    initScrollSpy();
    initBackToTop();
    initContactForm();
    var yearEl = document.getElementById('mb-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* ==========================================================================
   Mohit Barkhade — Portfolio Interactions & Smooth Animations
   ========================================================================== */

(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion) {
    document.documentElement.classList.add('js-anim');
  }

  // --------------------------------------------------------------------------
  // 1. Scroll Progress Bar, Header Elevation & Scroll-Spy
  // --------------------------------------------------------------------------
  const progressBar = document.querySelector('.scroll-progress');
  const header = document.querySelector('.site-header');
  const menuBtn = document.querySelector('.menu-toggle');
  const navLinksEl = document.querySelector('.nav-links');
  const navAnchors = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const sections = navAnchors
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (menuBtn && navLinksEl) {
    menuBtn.addEventListener('click', () => {
      const open = navLinksEl.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    navLinksEl.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinksEl.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  let ticking = false;
  function updateScroll() {
    ticking = false;
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 18);
    }
    if (progressBar) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
      progressBar.style.transform = `scaleX(${pct})`;
    }
    if (sections.length) {
      const pos = scrollY + 140;
      let activeId = sections[0].id;
      for (const sec of sections) {
        if (sec.offsetTop <= pos) {
          activeId = sec.id;
        }
      }
      navAnchors.forEach((a) => {
        a.classList.toggle('is-active', a.getAttribute('href') === `#${activeId}`);
      });
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    },
    { passive: true }
  );
  updateScroll();

  // --------------------------------------------------------------------------
  // 2. Staggered Scroll Reveal (Cards, TC-XX List Rows, Process Circles)
  // --------------------------------------------------------------------------
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (!prefersReducedMotion && revealEls.length) {
    const groupCounters = new WeakMap();
    revealEls.forEach((el) => {
      const parent = el.parentElement;
      const idx = groupCounters.get(parent) || 0;
      groupCounters.set(parent, idx + 1);
      el.style.setProperty('--reveal-delay', `${Math.min(idx * 65, 360)}ms`);
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('reveal--in');
      } else {
        io.observe(el);
      }
    });
  } else {
    revealEls.forEach((el) => el.classList.add('reveal--in'));
  }

  // --------------------------------------------------------------------------
  // 3. Interactive TC-01..TC-08 Capabilities Filter
  // --------------------------------------------------------------------------
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const tcRows = Array.from(document.querySelectorAll('.tc-row'));
  const countBadge = document.getElementById('tc-visible-count');

  function applyFilter(cat) {
    let visible = 0;
    tcRows.forEach((row) => {
      const cats = (row.dataset.category || '').split(/\s+/);
      const match = cat === 'all' || cats.includes(cat);
      row.classList.toggle('is-hidden', !match);
      if (match) {
        row.style.setProperty('--reveal-delay', `${Math.min(visible * 40, 220)}ms`);
        row.classList.add('reveal--in');
        visible += 1;
      }
    });
    if (countBadge) {
      countBadge.textContent = `${visible} / ${tcRows.length} passed`;
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      applyFilter(btn.dataset.filter || 'all');
    });
  });

  // --------------------------------------------------------------------------
  // 4. One-Click Copy Buttons (Email & Phone)
  // --------------------------------------------------------------------------
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = 'Copied';
      } catch {
        btn.textContent = value;
      }
      setTimeout(() => {
        btn.textContent = original;
      }, 1800);
    });
  });

  // --------------------------------------------------------------------------
  // 5. Quick Message Form -> Opens Gmail Compose directly in current browser
  // --------------------------------------------------------------------------
  const form = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (form && formStatus) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#msg-name').value.trim();
      const sender = form.querySelector('#msg-email').value.trim();
      const body = form.querySelector('#msg-body').value.trim();

      if (!name || !sender || !body) {
        formStatus.textContent = 'Please fill in your name, email, and message.';
        formStatus.classList.add('is-error');
        return;
      }

      formStatus.classList.remove('is-error');
      const to = encodeURIComponent(form.dataset.to || 'mohitbarkhade143@gmail.com');
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const mailBody = encodeURIComponent(`Name: ${name}\nReply-to: ${sender}\n\n${body}`);
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${mailBody}`;

      const win = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      if (win) {
        formStatus.textContent = 'Opening Gmail compose in a new tab...';
      } else {
        window.location.href = gmailUrl;
      }
    });
  }
})();

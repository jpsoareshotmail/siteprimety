/* =========================================
   PRIMETY – main.js
   ========================================= */

(function () {
  'use strict';

  /* ---- Navbar scroll ---- */
  const navbar = document.getElementById('navbar');
  function onScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    highlightNavLink();
    triggerCounters();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Active nav link ---- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  function highlightNavLink() {
    const scrollY = window.scrollY + 120;
    sections.forEach(function (sec) {
      if (
        scrollY >= sec.offsetTop &&
        scrollY < sec.offsetTop + sec.offsetHeight
      ) {
        navLinks.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + sec.id);
        });
      }
    });
  }

  /* ---- Mobile menu ---- */
  const navToggle = document.getElementById('navToggle');
  const navLinksEl = document.querySelector('.nav-links');

  navToggle.addEventListener('click', function () {
    navLinksEl.classList.toggle('open');
  });

  navLinksEl.querySelectorAll('a:not(.dropdown-toggle)').forEach(function (a) {
    a.addEventListener('click', function () {
      navLinksEl.classList.remove('open');
    });
  });

  /* ---- Dropdown toggle (mobile) ---- */
  document.querySelectorAll('.dropdown-toggle').forEach(function (toggle) {
    toggle.addEventListener('click', function (e) {
      var isMobile = window.innerWidth <= 768;
      if (isMobile) {
        e.preventDefault();
        toggle.closest('.has-dropdown').classList.toggle('open');
      }
    });
  });

  /* ---- Reveal on scroll ---- */
  /* Adiciona 'reveal' a elementos do index que não têm a classe no HTML */
  var revealSelectors = '.about-card, .service-card, .counter-item, .partner-logo, .info-item, .section-header, .pillar';
  document.querySelectorAll(revealSelectors).forEach(function (el) {
    el.classList.add('reveal');
  });

  /* Observa TODOS os elementos com 'reveal' (index + páginas de serviço) */
  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ---- Counter animation ---- */
  var countersStarted = false;

  function animateCounters() {
    countersStarted = true;
    document.querySelectorAll('.counter-number').forEach(function (el) {
      var target = parseInt(el.getAttribute('data-target'), 10);
      var duration = 1800;
      var step = Math.ceil(target / (duration / 16));
      var current = 0;
      var timer = setInterval(function () {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = current;
      }, 16);
    });
  }

  function triggerCounters() {
    if (countersStarted) return;
    var section = document.querySelector('.counters');
    if (!section) return;
    var rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      animateCounters();
    }
  }

  /* ---- Contact form ---- */
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Enviando…';

      /* Simulate async send */
      setTimeout(function () {
        formFeedback.textContent = '✓ Mensagem enviada com sucesso! Entraremos em contato em breve.';
        formFeedback.className = 'form-feedback success';
        contactForm.reset();
        btn.disabled = false;
        btn.textContent = 'Enviar Mensagem';
        setTimeout(function () {
          formFeedback.textContent = '';
          formFeedback.className = 'form-feedback';
        }, 5000);
      }, 1200);
    });
  }
})();

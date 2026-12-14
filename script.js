/* ============================================
   Kinesis College — JavaScript
   Mobile menu, dark mode toggle, scroll effects
   ============================================ */

(function () {
  'use strict';

  // ---------- DOM Elements ----------
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const themeToggle = document.getElementById('themeToggle');
  const scrollTopBtn = document.getElementById('scrollTop');

  // ---------- Mobile Menu Toggle ----------
  if (menuToggle && navLinks) {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('open');
      menuToggle.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- Dark / Light Theme Toggle ----------
  function getPreferredTheme() {
    try {
      var stored = localStorage.getItem('kinesis-theme');
      if (stored) return stored;
    } catch {
      // Ignore storage read failures
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('kinesis-theme', theme);
    } catch {
      // Ignore storage write failures
    }
  }

  // Apply saved theme on load
  applyTheme(getPreferredTheme());

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // ---------- Scroll-to-Top Button ----------
  if (scrollTopBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });

    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------- Scroll Reveal Animations ----------
  var revealElements = document.querySelectorAll('.reveal');

  function revealOnScroll() {
    var windowHeight = window.innerHeight;
    revealElements.forEach(function (el) {
      var top = el.getBoundingClientRect().top;
      if (top < windowHeight - 80) {
        el.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll);
  window.addEventListener('load', revealOnScroll);

  // ---------- Active Nav Link Highlight ----------
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ---------- Hero Particles — REMOVED ----------
  // Particle animation has been removed for a cleaner landing page.

  // ---------- Stats Section — Static Values (counter animation removed) ----------
  var counters = document.querySelectorAll('.stat-number');
  counters.forEach(function (counter) {
    var target = parseInt(counter.getAttribute('data-target'), 10);
    var suffix = counter.getAttribute('data-suffix') || '';
    counter.textContent = target.toLocaleString() + suffix;
  });

  // ---------- Contact Form Handling ----------
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Basic validation
      var inputs = contactForm.querySelectorAll('[required]');
      var valid = true;
      inputs.forEach(function (input) {
        if (!input.value.trim()) {
          valid = false;
          input.style.borderColor = '#e53935';
        } else {
          input.style.borderColor = '';
        }
      });

      if (!valid) return;

      // Show success message
      var success = document.getElementById('formSuccess');
      if (success) {
        success.classList.add('show');
        contactForm.reset();
        setTimeout(function () {
          success.classList.remove('show');
        }, 4000);
      }

      // Show toast
      showToast('Your message has been sent successfully!');
    });
  }

  // ---------- Toast Notification ----------
  function showToast(message) {
    var existing = document.querySelector('.toast');
    if (existing) existing.remove();

    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(function () { toast.classList.add('show'); }, 50);
    setTimeout(function () {
      toast.classList.remove('show');
      setTimeout(function () { toast.remove(); }, 400);
    }, 3000);
  }

  // ---------- Navbar Shadow on Scroll ----------
  var navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 10) {
        navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,.1)';
      } else {
        navbar.style.boxShadow = '';
      }
    });
  }

})();

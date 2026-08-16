/* ============================================================
   Ankita Kolekar — Portfolio interactions
   Vanilla JS, no dependencies.
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Current year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Sticky nav shadow ---------- */
  var nav = document.querySelector('.nav');
  var onScroll = function () {
    if (nav) nav.classList.toggle('is-stuck', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.getElementById('mobile-menu');

  if (toggle && menu) {
    var setMenu = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.hidden = !open;
    };

    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') setMenu(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealables = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window) || reduceMotion) {
    revealables.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        // Stagger siblings inside the same group for a softer cascade.
        var siblings = Array.prototype.slice.call(el.parentElement.children)
          .filter(function (n) { return n.classList.contains('reveal'); });
        var delay = Math.min(siblings.indexOf(el), 5) * 90;
        el.style.transitionDelay = delay + 'ms';
        el.classList.add('is-visible');
        obs.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealables.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Project filters ---------- */
  var chips = document.querySelectorAll('.filters .chip');
  var cards = document.querySelectorAll('#project-grid .card');

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var filter = chip.dataset.filter;

      chips.forEach(function (c) {
        var active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-selected', String(active));
      });

      cards.forEach(function (card) {
        var match = filter === 'all' || card.dataset.cat.split(' ').indexOf(filter) > -1;

        if (!match) {
          card.classList.add('is-filtering');
          window.setTimeout(function () { card.classList.add('is-hidden'); }, reduceMotion ? 0 : 220);
        } else {
          card.classList.remove('is-hidden');
          card.classList.add('is-filtering');
          // Next frame, drop the transition class so it fades back in.
          window.requestAnimationFrame(function () {
            window.requestAnimationFrame(function () {
              card.classList.remove('is-filtering');
            });
          });
        }
      });
    });
  });

  /* ---------- Expandable project cards ---------- */
  cards.forEach(function (card) {
    var open = function () {
      var wasOpen = card.classList.contains('is-open');
      cards.forEach(function (c) { c.classList.remove('is-open'); });
      card.classList.toggle('is-open', !wasOpen);
    };

    card.addEventListener('click', open);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  /* ---------- Count-up stats ---------- */
  var counters = document.querySelectorAll('.stat b[data-count]');

  var runCount = function (el) {
    var target = parseInt(el.dataset.count, 10);
    var suffix = el.dataset.suffix || '';
    if (reduceMotion || isNaN(target)) {
      el.textContent = target + suffix;
      return;
    }
    var duration = 1100;
    var start = null;

    var step = function (ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + (p === 1 ? suffix : '');
      if (p < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window && counters.length) {
    var countObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        runCount(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.6 });

    counters.forEach(function (el) { countObserver.observe(el); });
  }

  /* ---------- Gentle parallax on hero decoration ---------- */
  var hero = document.querySelector('.hero');
  var floats = document.querySelectorAll('.hero .blob, .hero .sparkle, .hero .burst, .hero .ring');

  if (hero && floats.length && !reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    var ticking = false;
    var mx = 0, my = 0;

    hero.addEventListener('mousemove', function (e) {
      var rect = hero.getBoundingClientRect();
      mx = (e.clientX - rect.left) / rect.width - 0.5;
      my = (e.clientY - rect.top) / rect.height - 0.5;

      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        floats.forEach(function (el, i) {
          var depth = (i + 1) * 6;
          el.style.transform = 'translate3d(' + (mx * depth) + 'px,' + (my * depth) + 'px,0)';
        });
        ticking = false;
      });
    });

    hero.addEventListener('mouseleave', function () {
      floats.forEach(function (el) { el.style.transform = ''; });
    });
  }

  /* ---------- Smooth anchor offset for sticky header ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      var offset = nav ? nav.offsetHeight + 10 : 0;
      var top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
      if (history.replaceState) history.replaceState(null, '', id);
    });
  });
})();
